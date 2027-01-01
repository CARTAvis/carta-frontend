import {type CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction} from "mobx";

import {type AppStore} from "stores";

import {axesSelectionOf, type AxesSettings} from "./ImageAxes";
import {watchConnection} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** What to open: a file or an expression in `directory`, or `stokesFiles`. */
export interface OpenImageSettings extends AxesSettings {
    directory: string;
    /** The name of the file, or the expression. */
    file?: string;
    hdu?: string;
    isExpression?: boolean;
    /** The files of a hypercube, one for each polarization. */
    stokesFiles?: CARTA.StokesFile.$Properties[];
    /** False closes the open images first. Null refuses the request when an image is open, so that no image of the user is closed by mistake. */
    append?: boolean | null;
    /** Only for an image that is appended. The default is true. */
    makeActive?: boolean;
    updateDirectory?: boolean;
}

/**
 * A job that opens an image, as the file browser does. A slow disk can need minutes for it. An image that comes after the job was cancelled is
 * closed again.
 */
export class OpenImageJob extends ScriptingJob {
    @observable.ref private resultValue: {fileId: number} | null = null;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        readonly settings: OpenImageSettings
    ) {
        super(id, "openImage");
        makeObservable(this);
    }

    /**
     * @param runCall - runs code as a part of the script, so that the changes that it makes are not those of the user.
     * @throws A `ScriptingError` when a workspace is loading, or when images are open and the script does not say what to do with them.
     */
    static start(id: number, appStore: AppStore, settings: OpenImageSettings, runCall: <T>(execute: () => T) => T): OpenImageJob {
        if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
            throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
        }
        if (typeof settings.directory !== "string" || (!settings.stokesFiles && !(typeof settings.file === "string" && settings.file))) {
            throw new ScriptingError("invalid_settings", "Give the directory and the file", "settings.file");
        }
        const job = new OpenImageJob(id, settings);
        job.checkOpenImages(appStore);
        void job.run(appStore, runCall);
        return job;
    }

    private checkOpenImages(appStore: AppStore) {
        if (appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const count = appStore.frames.length;
        if ((this.settings.append ?? null) === null && (count > 0 || appStore.openingImageCount > 0)) {
            throw new ScriptingError("images_open", count > 0 ? `${count} image${count === 1 ? " is" : "s are"} open` : "An image is being opened");
        }
    }

    private async run(appStore: AppStore, runCall: <T>(execute: () => T) => T) {
        this.disposeWatch = watchConnection(appStore, (reason, text) => this.fail(reason, text));
        try {
            const {directory, file = "", hdu = "", isExpression = false, stokesFiles, makeActive: shouldMakeActive = true, updateDirectory: shouldUpdateDirectory = false} = this.settings;
            const axes = stokesFiles ? undefined : await axesSelectionOf(appStore, directory, file, hdu, this.settings);
            if (!this.isRunning) {
                return;
            }
            // The user can have opened an image while the axes were read.
            this.checkOpenImages(appStore);
            const isAppended = this.settings.append === true;
            // The flows return a promise. The images are closed in this step.
            const opening = runCall((): unknown => {
                if (stokesFiles) {
                    return isAppended ? appStore.appendConcatFile(stokesFiles, directory, hdu) : appStore.openConcatFile(stokesFiles, directory, hdu);
                }
                return isAppended ? appStore.appendFile(directory, file, hdu, isExpression, shouldMakeActive, shouldUpdateDirectory, axes) : appStore.openFile(directory, file, hdu, isExpression, shouldUpdateDirectory, axes);
            });
            const opened = (await opening) as number | {frameInfo: {fileId: number}} | null | undefined;
            const fileId = typeof opened === "number" ? opened : opened?.frameInfo.fileId;
            const frame = appStore.frames.find(({frameInfo}) => frameInfo.fileId === fileId);
            if (!this.isRunning) {
                if (frame) {
                    runCall(() => appStore.closeFile(frame, false));
                }
            } else if (fileId === undefined) {
                this.fail("request_failed", "the image could not be opened");
            } else if (frame) {
                runInAction(() => (this.resultValue = {fileId}));
                this.end("done");
            } else {
                this.fail("image_closed", "the image was closed");
            }
        } catch (err) {
            if (err instanceof ScriptingError) {
                this.failWith(err);
            } else {
                this.failRequest(err);
            }
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): {fileId: number} | null {
        return this.resultValue;
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.disposeWatch?.();
    }
}
