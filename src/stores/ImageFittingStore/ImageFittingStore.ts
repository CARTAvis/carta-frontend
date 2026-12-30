import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable, reaction} from "mobx";

import {AppToaster, SuccessToast} from "components/Shared";
import {AngularSizeUnit, CoordinateMode, NumberFormatType} from "enums";
import {AngularSize, IsValidWcsPoint, MAX_WORKSPACE_FITTING_COMPONENTS, type Point2D, Transform2D, type WCSPoint2D, type WorkspaceImageFitting} from "models";
import {AppStore} from "stores";
import {type FrameStore, WCS_PRECISION} from "stores/Frame";
import {type FittingImageRequest} from "stores/ImageGeneration/ImageGenerationRequests";
import {type ShapeInPixels} from "stores/ImageGeneration/ImageSelections";
import {ACTIVE_FILE_ID} from "stores/Widgets";
import {
    add2D,
    angle2D,
    formatFittedValue,
    formattedArcsec,
    getFormattedWCSPoint,
    getPixelValueFromWCS,
    getRegionPixelProperties,
    getValueFromArcsecString,
    isAstBadPoint,
    isWCSStringFormatValid,
    pointDistance,
    rotate2D,
    scale2D,
    subtract2D,
    toExponential,
    transformPoint
} from "utilities";
import {ellipseWithoutRotation, type GaussianInPixels, gaussianOnSky, toHalfTurn} from "utilities/fitting/gaussianOnSky";

const FOV_REGION_ID = 0;
const IMAGE_REGION_ID = -1;

/** Gives a component with its larger FWHM first, and the angle of that axis. The backend returns the widths in the order of the initial values. */
function majorAxisFirst(value: CARTA.GaussianComponent.$Properties, error: CARTA.GaussianComponent.$Properties, fixed: boolean[]) {
    const [, , , isFwhmFixedX, isFwhmFixedY] = fixed;
    if (!value.fwhm || !error.fwhm || !((value.fwhm.x ?? NaN) < (value.fwhm.y ?? NaN))) {
        return {value, error, isFwhmFixedX, isFwhmFixedY};
    }
    return {
        value: {...value, fwhm: {x: value.fwhm.y, y: value.fwhm.x}, pa: toHalfTurn((value.pa ?? NaN) + 90)},
        error: {...error, fwhm: {x: error.fwhm.y, y: error.fwhm.x}},
        isFwhmFixedX: isFwhmFixedY,
        isFwhmFixedY: isFwhmFixedX
    };
}

function shapeOf({fwhm, pa}: CARTA.GaussianComponent.$Properties): GaussianInPixels {
    return {fwhm: {x: fwhm?.x ?? NaN, y: fwhm?.y ?? NaN}, angle: pa ?? NaN};
}

/** Manages the state and logic for multiple Gaussian image fitting. */
export class ImageFittingStore {
    private static staticInstance: ImageFittingStore;

    public static get Instance() {
        if (!ImageFittingStore.staticInstance) {
            ImageFittingStore.staticInstance = new ImageFittingStore();
        }
        return ImageFittingStore.staticInstance;
    }

    /** ID of the file currently selected for fitting. */
    @observable selectedFileId: number = ACTIVE_FILE_ID;
    /** ID of the region currently selected for fitting. Set to 0 for the current field of view, or -1 for the full image. */
    @observable selectedRegionId: number = FOV_REGION_ID;
    /** Stores the initial values and fixed flags for each Gaussian component. */
    @observable components: ImageFittingIndividualStore[] = [];
    /** Indicates whether to auto‑generate initial values when requesting for fitting. */
    @observable isAutoInitVal: boolean = true;
    /** Index of the component currently selected in the UI. */
    @observable selectedComponentIndex: number = 0;
    /** Whether the Image Fitting dialog shows the values in image or world coordinates. */
    @observable coordinate: CoordinateMode = CoordinateMode.Image;
    /** Constant background offset. */
    @observable backgroundOffset: number = 0;
    /** Indicates whether to fix the background offset when fitting. */
    @observable isBackgroundOffsetFixed: boolean = true;
    /** Solver used for fitting. */
    @observable solverType: CARTA.FittingSolverType = CARTA.FittingSolverType.Cholesky;
    /** Indicates whether to generate a model image when requesting for fitting. */
    @observable shouldCreateModelImage: boolean = true;
    /** Indicates whether to generate a residual image when requesting for fitting. */
    @observable shouldCreateResidualImage: boolean = true;
    /** Whether a fitting request is currently being processed. */
    @observable isFitting: boolean = false;
    /** Progress of the current fitting request, from 0 to 1 (multiply by 100 for %). */
    @observable progress: number = 0;
    /** Whether cancel is in progress. */
    @observable isCancelling: boolean = false;

    /**
     *  Sets the ID of the file currently selected for fitting.
     * @param id - The file ID.
     */
    @action setSelectedFileId = (id: number) => {
        this.selectedFileId = id;
    };

    /**
     * Sets the ID of the region currently selected for fitting.
     * @param id - The region ID (0 = current FOV, -1 = full image, positive number = specific region).
     */
    @action setSelectedRegionId = (id: number) => {
        this.selectedRegionId = id;
    };

    /**
     * Sets the number of components used for fitting.
     * @param num - The number of components.
     */
    @action setComponents = (num: number) => {
        if (num > this.components.length) {
            for (let i = this.components.length; i < num; i++) {
                this.components.push(new ImageFittingIndividualStore());
                this.selectedComponentIndex = this.components.length - 1;
            }
        } else if (num < this.components.length) {
            this.components = this.components.slice(0, num);
            if (this.selectedComponentIndex >= this.components.length) {
                this.selectedComponentIndex = this.components.length - 1;
            }
        }
    };

