import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {openFrameOf} from "./AnalysisJobs";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The file types that an image can be saved as. */
const SAVE_FILE_TYPES: Record<string, CARTA.FileType> = {CASA: CARTA.FileType.CASA, FITS: CARTA.FileType.FITS};

/** The settings of a save job. */
export interface SaveFileSettings {
    /** The folder, as the file browser shows it: relative to the top-level folder of the backend. */
    directory: string;
    filename: string;
    /** "CASA" or "FITS". The default is CASA for a CASA image, and FITS for the others, as in the Save dialog. */
    fileType?: string;
    /** A closed region to cut out. The default, 0, saves the whole image. */
    regionId?: number;
    /** The channels to save: [first, last], or [first, last, 1]. The default is all channels. The backend saves every channel in the range, so a stride other than 1 is refused. */
    channels?: number[];
    /** The Stokes indices to save: [first, last] or [first, last, stride]. The default is all Stokes. */
    stokes?: number[];
    dropDegenerateAxes?: boolean;
    /** A new rest frequency in Hz. The default keeps the rest frequency of the image. */
    restFreq?: number;
    /** Whether to replace an existing file. The default is false. */
    overwrite?: boolean;
}

/** What a save job returns. */
export interface SaveFileResult {
    fileId: number;
    directory: string;
    filename: string;
    /** The path of the new file, relative to the top-level folder of the backend. */
    path: string;
}

/** The message, and whether the file exists, of a save that the backend refused. */
interface SaveFileFailure {
    message?: string | null;
    overwriteConfirmationRequired?: boolean | null;
}

/**
 * Returns a range [first, last, stride] of indices from 0 to `count` - 1.
 *
 * @throws A `ScriptingError` when the range is not valid.
 */
function rangeOf(range: unknown, count: number, name: string): number[] {
    if (!Array.isArray(range) || range.length < 2 || range.length > 3 || !range.every(value => Number.isInteger(value))) {
        throw new ScriptingError("invalid_settings", `Give the ${name} as [first, last] or [first, last, stride], as whole numbers`);
    }
    const [first, last, stride = 1] = range as number[];
    if (first < 0 || last >= count || first > last || stride < 1) {
        throw new ScriptingError("invalid_settings", `The ${name} must be from 0 to ${count - 1}, with the first not after the last and a stride of at least 1`);
    }
    return [first, last, stride];
}

/**
 * A job that saves an image, or a part of it, as a new file on the backend. It does not change the
 * active image, show toasts or open the file browser.
 *
 * The backend cannot stop a save. Cancelling the job only stops waiting for it: the backend still
 * writes the file.
 */
export class SaveFileJob extends ScriptingJob {
    @observable private resultValue: SaveFileResult | null = null;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        private readonly frame: FrameStore,
        private readonly saveSettings: Required<Omit<SaveFileSettings, "restFreq">> & {restFreq: number | null}
    ) {
        super(id, "saveFile");
        makeObservable(this);
    }

    /**
     * Starts to save the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, when the
     *         storage is read-only, when the image cannot be saved, or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, fileId: number, settings: SaveFileSettings): SaveFileJob {
        const frame = openFrameOf(appStore, fileId);
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the save settings as an object");
        }
        if (appStore.isReadOnly) {
            throw new ScriptingError("read_only", "The backend does not save files in read-only mode");
        }
        if (frame.isSpectralAxisNonlinear) {
            throw new ScriptingError("unsupported_image", `Image ${fileId} has a nonlinear spectral axis, so it cannot be saved`);
        }
        const directory = typeof settings.directory === "string" ? settings.directory : "";
        const filename = typeof settings.filename === "string" ? settings.filename.trim() : "";
        if (!filename || filename.includes("/")) {
            throw new ScriptingError("invalid_settings", `The file name "${String(settings.filename ?? "")}" is empty or has a "/"`);
        }
        const defaultType = frame.frameInfo.fileInfo?.type === CARTA.FileType.CASA ? "CASA" : "FITS";
        const fileType = settings.fileType ?? defaultType;
        if (!(fileType in SAVE_FILE_TYPES)) {
            throw new ScriptingError("invalid_settings", `The file type must be ${Object.keys(SAVE_FILE_TYPES).join(" or ")}`);
        }
        const regionId = settings.regionId ?? 0;
        if (regionId !== 0 && !frame.getRegion(regionId)?.isClosedRegion) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`);
        }
        const numChannels = frame.numChannels;
        const channels = settings.channels === undefined || settings.channels === null ? (numChannels > 1 ? [0, numChannels - 1, 1] : []) : rangeOf(settings.channels, numChannels, "channels");
        if (channels[2] !== undefined && channels[2] !== 1) {
            throw new ScriptingError("invalid_settings", "The backend saves every channel in the range, so the channel stride must be 1");
        }
        const numStokes = frame.frameInfo.fileInfoExtended?.stokes ?? 1;
        const stokes = settings.stokes === undefined || settings.stokes === null ? [] : rangeOf(settings.stokes, numStokes, "Stokes indices");
        const restFreq = settings.restFreq === undefined || settings.restFreq === null ? null : Number(settings.restFreq);
        if (restFreq !== null && !(restFreq > 0)) {
            throw new ScriptingError("invalid_settings", "The rest frequency must be a positive number of Hz");
        }
        const job = new SaveFileJob(id, frame, {
            directory,
            filename,
            fileType,
            regionId,
            channels,
            stokes,
            dropDegenerateAxes: settings.dropDegenerateAxes === true,
            restFreq,
            overwrite: settings.overwrite === true
        });
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const backendService = appStore.backendService;
        // The backend answers nothing when the connection is lost, so watch the connection.
        this.disposeWatch = reaction(
            () => backendService.connectionStatus === ConnectionStatus.ACTIVE,
            isConnected => {
                if (!isConnected) {
                    this.end("failed", "the connection to the backend was lost", "connection_lost");
                }
            },
            {fireImmediately: true}
        );
        if (!this.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.disposeWatch();
            this.disposeWatch = undefined;
            return;
        }
        const {directory, filename, fileType, regionId, channels, stokes, restFreq} = this.saveSettings;
        const shouldKeepDegenerateAxes = !this.saveSettings.dropDegenerateAxes;
        const shouldOverwrite = this.saveSettings.overwrite;
        const fileId = this.frame.frameInfo.fileId;
        try {
            await backendService.saveFile(fileId, directory, filename, SAVE_FILE_TYPES[fileType], regionId === 0 ? undefined : regionId, channels, stokes, shouldKeepDegenerateAxes, restFreq ?? NaN, shouldOverwrite);
            runInAction(() => {
                this.resultValue = {fileId, directory, filename, path: directory ? `${directory.replace(/\/+$/, "")}/${filename}` : filename};
            });
            this.end("done");
        } catch (err) {
            const failure = err as SaveFileFailure;
            const message = (failure?.message || (err instanceof Error ? err.message : "")).trim().replace(/\.$/, "") || "the backend could not save the file";
            this.end("failed", message, failure?.overwriteConfirmationRequired ? "file_exists" : "request_failed");
        }
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): SaveFileResult | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.frame.frameInfo.fileId, ...this.saveSettings};
    }

    /** Stops waiting for the save. The backend cannot stop it, so the file is still written. */
    cancel() {
        this.end("cancelled");
    }
}
