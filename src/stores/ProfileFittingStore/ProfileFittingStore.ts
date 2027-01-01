import * as GSL from "gsl_wrapper";
import {action, computed, makeObservable, observable} from "mobx";

import {AppToaster, ErrorToast} from "components/Shared";
import type {LinePlotInsideBoxMarker, LinePlotInsideTextMarker} from "components/Shared/LinePlot/LinePlotComponent";
import {FittingContinuum, FittingFunction} from "enums";
import {MAX_WORKSPACE_FITTING_COMPONENTS, type Point2D, type WorkspaceSpectralFitResult, type WorkspaceSpectralFitting} from "models";
import {type SpectralProfileWidgetStore} from "stores/Widgets";
import {autoDetecting, formatFittedValue, gaussian, getColorForTheme, lorentzian, toFixed} from "utilities";

/** The initial values of one component of a profile fit, and which of them are fixed. */
export interface ProfileFitComponentInput {
    center: number;
    amp: number;
    fwhm: number;
    isLockedCenter: boolean;
    isLockedAmp: boolean;
    isLockedFwhm: boolean;
}

/** The function, initial values and fixed values of a profile fit. */
export interface ProfileFitInput {
    function: FittingFunction;
    components: ProfileFitComponentInput[];
    continuum: FittingContinuum;
    yIntercept: number;
    slope: number;
    isLockedYIntercept: boolean;
    isLockedSlope: boolean;
}

/** Returns the samples of a profile that have a value. One NaN sample makes the whole fit fail. */
export function profileFittingDataOf(x: number[], y: Float32Array | Float64Array): {x: number[]; y: Float32Array | Float64Array} {
    const isValidSample = (_value: number, index: number) => isFinite(x[index]) && isFinite(y[index]);
    return {x: x.filter(isValidSample), y: y.filter(isValidSample)};
}

/** Returns the number of parameters that a fit solves for. */
export function freeParameterCountOf({components, continuum, isLockedYIntercept, isLockedSlope}: ProfileFitInput): number {
    const flags = components.flatMap(component => [component.isLockedCenter, component.isLockedAmp, component.isLockedFwhm]);
    if (continuum !== FittingContinuum.NONE) {
        flags.push(isLockedYIntercept);
    }
    if (continuum === FittingContinuum.FIRST_ORDER) {
        flags.push(isLockedSlope);
    }
    return flags.filter(isLocked => !isLocked).length;
}

/** Returns whether every component has finite initial values with a nonzero amplitude and FWHM, and not every value is fixed. */
export function isProfileFitReady(components: ProfileFitComponentInput[]): boolean {
    let lockedInputCount = 0;
    for (const component of components) {
        const isReady = isFinite(component.center) && isFinite(component.amp) && isFinite(component.fwhm) && component.amp !== 0 && component.fwhm !== 0;
        if (!isReady) {
            return false;
        }
        lockedInputCount += (component.isLockedCenter ? 1 : 0) + (component.isLockedAmp ? 1 : 0) + (component.isLockedFwhm ? 1 : 0);
    }
    return components.length > 0 && lockedInputCount !== components.length * 3;
}

/** Fits the profile. Each value of the result is followed by its error. */
export function fitProfileData(x: number[], y: Float32Array | Float64Array, input: ProfileFitInput) {
    const inputData: number[] = [];
    const lockedInputData: number[] = [];
    input.components.forEach(component => {
        inputData.push(component.amp);
        inputData.push(component.center);
        inputData.push(component.fwhm);
        lockedInputData.push(component.isLockedAmp ? 1 : 0);
        lockedInputData.push(component.isLockedCenter ? 1 : 0);
        lockedInputData.push(component.isLockedFwhm ? 1 : 0);
    });

    const orderInputData: number[] = [];
    const lockedOrderInputData: number[] = [];
    if (input.continuum === FittingContinuum.NONE) {
        orderInputData.push(0);
        orderInputData.push(0);
        lockedOrderInputData.push(1);
        lockedOrderInputData.push(1);
    } else if (input.continuum === FittingContinuum.ZEROTH_ORDER) {
        orderInputData.push(input.yIntercept);
        orderInputData.push(0);
        lockedOrderInputData.push(input.isLockedYIntercept ? 1 : 0);
        lockedOrderInputData.push(1);
    } else if (input.continuum === FittingContinuum.FIRST_ORDER) {
        orderInputData.push(input.yIntercept);
        orderInputData.push(input.slope);
        lockedOrderInputData.push(input.isLockedYIntercept ? 1 : 0);
        lockedOrderInputData.push(input.isLockedSlope ? 1 : 0);
    }

    return GSL.fitting(input.function, x, y, inputData, lockedInputData, orderInputData, lockedOrderInputData);
}