    /** Resets settings to defaults. */
    @action clearComponents = () => {
        this.components = [new ImageFittingIndividualStore()];
        this.selectedComponentIndex = 0;
        this.backgroundOffset = 0;
        this.solverType = CARTA.FittingSolverType.Cholesky;
    };

    /** Removes the currently selected component (if more than one remains). */
    @action deleteSelectedComponent = () => {
        if (this.components.length > 1) {
            this.components.splice(this.selectedComponentIndex, 1);
            this.selectedComponentIndex = this.selectedComponentIndex === 0 ? 0 : this.selectedComponentIndex - 1;
        }
    };

    /**
     * Enables or disables automatic initial‑value generation.
     * @param isAuto - True to enable, false to disable.
     */
    @action setIsAutoInitVal = (isAuto: boolean) => {
        this.isAutoInitVal = isAuto;
    };

    /**
     * Sets the index of the component currently selected in the UI.
     * @param index - The selected component index.
     */
    @action setSelectedComponentIndex = (index: number) => {
        this.selectedComponentIndex = index;
    };

    /**
     * Sets the constant background offset.
     * @param offset - Offset value (ignored if not finite).
     */
    @action setBackgroundOffset = (offset: number) => {
        if (isFinite(offset)) {
            this.backgroundOffset = offset;
        }
    };

    /** Resets the background offset to 0. */
    @action resetBackgroundOffset = () => {
        this.backgroundOffset = 0;
    };

    /** Toggles whether the background offset is fixed during fitting. */
    @action toggleBackgroundOffsetFixed = () => {
        this.isBackgroundOffsetFixed = !this.isBackgroundOffsetFixed;
    };

    /**
     * Sets the solver used for fitting.
     * @param type - A value from `CARTA.FittingSolverType`.
     */
    @action setSolverType = (type: CARTA.FittingSolverType) => {
        this.solverType = type;
    };

    /** Toggles whether to generate a model image when requesting for fitting.  */
    @action toggleCreateModelImage = () => {
        this.shouldCreateModelImage = !this.shouldCreateModelImage;
    };

    /** Toggles whether to generate a residual image when requesting for fitting. */
    @action toggleCreateResidualImage = () => {
        this.shouldCreateResidualImage = !this.shouldCreateResidualImage;
    };

    /**
     * Updates whether a fitting request is currently being processed.
     * @param isFitting - True when fitting is in progress.
     */
    @action setIsFitting = (isFitting: boolean) => {
        this.isFitting = isFitting;
    };

    /**
     * Sets the progress of the current fitting request.
     * @param progress - Progress from 0 to 1 (multiply by 100 for %).
     */
    @action setProgress = (progress: number) => {
        this.progress = progress;
    };

    /**
     * Updates whether cancel is in progress.
     * @param isCancelling - True if cancellation has been requested.
     */
    @action setIsCancelling = (isCancelling: boolean) => {
        this.isCancelling = isCancelling;
    };

    /** The request of the dialog, or of a workspace restore, that was sent last. Its identity tells it from the fits of scripts. */
    sentRequest: CARTA.FittingCalculation.$Properties | undefined;

    /** Resets the fitting states and progress. */
    @action resetFittingState = () => {
        this.sentRequest = undefined;
        this.isFitting = false;
        this.progress = 0;
        this.isCancelling = false;
    };

    /** The available file frame options for selection, including the active file. */
    @computed get frameOptions() {
        return [{value: ACTIVE_FILE_ID, label: "Active"}, ...(AppStore.Instance.frameNames ?? [])];
    }

    /** The available region options including the field of view, entire image, and all closed, non-temporary regions. */
    @computed get regionOptions() {
        const closedRegions = this.effectiveFrame?.regionSet?.regions.filter(r => !r.isTemporary && r.isClosedRegion);
        const options = closedRegions?.map(r => {
            return {value: r.regionId, label: r.nameString};
        });
        return [{value: FOV_REGION_ID, label: "Field of view"}, {value: IMAGE_REGION_ID, label: "Image"}, ...(options ?? [])];
    }

    /** Available fitting solver options shown in the UI. MCholesky is excluded because it is not supported in all GSL versions. */
    get solverOptions() {
        return [
            {value: CARTA.FittingSolverType.Qr, label: "QR"},
            {value: CARTA.FittingSolverType.Cholesky, label: "Cholesky"},
            {value: CARTA.FittingSolverType.Svd, label: "SVD"}
        ];
    }

