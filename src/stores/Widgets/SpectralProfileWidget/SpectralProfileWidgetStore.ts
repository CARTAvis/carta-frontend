import type {NumberRange, OptionProps} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, autorun, comparer, computed, type IReactionDisposer, makeObservable, observable, override, reaction} from "mobx";
import tinycolor from "tinycolor2";

import {VERTICAL_RANGE_PADDING} from "components/Shared";
import {
    LineSettings,
    MomentSelectingMode,
    MultiProfileCategory,
    PlotType,
    Polarizations,
    RegionId,
    RegionsType,
    RestFrameShiftMode,
    SmoothingType,
    SpectralProfilerSettingsTabs,
    type SpectralSystem,
    SpectralType,
    type SpectralUnit,
    TelemetryAction,
    VelocityConvention
} from "enums";
import {
    type ConfigurableStore,
    FindMatchingIntensityOption,
    GetCommonIntensityOptions,
    GetIntensityConversion,
    GetIntensityOptions,
    type IntensityConfig,
    IsFrequencyDensityUnit,
    IsIntensitySupported,
    type LineKey,
    NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS,
    type Persisted,
    type Point2D,
    SOME_IMAGES_NOT_RESTORED,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceLayoutConfigurable,
    type WorkspaceSpectralMoments,
    type WorkspaceSpectralProfileWidgetConfig
} from "models";
import {TelemetryService} from "services";
import {AppStore, PreferenceStore, ProfileFittingStore, type ProfileSmoothingConfig, ProfileSmoothingStore} from "stores";
import type {FrameStore, RegionStore} from "stores/Frame";
import {RegionWidgetStore, type SpectralLine, SpectralProfileSelectionStore} from "stores/Widgets";
import {applyLinePlotDataRange, type LinePlotDataRangeField} from "stores/Widgets/LinePlotDataRange";
import {
    clamp,
    convertRestFrameSpectralValue,
    displayVelocityFromRedshift,
    getColorForTheme,
    isAutoColor,
    isRestFrameSpectralType,
    isValidRedshift,
    pixelToFluxDensityUnit,
    redshiftFromRestFrameShift,
    restFrequencyFactorFromRedshift
} from "utilities";

import {applyWorkspacePlotRange, toWorkspacePlotRange} from "../WorkspacePlotRange";

type XBound = {xMin: number | undefined; xMax: number | undefined};

/** Returns the name of a unit for a sentence, such as "Jy/beam" in quotes. An empty unit, as for a profile without an intensity unit, is "no unit". */
function describeUnit(unit: unknown): string {
    return typeof unit === "string" && unit ? `"${unit}"` : "no unit";
}

function describeUnits(xUnit: unknown, yUnit: unknown): string {
    return `${describeUnit(xUnit)} on the x axis and ${describeUnit(yUnit)} on the y axis`;
}

function isRange(range: unknown): range is [number, number] {
    return Array.isArray(range) && range.length === 2 && range.every(value => typeof value === "number" && isFinite(value));
}
type YBound = {yMin: number; yMax: number};
type DataPoints = Point2D[];
type XTransformTarget = "display" | "observed";
export type MultiPlotData = {
    numProfiles: number;
    data: DataPoints[];
    secondaryXData: number[][];
    smoothedData: DataPoints[];
    fittingData: {x: number[]; y: Float32Array | Float64Array | undefined} | undefined;
    colors: (string | undefined)[];
    labels: {image: string | undefined; plot: string}[];
    exportNames: string[];
    plotName: {image: string; plot: string};
    xMin: number | undefined;
    xMax: number | undefined;
    yMin: number | undefined;
    yMax: number | undefined;
    yMean: number | undefined;
    yRms: number | undefined;
    progress: number;
};

/** What a spectral profiler widget saves of its plot and rest frame in a regular layout. */
export interface SpectralProfileWidgetConfig {
    primaryLineColor: string;
    lineWidth: number;
    linePlotPointSize: number;
    meanRmsVisible: boolean;
    plotType: PlotType;
    /** The range of the data that the widget last plotted. The settings panel shows it in its range inputs before the widget plots data. */
    minXVal: number | undefined;
    maxXVal: number | undefined;
    minYVal: number | undefined;
    maxYVal: number | undefined;
    xAxisRestFrameEnabled: boolean;
    restFrameRedshift: number;
    restFrameShiftMode: RestFrameShiftMode;
    restFrameVelocityConvention: VelocityConvention;
    yAxisRestFrameEnabled: boolean;
}

/** What a spectral profiler widget saves in the layout copy of a workspace. */
export interface SpectralProfileWorkspaceLayoutConfig extends Omit<SpectralProfileWidgetConfig, LinePlotDataRangeField | "xAxisRestFrameEnabled" | "restFrameRedshift" | "yAxisRestFrameEnabled"> {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
    markerTextVisible: boolean;
    secondaryAxisCursorInfoVisible: boolean;
    settingsTabId: SpectralProfilerSettingsTabs;
    smoothing: ProfileSmoothingConfig;
}

/** How far the ratio of an applied mask limit to the given limit may be from 1 before the moment generator warns. */
const MASK_RATIO_TOLERANCE = 0.05;

