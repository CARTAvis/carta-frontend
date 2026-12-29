import {type CARTA} from "carta-protobuf";
import {flowResult, makeObservable, observable, runInAction} from "mobx";

import {HipsCoord, HipsProjection} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {watchConnection} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The settings of a query for an image of a sky survey (HiPS). */
export interface HipsImageSettings {
    /** The ID of the survey, such as "CDS/P/DSS2/red". */
    survey: string;
    /** The center, as ICRS right ascension and declination in degrees. Give it, or `objectName`. */
    center?: {ra: number; dec: number} | null;
    /** The name of an object at the center. The service looks up its position. */
    objectName?: string | null;
    /** The size in pixels. */
    width: number;
    height: number;
    /** The size on the sky of the longer side, in degrees. */
    fov: number;
    /** The default is "TAN". */
    projection?: HipsProjection;
    /** The default is "icrs". */
    coordinateSystem?: HipsCoord;
    /** The rotation in degrees. The default is 0. */
    rotationAngle?: number;
}

type CheckedSettings = Required<HipsImageSettings>;

/** @throws A `ScriptingError` for the setting `name` when `isValid` is false. */
function check(isValid: boolean, name: string, message: string) {
    if (!isValid) {
        throw new ScriptingError("invalid_settings", message, `settings.${name}`);
    }
}

/** @throws A `ScriptingError` when the settings are not valid. The limits are those of the Online Data Query dialog. */
function settingsOf({hipsQueryStore}: AppStore, settings: HipsImageSettings): CheckedSettings {
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
    }
    const {MinDimension: minSide, MaxDimension: maxPixels, MinFov: minFov, MaxFov: maxFov, MinRotAngle: minAngle, MaxRotAngle: maxAngle} = hipsQueryStore.hipsConstraint;
    const {width, height, fov, center = null, projection = HipsProjection.TAN, coordinateSystem = HipsCoord.Icrs, rotationAngle = 0} = settings;
    const survey = typeof settings.survey === "string" ? settings.survey.trim() : "";
    const objectName = typeof settings.objectName === "string" ? settings.objectName.trim() : "";
    check(survey.length > 0, "survey", "Give the ID of a survey, such as CDS/P/DSS2/red");
    if ((center === null) === !objectName) {
        throw new ScriptingError("invalid_settings", "Give either the center or the object name");
    }
    const isCenterValid = center === null || (typeof center === "object" && Number.isFinite(center.ra) && Number.isFinite(center.dec) && Math.abs(center.dec) <= 90);
    check(isCenterValid, "center", "Give the center as {ra, dec} in degrees");
    check(Number.isInteger(width) && width >= minSide, "width", `The width must be a whole number of at least ${minSide}`);
    check(Number.isInteger(height) && height >= minSide, "height", `The height must be a whole number of at least ${minSide}`);
    if (width * height > maxPixels) {
        throw new ScriptingError("invalid_settings", `The image can have at most ${maxPixels} pixels`);
    }
    check(Number.isFinite(fov) && fov > minFov && fov <= maxFov, "fov", `The field of view must be above ${minFov} and at most ${maxFov} degrees`);
    check(Object.values(HipsProjection).includes(projection), "projection", `The projection must be one of: ${Object.values(HipsProjection).join(", ")}`);
    check(Object.values(HipsCoord).includes(coordinateSystem), "coordinateSystem", `The coordinate system must be one of: ${Object.values(HipsCoord).join(", ")}`);
    check(Number.isFinite(rotationAngle) && rotationAngle >= minAngle && rotationAngle <= maxAngle, "rotationAngle", `The rotation must be from ${minAngle} to ${maxAngle} degrees`);
    return {survey, center: center && {ra: center.ra, dec: center.dec}, objectName: objectName || null, width, height, fov, projection, coordinateSystem, rotationAngle};
}

/**
 * A job that opens an image of a sky survey, as the Online Data Query dialog does. The backend gets it from the service hips2fits. The
 * image is added to the open ones. Cancelling the job ends the download.
 */
export class HipsJob extends ScriptingJob {
    @observable.ref private resultValue: {fileId: number} | null = null;
    private disposeWatch: (() => void) | undefined;
    private cancelRequest: (() => void) | undefined;

    private constructor(
        id: number,
        readonly settings: CheckedSettings
    ) {
        super(id, "hips");
        makeObservable(this);
    }

    /** @throws A `ScriptingError` when a workspace is loading, or when the settings are not valid. */
    static start(id: number, appStore: AppStore, settings: HipsImageSettings): HipsJob {
        if (appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const job = new HipsJob(id, settingsOf(appStore, settings));
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const {survey, center, objectName, width, height, fov, projection, coordinateSystem, rotationAngle} = this.settings;
        const message: CARTA.RemoteFileRequest.$Properties = {
            hips: survey,
            width,
            height,
            ...(objectName ? {object: objectName} : {ra: center?.ra, dec: center?.dec}),
            fov,
            coordsys: coordinateSystem,
            projection,
            rotationAngle
        };
        this.disposeWatch = watchConnection(appStore, (reason, text) => this.fail(reason, text));
        this.cancelRequest = () => appStore.backendService.cancelMessages(sent => sent === message);
        try {
            const frame: FrameStore | undefined = await flowResult(appStore.loadRemoteFile(message, () => this.isRunning && !appStore.isLoadingWorkspace));
            if (!this.isRunning) {
                return;
            }
            if (frame) {
                runInAction(() => (this.resultValue = {fileId: frame.frameInfo.fileId}));
                this.end("done");
            } else if (appStore.isLoadingWorkspace) {
                this.fail("workspace_loaded", "a workspace was loaded");
            } else {
                this.fail("image_closed", "the image was closed");
            }
        } catch (err) {
            this.failRequest(err);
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
        if (this.status !== "done") {
            this.cancelRequest?.();
        }
    }
}
