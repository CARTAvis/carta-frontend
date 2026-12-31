import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction} from "mobx";
import {type Subscription} from "rxjs";

import {ConnectionStatus, ImageType, RegionId} from "enums";
import {type Point2D} from "models";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {regionShapeOf, requestPlaneOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {getFormattedWCSPoint} from "utilities/wcs/wcs";

import {isAnalysisRegion, openFrameOf, stokesChoiceOf} from "./AnalysisJobs";
import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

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
    pa: number;
    /** Whether to keep each parameter fixed: center x, center y, amplitude, FWHM x, FWHM y and P.A. The default fits all of them. */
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
}

/** The fitted values, or their errors, of one component. */
export interface FittedComponent {
    center: {x: number | null; y: number | null};
    /** The center in world coordinates, formatted as the WCS overlay shows them. Null for an image without a celestial WCS. */
    centerWorld: {x: string; y: string} | null;
    amplitude: number | null;
    /** The FWHM along the major and minor axes, in pixels. */
    fwhm: {x: number | null; y: number | null};
    /** The FWHM in arcsec. Null for an image without a celestial WCS. */
    fwhmArcsec: {x: number | null; y: number | null} | null;
    /** The position angle, in degrees. */
    pa: number | null;
}

/** What an image fitting job returns. */
export interface ImageFittingResult {
    fileId: number;
    regionId: number;
    channel: number;
    /** The name of the Stokes parameter, such as "I" or "Ptotal". It is null when the image has no Stokes axis. */
    stokes: string | null;
    /** The fitted components, each with its errors. Errors of fixed parameters are 0. */
    components: {values: FittedComponent; errors: Omit<FittedComponent, "centerWorld">}[];
    /** The integrated flux of each component, when the backend computes it (for Jy/beam and Jy/pixel images). */
    integratedFlux: {value: number | null; error: number | null; unit: string}[];
    offset: {value: number | null; error: number | null};
    units: {amplitude: string; offset: string; center: string; fwhm: string; pa: string};
    /** The file IDs of the model and residual images, or null. */
    modelImage: number | null;
    residualImage: number | null;
    /** The log of the backend. */
    log: string;
    /** The warning of the backend, such as fewer components than asked for, or null. */
    message: string | null;
}

/** Returns a number, or null for NaN and infinity. JSON has no NaN. */
function finiteOrNull(value: number | null | undefined): number | null {
    return typeof value === "number" && Number.isFinite(value) ? value : null;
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
            throw new ScriptingError("invalid_settings", "The count must be a whole number of at least 1");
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
        throw new ScriptingError("invalid_settings", "Give at least one component");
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
            isFiniteNumber(component.pa) &&
            (component.fixed === undefined || (Array.isArray(component.fixed) && component.fixed.length === 6 && component.fixed.every(isFixed => typeof isFixed === "boolean")));
        if (!isValid) {
            throw new ScriptingError("invalid_settings", `Component ${index} needs a center {x, y}, an amplitude, a positive FWHM {x, y}, a P.A., and optionally 6 fixed flags`);
        }
        initialValues.push({center: {...component.center}, amp: component.amplitude, fwhm: {...component.fwhm}, pa: component.pa});
        fixedParams.push(...(component.fixed ?? [false, false, false, false, false, false]));
    });
    if (fixedParams.every(isFixed => isFixed) && settings.offsetFixed !== false) {
        throw new ScriptingError("invalid_settings", "Every parameter is fixed, so there is nothing to fit");
    }
    return {initialValues, fixedParams};
}

/**
 * A job that fits 2D Gaussians to an image, in the channel that it shows, or to a closed region of
 * it. It does not use or change the Image Fitting dialog. The model and residual images that it
 * makes are added to the session, but the next fit of the dialog does not close them. The result
 * reports the channel and the Stokes that the image shows when the job starts, which the request
 * fits.
 */
export class ImageFittingJob extends ScriptingJob {
    @observable.ref private resultValue: ImageFittingResult | null = null;
    @observable private fitProgress = 0;
    private subscription: Subscription | undefined;
    private disposeWatch: (() => void) | undefined;
    readonly fileId: number;

