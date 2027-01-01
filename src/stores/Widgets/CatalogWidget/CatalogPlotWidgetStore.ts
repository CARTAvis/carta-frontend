import {action, computed, makeObservable, observable} from "mobx";
import type {ConfigurableStore, Point2D} from "models";

import {CatalogOverlay, type CatalogPlotType, DragMode} from "enums";
import {formatNumber} from "utilities";

export interface CatalogPlotWidgetStoreProps {
    xColumnName: string;
    yColumnName?: string;
    plotType: CatalogPlotType;
}

export type Border = {xMin: number; xMax: number; yMin: number; yMax: number};
export type XBorder = {xMin: number; xMax: number};

/** What a Layout keeps for a plot: what would still make sense against any catalog. */
export interface CatalogPlotLayoutSettings {
    /** The plot's own identity, stable across the sessions a workspace spans. */
    widgetId?: string;
    plotType: CatalogPlotType;
    dragMode?: DragMode | false;
    scatterBorder?: Border;
    histogramBorder?: XBorder;
}

/** What a Workspace keeps for a plot: what it is drawn from, which means nothing against another catalog. */
export interface CatalogPlotWidgetConfig {
    xColumnName: string;
    yColumnName?: string;
    statisticColumnName?: string;
    isLogScaleY?: boolean;
    nBinX?: number;
    isFittingEnabled?: boolean;
    cursor?: Point2D;
}

type Fitting = {intercept: number; slope: number; cov00: number; cov01: number; cov11: number; rss: number};
type Statistic = {mean: number; count: number; validCount: number; std: number; min: number; max: number; rms: number};

export class CatalogPlotWidgetStore implements ConfigurableStore<CatalogPlotWidgetConfig, Partial<CatalogPlotWidgetConfig>> {
    private static readonly Digits = 5;
    @observable indicatorInfo: Point2D | undefined = undefined;
    @observable scatterBorder: Border | undefined = undefined;
    @observable dragMode: DragMode | false = DragMode.Select;
    @observable plotType: CatalogPlotType;
    @observable histogramBorder: XBorder | undefined = undefined;
    @observable isLogScaleY: boolean = true;
    @observable nBinX: number | undefined = undefined;
    @observable xColumnName: string;
    @observable yColumnName: string | undefined;
    @observable fitting: Fitting | null = null;
    @observable isFittingEnabled: boolean = false;
    @observable minMaxX: {minVal: number; maxVal: number} | null = null;
    @observable statisticColumnName: string = CatalogOverlay.NONE;
    @observable statistic: Statistic | null = null;
    /**
     * Whether {@link indicatorInfo} was put back by a workspace. It was read off rows that are still
     * to be loaded, so their arriving does not clear it; the cursor or a change of column does.
     */
    private isIndicatorRestored = false;

    constructor(props: CatalogPlotWidgetStoreProps) {
        this.plotType = props.plotType;
        this.xColumnName = props.xColumnName;
        this.yColumnName = props.yColumnName;
        makeObservable(this);
    }

    /** Returns what the layout copy of a workspace keeps for the plot. A border with a value that is not finite, such as one made before the plot had data, is left out. */
    public toLayoutSettings = (): CatalogPlotLayoutSettings => ({
        plotType: this.plotType,
        dragMode: this.dragMode,
        scatterBorder: this.scatterBorder && Object.values(this.scatterBorder).every(Number.isFinite) ? this.scatterBorder : undefined,
        histogramBorder: this.histogramBorder && Object.values(this.histogramBorder).every(Number.isFinite) ? this.histogramBorder : undefined
    });

    public toConfig = (): CatalogPlotWidgetConfig => ({
        xColumnName: this.xColumnName,
        yColumnName: this.yColumnName,
        statisticColumnName: this.statisticColumnName,
        isLogScaleY: this.isLogScaleY,
        nBinX: this.nBinX,
        isFittingEnabled: this.isFittingEnabled,
        cursor: this.indicatorInfo && Number.isFinite(this.indicatorInfo.x) && Number.isFinite(this.indicatorInfo.y) ? {x: this.indicatorInfo.x, y: this.indicatorInfo.y} : undefined
    });

    /**
     * Drop restored columns the catalog turns out not to have, and return their names. A plot's
     * columns are restored before its catalog is known, and a catalog at the same path can have
     * been rewritten since: plotting a column it no longer has throws when its header is read.
     */
    @action resetUnknownColumns(hasColumn: (column: string) => boolean): string[] {
        const dropped: string[] = [];
        for (const key of ["xColumnName", "yColumnName", "statisticColumnName"] as const) {
            const column = this[key];
            if (column !== undefined && column !== CatalogOverlay.NONE && !hasColumn(column)) {
                dropped.push(column);
                this[key] = CatalogOverlay.NONE;
                // A readout taken off a column the plot no longer draws reads nothing.
                if (key !== "statisticColumnName") {
                    this.indicatorInfo = undefined;
                    this.isIndicatorRestored = false;
                }
            }
        }
        return dropped;
    }

    /** Put back what a Layout kept. Anything else an older Layout carries is not read. */
    @action applyLayoutSettings(settings: Partial<CatalogPlotLayoutSettings>) {
        if (settings.dragMode !== undefined) {
            const dragMode = settings.dragMode;
            this.dragMode = dragMode === false || Object.values(DragMode).includes(dragMode) ? dragMode : DragMode.Select;
        }
        if (settings.scatterBorder) {
            this.scatterBorder = settings.scatterBorder;
        }
        if (settings.histogramBorder) {
            this.histogramBorder = settings.histogramBorder;
        }
    }

