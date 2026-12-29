import {computed, makeObservable, observable} from "mobx";

import {AppStore, type FrameStore, type SourceHighlightStore} from "stores";
import {clamp, scaleValue} from "utilities";
import type {DetectedSource} from "utilities/source_detection/source_detection";

/** The size of the areas in which the number of boxes is limited, in pixels of the screen. */
const CROWDING_CELL_SIZE = 80;

/** The sources that were found in the part of an image that was in view. Positions and sizes are in image coordinates. */
export interface SourceDetectionResult {
    channel: number;
    stokes: number;
    /** Identifies the pixels and the settings that the sources were found with. */
    key: string;
    /** The strongest sources are first. */
    sources: DetectedSource[];
}

/** Selects the detected sources of an image to highlight. */
export class FrameSourceHighlight {
    readonly frame: FrameStore;
    private readonly settings: SourceHighlightStore;
    @observable.ref result: SourceDetectionResult | null = null;
    /** Whether the last search failed. */
    @observable hasFailed: boolean = false;

    constructor(frame: FrameStore, settings: SourceHighlightStore) {
        this.frame = frame;
        this.settings = settings;
        makeObservable(this);
    }

    /** The number of screen pixels per image pixel, without the scale of an image export. */
    @computed get zoom(): number {
        const {spatialReference, spatialTransform, zoomLevel} = this.frame;
        return (spatialReference && spatialTransform ? spatialReference.zoomLevel * spatialTransform.scale : zoomLevel) / AppStore.Instance.imageRatio;
    }

    /** Whether the image is zoomed in enough to search for sources. */
    @computed get isZoomSufficient(): boolean {
        // The zoom level of a wheel step can be just below the limit, such as 0.24999
        return this.zoom >= this.settings.minZoom * 0.999;
    }

    /** The detection result, if it is for the shown channel and polarization. */
    @computed private get currentResult(): SourceDetectionResult | null {
        return this.result?.channel === this.frame.channel && this.result.stokes === this.frame.stokes ? this.result : null;
    }

    @computed get isDetected(): boolean {
        return this.currentResult !== null;
    }

    /** The sources that are hard to tell from the image around them with the current render settings, or all sources if the settings ask for them. */
    @computed private get selectedSources(): DetectedSource[] {
        const {renderConfig} = this.frame;
        const {scaleMinVal: min, scaleMaxVal: max, scaling, alpha, gamma, bias, contrast} = renderConfig;
        if (!this.currentResult || !renderConfig.isVisible || !(max > min)) {
            return [];
        }
        if (this.settings.isShowingAllSources) {
            return this.currentResult.sources;
        }
        const isSmoothed = AppStore.Instance.imageViewConfigStore.shouldUseSmoothedBiasContrast;
        const getColorPosition = (value: number) => scaleValue(clamp((value - min) / (max - min), 0, 1), scaling, alpha, gamma, bias, contrast, isSmoothed);
        return this.currentResult.sources.filter(({peak, background}) => Math.abs(getColorPosition(peak) - getColorPosition(background)) < this.settings.maxContrast);
    }

    /** The selected sources to highlight. If the number of boxes is limited, only the strongest ones of a crowded area are. */
    @computed private get highlightedSources(): DetectedSource[] {
        const {isBoxLimitEnabled, maxBoxesPerArea} = this.settings;
        if (!isBoxLimitEnabled) {
            return this.selectedSources;
        }
        // The areas are fixed to the image and only change size by factors of 2, so that panning and small zoom steps keep the same boxes
        const cellSize = 2 ** Math.round(Math.log2((CROWDING_CELL_SIZE * AppStore.Instance.devicePixelRatio) / this.zoom));
        const counts = new Map<string, number>();
        return this.selectedSources.filter(({x, y}) => {
            const cell = `${Math.floor(x / cellSize)},${Math.floor(y / cellSize)}`;
            const count = counts.get(cell) ?? 0;
            counts.set(cell, count + 1);
            return count < maxBoxesPerArea;
        });
    }

    private isInView = ({x, y}: DetectedSource): boolean => {
        const {xMin, xMax, yMin, yMax} = this.frame.requiredFrameView;
        return x >= xMin && x <= xMax && y >= yMin && y <= yMax;
    };

    /** The sources in view that get a box. */
    @computed get visibleHighlights(): DetectedSource[] {
        return this.isZoomSufficient ? this.highlightedSources.filter(this.isInView) : [];
    }

    /** The number of selected sources in view, with and without a box. */
    @computed get selectedCount(): number {
        return this.selectedSources.filter(this.isInView).length;
    }
}