/** Puts the units into the log of a fit. */
export function profileFittingLogOf(log: string, xUnit: string | undefined, yUnit: string | undefined): string {
    log = log.replaceAll("@yUnit", yUnit ? `(${yUnit})` : "");
    log = log.replaceAll("@xUnit", xUnit ? `(${xUnit})` : "");
    log = log.replace("@slopeUnit", yUnit && xUnit ? `(${yUnit} / ${xUnit})` : "");
    return log.replaceAll("@integralUnit", yUnit && xUnit ? `(${yUnit} * ${xUnit})` : "");
}

export class ProfileFittingStore {
    @observable function: FittingFunction = FittingFunction.GAUSSIAN;
    @observable components: ProfileFittingIndividualStore[] = [new ProfileFittingIndividualStore()];
    @observable continuum: FittingContinuum = FittingContinuum.NONE;
    @observable yIntercept: number = 0;
    @observable slope: number = 0;
    @observable isLockedYIntercept: boolean = false;
    @observable isLockedSlope: boolean = false;
    @observable resultYIntercept: number = 0;
    @observable resultSlope: number = 0;
    @observable resultYInterceptError: number = 0;
    @observable resultSlopeError: number = 0;
    @observable selectedIndex: number = 0;
    @observable hasResult: boolean = false;
    @observable resultLog: string = "";
    /** What was fitted: the region, the masks and the places on other axes, as lines of the log */
    @observable.ref fittedInput: readonly string[] = [];
    @observable resultResidual: Float32Array | Float64Array = new Float32Array();
    @observable isCursorSelectingYIntercept: boolean = false;
    @observable isCursorSelectingSlope: boolean = false;
    @observable isCursorSelectingComponent: boolean = false;
    @observable isAutoDetectWithCont: boolean = false;
    @observable isAutoDetectWithFitting: boolean = false;
    @observable hasAutoDetectResult: boolean = false;
    @observable detectedComponentN: number = 0;
    @observable isResidualEnabled: boolean = true;
    @observable originData: {x: number[]; y: Float32Array | Float64Array} = {x: [], y: new Float32Array()};
    /** Whether a restored fit result waits for the whole profile. The result is shown when the profile has arrived. */
    @observable isWaitingForWorkspaceResult: boolean = false;

    private readonly widgetStore: SpectralProfileWidgetStore;

    @action setComponents(length: number, shouldReset?: boolean) {
        this.setSelectedIndex(length - 1);
        const newComponents: ProfileFittingIndividualStore[] = [];
        for (let i = 0; i < length; i++) {
            if (shouldReset) {
                newComponents.push(new ProfileFittingIndividualStore());
            } else {
                newComponents.push(i < this.components.length ? this.components[i] : new ProfileFittingIndividualStore());
            }
        }
        this.components = newComponents;
    }

    @action deleteSelectedComponent() {
        if (this.components.length > 1) {
            this.components = this.components.slice(0, this.selectedIndex).concat(this.components.slice(this.selectedIndex + 1));
            this.selectedIndex = this.selectedIndex === 0 ? 0 : this.selectedIndex - 1;
        }
    }

    @action setComponentByCursor(xMin: number, xMax: number, yMin: number, yMax: number) {
        const selectedComponent = this.selectedComponent;
        const centerX = (xMin + xMax) / 2;
        const baselineCenterY = this.slope * centerX + this.yIntercept;
        const isPositiveAmp = (yMin + yMax) / 2 >= baselineCenterY;
        selectedComponent?.setAmp(isPositiveAmp ? yMax - yMin : yMin - yMax);
        selectedComponent?.setCenter(centerX);
        selectedComponent?.setFwhm(xMax - xMin);
        this.isCursorSelectingComponent = false;
    }