    private constructor(
        id: number,
        private readonly appStore: AppStore,
        frame: FrameStore,
        private readonly regionId: number,
        private readonly channel: number,
        private readonly stokes: string | null,
        private readonly message: CARTA.FittingRequest.$Properties,
        private readonly solverName: string
    ) {
        super(id, "imageFitting");
        makeObservable(this);
        this.fileId = frame.frameInfo.fileId;
    }

    /**
     * Starts an image fitting job.
     *
     * @param isFileBusy - returns whether another fit of the image is running.
     * @throws A `ScriptingError` when the image is not open or already fits, when the region is not
     *         a closed region, or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, fileId: number, regionId: number, settings: ImageFittingSettings, isFileBusy: (fileId: number) => boolean): ImageFittingJob {
        const frame = openFrameOf(appStore, fileId);
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the fitting settings as an object");
        }
        if (regionId !== RegionId.IMAGE && !isAnalysisRegion(frame.getRegion(regionId))) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`);
        }
        const {initialValues, fixedParams} = initialValuesOf(settings);
        const solverName = settings.solver ?? "Cholesky";
        if (!(solverName in FITTING_SOLVERS)) {
            throw new ScriptingError("invalid_settings", `The solver must be one of: ${Object.keys(FITTING_SOLVERS).join(", ")}`);
        }
        const offset = settings.offset ?? 0;
        if (!isFiniteNumber(offset)) {
            throw new ScriptingError("invalid_settings", "The offset must be a number");
        }
        const isGuiFitting = appStore.imageFittingStore.isFitting && appStore.imageFittingStore.effectiveFrame === frame;
        if (isGuiFitting || isFileBusy(fileId)) {
            throw new ScriptingError("image_busy", `Image ${fileId} is already being fitted`);
        }
        fixedParams.push(settings.offsetFixed !== false);
        const message: CARTA.FittingRequest.$Properties = {
            fileId,
            initialValues,
            fixedParams,
            regionId,
            fovInfo: null,
            createModelImage: settings.createModelImage === true,
            createResidualImage: settings.createResidualImage === true,
            offset,
            solver: FITTING_SOLVERS[solverName]
        };
        const job = new ImageFittingJob(id, appStore, frame, regionId, frame.requiredChannel, stokesChoiceOf(frame, undefined).name, message, solverName);
        // The backend fits the channel that it has for the image, so send the shown one first.
        appStore.sendChannelOfHiddenImage(frame);
        void job.run(frame);
        return job;
    }

    private async run(frame: FrameStore) {
        const backendService = this.appStore.backendService;
        const fileId = this.fileId;
        this.disposeWatch = reaction(
            () => ({isConnected: backendService.connectionStatus === ConnectionStatus.ACTIVE, isOpen: this.appStore.frames.includes(frame)}),
            ({isConnected, isOpen}) => {
                if (!isConnected) {
                    this.end("failed", "the connection to the backend was lost", "connection_lost");
                } else if (!isOpen) {
                    this.end("failed", "the image was closed", "image_closed");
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
        this.subscription = backendService.fittingProgressStream.subscribe(progress => {
            if (progress?.fileId === fileId && this.isRunning) {
                runInAction(() => (this.fitProgress = Math.min(Math.max(progress.progress ?? 0, 0), 1)));
            }
        });
        // Take the shape of the region and the plane now. The user can change them while the backend works.
        const regionShape = regionShapeOf(frame, this.regionId);
        const plane = requestPlaneOf(frame);
        let ack: CARTA.FittingResponse.$Properties;
        try {
            ack = await backendService.requestFitting(this.message);
        } catch (err) {
            this.end("failed", reasonOf(err), "request_failed");
            return;
        }
        const images = [ack.modelImage, ack.residualImage].filter((image): image is CARTA.OpenFileAck.$Properties => !!image);
        if (!this.isRunning) {
            // The job was cancelled or failed while the backend worked. Do not add its images.
            images.forEach(image => typeof image.fileId === "number" && backendService.closeFile(image.fileId));
            return;
        }
        if (!ack.success) {
            this.end("failed", reasonOf(ack.message || "the fit did not succeed"), "request_failed");
            return;
        }
        // Adding an image makes it active. Keep the image that was active, as the Image Fitting dialog does.
        const activeImage = this.appStore.activeImage;
        const added = this.appStore.addFittingImages(frame, this.message, ack, {regionShape, plane, shouldLinkToSource: false, shouldMatchSource: true});
        if (added.length && activeImage && activeImage.type !== ImageType.PV_PREVIEW) {
            this.appStore.setActiveImageById(activeImage.type, activeImage.store.id);
        }
        const fileIdOf = (image: CARTA.OpenFileAck.$Properties | null | undefined) => (image && added.some(({frameInfo}) => frameInfo.fileId === image.fileId) ? (image.fileId ?? null) : null);
        runInAction(() => {
            this.resultValue = this.resultOf(frame, ack, fileIdOf(ack.modelImage), fileIdOf(ack.residualImage));
        });
        this.end("done");
    }

    private resultOf(frame: FrameStore, ack: CARTA.FittingResponse.$Properties, modelImage: number | null, residualImage: number | null): ImageFittingResult {
        const wcs = frame.wcsInfoForTransformation;
        const hasCelestialWcs = !!wcs && !!frame.pixelUnitSizeArcsec;
        const arcsecOf = (size: CARTA.DoublePoint.$Properties | null | undefined) => {
            if (!hasCelestialWcs || !size) {
                return null;
            }
            const arcsec = frame.getWcsSizeInArcsec(size as Point2D);
            return arcsec ? {x: finiteOrNull(arcsec.x), y: finiteOrNull(arcsec.y)} : null;
        };
        const componentOf = (component: CARTA.GaussianComponent.$Properties | undefined) => ({
            center: {x: finiteOrNull(component?.center?.x), y: finiteOrNull(component?.center?.y)},
            amplitude: finiteOrNull(component?.amp),
            fwhm: {x: finiteOrNull(component?.fwhm?.x), y: finiteOrNull(component?.fwhm?.y)},
            fwhmArcsec: arcsecOf(component?.fwhm),
            pa: finiteOrNull(component?.pa)
        });
        const values = ack.resultValues ?? [];
        const errors = ack.resultErrors ?? [];
        const components = values.map((value, index) => {
            const world = hasCelestialWcs && wcs && isFinitePoint(value.center) ? getFormattedWCSPoint(wcs, value.center as Point2D) : null;
            return {
                values: {...componentOf(value), centerWorld: world ? {x: String(world.x), y: String(world.y)} : null},
                errors: componentOf(errors[index])
            };
        });
        const fluxValues = ack.integratedFluxValues ?? [];
        const fluxErrors = ack.integratedFluxErrors ?? [];
        const unit = frame.requiredUnit ?? "";
        return {
            fileId: frame.frameInfo.fileId,
            regionId: this.regionId,
            channel: this.channel,
            stokes: this.stokes,
            components,
            integratedFlux: fluxValues.length === values.length ? fluxValues.map((value, index) => ({value: finiteOrNull(value), error: finiteOrNull(fluxErrors[index]), unit: "Jy"})) : [],
            offset: {value: finiteOrNull(ack.offsetValue), error: finiteOrNull(ack.offsetError)},
            units: {amplitude: unit, offset: unit, center: "px", fwhm: "px", pa: "deg"},
            modelImage,
            residualImage,
            log: ack.log ?? "",
            message: ack.message ? ack.message : null
        };
    }

    protected onEnd() {
        this.subscription?.unsubscribe();
        this.subscription = undefined;
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.fitProgress : 0;
    }

    get result(): ImageFittingResult | null {
        return this.resultValue;
    }

    get settings() {
        const fixed = this.message.fixedParams ?? [];
        return {
            fileId: this.fileId,
            regionId: this.regionId,
            channel: this.channel,
            components: (this.message.initialValues ?? []).map((component, index) => ({
                center: {x: finiteOrNull(component.center?.x), y: finiteOrNull(component.center?.y)},
                amplitude: finiteOrNull(component.amp),
                fwhm: {x: finiteOrNull(component.fwhm?.x), y: finiteOrNull(component.fwhm?.y)},
                pa: finiteOrNull(component.pa),
                fixed: fixed.slice(index * 6, index * 6 + 6)
            })),
            offset: this.message.offset ?? 0,
            offsetFixed: fixed[fixed.length - 1] ?? true,
            solver: this.solverName,
            createModelImage: !!this.message.createModelImage,
            createResidualImage: !!this.message.createResidualImage
        };
    }

    /** Asks the backend to stop the fit. */
    cancel() {
        if (!this.isRunning) {
            return;
        }
        this.end("cancelled");
        this.appStore.backendService.cancelRequestingFitting(this.fileId);
    }
}
