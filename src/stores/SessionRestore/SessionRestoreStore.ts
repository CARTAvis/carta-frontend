import type {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, makeObservable, observable, runInAction} from "mobx";

import {ConnectionStatus, WorkspaceItemKind} from "enums";
import {type AbstractCatalogProfileStore, MOMENT_TEXT} from "models";
import {IsCancelledRequest} from "services";
import type {AppStore} from "stores/AppStore/AppStore";
import {type FrameStore, type ImageGenerationRequest} from "stores/Frame";
import {fittingCalculationOf, momentCalculationOf, pvCalculationOf, requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {type WorkspaceFileLocation, WorkspaceRecoveryAction, type WorkspaceRecoveryChoice, type WorkspaceRecoveryItem, WorkspaceRecoveryStore} from "stores/Workspace/WorkspaceRecoveryStore";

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

/** The type of a Zarr image in `FileInfo`. `CARTA.FileType` does not have it yet. */
const ZARR_FILE_TYPE = 7;

interface FileVersion {
    type?: number | null;
    size?: unknown;
    date?: unknown;
}

/** Whether a file is not the same as before. One that has the same size and date is. The size of a Zarr image is an estimate, so only its date counts. */
function isOtherFile(before: FileVersion | null | undefined, now: FileVersion | null | undefined): boolean {
    const hasOtherSize = now?.type !== ZARR_FILE_TYPE && Number(before?.size ?? 0) !== Number(now?.size ?? 0);
    return hasOtherSize || Number(before?.date ?? 0) !== Number(now?.date ?? 0);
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

/** An item that could not be restored, and what each choice of the user does with it. */
interface FailedItem {
    item: WorkspaceRecoveryItem;
    skip: () => void;
    /** Forgets the failure, so that the next pass sends the item again. */
    retry: (location?: WorkspaceFileLocation) => void;
}

/**
 * Sends everything that a new connection needs to know: one try, on one connection. It asks the user about what fails, and sends that
 * again or closes it. Apart from these choices, it changes nothing of the session until all is over. So if the connection is lost
 * again, the next try starts from the same state.
 */
class SessionRestoreRound {
    private readonly connectionNumber: number;
    private shownImages: FrameStore[];
    private images: FrameStore[];
    private readonly restored = new Map<FrameStore, Promise<void>>();
    /** The answer to each request for generated images: why which images are missing. */
    private readonly made = new Map<ImageGenerationRequest, Promise<Map<FrameStore, string>>>();
    private readonly done = new Set<FrameStore>();
    private readonly failures = new Map<FrameStore, string>();
    /** The images that can have other pixels than before, because their file is another one, or was written again */
    private readonly changed = new Set<FrameStore>();
    private readonly catalogs = new Map<number, Promise<void>>();
    private readonly catalogFailures = new Map<number, RestoreFailure>();
    /** The files that the user chose instead of those that could not be opened. */
    private readonly locations = new Map<FrameStore, WorkspaceFileLocation>();
    private readonly catalogLocations = new Map<number, WorkspaceFileLocation>();
    private readonly donePreviews = new Set<object>();
    /** The requests that make images, and how far they are. */
    private readonly partsDone = new Map<object, number>();
    private taskCount = 0;
    private doneCount = 0;
    private isOver = false;
    isCancelled = false;
    /** Ends the wait of a pass. What the user asks for again after a cancel is waited for, and can be cancelled too. */
    private stop: () => void = () => {};
    private stopped: Promise<void> | undefined;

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

    /** Restores the session. Returns undefined if the connection is lost again before the end. */
    async run(): Promise<{failures: RestoreFailure[]; closed: FrameStore[]} | undefined> {
        this.isOver = false;
        while (true) {
            this.stopped = new Promise(resolve => (this.stop = resolve));
            await Promise.race([this.send(), this.stopped]);
            if (this.isLost) {
                return undefined;
            }
            const failed = [...this.failedImages(), ...this.failedCatalogs()];
            if (!failed.length) {
                break;
            }
            const choices = await this.store.ask(failed.map(({item}) => item));
            if (this.isLost) {
                return undefined;
            }
            // First take the retries, because a skip looks at what is still wanted.
            failed.forEach(({retry}, index) => {
                const choice = choices[index];
                if (choice.action !== WorkspaceRecoveryAction.Skip) {
                    retry(choice.action === WorkspaceRecoveryAction.Repoint ? choice.location : undefined);
                }
            });
            failed.forEach(({skip}, index) => choices[index].action === WorkspaceRecoveryAction.Skip && skip());
        }
        this.isOver = true;

        // Only a cancel leaves something out here. A file that is still being opened then comes later, but a generated image does not.
        const closed = this.shownImages.filter(frame => frame.frameInfo.generated && !this.done.has(frame));
        const failures = closed.map(frame => ({name: nameOf(frame), reason: this.failures.get(frame) ?? CANCELLED_REASON}));
        // The backend needs the closed sources no more, because all that is made from them is there.
        this.images.filter(frame => !this.shownImages.includes(frame)).forEach(({frameInfo}) => this.appStore.backendService.closeFile(frameInfo.fileId));
        this.forget([...closed, ...this.images.filter(frame => !this.shownImages.includes(frame))]);
        return {failures, closed};
    }

    /** Sends what is not there yet, and waits until that has succeeded or failed. What the user has cancelled is not waited for again. */
    private async send(): Promise<void> {
        const newImages = this.images.filter(frame => !this.restored.has(frame));
        const oldCatalogs = new Set(this.catalogs.values());
        // The files come first, because later requests name them.
        this.images.filter(frame => !frame.frameInfo.generated).forEach(frame => this.restore(frame));
        this.images.forEach(frame => this.restore(frame));
        this.openCatalogs();
        const previews = this.remakePreviews();
        const newCatalogs = Array.from(this.catalogs.values()).filter(catalog => !oldCatalogs.has(catalog));
        await Promise.all([...newImages.map(frame => this.restore(frame).catch(() => {})), ...newCatalogs, ...(this.isCancelled ? [] : previews)]);
    }

    /** The images that are made from some images, also over several steps. */
    private madeFrom(sources: FrameStore[]): FrameStore[] {
        const found = new Set(sources);
        let count = 0;
        while (count !== found.size) {
            count = found.size;
            this.images.filter(image => sourcesOf(image).some(source => found.has(source))).forEach(image => found.add(image));
        }
        return Array.from(found).filter(image => !sources.includes(image));
    }

    /** The images that failed for their own reason, with one item for all images of a request. After a cancel, only files are left to ask about. */
    private failedImages(): FailedItem[] {
        const groups = new Map<object, FrameStore[]>();
        for (const frame of this.failures.keys()) {
            const isFromMissing = sourcesOf(frame).some(source => this.failures.has(source));
            if (isFromMissing || (this.isCancelled && (frame.frameInfo.generated || !this.shownImages.includes(frame)))) {
                continue;
            }
            const key = frame.generation?.request ?? frame;
            groups.set(key, [...(groups.get(key) ?? []), frame]);
        }
        return Array.from(groups.values(), frames => {
            const {frameInfo, stokesFiles, generation} = frames[0];
            const subject = frames.map(nameOf).join(", ");
            const label = `The image${frames.length > 1 ? "s" : ""} ${subject}${this.triedFile(this.locations.get(frames[0]))}`;
            const reason = Array.from(new Set(frames.map(frame => this.failures.get(frame)))).join(", ");
            const madeFromThem = this.madeFrom(frames);
            const isFile = !frameInfo.generated && !frameInfo.lelExpr && !stokesFiles?.length;
            return {
                item: {
                    kind: frameInfo.generated ? WorkspaceItemKind.GeneratedImage : WorkspaceItemKind.Image,
                    subject,
                    label,
                    reason,
                    message: `${label} could not be restored: ${reason}`,
                    repointKind: isFile ? "image" : undefined,
                    canRetry: !frameInfo.generated || !!generation,
                    dependents: this.closedWith([...frames, ...madeFromThem]).filter(name => !frames.some(frame => nameOf(frame) === name))
                },
                skip: () => this.leaveOut([...frames, ...madeFromThem]),
                retry: location => {
                    if (location) {
                        this.locations.set(frames[0], location);
                    }
                    [...frames, ...madeFromThem]
                        .filter(frame => this.failures.delete(frame))
                        .forEach(frame => {
                            this.restored.delete(frame);
                            if (frame.generation) {
                                this.made.delete(frame.generation.request);
                            }
                        });
                }
            };
        });
    }

    /** Names the file that was tried instead of the one that an item had. */
    private triedFile(location: WorkspaceFileLocation | undefined): string {
        return location ? ` from ${location.filename}` : "";
    }

    /** The names of what closes with some images: those that are shown, and the catalogs on them. */
    private closedWith(frames: FrameStore[]): string[] {
        const shown = frames.filter(frame => this.shownImages.includes(frame));
        const {catalogStore} = this.appStore;
        const catalogs = Array.from(catalogStore.catalogProfileStores).filter(([fileId]) => shown.some(({frameInfo}) => frameInfo.fileId === catalogStore.imageIdOf(fileId)));
        return [...shown.map(nameOf), ...catalogs.map(([, {catalogInfo}]) => `the catalog ${catalogInfo.fileInfo.name}`)];
    }

    private failedCatalogs(): FailedItem[] {
        const {catalogStore} = this.appStore;
        // A catalog closes with its image.
        const open = Array.from(this.catalogFailures).filter(([fileId]) => catalogStore.catalogProfileStores.has(fileId));
        return open.map(([fileId, {name, reason}]) => ({
            item: {
                kind: WorkspaceItemKind.Catalog,
                subject: name,
                label: `The catalog ${name}${this.triedFile(this.catalogLocations.get(fileId))}`,
                reason,
                message: `The catalog ${name} could not be restored: ${reason}`,
                repointKind: "catalog",
                canRetry: true,
                dependents: []
            },
            skip: () => {
                this.catalogFailures.delete(fileId);
                if (catalogStore.catalogProfileStores.has(fileId)) {
                    catalogStore.close(fileId);
                }
            },
            retry: location => {
                if (location) {
                    this.catalogLocations.set(fileId, location);
                }
                this.catalogFailures.delete(fileId);
                this.catalogs.delete(fileId);
            }
        }));
    }

    /** Closes images that the user skipped. */
    private leaveOut(frames: FrameStore[]) {
        const closed = frames.filter(frame => this.shownImages.includes(frame));
        this.forget(frames);
        this.store.close(closed);
        // A closed source is not needed any more if nothing that is left was made from it.
        const needed = withClosedSources(this.shownImages);
        const unneeded = this.images.filter(frame => !needed.includes(frame));
        unneeded.filter(frame => this.done.has(frame)).forEach(({frameInfo}) => this.appStore.backendService.closeFile(frameInfo.fileId));
        this.forget(unneeded);
    }

    private forget(frames: FrameStore[]) {
        const forgotten = new Set(frames);
        this.shownImages = this.shownImages.filter(frame => !forgotten.has(frame));
        this.images = this.images.filter(frame => !forgotten.has(frame));
        frames.forEach(frame => this.failures.delete(frame));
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
        const restored = (frame.frameInfo.generated ? this.make(frame) : this.count(this.open(frame))).then(async () => {
            // Before anything is made from the image
            if (frame.masks.length) {
                await this.appStore.sendMasks(frame);
            }
            this.done.add(frame);
            if (!this.isLost && this.shownImages.includes(frame) && !(this.isCancelled && frame.frameInfo.generated)) {
                this.store.markRestored(frame, this.changed.has(frame));
            }
        });
        restored.catch(error => {
            if (!this.images.includes(frame)) {
                return;
            }
            this.failures.set(frame, reasonOf(error));
            this.askAgain(!frame.frameInfo.generated);
        });
        this.restored.set(frame, restored);
        return restored;
    }

    /** Asks about a file that fails after a cancel, when the restore is already over. */
    private askAgain(isFile: boolean) {
        if (this.isOver && isFile && !this.isLost) {
            this.isOver = false;
            void this.store.resume(this);
        }
    }

    private async open(frame: FrameStore): Promise<void> {
        const {frameInfo, stokesFiles, hasAipsBeamSupport, axisPlaces} = frame;
        const {backendService} = this.appStore;
        const location = this.locations.get(frame);
        const directory = location?.directory ?? frameInfo.directory;
        const hdu = location ? (location.hdu ?? "") : frameInfo.hdu;
        let ack: CARTA.OpenFileAck.$Properties | null | undefined;
        if (stokesFiles?.length) {
            ack = (await backendService.loadStokeFiles(stokesFiles, frameInfo.fileId, frameInfo.renderMode)).openFileAck;
        } else {
            // The backend names a complex image by the expression of its amplitude, so take the name that opened it.
            // The user can choose others while the image is opened. Those are sent when it is there.
            const positions = axisPlaces.required;
            // The usual axes are not sent, so that another file is refused for its size and not for an axis that it does not have.
            const axes = frame.hasChosenAxes || Array.from(positions.values()).some(index => index > 0) ? axisPlaces.selection : undefined;
            try {
                ack = await backendService.loadFile(directory, location?.filename ?? frameInfo.openedFilename ?? frameInfo.fileInfo.name, hdu, frameInfo.fileId, frameInfo.lelExpr, hasAipsBeamSupport, axes);
            } catch (error) {
                if (axes && location) {
                    throw new Error(`${location.filename} cannot be shown with the axes of this image: ${reasonOf(error)}`);
                }
                throw error;
            }
            if (!isEqual(positions, axisPlaces.shown)) {
                this.changed.add(frame);
            }
            axisPlaces.confirm(positions);
        }
        const before = frameInfo.fileInfoExtended;
        const now = ack?.fileInfoExtended;
        const refuse = (reason: string) => {
            if (!this.isLost) {
                backendService.closeFile(frameInfo.fileId);
            }
            throw new Error(reason);
        };
        if (now && (["width", "height", "depth", "stokes"] as const).some(size => now[size] !== before[size])) {
            refuse(location ? `${location.filename} has another size` : "the file has another size now");
        }
        if (frameInfo.lelExpr) {
            // The files of the expression are not known.
            this.changed.add(frame);
        } else if (now && (location || isOtherFile(frameInfo.fileInfo, ack?.fileInfo))) {
            // The image keeps its coordinates and its regions, so they have to fit the file.
            if (now.astFrameSet !== before.astFrameSet || now.description?.unit !== before.description?.unit) {
                refuse(location ? `${location.filename} has other coordinates or another unit` : "the file has other coordinates or another unit now");
            }
            this.changed.add(frame);
            if (!this.isLost) {
                const source = {directory, filename: location?.filename ?? frameInfo.openedFilename, hdu};
                frame.setFile(source, ack?.fileInfo as CARTA.FileInfo, now as CARTA.FileInfoExtended, ack?.beamTable ?? []);
            }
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
                    this.images.filter(image => image.frameInfo.generated && image.generation?.request === request && !this.done.has(image))
                )
            );
            this.made.set(request, answer);
        }
        const reason = (await answer).get(frame);
        if (reason !== undefined) {
            throw new Error(reason);
        }
        if (sourcesOf(frame).some(source => this.changed.has(source))) {
            this.changed.add(frame);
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

        const {source, regionId, plane, masks, axisPositions} = request;
        const region = requestShapeOf(source, regionId, request);
        const nextFileId = () => fileIds.shift()!;
        if (request.type === "moment") {
            // Images are told apart by their moments. Without them, all images have to be there.
            const moments = frames.map(frame => frame.generation?.moment);
            const isKnown = moments.every(moment => moment !== undefined);
            if (!isKnown && frames.length !== request.moments.length) {
                throw new Error("it is not known which moments the images show");
            }
            const {channelRange, mask, pixelRange, pixelRangeUnit, restFreq} = request;
            const settings = {fileId: source.frameInfo.fileId, moments: isKnown ? (moments as CARTA.Moment[]) : request.moments, regionId, spectralRange: channelRange, mask, pixelRange, pixelRangeUnit, keep: true, restFreq};
            const message = momentCalculationOf(settings, source, region, plane, nextFileId);
            const {images} = await send(
                message,
                this.appStore.sendWith(source, {masks, axisPositions}, () => backendService.requestMoment(message))
            );
            for (const {output, outcome} of images ?? []) {
                const frame = outcome?.code ? frames.find(({frameInfo}) => frameInfo.fileId === output?.fileId) : undefined;
                if (frame) {
                    missing.set(frame, outcome?.message || `${MOMENT_TEXT.get(output?.moment as CARTA.Moment)?.text ?? "the moment"} cannot be made`);
                }
            }
        } else if (request.type === "pv") {
            const {width, channelRange} = request;
            const message = pvCalculationOf({fileId: source.frameInfo.fileId, regionId, width, spectralRange: channelRange ?? null, reverse: request.reverse, keep: true}, source, region, plane, nextFileId);
            await send(
                message,
                this.appStore.sendWith(source, {masks, axisPositions}, () => backendService.requestPV(message))
            );
        } else {
            const {fovInfo, initialValues, fixedParams, offset, solver} = request;
            const model = frames.find(frame => frame.generation?.fittingImage === "model");
            const residual = frames.find(frame => frame.generation?.fittingImage === "residual");
            // The model takes the first ID.
            fileIds.splice(0, fileIds.length, ...[model, residual].filter(frame => !!frame).map(({frameInfo}) => frameInfo.fileId));
            const settings = {fileId: source.frameInfo.fileId, regionId, fovInfo, initialValues, fixedParams, offset, solver, createModelImage: !!model, createResidualImage: !!residual};
            const message = fittingCalculationOf(settings, source, region, plane, nextFileId);
            await send(
                message,
                this.appStore.sendWith(source, {masks, axisPositions}, () => backendService.requestFitting(message))
            );
        }
        return missing;
    }

    private openCatalogs() {
        this.appStore.catalogStore.catalogProfileStores.forEach((profileStore, fileId) => {
            if (!profileStore.isFileBasedCatalog || this.catalogs.has(fileId)) {
                return;
            }
            const opened = this.count(this.openCatalog(fileId, profileStore)).catch(error => {
                this.catalogFailures.set(fileId, {name: profileStore.catalogInfo.fileInfo.name ?? "", reason: reasonOf(error)});
                this.askAgain(true);
            });
            this.catalogs.set(fileId, opened);
        });
    }

    private async openCatalog(fileId: number, profileStore: AbstractCatalogProfileStore): Promise<void> {
        const {backendService, catalogStore} = this.appStore;
        const {catalogInfo, catalogHeader} = profileStore;
        const location = this.catalogLocations.get(fileId);
        const ack = await backendService.loadCatalogFile(location?.directory ?? catalogInfo.directory, location?.filename ?? catalogInfo.fileInfo.name ?? "", fileId, 0);
        if (this.isLost) {
            return;
        }
        const isOtherCatalog = isOtherFile({size: catalogInfo.fileInfo.fileSize, date: catalogInfo.fileInfo.date}, {size: ack.fileInfo?.fileSize, date: ack.fileInfo?.date});
        if (location || isOtherCatalog) {
            // The filters, the plots and the columns that the user chose have to fit the file.
            const columnsOf = (headers: CARTA.CatalogHeader.$Properties[]) =>
                headers
                    .map(({columnIndex, name, dataType, units}) => `${columnIndex} ${name} ${dataType} ${units}`)
                    .sort()
                    .join();
            if (ack.dataSize !== catalogInfo.dataSize || columnsOf(ack.headers ?? []) !== columnsOf(catalogHeader)) {
                backendService.closeCatalogFile(fileId);
                throw new Error(location ? `${location.filename} has other columns or another number of rows` : "the file has other columns or another number of rows now");
            }
            runInAction(
                () => (profileStore.catalogInfo = {...catalogInfo, directory: location?.directory ?? catalogInfo.directory, fileInfo: ack.fileInfo ?? {...catalogInfo.fileInfo, name: location?.filename ?? catalogInfo.fileInfo.name}})
            );
            catalogStore.reloadRows(fileId);
        } else {
            catalogStore.requestInterruptedRows(fileId);
        }
    }

    /** Makes the PV previews again when the images that they show are there. A preview whose image was closed stays as it is. */
    private remakePreviews(): Promise<void>[] {
        return Array.from(this.appStore.widgetsStore.pvGeneratorWidgets.values(), async generator => {
            const images = generator.previewFileIds.map(fileId => this.shownImages.find(({frameInfo}) => frameInfo.fileId === fileId));
            if (!images.length || images.includes(undefined) || this.donePreviews.has(generator)) {
                return;
            }
            try {
                await Promise.all(images.map(frame => this.restore(frame!)));
            } catch {
                return;
            }
            // A pass can end by a cancel, and the next one starts then while this one still waits.
            if (!this.isLost && !this.donePreviews.has(generator)) {
                this.donePreviews.add(generator);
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
    /** What could not be restored, while the user chooses what to do with it. */
    @observable.ref recovery: WorkspaceRecoveryStore | undefined = undefined;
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
        if (this.recovery) {
            this.recovery.abandon();
            this.recovery = undefined;
            this.appStore.fileBrowserStore.cancelFilePick();
        }
        this.isRunning = false;
        this.missingImages.clear();
        this.appStore.frames.forEach(frame => this.missingImages.add(frame));
    }

    /** @param hasChanged - whether the image can have other pixels than before */
    @action markRestored(frame: FrameStore, hasChanged: boolean) {
        this.missingImages.delete(frame);
        this.appStore.showRestoredImage(frame, hasChanged);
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
        await this.finish(round);
    }

    /** Continues a round that was over, because of a file that failed after a cancel. */
    @action async resume(round: SessionRestoreRound): Promise<void> {
        if (this.round === round) {
            this.isRunning = true;
            await this.finish(round);
        }
    }

    private async finish(round: SessionRestoreRound): Promise<void> {
        const result = await round.run();
        if (!result || this.round !== round) {
            return;
        }
        runInAction(() => (this.isRunning = false));
        this.close(result.closed);
        this.report(result.failures, result.closed.length > 0);
    }

    /** Lets the user choose what to do with each item that could not be restored. A loss of the connection skips all. */
    async ask(items: WorkspaceRecoveryItem[]): Promise<WorkspaceRecoveryChoice[]> {
        const recovery = new WorkspaceRecoveryStore("Could not restore", items);
        runInAction(() => (this.recovery = recovery));
        const choices = await recovery.decided;
        runInAction(() => {
            if (this.recovery === recovery) {
                this.recovery = undefined;
            }
        });
        return choices;
    }

    /** Closes images that the backend does not have. */
    @action close(frames: FrameStore[]) {
        frames.forEach(frame => {
            this.missingImages.delete(frame);
            this.appStore.closeFile(frame, false);
        });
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