    @computed get selectedComponent(): ProfileFittingIndividualStore | null {
        if (this.components && this.selectedIndex < this.components.length) {
            return this.components[this.selectedIndex];
        }
        return null;
    }

    /** The samples of the profile that have a value. One NaN sample makes the whole fit fail. */
    @computed get fittingData(): {x: number[]; y: Float32Array | Float64Array} | null {
        const data = this.widgetStore.plotData?.fittingData;
        return data?.y ? profileFittingDataOf(data.x, data.y) : null;
    }

    get componentPlottingBoxes(): LinePlotInsideBoxMarker[] {
        const boxes: LinePlotInsideBoxMarker[] = [];
        if (this.components) {
            for (let i = 0; i < this.components.length; i++) {
                const component = this.components[i];
                if (component.isReadyToFit && !(isFinite(component.resultCenter) && isFinite(component.resultAmp) && isFinite(component.resultFwhm))) {
                    const deltaYForContinuum = component.center * this.slope + this.yIntercept;
                    const initialBox: LinePlotInsideBoxMarker = {
                        boundary: {
                            xMin: component.center - 0.5 * component.fwhm,
                            xMax: component.center + 0.5 * component.fwhm,
                            yMin: 0 + deltaYForContinuum,
                            yMax: component.amp + deltaYForContinuum
                        },
                        color: getColorForTheme("auto-lime"),
                        opacity: i === this.selectedIndex ? 0.5 : 0.2,
                        strokeColor: i === this.selectedIndex ? getColorForTheme("auto-grey") : null,
                        text: `${i + 1}`
                    };
                    boxes.push(initialBox);
                }
            }
        }
        return boxes;
    }

    get componentResultNumber(): LinePlotInsideTextMarker[] {
        const texts: LinePlotInsideTextMarker[] = [];
        if (this.components && this.hasResult) {
            for (let i = 0; i < this.components.length; i++) {
                const component = this.components[i];
                if (isFinite(component.resultCenter) && isFinite(component.resultAmp) && isFinite(component.resultFwhm)) {
                    const deltaYForContinuum = component.resultCenter * this.resultSlope + this.resultYIntercept;
                    const insideText: LinePlotInsideTextMarker = {
                        x: component.resultCenter,
                        y: deltaYForContinuum + 0.5 * component.resultAmp,
                        text: `${i + 1}`
                    };
                    texts.push(insideText);
                }
            }
        }
        return texts;
    }

    @computed get resultString(): string {
        if (!this.widgetStore?.effectiveFrame) {
            return "";
        }

        let resultString = "";
        const xUnit = this.widgetStore.spectralUnitLabel;
        const yUnit = this.widgetStore.yUnitLabel;
        if (this.components && this.hasResult) {
            if (this.continuum !== FittingContinuum.NONE) {
                resultString += `Y Intercept = ${formatFittedValue(this.resultYIntercept)} (${yUnit})\n`;
                resultString += this.resultYInterceptError ? `Y Intercept Error = ${formatFittedValue(this.resultYInterceptError)} (${toFixed(Math.abs((this.resultYInterceptError * 100) / this.resultYIntercept), 3)}%)\n` : "";
            }
            if (this.continuum === FittingContinuum.FIRST_ORDER) {
                resultString += `Slope = ${formatFittedValue(this.resultSlope)} (${yUnit} / ${xUnit})\n`;
                resultString += this.resultSlopeError ? `Slope Error = ${formatFittedValue(this.resultSlopeError)} (${toFixed(Math.abs((this.resultSlopeError * 100) / this.resultSlope), 3)}%)\n` : "";
            }
            if (this.continuum !== FittingContinuum.NONE) {
                resultString += "\n";
            }
            for (let i = 0; i < this.components.length; i++) {
                const component = this.components[i];
                resultString += `Component #${i + 1}\n`;
                resultString += `Center = ${formatFittedValue(component.resultCenter)} (${xUnit})\n`;
                resultString += component.resultCenterError ? `Center Error = ${formatFittedValue(component.resultCenterError)} (${toFixed(Math.abs((component.resultCenterError * 100) / component.resultCenter), 3)}%)\n` : "";
                resultString += `Amplitude = ${formatFittedValue(component.resultAmp)} (${yUnit})\n`;
                resultString += component.resultAmpError ? `Amplitude Error = ${formatFittedValue(component.resultAmpError)} (${toFixed(Math.abs((component.resultAmpError * 100) / component.resultAmp), 3)}%)\n` : "";
                resultString += `FWHM = ${formatFittedValue(component.resultFwhm)} (${xUnit})\n`;
                resultString += component.resultFwhmError ? `FWHM Error = ${formatFittedValue(component.resultFwhmError)} (${toFixed(Math.abs((component.resultFwhmError * 100) / component.resultFwhm), 3)}%)\n` : "";
                resultString += `Integral = ${formatFittedValue(component.resultIntegral)} (${yUnit} * ${xUnit})\n`;
                resultString += component.resultIntegralError ? `Integral Error ~= ${formatFittedValue(component.resultIntegralError)} (${toFixed(Math.abs((component.resultIntegralError * 100) / component.resultIntegral), 3)}%)\n\n` : "";
            }
        }

        return resultString;
    }