    @action applyConfig(config: Partial<CatalogPlotWidgetConfig>) {
        if (typeof config.xColumnName === "string") {
            this.xColumnName = config.xColumnName;
        }
        if (typeof config.yColumnName === "string") {
            this.yColumnName = config.yColumnName;
        }
        if (typeof config.statisticColumnName === "string") {
            this.statisticColumnName = config.statisticColumnName;
        }
        if (typeof config.isLogScaleY === "boolean") {
            this.isLogScaleY = config.isLogScaleY;
        }
        if (Number.isInteger(config.nBinX) && (config.nBinX as number) > 0) {
            this.nBinX = config.nBinX;
        }
        if (typeof config.isFittingEnabled === "boolean") {
            this.isFittingEnabled = config.isFittingEnabled;
        }
        if (config.cursor && Number.isFinite(config.cursor.x) && Number.isFinite(config.cursor.y)) {
            this.indicatorInfo = {x: config.cursor.x, y: config.cursor.y};
            this.isIndicatorRestored = true;
        }
    }

    public get hasRestoredIndicator(): boolean {
        return this.isIndicatorRestored;
    }

    @action setStatisticColumn(columnName: string) {
        this.statisticColumnName = columnName;
    }

    @action setStatistic(value: Statistic) {
        this.statistic = value;
    }

    @action setColumnX(columnName: string) {
        this.xColumnName = columnName;
        this.isIndicatorRestored = false;
    }

    @action setColumnY(columnName: string) {
        this.yColumnName = columnName;
        this.isIndicatorRestored = false;
    }

    @action setIndicator(val: Point2D | undefined) {
        this.indicatorInfo = val;
        this.isIndicatorRestored = false;
    }

    @action setScatterborder(border: Border) {
        this.scatterBorder = border;
    }

    @action setHistogramXBorder(xborder: XBorder) {
        this.histogramBorder = xborder;
    }

    /** Lets the plot show the whole range of its values again. */
    @action resetBorder() {
        this.scatterBorder = undefined;
        this.histogramBorder = undefined;
    }

    @action setDragMode(mode: DragMode | false) {
        this.dragMode = mode;
    }

    @action setLogScaleY(isLogScaleY: boolean) {
        this.isLogScaleY = isLogScaleY;
    }

    @action setNumBinsX(val: number) {
        this.nBinX = val;
    }

    @action setFitting(value: Fitting | null) {
        this.fitting = value;
        if (value) {
            this.isFittingEnabled = true;
        }
    }

    @action setMinMaxX(value: {minVal: number; maxVal: number} | null) {
        this.minMaxX = value;
    }

    @action initLinearFitting = () => {
        this.isFittingEnabled = false;
        this.setFitting(null);
        this.setMinMaxX(null);
    };

    @action initStatistic = () => {
        this.statistic = null;
    };

    @computed get isScatterAutoScaled() {
        return this.scatterBorder === undefined;
    }

    @computed get isHistogramAutoScaledX() {
        return this.histogramBorder === undefined;
    }

    @computed get fittingResultString(): string {
        if (this.isFittingResultVisible && this.fitting) {
            const sqrtCov00 = formatNumber(Math.sqrt(this.fitting.cov00), CatalogPlotWidgetStore.Digits);
            const sqrtCov11 = formatNumber(Math.sqrt(this.fitting.cov11), CatalogPlotWidgetStore.Digits);
            return `${this.yColumnName} = ${formatNumber(this.fitting.intercept, CatalogPlotWidgetStore.Digits)} + ${formatNumber(this.fitting.slope, CatalogPlotWidgetStore.Digits)} ${this.xColumnName}\ncov00 = ${formatNumber(
                this.fitting.cov00,
                CatalogPlotWidgetStore.Digits
            )}, cov01 = ${formatNumber(this.fitting.cov01, CatalogPlotWidgetStore.Digits)}, cov11 = ${formatNumber(
                this.fitting.cov11,
                CatalogPlotWidgetStore.Digits
            )}\nsqrt(cov00) = ${sqrtCov00}, sqrt(cov11) = ${sqrtCov11}\nrss = ${formatNumber(this.fitting.rss, CatalogPlotWidgetStore.Digits)}`;
        }
        return "";
    }

    @computed get isFittingResultVisible(): boolean {
        if (!this.fitting || !this.minMaxX) {
            return false;
        }
        return !isNaN(this.fitting.intercept) && !isNaN(this.fitting.slope) && !isNaN(this.minMaxX.minVal) && !isNaN(this.minMaxX.maxVal);
    }

    @computed get isStatisticEnabled(): boolean {
        return this.statisticColumnName !== CatalogOverlay.NONE;
    }

    @computed get isStatisticResultVisible(): boolean {
        if (!this.statistic) {
            return false;
        }
        return !isNaN(this.statistic.count) && !isNaN(this.statistic.validCount);
    }

    @computed get statisticString(): string {
        if (this.isStatisticEnabled && this.isStatisticResultVisible && this.statistic) {
            return `${this.statisticColumnName} - count: ${this.statistic.count}, valid count: ${this.statistic.validCount}, mean: ${formatNumber(this.statistic.mean, CatalogPlotWidgetStore.Digits)}, rms: ${formatNumber(
                this.statistic.rms,
                CatalogPlotWidgetStore.Digits
            )}, stddev: ${formatNumber(this.statistic.std, CatalogPlotWidgetStore.Digits)}, min: ${formatNumber(this.statistic.min, CatalogPlotWidgetStore.Digits)}, max: ${formatNumber(this.statistic.max, CatalogPlotWidgetStore.Digits)}`;
        }
        return "";
    }
}
