import {type CARTA} from "carta-protobuf";
import {flowResult, makeObservable, observable, runInAction} from "mobx";

import {HipsCoord, HipsProjection} from "enums";
import {type AppStore, HIPS_CONSTRAINT} from "stores";

import {watchJobImage} from "./JobWatch";
import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The settings of a job that loads an image of a HiPS survey. Give the name of an object or a center. */
export interface HipsImageSettings {
    /** The ID of the survey, such as "CDS/P/DSS2/red". */
    survey: string;
    /** The object that the image is centered on. */
    object?: string;
    /** The center of the image in ICRS degrees. */
    center?: {ra: number; dec: number};
    /** The size of the longer side of the image on the sky, in degrees. */
    fieldOfView: number;
    /** The size of the image in pixels. */
    size: {width: number; height: number};
    /** The projection, such as "SIN". The default is "TAN". */
    projection?: HipsProjection;
    /** The coordinate system of the image: "icrs" or "galactic". The default is "icrs". */
    coordinateSystem?: HipsCoord;
    /** The rotation of the image in degrees, from 0 to 360. The default is 0. */
    rotation?: number;
}

/** The settings after the defaults are filled in. */
type HipsImageQuery = Required<Omit<HipsImageSettings, "object" | "center">> & {object: string | null; center: {ra: number; dec: number} | null};

/** The image that a job loaded. */
export interface HipsImageResult {
    fileId: number;
    name: string;
}

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns the settings with the defaults, or throws a `ScriptingError`. The limits are those of the Online Data Query dialog. */
function queryOf(settings: HipsImageSettings): HipsImageQuery {
    const {center, fieldOfView, size, projection = HipsProjection.TAN, coordinateSystem = HipsCoord.Icrs, rotation = 0} = settings ?? {};
    const {MinDimension: minSide, MaxDimension: maxPixels, MinFov: minFov, MaxFov: maxFov, MinRotAngle: minRotation, MaxRotAngle: maxRotation} = HIPS_CONSTRAINT;
    const textOf = (text: unknown) => (typeof text === "string" ? text.trim() : "");
    const survey = textOf(settings?.survey);
    const object = textOf(settings?.object);
    if (!survey) {
        throw invalid("Give the ID of a HiPS survey");
    }
    if (!center === !object) {
        throw invalid("Give either a center or the name of an object");
    }
    if (center && (!Number.isFinite(center.ra) || !Number.isFinite(center.dec) || Math.abs(center.dec) > 90)) {
        throw invalid("The center must have a right ascension and a declination in degrees");
    }
    if (!Number.isFinite(fieldOfView) || fieldOfView <= minFov || fieldOfView > maxFov) {
        throw invalid(`The field of view must be more than ${minFov} and at most ${maxFov} degrees`);
    }
    if (!Number.isInteger(size?.width) || !Number.isInteger(size?.height) || Math.min(size.width, size.height) < minSide || size.width * size.height > maxPixels) {
        throw invalid(`The width and the height must be whole numbers from ${minSide}, with at most ${maxPixels} pixels in the image`);
    }
    if (!Object.values(HipsProjection).includes(projection)) {
        throw invalid(`The projection must be one of ${Object.values(HipsProjection).join(", ")}`);
    }
    if (!Object.values(HipsCoord).includes(coordinateSystem)) {
        throw invalid(`The coordinate system must be one of ${Object.values(HipsCoord).join(", ")}`);
    }
    if (!Number.isFinite(rotation) || rotation < minRotation || rotation > maxRotation) {
        throw invalid(`The rotation must be from ${minRotation} to ${maxRotation} degrees`);
    }
    return {
        survey,
        object: object || null,
        center: center ? {ra: ((center.ra % 360) + 360) % 360, dec: center.dec} : null,
        fieldOfView,
        size: {width: size.width, height: size.height},
        projection,
        coordinateSystem,
        rotation
    };
}

/**
 * A job that loads an image of a HiPS survey. The backend cannot stop the request. When the job ends
 * early, the image is closed when it arrives and is never shown.
 */
export class HipsImageJob extends ScriptingJob {
    @observable.ref private resultValue: HipsImageResult | null = null;
    private readonly abort = new AbortController();
    private endWatch: () => void = () => {};

    private constructor(
        id: number,
        private readonly query: HipsImageQuery
    ) {
        super(id, "hipsImage");
        makeObservable<HipsImageJob, "resultValue">(this);
    }

    /**
     * Starts a job that loads an image.
     *
     * @throws A `ScriptingError` when a workspace is loading or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, settings: HipsImageSettings): HipsImageJob {
        if (appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const job = new HipsImageJob(id, queryOf(settings));
        job.endWatch = watchJobImage(job, appStore, undefined);
        if (job.isRunning) {
            void job.run(appStore);
        } else {
            // The job ended while the watch was made.
            job.endWatch();
        }
        return job;
    }

    private async run(appStore: AppStore) {
        const {survey, object, center, fieldOfView, size, projection, coordinateSystem, rotation} = this.query;
        const request: CARTA.RemoteFileRequest.$Properties = {
            hips: survey,
            width: size.width,
            height: size.height,
            ...(center ? {ra: center.ra, dec: center.dec} : {object: object ?? ""}),
            fov: fieldOfView,
            coordsys: coordinateSystem,
            projection,
            rotationAngle: rotation
        };
        try {
            const frame = await flowResult(appStore.loadRemoteFile(request, this.abort.signal));
            if (!this.isRunning) {
                return;
            }
            if (!frame) {
                this.end("failed", "the image was closed", "image_closed");
                return;
            }
            const {fileId, fileInfo} = frame.frameInfo;
            runInAction(() => (this.resultValue = {fileId, name: fileInfo.name ?? ""}));
            this.end("done");
        } catch (err) {
            this.end("failed", reasonOf(err));
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): HipsImageResult | null {
        return this.resultValue;
    }

    get settings(): HipsImageQuery {
        return {...this.query, size: {...this.query.size}, center: this.query.center && {...this.query.center}};
    }

    /** Ends the job. The image is closed when it arrives. */
    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.abort.abort();
        this.endWatch();
    }
}