    @computed get isReadyToFit(): boolean {
        // GSL stops with an error when there are fewer samples than parameters.
        return !!this.components && isProfileFitReady(this.components) && (!this.fittingData || this.fittingData.x.length >= freeParameterCountOf(this));
    }

    @computed get autoDetectResultText(): string {
        let text = "";
        if (this.hasAutoDetectResult) {
            text = `detected ${this.detectedComponentN} component${this.detectedComponentN > 1 ? "s" : ""}.`;
        }
        return text;
    }

    @computed get baseLinePoint2DArray(): Point2D[] {
        if (this.components && this.continuum !== FittingContinuum.NONE) {
            const x = this.widgetStore.plotData?.fittingData?.x;
            if (x) {
                const continuumPoint2DArray = new Array<{x: number; y: number}>(x.length);
                for (let i = 0; i < x.length; i++) {
                    let yi = this.yIntercept;
                    if (this.continuum === FittingContinuum.FIRST_ORDER) {
                        yi += x[i] * this.slope;
                    }
                    continuumPoint2DArray[i] = {x: x[i], y: yi};
                }
                return continuumPoint2DArray;
            }
        }
        return [];
    }

    @computed get modelPoint2DArray(): Point2D[] {
        if (this.components && this.hasResult) {
            const x = this.originData.x;
            const modelPoint2DArray = new Array<Point2D>(x.length);
            for (let i = 0; i < x.length; i++) {
                let yi = 0;
                for (const component of this.components) {
                    if (this.function === FittingFunction.GAUSSIAN) {
                        yi += gaussian(x[i], component.resultAmp, component.resultCenter, component.resultFwhm);
                    } else if (this.function === FittingFunction.LORENTZIAN) {
                        yi += lorentzian(x[i], component.resultAmp, component.resultCenter, component.resultFwhm);
                    }
                }
                modelPoint2DArray[i] = {x: x[i], y: yi + (this.resultSlope * x[i] + this.resultYIntercept)};
            }
            return modelPoint2DArray;
        }
        return [];
    }

    @computed get individualModelPoint2DArrays(): Array<Point2D[]> {
        if (this.components && this.hasResult) {
            const x = this.originData.x;
            const individualModelPoint2DArrays = new Array<Point2D[]>();
            for (const component of this.components) {
                const individualResultPoint2DArray: Point2D[] = [];
                for (let i = 0; i < x.length; i++) {
                    const yi =
                        this.function === FittingFunction.GAUSSIAN ? gaussian(x[i], component.resultAmp, component.resultCenter, component.resultFwhm) : lorentzian(x[i], component.resultAmp, component.resultCenter, component.resultFwhm);
                    individualResultPoint2DArray.push({x: x[i], y: yi + (this.resultSlope * x[i] + this.resultYIntercept)});
                }
                individualModelPoint2DArrays.push(individualResultPoint2DArray);
            }
            return individualModelPoint2DArrays;
        }
        return [];
    }

    @computed get residualPoint2DArray(): Point2D[] {
        if (this.components && this.hasResult) {
            const x = this.originData.x;
            const residualPoint2DArray = new Array<{x: number; y: number}>(x.length);
            for (let i = 0; i < x.length; i++) {
                residualPoint2DArray[i] = {x: x[i], y: this.resultResidual[i]};
            }
            return residualPoint2DArray;
        }
        return [];
    }

