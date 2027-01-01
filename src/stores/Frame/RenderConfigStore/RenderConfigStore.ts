import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";
import type {ConfigurableStore, WorkspaceRenderConfig} from "models";

import {type ClipRule, FrameScaling, PreferenceKeys} from "enums";
import {AppStore, type PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {
    clamp,
    COLOR_MAPS_ALL,
    COLOR_MAPS_MONO,
    COLOR_MAPS_SELECTED,
    type ColormapStyle,
    type CustomColormap,
    getClipByRule,
    getColorsForValues,
    getCustomColors,
    getPercentiles,
    getSteppedPosition,
    type HistogramWithQuartiles,
    isClipRule,
    isColor,
    isColormapGamma,
    isNumSteps,
    isSupportedFrameScaling,
    NUM_TEXTURE_COLOR_MAPS,
    type QuantileValues,
    sanitizeScalingParameter,
    scaleValueInverse,
    SUPPORTED_SCALING_TYPES
} from "utilities";

/** The lowest and the highest value of the pixels of a histogram */
function getHistogramRange(histogram: CARTA.Histogram.$Properties | null | undefined): {min: number; max: number} | undefined {
    if (histogram?.firstBinCenter == null || histogram.binWidth == null || !histogram.bins) {
        return undefined;
    }
    const min = histogram.firstBinCenter - 0.5 * histogram.binWidth;
    return {min, max: min + histogram.bins.length * histogram.binWidth};
}

export class RenderConfigStore implements ConfigurableStore<WorkspaceRenderConfig> {
    public static readonly SCALING_TYPES = SUPPORTED_SCALING_TYPES;

    public static readonly CUSTOM_COLOR_MAP_INDEX = -1;
    public static readonly COLOR_MAPS_CUSTOM = "custom";

    public static readonly PERCENTILE_RANKS = [90, 95, 99, 99.5, 99.9, 99.95, 99.99, 100];

    /* eslint-disable @typescript-eslint/naming-convention */
    public static get BIAS_MIN(): number {
        return AppStore.Instance.preferenceStore.getMinConstraint(PreferenceKeys.RENDER_CONFIG_BIAS) ?? -1;
    }
    public static get BIAS_MAX(): number {
        return AppStore.Instance.preferenceStore.getMaxConstraint(PreferenceKeys.RENDER_CONFIG_BIAS) ?? 1;
    }
    public static get CONTRAST_MIN(): number {
        return AppStore.Instance.preferenceStore.getMinConstraint(PreferenceKeys.RENDER_CONFIG_CONTRAST) ?? 0;
    }
    public static get CONTRAST_MAX(): number {
        return AppStore.Instance.preferenceStore.getMaxConstraint(PreferenceKeys.RENDER_CONFIG_CONTRAST) ?? 2;
    }
    /* eslint-enable @typescript-eslint/naming-convention */

    @observable scaling: FrameScaling;
    @observable colorMapIndex: number = 0;
    /** The rule that chooses the scaling and the clip range. Null for a percentile or a custom range */
    @observable clipRule: ClipRule | null = null;
    /** Whether the rule still has to be applied to the shown plane */
    @observable isClipRulePending = false;
    @observable bias: number = 0;
    @observable contrast: number = 1;
    @observable gamma: number;
    @observable alphaLog: number;
    @observable alphaPower: number;
    @observable alphaSinh: number;
    @observable alphaAsinh: number;
    @observable isInverted: boolean = false;
    /** The number of steps, or 0 for a smooth colormap */
    @observable numSteps: number = 0;
    @observable cubeHistogram: CARTA.Histogram.$Properties | null = null;
    /** The region whose pixels the clip range is chosen from, or null for the image */
    @observable clipRegionId: number | null = null;
    @observable.ref clipRegionHistogram: HistogramWithQuartiles | null = null;
    @observable isUsingCubeHistogram: boolean = false;
    @observable isUsingCubeHistogramContours: boolean = false;
    @observable cubeHistogramProgress: number = 0;
    /** Whether the cube histogram was requested after it was last cleared. Without a request, its progress means nothing. */
    @observable isCubeHistogramRequested: boolean = false;
    /** Whether the last request for the cube histogram failed */
    @observable hasCubeHistogramFailed: boolean = false;
    @observable selectedPercentile: number[];
    @observable stokesIndex: number = 0;
    @observable scaleMin: number[];
    @observable scaleMax: number[];
    @observable isVisible: boolean = true;
    @observable previewHistogramMax: number | null = null;
    @observable previewHistogramMin: number | null = null;
    @observable customColormapHexEnd: string;
    @observable customColormapHexStart: string;
    /** The color halfway, or empty for two colors */
    @observable customColormapHexMiddle: string;
    @observable customColormapGamma: number;
    /** The name of the custom colormap in the list of the user. A workspace does not save it. */
    @observable customColormapName: string | undefined = undefined;
    /** True while a restore waits for the cube histogram. Then the partial results do not change the saved range. */
    private isAwaitingCompleteCubeHistogram = false;
    /** The polarizations whose range comes from the rule. The others show the percentile until the rule is applied. */
    private readonly clippedByRule = new Set<number>();
    /** What the user had before the rule. Undefined if the image was opened with a rule. */
    private beforeClipRule: Pick<RenderConfigStore, "scaling" | "alphaAsinh" | "selectedPercentile" | "scaleMin" | "scaleMax"> | undefined;

    private frame: FrameStore;

    constructor(
        readonly preference: PreferenceStore,
        frame: FrameStore
    ) {
        this.frame = frame;
        const stokesLength = this.frame.polarizations.length !== 0 ? this.frame.polarizations.length : 1;
        const percentile = preference.percentile;
        this.selectedPercentile = new Array<number>(stokesLength).fill(percentile);
        // The image of a PV preview is not in the backend, so it has no quantiles for a rule.
        this.clipRule = frame.frameInfo?.preview ? null : (preference.clipRule ?? null);
        this.isClipRulePending = !!this.clipRule;
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, preference.scalingAlphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, preference.scalingAlphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, preference.scalingAlphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, preference.scalingAlphaAsinh);
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, preference.scalingGamma);
        this.scaling = preference.scaling;
        this.setColorMap(preference.colormap);
        this.isInverted = preference.isColormapInverted;
        this.scaleMin = new Array<number>(stokesLength).fill(0);
        this.scaleMax = new Array<number>(stokesLength).fill(1);
        this.customColormapHexEnd = preference.colormapHex;
        this.customColormapHexStart = preference.colormapHexStart;
        this.customColormapHexMiddle = preference.colormapHexMiddle;
        this.customColormapGamma = preference.colormapGamma;
        makeObservable(this);
    }

    public static isScalingValid(scaling: FrameScaling): boolean {
        return isSupportedFrameScaling(scaling);
    }

    public static isColormapValid(colormap: string): boolean {
        return COLOR_MAPS_SELECTED.includes(colormap);
    }

    public static isPercentileValid(percentile: number): boolean {
        return RenderConfigStore.PERCENTILE_RANKS.includes(percentile);
    }

    @computed get alpha(): number {
        switch (this.scaling) {
            case FrameScaling.LOG:
                return this.alphaLog;
            case FrameScaling.POWER:
                return this.alphaPower;
            case FrameScaling.SINH:
                return this.alphaSinh;
            case FrameScaling.ASINH:
                return this.alphaAsinh;
            default:
                return this.alphaLog;
        }
    }

    getScalingParameter(scaling: FrameScaling): number {
        switch (scaling) {
            case FrameScaling.GAMMA:
                return this.gamma;
            case FrameScaling.POWER:
                return this.alphaPower;
            case FrameScaling.SINH:
                return this.alphaSinh;
            case FrameScaling.ASINH:
                return this.alphaAsinh;
            default:
                return this.alphaLog;
        }
    }

    @computed get colorMap() {
        if (this.colorMapIndex >= 0 && this.colorMapIndex < COLOR_MAPS_ALL.length) {
            return COLOR_MAPS_ALL[this.colorMapIndex];
        } else if (this.colorMapIndex === RenderConfigStore.CUSTOM_COLOR_MAP_INDEX) {
            return RenderConfigStore.COLOR_MAPS_CUSTOM;
        } else {
            return "Unknown";
        }
    }

    @computed get customColormap(): CustomColormap {
        return {name: this.customColormapName, start: this.customColormapHexStart, middle: this.customColormapHexMiddle, end: this.customColormapHexEnd, gamma: this.customColormapGamma};
    }

    @computed get customColorGradient() {
        return getCustomColors(this.customColormap);
    }

    /** The colormap with its settings. It has the colors of the custom colormap also when the image uses another one. */
    @computed get colormapStyle(): ColormapStyle {
        return {colormap: this.colorMap, inverted: this.isInverted, numSteps: this.numSteps, custom: this.customColormap};
    }

    @computed get colorscaleArray() {
        let colorsForValues: {color: Uint8ClampedArray; size: number} | undefined;
        if (this.colorMapIndex === RenderConfigStore.CUSTOM_COLOR_MAP_INDEX) {
            colorsForValues = this.customColorGradient;
        } else if (this.colorMapIndex >= NUM_TEXTURE_COLOR_MAPS && this.colorMapIndex < COLOR_MAPS_ALL.length) {
            const monoColorHex = this.monoColormapHex;
            if (monoColorHex) {
                colorsForValues = getCustomColors({start: "#000000", end: monoColorHex});
            }
        } else if (this.colorMapIndex >= 0) {
            colorsForValues = getColorsForValues(this.colorMap);
        }
        if (!colorsForValues) {
            return [];
        }
        const indexArray = Array.from(Array(colorsForValues.size).keys()).map(x => (this.isInverted ? 1 - x / colorsForValues.size : x / colorsForValues.size));
        const scaledArray = indexArray.map(x => 1.0 - scaleValueInverse(x, this.scaling, this.alpha, this.gamma, this.bias, this.contrast, AppStore.Instance?.imageViewConfigStore?.shouldUseSmoothedBiasContrast));
        const {color: colors, size} = colorsForValues;
        const rbgString = (step: number): string => {
            const index = Math.round(getSteppedPosition(step / size, this.numSteps, step / (size - 1)) * (size - 1)) * 4;
            return `rgb(${colors[index]}, ${colors[index + 1]}, ${colors[index + 2]}, ${colors[index + 3]})`;
        };

        // Fix: Explicitly type colorscale as (number | string)[]
        const colorscale: (number | string)[] = [];
        if (this.contrast === 0) {
            for (let i = 0; i < colorsForValues.size; i++) {
                if (scaledArray[i] === (this.isInverted ? 1 : 0)) {
                    return [0, rbgString(i), 1, rbgString(i)];
                }
            }
            return [0, rbgString(colorsForValues.size - 1), 1, rbgString(colorsForValues.size - 1)];
        } else if (Math.min(...scaledArray) === 1) {
            const color = this.isInverted ? rbgString(0) : rbgString(colorsForValues.size - 1);
            return [0, color, 1, color];
        } else if (Math.max(...scaledArray) === 0) {
            const color = this.isInverted ? rbgString(colorsForValues.size - 1) : rbgString(0);
            return [0, color, 1, color];
        } else {
            for (let i = 0; i < colorsForValues.size; i++) {
                if (scaledArray[i + 1] !== scaledArray[i]) {
                    colorscale.push(scaledArray[i], rbgString(i));
                }
                if (scaledArray[i] === (this.isInverted ? 1 : 0)) {
                    break;
                }
            }
            return colorscale;
        }
    }

    @computed get scalingName() {
        const scalingType = SUPPORTED_SCALING_TYPES.get(this.scaling);
        if (scalingType) {
            return scalingType;
        } else {
            return "Unknown";
        }
    }

    @computed get histogram() {
        if (this.isUsingCubeHistogram && this.cubeHistogram) {
            return this.cubeHistogram;
        } else {
            return this.frame.shown?.histogram;
        }
    }

    /** Whether the clip range is chosen for the shown channel. It is not for a custom range, and for the range of the cube. */
    @computed get isRangeOfChannel(): boolean {
        return !this.isUsingCubeHistogram && (this.clipRule !== null || this.selectedPercentileVal > 0);
    }

    /** Whether the clip rule needs the quartiles of each new channel of the image. */
    @computed get shouldAskForQuartiles(): boolean {
        return this.clipRule !== null && !this.isUsingCubeHistogram && this.clipRegionId === null;
    }

    /** What the clip range is chosen from. The histogram of the image is used until that of the region is there. */
    @computed get clipHistogram() {
        return this.clipRegionHistogram ?? this.histogram;
    }

    @computed get contourHistogram() {
        if (this.isUsingCubeHistogramContours && this.cubeHistogram) {
            return this.cubeHistogram;
        } else {
            return this.frame.shown?.histogram;
        }
    }

    @computed get scaleMinVal() {
        return this.previewHistogramMin !== null ? Math.max(this.previewHistogramMin, this.scaleMin[this.stokesIndex]) : this.scaleMin[this.stokesIndex];
    }

    @computed get scaleMaxVal() {
        return this.previewHistogramMax !== null ? Math.min(this.previewHistogramMax, this.scaleMax[this.stokesIndex]) : this.scaleMax[this.stokesIndex];
    }

    @computed get selectedPercentileVal() {
        return this.selectedPercentile[this.stokesIndex];
    }

    /** Uses the preferences for the clip range again. */
    @action resetClip = () => {
        this.setPercentileRank(this.preference.percentile);
        if (this.preference.clipRule) {
            this.setClipRule(this.preference.clipRule);
        }
    };

    /** Chooses the scaling and the clip range by a rule, also for the next planes, until the user changes one of them. `ClipRuleApplier` asks for the quantiles. */
    @action setClipRule = (rule: ClipRule) => {
        if (!this.clipRule) {
            const {scaling, alphaAsinh, selectedPercentile, scaleMin, scaleMax} = this;
            this.beforeClipRule = {scaling, alphaAsinh, selectedPercentile: selectedPercentile.slice(), scaleMin: scaleMin.slice(), scaleMax: scaleMax.slice()};
        }
        this.clipRule = rule;
        this.isClipRulePending = true;
    };

    /** Goes back to the scaling and the clip range from before the rule. An image that was opened with a rule gets the scaling of the preferences and its percentile. */
    @action undoClipRule = () => {
        if (!this.clipRule) {
            return;
        }
        this.clipRule = null;
        this.isClipRulePending = false;
        const {scaling, scalingAlphaAsinh} = this.preference;
        Object.assign(this, this.beforeClipRule ?? {scaling, alphaAsinh: sanitizeScalingParameter(FrameScaling.ASINH, scalingAlphaAsinh, this.alphaAsinh)});
        this.applyPercentile();
        this.updateSiblings();
    };

    /** The rule must be applied again, because the image shows another plane or histogram. */
    @action markClipRulePending = () => {
        this.isClipRulePending = this.clipRule !== null;
    };

    /** The rule has nothing to choose a range from, such as in a region without pixels. */
    @action keepClipRange = () => {
        this.isClipRulePending = false;
    };

    /**
     * Applies the rule to the shown plane.
     *
     * @param quantiles - Undefined if there are none. Then the image keeps its percentile, as for a plane without noise.
     */
    @action applyClipRule = (quantiles: Pick<QuantileValues, "median" | "q1"> | undefined) => {
        if (!this.clipRule) {
            return;
        }
        this.isClipRulePending = false;
        const range = getHistogramRange(this.clipHistogram);
        const clip = quantiles && range ? getClipByRule(this.clipRule, {...quantiles, ...range}) : undefined;
        if (!clip) {
            this.clippedByRule.delete(this.stokesIndex);
            this.applyPercentile();
            return;
        }
        this.clippedByRule.add(this.stokesIndex);
        this.scaling = clip.scaling;
        if (clip.alpha !== undefined) {
            this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, clip.alpha, this.alphaAsinh);
        }
        this.scaleMin[this.stokesIndex] = clip.min;
        this.scaleMax[this.stokesIndex] = clip.max;
        this.updateSiblings();
    };

    /** The user has changed what the rule had chosen. The range stays as it is. */
    private endClipRule() {
        if (this.clipRule) {
            this.clipRule = null;
            this.isClipRulePending = false;
            this.selectedPercentile[this.stokesIndex] = -1;
        }
    }

    /** Clips to the selected percentile, unless the range is a custom one or that of a rule. */
    private applyPercentile() {
        const rank = this.selectedPercentile[this.stokesIndex];
        if (rank > 0 && !(this.clipRule && this.clippedByRule.has(this.stokesIndex))) {
            this.clipToPercentile(rank);
        }
    }

    /**
     * Set the polarization index for the histogram.
     *
     * @param val - The polarization index from 0 to maximum 8 (depending on data).
     */
    @action setStokesIndex = (val: number) => {
        const old = this.stokesIndex;
        this.stokesIndex = val;
        // Matched images share one range. So a matched image takes its range along, and does not go back to one from before the match.
        if (val !== old && this.frame?.renderConfigSiblings?.length) {
            this.scaleMin[val] = this.scaleMin[old];
            this.scaleMax[val] = this.scaleMax[old];
            this.selectedPercentile[val] = this.selectedPercentile[old];
            if (this.clippedByRule.has(old)) {
                this.clippedByRule.add(val);
            }
        }
    };

    /**
     * Use cube data instead of per channel data for the histogram.
     *
     * @param isUsingCubeHistogram - True for using the cube data.
     */
    @action setUseCubeHistogram = (isUsingCubeHistogram: boolean) => {
        if (isUsingCubeHistogram !== this.isUsingCubeHistogram) {
            this.isUsingCubeHistogram = isUsingCubeHistogram;
            if (isUsingCubeHistogram) {
                this.clipRegionId = null;
                this.clipRegionHistogram = null;
            }
            this.applyPercentile();
        }
    };

    /**
     * Use cube data instead of per channel data for the contour.
     *
     * @param isUsingCubeHistogramContours - True for using the cube data.
     */
    @action setUseCubeHistogramContours = (isUsingCubeHistogramContours: boolean) => {
        this.isUsingCubeHistogramContours = isUsingCubeHistogramContours;
    };

    @computed get histogramMin() {
        return getHistogramRange(this.histogram)?.min;
    }

    @computed get histogramMax() {
        return getHistogramRange(this.histogram)?.max;
    }

    /**
     * Chooses the clip range from the pixels of a region of the shown channel, or of the whole image. It follows the region, unless the range
     * is a custom one. `ClipRegionFollower` gives the histograms.
     *
     * @param regionId - A closed region, or null for the image
     * @param shouldKeepCustomRange - A workspace restores the region and the custom range together.
     */
    @action setClipRegion = (regionId: number | null, shouldKeepCustomRange: boolean = false) => {
        if (regionId === this.clipRegionId) {
            return;
        }
        this.clipRegionId = regionId;
        this.clipRegionHistogram = null;
        if (regionId === null) {
            this.applyPercentile();
            return;
        }
        this.isUsingCubeHistogram = false;
        // The user wants another range than the custom one.
        if (!shouldKeepCustomRange && !this.clipRule && this.selectedPercentile[this.stokesIndex] < 0) {
            this.resetClip();
        }
    };

    /** The region has another ID, because matching has copied it to the reference or back. */
    @action followClipRegion = (regionId: number) => {
        this.clipRegionId = regionId;
    };

    @action setClipRegionHistogram = (histogram: HistogramWithQuartiles) => {
        this.clipRegionHistogram = histogram;
        this.applyPercentile();
    };

    /** The region does not exist any more. The range stays as it is. */
    @action endClipRegion = () => {
        this.clipRegionId = null;
        this.clipRegionHistogram = null;
        this.endClipRule();
        this.selectedPercentile[this.stokesIndex] = -1;
    };

    /**
     * Set the included histogram fraction for the colormap.
     *
     * @param rank - A value between 0 and 100.
     * @returns A boolean for the checking purpose.
     */
    @action setPercentileRank = (rank: number) => {
        this.clipRule = null;
        this.isClipRulePending = false;
        this.selectedPercentile[this.stokesIndex] = rank;
        return this.clipToPercentile(rank);
    };

    private clipToPercentile(rank: number): boolean {
        // Find max and min if the rank is 100%
        if (rank === 100) {
            const range = getHistogramRange(this.clipHistogram);
            if (range) {
                this.scaleMin[this.stokesIndex] = range.min;
                this.scaleMax[this.stokesIndex] = range.max;
            }
            this.updateSiblings();
            return true;
        }

        if (rank < 0 || rank > 100) {
            return false;
        }

        const rankComplement = 100 - rank;
        if (!this.clipHistogram) {
            return false;
        }
        const percentiles = getPercentiles(this.clipHistogram, [rankComplement, rank]);
        if (percentiles.length === 2) {
            this.scaleMin[this.stokesIndex] = percentiles[0];
            this.scaleMax[this.stokesIndex] = percentiles[1];
            this.updateSiblings();
            return true;
        } else {
            return false;
        }
    }

    /** Moves the clip range to the histogram of a new plane, if the range belongs to it. */
    @action applyChannelHistogram() {
        if (this.frame.shown?.histogram && !this.isUsingCubeHistogram && this.clipRegionId === null) {
            this.applyPercentile();
        }
    }

    @action updateCubeHistogram = (histogram: CARTA.Histogram.$Properties | null, progress: number) => {
        this.cubeHistogram = histogram;
        this.cubeHistogramProgress = progress;
        if (!histogram) {
            this.isCubeHistogramRequested = false;
        }
        if (this.isAwaitingCompleteCubeHistogram) {
            if (progress < 1) {
                return;
            }
            this.isAwaitingCompleteCubeHistogram = false;
        }
        if (this.isUsingCubeHistogram) {
            this.applyPercentile();
        }
    };

    /**
     * Set minimum and maximum values of the scaling.
     *
     * @param minVal - The minimum scaling value.
     * @param maxVal - The maximum scaling value.
     */
    @action setCustomScale = (minVal: number, maxVal: number) => {
        this.endClipRule();
        this.scaleMin[this.stokesIndex] = minVal;
        this.scaleMax[this.stokesIndex] = maxVal;

        this.selectedPercentile[this.stokesIndex] = -1;
        this.updateSiblings();
    };

    /**
     * Set index of the colormap.
     *
     * @param index - The colormap index between -1 and array {@link COLOR_MAPS_ALL} size. The index -1 is the custom color.
     */
    @action setColorMapIndex = (index: number) => {
        this.colorMapIndex = clamp(index, -1, COLOR_MAPS_ALL.length - 1);
        this.updateSiblings();
    };

    /**
     * Set the colormap.
     *
     * @param colormap - The colormap name in {@link COLOR_MAPS_ALL}.
     */
    @action setColorMap = (colormap: string) => {
        const index = COLOR_MAPS_ALL.indexOf(colormap);
        if (colormap === RenderConfigStore.COLOR_MAPS_CUSTOM) {
            this.setColorMapIndex(RenderConfigStore.CUSTOM_COLOR_MAP_INDEX);
        } else if (index >= 0 && index < COLOR_MAPS_ALL.length) {
            this.setColorMapIndex(index);
        }
    };

    /**
     * Set Hex to generate the custom colormap.
     *
     * @param colorHex - The Hex string.
     */
    @action setCustomHexEnd = (colorHex: string) => {
        this.customColormapHexEnd = colorHex;
        this.customColormapName = undefined;
        this.updateSiblings();
    };

    /**
     * Set starting Hex to generate the custom colormap. The default color is black.
     *
     * @param colorHex - The Hex string.
     */
    @action setCustomHexStart = (colorHex: string) => {
        this.customColormapHexStart = colorHex;
        this.customColormapName = undefined;
        this.updateSiblings();
    };

    @action setCustomColormap = ({name, start, middle = "", end, gamma = 1}: CustomColormap) => {
        this.customColormapName = name;
        this.customColormapHexStart = start;
        this.customColormapHexMiddle = middle;
        this.customColormapHexEnd = end;
        this.customColormapGamma = isColormapGamma(gamma) ? gamma : 1;
        this.updateSiblings();
    };

    /** Sets the colormap with all its settings. The colors of the custom colormap stay if the style has none. */
    @action setColormapStyle = ({colormap, inverted: isInverted = false, numSteps = 0, custom}: ColormapStyle) => {
        this.isInverted = isInverted;
        this.numSteps = isNumSteps(numSteps) ? numSteps : 0;
        if (custom) {
            this.setCustomColormap(custom);
        }
        this.setColorMap(colormap);
    };

    @computed get monoColormapHex() {
        return COLOR_MAPS_MONO.get(COLOR_MAPS_ALL[this.colorMapIndex]);
    }

    /**
     * Set the colormap scaling type.
     *
     * @param newScaling - The colormap scaling type in {@link SUPPORTED_SCALING_TYPES}.
     */
    @action setScaling = (newScaling: FrameScaling) => {
        if (SUPPORTED_SCALING_TYPES.has(newScaling)) {
            this.endClipRule();
            this.previewScaling(newScaling);
        }
    };

    /** Shows a scaling for a moment, such as while the pointer is over it in the menu. The rule for the clip range stays. */
    @action previewScaling = (newScaling: FrameScaling) => {
        this.scaling = newScaling;
        this.updateSiblings();
    };

    /**
     * Set the gamma value for the scaling type Gamma.
     *
     * @param gamma - The gamma value of the scaling type Gamma.
     */
    @action setGamma = (gamma: number) => {
        this.setScalingParameter(FrameScaling.GAMMA, gamma);
    };

    /**
     * Set the alpha value for the current scaling type.
     *
     * @param alpha - The alpha value.
     */
    @action setAlpha = (alpha: number) => {
        this.setScalingParameter(this.scaling, alpha);
    };

    @action setScalingParameter = (scaling: FrameScaling, value: number) => {
        if (!Number.isFinite(value)) {
            return;
        }

        if (scaling === this.scaling) {
            this.endClipRule();
        }
        const sanitizedValue = sanitizeScalingParameter(scaling, value);
        switch (scaling) {
            case FrameScaling.GAMMA:
                this.gamma = sanitizedValue;
                break;
            case FrameScaling.LOG:
                this.alphaLog = sanitizedValue;
                break;
            case FrameScaling.POWER:
                this.alphaPower = sanitizedValue;
                break;
            case FrameScaling.SINH:
                this.alphaSinh = sanitizedValue;
                break;
            case FrameScaling.ASINH:
                this.alphaAsinh = sanitizedValue;
                break;
            default:
                return;
        }
        this.updateSiblings();
    };

    /**
     * Set the bias value.
     *
     * @param bias - The bias value of the colormap.
     */
    @action setBias = (bias: number) => {
        this.bias = bias;
        this.updateSiblings();
    };

    /**
     * Set the bias to be default value 0.
     */
    @action resetBias = () => {
        this.bias = 0;
        this.updateSiblings();
    };

    /**
     * Set the contrast value.
     *
     * @param contrast - The contrast value of the colormap.
     */
    @action setContrast = (contrast: number) => {
        this.contrast = contrast;
        this.updateSiblings();
    };

    /**
     * Set bias and contrast together.
     *
     * @param bias - The bias value of the colormap.
     * @param contrast - The contrast value of the colormap.
     */
    @action setBiasContrast = (bias: number, contrast: number) => {
        this.bias = bias;
        this.contrast = contrast;
        this.updateSiblings();
    };

    /**
     * Set the contrast to be default value 1.
     */
    @action resetContrast = () => {
        this.contrast = 1;
        this.updateSiblings();
    };

    /**
     * Invert the colormap.
     *
     * @param isInverted - True for inverting colormap.
     */
    @action setInverted = (isInverted: boolean) => {
        this.isInverted = isInverted;
        this.updateSiblings();
    };

    /**
     * Divides the colormap into steps.
     *
     * @param numSteps - From 2 to {@link MAX_NUM_STEPS}. Any other number makes the colormap smooth.
     */
    @action setNumSteps = (numSteps: number) => {
        this.numSteps = isNumSteps(numSteps) ? numSteps : 0;
        this.updateSiblings();
    };

    @action setVisible = (isVisible: boolean) => {
        this.isVisible = isVisible;
    };

    /**
     * Set the upper boundary of the histogram in the preview image.
     *
     * @param histogramMax - The upper cut of the histogram.
     */
    @action setPreviewHistogramMax = (histogramMax: number | null) => {
        this.previewHistogramMax = histogramMax;
    };

    /**
     * Set the lower boundary of the histogram in the preview image.
     *
     * @param histogramMin - The lower cut of the histogram.
     */
    @action setPreviewHistogramMin = (histogramMin: number | null) => {
        this.previewHistogramMin = histogramMin;
    };

    @action toggleVisibility = () => {
        this.isVisible = !this.isVisible;
    };

    @action updateSiblings = () => {
        const siblings = this.frame?.renderConfigSiblings;
        if (siblings) {
            for (const frame of siblings) {
                frame.renderConfig?.updateFrom(this);
            }
        }
    };

    /**
     * Takes the settings of a matched image.
     *
     * @param reference - The image that both are matched to. A range goes through its unit, so that all matched images agree also when their beams differ.
     */
    @action updateFrom = (other: RenderConfigStore, reference: FrameStore = this.frame.rasterScalingReference ?? this.frame) => {
        this.scaling = other.scaling;
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, other.alphaLog, this.alphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, other.alphaPower, this.alphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, other.alphaSinh, this.alphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, other.alphaAsinh, this.alphaAsinh);
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, other.gamma, this.gamma);
        this.bias = other.bias;
        this.contrast = other.contrast;
        const factorOf = (frame: FrameStore) => (frame === reference ? 1 : frame.getIntensityFactorFrom(reference));
        const [factor, otherFactor] = [factorOf(this.frame), factorOf(other.frame)];
        // Without a factor, such as in a channel without a beam, the range stays.
        if (factor && otherFactor) {
            this.scaleMin[this.stokesIndex] = (other.scaleMinVal * factor) / otherFactor;
            this.scaleMax[this.stokesIndex] = (other.scaleMaxVal * factor) / otherFactor;
        }
        this.clipRule = null;
        this.isClipRulePending = false;
        this.selectedPercentile[this.stokesIndex] = -1;
        this.colorMapIndex = other.colorMapIndex;
        this.customColormapHexEnd = other.customColormapHexEnd;
        this.customColormapHexStart = other.customColormapHexStart;
        this.customColormapHexMiddle = other.customColormapHexMiddle;
        this.customColormapGamma = other.customColormapGamma;
        this.customColormapName = other.customColormapName;
        this.isInverted = other.isInverted;
        this.numSteps = other.numSteps;
    };

    @action applyConfig = (config: WorkspaceRenderConfig) => {
        if (isSupportedFrameScaling(config.scaling)) {
            this.scaling = config.scaling;
        }
        if (config.colorMap) {
            this.setColorMap(config.colorMap);
        }
        this.customColormapHexStart = isColor(config.customColormapHexStart) ? config.customColormapHexStart : this.customColormapHexStart;
        this.customColormapHexEnd = isColor(config.customColormapHexEnd) ? config.customColormapHexEnd : this.customColormapHexEnd;
        this.customColormapName = undefined;
        // A workspace leaves these out for a colormap of two colors with normal midtones.
        this.customColormapHexMiddle = isColor(config.customColormapHexMiddle) ? config.customColormapHexMiddle : "";
        this.customColormapGamma = isColormapGamma(config.customColormapGamma) ? config.customColormapGamma : 1;
        this.bias = config.bias ?? this.bias;
        this.contrast = config.contrast ?? this.contrast;
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, config.gamma ?? this.gamma, this.gamma);
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, config.alphaLog ?? this.alphaLog, this.alphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, config.alphaPower ?? this.alphaPower, this.alphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, config.alphaSinh ?? this.alphaSinh, this.alphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, config.alphaAsinh ?? this.alphaAsinh, this.alphaAsinh);
        this.isInverted = config.inverted ?? this.isInverted;
        this.numSteps = isNumSteps(config.numSteps) ? config.numSteps : 0;
        this.isVisible = config.visible ?? this.isVisible;
        // Another image can have another number of polarizations. Those without a saved range keep that of a new image.
        const savedOrOwn = (saved: number[] | undefined, own: number[]) => own.map((value, stokesIndex) => saved?.[stokesIndex] ?? value);
        this.scaleMin = savedOrOwn(config.scaleMin, this.scaleMin);
        this.scaleMax = savedOrOwn(config.scaleMax, this.scaleMax);
        this.selectedPercentile = savedOrOwn(config.selectedPercentile, this.selectedPercentile);
        this.clipRule = isClipRule(config.clipRule) && !this.frame.frameInfo?.preview ? config.clipRule : null;
        this.isClipRulePending = !!this.clipRule;
        this.beforeClipRule = undefined;
        this.clippedByRule.clear();
        if (this.clipRule) {
            // Keep the saved ranges until the rule is applied again.
            this.scaleMin.forEach((_, stokesIndex) => this.clippedByRule.add(stokesIndex));
        }
        // Set these values as saved, without asking the backend for anything. The restore asks for the cube histogram itself.
        this.isUsingCubeHistogram = config.useCubeHistogram ?? false;
        // The restore sets the region when it has made the regions.
        this.clipRegionId = null;
        this.clipRegionHistogram = null;
        this.isUsingCubeHistogramContours = config.useCubeHistogramContours ?? false;
        this.updateSiblings();
    };

    /** Record that the cube histogram has been asked for. */
    @action markCubeHistogramRequested = () => {
        this.isCubeHistogramRequested = true;
        this.hasCubeHistogramFailed = false;
    };

    @action setCubeHistogramProgress = (progress: number) => {
        this.cubeHistogramProgress = progress;
    };

    /** The cube histogram does not come. Use that of the channel, except in a workspace restore, which decides itself. */
    @action failCubeHistogram = () => {
        this.hasCubeHistogramFailed = true;
        this.isCubeHistogramRequested = false;
        this.cubeHistogram = null;
        this.cubeHistogramProgress = 0;
        this.isUsingCubeHistogramContours = false;
        if (!this.isAwaitingCompleteCubeHistogram) {
            this.setUseCubeHistogram(false);
        }
    };

    /**
     * Keep the range as it is until the cube histogram is complete. Then take the percentile from the
     * histogram.
     *
     * A restore calls this because the range that it applied is already the range that the cube
     * histogram will give.
     */
    @action awaitCompleteCubeHistogram = () => {
        this.isAwaitingCompleteCubeHistogram = true;
    };

    /**
     * Stop waiting for the cube histogram, and keep the range as a custom range. Then the range no
     * longer follows a histogram that will not come.
     *
     * @param stokesIndex - The polarization whose range is kept. This is the Stokes of the image. The
     * store learns the Stokes only when a channel histogram arrives, so for an image that was not in
     * view, the store may still have another Stokes.
     */
    @action keepRangeWithoutCubeHistogram = (stokesIndex: number = this.stokesIndex) => {
        this.isAwaitingCompleteCubeHistogram = false;
        this.isUsingCubeHistogram = false;
        this.clipRule = null;
        this.isClipRulePending = false;
        if (this.selectedPercentile[stokesIndex] > 0) {
            this.selectedPercentile[stokesIndex] = -1;
        }
    };

    public toConfig = (): WorkspaceRenderConfig => {
        return {
            scaling: this.scaling,
            colorMap: this.colorMap,
            customColormapHexStart: this.customColormapHexStart,
            customColormapHexEnd: this.customColormapHexEnd,
            customColormapHexMiddle: this.customColormapHexMiddle || undefined,
            customColormapGamma: this.customColormapGamma === 1 ? undefined : this.customColormapGamma,
            bias: this.bias,
            contrast: this.contrast,
            gamma: this.gamma,
            alphaLog: this.alphaLog,
            alphaPower: this.alphaPower,
            alphaSinh: this.alphaSinh,
            alphaAsinh: this.alphaAsinh,
            inverted: this.isInverted,
            numSteps: this.numSteps || undefined,
            useCubeHistogram: this.isUsingCubeHistogram,
            useCubeHistogramContours: this.isUsingCubeHistogramContours,
            selectedPercentile: this.selectedPercentile,
            clipRule: this.clipRule ?? undefined,
            clipRegionId: this.clipRegionId ?? undefined,
            scaleMin: this.scaleMin,
            scaleMax: this.scaleMax,
            visible: this.isVisible
        };
    };
}