export class SpectralProfileWidgetStore
    extends RegionWidgetStore
    implements ConfigurableStore<SpectralProfileWidgetConfig, Persisted<SpectralProfileWidgetConfig>>, WorkspaceLayoutConfigurable<SpectralProfileWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceSpectralProfileWidgetConfig>
{
    widgetId: string = "";
    @observable minX: number | undefined = undefined;
    @observable maxX: number | undefined = undefined;
    @observable minY: number | undefined = undefined;
    @observable maxY: number | undefined = undefined;
    @observable cursorX: number = 0;
    @observable channel: number = 0;
    @observable isMarkerTextVisible: boolean = false;
    @observable isMouseMoveIntoLinePlots: boolean = false;
    @observable isStreamingData: boolean = false;
    @observable isHighlighted: boolean = false;
    @observable private spectralLinesMHz: SpectralLine[] = [];
    @observable intensityUnit: string | undefined = undefined;
    @observable isXAxisRestFrameEnabled: boolean = false;
    @observable restFrameRedshift: number = 0;
    @observable restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.spectralProfilerRestFrameShiftMode;
    @observable restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.spectralProfilerRestFrameVelocityConvention;
    @observable isRestFrameShiftInputValid: boolean = true;
    @observable isYAxisRestFrameEnabled: boolean = false;

    // style settings
    @observable plotType: PlotType = PlotType.STEPS;
    @observable isMeanRmsVisible: boolean = false;
    @observable primaryLineColor: string = "auto-blue";
    @observable lineColorMap: Map<LineKey, string> = new Map<LineKey, string>([[SpectralProfileWidgetStore.PRIMARY_LINE_KEY, "auto-blue"]]);
    @observable lineWidth: number = 1;
    @observable linePlotPointSize: number = 1.5;
    @observable linePlotInitXYBoundaries: {minXVal: number | undefined; maxXVal: number | undefined; minYVal: number | undefined; maxYVal: number | undefined} = {minXVal: 0, maxXVal: 0, minYVal: 0, maxYVal: 0};
    @observable settingsTabId: SpectralProfilerSettingsTabs = SpectralProfilerSettingsTabs.CONVERSION;

    @observable isSecondaryAxisCursorInfoVisible: boolean = false;

    /** The height of the area below the plot that shows the values at the cursor, in pixels. The widget records it when the area is shown or resized. */
    infoHeight: number | undefined = undefined;
    /** The height that a workspace restore gives the area below the plot. The widget shows the area at this height. */
    @observable restoredInfoHeight: number | undefined = undefined;

    @observable shouldKeep: boolean = false;

    /** The smallest height of the area below the plot, in pixels. */
    public static readonly INFO_HEIGHT_MIN = 28;

    // line key will be "Primary" in single line mode
    public static readonly PRIMARY_LINE_KEY = "Primary";

    // moment settings
    @observable momentRegionId: number = RegionId.ACTIVE;
    @observable selectingMode: MomentSelectingMode = MomentSelectingMode.NONE;
    @observable channelValueRange: NumberRange = [0, 0];
    @observable momentMask: CARTA.MomentMask = CARTA.MomentMask.None;
    @observable maskRange: NumberRange = [0, 1];
    @observable selectedMoments: CARTA.Moment[] = [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM];

    readonly smoothingStore: ProfileSmoothingStore;
    readonly profileSelectionStore: SpectralProfileSelectionStore;
    readonly fittingStore: ProfileFittingStore;

    private chosenMomentRegion: {regionId: number; region: RegionStore; regionSet: FrameStore["regionSet"] | undefined} | undefined;
    private readonly disposers: IReactionDisposer[] = [];

    /**
     * Set region for the spectral profiler.
     *
     * @param fileId - File ID number.
     * @param regionId - Region ID number.
     */
    @override setRegionId = (fileId: number, regionId: number) => {
        this.regionIdMap.set(fileId, regionId);
        this.clearXYBounds();
    };

    /**
     * Set spectral coordinates.
     *
     * @param coordStr - A string of <i>Spectral type (unit)</i> like Frequency (GHz).
     */
    @action setSpectralCoordinate = (coordStr: string) => {
        this.effectiveFrame?.setSpectralCoordinate(coordStr);
    };

    @action setSpectralCoordinateSecondary = (coordStr: string) => {
        if (this.effectiveFrame?.setSpectralCoordinateSecondary(coordStr)) {
            this.resetSpectralDisplayState();
        }
    };

    /**
     * Set the spectral system.
     *
     * @param specsys - Spectral system {@link SpectralSystem}.
     */
    @action setSpectralSystem = (specsys: SpectralSystem) => {
        if (this.effectiveFrame?.setSpectralSystem(specsys)) {
            this.resetSpectralDisplayState();
        }
    };

    @action setXAxisRestFrameEnabled = (isEnabled: boolean) => {
        const observedCursorX = this.getObservedCursorX();
        const isNextEnabled = isEnabled && this.isXAxisRestFrameSupported;
        if (isNextEnabled !== this.isXAxisRestFrameEnabled) {
            this.isXAxisRestFrameEnabled = isNextEnabled;
            this.clearSpectralLines();
            this.setCursorFromObservedX(observedCursorX);
            this.resetSpectralDisplayState();
        }
    };

    @action setRestFrameRedshift = (redshift: number) => {
        if (isValidRedshift(redshift) && redshift !== this.restFrameRedshift) {
            const observedCursorX = this.getObservedCursorX();
            this.restFrameRedshift = redshift;
            this.setCursorFromObservedX(observedCursorX);
            if (this.isRestFrameCorrectionActive) {
                this.resetSpectralDisplayState();
            }
        }
    };

    @action setRestFrameShiftMode = (mode: RestFrameShiftMode) => {
        if (Object.values(RestFrameShiftMode).includes(mode)) {
            this.restFrameShiftMode = mode;
            this.setRestFrameShiftInputValid(true);
        }
    };

    @action setRestFrameVelocityConvention = (convention: VelocityConvention) => {
        if (Object.values(VelocityConvention).includes(convention) && convention !== this.restFrameVelocityConvention) {
            this.restFrameVelocityConvention = convention;
            this.setRestFrameShiftInputValid(true);
        }
    };

    @action setRestFrameShiftInputValid = (isValid: boolean) => {
        if (isValid !== this.isRestFrameShiftInputValid) {
            const observedCursorX = this.getObservedCursorX();
            this.isRestFrameShiftInputValid = isValid;
            this.setCursorFromObservedX(observedCursorX);
            this.resetSpectralDisplayState();
        }
    };

    @action setRestFrameRadialVelocity = (velocityKms: number) => {
        const redshift = redshiftFromRestFrameShift(velocityKms, RestFrameShiftMode.RADIAL_VELOCITY, this.restFrameVelocityConvention);
        if (isFinite(redshift)) {
            this.setRestFrameRedshift(redshift);
        }
    };

    @action setRestFrameShift = (value: number): boolean => {
        const redshift = redshiftFromRestFrameShift(value, this.restFrameShiftMode, this.restFrameVelocityConvention);
        const isValid = isFinite(redshift);
        this.setRestFrameShiftInputValid(isValid);
        if (isValid) {
            this.setRestFrameRedshift(redshift);
        }
        return isValid;
    };

    @action setYAxisRestFrameEnabled = (isEnabled: boolean) => {
        const isNextEnabled = isEnabled && this.isYAxisRestFrameSupported;
        if (isNextEnabled !== this.isYAxisRestFrameEnabled) {
            this.isYAxisRestFrameEnabled = isNextEnabled;
        }
    };

    @action setMultiProfileIntensityUnit = (intensityUnitStr: string | undefined) => {
        this.intensityUnit = intensityUnitStr;
    };

    /**
     * Select region for generating moment maps.
     *
     * @param regionId -  Region ID number.
     */
    @action selectMomentRegion = (regionId: number) => {
        this.momentRegionId = regionId;
    };

    @action setMomentRangeSelectingMode = (mode: MomentSelectingMode) => {
        if (mode) {
            this.selectingMode = mode;
        }
    };

    @action clearMomentRangeSelectingMode = () => {
        this.selectingMode = MomentSelectingMode.NONE;
    };

    /**
     * Set the channel range for generating moment maps.
     *
     * @param min - Number of first channel.
     * @param max - Number of last channel.
     */
    @action setSelectedChannelRange = (min: number, max: number) => {
        if (isFinite(min) && isFinite(max)) {
            this.channelValueRange[0] = min;
            this.channelValueRange[1] = max;
        }
        this.selectingMode = MomentSelectingMode.NONE;
    };

    @action setSelectedDisplayChannelRange = (min: number, max: number) => {
        if (isFinite(min) && isFinite(max)) {
            this.setSelectedChannelRange(this.convertDisplayXToObserved(min), this.convertDisplayXToObserved(max));
        }
    };

    @action setSelectedMaskRange = (min: number, max: number) => {
        if (isFinite(min) && isFinite(max)) {
            this.maskRange[0] = min;
            this.maskRange[1] = max;
        }
        this.selectingMode = MomentSelectingMode.NONE;
    };

    @action setSelectedDisplayMaskRange = (min: number, max: number) => {
        if (isFinite(min) && isFinite(max)) {
            this.setSelectedMaskRange(this.convertDisplayYToObserved(min), this.convertDisplayYToObserved(max));
        }
    };

    @action private updateRanges = () => {
        const frame = this.effectiveFrame;
        if (frame && frame.channelValueBounds) {
            this.channelValueRange[0] = frame.channelValueBounds.min;
            this.channelValueRange[1] = frame.channelValueBounds.max;
            this.maskRange[0] = 0;
            this.maskRange[1] = 1;
        }
    };

    /**
     * Mask for generating moment maps.
     *
     * @param momentMask - enum {@link CARTA.MomentMask}.
     */
    @action setMomentMask = (momentMask: CARTA.MomentMask) => {
        this.momentMask = momentMask;
    };

    /**
     * Add moments to generate maps.
     *
     * @param selected - Moment in {@link CARTA.Moment}.
     */
    @action selectMoment = (selected: CARTA.Moment) => {
        if (this.isMomentSupported(selected) && !this.selectedMoments.includes(selected)) {
            this.selectedMoments.push(selected);
        }
    };

    /**
     * Delete moments to generate maps.
     *
     * @param deselected - Moment in {@link CARTA.Moment}.
     */
    @action deselectMoment = (deselected: CARTA.Moment) => {
        if (this.selectedMoments.includes(deselected)) {
            this.selectedMoments = this.selectedMoments.filter(momentType => momentType !== deselected);
        }
    };

    @action removeMomentByIndex = (removeIndex: number) => {
        if (removeIndex >= 0 && removeIndex < this.selectedMoments.length) {
            this.selectedMoments = this.selectedMoments.filter((momentType, index) => index !== removeIndex);
        }
    };

    @action clearSelectedMoments = () => {
        this.selectedMoments = [];
    };

    @action isMomentSelected = (momentType: CARTA.Moment): boolean => {
        return this.selectedMoments.includes(momentType);
    };

    @computed get unsupportedMoments(): CARTA.Moment[] {
        return this.effectiveFrame?.isSpectralAxisNonlinear ? NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS : [];
    }

    isMomentSupported = (momentType: CARTA.Moment): boolean => {
        return !this.unsupportedMoments.includes(momentType);
    };

    @computed get supportedSelectedMoments(): CARTA.Moment[] {
        return this.selectedMoments.filter(momentType => this.isMomentSupported(momentType));
    }

    @action removeUnsupportedMoments = () => {
        if (this.selectedMoments.some(momentType => !this.isMomentSupported(momentType))) {
            this.selectedMoments = this.selectedMoments.filter(momentType => this.isMomentSupported(momentType));
        }
    };

    /** Returns the channels that the moment maps are made from, or nothing when a limit of the range has no channel. */
    private getMomentChannelIndexRange = (): {min: number; max: number} | undefined => {
        const index1 = this.effectiveFrame?.findChannelIndexByValue(this.channelValueRange[0]);
        const index2 = this.effectiveFrame?.findChannelIndexByValue(this.channelValueRange[1]);
        if (index1 === undefined || index2 === undefined || !isFinite(index1) || !isFinite(index2)) {
            return undefined;
        }
        return {min: Math.min(index1, index2), max: Math.max(index1, index2)};
    };

    /**
     * Returns the factors from the unit of the image to the unit that the profile shows, of the channel
     * in the middle of the range and of each channel of the range. Returns nothing when the units are
     * the same. An invalid middle factor means the request uses the limits without conversion.
     */
    private getMaskFactors = (channelRange: {min: number; max: number}): {middle: number | undefined; channels: Float32Array | Float64Array} | undefined => {
        const conversion = this.isIntensityConvertible ? GetIntensityConversion(this.intensityConfig, this.displayIntensityUnit) : undefined;
        if (!conversion) {
            return undefined;
        }
        const first = Math.max(channelRange.min, 0);
        const last = Math.max(channelRange.max, 0);
        const factors = conversion(new Float64Array(last + 1).fill(1));
        const middle = factors[Math.round((first + last) / 2)];
        return {middle: middle > 0 && isFinite(middle) ? middle : undefined, channels: factors.subarray(first, last + 1)};
    };

    /**
     * Returns the mask range in the unit of the image, which the backend compares the pixels with.
     * The range is kept in the unit that the profile shows. A factor that depends on the beam or on
     * the frequency differs between channels, but the request holds one range for all channels, so
     * use the channel in the middle of the range.
     */
    private getImageMaskRange = (channelRange: {min: number; max: number}): NumberRange => {
        const [min, max] = this.maskRange;
        const factor = this.getMaskFactors(channelRange)?.middle ?? 1;
        return [min / factor, max / factor];
    };

    /**
     * The smallest and the largest ratio, over the selected channels, of the mask limits that the
     * backend applies to the limits that the user gave. See {@link getImageMaskRange}.
     * Returns "unavailable" when the middle factor is invalid, and undefined when no mask is used
     * or the ratios stay within {@link MASK_RATIO_TOLERANCE} of 1.
     */
    @computed get maskConversionWarning(): NumberRange | "unavailable" | undefined {
        if (this.momentMask === CARTA.MomentMask.None || this.maskRange.every(limit => limit === 0)) {
            return undefined;
        }
        const channelRange = this.getMomentChannelIndexRange();
        const factors = channelRange && this.getMaskFactors(channelRange);
        if (!factors) {
            return undefined;
        }
        if (factors.middle === undefined) {
            return "unavailable";
        }
        let min = 1;
        let max = 1;
        for (const factor of factors.channels) {
            // A channel without a beam has no factor
            if (factor > 0 && isFinite(factor)) {
                min = Math.min(min, factor / factors.middle);
                max = Math.max(max, factor / factors.middle);
            }
        }
        return min < 1 - MASK_RATIO_TOLERANCE || max > 1 + MASK_RATIO_TOLERANCE ? [min, max] : undefined;
    }

    /**
     * Keeps the choice of the region for moments valid. Matching or unmatching the image replaces its regions with copies,
     * which have new IDs. Until the backend replies with the new ID, the old ID stays, which is not a valid region.
     */
    private updateMomentRegion = () => {
        const regionId = this.momentRegionId;
        const regionSet = this.effectiveFrame?.regionSet;
        // Only positive IDs are regions to choose: a new region has a negative ID until the backend replies, which can equal RegionId.IMAGE.
        const region = regionId > RegionId.CURSOR ? this.effectiveFrame?.getRegion(regionId) : undefined;
        if (region) {
            this.chosenMomentRegion = {regionId, region, regionSet};
            return;
        }

        const chosen = this.chosenMomentRegion;
        if (chosen?.regionId !== regionId) {
            this.chosenMomentRegion = undefined;
            return;
        }

        // A copy has the same timestamp as its source
        const copy = regionSet !== chosen.regionSet ? regionSet?.regions.find(r => r.regionId !== RegionId.CURSOR && r.modifiedTimestamp === chosen.region.modifiedTimestamp) : undefined;
        if (!copy) {
            this.selectMomentRegion(RegionId.ACTIVE);
        } else if (copy.regionId > RegionId.CURSOR) {
            this.selectMomentRegion(copy.regionId);
        }
    };

    /**
     * Request the moment maps.
     */
    @action requestMoment = () => {
        const frame = this.effectiveFrame;
        const moments = this.supportedSelectedMoments;
        if (frame && this.isMomentRegionValid && moments.length) {
            const channelIndexRange = this.getMomentChannelIndexRange();
            if (channelIndexRange) {
                const [maskMin, maskMax] = this.getImageMaskRange(channelIndexRange);
                const regionId = this.momentRegionId === RegionId.ACTIVE ? (this.effectiveFrame?.regionSet?.focusedRegion?.regionId ?? RegionId.CURSOR) : this.momentRegionId;
                const requestMessage: CARTA.MomentRequest.$Properties = {
                    fileId: frame.frameInfo.fileId,
                    moments,
                    axis: CARTA.MomentAxis.SPECTRAL,
                    regionId: regionId,
                    spectralRange: channelIndexRange,
                    mask: this.momentMask,
                    pixelRange: new CARTA.FloatBounds({min: maskMin, max: maskMax}),
                    keep: this.shouldKeep,
                    restFreq: frame.restFreqStore?.restFreqInHz
                };
                frame.resetMomentRequestState();
                frame.setIsRequestingMoments(true);
                AppStore.Instance.requestMoment(requestMessage, frame);

                const region = frame.regionSet.regionMap.get(regionId);
                const width = region?.size.x;
                const height = region?.size.y;
                const depth = channelIndexRange.max - channelIndexRange.min + 1;
                TelemetryService.Instance.addTelemetryEntry(TelemetryAction.MomentGeneration, {regionId: regionId, regionType: region?.regionType, width, height, depth});
            }
        }
    };

    /**
     * Cancel the moment maps request.
     */
    @action requestingMomentCancelled = () => {
        const frame = this.effectiveFrame;
        if (frame) {
            AppStore.Instance.cancelRequestingMoment(frame.frameInfo.fileId);
        }
    };

    @action setHighlighted = (isHighlighted: boolean) => {
        this.isHighlighted = isHighlighted;
    };

    @action addSpectralLines = (spectralLines: SpectralLine[]) => {
        if (spectralLines) {
            this.spectralLinesMHz = spectralLines;
        }
    };

    @action clearSpectralLines = () => {
        this.spectralLinesMHz = [];
    };

    @action setXBounds = (minVal: number, maxVal: number) => {
        this.minX = minVal;
        this.maxX = maxVal;
    };

    @action clearXBounds = () => {
        this.minX = undefined;
        this.maxX = undefined;
    };

    private resetSpectralDisplayState = () => {
        this.clearXBounds();
        this.fittingStore.reset();
    };

    @action setYBounds = (minVal: number, maxVal: number) => {
        this.minY = minVal;
        this.maxY = maxVal;
    };

    @action clearYBounds = () => {
        this.minY = undefined;
        this.maxY = undefined;
    };

    @action setXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.minX = minX;
        this.maxX = maxX;
        this.minY = minY;
        this.maxY = maxY;
    };

    @action clearXYBounds = () => {
        this.minX = undefined;
        this.maxX = undefined;
        this.minY = undefined;
        this.maxY = undefined;
    };

    @action setMarkerTextVisible = (isMarkerTextVisible: boolean) => {
        this.isMarkerTextVisible = isMarkerTextVisible;
    };

    @action setMeanRmsVisible = (isMeanRmsVisible: boolean) => {
        this.isMeanRmsVisible = isMeanRmsVisible;
    };

    @action setPlotType = (val: PlotType) => {
        this.plotType = val;
    };

    @action setChannel = (channel: number) => {
        this.channel = channel;
    };

    @action setCursor = (cursorVal: number) => {
        this.cursorX = cursorVal;
    };

    @action setMouseMoveIntoLinePlots = (isMouseMoveIntoLinePlots: boolean) => {
        this.isMouseMoveIntoLinePlots = isMouseMoveIntoLinePlots;
    };

    @action updateStreamingDataStatus = (isStreamingData: boolean) => {
        this.isStreamingData = isStreamingData;
    };

    @action setSettingsTabId = (tabId: SpectralProfilerSettingsTabs) => {
        this.settingsTabId = tabId;
    };

    @action setSecondaryAxisCursorInfoVisible = (isSecondaryAxisCursorInfoVisible: boolean) => {
        this.isSecondaryAxisCursorInfoVisible = isSecondaryAxisCursorInfoVisible;
    };

    /**
     * Keep previous moment maps.
     *
     * @param shouldKeep - A boolean. Set true to keep previous moment maps.
     */
    @action setKeep = (shouldKeep: boolean) => {
        this.shouldKeep = shouldKeep;
    };

    constructor(coordinate: string = "z") {
        super(RegionsType.CLOSED_AND_POINT);
        makeObservable<SpectralProfileWidgetStore, "spectralLinesMHz" | "updateRanges">(this);

        this.smoothingStore = new ProfileSmoothingStore();
        this.fittingStore = new ProfileFittingStore(this);
        this.profileSelectionStore = new SpectralProfileSelectionStore(this, coordinate);
        this.setMultiProfileIntensityUnit(this.effectiveFrame?.headerUnit);

        this.disposers.push(
            reaction(
                () => this.unsupportedMoments,
                () => this.removeUnsupportedMoments(),
                {fireImmediately: true}
            )
        );

        // Clear the fitting when the widget shows another profile. Do not clear it when more data of
        // the same profile arrives. Then the guesses that the user typed or that a workspace
        // restored stay while a large cube streams its profile.
        this.disposers.push(
            reaction(
                () => this.fittedProfileKey,
                () => this.fittingStore.reset()
            )
        );

        // Show a restored fit result when the whole profile has arrived. The residual is computed
        // from the profile, so a part of the profile is not enough.
        this.disposers.push(
            reaction(
                () => this.fittingStore.isWaitingForWorkspaceResult && this.isFittingProfileComplete,
                isReady => {
                    if (isReady) {
                        this.fittingStore.showWorkspaceResult();
                    }
                }
            )
        );

        this.disposers.push(
            reaction(
                () => this.yAxisRestFrameScale,
                () => {
                    this.clearYBounds();
                    this.fittingStore.reset();
                }
            )
        );

        // The coordinate also changes outside this widget, such as when the rest frequency is removed
        this.disposers.push(
            reaction(
                () => ({frame: this.effectiveFrame, coordinate: this.effectiveFrame?.spectralCoordinate}),
                (current, previous) => {
                    if (current.frame === previous.frame) {
                        if (!this.isXAxisRestFrameSupported) {
                            this.isXAxisRestFrameEnabled = false;
                        }
                        this.resetSpectralDisplayState();
                    }
                },
                {equals: comparer.shallow}
            )
        );

        this.disposers.push(
            reaction(
                () => this.effectiveFrame,
                frame => {
                    if (frame) {
                        const isMultiProfileActive = this.profileSelectionStore.activeProfileCategory === MultiProfileCategory.IMAGE;
                        if (isMultiProfileActive) {
                            const matchingOption = this.intensityUnit ? FindMatchingIntensityOption(this.intensityOptions, this.intensityUnit) : undefined;
                            this.setMultiProfileIntensityUnit(matchingOption ?? this.intensityOptions[0] ?? frame.headerUnit);
                        }
                    }
                }
            )
        );

        this.disposers.push(
            reaction(
                () => this.profileSelectionStore.activeProfileCategory,
                () => {
                    this.setMultiProfileIntensityUnit(this.intensityOptions[0]);
                }
            )
        );

        this.disposers.push(
            reaction(
                () => this.effectiveFrame?.requiredPolarization,
                polarization => {
                    if (this.effectiveFrame && polarization !== undefined && [Polarizations.PFtotal, Polarizations.PFlinear, Polarizations.Pangle].includes(polarization)) {
                        this.setMultiProfileIntensityUnit(this.effectiveFrame.headerUnit);
                    }
                }
            )
        );

        this.disposers.push(
            reaction(
                () => this.effectiveFrame?.channelValueBounds,
                channelValueBounds => {
                    if (channelValueBounds) {
                        this.updateRanges();
                    }
                }
            )
        );

        this.disposers.push(
            autorun(() => {
                if (this.effectiveFrame) {
                    this.updateRanges();
                    this.selectMomentRegion(RegionId.IMAGE);
                }
            })
        );

        // Follow the chosen region when matching or unmatching the image copies it, and make moments from the active region if it is deleted.
        this.disposers.push(autorun(() => this.updateMomentRegion()));

        // Update boundaries
        this.disposers.push(
            autorun(() => {
                const currentData = this.plotData;
                if (currentData) {
                    this.initXYBoundaries(currentData.xMin, currentData.xMax, currentData.yMin, currentData.yMax);
                }
            })
        );
    }

    public dispose = () => {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
        this.profileSelectionStore.dispose();
    };

    @computed private get intensityConfig(): IntensityConfig | undefined {
        const frame = this.effectiveFrame;
        if (frame) {
            return frame.intensityConfig;
        }
        return undefined;
    }

    @computed get isIntensityConvertible(): boolean {
        return this.intensityConfig?.nativeIntensityUnit !== undefined && IsIntensitySupported(this.intensityConfig?.nativeIntensityUnit) && !this.profileSelectionStore.isCoordinatesIncludingNonIntensityUnit;
    }

    @computed get intensityOptions(): string[] {
        const frame = this.effectiveFrame;
        const isMultiProfileActive = this.profileSelectionStore.activeProfileCategory === MultiProfileCategory.IMAGE;

        const profiles = this.profileSelectionStore.profiles;
        const displayedFramesIntensityConfig = profiles.map(profile => profile.intensityConfig);

        if (frame?.spectralReference && isMultiProfileActive && profiles.length) {
            const intensityConfigArray = [frame?.intensityConfig, ...displayedFramesIntensityConfig];
            return GetCommonIntensityOptions(intensityConfigArray);
        } else {
            return this.intensityConfig ? GetIntensityOptions(this.intensityConfig) : [];
        }
    }

    @computed get profileNum(): number {
        return this.profileSelectionStore.profiles?.length;
    }

    @computed get displayIntensityUnit(): string | undefined {
        const isMultiProfileActive = this.profileSelectionStore.activeProfileCategory === MultiProfileCategory.IMAGE;
        if (isMultiProfileActive) {
            const frame = this.effectiveFrame;
            const matchingOption = this.intensityUnit ? FindMatchingIntensityOption(this.intensityOptions, this.intensityUnit) : undefined;
            return matchingOption ?? (frame?.headerUnit && this.intensityOptions.includes(frame.headerUnit) ? frame.headerUnit : (this.intensityOptions[0] ?? frame?.headerUnit));
        }
        return this.effectiveFrame?.intensityUnit;
    }

    @computed get isXAxisRestFrameSupported(): boolean {
        const frame = this.effectiveFrame;
        return isRestFrameSpectralType(frame?.spectralType ?? frame?.spectralAxis?.type?.code);
    }

    private get isRestFrameShiftValid(): boolean {
        return this.isRestFrameShiftInputValid && isValidRedshift(this.restFrameRedshift);
    }

    @computed get isXAxisRestFrameActive(): boolean {
        return this.isRestFrameShiftValid && this.isXAxisRestFrameEnabled && this.isXAxisRestFrameSupported;
    }

    @computed get isYAxisRestFrameActive(): boolean {
        return this.isRestFrameShiftValid && this.isYAxisRestFrameEnabled && this.isYAxisRestFrameSupported;
    }

    @computed get isRestFrameCorrectionRequested(): boolean {
        return (this.isXAxisRestFrameEnabled && this.isXAxisRestFrameSupported) || (this.isYAxisRestFrameEnabled && this.isYAxisRestFrameSupported);
    }

    @computed get isRestFrameCorrectionActive(): boolean {
        return this.isXAxisRestFrameActive || this.isYAxisRestFrameActive;
    }

    @computed get effectiveRestFrameRedshift(): number {
        return this.isRestFrameShiftInputValid ? this.restFrameRedshift : 0;
    }

    @computed get redshiftFactor(): number {
        return this.isRestFrameCorrectionRequested ? restFrequencyFactorFromRedshift(this.effectiveRestFrameRedshift) : 1;
    }

    @computed get restFrameRadialVelocity(): number {
        return displayVelocityFromRedshift(this.restFrameRedshift, this.restFrameVelocityConvention);
    }

    @computed get isYAxisRestFrameSupported(): boolean {
        return (
            this.profileSelectionStore.isSameStatsTypeUnit &&
            !this.profileSelectionStore.isStatsTypeSumSqOnly &&
            this.profileSelectionStore.isSameCoordinatesUnit &&
            !this.profileSelectionStore.isCoordinatesIncludingNonIntensityUnit &&
            IsFrequencyDensityUnit(this.displayIntensityUnit ?? "")
        );
    }

    @computed get yAxisRestFrameScale(): number {
        return this.isYAxisRestFrameActive ? 1 / this.redshiftFactor : 1;
    }

    @computed get spectralUnitLabel(): string {
        const unit = this.effectiveFrame?.spectralUnitStr ?? "";
        return this.isXAxisRestFrameActive ? `${unit}${unit ? " " : ""}(rest frame)` : unit;
    }

    @computed get effectiveSecondarySpectralType(): SpectralType {
        return (this.effectiveFrame?.spectralTypeSecondary ?? this.effectiveFrame?.spectralAxis?.type?.code ?? SpectralType.CHANNEL) as SpectralType;
    }

    @computed get effectiveSecondarySpectralUnit(): SpectralUnit | null {
        return (this.effectiveFrame?.spectralUnitSecondary ?? this.effectiveFrame?.spectralAxis?.type?.unit ?? null) as SpectralUnit | null;
    }

    @computed get secondarySpectralUnitLabel(): string {
        const unit = this.effectiveSecondarySpectralUnit ?? "";
        if (!this.isXAxisRestFrameActive) {
            return unit;
        }

        const frameLabel = isRestFrameSpectralType(this.effectiveSecondarySpectralType) ? "rest frame" : "observed";
        return `${unit}${unit ? " " : ""}(${frameLabel})`;
    }

    @computed get xAxisLabel(): string | undefined {
        const label = this.effectiveFrame?.spectralLabel;
        return label && this.isXAxisRestFrameActive ? `${label} (rest frame)` : label;
    }

    @computed get yUnitLabel(): string | undefined {
        const unit = this.yUnit;
        if (!unit) {
            return undefined;
        }
        return this.isYAxisRestFrameActive ? `${unit} (rest frame)` : unit;
    }

    @computed get yAxisLabel(): string | undefined {
        const unit = this.yUnit;
        if (!unit) {
            return undefined;
        }
        return this.isYAxisRestFrameActive ? `Value (${unit}) (rest frame)` : `Value (${unit})`;
    }

    @computed get restFrameCorrectionExportComments(): string[] {
        if (!this.isRestFrameCorrectionActive) {
            return [];
        }
        return [
            `x-axis spectral coordinate: ${this.isXAxisRestFrameActive ? "rest frame" : "observed frame"}`,
            `y-axis flux-density transformation: ${this.isYAxisRestFrameActive ? "F_nu,rest = F_nu,observed / (1 + z)" : "not applied"}`,
            this.restFrameShiftMode === RestFrameShiftMode.RADIAL_VELOCITY ? `radial velocity (${this.restFrameVelocityConvention}, km/s): ${this.restFrameRadialVelocity}` : `redshift (z): ${this.restFrameRedshift}`
        ];
    }

    /**
     * Returns a key for the profile that fitting uses, without the data of the profile: the image,
     * the region and its shape, the statistic, the Stokes, the spectral axis, the intensity unit
     * and the type of smoothing. The key changes when the widget shows another profile, and not when
     * more data of the same profile arrives. The key leaves out the region name. Then renaming the
     * region keeps the fitting. The key also leaves out the size of the smoothing.
     */
    @computed private get fittedProfileKey(): string {
        const profile = this.profileSelectionStore.profiles[0];
        if (!profile) {
            return "";
        }
        const frame = AppStore.Instance.getFrame(profile.fileId ?? NaN);
        const region = profile.regionId === null ? undefined : frame?.getRegion(profile.regionId);
        const channelValues = profile.channelValues;
        const selection = this.profileSelectionStore;
        return JSON.stringify([
            profile.fileId,
            profile.regionId,
            region?.controlPoints,
            region?.rotation,
            selection.selectedStatsTypes,
            selection.selectedCoordinates,
            // The coordinate "z" follows the Stokes of the image. When that Stokes changes, the
            // profile changes. A profile in a fixed Stokes, such as "Iz", stays the same.
            selection.selectedCoordinates[0] === "z" ? frame?.requiredStokes : undefined,
            channelValues?.[0],
            channelValues?.[channelValues.length - 1],
            channelValues?.length,
            profile.intensityUnit,
            this.intensityUnit,
            this.smoothingStore.type
        ]);
    }

    /** Whether all the data of the profile that fitting uses has arrived. Auto detect and Fit wait for it. Then they never use only a part of the profile. */
    @computed get isFittingProfileComplete(): boolean {
        return (this.profileSelectionStore.profiles[0]?.data?.progress ?? 0) >= 1;
    }

    @computed get displayChannelValueRange(): NumberRange {
        return [this.convertObservedXToDisplay(this.channelValueRange[0]), this.convertObservedXToDisplay(this.channelValueRange[1])];
    }

    @computed get displayMaskRange(): NumberRange {
        return [this.convertObservedYToDisplay(this.maskRange[0]), this.convertObservedYToDisplay(this.maskRange[1])];
    }

    private getDisplayIntensityValues = (
        values: Float32Array | Float64Array | null | undefined,
        intensityConfig: IntensityConfig,
        intensityUnit: string | undefined,
        statsType: CARTA.StatsType | null | undefined,
        shouldSkipIntensityConversion: boolean = false
    ): Float32Array | Float64Array | null | undefined => {
        if (!values) {
            return values;
        }
        const intensityConversion = shouldSkipIntensityConversion ? undefined : GetIntensityConversion(intensityConfig, intensityUnit);
        let convertedValues = intensityConversion ? intensityConversion(values) : values;
        if (intensityConversion && statsType === CARTA.StatsType.SumSq) {
            // The unit is squared, so the factor applies twice.
            convertedValues = intensityConversion(convertedValues);
        }
        const scale = this.yAxisRestFrameScale;
        return scale === 1 ? convertedValues : convertedValues.map(value => value * scale);
    };

    @computed get plotData(): MultiPlotData | null {
        const frame = this.effectiveFrame;
        if (!frame?.channelInfo) {
            return null;
        }

        // Get profiles
        const profiles = this.profileSelectionStore.profiles;
        if (!(profiles?.length > 0)) {
            return null;
        }

        // Determine points/smoothingPoints/colors/yBound/progress
        let numProfiles = 0;
        const data: Point2D[][] = [];
        const secondaryXData: number[][] = [];
        const smoothedData: Point2D[][] = [];
        const colors: (string | undefined)[] = [];
        const labels: {image: string | undefined; plot: string}[] = [];
        const exportNames: string[] = [];
        const xBound = {xMin: Number.MAX_VALUE, xMax: -Number.MAX_VALUE};
        const yBound = {yMin: Number.MAX_VALUE, yMax: -Number.MAX_VALUE};
        let yMean: number | undefined;
        let yRms: number | undefined;
        let progressSum: number = 0;
        const dataIndexes: {startIndex: number; endIndex: number}[] = [];
        const shouldComputeMeanRms = profiles.length === 1;
        const profileColorMap = this.lineColorMap;
        const isMultiProfileActive = this.profileSelectionStore.activeProfileCategory === MultiProfileCategory.IMAGE;

        profiles.forEach(profile => {
            if (profile?.data) {
                numProfiles++;
                const profileColor = profileColorMap.get(profile.colorKey ?? "");
                colors.push(profileColor === undefined ? undefined : getColorForTheme(profileColor));
                labels.push(profile.label);
                exportNames.push(profile.exportName);

                const intensityValues = this.getDisplayIntensityValues(profile.data.values, profile.intensityConfig, isMultiProfileActive ? this.intensityUnit : profile.intensityUnit, profile.statsType, profile.isFluxDensityDerivedFromSum);
                const displayChannelValues = this.convertObservedArrayToDisplay(profile.channelValues);
                const pointsAndProperties = this.getDataPointsAndProperties(displayChannelValues, intensityValues ?? null, shouldComputeMeanRms);

                data.push(pointsAndProperties?.points ?? []);
                smoothedData.push(pointsAndProperties?.smoothedPoints ?? []);
                const displaySecondaryChannelValues = this.convertObservedArrayToDisplay(profile.channelSecondaryValues, this.effectiveSecondarySpectralType, this.effectiveSecondarySpectralUnit);
                secondaryXData.push(displaySecondaryChannelValues.slice(pointsAndProperties?.startIndex, (pointsAndProperties?.endIndex ?? NaN) + 1));

                if (pointsAndProperties) {
                    if (shouldComputeMeanRms) {
                        if (this.smoothingStore.type === SmoothingType.NONE) {
                            yMean = pointsAndProperties.yMean;
                            yRms = pointsAndProperties.yRms;
                        } else if (!this.smoothingStore.isOverlayOn) {
                            yMean = pointsAndProperties.ySmoothedMean;
                            yRms = pointsAndProperties.ySmoothedRms;
                        }
                    }
                    if (pointsAndProperties.xBound.xMin !== undefined && xBound.xMin > pointsAndProperties.xBound.xMin) {
                        xBound.xMin = pointsAndProperties.xBound.xMin;
                    }
                    if (pointsAndProperties.xBound.xMax !== undefined && xBound.xMax < pointsAndProperties.xBound.xMax) {
                        xBound.xMax = pointsAndProperties.xBound.xMax;
                    }
                    if (yBound.yMin > pointsAndProperties.yBound.yMin) {
                        yBound.yMin = pointsAndProperties.yBound.yMin;
                    }
                    if (yBound.yMax < pointsAndProperties.yBound.yMax) {
                        yBound.yMax = pointsAndProperties.yBound.yMax;
                    }
                    progressSum = progressSum + profile.data.progress;
                    dataIndexes.push({startIndex: pointsAndProperties.startIndex, endIndex: pointsAndProperties.endIndex});
                }
            }
        });

        let fittingData: {x: number[]; y: Float32Array | Float64Array | undefined} | undefined;
        if (profiles.length === 1 && dataIndexes.length === 1) {
            // Fit the plotted samples, so that the model and the residual have the same x values as the profile.
            // The smoothed samples cover the whole profile when no channel is in the zoomed range.
            const samples = this.smoothingStore.type === SmoothingType.NONE || data[0].length === 0 ? data[0] : smoothedData[0];
            fittingData = {x: samples.map(point => point.x), y: Float64Array.from(samples, point => point.y)};
        }

        let xMin: number | undefined = xBound.xMin;
        let xMax: number | undefined = xBound.xMax;
        if (xMin === Number.MAX_VALUE) {
            xMin = undefined;
            xMax = undefined;
        }

        let yMin: number | undefined = yBound.yMin;
        let yMax: number | undefined = yBound.yMax;
        if (yMin === Number.MAX_VALUE) {
            yMin = undefined;
            yMax = undefined;
        } else {
            // extend y range a bit
            const range = yMax - yMin;
            yMin -= range * VERTICAL_RANGE_PADDING;
            yMax += range * VERTICAL_RANGE_PADDING;
        }

        return {
            numProfiles,
            data,
            secondaryXData,
            smoothedData,
            fittingData,
            colors,
            labels,
            exportNames,
            plotName: this.profileSelectionStore.profilesPlotName,
            xMin,
            xMax,
            yMin,
            yMax,
            yMean,
            yRms,
            progress: progressSum / numProfiles
        };
    }

    @computed get isAutoScaledX() {
        return this.minX === undefined || this.maxX === undefined;
    }

    @computed get isAutoScaledY() {
        return this.minY === undefined || this.maxY === undefined;
    }

    @computed get isSelectingMomentChannelRange() {
        return this.selectingMode === MomentSelectingMode.CHANNEL;
    }

    @computed get isSelectingMomentMaskRange() {
        return this.selectingMode === MomentSelectingMode.MASK;
    }

    @computed get selectedRange(): {isHorizontal: boolean; center: number; width: number} | null {
        if (this.isSelectingMomentChannelRange) {
            const displayRange = this.displayChannelValueRange;
            return {
                isHorizontal: false,
                center: (displayRange[0] + displayRange[1]) / 2,
                width: Math.abs(displayRange[0] - displayRange[1])
            };
        } else if (this.isSelectingMomentMaskRange) {
            const displayRange = this.displayMaskRange;
            return {
                isHorizontal: true,
                center: (displayRange[0] + displayRange[1]) / 2,
                width: Math.abs(displayRange[0] - displayRange[1])
            };
        }
        return null;
    }

    @computed get momentRegionOptions(): OptionProps[] {
        const frame = this.effectiveFrame;
        let momentRegionOptions = [
            {value: RegionId.ACTIVE, label: "Active"},
            {value: RegionId.IMAGE, label: "Image"}
        ];
        if (frame?.regionSet) {
            const validRegionOptions = frame.regionSet.regions
                ?.filter(r => !r.isTemporary && (r.isClosedRegion || r.regionType === CARTA.RegionType.POINT))
                ?.map(region => {
                    return {value: region?.regionId, label: region?.nameString, disabled: !region?.isClosedRegion};
                });
            if (validRegionOptions) {
                momentRegionOptions = momentRegionOptions.concat(validRegionOptions);
            }
        }
        return momentRegionOptions;
    }

    // Valid region for moments:
    // 1. cursor, request moments of whole image
    // 2. closed region, once the backend replies with its ID
    @computed get isMomentRegionValid(): boolean {
        if (this.effectiveFrame) {
            if (this.momentRegionId === RegionId.IMAGE) {
                return true;
            } else if (this.momentRegionId === RegionId.ACTIVE) {
                const region = this.effectiveFrame.regionSet?.focusedRegion;
                return !region || region.regionId === RegionId.CURSOR || (region.regionId > RegionId.CURSOR && region.isClosedRegion);
            } else {
                const region = this.effectiveFrame.getRegion(this.momentRegionId);
                return region?.isClosedRegion ?? false;
            }
        }
        return false;
    }

    @computed get momentRegionInfo(): string | undefined {
        if (this.effectiveFrame) {
            if (this.momentRegionId === RegionId.IMAGE) {
                return "Image";
            } else if (this.momentRegionId === RegionId.ACTIVE) {
                const region = this.effectiveFrame.regionSet?.focusedRegion;
                return !region || region.regionId === RegionId.CURSOR ? "Image" : region.nameString;
            } else {
                const region = this.effectiveFrame.getRegion(this.momentRegionId);
                return region?.nameString ?? undefined;
            }
        }
        return undefined;
    }

    @computed get transformedSpectralLines(): SpectralLine[] {
        const frame = this.effectiveFrame;

        // Ignoring plotting lines when:
        // 1. x coordinate is channel
        // 2. showing multiple profiles of different images in radio/optical velocity.(observation sources are not aligned now)
        const isPlotDisabled = frame?.isCoordChannel || (frame?.isCoordVelocity && this.profileSelectionStore.isShowingProfilesOfMultiImages);

        const transformedSpectralLines: SpectralLine[] = [];
        if (frame && !isPlotDisabled) {
            this.spectralLinesMHz?.forEach(spectralLine => {
                const transformedValue = frame.convertFreqMHzToSettingWCS(spectralLine?.value);
                if (transformedValue !== undefined && isFinite(transformedValue)) {
                    const displayValue = this.isXAxisRestFrameActive ? transformedValue : this.convertObservedXToDisplay(transformedValue);
                    transformedSpectralLines.push({species: spectralLine?.species, value: displayValue, qn: spectralLine?.qn});
                }
            });
        }
        return transformedSpectralLines;
    }

    @computed get yUnit(): string | undefined {
        if (this.intensityUnit || this.effectiveFrame?.intensityUnit) {
            if (this.profileSelectionStore.isSameStatsTypeUnit && this.profileSelectionStore.isSameCoordinatesUnit) {
                let unitString: string | undefined;
                if (this.profileSelectionStore.isCoordinatesPFtotalPFlinearOnly) {
                    unitString = "%";
                } else if (this.profileSelectionStore.isCoordinatesPangleOnly) {
                    unitString = "degree";
                } else {
                    unitString = this.displayIntensityUnit;
                }

                if (this.profileSelectionStore.isStatsTypeFluxDensityOnly && this.profileSelectionStore.isCoordinatesPangleOnly) {
                    return "";
                } else if (this.profileSelectionStore.isStatsTypeFluxDensityOnly && unitString) {
                    return pixelToFluxDensityUnit(unitString);
                } else if (this.profileSelectionStore.isStatsTypeSumSqOnly) {
                    return `(${unitString})^2`;
                } else {
                    return unitString;
                }
            }
        }
        return "";
    }

    public static calculateRequirementsMap(widgetsMap: Map<string, SpectralProfileWidgetStore>) {
        const updatedRequirements = new Map<number, Map<number, CARTA.SetSpectralRequirements>>();

        widgetsMap.forEach(widgetStore => {
            const spectralConfigs = widgetStore.profileSelectionStore.getFormattedSpectralConfigs();
            spectralConfigs?.forEach(spectralConfig => {
                // fileId
                if (spectralConfig.fileId === undefined) {
                    return;
                }
                let frameRequirements = updatedRequirements.get(spectralConfig.fileId);
                if (!frameRequirements) {
                    frameRequirements = new Map<number, CARTA.SetSpectralRequirements>();
                    updatedRequirements.set(spectralConfig.fileId, frameRequirements);
                }

                // regionId
                if (spectralConfig.regionId === undefined || spectralConfig.regionId === null) {
                    return;
                }
                let regionRequirements = frameRequirements.get(spectralConfig.regionId);
                if (!regionRequirements) {
                    regionRequirements = new CARTA.SetSpectralRequirements({fileId: spectralConfig.fileId, regionId: spectralConfig.regionId});
                    frameRequirements.set(spectralConfig.regionId, regionRequirements);
                }

                // coordinate & stats type
                if (!regionRequirements.spectralProfiles) {
                    regionRequirements.spectralProfiles = [];
                }
                const existingSpectralConfig = regionRequirements.spectralProfiles.find(profiles => profiles.coordinate === spectralConfig.coordinate);
                const statsTypes = spectralConfig.statsTypes ?? [];
                if (!existingSpectralConfig) {
                    // create new spectral config
                    regionRequirements.spectralProfiles.push({coordinate: spectralConfig.coordinate, statsTypes: [...statsTypes]});
                } else {
                    statsTypes.forEach(statsType => {
                        if (!existingSpectralConfig?.statsTypes?.includes(statsType)) {
                            // add to the stats type array
                            existingSpectralConfig?.statsTypes?.push(statsType);
                        }
                    });
                }
            });
        });

        return updatedRequirements;
    }

    // This function diffs the updated requirements map with the existing requirements map, and reacts to changes
    // Three diff cases are checked:
    // 1. The old map has an entry, but the new one does not => send an "empty" SetSpectralRequirements message
    // 2. The old and new maps both have entries, but they are different => send the new SetSpectralRequirements message
    // 3. The new map has an entry, but the old one does not => send the new SetSpectralRequirements message
    // The easiest way to check all three is to first add any missing entries to the new map (as empty requirements), and then check the updated maps entries
    public static diffSpectralRequirements(originalRequirements: Map<number, Map<number, CARTA.SetSpectralRequirements>>, updatedRequirements: Map<number, Map<number, CARTA.SetSpectralRequirements>>) {
        const diffList: CARTA.SetSpectralRequirements[] = [];

        // Fill updated requirements with missing entries
        originalRequirements.forEach((frameRequirements, fileId) => {
            let updatedFrameRequirements = updatedRequirements.get(fileId);
            if (!updatedFrameRequirements) {
                updatedFrameRequirements = new Map<number, CARTA.SetSpectralRequirements>();
                updatedRequirements.set(fileId, updatedFrameRequirements);
            }
            frameRequirements.forEach((regionRequirements, regionId) => {
                let updatedRegionRequirements = updatedFrameRequirements?.get(regionId);
                if (!updatedRegionRequirements) {
                    updatedRegionRequirements = new CARTA.SetSpectralRequirements({fileId, regionId, spectralProfiles: []});
                    updatedFrameRequirements?.set(regionId, updatedRegionRequirements);
                }
            });
        });

        // Go through updated requirements entries and find differences
        updatedRequirements.forEach((updatedFrameRequirements, fileId) => {
            const frameRequirements = originalRequirements.get(fileId);
            if (!frameRequirements) {
                // If there are no existing requirements for this fileId, all entries for this file are new
                updatedFrameRequirements.forEach(regionRequirements => diffList.push(regionRequirements));
            } else {
                updatedFrameRequirements.forEach((updatedRegionRequirements, regionId) => {
                    const regionRequirements = frameRequirements?.get(regionId);
                    if (!regionRequirements) {
                        // If there are no existing requirements for this regionId, this is a new entry
                        diffList.push(updatedRegionRequirements);
                    } else {
                        // Deep equality comparison with sorted arrays
                        const configCount = regionRequirements.spectralProfiles ? regionRequirements.spectralProfiles.length : 0;
                        const updatedConfigCount = updatedRegionRequirements.spectralProfiles ? updatedRegionRequirements.spectralProfiles.length : 0;

                        if (configCount !== updatedConfigCount) {
                            diffList.push(updatedRegionRequirements);
                            return;
                        }

                        if (configCount === 0) {
                            return;
                        }
                        const sortedUpdatedConfigs = [...updatedRegionRequirements.spectralProfiles].sort((a, b) => (a.coordinate ?? "").localeCompare(b.coordinate ?? ""));
                        const sortedConfigs = [...regionRequirements.spectralProfiles].sort((a, b) => (a.coordinate ?? "").localeCompare(b.coordinate ?? ""));

                        for (let i = 0; i < updatedConfigCount; i++) {
                            const updatedConfig = sortedUpdatedConfigs[i];
                            const config = sortedConfigs[i];
                            if (updatedConfig.coordinate !== config.coordinate) {
                                diffList.push(updatedRegionRequirements);
                                return;
                            }

                            const statsCount = config.statsTypes ? config.statsTypes.length : 0;
                            const updatedStatsCount = updatedConfig.statsTypes ? updatedConfig.statsTypes.length : 0;

                            if (statsCount !== updatedStatsCount) {
                                diffList.push(updatedRegionRequirements);
                                return;
                            }

                            if (statsCount === 0) {
                                return;
                            }

                            const sortedUpdatedStats = [...(updatedConfig.statsTypes ?? [])].sort((a, b) => a - b);
                            const sortedStats = [...(config.statsTypes ?? [])].sort((a, b) => a - b);
                            for (let j = 0; j < updatedStatsCount; j++) {
                                if (sortedUpdatedStats?.[j] !== sortedStats?.[j]) {
                                    diffList.push(updatedRegionRequirements);
                                    return;
                                }
                            }
                        }
                    }
                });
            }
        });
        // Sort list so that requirements clearing occurs first
        return diffList.sort((a, b) => (a.spectralProfiles.length > b.spectralProfiles.length ? 1 : -1));
    }

    // settings
    @action getProfileColor = (lineKey: LineKey): string | undefined => {
        return this.lineColorMap.get(lineKey);
    };

    @action setProfileColor = (lineKey: LineKey, color: string) => {
        this.lineColorMap.set(lineKey, color);
        // In order to be compatible with loading/saving primary color setting in layout config
        if (this.profileSelectionStore?.isSingleProfileMode) {
            this.primaryLineColor = color;
        }
    };

    @action removeProfileColor = (lineKey: LineKey) => {
        this.lineColorMap.delete(lineKey);
    };

    @action clearProfileColors = () => {
        this.lineColorMap.clear();
    };

    @action setLineWidth = (val: number) => {
        if (val >= LineSettings.MIN_WIDTH && val <= LineSettings.MAX_WIDTH) {
            this.lineWidth = val;
        }
    };

    @action setLinePlotPointSize = (val: number) => {
        if (val >= LineSettings.MIN_POINT_SIZE && val <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = val;
        }
    };

    @action initXYBoundaries(minXVal: number | undefined, maxXVal: number | undefined, minYVal: number | undefined, maxYVal: number | undefined) {
        this.linePlotInitXYBoundaries = {minXVal: minXVal, maxXVal: maxXVal, minYVal: minYVal, maxYVal: maxYVal};
    }

    /** Applies the settings of a regular layout. */
    public applyConfig = (widgetSettings: Persisted<SpectralProfileWidgetConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyPlotSettings(widgetSettings);
        applyLinePlotDataRange(this.linePlotInitXYBoundaries, widgetSettings);
        if (typeof widgetSettings.xAxisRestFrameEnabled === "boolean") {
            this.isXAxisRestFrameEnabled = widgetSettings.xAxisRestFrameEnabled;
        }
        if (typeof widgetSettings.restFrameRedshift === "number" && isValidRedshift(widgetSettings.restFrameRedshift)) {
            this.restFrameRedshift = widgetSettings.restFrameRedshift;
        }
        if (typeof widgetSettings.yAxisRestFrameEnabled === "boolean") {
            this.isYAxisRestFrameEnabled = widgetSettings.yAxisRestFrameEnabled;
        }
    };

    /**
     * Applies the settings in the layout copy of a workspace. The range of the data is not applied.
     * The workspace restores the range that the widget was zoomed to.
     */
    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<SpectralProfileWorkspaceLayoutConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyPlotSettings(widgetSettings);
        if (typeof widgetSettings.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
        if (typeof widgetSettings.markerTextVisible === "boolean") {
            this.isMarkerTextVisible = widgetSettings.markerTextVisible;
        }
        if (typeof widgetSettings.secondaryAxisCursorInfoVisible === "boolean") {
            this.isSecondaryAxisCursorInfoVisible = widgetSettings.secondaryAxisCursorInfoVisible;
        }
        if (Object.values(SpectralProfilerSettingsTabs).includes(widgetSettings.settingsTabId as SpectralProfilerSettingsTabs)) {
            this.settingsTabId = widgetSettings.settingsTabId as SpectralProfilerSettingsTabs;
        }
        if (widgetSettings.smoothing && typeof widgetSettings.smoothing === "object") {
            this.smoothingStore.applyConfig(widgetSettings.smoothing as Persisted<ProfileSmoothingConfig>);
        }
    };

    private applyPlotSettings = (widgetSettings: Persisted<SpectralProfileWidgetConfig>): void => {
        if (typeof widgetSettings.primaryLineColor === "string" && (tinycolor(widgetSettings.primaryLineColor).isValid() || isAutoColor(widgetSettings.primaryLineColor))) {
            this.primaryLineColor = widgetSettings.primaryLineColor;
            this.lineColorMap.set(SpectralProfileWidgetStore.PRIMARY_LINE_KEY, this.primaryLineColor);
        }
        if (typeof widgetSettings.lineWidth === "number" && widgetSettings.lineWidth >= LineSettings.MIN_WIDTH && widgetSettings.lineWidth <= LineSettings.MAX_WIDTH) {
            this.lineWidth = widgetSettings.lineWidth;
        }
        if (typeof widgetSettings.linePlotPointSize === "number" && widgetSettings.linePlotPointSize >= LineSettings.MIN_POINT_SIZE && widgetSettings.linePlotPointSize <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = widgetSettings.linePlotPointSize;
        }
        if (typeof widgetSettings.meanRmsVisible === "boolean") {
            this.isMeanRmsVisible = widgetSettings.meanRmsVisible;
        }
        if (typeof widgetSettings.plotType === "string" && (widgetSettings.plotType === PlotType.STEPS || widgetSettings.plotType === PlotType.LINES || widgetSettings.plotType === PlotType.POINTS)) {
            this.plotType = widgetSettings.plotType;
        }
        this.isRestFrameShiftInputValid = true;
        if (typeof widgetSettings.restFrameShiftMode === "string" && Object.values(RestFrameShiftMode).includes(widgetSettings.restFrameShiftMode as RestFrameShiftMode)) {
            this.restFrameShiftMode = widgetSettings.restFrameShiftMode as RestFrameShiftMode;
        }
        if (typeof widgetSettings.restFrameVelocityConvention === "string" && Object.values(VelocityConvention).includes(widgetSettings.restFrameVelocityConvention as VelocityConvention)) {
            this.restFrameVelocityConvention = widgetSettings.restFrameVelocityConvention as VelocityConvention;
        }
    };

    public selectFrame = (fileId: number) => {
        this.profileSelectionStore.selectFrame(fileId);
    };

    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceSpectralProfileWidgetConfig => {
        const selection = this.profileSelectionStore;
        const category = selection.activeProfileCategory;
        const imageIds = selection.selectedFileIds.flatMap(fileId => ids.imageIdOf(fileId) ?? []);
        const profileColors =
            category === MultiProfileCategory.NONE
                ? []
                : Array.from(this.lineColorMap.entries()).flatMap(([key, color]) => {
                      const savedKey = category === MultiProfileCategory.IMAGE ? (typeof key === "number" ? ids.imageIdOf(key) : undefined) : key;
                      return savedKey === undefined ? [] : [{key: savedKey, color}];
                  });
        return {
            ...this.toWorkspaceBinding(ids),
            ...(category !== MultiProfileCategory.NONE ? {profileCategory: category} : {}),
            ...(category === MultiProfileCategory.IMAGE && imageIds.length ? {imageIds} : {}),
            regionIds: selection.selectedRegionIds,
            statsTypes: selection.selectedStatsTypes,
            coordinates: selection.selectedCoordinates,
            ...(profileColors.length ? {profileColors} : {}),
            ...(category === MultiProfileCategory.IMAGE && this.intensityUnit !== undefined ? {intensityUnit: this.intensityUnit} : {}),
            restFrameRedshift: this.restFrameRedshift,
            xAxisRestFrameEnabled: this.isXAxisRestFrameEnabled,
            yAxisRestFrameEnabled: this.isYAxisRestFrameEnabled,
            ...(this.spectralLinesMHz.length ? {spectralLines: this.spectralLinesMHz.map(({species, value, qn}) => ({species, value, qn}))} : {}),
            ...(this.infoHeight !== undefined ? {infoHeight: this.infoHeight} : {}),
            ...(this.isShowingSavedImage(ids)
                ? {
                      ...toWorkspacePlotRange(this),
                      fitting: this.fittingStore.toWorkspaceConfig(this.spectralUnitOf(this.isXAxisRestFrameActive), this.intensityUnitOf(this.isYAxisRestFrameActive)),
                      moments: this.toWorkspaceMoments()
                  }
                : {})
        };
    };

    /**
     * Returns the name of the spectral coordinate of the x values, such as "Frequency (GHz), LSRK,
     * rest frame". A restore compares the saved name with the current name. This checks that the
     * saved values still fit.
     */
    private spectralUnitOf = (isRestFrame: boolean): string => {
        const frame = this.effectiveFrame;
        return [frame?.spectralCoordinate, frame?.spectralSystem, isRestFrame ? "rest frame" : undefined].filter(Boolean).join(", ");
    };

    /** Returns the name of the unit of the y values, such as "Jy/beam" or "Jy/beam, rest frame". */
    private intensityUnitOf = (isRestFrame: boolean): string => {
        return [this.yUnit, isRestFrame ? "rest frame" : undefined].filter(Boolean).join(", ");
    };

    /**
     * Returns the moment generator settings. The ranges are in the observed frame, as the store
     * keeps them. Leaves out a range that is the default: a channel range of the whole spectral
     * axis, or a mask range of 0 to 1. Then a restore in other units does not report a range that
     * the user did not choose.
     */
    private toWorkspaceMoments = (): WorkspaceSpectralMoments => {
        const bounds = this.effectiveFrame?.channelValueBounds;
        const [channelMin, channelMax] = this.channelValueRange;
        const [maskMin, maskMax] = this.maskRange;
        const isWholeAxis = !bounds || (channelMin === bounds.min && channelMax === bounds.max);
        return {
            moments: [...this.selectedMoments],
            regionId: this.momentRegionId,
            ...(isWholeAxis ? {} : {channelRange: [channelMin, channelMax], channelUnit: this.spectralUnitOf(false)}),
            mask: this.momentMask,
            ...(maskMin === 0 && maskMax === 1 ? {} : {maskRange: [maskMin, maskMax], maskUnit: this.intensityUnitOf(false)}),
            ...(this.shouldKeep ? {keep: true} : {})
        };
    };

    /**
     * Sets the category that the profiles shown together differ in, then the image and region.
     * Choosing a category points the widget at the active image and region. The second step points
     * it back.
     */
    @action public applyWorkspaceBinding = (config: WorkspaceSpectralProfileWidgetConfig, ids: WorkspaceIdReader): string[] => {
        const category = Object.values(MultiProfileCategory).find(value => value === config.profileCategory) ?? MultiProfileCategory.NONE;
        this.profileSelectionStore.applyWorkspaceSelection({category});
        // Set the rest frame in this step too. A change of the Y scale resets the Y range. The last
        // step restores the Y range.
        if (typeof config.restFrameRedshift === "number" && isValidRedshift(config.restFrameRedshift)) {
            this.restFrameRedshift = config.restFrameRedshift;
        }
        if (typeof config.xAxisRestFrameEnabled === "boolean") {
            this.isXAxisRestFrameEnabled = config.xAxisRestFrameEnabled;
        }
        if (typeof config.yAxisRestFrameEnabled === "boolean") {
            this.isYAxisRestFrameEnabled = config.yAxisRestFrameEnabled;
        }
        return this.applyWorkspaceBindingOf(config, ids);
    };

    @action public applyWorkspaceConfig = (config: WorkspaceSpectralProfileWidgetConfig, ids: WorkspaceIdReader): string[] => {
        // Point the widget at its image and region again, because choosing the category can undo
        // this. The first step already returned the problems with the image and region.
        this.applyWorkspaceBindingOf(config, ids);
        // The lines are in MHz, the unit that the widget keeps them in, so they do not depend on the image.
        if (Array.isArray(config.spectralLines)) {
            this.addSpectralLines(
                config.spectralLines.filter(line => typeof line?.species === "string" && typeof line.value === "number" && isFinite(line.value) && typeof line.qn === "string").map(({species, value, qn}) => ({species, value, qn}))
            );
        }

        const selection = this.profileSelectionStore;
        const category = selection.activeProfileCategory;
        const fileIdOf = (imageId: number | string): number | undefined => (typeof imageId === "number" ? ids.fileIdOf(imageId) : undefined);
        const regionIdOf = (regionId: number | string): number | undefined => (typeof regionId === "number" ? ids.regionIdOf(config.imageId, regionId) : undefined);
        const problems: string[] = [];
        const fileIds = (config.imageIds ?? []).flatMap(imageId => fileIdOf(imageId) ?? []);
        if (fileIds.length < (config.imageIds?.length ?? 0)) {
            problems.push(SOME_IMAGES_NOT_RESTORED);
        }
        const regionIds = (config.regionIds ?? []).flatMap(regionId => regionIdOf(regionId) ?? []);
        if (regionIds.length < (config.regionIds?.length ?? 0)) {
            problems.push("some of the regions whose profiles it showed were not restored");
        }
        selection.applyWorkspaceSelection({fileIds, regionIds, statsTypes: config.statsTypes, coordinates: config.coordinates});

        if (category === MultiProfileCategory.NONE) {
            this.clearProfileColors();
            this.setProfileColor(SpectralProfileWidgetStore.PRIMARY_LINE_KEY, this.primaryLineColor);
        } else if (config.profileColors?.length) {
            this.clearProfileColors();
            for (const {key, color} of config.profileColors) {
                const lineKey = category === MultiProfileCategory.IMAGE ? fileIdOf(key) : category === MultiProfileCategory.REGION ? regionIdOf(key) : key;
                if (lineKey !== undefined && typeof color === "string" && (tinycolor(color).isValid() || isAutoColor(color))) {
                    this.setProfileColor(lineKey, color);
                }
            }
        }

        if (config.intensityUnit !== undefined) {
            this.setMultiProfileIntensityUnit(config.intensityUnit);
        }
        // The zoom range and the fitting guesses belong to the profiles shown. Drop them when some of
        // the profiles were not restored.
        if (problems.length) {
            this.isShowingWorkspaceData = false;
        }
        return problems;
    };

    /**
     * Zooms the widget to its saved range, and applies the fitting and moment generator settings.
     * Apply these settings in this last step. The earlier steps change the image, the profile and
     * the rest frame. Those changes reset the fitting and the moment settings.
     */
    @action public applyWorkspaceView = (config: WorkspaceSpectralProfileWidgetConfig, ids: WorkspaceIdReader): string[] => {
        if (typeof config.infoHeight === "number" && isFinite(config.infoHeight) && config.infoHeight > 0) {
            // Keep the height also as the recorded one. A widget in a tab that is not shown records
            // nothing, and the next save still keeps the height.
            this.restoredInfoHeight = Math.max(config.infoHeight, SpectralProfileWidgetStore.INFO_HEIGHT_MIN);
            this.infoHeight = this.restoredInfoHeight;
        }
        if (this.isShowingWorkspaceData) {
            applyWorkspacePlotRange(this, config);
        }
        // The settings belong to the image that the widget showed. When that image was not
        // restored, skip them. The first step already reported the image.
        const isShowingSavedImage = config.imageId === undefined ? ids.wasActiveImageRestored() : ids.fileIdOf(config.imageId) !== undefined;
        if (!isShowingSavedImage) {
            return [];
        }
        const problems: string[] = [];
        const fitting = config.fitting;
        if (fitting && typeof fitting === "object") {
            const xUnit = this.spectralUnitOf(this.isXAxisRestFrameActive);
            const yUnit = this.intensityUnitOf(this.isYAxisRestFrameActive);
            const isSameUnits = fitting.xUnit === xUnit && fitting.yUnit === yUnit;
            // The guesses belong to the profile that was fitted. When the earlier steps could not show
            // that profile again, the guesses are 0. For example, its region was not restored. A
            // profile at the cursor is the same profile only when the restore put the cursor back
            // where it was on the same image.
            const fileId = this.effectiveFrame?.frameInfo.fileId;
            const isCursorProfile = this.effectiveRegionId === RegionId.CURSOR && !(fileId !== undefined && ids.wasCursorRestoredOn?.(fileId));
            const isSameProfile = this.isShowingWorkspaceData && !isCursorProfile;
            this.fittingStore.applyWorkspaceConfig(fitting, isSameUnits && isSameProfile);
            const hasResult = !!fitting.result && typeof fitting.result === "object";
            if (ProfileFittingStore.hasWorkspaceGuesses(fitting) || hasResult) {
                const zero = hasResult ? "the guesses are 0, and the fit result is not shown" : "the guesses are 0";
                if (!this.isShowingWorkspaceData) {
                    problems.push(`the profile that its fitting guesses were made for was not restored, so ${zero}`);
                } else if (isCursorProfile) {
                    problems.push(`its fitting guesses were made for the profile at the cursor, and the cursor was not put back where it was, so ${zero}`);
                } else if (!isSameUnits) {
                    problems.push(`the fitting guesses were made in ${describeUnits(fitting.xUnit, fitting.yUnit)}, but the profile now shows ${describeUnits(xUnit, yUnit)}. The ${zero.slice("the ".length)}`);
                }
            }
        }
        const moments = config.moments;
        if (moments && typeof moments === "object") {
            problems.push(...this.applyWorkspaceMoments(moments, config.imageId, ids));
        }
        return problems;
    };

    @action private applyWorkspaceMoments = (moments: WorkspaceSpectralMoments, imageId: number | undefined, ids: WorkspaceIdReader): string[] => {
        const problems: string[] = [];
        this.setKeep(moments.keep === true);
        if (Array.isArray(moments.moments)) {
            const selected = moments.moments.filter(moment => Object.values(CARTA.Moment).includes(moment));
            this.selectedMoments = selected.filter((moment, index) => selected.indexOf(moment) === index && this.isMomentSupported(moment));
        }
        if (Object.values(CARTA.MomentMask).includes(moments.mask)) {
            this.setMomentMask(moments.mask);
        }
        if (moments.regionId === RegionId.IMAGE || moments.regionId === RegionId.ACTIVE) {
            this.selectMomentRegion(moments.regionId);
        } else if (typeof moments.regionId === "number") {
            const regionId = ids.regionIdOf(imageId, moments.regionId);
            if (regionId !== undefined) {
                this.selectMomentRegion(regionId);
            } else {
                this.selectMomentRegion(RegionId.IMAGE);
                problems.push("the region that its moments were made from was not restored, so the moments are made from the whole image");
            }
        }
        if (isRange(moments.channelRange)) {
            const unit = this.spectralUnitOf(false);
            if (moments.channelUnit === unit) {
                this.setSelectedChannelRange(moments.channelRange[0], moments.channelRange[1]);
            } else {
                problems.push(`the spectral range of its moments was in ${describeUnit(moments.channelUnit)}, but the profile now shows ${describeUnit(unit)}. The range covers the whole spectral axis`);
            }
        }
        if (isRange(moments.maskRange)) {
            const unit = this.intensityUnitOf(false);
            if (moments.maskUnit === unit) {
                this.setSelectedMaskRange(moments.maskRange[0], moments.maskRange[1]);
            } else {
                problems.push(`the mask range of its moments was in ${describeUnit(moments.maskUnit)}, but the profile now shows ${describeUnit(unit)}. The mask range keeps its default`);
            }
        }
        return problems;
    };

    /** Returns the settings of a regular layout. */
    public toConfig = (): SpectralProfileWidgetConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            minXVal: this.linePlotInitXYBoundaries.minXVal,
            maxXVal: this.linePlotInitXYBoundaries.maxXVal,
            minYVal: this.linePlotInitXYBoundaries.minYVal,
            maxYVal: this.linePlotInitXYBoundaries.maxYVal,
            xAxisRestFrameEnabled: this.isXAxisRestFrameEnabled,
            restFrameRedshift: this.restFrameRedshift,
            restFrameShiftMode: this.restFrameShiftMode,
            restFrameVelocityConvention: this.restFrameVelocityConvention,
            yAxisRestFrameEnabled: this.isYAxisRestFrameEnabled
        };
    };

    /**
     * Returns the settings in the layout copy of a workspace. It keeps no range of the data. It keeps
     * no rest frame switches or redshift either: the workspace keeps them with what the widget shows.
     */
    public toWorkspaceLayoutConfig = (): SpectralProfileWorkspaceLayoutConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            restFrameShiftMode: this.restFrameShiftMode,
            restFrameVelocityConvention: this.restFrameVelocityConvention,
            widgetId: this.widgetId,
            markerTextVisible: this.isMarkerTextVisible,
            secondaryAxisCursorInfoVisible: this.isSecondaryAxisCursorInfoVisible,
            settingsTabId: this.settingsTabId,
            smoothing: this.smoothingStore.toConfig()
        };
    };

    public convertObservedYToDisplay = (value: number): number => {
        return isFinite(value) ? value * this.yAxisRestFrameScale : NaN;
    };

    public convertDisplayYToObserved = (value: number): number => {
        return isFinite(value) ? value / this.yAxisRestFrameScale : NaN;
    };

    private getObservedCursorX = (): number | undefined => {
        if (!this.isMouseMoveIntoLinePlots || !isFinite(this.cursorX)) {
            return undefined;
        }
        const observedCursorX = this.convertDisplayXToObserved(this.cursorX);
        return isFinite(observedCursorX) ? observedCursorX : undefined;
    };

    private setCursorFromObservedX = (observedCursorX: number | undefined) => {
        if (observedCursorX !== undefined) {
            const displayCursorX = this.convertObservedXToDisplay(observedCursorX);
            this.cursorX = isFinite(displayCursorX) ? displayCursorX : NaN;
        }
    };

    private convertXValue = (value: number, target: XTransformTarget, spectralType: SpectralType | string | null | undefined, spectralUnit: SpectralUnit | null | undefined): number => {
        const redshift = this.effectiveRestFrameRedshift;

        if (spectralType === SpectralType.AWAV) {
            const frame = this.effectiveFrame;
            const frequency = frame?.convertSettingWCSToFreqMHz(value, spectralType, spectralUnit ?? null);
            const frequencyScale = target === "display" ? this.redshiftFactor : 1 / this.redshiftFactor;
            if (frequency !== undefined && isFinite(frequency)) {
                const transformedValue = frame?.convertFreqMHzToSettingWCS(frequency * frequencyScale, spectralType, spectralUnit ?? null);
                if (transformedValue !== undefined && isFinite(transformedValue)) {
                    return transformedValue;
                }
            }
            return NaN;
        }

        return convertRestFrameSpectralValue(value, spectralType, spectralUnit, redshift, target === "display" ? "observed-to-rest" : "rest-to-observed");
    };

    public convertObservedXToDisplay = (
        value: number,
        spectralType: SpectralType | string | null | undefined = this.effectiveFrame?.spectralType ?? this.effectiveFrame?.spectralAxis?.type?.code,
        spectralUnit: SpectralUnit | null | undefined = this.effectiveFrame?.spectralUnit
    ): number => {
        if (!isFinite(value)) {
            return NaN;
        }
        if (!this.isXAxisRestFrameActive) {
            return value;
        }
        return this.convertXValue(value, "display", spectralType, spectralUnit);
    };

    public convertDisplayXToObserved = (
        value: number,
        spectralType: SpectralType | string | null | undefined = this.effectiveFrame?.spectralType ?? this.effectiveFrame?.spectralAxis?.type?.code,
        spectralUnit: SpectralUnit | null | undefined = this.effectiveFrame?.spectralUnit
    ): number => {
        if (!isFinite(value)) {
            return NaN;
        }
        if (!this.isXAxisRestFrameActive) {
            return value;
        }
        return this.convertXValue(value, "observed", spectralType, spectralUnit);
    };

    private convertObservedArrayToDisplay = (values: number[], spectralType?: SpectralType | string | null, spectralUnit?: SpectralUnit | null): number[] => {
        if (!this.isXAxisRestFrameActive || !values?.length) {
            return values ?? [];
        }

        const frame = this.effectiveFrame;
        const resolvedSpectralType = spectralType ?? frame?.spectralType ?? frame?.spectralAxis?.type?.code;
        const resolvedSpectralUnit = spectralUnit ?? frame?.spectralUnit;
        if (resolvedSpectralType === SpectralType.AWAV) {
            if (!resolvedSpectralUnit) {
                return values;
            }
            const observedFreqMHz = frame?.convertSettingWCSToFreqMHzArray(values, resolvedSpectralType, resolvedSpectralUnit);
            if (observedFreqMHz) {
                const restFreqMHz = observedFreqMHz.map(value => value * this.redshiftFactor);
                const restValues = frame?.convertFreqMHzToSettingWCSArray(restFreqMHz, resolvedSpectralType, resolvedSpectralUnit);
                if (restValues) {
                    return restValues;
                }
            }
            return new Array(values.length).fill(NaN);
        }
        return values.map(value => this.convertXValue(value, "display", resolvedSpectralType, resolvedSpectralUnit));
    };

    private getBoundX = (channelValues: number[]): XBound => {
        if (channelValues?.length > 0) {
            let xMin = Math.min(channelValues[0], channelValues[channelValues.length - 1]);
            let xMax = Math.max(channelValues[0], channelValues[channelValues.length - 1]);
            if (!this.isAutoScaledX) {
                const localXMin = clamp(this.minX ?? NaN, xMin, xMax);
                const localXMax = clamp(this.maxX ?? NaN, xMin, xMax);
                xMin = localXMin;
                xMax = localXMax;
            }
            return {xMin, xMax};
        }
        return {xMin: undefined, xMax: undefined};
    };

    private getDataPointsAndProperties = (
        frameChannelValues: number[],
        intensityValues: Float32Array | Float64Array | null,
        shouldComputeMeanRms: boolean
    ):
        | {
              points: Point2D[];
              smoothedPoints: Point2D[];
              xBound: XBound;
              yBound: YBound;
              yMean: number | undefined;
              yRms: number | undefined;
              startIndex: number;
              endIndex: number;
              ySmoothedMean: number | undefined;
              ySmoothedRms: number | undefined;
          }
        | undefined => {
        const points: Point2D[] = [];
        let smoothedPoints: Point2D[] = [];
        const xBound = this.getBoundX(frameChannelValues);
        const yBound = {yMin: Number.MAX_VALUE, yMax: -Number.MAX_VALUE};
        let yMean: number | undefined;
        let yRms: number | undefined;
        let ySmoothedMean: number | undefined;
        let ySmoothedRms: number | undefined;

        if (intensityValues && intensityValues.length > 0 && frameChannelValues?.length > 0 && intensityValues.length === frameChannelValues.length) {
            // Variables for mean and RMS calculations
            let ySum = 0;
            let ySum2 = 0;
            let yCount = 0;
            let startIndex, endIndex;
            for (let i = 0; i < frameChannelValues.length; i++) {
                const x = frameChannelValues[i];
                const y = intensityValues[i];

                // Skip values outside of range. If array already contains elements, we've reached the end of the range, and can break
                if ((xBound.xMin !== undefined && x < xBound.xMin) || (xBound.xMax !== undefined && x > xBound.xMax)) {
                    if (points.length) {
                        break;
                    } else {
                        continue;
                    }
                }

                if (!isFinite(startIndex)) {
                    startIndex = i;
                }
                endIndex = i;
                points.push({x, y});

                // update yMin/yMax & calculate Mean/RMS
                if (!isNaN(y)) {
                    yBound.yMin = Math.min(yBound.yMin, y);
                    yBound.yMax = Math.max(yBound.yMax, y);

                    if (shouldComputeMeanRms) {
                        yCount++;
                        ySum += y;
                        ySum2 += y * y;
                    }
                }
            }
            smoothedPoints = smoothedPoints.concat(this.smoothingStore.getSmoothingPoint2DArray(frameChannelValues, intensityValues, startIndex, endIndex));

            if (shouldComputeMeanRms && yCount > 0) {
                yMean = ySum / yCount;
                yRms = Math.sqrt(ySum2 / yCount - yMean * yMean);
            }

            if (shouldComputeMeanRms && smoothedPoints && this.smoothingStore.type !== SmoothingType.NONE) {
                let ySmoothedSum = 0;
                let ySmoothedSum2 = 0;
                let ySmoothedCount = 0;
                for (let i = 0; i < smoothedPoints.length; i++) {
                    const ySmoothed = smoothedPoints[i].y;
                    if (isFinite(ySmoothed)) {
                        ySmoothedCount++;
                        ySmoothedSum += ySmoothed;
                        ySmoothedSum2 += ySmoothed * ySmoothed;
                    }
                }
                if (ySmoothedCount > 0) {
                    ySmoothedMean = ySmoothedSum / ySmoothedCount;
                    ySmoothedRms = Math.sqrt(ySmoothedSum2 / ySmoothedCount - ySmoothedMean * ySmoothedMean);
                }
            }

            return {
                points: points,
                smoothedPoints: smoothedPoints,
                xBound: xBound,
                yBound: yBound,
                yMean: yMean,
                yRms: yRms,
                startIndex: startIndex,
                endIndex: endIndex,
                ySmoothedMean: ySmoothedMean,
                ySmoothedRms: ySmoothedRms
            };
        } else {
            return undefined;
        }
    };
}