    autoDetect = (): void => {
        const x = this.fittingData?.x;
        if (!x) {
            return;
        }
        const y = Array.prototype.slice.call(this.fittingData?.y);
        const result = autoDetecting(x, y, this.isAutoDetectWithCont ? null : {order: this.continuum, yIntercept: this.yIntercept, slope: this.slope});
        if (result.components?.length > 0) {
            this.setComponents(result.components.length, true);
            for (let i = 0; i < result.components.length; i++) {
                this.components[i].setAmp(result.components[i].amp);
                this.components[i].setCenter(result.components[i].center);
                this.components[i].setFwhm(result.components[i].fwhm);
            }
            this.setContinuum(result.order);
            this.setYIntercept(result.yIntercept);
            this.setSlope(result.slope);
        }
        this.setDetectedComponentN(result.components ? result.components.length : 0);
    };

    fitData = (): void => {
        if (!this.widgetStore?.plotData?.fittingData || !this.widgetStore.effectiveFrame || !this.fittingData) {
            return;
        }
        const x = this.fittingData.x;
        const y = this.fittingData.y;
        this.setOriginData(x, y);
        let fittingResult: ReturnType<typeof fitProfileData>;
        try {
            fittingResult = fitProfileData(x, y, this);
        } catch (err) {
            this.setHasResult(false);
            AppToaster.show(ErrorToast(`The fit failed: ${err instanceof Error ? err.message : err}.`));
            return;
        }
        this.setResultYIntercept(fittingResult.yIntercept);
        this.setResultYInterceptError(fittingResult.yInterceptError);
        this.setResultSlope(fittingResult.slope);
        this.setResultSlopeError(fittingResult.slopeError);
        for (let i = 0; i < this.components.length; i++) {
            const component = this.components[i];
            component.setResultCenter(fittingResult.center[2 * i]);
            component.setResultCenterError(fittingResult.center[2 * i + 1]);
            component.setResultAmp(fittingResult.amp[2 * i]);
            component.setResultAmpError(fittingResult.amp[2 * i + 1]);
            component.setResultFwhm(fittingResult.fwhm[2 * i]);
            component.setResultFwhmError(fittingResult.fwhm[2 * i + 1]);
            component.setResultIntegral(fittingResult.integral[2 * i]);
            component.setResultIntegralError(fittingResult.integral[2 * i + 1]);
        }
        const xUnit = this.widgetStore.spectralUnitLabel;
        const yUnit = this.widgetStore.yUnitLabel;
        this.setResultLog(profileFittingLogOf(fittingResult.log, xUnit, yUnit));
        this.setResultResidual(fittingResult.residual);
        this.setHasResult(true);
    };

    constructor(widgetStore: SpectralProfileWidgetStore) {
        makeObservable(this);
        this.widgetStore = widgetStore;
    }

    @action reset = () => {
        this.setComponents(1, true);
        this.setHasResult(false);
        this.setContinuum(FittingContinuum.NONE);
        this.setYIntercept(0);
        this.setSlope(0);
        this.setResultYIntercept(0);
        this.setResultSlope(0);
        this.setIsCursorSelectingYIntercept(false);
        this.setIsCursorSelectingSlope(false);
        this.setIsCursorSelectingComponentOn(false);
        this.setHasAutoDetectResult(false);
        this.isWaitingForWorkspaceResult = false;
    };

    @action setFunction = (val: FittingFunction) => {
        this.function = val;
    };

    @action setContinuum = (val: FittingContinuum) => {
        this.continuum = val;
    };

    @action setYIntercept = (val: number) => {
        this.yIntercept = val;
    };

    @action setSlope = (val: number) => {
        this.slope = val;
    };

    @action setLockedYIntercept = (isLockedYIntercept: boolean) => {
        this.isLockedYIntercept = isLockedYIntercept;
    };

    @action setLockedSlope = (isLockedSlope: boolean) => {
        this.isLockedSlope = isLockedSlope;
    };

    @action setResultYIntercept = (val: number) => {
        this.resultYIntercept = val;
    };

    @action setResultSlope = (val: number) => {
        this.resultSlope = val;
    };

    @action setResultYInterceptError = (val: number) => {
        this.resultYInterceptError = val;
    };

    @action setResultSlopeError = (val: number) => {
        this.resultSlopeError = val;
    };

