import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";
import type {ConfigurableStore, WorkspaceRenderConfig} from "models";

import {FrameScaling, PreferenceKeys} from "enums";
import {AppStore, type PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {
    type AutoScalingKind,
    clamp,
    COLOR_MAPS_ALL,
    COLOR_MAPS_MONO,
    COLOR_MAPS_SELECTED,
    getAutoScaling,
    getBackground,
    getColorsForValues,
    getColorsFromHex,
    getPercentiles,
    type HistogramRange,
    isSupportedFrameScaling,
    type NoiseCurve,
    type NoiseEstimate,
    NoiseEstimator,
    reduceNoiseInverse,
    sanitizeNoiseReduction,
    sanitizeScalingParameter,
    scaleValueInverse,
    SUPPORTED_SCALING_TYPES
} from "utilities";

/** A finer channel histogram that measuring the noise needs from the backend. */
export interface NoiseHistogramRequest extends HistogramRange {
    channel: number;
}

function isSameRequest(a: NoiseHistogramRequest, b: NoiseHistogramRequest | null): boolean {
    return a.channel === b?.channel && a.numBins === b.numBins && a.min === b.min && a.max === b.max;
}

export class RenderConfigStore implements ConfigurableStore<WorkspaceRenderConfig> {
    public static readonly SCALING_TYPES = SUPPORTED_SCALING_TYPES;

    public static readonly CUSTOM_COLOR_MAP_INDEX = -1;
    public static readonly COLOR_MAPS_CUSTOM = "custom";
    public static readonly COLOR_MAPS_PANEL = "color_panel";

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
    @observable bias: number = 0;
    @observable contrast: number = 1;
    @observable gamma: number;
    @observable alphaLog: number;
    @observable alphaPower: number;
    @observable alphaSinh: number;
    @observable alphaAsinh: number;
    @observable isInverted: boolean = false;
    @observable channelHistogram: CARTA.Histogram.$Properties | undefined = undefined;
    @observable cubeHistogram: CARTA.Histogram.$Properties | null = null;
    @observable isUsingCubeHistogram: boolean = false;
    @observable isUsingCubeHistogramContours: boolean = false;
    @observable cubeHistogramProgress: number = 0;
    /** Whether the cube histogram was requested after it was last cleared. Without a request, its progress means nothing. */
    @observable isCubeHistogramRequested: boolean = false;
    @observable selectedPercentile: number[];
    @observable histChannel: number = 0;
    @observable stokesIndex: number = 0;
    @observable scaleMin: number[];
    @observable scaleMax: number[];
    @observable isVisible: boolean = true;
    @observable previewHistogramMax: number | null = null;
    @observable previewHistogramMin: number | null = null;
    @observable customColormapHexEnd: string;
    @observable customColormapHexStart: string;
    /** True while a restore waits for the cube histogram. Then the partial results do not change the saved range. */
    private isAwaitingCompleteCubeHistogram = false;
    /** Whether the scaling and the range are chosen from the histogram. Setting either by hand ends it. */
    @observable isAutoScaling: boolean = false;
    /** How strongly the contrast of the noise is reduced, in units of the noise. Zero is off. It changes only the rendering. */
    @observable noiseReduction: number;
    /** The background and the noise that the noise reduction uses, for each polarization. */
    private readonly renderedNoise = observable.map<number, {median: number; sigma: number}>({}, {deep: false});
    /** Whether the noise in use is from a matched image, which shares its range too. Then this image does not measure its own. */
    private isNoiseFromMatchedImage = false;
    /** The histogram that measuring the noise waits for. AppStore requests it with the histograms of the widgets. */
    @observable.ref noiseHistogramRequest: NoiseHistogramRequest | null = null;
    private noiseEstimator: NoiseEstimator | null = null;
    /** The noise of each polarization, or null when it cannot be measured. The other channels keep it. */
    private readonly noiseEstimates = new Map<number, NoiseEstimate | null>();
    /** What auto scaling found for each polarization. The other channels keep it, so that the scaling does not change between channels. */
    private readonly autoScalingKinds = new Map<number, AutoScalingKind | null>();
    /** The requests that the backend can still answer, also after they are no longer needed. */
    private sentNoiseHistogramRequests: NoiseHistogramRequest[] = [];

    private frame: FrameStore;

    constructor(
        readonly preference: PreferenceStore,
        frame: FrameStore
    ) {
        this.frame = frame;
        const stokesLength = this.frame.polarizations.length !== 0 ? this.frame.polarizations.length : 1;
        const percentile = preference.percentile;
        this.selectedPercentile = new Array<number>(stokesLength).fill(percentile);
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, preference.scalingAlphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, preference.scalingAlphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, preference.scalingAlphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, preference.scalingAlphaAsinh);
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, preference.scalingGamma);
        this.scaling = preference.scaling;
        this.isAutoScaling = preference.isAutoScaling ?? false;
        this.noiseReduction = sanitizeNoiseReduction(preference.noiseReduction);
        this.setColorMap(preference.colormap);
        this.isInverted = preference.isColormapInverted;
        this.scaleMin = new Array<number>(stokesLength).fill(0);
        this.scaleMax = new Array<number>(stokesLength).fill(1);
        this.customColormapHexEnd = preference.colormapHex;
        this.customColormapHexStart = preference.colormapHexStart;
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

    @computed get customColorGradient() {
        return getColorsFromHex(this.customColormapHexEnd, this.customColormapHexStart);
    }

    /** Where the noise reduction acts, as fractions of the range. Null when it is off or the noise is not known. */
    @computed.struct get noiseCurve(): NoiseCurve | null {
        const noise = this.renderedNoise.get(this.stokesIndex);
        const range = this.scaleMaxVal - this.scaleMinVal;
        if (!noise || !(this.noiseReduction > 0) || !(range > 0)) {
            return null;
        }
        return {center: (noise.median - this.scaleMinVal) / range, width: (this.noiseReduction * noise.sigma) / range};
    }

    @computed get colorscaleArray() {
        let colorsForValues: {color: Uint8ClampedArray; size: number} | undefined;
        if (this.colorMapIndex === RenderConfigStore.CUSTOM_COLOR_MAP_INDEX) {
            colorsForValues = this.customColorGradient;
        } else if (this.colorMapIndex >= 79 && this.colorMapIndex < COLOR_MAPS_ALL.length) {
            const monoColorHex = this.monoColormapHex;
            if (monoColorHex) {
                colorsForValues = getColorsFromHex(monoColorHex);
            }
        } else if (this.colorMapIndex >= 0) {
            colorsForValues = getColorsForValues(this.colorMap);
        }
        if (!colorsForValues) {
            return [];
        }
        const indexArray = Array.from(Array(colorsForValues.size).keys()).map(x => (this.isInverted ? 1 - x / colorsForValues.size : x / colorsForValues.size));
        const scaledArray = indexArray.map(x => {
            const position = scaleValueInverse(x, this.scaling, this.alpha, this.gamma, this.bias, this.contrast, AppStore.Instance?.imageViewConfigStore?.shouldUseSmoothedBiasContrast);
            return 1.0 - (this.noiseCurve ? clamp(reduceNoiseInverse(position, this.noiseCurve), 0, 1) : position);
        });
        const rbgString = (index: number): string => `rgb(${colorsForValues!.color[index * 4]}, ${colorsForValues!.color[index * 4 + 1]}, ${colorsForValues!.color[index * 4 + 2]}, ${colorsForValues!.color[index * 4 + 3]})`;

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
            return this.channelHistogram;
        }
    }

    @computed get contourHistogram() {
        if (this.isUsingCubeHistogramContours && this.cubeHistogram) {
            return this.cubeHistogram;
        } else {
            return this.channelHistogram;
        }
    }

    @computed get scaleMinVal() {
        return this.previewHistogramMin ? Math.max(this.previewHistogramMin, this.scaleMin[this.stokesIndex]) : this.scaleMin[this.stokesIndex];
    }

    @computed get scaleMaxVal() {
        return this.previewHistogramMax ? Math.min(this.previewHistogramMax, this.scaleMax[this.stokesIndex]) : this.scaleMax[this.stokesIndex];
    }

    @computed get selectedPercentileVal() {
        return this.selectedPercentile[this.stokesIndex];
    }

    /**
     * Set the channel number for the histogram.
     *
     * @param val - The channel number.
     */
    @action setHistChannel = (val: number) => {
        this.histChannel = val;
    };

    /**
     * Set the polarization index for the histogram.
     *
     * @param val - The polarization index from 0 to maximum 8 (depending on data).
     */
    @action setStokesIndex = (val: number) => {
        this.stokesIndex = val;
    };

    /**
     * Use cube data instead of per channel data for the histogram.
     *
     * @param isUsingCubeHistogram - True for using the cube data.
     */
    @action setUseCubeHistogram = (isUsingCubeHistogram: boolean) => {
        if (isUsingCubeHistogram !== this.isUsingCubeHistogram) {
            this.isUsingCubeHistogram = isUsingCubeHistogram;
            if (this.isAutoScaling) {
                this.updateNoise();
            } else if (this.selectedPercentile[this.stokesIndex] > 0) {
                this.setPercentileRank(this.selectedPercentile[this.stokesIndex]);
            }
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
        if (!this.histogram || this.histogram.firstBinCenter == null || this.histogram.binWidth == null) {
            return undefined;
        }
        return this.histogram.firstBinCenter - 0.5 * this.histogram.binWidth;
    }

    @computed get histogramMax() {
        if (!this.histogram || this.histogram.firstBinCenter == null || this.histogram.binWidth == null || !this.histogram.bins) {
            return undefined;
        }
        return this.histogram.firstBinCenter + (this.histogram.bins.length + 0.5) * this.histogram.binWidth;
    }

    /**
     * Set the included histogram fraction for the colormap. This ends auto scaling.
     *
     * @param rank - A value between 0 and 100.
     * @returns A boolean for the checking purpose.
     */
    @action setPercentileRank = (rank: number) => {
        this.endAutoScaling();
        this.selectedPercentile[this.stokesIndex] = rank;
        // Find max and min if the rank is 100%
        if (rank === 100) {
            if (this.histogramMin !== undefined) {
                this.scaleMin[this.stokesIndex] = this.histogramMin;
            }
            if (this.histogramMax !== undefined) {
                this.scaleMax[this.stokesIndex] = this.histogramMax;
            }
            this.updateSiblings();
            return true;
        }

        if (rank < 0 || rank > 100) {
            return false;
        }

        const rankComplement = 100 - rank;
        if (!this.histogram) {
            return false;
        }
        const percentiles = getPercentiles(this.histogram, [rankComplement, rank]);
        if (percentiles.length === 2) {
            this.scaleMin[this.stokesIndex] = percentiles[0];
            this.scaleMax[this.stokesIndex] = percentiles[1];
            this.updateSiblings();
            return true;
        } else {
            return false;
        }
    };

    @action updateChannelHistogram = (histogram: CARTA.Histogram.$Properties) => {
        this.channelHistogram = histogram;
        if (!this.isAutoScaling && this.selectedPercentile[this.stokesIndex] > 0 && !this.isUsingCubeHistogram) {
            this.setPercentileRank(this.selectedPercentile[this.stokesIndex]);
        }
        this.updateNoise();
    };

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
        if (this.isAutoScaling) {
            if (this.isUsingCubeHistogram && histogram) {
                this.updateNoise();
            }
        } else if (this.selectedPercentile[this.stokesIndex] > 0 && this.isUsingCubeHistogram) {
            this.setPercentileRank(this.selectedPercentile[this.stokesIndex]);
        }
    };

    /**
     * Choose the scaling and the clip range from the noise and the peak of the image.
     *
     * The range then follows the channel, as the range of a percentile does. The scaling stays as chosen until this is called again.
     */
    @action startAutoScaling = () => {
        this.isNoiseFromMatchedImage = false;
        this.endAutoScaling();
        this.clearNoise();
        this.isAutoScaling = true;
        this.updateNoise();
    };

    /**
     * Reduce the contrast of the noise. This changes only the rendering, not the data.
     *
     * @param strength - Values closer to the background than this many sigma lose most of their contrast. Zero turns it off.
     */
    @action setNoiseReduction = (strength: number) => {
        if (!Number.isFinite(strength)) {
            return;
        }
        this.noiseReduction = sanitizeNoiseReduction(strength);
        if (this.isNoiseFromMatchedImage && !this.renderedNoise.has(this.stokesIndex)) {
            this.isNoiseFromMatchedImage = false;
        }
        if (!this.isMeasuringNoise) {
            this.clearNoise();
        } else if (!this.noiseHistogramRequest) {
            this.updateNoise();
        }
        this.updateSiblings();
    };

    /** Set the range that the preferences give a new image. */
    @action applyDefaultRange = () => {
        if (this.preference.isAutoScaling) {
            this.startAutoScaling();
        } else {
            this.setPercentileRank(this.preference.percentile);
        }
    };

    /**
     * Take the answer to a request for a finer histogram.
     *
     * @param data - A histogram of the whole image from the backend.
     * @returns Whether measuring the noise requested this histogram. If so, it is not a histogram for a widget.
     */
    @action receiveNoiseHistogram = (data: CARTA.RegionHistogramData.$Properties): boolean => {
        const {config, channel, histograms} = data;
        if (!config?.fixedBounds || !config.fixedNumBins) {
            return false;
        }
        const answered: NoiseHistogramRequest = {channel: channel ?? 0, numBins: config.numBins ?? 0, min: config.bounds?.min ?? 0, max: config.bounds?.max ?? 0};
        if (!this.sentNoiseHistogramRequests.some(request => isSameRequest(request, answered))) {
            return false;
        }
        if (isSameRequest(answered, this.noiseHistogramRequest) && this.noiseEstimator && histograms) {
            this.noiseEstimator.addHistogram(histograms);
            this.continueNoiseEstimate();
        }
        return true;
    };

    /** Whether the noise of this image is needed, for auto scaling or for the noise reduction. */
    private get isMeasuringNoise(): boolean {
        return this.isAutoScaling || (this.noiseReduction > 0 && !this.isNoiseFromMatchedImage);
    }

    /** Measure the noise if it is not known yet, and update what depends on it for the histograms in use. */
    private updateNoise() {
        if (!this.isMeasuringNoise || !this.channelHistogram) {
            return;
        }
        if (this.noiseEstimates.has(this.stokesIndex)) {
            this.applyNoise();
            return;
        }
        // Always measure the noise in a channel. A finer histogram of the cube would read the whole cube again.
        this.noiseEstimator = new NoiseEstimator(this.channelHistogram);
        this.continueNoiseEstimate();
    }

    private continueNoiseEstimate() {
        const range = this.noiseEstimator?.nextRange;
        // The backend does not answer histogram requests for a PV preview.
        if (range && !this.frame.isPreview) {
            this.noiseHistogramRequest = {...range, channel: this.histChannel};
            if (!this.sentNoiseHistogramRequests.some(request => isSameRequest(request, this.noiseHistogramRequest))) {
                this.sentNoiseHistogramRequests.push(this.noiseHistogramRequest);
            }
            if (this.isAutoScaling) {
                // Show the image with a percentile range until the answer comes.
                this.applyAutoScaling(null);
            }
            return;
        }
        this.noiseEstimates.set(this.stokesIndex, this.noiseEstimator?.estimate ?? null);
        this.noiseEstimator = null;
        this.noiseHistogramRequest = null;
        this.applyNoise();
    }

    private applyNoise() {
        const noise = this.noiseEstimates.get(this.stokesIndex) ?? null;
        if (noise && this.channelHistogram) {
            this.renderedNoise.set(this.stokesIndex, {median: getBackground(this.channelHistogram, noise), sigma: noise.sigma});
        } else {
            this.renderedNoise.delete(this.stokesIndex);
        }
        if (!this.isAutoScaling) {
            this.updateSiblings();
            return;
        }
        const isFirst = !this.autoScalingKinds.has(this.stokesIndex);
        if (isFirst) {
            this.autoScalingKinds.set(this.stokesIndex, (noise && this.histogram ? getAutoScaling(this.histogram, noise)?.kind : null) ?? null);
        }
        const kind = this.autoScalingKinds.get(this.stokesIndex);
        this.applyAutoScaling(noise && kind ? {noise, kind} : null, isFirst);
    }

    /** Apply a result to the histogram in use. Without a result, use the range of the default percentile and keep the scaling. */
    private applyAutoScaling(result: {noise: NoiseEstimate; kind: AutoScalingKind} | null, shouldSetScaling: boolean = false) {
        if (!this.histogram) {
            return;
        }
        const autoScaling = result ? getAutoScaling(this.histogram, result.noise, result.kind) : null;
        if (autoScaling) {
            this.scaleMin[this.stokesIndex] = autoScaling.min;
            this.scaleMax[this.stokesIndex] = autoScaling.max;
            if (shouldSetScaling) {
                this.scaling = autoScaling.scaling;
            }
            if (autoScaling.alpha !== undefined) {
                this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, autoScaling.alpha);
            }
        } else {
            const rank = this.preference.percentile;
            const [min, max] = rank < 100 ? getPercentiles(this.histogram, [100 - rank, rank]) : [this.histogramMin, this.histogramMax];
            if (min === undefined || max === undefined) {
                return;
            }
            this.scaleMin[this.stokesIndex] = min;
            this.scaleMax[this.stokesIndex] = max;
        }
        // A workspace and the matched images take the range as a custom range.
        this.selectedPercentile[this.stokesIndex] = -1;
        this.updateSiblings();
    }

    private endAutoScaling() {
        this.isAutoScaling = false;
        this.autoScalingKinds.clear();
        if (!this.isMeasuringNoise) {
            this.clearNoise();
        }
    }

    /** Stop measuring the noise, and forget the noise measured in this image. The rendering can still use noise from a matched image. */
    private clearNoise() {
        this.noiseHistogramRequest = null;
        this.noiseEstimator = null;
        this.noiseEstimates.clear();
        if (!this.isNoiseFromMatchedImage) {
            this.renderedNoise.clear();
        }
    }

    /**
     * Set minimum and maximum values of the scaling. This ends auto scaling.
     *
     * @param minVal - The minimum scaling value.
     * @param maxVal - The maximum scaling value.
     */
    @action setCustomScale = (minVal: number, maxVal: number) => {
        this.endAutoScaling();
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
        this.updateSiblings();
    };

    /**
     * Set starting Hex to generate the custom colormap. The default color is black.
     *
     * @param colorHex - The Hex string.
     */
    @action setCustomHexStart = (colorHex: string) => {
        this.customColormapHexStart = colorHex;
        this.updateSiblings();
    };

    @computed get monoColormapHex() {
        return COLOR_MAPS_MONO.get(COLOR_MAPS_ALL[this.colorMapIndex]);
    }

    /**
     * Set the colormap scaling type. This ends auto scaling.
     *
     * @param newScaling - The colormap scaling type in {@link SUPPORTED_SCALING_TYPES}.
     */
    @action setScaling = (newScaling: FrameScaling) => {
        if (SUPPORTED_SCALING_TYPES.has(newScaling)) {
            this.endAutoScaling();
            this.previewScaling(newScaling);
        }
    };

    /**
     * Show a colormap scaling type without choosing it, so that auto scaling goes on when the preview ends.
     *
     * @param newScaling - The colormap scaling type in {@link SUPPORTED_SCALING_TYPES}.
     */
    @action previewScaling = (newScaling: FrameScaling) => {
        if (SUPPORTED_SCALING_TYPES.has(newScaling)) {
            this.scaling = newScaling;
            this.updateSiblings();
        }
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
        this.endAutoScaling();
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

    @action updateFrom = (other: RenderConfigStore) => {
        this.isNoiseFromMatchedImage = true;
        this.endAutoScaling();
        this.noiseReduction = other.noiseReduction;
        const noise = other.renderedNoise.get(other.stokesIndex);
        if (noise) {
            this.renderedNoise.set(this.stokesIndex, noise);
        } else {
            this.renderedNoise.delete(this.stokesIndex);
        }
        this.scaling = other.scaling;
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, other.alphaLog, this.alphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, other.alphaPower, this.alphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, other.alphaSinh, this.alphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, other.alphaAsinh, this.alphaAsinh);
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, other.gamma, this.gamma);
        this.bias = other.bias;
        this.contrast = other.contrast;
        this.scaleMin[this.stokesIndex] = other.scaleMinVal;
        this.scaleMax[this.stokesIndex] = other.scaleMaxVal;
        this.selectedPercentile[this.stokesIndex] = -1;
        this.colorMapIndex = other.colorMapIndex;
        this.customColormapHexEnd = other.customColormapHexEnd;
        this.customColormapHexStart = other.customColormapHexStart;
        this.isInverted = other.isInverted;
    };

    @action applyConfig = (config: WorkspaceRenderConfig) => {
        // A workspace has the scaling and the range that auto scaling chose. The noise is measured again.
        this.isNoiseFromMatchedImage = false;
        this.noiseReduction = sanitizeNoiseReduction(config.noiseReduction);
        this.endAutoScaling();
        this.clearNoise();
        if (isSupportedFrameScaling(config.scaling)) {
            this.scaling = config.scaling;
        }
        if (config.colorMap) {
            this.setColorMap(config.colorMap);
        }
        this.customColormapHexStart = config.customColormapHexStart || this.customColormapHexStart;
        this.customColormapHexEnd = config.customColormapHexEnd || this.customColormapHexEnd;
        this.bias = config.bias ?? this.bias;
        this.contrast = config.contrast ?? this.contrast;
        this.gamma = sanitizeScalingParameter(FrameScaling.GAMMA, config.gamma ?? this.gamma, this.gamma);
        this.alphaLog = sanitizeScalingParameter(FrameScaling.LOG, config.alphaLog ?? this.alphaLog, this.alphaLog);
        this.alphaPower = sanitizeScalingParameter(FrameScaling.POWER, config.alphaPower ?? this.alphaPower, this.alphaPower);
        this.alphaSinh = sanitizeScalingParameter(FrameScaling.SINH, config.alphaSinh ?? this.alphaSinh, this.alphaSinh);
        this.alphaAsinh = sanitizeScalingParameter(FrameScaling.ASINH, config.alphaAsinh ?? this.alphaAsinh, this.alphaAsinh);
        this.isInverted = config.inverted ?? this.isInverted;
        this.isVisible = config.visible ?? this.isVisible;
        this.scaleMin = config.scaleMin ?? this.scaleMin;
        this.scaleMax = config.scaleMax ?? this.scaleMax;
        this.selectedPercentile = config.selectedPercentile ?? this.selectedPercentile;
        // Set these values as saved, without asking the backend for anything. The restore asks for the cube histogram itself.
        this.isUsingCubeHistogram = config.useCubeHistogram ?? false;
        this.isUsingCubeHistogramContours = config.useCubeHistogramContours ?? false;
        this.updateNoise();
        this.updateSiblings();
    };

    /** Record that the cube histogram has been asked for. */
    @action markCubeHistogramRequested = () => {
        this.isCubeHistogramRequested = true;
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
            bias: this.bias,
            contrast: this.contrast,
            gamma: this.gamma,
            alphaLog: this.alphaLog,
            alphaPower: this.alphaPower,
            alphaSinh: this.alphaSinh,
            alphaAsinh: this.alphaAsinh,
            inverted: this.isInverted,
            useCubeHistogram: this.isUsingCubeHistogram,
            useCubeHistogramContours: this.isUsingCubeHistogramContours,
            selectedPercentile: this.selectedPercentile,
            scaleMin: this.scaleMin,
            scaleMax: this.scaleMax,
            visible: this.isVisible,
            ...(this.noiseReduction > 0 ? {noiseReduction: this.noiseReduction} : {})
        };
    };
}
