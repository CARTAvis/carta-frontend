import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable, reaction} from "mobx";

import {AppToaster, SuccessToast} from "components/Shared";
import {AngularSizeUnit, CoordinateMode, NumberFormatType} from "enums";
import {AngularSize, IsValidWcsPoint, MAX_WORKSPACE_FITTING_COMPONENTS, type Point2D, Transform2D, type WCSPoint2D, type WorkspaceImageFitting} from "models";
import {AppStore} from "stores";
import {type FrameStore, WCS_PRECISION} from "stores/Frame";
import {ACTIVE_FILE_ID} from "stores/Widgets";
import {
    add2D,
    angle2D,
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

const FOV_REGION_ID = 0;
const IMAGE_REGION_ID = -1;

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
    @observable progress: number;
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

    /** Resets the fitting states and progress. */
    @action resetFittingState = () => {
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
        const canShowWorld = this.effectiveFrame?.hasSquarePixels !== false;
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

        let fovInfo: CARTA.RegionInfo.$Properties | null = null;
        let regionId = this.selectedRegionId;
        if (regionId === FOV_REGION_ID) {
            fovInfo = this.getFovInfo();
            regionId = fovInfo ? FOV_REGION_ID : IMAGE_REGION_ID;
        }

        const message: CARTA.FittingRequest.$Properties = {
            fileId: this.effectiveFrame?.frameInfo.fileId,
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

    /** Cancels a fitting request if the progress is incomplete and updates the cancelling status. */
    cancelFitting = () => {
        this.setIsCancelling(true);
        if (this.progress < 1.0 && this.isFitting && this.effectiveFrame) {
            AppStore.Instance.backendService?.cancelRequestingFitting(this.effectiveFrame.frameInfo.fileId);
        }
    };

    /**
     * Processes the fitting results and stores the formatted result string and log messages.
     * @param frame - The image that was fitted. The results are stored on it.
     * @param regionId - The region ID used for fitting.
     * @param fovInfo - Field of view parameters when fitting was performed on the current FOV.
     * @param fixedParams - Fixed flags for each fitting parameters.
     * @param values - Values for each Gaussian component.
     * @param errors - Fitting errors for each Gaussian component.
     * @param offsetValue - The background offset.
     * @param offsetError - Fitting error of the background offset.
     * @param integratedFluxValues - Integrated flux values for each Gaussian component.
     * @param integratedFluxErrors - Errors of the integrated flux values.
     * @param fittingLog - The log message.
     */
    setResultString = (
        frame: FrameStore | undefined,
        regionId: number,
        fovInfo: CARTA.RegionInfo.$Properties,
        fixedParams: boolean[],
        values: CARTA.GaussianComponent.$Properties[],
        errors: CARTA.GaussianComponent.$Properties[],
        offsetValue: number,
        offsetError: number,
        integratedFluxValues: number[],
        integratedFluxErrors: number[],
        fittingLog: string
    ) => {
        if (!frame || !values || !errors) {
            return;
        }

        this.setGeneratedInitVal(fittingLog);

        let results = "";
        let log = "";

        log += `Image: ${frame.filename}\n`;
        log += this.getRegionInfoLog(frame, regionId, fovInfo) + "\n";
        log += fittingLog + "\n";

        const toFixFormat = (param: string, value: number | string | null | undefined, error: number | null | undefined, unit: string | undefined, isFixed: boolean): string => {
            const valueString = typeof value === "string" ? value : value?.toFixed(6);
            const errorString = isFixed ? "" : " \u00b1 " + error?.toFixed(6);
            return `${param} = ${valueString}${errorString}${unit ? ` (${unit})` : ""}${isFixed ? " (fixed)" : ""}\n`;
        };
        const toExpFormat = (param: string, value: number | string | null | undefined, error: number | null | undefined, unit: string | undefined, isFixed: boolean): string => {
            const valueString = typeof value === "string" ? value : toExponential(value ?? NaN, 12);
            const errorString = isFixed ? "" : " \u00b1 " + toExponential(error ?? NaN, 12);
            return `${param} = ${valueString}${errorString}${unit ? ` (${unit})` : ""}${isFixed ? " (fixed)" : ""}\n`;
        };
        const formatTypeX = AppStore.Instance.overlaySettings.numbers?.formatTypeX;
        const formatTypeY = AppStore.Instance.overlaySettings.numbers?.formatTypeY;
        const shouldShowIntegratedFlux = integratedFluxValues.length === values.length && integratedFluxErrors.length === values.length && (frame.requiredUnit === "Jy/pixel" || frame.requiredUnit === "Jy/beam");

        for (let i = 0; i < values.length; i++) {
            const value = values[i];
            const error = errors[i];
            if (!value || !error) {
                continue;
            }
            results += `Component #${i + 1}:\n`;
            log += `Component #${i + 1}:\n`;
            const [isCenterFixedX, isCenterFixedY, isAmplitudeFixed, isFwhmFixedX, isFwhmFixedY, isPaFixed] = fixedParams.slice(i * 6, i * 6 + 6);
            if (!frame.wcsInfoForTransformation || !frame.pixelUnitSizeArcsec) {
                results += toFixFormat("Center X       ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                results += toFixFormat("Center Y       ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                results += toFixFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                results += toFixFormat("FWHM Major Axis", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                results += toFixFormat("FWHM Minor Axis", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                results += toFixFormat("P.A.           ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    results += toFixFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], "Jy", isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }

                log += toExpFormat("Center X       ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                log += toExpFormat("Center Y       ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                log += toExpFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                log += toExpFormat("FWHM Major Axis", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                log += toExpFormat("FWHM Minor Axis", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                log += toExpFormat("P.A.           ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    log += toExpFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], "Jy", isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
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

                const {value: fwhmValueWCS, error: fwhmErrorWCS} = this.getFwhmAndErrorInArcsec(value.fwhm as Point2D, error.fwhm as Point2D, value.pa, error.pa, frame.pixelUnitSizeArcsec);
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

                // With pixels that are not square, each axis on the sky depends on both widths in pixels and on the angle.
                const hasSquarePixels = Math.abs(frame.pixelUnitSizeArcsec.x) === Math.abs(frame.pixelUnitSizeArcsec.y);
                const isSkyFwhmFixed = isFwhmFixedX && isFwhmFixedY && isPaFixed;
                const isMajorAxisFixed = hasSquarePixels ? isFwhmFixedX : isSkyFwhmFixed;
                const isMinorAxisFixed = hasSquarePixels ? isFwhmFixedY : isSkyFwhmFixed;

                results += toFixFormat("Center X       ", centerValueWCS?.x ?? "Invalid", centerErrorWCS?.x, centerXUnit, isCenterFixedX);
                results += toFixFormat("Center Y       ", centerValueWCS?.y ?? "Invalid", centerErrorWCS?.y, centerYUnit, isCenterFixedY);
                results += toFixFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                results += toFixFormat("FWHM Major Axis", fwhmValueWCS?.x, fwhmErrorWCS?.x, fwhmUnit, isMajorAxisFixed);
                results += toFixFormat("FWHM Minor Axis", fwhmValueWCS?.y, fwhmErrorWCS?.y, fwhmUnit, isMinorAxisFixed);
                results += toFixFormat("P.A.           ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    results += toFixFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], "Jy", isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }

                log += toExpFormat("Center X       ", centerValueWCS?.x ?? "Invalid", centerErrorWCS?.x, centerXUnit, isCenterFixedX);
                log += toExpFormat("               ", value.center?.x, error.center?.x, "px", isCenterFixedX);
                log += toExpFormat("Center Y       ", centerValueWCS?.y ?? "Invalid", centerErrorWCS?.y, centerYUnit, isCenterFixedY);
                log += toExpFormat("               ", value.center?.y, error.center?.y, "px", isCenterFixedY);
                log += toExpFormat("Amplitude      ", value.amp, error.amp, frame.requiredUnit, isAmplitudeFixed);
                log += toExpFormat("FWHM Major Axis", fwhmValueWCS?.x, fwhmErrorWCS?.x, fwhmUnit, isMajorAxisFixed);
                if (hasSquarePixels) {
                    log += toExpFormat("               ", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                }
                log += toExpFormat("FWHM Minor Axis", fwhmValueWCS?.y, fwhmErrorWCS?.y, fwhmUnit, isMinorAxisFixed);
                if (hasSquarePixels) {
                    log += toExpFormat("               ", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                } else {
                    // The axes in the image do not pair up with the axes on the sky, so list them on their own.
                    log += toExpFormat("FWHM along PA  ", value.fwhm?.x, error.fwhm?.x, "px", isFwhmFixedX);
                    log += toExpFormat("FWHM across PA ", value.fwhm?.y, error.fwhm?.y, "px", isFwhmFixedY);
                }
                log += toExpFormat("P.A.           ", value.pa, error.pa, "deg", isPaFixed);
                if (shouldShowIntegratedFlux) {
                    log += toExpFormat("Integrated flux", integratedFluxValues[i], integratedFluxErrors[i], "Jy", isAmplitudeFixed && isFwhmFixedX && isFwhmFixedY);
                }
            }
            results += "\n";
            log += "\n";
        }

        results += toFixFormat("Background     ", offsetValue, offsetError, frame.requiredUnit, fixedParams[fixedParams.length - 1]);
        log += toExpFormat("Background     ", offsetValue, offsetError, frame.requiredUnit, fixedParams[fixedParams.length - 1]);

        frame.setFittingResult(results);
        frame.setFittingLog(log);
        frame.setFittingResultRegionParams(this.getRegionParams(values));
    };

    /**
     * Converts a 2D Gaussian's FWHM and its uncertainties from pixels to arcsec along the true
     * major and minor axes on the sky. When pixels are not square, the pixel axes are no longer
     * orthogonal on the sky, so we diagonalize the scaled covariance matrix S * Sigma_px * S^T.
     */
    private getFwhmAndErrorInArcsec = (
        fwhm: Point2D | null | undefined,
        fwhmError: Point2D | null | undefined,
        pa: number | null | undefined,
        paError: number | null | undefined,
        pixelSize: Point2D | null | undefined
    ): {value: Point2D; error: Point2D} => {
        const nan = {x: NaN, y: NaN};
        if (!fwhm || !pixelSize || !isFinite(fwhm.x) || !isFinite(fwhm.y) || !isFinite(pixelSize.x) || !isFinite(pixelSize.y)) {
            return {value: nan, error: nan};
        }
        const sx = Math.abs(pixelSize.x);
        const sy = Math.abs(pixelSize.y);
        // Square pixels preserve orthogonality and do not depend on PA (even if PA is NaN).
        if (sx === sy) {
            return {
                value: {x: fwhm.x * sx, y: fwhm.y * sy},
                error: fwhmError ? {x: fwhmError.x * sx, y: fwhmError.y * sy} : nan
            };
        }
        const angleRad = ((pa ?? 0) * Math.PI) / 180;
        if (!isFinite(angleRad)) {
            return {value: nan, error: nan};
        }
        const cos = Math.cos(angleRad);
        const sin = Math.sin(angleRad);
        const a = fwhm.x;
        const b = fwhm.y;
        // Images of pixel major/minor unit vectors under S = diag(sx, sy)
        const wuX = -sin * sx;
        const wuY = cos * sy;
        const wvX = cos * sx;
        const wvY = sin * sy;

        const a2 = a * a;
        const b2 = b * b;
        const sxx = a2 * wuX * wuX + b2 * wvX * wvX;
        const syy = a2 * wuY * wuY + b2 * wvY * wvY;
        const sxy = a2 * wuX * wuY + b2 * wvX * wvY;

        const trace = sxx + syy;
        const det = (a * b * sx * sy) ** 2;
        const disc = Math.sqrt(Math.max(0, trace * trace - 4 * det));
        const major = Math.sqrt(Math.max(0, (trace + disc) / 2));
        const minor = Math.sqrt(Math.max(0, (trace - disc) / 2));

        if (!fwhmError || !isFinite(fwhmError.x) || !isFinite(fwhmError.y)) {
            return {value: {x: major, y: minor}, error: nan};
        }
        // Unit eigenvectors e1 (major) and e2 (minor) of [[sxx, sxy], [sxy, syy]]
        let e1X: number;
        let e1Y: number;
        if (disc === 0) {
            // Degenerate sky circle: align e1 with the transformed pixel major axis wu
            const wuNorm = Math.hypot(wuX, wuY);
            e1X = wuNorm > 0 ? wuX / wuNorm : 0;
            e1Y = wuNorm > 0 ? wuY / wuNorm : 1;
        } else {
            const phi = 0.5 * Math.atan2(2 * sxy, sxx - syy);
            e1X = Math.cos(phi);
            e1Y = Math.sin(phi);
        }
        const e2X = -e1Y;
        const e2Y = e1X;

        const errA = fwhmError.x;
        const errB = fwhmError.y;
        const errTheta = paError !== null && paError !== undefined && isFinite(paError) ? (paError * Math.PI) / 180 : 0;

        const axisError = (axisLen: number, ex: number, ey: number): number => {
            const dotU = ex * wuX + ey * wuY;
            const dotV = ex * wvX + ey * wvY;
            if (axisLen > 0) {
                const dDa = (a / axisLen) * dotU * dotU;
                const dDb = (b / axisLen) * dotV * dotV;
                const dDtheta = ((b2 - a2) / axisLen) * dotU * dotV;
                return Math.hypot(dDa * errA, dDb * errB, dDtheta * errTheta);
            }
            return Math.hypot(Math.abs(dotU) * errA, Math.abs(dotV) * errB);
        };

        return {
            value: {x: major, y: minor},
            error: {x: axisError(major, e1X, e1Y), y: axisError(minor, e2X, e2Y)}
        };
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

    /** Creates ellipse regions on the selected image based on the fitting results. */
    createRegions = async () => {
        const frame = this.effectiveFrame;
        const params = frame?.fittingResultRegionParams;
        if (!params) {
            return;
        }

        try {
            const validParams = params
                .map((param, index) => ({
                    name: `Fitting result: Component #${index + 1}`,
                    transformed: this.getRegionParamsInReference(frame, param)
                }))
                .filter((item): item is {name: string; transformed: {points: Point2D[]; rotation: number}} => item.transformed !== null);
            if (!validParams.length) {
                return;
            }
            const newRegions = await Promise.all(validParams.map(({name, transformed}) => frame.regionSet.addRegionAsync(CARTA.RegionType.ELLIPSE, transformed.points, transformed.rotation, name)));
            newRegions?.forEach(r => r?.setDashLength(2));
            AppToaster.show(SuccessToast("tick", `Created ${validParams.length} ellipse regions.`));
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

    private getFovInfo = (): CARTA.RegionInfo.$Properties | null => {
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

    private getRegionInfoLog = (frame: FrameStore | null, regionId: number, fovInfo: CARTA.RegionInfo.$Properties): string => {
        let log = "";
        switch (regionId) {
            case IMAGE_REGION_ID:
                log += "Region: entire image\n";
                break;
            case FOV_REGION_ID:
                log += "Region: field of view\n";
                if (fovInfo && fovInfo.regionType !== null && fovInfo.regionType !== undefined && fovInfo.rotation !== null && fovInfo.rotation !== undefined) {
                    log += getRegionPixelProperties(fovInfo.regionType, fovInfo.controlPoints as Point2D[], fovInfo.rotation) + "\n";
                    const wcsProperties = frame?.genRegionWcsProperties(fovInfo.regionType, fovInfo.controlPoints as Point2D[], fovInfo.rotation);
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

    private setGeneratedInitVal = (log: string) => {
        const initValString = log.match(/Generated initial values([\s\S]*?)Gaussian fitting with/)?.[1];
        if (!initValString) {
            return;
        }

        const initVal = Array.from(initValString.matchAll(/=\s*([-\d.]+)\s*\(/g), match => Number(match[1]));
        if (initVal.length === 0 || initVal.length % 6 !== 0) {
            console.warn("Invalid initial values format in fitting log.");
            return;
        }

        const initVal2D = Array.from({length: Math.ceil(initVal.length / 6)}, (_, i) => initVal.slice(i * 6, i * 6 + 6));
        this.setComponents(initVal2D.length);
        for (let i = 0; i < initVal2D.length; i++) {
            const [centerX, centerY, amplitude, fwhmX, fwhmY, pa] = initVal2D[i];
            const component = this.components[i];
            component.setCenterX(centerX);
            component.setCenterY(centerY);
            component.setAmplitude(amplitude);
            component.setFwhmX(fwhmX);
            component.setFwhmY(fwhmY);
            component.setPa(pa);
        }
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
        const wcsSize = frame?.getWcsSizeInArcsec(this.fwhm);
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
            const imageValue = frame.getImageXValueFromArcsec(sizeInArcsec);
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
            const imageValue = frame.getImageYValueFromArcsec(sizeInArcsec);
            if (imageValue !== null) {
                return this.setFwhmY(imageValue);
            }
        }
        return false;
    };
}