    @action setSelectedIndex = (val: number) => {
        this.selectedIndex = val;
    };

    @action setHasResult = (hasResult: boolean) => {
        this.hasResult = hasResult;
    };

    @action setResultLog = (val: string) => {
        this.resultLog = val;
    };

    @action setResultResidual = (val: Float32Array | Float64Array) => {
        this.resultResidual = val;
    };

    @action setIsCursorSelectingYIntercept = (isCursorSelectingYIntercept: boolean) => {
        this.isCursorSelectingYIntercept = isCursorSelectingYIntercept;
    };

    @action setIsCursorSelectingSlope = (isCursorSelectingSlope: boolean) => {
        this.isCursorSelectingSlope = isCursorSelectingSlope;
    };

    @action setIsCursorSelectingComponentOn = (isCursorSelectingComponent: boolean) => {
        this.isCursorSelectingComponent = isCursorSelectingComponent;
    };

    @action setIsAutoDetectWithCont = (isAutoDetectWithCont: boolean) => {
        this.isAutoDetectWithCont = isAutoDetectWithCont;
    };

    @action setIsAutoDetectWithFitting = (isAutoDetectWithFitting: boolean) => {
        this.isAutoDetectWithFitting = isAutoDetectWithFitting;
    };

    @action setHasAutoDetectResult = (hasAutoDetectResult: boolean) => {
        this.hasAutoDetectResult = hasAutoDetectResult;
    };

    @action setDetectedComponentN = (val: number) => {
        this.detectedComponentN = val;
    };

    @action setEnableResidual = (isResidualEnabled: boolean) => {
        this.isResidualEnabled = isResidualEnabled;
    };

    @action setOriginData = (x: number[], y: Float32Array | Float64Array) => {
        this.originData = {x, y};
        this.fittedInput = this.widgetStore.profileInputComments;
    };

    /** Returns whether saved fitting settings have an initial guess that is not 0. A guess of 0 is the default. */
    public static hasWorkspaceGuesses = (config: WorkspaceSpectralFitting): boolean => {
        const isGuess = (value: unknown): boolean => typeof value === "number" && isFinite(value) && value !== 0;
        const components = Array.isArray(config.components) ? config.components : [];
        return isGuess(config.yIntercept) || isGuess(config.slope) || components.some(component => isGuess(component?.center) || isGuess(component?.amp) || isGuess(component?.fwhm));
    };

    /**
     * Returns the fitting settings that a workspace saves. The fit results are left out.
     *
     * @param xUnit - the unit of the x axis that the guesses are in
     * @param yUnit - the unit of the y axis that the guesses are in
     */
    public toWorkspaceConfig = (xUnit: string, yUnit: string): WorkspaceSpectralFitting => {
        // JSON writes a value that is not finite as null. Save 0, the default, instead.
        const finite = (value: number): number => (isFinite(value) ? value : 0);
        return {
            function: this.function,
            continuum: this.continuum,
            yIntercept: finite(this.yIntercept),
            slope: finite(this.slope),
            yInterceptLocked: this.isLockedYIntercept,
            slopeLocked: this.isLockedSlope,
            components: this.components.map(component => ({
                center: finite(component.center),
                amp: finite(component.amp),
                fwhm: finite(component.fwhm),
                centerLocked: component.isLockedCenter,
                ampLocked: component.isLockedAmp,
                fwhmLocked: component.isLockedFwhm
            })),
            autoDetectWithContinuum: this.isAutoDetectWithCont,
            autoDetectWithFitting: this.isAutoDetectWithFitting,
            residualVisible: this.isResidualEnabled,
            ...(this.selectedIndex > 0 ? {selectedComponent: this.selectedIndex} : {}),
            ...(this.hasAutoDetectResult ? {autoDetectedComponents: this.detectedComponentN} : {}),
            xUnit,
            yUnit,
            ...(this.hasResult ? {result: this.toWorkspaceResult()} : {})
        };
    };