    /** The frame used for fitting. */
    @computed get effectiveFrame(): FrameStore | null {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame && appStore.frames?.length > 0) {
            return this.selectedFileId === ACTIVE_FILE_ID ? appStore.activeFrame : (appStore.getFrame(this.selectedFileId) ?? appStore.activeFrame);
        }
        return null;
    }

    /** Whether all input initial values are valid. Returns true if automatic initial-value generation is enabled. */
    @computed get hasValidParams() {
        return this.isAutoInitVal ? true : this.components.every(c => c.hasValidParams === true);
    }

    /** The total number of fixed parameters across all Gaussian parameters. Returns 0 if automatic initial-value generation is enabled. */
    @computed get fixedParamsNum(): number {
        return this.isAutoInitVal ? 0 : this.components.reduce((sum, c) => sum + c.fixedParamNum, 0);
    }

    /** Whether fitting is disabled due to an invalid file ID, all parameters being fixed, invalid initial values, or fitting in progress. */
    @computed get isFitDisabled() {
        const fileId = this.effectiveFrame?.frameInfo?.fileId;
        const isValidFileId = fileId !== undefined && isFinite(fileId) && fileId >= 0;
        const isAllFixed = !this.isAutoInitVal && this.components.every(c => c.isAllFixed === true);
        return !isValidFileId || isAllFixed || !this.hasValidParams || this.isFitting;
    }

    constructor() {
        makeObservable(this);
        this.clearComponents();

        reaction(
            () => this.regionOptions,
            options => {
                if (options && !options.map(x => x.value)?.includes(this.selectedRegionId)) {
                    this.setSelectedRegionId(FOV_REGION_ID);
                }
            }
        );
    }

    @action setCoordinate = (coordinate: CoordinateMode) => {
        this.coordinate = coordinate;
    };

    /**
     * Returns the settings that a workspace saves. JSON cannot write NaN, so an initial value that
     * is empty is saved as null.
     *
     * @param imageId - the workspace ID of the image that the dialog fits. Undefined when the dialog fits the active image.
     * @param regionId - the region that the dialog fits, as the workspace saves it.
     */
    public toWorkspaceConfig = (imageId: number | undefined, regionId: number): WorkspaceImageFitting => {
        const value = (number: number): number | null => (isFinite(number) ? number : null);
        return {
            imageId,
            regionId,
            components: this.components.map(component => ({
                center: {x: value(component.center.x), y: value(component.center.y)},
                amp: value(component.amplitude),
                fwhm: {x: value(component.fwhm.x), y: value(component.fwhm.y)},
                pa: value(component.pa),
                fixed: [...component.fixedParams]
            })),
            autoInitialValues: this.isAutoInitVal,
            backgroundOffset: this.backgroundOffset,
            backgroundOffsetFixed: this.isBackgroundOffsetFixed,
            solver: this.solverType,
            createModelImage: this.shouldCreateModelImage,
            createResidualImage: this.shouldCreateResidualImage,
            ...(this.selectedComponentIndex > 0 ? {selectedComponent: this.selectedComponentIndex} : {}),
            ...(this.coordinate === CoordinateMode.World ? {coordinate: this.coordinate} : {})
        };
    };

    /** Sets every setting back to its default, as for a workspace that saved none. */
    @action resetSettings = (): void => {
        this.applyWorkspaceConfig({} as WorkspaceImageFitting, ACTIVE_FILE_ID, FOV_REGION_ID);
    };

    /**
     * Applies the settings that a workspace saved. Starts from the defaults, so a value that is
     * missing or not valid keeps its default.
     *
     * @param fileId - the image to fit, as a file ID of this session, or the ID of the active image.
     * @param regionId - the region to fit, as a region ID of this session.
     */
    @action applyWorkspaceConfig = (config: WorkspaceImageFitting, fileId: number, regionId: number): void => {
        const isTrue = (value: unknown): boolean => value === true;
        const numberOrNaN = (value: unknown): number => (typeof value === "number" ? value : NaN);
        this.clearComponents();
        this.setSelectedFileId(fileId);
        this.setSelectedRegionId(regionId);
        const components = Array.isArray(config.components) ? config.components.filter(component => component && typeof component === "object").slice(0, MAX_WORKSPACE_FITTING_COMPONENTS) : [];
        if (components.length) {
            this.setComponents(components.length);
            components.forEach((saved, index) => {
                const component = this.components[index];
                // A setter keeps the default, NaN, for a value that is not a finite number, such as null.
                component.setCenterX(numberOrNaN(saved.center?.x));
                component.setCenterY(numberOrNaN(saved.center?.y));
                component.setAmplitude(numberOrNaN(saved.amp));
                component.setFwhmX(numberOrNaN(saved.fwhm?.x));
                component.setFwhmY(numberOrNaN(saved.fwhm?.y));
                component.setPa(numberOrNaN(saved.pa));
                component.setFixedParams(Array.isArray(saved.fixed) ? saved.fixed.map(isTrue) : []);
            });
            const selected = config.selectedComponent;
            this.setSelectedComponentIndex(typeof selected === "number" && Number.isInteger(selected) && selected >= 0 && selected < components.length ? selected : 0);
        }
        // The dialog offers world coordinates only for an image with square pixels.
        const canShowWorld = this.effectiveFrame?.hasSquareWorldPixels !== false;
        this.setCoordinate(config.coordinate === CoordinateMode.World && canShowWorld ? CoordinateMode.World : CoordinateMode.Image);
        this.setIsAutoInitVal(config.autoInitialValues !== false);
        this.setBackgroundOffset(typeof config.backgroundOffset === "number" ? config.backgroundOffset : 0);
        this.isBackgroundOffsetFixed = config.backgroundOffsetFixed !== false;
        if (this.solverOptions.some(option => option.value === config.solver)) {
            this.setSolverType(config.solver);
        }
        this.shouldCreateModelImage = config.createModelImage !== false;
        this.shouldCreateResidualImage = config.createResidualImage !== false;
    };

    /**
     * Sends a fitting request using the current fitting settings.
     * If automatic initial-value generation is enabled, `NaN` values and `false` flags are used instead of {@link components}.
     * Skips the request if fitting is currently disabled.
     */
    fitImage = () => {
        if (this.isFitDisabled) {
            return;
        }
        this.setIsFitting(true);
        this.setIsCancelling(false);
        const initialValues: CARTA.GaussianComponent.$Properties[] = [];
        const fixedParams: boolean[] = [];
        for (const c of this.components) {
            initialValues.push({
                center: this.isAutoInitVal ? {x: NaN, y: NaN} : c.center,
                amp: this.isAutoInitVal ? NaN : c.amplitude,
                fwhm: this.isAutoInitVal ? {x: NaN, y: NaN} : c.fwhm,
                pa: this.isAutoInitVal ? NaN : c.pa
            });
            fixedParams.push(...(this.isAutoInitVal ? [false, false, false, false, false, false] : c.fixedParams));
        }
        fixedParams.push(this.isBackgroundOffsetFixed);

        let fovInfo: ShapeInPixels | null = null;
        let regionId = this.selectedRegionId;
        if (regionId === FOV_REGION_ID) {
            fovInfo = this.getFovInfo();
            regionId = fovInfo ? FOV_REGION_ID : IMAGE_REGION_ID;
        }

        const message: FittingImageRequest = {
            fileId: this.effectiveFrame!.frameInfo.fileId,
            initialValues,
            fixedParams,
            regionId,
            fovInfo,
            createModelImage: this.shouldCreateModelImage,
            createResidualImage: this.shouldCreateResidualImage,
            offset: this.backgroundOffset,
            solver: this.solverType
        };
        AppStore.Instance.requestFitting(message);
    };

    /** Cancels a fitting request and updates the cancelling status. A request that is already done still gives its result. */
    cancelFitting = () => {
        this.setIsCancelling(true);
        const request = this.sentRequest;
        if (this.isFitting && request) {
            AppStore.Instance.backendService?.cancelMessages(message => message === request);
        }
    };

    /**
     * Processes the fitting results and stores the formatted result string and log messages.
     * @param frame - The image that was fitted. The results are stored on it.
     * @param request - What was fitted.
     * @param answer - The answer of the backend, with the values and errors of each Gaussian component.
     */
    setResultString = (frame: FrameStore, request: Pick<FittingImageRequest, "regionId" | "fovInfo" | "fixedParams" | "initialValues">, answer: CARTA.FittingCalculationAck.$Properties) => {
        const {regionId, fovInfo, fixedParams} = request;
        const values = answer.resultValues ?? [];
        const errors = answer.resultErrors ?? [];
        const integratedFluxValues = answer.integratedFluxValues ?? [];
        const integratedFluxErrors = answer.integratedFluxErrors ?? [];
        const {offsetValue, offsetError, integratedFluxUnit} = answer;
        const fluxUnit = integratedFluxUnit ?? "";

        // Show the initial values that the backend found.
        if (request.initialValues.some(({amp}) => !isFinite(amp ?? NaN))) {
            this.setGeneratedInitVal(answer.initialValues ?? []);
        }

        let results = "";
        let log = "";

        log += `Image: ${frame.filename}\n`;
        log += this.getRegionInfoLog(frame, regionId, fovInfo) + "\n";
        log += (answer.log ?? "") + "\n";

        const toShownFormat = (param: string, value: number | string | null | undefined, error: number | null | undefined, unit: string | undefined, isFixed: boolean): string => {
            const valueString = typeof value === "string" ? value : formatFittedValue(value ?? NaN);
            const errorString = isFixed ? "" : " \u00b1 " + formatFittedValue(error ?? NaN);
            return `${param} = ${valueString}${errorString}${unit ? ` (${unit})` : ""}${isFixed ? " (fixed)" : ""}\n`;
        };
        const toExpFormat = (param: string, value: number | string | null | undefined, error: number | null | undefined, unit: string | undefined, isFixed: boolean): string => {
            const valueString = typeof value === "string" ? value : toExponential(value ?? NaN, 12);
            const errorString = isFixed ? "" : " \u00b1 " + toExponential(error ?? NaN, 12);
            return `${param} = ${valueString}${errorString}${unit ? ` (${unit})` : ""}${isFixed ? " (fixed)" : ""}\n`;
        };
        const formatTypeX = AppStore.Instance.overlaySettings.numbers?.formatTypeX;
        const formatTypeY = AppStore.Instance.overlaySettings.numbers?.formatTypeY;
        const shouldShowIntegratedFlux = values.length > 0 && integratedFluxValues.length === values.length && integratedFluxErrors.length === values.length;

        for (let i = 0; i < values.length; i++) {
            const originalValue = values[i];
            const originalError = errors[i];
            if (!originalValue || !originalError) {
                continue;
            }
            results += `Component #${i + 1}:\n`;
            log += `Component #${i + 1}:\n`;
            const fixed = fixedParams.slice(i * 6, i * 6 + 6);
            const hasSky = !!frame.wcsInfoForTransformation && !!frame.pixelUnitSizeArcsec;
            // The axes on the sky and in the image are the same ones only if the pixels are square.
            const hasSameAxes = !hasSky || frame.hasSquarePixels;
            const {value, error, isFwhmFixedX, isFwhmFixedY} = hasSameAxes ? majorAxisFirst(originalValue, originalError, fixed) : {value: originalValue, error: originalError, isFwhmFixedX: fixed[3], isFwhmFixedY: fixed[4]};
            const [isCenterFixedX, isCenterFixedY, isAmplitudeFixed] = fixed;
            const isPaFixed = fixed[5];
            if (!frame.wcsInfoForTransformation || !frame.pixelUnitSizeArcsec) {
                results += toShownFormat("Center X       ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                results += toShownFormat("Center Y       ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                results += toShownFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                results += toShownFormat("FWHM Major Axis", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                results += toShownFormat("FWHM Minor Axis", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                results += toShownFormat("Angle (image)  ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    results += toShownFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], fluxUnit, isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }

                log += toExpFormat("Center X       ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                log += toExpFormat("Center Y       ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                log += toExpFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                log += toExpFormat("FWHM Major Axis", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                log += toExpFormat("FWHM Minor Axis", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                log += toExpFormat("Angle (image)  ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    log += toExpFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], fluxUnit, isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }
            } else {
                const centerValueWCS = getFormattedWCSPoint(frame.wcsInfoForTransformation, value.center as Point2D);
                if (formatTypeX === NumberFormatType.Degrees && centerValueWCS) {
                    centerValueWCS.x += " (deg)";
                }
                if (formatTypeY === NumberFormatType.Degrees && centerValueWCS) {
                    centerValueWCS.y += " (deg)";
                }
                const centerErrorWCS = this.getCenterErrorInArcsec(frame, value.center as Point2D, error.center as Point2D);
                if (formatTypeX === NumberFormatType.HMS) {
                    centerErrorWCS.x /= 15; // convert from arcsec to sec
                }
                if (formatTypeY === NumberFormatType.HMS) {
                    centerErrorWCS.y /= 15; // convert from arcsec to sec
                }
                const centerXUnit = isCenterFixedX ? "" : formatTypeX === NumberFormatType.HMS ? "s" : "arcsec";
                const centerYUnit = isCenterFixedY ? "" : formatTypeY === NumberFormatType.HMS ? "s" : "arcsec";

                const onSky = gaussianOnSky(shapeOf(value), shapeOf(error), frame.wcsInfoForTransformation, {x: value.center?.x ?? NaN, y: value.center?.y ?? NaN}, frame.isYX);
                const fwhmValueWCS = onSky?.values.fwhm ?? {x: NaN, y: NaN};
                const fwhmErrorWCS = onSky?.errors.fwhm ?? {x: NaN, y: NaN};
                const isValidFwhmValueWCS = !isNaN(fwhmValueWCS.x) && !isNaN(fwhmValueWCS.y) && isFinite(fwhmValueWCS.x) && isFinite(fwhmValueWCS.y);
                const isValidFwhmErrorWCS = !isNaN(fwhmErrorWCS.x) && !isNaN(fwhmErrorWCS.y) && isFinite(fwhmErrorWCS.x) && isFinite(fwhmErrorWCS.y);
                let fwhmUnit = AngularSizeUnit.ARCSEC;
                if (isValidFwhmValueWCS && isValidFwhmErrorWCS) {
                    if (Math.abs(fwhmValueWCS.x) < Math.abs(fwhmValueWCS.y)) {
                        ({value: fwhmValueWCS.x, unit: fwhmUnit} = AngularSize.convertFromArcsec(fwhmValueWCS.x, true));
                        fwhmValueWCS.y = AngularSize.convertValueFromArcsec(fwhmValueWCS.y, fwhmUnit);
                    } else {
                        ({value: fwhmValueWCS.y, unit: fwhmUnit} = AngularSize.convertFromArcsec(fwhmValueWCS.y, true));
                        fwhmValueWCS.x = AngularSize.convertValueFromArcsec(fwhmValueWCS.x, fwhmUnit);
                    }
                    fwhmErrorWCS.x = AngularSize.convertValueFromArcsec(fwhmErrorWCS.x, fwhmUnit);
                    fwhmErrorWCS.y = AngularSize.convertValueFromArcsec(fwhmErrorWCS.y, fwhmUnit);
                }

                results += toShownFormat("Center X       ", centerValueWCS?.x ?? "Invalid", centerErrorWCS?.x, centerXUnit, isCenterFixedX);
                results += toShownFormat("Center Y       ", centerValueWCS?.y ?? "Invalid", centerErrorWCS?.y, centerYUnit, isCenterFixedY);
                results += toShownFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                // On the sky, each axis depends on both widths and the angle if the pixels are not square.
                const areAllFixed = isFwhmFixedX && isFwhmFixedY && isPaFixed;
                const [isMajorFixed, isMinorFixed, isSkyAngleFixed] = hasSameAxes ? [isFwhmFixedX, isFwhmFixedY, isPaFixed] : [areAllFixed, areAllFixed, areAllFixed];
                const inPixels = (toFormat: typeof toShownFormat) =>
                    "In image pixels:\n" +
                    toFormat("  FWHM along the angle ", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX) +
                    toFormat("  FWHM across the angle", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY) +
                    toFormat("  Angle (image)        ", value.pa, error.pa, "deg", isPaFixed);

                results += toShownFormat("FWHM Major Axis", fwhmValueWCS.x, fwhmErrorWCS.x, fwhmUnit, isMajorFixed);
                results += toShownFormat("FWHM Minor Axis", fwhmValueWCS.y, fwhmErrorWCS.y, fwhmUnit, isMinorFixed);
                if (hasSameAxes) {
                    results += toShownFormat("Angle (image)  ", value.pa, error.pa, "deg", isPaFixed);
                }
                results += toShownFormat("P.A. (N to E)  ", onSky?.values.pa, onSky?.errors.pa, "deg", isSkyAngleFixed);
                if (!hasSameAxes) {
                    results += inPixels(toShownFormat);
                }
                if (shouldShowIntegratedFlux) {
                    results += toShownFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], fluxUnit, isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }

                log += toExpFormat("Center X       ", centerValueWCS?.x ?? "Invalid", centerErrorWCS?.x, centerXUnit, isCenterFixedX);
                log += toExpFormat("               ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                log += toExpFormat("Center Y       ", centerValueWCS?.y ?? "Invalid", centerErrorWCS?.y, centerYUnit, isCenterFixedY);
                log += toExpFormat("               ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                log += toExpFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                log += toExpFormat("FWHM Major Axis", fwhmValueWCS.x, fwhmErrorWCS.x, fwhmUnit, isMajorFixed);
                if (hasSameAxes) {
                    log += toExpFormat("               ", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                }
                log += toExpFormat("FWHM Minor Axis", fwhmValueWCS.y, fwhmErrorWCS.y, fwhmUnit, isMinorFixed);
                if (hasSameAxes) {
                    log += toExpFormat("               ", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                    log += toExpFormat("Angle (image)  ", value.pa, error.pa, "deg", isPaFixed);
                }
                log += toExpFormat("P.A. (N to E)  ", onSky?.values.pa, onSky?.errors.pa, "deg", isSkyAngleFixed);
                if (!hasSameAxes) {
                    log += inPixels(toExpFormat);
                }
                if (shouldShowIntegratedFlux) {
                    log += toExpFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], fluxUnit, isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }
            }
            results += "\n";
            log += "\n";
        }

        results += toShownFormat("Background     ", offsetValue, offsetError, frame.requiredUnit, fixedParams[fixedParams.length - 1]);
        log += toExpFormat("Background     ", offsetValue, offsetError, frame.requiredUnit, fixedParams[fixedParams.length - 1]);

        frame.setFittingResult(results);
        frame.setFittingLog(log);
        frame.setFittingResultRegionParams(this.getRegionParams(values));
    };

    /**
     * Converts the errors of a center from pixels to the errors of its two world coordinates, in
     * arcsec. One pixel changes the right ascension more at a higher declination, and changes both
     * coordinates in a rotated image. So take the change of the coordinates around the center.
     */
    private getCenterErrorInArcsec = (frame: FrameStore, center: Point2D, error: Point2D): Point2D => {
        const getUnformattedWCS = (pixelCoords: Point2D): Point2D | null => {
            if (!frame.wcsInfoForTransformation) {
                return null;
            }
            const pointWCS = transformPoint(frame.wcsInfoForTransformation, pixelCoords);
            if (isAstBadPoint(pointWCS)) {
                return null;
            }
            return AST.normalizeCoordinates(frame.wcsInfoForTransformation, pointWCS.x, pointWCS.y) ?? null;
        };
        const getChangePerPixel = (step: Point2D): Point2D => {
            const after = getUnformattedWCS(add2D(center, scale2D(step, 0.5)));
            const before = getUnformattedWCS(subtract2D(center, scale2D(step, 0.5)));
            if (!after || !before || isAstBadPoint(after) || isAstBadPoint(before)) {
                return {x: NaN, y: NaN};
            }
            const {x, y} = subtract2D(after, before);
            const turn = 2 * Math.PI;
            // The right ascension jumps by a full turn at zero.
            return {x: x - turn * Math.round(x / turn), y: y - turn * Math.round(y / turn)};
        };
        const perPixelX = getChangePerPixel({x: 1, y: 0});
        const perPixelY = getChangePerPixel({x: 0, y: 1});
        const errorInRad = {x: Math.hypot(perPixelX.x * error.x, perPixelY.x * error.y), y: Math.hypot(perPixelX.y * error.x, perPixelY.y * error.y)};
        return scale2D(errorInRad, (180 * 3600) / Math.PI);
    };

    /** Creates ellipse regions on the selected image based on the fitting results. A tilted one is a polygon if the pixels are not square. */
    createRegions = async () => {
        const frame = this.effectiveFrame;
        const params = frame?.fittingResultRegionParams;
        if (!params) {
            return;
        }

        try {
            const validParams = params
                .map((param, index) => ({name: `Fitting result: Component #${index + 1}`, transformed: this.getRegionParamsInReference(frame, param)}))
                .filter((item): item is {name: string; transformed: {points: Point2D[]; rotation: number}} => item.transformed !== null);
            if (!validParams.length) {
                return;
            }
            let polygonCount = 0;
            const newRegions = await Promise.all(
                validParams.map(({name, transformed: {points, rotation}}) => {
                    if (frame.hasSquarePixels) {
                        return frame.regionSet.addRegionAsync(CARTA.RegionType.ELLIPSE, points, rotation, name);
                    }
                    const ellipse = ellipseWithoutRotation(points[0], points[1], rotation);
                    polygonCount += ellipse.isPolygon ? 1 : 0;
                    return frame.regionSet.addRegionAsync(ellipse.isPolygon ? CARTA.RegionType.POLYGON : CARTA.RegionType.ELLIPSE, ellipse.points, 0, name);
                })
            );
            newRegions?.forEach(r => r?.setDashLength(2));
            const note = polygonCount ? ` ${polygonCount} of them ${polygonCount > 1 ? "are polygons" : "is a polygon"}, because CARTA cannot rotate regions if the pixels of the image are not square.` : "";
            AppToaster.show(SuccessToast("tick", `Created ${validParams.length} ellipse regions.${note}`));
        } catch (err) {
            console.error(err);
        }
    };

    /** Converts an ellipse of a matched image to the pixels of its spatial reference, which holds the regions of both. */
    private getRegionParamsInReference = (frame: FrameStore, params: {points: Point2D[]; rotation: number}): {points: Point2D[]; rotation: number} | null => {
        const [center, size] = params.points;
        if (!frame.spatialReference || !frame.spatialTransformAST) {
            return {points: [center, size], rotation: params.rotation};
        }
        const centerInReference = transformPoint(frame.spatialTransformAST, center, true);
        if (isAstBadPoint(centerInReference)) {
            return null;
        }
        const transform = new Transform2D(frame.spatialTransformAST, center);
        if (!transform.isValid) {
            return null;
        }
        return {
            points: [centerInReference, scale2D(size, transform.scale)],
            rotation: params.rotation + (transform.rotation * 180) / Math.PI
        };
    };

    private getFovInfo = (): ShapeInPixels | null => {
        const frame = this.effectiveFrame;
        if (!frame) {
            return null;
        }

        // field of view of the effective frame or the base frame
        let rotation = 0;
        const baseFrame = frame.spatialReference ?? frame;
        let center = baseFrame.center;
        const imageWidth = (AppStore.Instance.pixelRatio * baseFrame.renderWidth) / baseFrame.effectiveZoomLevel.x / baseFrame.aspectRatio;
        const imageHeight = (AppStore.Instance.pixelRatio * baseFrame.renderHeight) / baseFrame.effectiveZoomLevel.y;
        let size = {x: imageWidth, y: imageHeight};

        // transform from the base frame to the effective frame
        if (frame.spatialReference) {
            if (frame.spatialTransform) {
                center = frame.spatialTransform.transformCoordinate(center, false);
                size = scale2D(size, 1.0 / frame.spatialTransform.scale);
                rotation = (-frame.spatialTransform.rotation * 180) / Math.PI;
            } else {
                console.log("failed to find fov of the matched image, fit the entire image instead");
                return null;
            }
        }

        // set region id to IMAGE_REGION_ID if fov includes the entire image
        const width = frame.frameInfo?.fileInfoExtended?.width;
        const height = frame.frameInfo?.fileInfoExtended?.height;
        const imageCorners: Point2D[] = [
            {x: -0.5, y: -0.5},
            {x: width - 0.5, y: -0.5},
            {x: -0.5, y: height - 0.5},
            {x: width - 0.5, y: height - 0.5}
        ];
        const fovXDir = rotate2D({x: 1, y: 0}, (rotation * Math.PI) / 180);
        let isEntireImage = true;
        for (const imageCorner of imageCorners) {
            const distToFovCenter = pointDistance(center, imageCorner);
            const projectionAngle = angle2D(fovXDir, subtract2D(center, imageCorner));
            const dx = distToFovCenter * Math.cos(projectionAngle);
            const dy = distToFovCenter * Math.sin(projectionAngle);
            const isOutsideFov = Math.abs(dx) - size.x * 0.5 > 1e-7 || Math.abs(dy) - size.y * 0.5 > 1e-7;
            if (isOutsideFov) {
                isEntireImage = false;
                break;
            }
        }
        if (isEntireImage) {
            return null;
        }

        const controlPoints = [center, size];
        const regionType = CARTA.RegionType.RECTANGLE;
        const regionInfo = {regionType, rotation, controlPoints};
        return regionInfo;
    };

    private getRegionInfoLog = (frame: FrameStore | null, regionId: number, fovInfo: ShapeInPixels | null | undefined): string => {
        let log = "";
        switch (regionId) {
            case IMAGE_REGION_ID:
                log += "Region: entire image\n";
                break;
            case FOV_REGION_ID:
                log += "Region: field of view\n";
                if (fovInfo) {
                    log += getRegionPixelProperties(fovInfo.regionType, fovInfo.controlPoints, fovInfo.rotation) + "\n";
                    const wcsProperties = frame?.genRegionWcsProperties(fovInfo.regionType, fovInfo.controlPoints, fovInfo.rotation);
                    if (wcsProperties) {
                        log += wcsProperties + "\n";
                    }
                }
                break;
            default:
                const region = frame?.getRegion(regionId);
                if (region) {
                    log += `Region: ${region.nameString}\n`;
                    frame?.getRegionProperties(regionId).forEach(property => (log += `${property}\n`));
                }
                break;
        }
        return log;
    };

    private getRegionParams = (values: CARTA.GaussianComponent.$Properties[]): {points: Point2D[]; rotation: number}[] => {
        return values
            .map(value => {
                if (
                    !value.center ||
                    value.center.x === null ||
                    value.center.x === undefined ||
                    value.center.y === null ||
                    value.center.y === undefined ||
                    !value.fwhm ||
                    value.fwhm.x === null ||
                    value.fwhm.x === undefined ||
                    value.fwhm.y === null ||
                    value.fwhm.y === undefined
                ) {
                    return null;
                }

                const center = {x: value.center.x, y: value.center.y};
                // Half lengths of major and minor axes are used to defined an ellipse region. Divide FWHM of Gaussian by 2.
                const size = {x: value.fwhm.x / 2.0, y: value.fwhm.y / 2.0};
                return {points: [center, size], rotation: value?.pa};
            })
            .filter((params): params is {points: Point2D[]; rotation: number} => params !== null);
    };

    private setGeneratedInitVal = (initialValues: CARTA.GaussianComponent.$Properties[]) => {
        if (!initialValues.length) {
            return;
        }
        this.setComponents(initialValues.length);
        initialValues.forEach(({center, amp, fwhm, pa}, i) => {
            const component = this.components[i];
            component.setCenterX(center?.x ?? NaN);
            component.setCenterY(center?.y ?? NaN);
            component.setAmplitude(amp ?? NaN);
            component.setFwhmX(fwhm?.x ?? NaN);
            component.setFwhmY(fwhm?.y ?? NaN);
            component.setPa(pa ?? NaN);
        });
        this.setSelectedComponentIndex(0);
    };
}

class ImageFittingIndividualStore {
    @observable center: Point2D = {x: NaN, y: NaN};
    @observable amplitude: number = NaN;
    @observable fwhm: Point2D = {x: NaN, y: NaN};
    @observable pa: number = NaN;
    @observable centerFixed: {x: boolean; y: boolean} = {x: false, y: false};
    @observable isAmplitudeFixed: boolean = false;
    @observable fwhmFixed: {x: boolean; y: boolean} = {x: false, y: false};
    @observable isPaFixed: boolean = false;

    @action setCenterX = (val: number): boolean => {
        if (isFinite(val)) {
            this.center.x = val;
            return true;
        }
        return false;
    };

    @action setCenterY = (val: number): boolean => {
        if (isFinite(val)) {
            this.center.y = val;
            return true;
        }
        return false;
    };

    @action private setCenter = (center: Point2D): boolean => {
        if (isFinite(center?.x) && isFinite(center?.y)) {
            this.center = center;
            return true;
        }
        return false;
    };

    @action setAmplitude = (val: number): boolean => {
        if (isFinite(val)) {
            this.amplitude = val;
            return true;
        }
        return false;
    };

    @action setFwhmX = (val: number): boolean => {
        if (isFinite(val) && val > 0) {
            this.fwhm.x = val;
            return true;
        }
        return false;
    };

    @action setFwhmY = (val: number): boolean => {
        if (isFinite(val) && val > 0) {
            this.fwhm.y = val;
            return true;
        }
        return false;
    };

    @action setPa = (val: number): boolean => {
        if (isFinite(val)) {
            this.pa = val;
            return true;
        }
        return false;
    };

    @action toggleCenterXFixed = () => {
        this.centerFixed.x = !this.centerFixed.x;
    };

    @action toggleCenterYFixed = () => {
        this.centerFixed.y = !this.centerFixed.y;
    };

    @action toggleAmplitudeFixed = () => {
        this.isAmplitudeFixed = !this.isAmplitudeFixed;
    };

    @action toggleFwhmXFixed = () => {
        this.fwhmFixed.x = !this.fwhmFixed.x;
    };

    @action toggleFwhmYFixed = () => {
        this.fwhmFixed.y = !this.fwhmFixed.y;
    };

    @action togglePaFixed = () => {
        this.isPaFixed = !this.isPaFixed;
    };

    /** Sets whether each value is fixed, in the order of {@link fixedParams}. A flag that is missing is false. */
    @action setFixedParams = (fixed: boolean[]) => {
        this.centerFixed = {x: fixed[0] === true, y: fixed[1] === true};
        this.isAmplitudeFixed = fixed[2] === true;
        this.fwhmFixed = {x: fixed[3] === true, y: fixed[4] === true};
        this.isPaFixed = fixed[5] === true;
    };

    constructor() {
        makeObservable(this);
    }

    @computed get centerWcs(): WCSPoint2D | null {
        // re-calculate with different wcs system
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const system = AppStore.Instance.overlaySettings.global.explicitSystem;
        const wcsInfo = AppStore.Instance.imageFittingStore?.effectiveFrame?.wcsInfoForTransformation;
        if (!wcsInfo || !isFinite(this.center.x) || !isFinite(this.center.y)) {
            return null;
        }
        return getFormattedWCSPoint(wcsInfo, this.center);
    }

    @computed get fwhmWcs(): WCSPoint2D | null {
        const frame = AppStore.Instance.imageFittingStore?.effectiveFrame;
        // The length along each axis on the sky
        const wcsSize = frame?.getAnnulusWcsSizeInArcsec(this.fwhm, this.pa || 0);
        if (!IsValidWcsPoint(wcsSize)) {
            return null;
        }
        const x = formattedArcsec(wcsSize.x, WCS_PRECISION);
        const y = formattedArcsec(wcsSize.y, WCS_PRECISION);
        if (x === null || y === null) {
            return null;
        }
        return {x, y};
    }

    @computed get hasValidParams(): boolean {
        return isFinite(this.center.x) && isFinite(this.center.y) && isFinite(this.amplitude) && isFinite(this.fwhm.x) && isFinite(this.fwhm.y) && isFinite(this.pa);
    }

    @computed get fixedParams(): boolean[] {
        return [this.centerFixed.x, this.centerFixed.y, this.isAmplitudeFixed, this.fwhmFixed.x, this.fwhmFixed.y, this.isPaFixed];
    }

    @computed get fixedParamNum(): number {
        return this.fixedParams.filter(p => p === true).length;
    }

    @computed get isAllFixed(): boolean {
        return this.fixedParams.every(p => p === true);
    }

    /**
     * Returns the world coordinate of the center while an axis is not set yet. That axis uses pixel 0, or the middle of the
     * image when pixel 0 is outside the sky.
     */
    private getDefaultCenterWcs = (wcsInfo: AST.FrameSet): WCSPoint2D | null => {
        const fileInfo = AppStore.Instance.imageFittingStore?.effectiveFrame?.frameInfo?.fileInfoExtended;
        const withDefault = (x: number, y: number): Point2D => ({x: isFinite(this.center?.x) ? this.center.x : x, y: isFinite(this.center?.y) ? this.center.y : y});
        return getFormattedWCSPoint(wcsInfo, withDefault(0, 0)) ?? (fileInfo ? getFormattedWCSPoint(wcsInfo, withDefault((fileInfo.width - 1) / 2, (fileInfo.height - 1) / 2)) : null);
    };

    setCenterXWcs = (val: string): boolean => {
        if (!isWCSStringFormatValid(val, AppStore.Instance.overlaySettings.numbers.formatTypeX)) {
            return false;
        }
        const wcsInfo = AppStore.Instance.imageFittingStore?.effectiveFrame?.wcsInfoForTransformation;
        if (!wcsInfo) {
            return false;
        }
        const centerYWcs = (this.centerWcs ?? this.getDefaultCenterWcs(wcsInfo))?.y;
        if (!centerYWcs) {
            return false;
        }
        const center = getPixelValueFromWCS(wcsInfo, {x: val, y: centerYWcs});
        if (!center) {
            return false;
        }
        return this.setCenter(center);
    };

    setCenterYWcs = (val: string): boolean => {
        if (!isWCSStringFormatValid(val, AppStore.Instance.overlaySettings.numbers.formatTypeY)) {
            return false;
        }
        const wcsInfo = AppStore.Instance.imageFittingStore?.effectiveFrame?.wcsInfoForTransformation;
        if (!wcsInfo) {
            return false;
        }
        const centerXWcs = (this.centerWcs ?? this.getDefaultCenterWcs(wcsInfo))?.x;
        if (!centerXWcs) {
            return false;
        }
        const center = getPixelValueFromWCS(wcsInfo, {x: centerXWcs, y: val});
        if (!center) {
            return false;
        }
        return this.setCenter(center);
    };

    setFwhmXWcs = (val: string): boolean => {
        const frame = AppStore.Instance.imageFittingStore?.effectiveFrame;
        const sizeInArcsec = getValueFromArcsecString(val);
        if (val && frame && sizeInArcsec !== null) {
            const imageValue = sizeInArcsec / frame.getAnnulusWcsAxisScale(this.pa || 0).x;
            if (!isNaN(imageValue) && isFinite(imageValue)) {
                return this.setFwhmX(imageValue);
            }
        }
        return false;
    };

    setFwhmYWcs = (val: string): boolean => {
        const frame = AppStore.Instance.imageFittingStore?.effectiveFrame;
        const sizeInArcsec = getValueFromArcsecString(val);
        if (val && frame && sizeInArcsec !== null) {
            const imageValue = sizeInArcsec / frame.getAnnulusWcsAxisScale(this.pa || 0).y;
            if (isFinite(imageValue)) {
                return this.setFwhmY(imageValue);
            }
        }
        return false;
    };
}
