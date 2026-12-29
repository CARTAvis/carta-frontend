import {CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction} from "mobx";

import {RegionId} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {type OwnedRegionShape} from "stores/ImageGeneration/ImageGenerationRequests";
import {regionShapeMessageOf} from "stores/ImageGeneration/ImageSelections";
import {errorCodeOf, messageOf} from "utilities/scripting/errors";

import {analysisRegionOf, AREA_TYPES, openFrameOf, type ScriptingShape, scriptingShapeOf} from "./AnalysisJobs";
import {axisRangeSettingsOf, axisRangesOf} from "./ImageAxes";
import {watchConnection} from "./JobWatch";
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
    /** A closed region to cut out. The default, -1, saves the whole image. */
    regionId?: number;
    /** The shape to cut out in place of a region. */
    shape?: ScriptingShape;
    /** The channels to save: [first, last] or [first, last, stride]. The default is all channels. */
    channels?: number[];
    /** The Stokes indices to save: [first, last] or [first, last, stride]. The default is all Stokes. */
    stokes?: number[];
    dropDegenerateAxes?: boolean;
    /** Whether to save also the pixels that a mask of the image hides. The default saves them as NaN. */
    ignoreMask?: boolean;
    /** A new rest frequency in Hz. The default keeps the rest frequency of the image. */
    restFreq?: number;
    /**
     * The places to save on the axes that the image does not use, by the name of the axis: [first, last], [first, last, step] with both
     * ends, or "current" for the shown place. The default saves all of them.
     */
    axisRanges?: Record<string, number[] | "current">;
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

/**
 * Returns a range [first, last, stride] of indices from 0 to `count` - 1.
 *
 * @throws A `ScriptingError` when the range is not valid.
 */
function rangeOf(range: unknown, count: number, name: string, parameter: string): number[] {
    if (!Array.isArray(range) || range.length < 2 || range.length > 3 || !range.every(value => Number.isInteger(value))) {
        throw new ScriptingError("invalid_settings", `Give the ${name} as [first, last] or [first, last, stride], as whole numbers`, parameter);
    }
    const [first, last, stride = 1] = range as number[];
    if (first < 0 || last >= count || first > last || stride < 1) {
        throw new ScriptingError("invalid_settings", `The ${name} must be from 0 to ${count - 1}, with the first not after the last and a stride of at least 1`, parameter);
    }
    return [first, last, stride];
}

/**
 * A job that saves an image, or a part of it, as a new file on the backend. It does not change the
 * active image, show toasts or open the file browser. The backend writes a temporary file first, so
 * cancelling the job leaves no part of a file, and keeps the older file of the same name.
 */
export class SaveFileJob extends ScriptingJob {
    @observable private resultValue: SaveFileResult | null = null;
    private disposeWatch: (() => void) | undefined;
    private cancelRequest: (() => void) | undefined;

    private constructor(
        id: number,
        private readonly frame: FrameStore,
        private readonly region: OwnedRegionShape | undefined,
        private readonly saveSettings: Required<Omit<SaveFileSettings, "restFreq" | "shape" | "regionId" | "axisRanges">> & {regionId: number | null; restFreq: number | null},
        private readonly axisRanges: CARTA.AxisRange.$Properties[]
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
            throw new ScriptingError("invalid_settings", "Give the save settings as an object", "settings");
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
            throw new ScriptingError("invalid_settings", `The file name "${String(settings.filename ?? "")}" is empty or has a "/"`, "settings.filename");
        }
        const defaultType = frame.frameInfo.fileInfo?.type === CARTA.FileType.CASA ? "CASA" : "FITS";
        const fileType = settings.fileType ?? defaultType;
        if (!Object.hasOwn(SAVE_FILE_TYPES, fileType)) {
            throw new ScriptingError("invalid_settings", `The file type must be ${Object.keys(SAVE_FILE_TYPES).join(" or ")}`, "settings.fileType");
        }
        const regionId = settings.shape ? (settings.regionId ?? null) : (settings.regionId ?? RegionId.IMAGE);
        const region = analysisRegionOf(appStore, frame, regionId, settings.shape, AREA_TYPES, "closed region", "settings.regionId");
        const numChannels = frame.numChannels;
        const channels = settings.channels === undefined || settings.channels === null ? (numChannels > 1 ? [0, numChannels - 1, 1] : []) : rangeOf(settings.channels, numChannels, "channels", "settings.channels");
        const numStokes = frame.frameInfo.fileInfoExtended?.stokes ?? 1;
        const stokes = settings.stokes === undefined || settings.stokes === null ? [] : rangeOf(settings.stokes, numStokes, "Stokes indices", "settings.stokes");
        const restFreq = settings.restFreq === undefined || settings.restFreq === null ? null : Number(settings.restFreq);
        if (restFreq !== null && !(restFreq > 0)) {
            throw new ScriptingError("invalid_settings", "The rest frequency must be a positive number of Hz", "settings.restFreq");
        }
        const axisRanges = axisRangesOf(frame, settings.axisRanges);
        const saveSettings = {
            directory,
            filename,
            fileType,
            regionId,
            channels,
            stokes,
            dropDegenerateAxes: settings.dropDegenerateAxes === true,
            restFreq,
            overwrite: settings.overwrite === true,
            ignoreMask: settings.ignoreMask === true
        };
        const job = new SaveFileJob(id, frame, region, saveSettings, axisRanges);
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const {backendService} = appStore;
        this.disposeWatch = watchConnection(appStore, (reason, message) => this.fail(reason, message));
        const {directory, filename, fileType, channels, stokes, restFreq, dropDegenerateAxes: shouldDropAxes, overwrite: shouldOverwrite, ignoreMask: isMaskIgnored} = this.saveSettings;
        const fileId = this.frame.frameInfo.fileId;
        const region = this.region && regionShapeMessageOf(this.region.shape, this.region.owner);
        try {
            const ack = await backendService.saveFile(fileId, directory, filename, SAVE_FILE_TYPES[fileType], region, channels, stokes, !shouldDropAxes, restFreq ?? NaN, shouldOverwrite, isMaskIgnored, this.axisRanges, sent => {
                // Only this request. Another save can write the same file, and an answered request is not found any more.
                this.cancelRequest = () => backendService.cancelMessages(message => message === sent);
            });
            this.notes.push(...(ack.outcome?.notes ?? []));
            runInAction(() => {
                this.resultValue = {fileId, directory, filename, path: directory ? `${directory.replace(/\/+$/, "")}/${filename}` : filename};
            });
            this.end("done");
        } catch (err) {
            if (errorCodeOf(err) === CARTA.ErrorCode.ERROR_FILE_EXISTS) {
                this.fail("file_exists", messageOf(err));
            } else {
                this.failRequest(err);
            }
        }
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.status !== "done") {
            this.cancelRequest?.();
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): SaveFileResult | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.frame.frameInfo.fileId, ...this.saveSettings, axisRanges: axisRangeSettingsOf(this.frame, this.axisRanges), shape: scriptingShapeOf(this.region)};
    }

    cancel() {
        this.end("cancelled");
    }
}