    /** Returns the fit result that a workspace saves. JSON cannot write a value that is not finite, so such a value is saved as null. */
    private toWorkspaceResult = (): WorkspaceSpectralFitResult => {
        const finiteOrNull = (value: number): number | null => (isFinite(value) ? value : null);
        return {
            yIntercept: finiteOrNull(this.resultYIntercept),
            yInterceptError: finiteOrNull(this.resultYInterceptError),
            slope: finiteOrNull(this.resultSlope),
            slopeError: finiteOrNull(this.resultSlopeError),
            components: this.components.map(component => ({
                center: finiteOrNull(component.resultCenter),
                centerError: finiteOrNull(component.resultCenterError),
                amp: finiteOrNull(component.resultAmp),
                ampError: finiteOrNull(component.resultAmpError),
                fwhm: finiteOrNull(component.resultFwhm),
                fwhmError: finiteOrNull(component.resultFwhmError),
                integral: finiteOrNull(component.resultIntegral),
                integralError: finiteOrNull(component.resultIntegralError)
            })),
            log: this.resultLog
        };
    };

    /**
     * Applies the fitting settings that a workspace saved. Starts from the defaults, so a value that
     * is missing or not valid keeps its default.
     *
     * @param shouldApplyGuesses - whether to apply the initial guesses and the fit result. The caller
     *                             passes false when the guesses do not fit the profile shown now,
     *                             such as when they are in other units. Then the guesses are 0, there
     *                             is no fit result, and the other settings are still applied.
     */
    @action applyWorkspaceConfig = (config: WorkspaceSpectralFitting, shouldApplyGuesses: boolean): void => {
        const numberOr = (value: unknown, fallback: number): number => (shouldApplyGuesses && typeof value === "number" && isFinite(value) ? value : fallback);
        const isTrue = (value: unknown): boolean => value === true;
        this.reset();
        // `Object.values` of a numeric enum also returns the names, such as "GAUSSIAN". Accept only the numbers.
        if (typeof config.function === "number" && Object.values(FittingFunction).includes(config.function)) {
            this.setFunction(config.function);
        } else {
            this.setFunction(FittingFunction.GAUSSIAN);
        }
        if (typeof config.continuum === "number" && Object.values(FittingContinuum).includes(config.continuum)) {
            this.setContinuum(config.continuum);
        }
        this.setYIntercept(numberOr(config.yIntercept, 0));
        this.setSlope(numberOr(config.slope, 0));
        this.setLockedYIntercept(isTrue(config.yInterceptLocked));
        this.setLockedSlope(isTrue(config.slopeLocked));
        // Read a limited number of components. Then a damaged workspace cannot create very many components.
        const components = Array.isArray(config.components) ? config.components.filter(component => component && typeof component === "object").slice(0, MAX_WORKSPACE_FITTING_COMPONENTS) : [];
        if (components.length) {
            this.setComponents(components.length, true);
            components.forEach((saved, index) => {
                const component = this.components[index];
                component.setCenter(numberOr(saved.center, 0));
                component.setAmp(numberOr(saved.amp, 0));
                component.setFwhm(numberOr(saved.fwhm, 0));
                component.setLockedCenter(isTrue(saved.centerLocked));
                component.setLockedAmp(isTrue(saved.ampLocked));
                component.setLockedFwhm(isTrue(saved.fwhmLocked));
            });
            this.setSelectedIndex(0);
        }
        this.setIsAutoDetectWithCont(isTrue(config.autoDetectWithContinuum));
        this.setIsAutoDetectWithFitting(isTrue(config.autoDetectWithFitting));
        this.setEnableResidual(config.residualVisible !== false);
        const selected = config.selectedComponent;
        if (typeof selected === "number" && Number.isInteger(selected) && selected >= 0 && selected < this.components.length) {
            this.setSelectedIndex(selected);
        }
        const detected = config.autoDetectedComponents;
        if (typeof detected === "number" && Number.isInteger(detected) && detected >= 0) {
            this.setDetectedComponentN(detected);
            this.setHasAutoDetectResult(true);
        }
        if (shouldApplyGuesses) {
            this.applyWorkspaceResult(config.result);
        }
    };

