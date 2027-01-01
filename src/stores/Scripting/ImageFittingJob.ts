import {CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction} from "mobx";
import {type Subscription} from "rxjs";

import {ImageType, RegionId} from "enums";
import {type Point2D, type WorkspaceImagePlane} from "models";
import {IsCancelledRequest} from "services";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {fittingCalculationOf, type FittingImageRequest, type OwnedRegionShape, requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {type GaussianInPixels, type GaussianOnSky, gaussianOnSky} from "utilities/fitting/gaussianOnSky";
import {getFormattedWCSPoint} from "utilities/wcs/wcs";

import {channelOf, finiteOrNull, isAnalysisRegion, openFrameOf, type ScriptingShape, scriptingShapeOf, stokesChoiceOf, valueUnitOf} from "./AnalysisJobs";
import {axisIndicesOf} from "./ImageAxes";
import {masksOf, type MaskState} from "./ImageMasks";
import {watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The solvers that a fit can use, by the names that the Image Fitting dialog shows. */
const FITTING_SOLVERS: Record<string, CARTA.FittingSolverType> = {
    Cholesky: CARTA.FittingSolverType.Cholesky,
    QR: CARTA.FittingSolverType.Qr,
    SVD: CARTA.FittingSolverType.Svd
};

/** The initial values of one Gaussian component. */
export interface FittingComponentSettings {
    center: {x: number; y: number};
    amplitude: number;
    fwhm: {x: number; y: number};
    /** The angle of the first axis of `fwhm`, in degrees, counterclockwise from the y axis of the image */
    angle: number;
    /** Whether to keep each parameter fixed: center x, center y, amplitude, FWHM x, FWHM y and the angle. The default fits all of them. */
    fixed?: boolean[];
}

/** The settings of an image fitting job. Give either `components` or `count`. */
export interface ImageFittingSettings {
    /** The initial values of the components. */
    components?: FittingComponentSettings[];
    /** The number of components, when the backend chooses the initial values. */
    count?: number;
    /** The initial background offset. The default is 0. */
    offset?: number;
    /** Whether the background offset is fixed. The default is true, as in the Image Fitting dialog. */
    offsetFixed?: boolean;
    /** "Cholesky", "QR" or "SVD". The default is "Cholesky". */
    solver?: string;
    /** Whether to make a model image. The default is false. */
    createModelImage?: boolean;
    /** Whether to make a residual image. The default is false. */
    createResidualImage?: boolean;
    /** The channel. The default is the one that the image shows. */
    channel?: number;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
}

/** The fitted values, or their errors, of one component. */
export interface FittedComponent {
    center: {x: number | null; y: number | null};
    /** The center in world coordinates, formatted as the WCS overlay shows them. Null for an image without a celestial WCS. */
    centerWorld: {x: string; y: string} | null;
    amplitude: number | null;
    /** The FWHM along `angle` and across it, in pixels. */
    fwhm: {x: number | null; y: number | null};
    /** In degrees, counterclockwise from the y axis of the image. */
    angle: number | null;
    /** The FWHM along the major and the minor axis on the sky, in arcsec. Null for an image without a celestial WCS. */
    fwhmArcsec: {x: number | null; y: number | null} | null;
    /** The position angle of the major axis on the sky, in degrees from north to east, from 0 to below 180. Null for an image without a celestial WCS. */
    pa: number | null;
}

/** What an image fitting job returns. */
export interface ImageFittingResult {
    fileId: number;
    regionId: number;
    channel: number;
    /** The name of the Stokes parameter, such as "I" or "Ptotal". It is null when the image has no Stokes axis. */
    stokes: string | null;
    /** The initial values that the backend used, also those that it found itself. */
    initialValues: {center: {x: number | null; y: number | null}; amplitude: number | null; fwhm: {x: number | null; y: number | null}; angle: number | null}[];
    /** The fitted components, each with its errors. Errors of fixed parameters are 0. */
    components: {values: FittedComponent; errors: Omit<FittedComponent, "centerWorld">}[];
    /** The integrated flux of each component, when the backend computes it (for Jy/beam and Jy/pixel images). */
    integratedFlux: {value: number | null; error: number | null; unit: string}[];
    offset: {value: number | null; error: number | null};
    units: {amplitude: string; offset: string; center: string; fwhm: string; angle: string; pa: string};
    /** The file IDs of the model and residual images, or null. */
    modelImage: number | null;
    residualImage: number | null;
    /** The log of the backend. */
    log: string;
    /** The notes of the job as one text, such as fewer components than asked for, or null. */
    message: string | null;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The masks of the image */
    masks: MaskState[];
    /** The region as it was when the job began, or null for the whole image */
    shape: Required<ScriptingShape> | null;
    /** The system on the sky of `centerWorld`. It is null when the image shows none. */
    worldSystem: string | null;
}

function isFiniteNumber(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value);
}

function isFinitePoint(value: unknown): value is {x: number; y: number} {
    return !!value && typeof value === "object" && isFiniteNumber((value as Point2D).x) && isFiniteNumber((value as Point2D).y);
}

/**
 * Returns the initial values and the fixed flags of a fit, in the order of the backend.
 *
 * @throws A `ScriptingError` when the components are not valid.
 */
function initialValuesOf(settings: ImageFittingSettings): {initialValues: CARTA.GaussianComponent.$Properties[]; fixedParams: boolean[]} {
    const hasComponents = settings.components !== undefined && settings.components !== null;
    const hasCount = settings.count !== undefined && settings.count !== null;
    if (hasComponents === hasCount) {
        throw new ScriptingError("invalid_settings", "Give either the components or their count");
    }
    if (hasCount) {
        if (!Number.isInteger(settings.count) || (settings.count as number) < 1) {
            throw new ScriptingError("invalid_settings", "The count must be a whole number of at least 1", "settings.count");
        }
        // NaN initial values ask the backend to choose them, as the dialog does.
        const count = settings.count as number;
        return {
            initialValues: Array.from({length: count}, () => ({center: {x: NaN, y: NaN}, amp: NaN, fwhm: {x: NaN, y: NaN}, pa: NaN})),
            fixedParams: Array.from({length: count * 6}, () => false)
        };
    }
    const components = settings.components;
    if (!Array.isArray(components) || !components.length) {
        throw new ScriptingError("invalid_settings", "Give at least one component", "settings.components");
    }
    const initialValues: CARTA.GaussianComponent.$Properties[] = [];
    const fixedParams: boolean[] = [];
    components.forEach((component, index) => {
        const isValid =
            !!component &&
            isFinitePoint(component.center) &&
            isFiniteNumber(component.amplitude) &&
            isFinitePoint(component.fwhm) &&
            component.fwhm.x > 0 &&
            component.fwhm.y > 0 &&
            isFiniteNumber(component.angle) &&
            (component.fixed === undefined || (Array.isArray(component.fixed) && component.fixed.length === 6 && component.fixed.every(isFixed => typeof isFixed === "boolean")));
        if (!isValid) {
            throw new ScriptingError("invalid_settings", `Component ${index} needs a center {x, y}, an amplitude, a positive FWHM {x, y}, an angle, and optionally 6 fixed flags`, `settings.components[${index}]`);
        }
        initialValues.push({center: {...component.center}, amp: component.amplitude, fwhm: {...component.fwhm}, pa: component.angle});
        fixedParams.push(...(component.fixed ?? [false, false, false, false, false, false]));
    });
    if (fixedParams.every(isFixed => isFixed) && settings.offsetFixed !== false) {
        throw new ScriptingError("invalid_settings", "Every parameter is fixed, so there is nothing to fit");
    }
    return {initialValues, fixedParams};
}

/** Returns the values of one component as a script reads them. */
function valuesOf(component: CARTA.GaussianComponent.$Properties | undefined) {
    return {
        center: {x: finiteOrNull(component?.center?.x), y: finiteOrNull(component?.center?.y)},
        amplitude: finiteOrNull(component?.amp),
        fwhm: {x: finiteOrNull(component?.fwhm?.x), y: finiteOrNull(component?.fwhm?.y)},
        angle: finiteOrNull(component?.pa)
    };
}

/**
 * A job that fits 2D Gaussians to an image or to a closed region of it, in one channel. It does not use or
 * change the Image Fitting dialog. The model and residual images that it makes are added to the session, but
 * the next fit of the dialog does not close them.
 */
export class ImageFittingJob extends ScriptingJob {
    @observable private resultValue: ImageFittingResult | null = null;
    @observable private fitProgress = 0;
    private subscription: Subscription | undefined;
    private disposeWatch: (() => void) | undefined;
    /** The message that was sent. Its identity tells the request from a fit of the dialog. */
    private sent: CARTA.FittingCalculation.$Properties | undefined;
    private axisIndices: Record<string, number> = {};
    private masks: MaskState[] = [];

    private constructor(
        id: number,
        private readonly appStore: AppStore,
        private readonly frame: FrameStore,
        private readonly message: FittingImageRequest,
        private readonly region: OwnedRegionShape | undefined,
        private readonly plane: WorkspaceImagePlane,
        /** The name of the Stokes parameter */
        private readonly stokes: string | null,
        private readonly solverName: string,
        /** The unit of the pixels of the fitted polarization. The image can show another one at the end. */
        private readonly unit: string
    ) {
        super(id, "imageFitting");
        makeObservable(this);
    }

    /**
     * Starts an image fitting job.
     *
     * @param hasRunningJob - whether another job fits the image.
     * @throws A `ScriptingError` when the image is not open or already fits, when the region is not
     *         a closed region, or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, fileId: number, regionId: number, settings: ImageFittingSettings, hasRunningJob: boolean): ImageFittingJob {
        const frame = openFrameOf(appStore, fileId);
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the fitting settings as an object", "settings");
        }
        if (regionId !== RegionId.IMAGE && !isAnalysisRegion(frame.getRegion(regionId))) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`, frame.getRegion(regionId) ? "regionId" : undefined);
        }
        const {initialValues, fixedParams} = initialValuesOf(settings);
        const solverName = settings.solver ?? "Cholesky";
        if (!Object.hasOwn(FITTING_SOLVERS, solverName)) {
            throw new ScriptingError("invalid_settings", `The solver must be one of: ${Object.keys(FITTING_SOLVERS).join(", ")}`, "settings.solver");
        }
        const offset = settings.offset ?? 0;
        if (!isFiniteNumber(offset)) {
            throw new ScriptingError("invalid_settings", "The offset must be a number", "settings.offset");
        }
        const channel = channelOf(frame, settings.channel);
        const {name, stokes, polarization} = stokesChoiceOf(frame, settings.stokes);
        const isGuiFitting = appStore.imageFittingStore.isFitting && appStore.imageFittingStore.effectiveFrame === frame;
        if (isGuiFitting || hasRunningJob) {
            throw new ScriptingError("image_busy", `Image ${fileId} is already being fitted`);
        }
        fixedParams.push(settings.offsetFixed !== false);
        const message: FittingImageRequest = {
            fileId,
            initialValues,
            fixedParams,
            regionId,
            offset,
            createModelImage: settings.createModelImage === true,
            createResidualImage: settings.createResidualImage === true,
            solver: FITTING_SOLVERS[solverName]
        };
        const job = new ImageFittingJob(id, appStore, frame, message, requestShapeOf(frame, regionId), {channel, stokes}, name, solverName, valueUnitOf(frame, polarization));
        void job.run();
        return job;
    }

    private async run() {
        const {appStore, frame, message, region, plane} = this;
        const {backendService} = appStore;
        this.disposeWatch = watchImage(appStore, frame, (reason, text) => this.fail(reason, text));
        this.subscription = backendService.progressStream.subscribe(({request, progress}) => {
            if (request === this.sent && this.isRunning) {
                runInAction(() => (this.fitProgress = Math.min(Math.max(progress.progress ?? 0, 0), 1)));
            }
        });
        const {masks, axisPositions} = frame.requested.pixels;
        const pixels = {masks, axisPositions};
        this.axisIndices = axisIndicesOf(frame);
        this.masks = masksOf(frame);
        let ack: CARTA.FittingCalculationAck.$Properties;
        try {
            this.sent = fittingCalculationOf(message, frame, region, plane, appStore.reserveFileId);
            ack = await backendService.requestFitting(this.sent);
        } catch (err) {
            if (IsCancelledRequest(err)) {
                this.end("cancelled");
            } else {
                this.failRequest(err);
            }
            return;
        }
        if (!this.isRunning) {
            // The job was cancelled or failed while the backend worked. Do not add its images.
            [ack.modelImage, ack.residualImage].forEach(image => typeof image?.fileId === "number" && backendService.closeFile(image.fileId));
            return;
        }
        this.notes.push(...(ack.outcome?.notes ?? []));
        const madeCount = ack.resultValues?.length ?? 0;
        if (madeCount < message.initialValues.length) {
            this.notes.push(`The fit has ${madeCount} component(s) instead of ${message.initialValues.length}.`);
        }
        try {
            // Adding an image makes it active. Keep the image that was active.
            const activeImage = appStore.activeImage;
            const added = appStore.addFittingImages(frame, message, ack, region, plane, {...pixels, message: this.sent}, false);
            if (added.length && activeImage && activeImage.type !== ImageType.PV_PREVIEW) {
                appStore.setActiveImageById(activeImage.type, activeImage.store.id);
            }
            const fileIdOf = (image: CARTA.OpenFileAck.$Properties | null | undefined) => (image && added.some(({frameInfo}) => frameInfo.fileId === image.fileId) ? (image.fileId ?? null) : null);
            runInAction(() => (this.resultValue = this.resultOf(ack, fileIdOf(ack.modelImage), fileIdOf(ack.residualImage))));
            this.end("done");
        } catch (err) {
            this.failRequest(err);
        }
    }

    private resultOf(ack: CARTA.FittingCalculationAck.$Properties, modelImage: number | null, residualImage: number | null): ImageFittingResult {
        const frame = this.frame;
        const wcs = frame.wcsInfoForTransformation;
        const hasCelestialWcs = !!wcs && !!frame.pixelUnitSizeArcsec;
        const shapeOf = (component: CARTA.GaussianComponent.$Properties | undefined): GaussianInPixels => ({fwhm: {x: component?.fwhm?.x ?? NaN, y: component?.fwhm?.y ?? NaN}, angle: component?.pa ?? NaN});
        const skyOf = (shape: GaussianOnSky | undefined) => ({fwhmArcsec: shape ? {x: finiteOrNull(shape.fwhm.x), y: finiteOrNull(shape.fwhm.y)} : null, pa: shape ? finiteOrNull(shape.pa) : null});
        const values = ack.resultValues ?? [];
        const errors = ack.resultErrors ?? [];
        const components = values.map((value, index) => {
            const world = hasCelestialWcs && wcs && isFinitePoint(value.center) ? getFormattedWCSPoint(wcs, value.center as Point2D) : null;
            const onSky = hasCelestialWcs && wcs && isFinitePoint(value.center) ? gaussianOnSky(shapeOf(value), shapeOf(errors[index]), wcs, value.center, frame.isYX) : undefined;
            return {
                values: {...valuesOf(value), ...skyOf(onSky?.values), centerWorld: world ? {x: String(world.x), y: String(world.y)} : null},
                errors: {...valuesOf(errors[index]), ...skyOf(onSky?.errors)}
            };
        });
        const fluxValues = ack.integratedFluxValues ?? [];
        const fluxErrors = ack.integratedFluxErrors ?? [];
        const {unit} = this;
        return {
            fileId: frame.frameInfo.fileId,
            regionId: this.message.regionId,
            channel: this.plane.channel,
            stokes: this.stokes,
            axisIndices: this.axisIndices,
            masks: this.masks,
            shape: scriptingShapeOf(this.region),
            worldSystem: frame.shownSky?.system ?? null,
            initialValues: (ack.initialValues ?? []).map(valuesOf),
            components,
            integratedFlux: fluxValues.length === values.length ? fluxValues.map((value, index) => ({value: finiteOrNull(value), error: finiteOrNull(fluxErrors[index]), unit: ack.integratedFluxUnit ?? ""})) : [],
            offset: {value: finiteOrNull(ack.offsetValue), error: finiteOrNull(ack.offsetError)},
            units: {amplitude: unit, offset: unit, center: "px", fwhm: "px", angle: "deg", pa: "deg"},
            modelImage,
            residualImage,
            log: ack.log ?? "",
            message: this.notes.join(" ") || null
        };
    }

    protected onEnd() {
        this.subscription?.unsubscribe();
        this.subscription = undefined;
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.status !== "done" && this.sent) {
            this.appStore.backendService.cancelMessages(message => message === this.sent);
        }
    }

    get fileId(): number {
        return this.message.fileId;
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.fitProgress : 0;
    }

    get result(): ImageFittingResult | null {
        return this.resultValue;
    }

    get settings() {
        const {fileId, regionId, initialValues, fixedParams, offset} = this.message;
        return {
            fileId,
            regionId,
            channel: this.plane.channel,
            stokes: this.stokes,
            shape: scriptingShapeOf(this.region),
            components: initialValues.map((component, index) => ({...valuesOf(component), fixed: fixedParams.slice(index * 6, index * 6 + 6)})),
            offset,
            offsetFixed: fixedParams[fixedParams.length - 1],
            solver: this.solverName,
            createModelImage: this.message.createModelImage,
            createResidualImage: this.message.createResidualImage
        };
    }

    cancel() {
        this.end("cancelled");
    }
}
