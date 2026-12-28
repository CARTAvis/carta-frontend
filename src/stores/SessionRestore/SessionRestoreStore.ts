import type {CARTA} from "carta-protobuf";
import {action, makeObservable, observable, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {MOMENT_TEXT} from "models";
import {IsCancelledRequest} from "services";
import type {AppStore} from "stores/AppStore/AppStore";
import {type FrameStore, type ImageGenerationRequest} from "stores/Frame";
import {fittingCalculationOf, momentCalculationOf, pvCalculationOf, requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";

/** An image or a catalog that could not be restored, and why. */
export interface RestoreFailure {
    name: string;
    reason: string;
}

const CANCELLED_REASON = "cancelled";

function nameOf(frame: FrameStore): string {
    return frame.frameInfo.fileInfo?.name || `image ${frame.frameInfo.fileId}`;
}

function reasonOf(error: unknown): string {
    return IsCancelledRequest(error) ? CANCELLED_REASON : error instanceof Error ? error.message : `${error}`;
}

/** The images that a generated image was made from: its source, and the image that its region is on. */
function sourcesOf(frame: FrameStore): FrameStore[] {
    const request = frame.frameInfo.generated ? frame.generation?.request : undefined;
    return !request || request.type === "hips" ? [] : [request.source, request.regionShapeOwner].filter(image => !!image);
}

/** Returns the images with the closed ones that they were made from, also those that a closed image was made from. */
export function withClosedSources(frames: FrameStore[]): FrameStore[] {
    const images = new Set(frames);
    // A set also visits what is added while it is read.
    images.forEach(frame => sourcesOf(frame).forEach(source => images.add(source)));
    return Array.from(images);
}

/**
 * Sends everything that a new connection needs to know: one try, on one connection. It changes nothing of the session until all is
 * over. So if the connection is lost again, the next try starts from the same state.
 */
class SessionRestoreRound {
    private readonly connectionNumber: number;
    private readonly shownImages: FrameStore[];
    private readonly images: FrameStore[];
    private readonly restored = new Map<FrameStore, Promise<void>>();
    /** The answer to each request for generated images: why which images are missing. */
    private readonly made = new Map<ImageGenerationRequest, Promise<Map<FrameStore, string>>>();
    private readonly catalogs: Promise<RestoreFailure | undefined>[] = [];
    /** The requests that make images, and how far they are. */
    private readonly partsDone = new Map<object, number>();
    private taskCount = 0;
    private doneCount = 0;
    private isOver = false;
    isCancelled = false;
    private stop: () => void = () => {};
    private readonly stopped = new Promise<"stopped">(resolve => (this.stop = () => resolve("stopped")));

    constructor(
        private readonly appStore: AppStore,
        private readonly store: SessionRestoreStore
    ) {
        this.connectionNumber = appStore.backendService.connectionNumber;
        this.shownImages = [...appStore.frames];
        this.images = withClosedSources(this.shownImages);
    }

    get isLost(): boolean {
        return this.appStore.backendService.connectionNumber !== this.connectionNumber || this.appStore.backendService.connectionStatus !== ConnectionStatus.ACTIVE;
    }

    async run(): Promise<{failures: RestoreFailure[]; closed: FrameStore[]} | undefined> {
        // The files come first, because later requests name them.
        this.images.filter(frame => !frame.frameInfo.generated).forEach(frame => this.restore(frame));
        this.images.forEach(frame => this.restore(frame));
        this.openCatalogs();
        const previews = this.remakePreviews();

        const waits = [...this.images.map(frame => this.restore(frame).catch(() => {})), ...this.catalogs, ...previews];
        await Promise.race([Promise.all(waits), this.stopped]);
        this.isOver = true;
        if (this.isLost) {
            return undefined;
        }

        const failures: RestoreFailure[] = [];
        const closed: FrameStore[] = [];
        for (const frame of this.shownImages) {
            const reason = await this.reasonIfMissing(frame);
            if (reason === undefined) {
                continue;
            }
            failures.push({name: nameOf(frame), reason});
            // The file of an image can come back, but a generated image is only in the backend.
            if (frame.frameInfo.generated) {
                closed.push(frame);
            }
        }
        for (const catalog of this.catalogs) {
            const failure = await Promise.race([catalog, Promise.resolve(undefined)]);
            if (failure) {
                failures.push(failure);
            }
        }
        if (this.isLost) {
            return undefined;
        }
        // The backend needs the closed sources no more, because all that is made from them is there.
        this.images.filter(frame => !this.shownImages.includes(frame)).forEach(({frameInfo}) => this.appStore.backendService.closeFile(frameInfo.fileId));
        return {failures, closed};
    }

    cancel() {
        this.isCancelled = true;
        this.appStore.backendService.cancelMessages(message => this.partsDone.has(message));
        this.stop();
    }

    noteProgress(message: object, progress: number): boolean {
        if (!this.partsDone.has(message)) {
            return false;
        }
        this.partsDone.set(message, Math.min(progress, 1));
        this.showProgress();
        return true;
    }

    /** Returns why an image is not there. An image whose file is still being opened after a cancel is not missing: it comes later. */
    private async reasonIfMissing(frame: FrameStore): Promise<string | undefined> {
        const pending = frame.frameInfo.generated ? CANCELLED_REASON : undefined;
        const outcome = this.restore(frame).then(() => undefined, reasonOf);
        return Promise.race([outcome, new Promise<string | undefined>(resolve => setTimeout(() => resolve(pending), 0))]);
    }

    private showProgress() {
        const parts = Array.from(this.partsDone.values()).reduce((sum, part) => sum + part, 0);
        this.store.setProgress(this.taskCount ? Math.min(1, (this.doneCount + parts) / this.taskCount) : 0);
    }

    /** Counts a task for the progress that the user sees. */
    private async count<T>(task: Promise<T>): Promise<T> {
        this.taskCount++;
        try {
            return await task;
        } finally {
            this.doneCount++;
            this.showProgress();
        }
    }

    /** Opens an image again, or makes it again. The promise fails with the reason if it cannot be done. */
    private restore(frame: FrameStore): Promise<void> {
        const known = this.restored.get(frame);
        if (known) {
            return known;
        }
        const restored = (frame.frameInfo.generated ? this.make(frame) : this.count(this.open(frame))).then(() => {
            if (!this.isLost && this.shownImages.includes(frame) && !(this.isCancelled && frame.frameInfo.generated)) {
                this.store.markRestored(frame);
            }
        });
        restored.catch(error => {
            if (this.isOver && !this.isLost && !frame.frameInfo.generated) {
                this.store.report([{name: nameOf(frame), reason: reasonOf(error)}]);
            }
        });
        this.restored.set(frame, restored);
        return restored;
    }

    private async open(frame: FrameStore): Promise<void> {
        const {frameInfo, stokesFiles, hasAipsBeamSupport} = frame;
        const {backendService} = this.appStore;
        let ack: CARTA.OpenFileAck.$Properties | null | undefined;
        if (stokesFiles?.length) {
            ack = (await backendService.loadStokeFiles(stokesFiles, frameInfo.fileId, frameInfo.renderMode)).openFileAck;
        } else {
            // The backend names a complex image by the expression of its amplitude, so take the name that opened it.
            ack = await backendService.loadFile(frameInfo.directory, frameInfo.openedFilename ?? frameInfo.fileInfo.name, frameInfo.hdu, frameInfo.fileId, frameInfo.lelExpr, hasAipsBeamSupport);
        }
        const before = frameInfo.fileInfoExtended;
        const now = ack?.fileInfoExtended;
        if (now && (["width", "height", "depth", "stokes"] as const).some(size => now[size] !== before[size])) {
            if (!this.isLost) {
                backendService.closeFile(frameInfo.fileId);
            }
            throw new Error("the file has another size now");
        }
    }

    private async make(frame: FrameStore): Promise<void> {
        const request = frame.generation?.request;
        if (!request) {
            throw new Error("it is not known how the image was made");
        }
        let answer = this.made.get(request);
        if (!answer) {
            answer = this.count(
                this.makeImages(
                    request,
                    this.images.filter(image => image.frameInfo.generated && image.generation?.request === request)
                )
            );
            this.made.set(request, answer);
        }
        const reason = (await answer).get(frame);
        if (reason !== undefined) {
            throw new Error(reason);
        }
    }

    /** Sends a request for generated images again, with the file IDs that they had. Returns why which images are missing. */
    private async makeImages(request: ImageGenerationRequest, frames: FrameStore[]): Promise<Map<FrameStore, string>> {
        for (const source of sourcesOf(frames[0])) {
            await this.restore(source).catch(() => {
                throw new Error(this.isCancelled ? CANCELLED_REASON : `${nameOf(source)} is missing`);
            });
        }
        if (this.isCancelled || this.isLost) {
            throw new Error(CANCELLED_REASON);
        }
        this.store.setTask(`Making ${frames.map(nameOf).join(", ")}`);
        const {backendService} = this.appStore;
        const fileIds = frames.map(frame => frame.frameInfo.fileId);
        const send = async <T>(message: object, answer: Promise<T>): Promise<T> => {
            this.partsDone.set(message, 0);
            try {
                return await answer;
            } finally {
                this.partsDone.delete(message);
            }
        };
        const missing = new Map<FrameStore, string>();
        if (request.type === "hips") {
            const message = {...request.query, fileId: fileIds[0]};
            await send(message, backendService.requestRemoteFile(message));
            return missing;
        }

        const {source, regionId, plane} = request;
        const region = requestShapeOf(source, regionId, request);
        const nextFileId = () => fileIds.shift()!;
        if (request.type === "moment") {
            // Images are told apart by their moments. Without them, all images have to be there.
            const moments = frames.map(frame => frame.generation?.moment);
            const isKnown = moments.every(moment => moment !== undefined);
            if (!isKnown && frames.length !== request.moments.length) {
                throw new Error("it is not known which moments the images show");
            }
            const {channelRange, mask, pixelRange, restFreq} = request;
            const settings = {fileId: source.frameInfo.fileId, moments: isKnown ? (moments as CARTA.Moment[]) : request.moments, regionId, spectralRange: channelRange, mask, pixelRange, keep: true, restFreq};
            const message = momentCalculationOf(settings, source, region, plane, nextFileId);
            const {images} = await send(message, backendService.requestMoment(message));
            for (const {output, outcome} of images ?? []) {
                const frame = outcome?.code ? frames.find(({frameInfo}) => frameInfo.fileId === output?.fileId) : undefined;
                if (frame) {
                    missing.set(frame, outcome?.message || `${MOMENT_TEXT.get(output?.moment as CARTA.Moment)?.text ?? "the moment"} cannot be made`);
                }
            }
        } else if (request.type === "pv") {
            const {width, channelRange} = request;
            const message = pvCalculationOf({fileId: source.frameInfo.fileId, regionId, width, spectralRange: channelRange ?? null, reverse: request.reverse, keep: true}, source, region, plane, nextFileId);
            await send(message, backendService.requestPV(message));
        } else {
            const {fovInfo, initialValues, fixedParams, offset, solver} = request;
            const model = frames.find(frame => frame.generation?.fittingImage === "model");
            const residual = frames.find(frame => frame.generation?.fittingImage === "residual");
            // The model takes the first ID.
            fileIds.splice(0, fileIds.length, ...[model, residual].filter(frame => !!frame).map(({frameInfo}) => frameInfo.fileId));
            const settings = {fileId: source.frameInfo.fileId, regionId, fovInfo, initialValues, fixedParams, offset, solver, createModelImage: !!model, createResidualImage: !!residual};
            const message = fittingCalculationOf(settings, source, region, plane, nextFileId);
            await send(message, backendService.requestFitting(message));
        }
        return missing;
    }

    private openCatalogs() {
        const {backendService, catalogStore} = this.appStore;
        catalogStore.catalogProfileStores.forEach(({isFileBasedCatalog, catalogInfo}, fileId) => {
            if (!isFileBasedCatalog) {
                return;
            }
            const {directory, fileInfo} = catalogInfo;
            const name = fileInfo.name ?? "";
            const opened = this.count(backendService.loadCatalogFile(directory, name, fileId, 0)).then(
                () => {
                    if (!this.isLost) {
                        catalogStore.requestInterruptedRows(fileId);
                    }
                    return undefined;
                },
                error => ({name, reason: reasonOf(error)})
            );
            this.catalogs.push(opened);
        });
    }

    /** Makes the PV previews again when the images that they show are there. A preview whose image was closed stays as it is. */
    private remakePreviews(): Promise<void>[] {
        return Array.from(this.appStore.widgetsStore.pvGeneratorWidgets.values(), async generator => {
            const images = generator.previewFileIds.map(fileId => this.shownImages.find(({frameInfo}) => frameInfo.fileId === fileId));
            if (!images.length || images.includes(undefined)) {
                return;
            }
            try {
                await Promise.all(images.map(frame => this.restore(frame!)));
            } catch {
                return;
            }
            if (!this.isLost) {
                await generator.remakePreview();
            }
        });
    }
}

/**
 * Restores the session of the backend after a reconnect. A new connection knows nothing, so the usual requests are sent again from the
 * state of the frontend, with the same file IDs. The images, regions and widgets of the frontend stay all the time.
 */
export class SessionRestoreStore {
    @observable isRunning = false;
    @observable isCancelling = false;
    @observable progress = 0;
    @observable task = "";
    /** The images that the backend does not have, or not yet. No request may name them. */
    @observable.shallow private readonly missingImages = observable.set<FrameStore>([], {deep: false});
    private round: SessionRestoreRound | undefined;

    constructor(private readonly appStore: AppStore) {
        makeObservable(this);
    }

    /** Whether the backend has an image. */
    isAvailable(frame: FrameStore): boolean {
        return !this.missingImages.has(frame);
    }

    /** The connection is lost. The backend has no image any more, and what was being restored starts anew with the next connection. */
    @action suspend() {
        this.round = undefined;
        this.isRunning = false;
        this.missingImages.clear();
        this.appStore.frames.forEach(frame => this.missingImages.add(frame));
    }

    @action markRestored(frame: FrameStore) {
        this.missingImages.delete(frame);
        this.appStore.showRestoredImage(frame);
    }

    /** Sends the whole session to a new connection. */
    async restore(): Promise<void> {
        const round = runInAction(() => {
            this.suspend();
            this.isRunning = true;
            this.isCancelling = false;
            this.progress = 0;
            this.task = "";
            return (this.round = new SessionRestoreRound(this.appStore, this));
        });
        const result = await round.run();
        if (!result || this.round !== round) {
            return;
        }
        runInAction(() => {
            this.isRunning = false;
            result.closed.forEach(frame => {
                this.missingImages.delete(frame);
                this.appStore.closeFile(frame, false);
            });
        });
        this.report(result.failures, result.closed.length > 0);
    }

    /** Stops what is still being made, and keeps what is there. */
    @action cancel = () => {
        this.isCancelling = true;
        this.round?.cancel();
    };

    /** Takes the progress of a request of the restore. Returns false for any other request. */
    noteProgress(message: object, progress: number): boolean {
        return this.round?.noteProgress(message, progress) ?? false;
    }

    @action setProgress(progress: number) {
        this.progress = progress;
    }

    @action setTask(task: string) {
        this.task = task;
    }

    /** Names in one message what could not be restored. */
    report(failures: RestoreFailure[], hasClosedImages: boolean = false) {
        if (!failures.length) {
            return;
        }
        const text = failures.map(({name, reason}) => `${name} (${reason})`).join(", ");
        const isCancelled = failures.every(({reason}) => reason === CANCELLED_REASON);
        this.appStore.showRestoreFailure(`${isCancelled ? "Not restored" : "Could not restore"} after the reconnect: ${text}.${hasClosedImages ? " Images that were made from others are closed." : ""}`, isCancelled);
    }
}