    /**
     * Applies a saved fit result. The result is shown when the whole profile has arrived. Then
     * {@link showWorkspaceResult} computes the residual. A result that does not have one entry for
     * each component is not applied.
     */
    @action private applyWorkspaceResult = (result: WorkspaceSpectralFitResult | undefined): void => {
        if (!result || typeof result !== "object" || !Array.isArray(result.components) || result.components.length !== this.components.length) {
            return;
        }
        const numberOrNaN = (value: unknown): number => (typeof value === "number" && isFinite(value) ? value : NaN);
        this.setResultYIntercept(numberOrNaN(result.yIntercept));
        this.setResultYInterceptError(numberOrNaN(result.yInterceptError));
        this.setResultSlope(numberOrNaN(result.slope));
        this.setResultSlopeError(numberOrNaN(result.slopeError));
        this.components.forEach((component, index) => {
            const saved = result.components[index] && typeof result.components[index] === "object" ? result.components[index] : ({} as Partial<WorkspaceSpectralFitResult["components"][number]>);
            component.setResultCenter(numberOrNaN(saved.center));
            component.setResultCenterError(numberOrNaN(saved.centerError));
            component.setResultAmp(numberOrNaN(saved.amp));
            component.setResultAmpError(numberOrNaN(saved.ampError));
            component.setResultFwhm(numberOrNaN(saved.fwhm));
            component.setResultFwhmError(numberOrNaN(saved.fwhmError));
            component.setResultIntegral(numberOrNaN(saved.integral));
            component.setResultIntegralError(numberOrNaN(saved.integralError));
        });
        this.setResultLog(typeof result.log === "string" ? result.log : "");
        this.isWaitingForWorkspaceResult = true;
    };

    /**
     * Shows a restored fit result on the profile that has arrived. Computes the residual as the
     * fitting does: the profile minus the model. Then the workspace does not need to save the
     * residual, which has one value for each channel.
     */
    @action showWorkspaceResult = (): void => {
        const data = this.fittingData;
        this.isWaitingForWorkspaceResult = false;
        if (!data) {
            return;
        }
        const model = (x: number): number => {
            let y = this.resultSlope * x + this.resultYIntercept;
            for (const component of this.components) {
                y += this.function === FittingFunction.LORENTZIAN ? lorentzian(x, component.resultAmp, component.resultCenter, component.resultFwhm) : gaussian(x, component.resultAmp, component.resultCenter, component.resultFwhm);
            }
            return y;
        };
        this.setOriginData(data.x, data.y);
        this.setResultResidual(Float64Array.from(data.x, (x, index) => data.y[index] - model(x)));
        this.setHasResult(true);
    };
}

export class ProfileFittingIndividualStore {
    @observable center: number = 0;
    @observable amp: number = 0;
    @observable fwhm: number = 0;
    @observable isLockedCenter: boolean = false;
    @observable isLockedAmp: boolean = false;
    @observable isLockedFwhm: boolean = false;
    @observable resultCenter: number;
    @observable resultAmp: number;
    @observable resultFwhm: number;
    @observable resultCenterError: number;
    @observable resultAmpError: number;
    @observable resultFwhmError: number;
    @observable resultIntegral: number;
    @observable resultIntegralError: number;

    @computed get isReadyToFit(): boolean {
        return isFinite(this.center) && isFinite(this.amp) && isFinite(this.fwhm) && this.amp !== 0 && this.fwhm !== 0;
    }

    constructor() {
        makeObservable(this);
    }

    @action setCenter = (val: number) => {
        this.center = val;
    };

    @action setAmp = (val: number) => {
        this.amp = val;
    };

    @action setFwhm = (val: number) => {
        this.fwhm = val;
    };

    @action setLockedCenter = (isLockedCenter: boolean) => {
        this.isLockedCenter = isLockedCenter;
    };

    @action setLockedAmp = (isLockedAmp: boolean) => {
        this.isLockedAmp = isLockedAmp;
    };

    @action setLockedFwhm = (isLockedFwhm: boolean) => {
        this.isLockedFwhm = isLockedFwhm;
    };

    @action setResultCenter = (val: number) => {
        this.resultCenter = val;
    };

    @action setResultAmp = (val: number) => {
        this.resultAmp = val;
    };

    @action setResultFwhm = (val: number) => {
        this.resultFwhm = val;
    };

    @action setResultCenterError = (val: number) => {
        this.resultCenterError = val;
    };

    @action setResultAmpError = (val: number) => {
        this.resultAmpError = val;
    };

    @action setResultFwhmError = (val: number) => {
        this.resultFwhmError = val;
    };

    @action setResultIntegral = (val: number) => {
        this.resultIntegral = val;
    };

    @action setResultIntegralError = (val: number) => {
        this.resultIntegralError = val;
    };
}
