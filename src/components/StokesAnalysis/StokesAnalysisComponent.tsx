import * as React from "react";
import {Colors, NonIdealState} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import type {ChartArea} from "chart.js";
import * as _ from "lodash";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {LinePlotComponent, type LinePlotComponentProps, ProfilerInfoComponent, ResizeDetector, ScatterPlotComponent, type ScatterPlotComponentProps, VERTICAL_RANGE_PADDING} from "components/Shared";
import {HelpType, PlotType, SmoothingType, SpectralColorMap, SpectralType, StokesCoordinate, TickType} from "enums";
import {type Point2D} from "models";
import {AnimatorStore, AppStore, type DefaultWidgetConfig, type SpectralProfileStore, type WidgetProps} from "stores";
import {type FrameStore, inputCommentsOf} from "stores/Frame";
import {StokesAnalysisWidgetStore} from "stores/Widgets";
import {binarySearchByX, clamp, closestPointIndexToCursor, formatNumber, getColorForTheme, minMaxArray, minMaxPointArrayZ, normalising, polarizationAngle, polarizedIntensity, toFixed, TRANSPARENT_COLOR} from "utilities";

import {type MultiPlotProps} from "../Shared/LinePlot/PlotContainer/PlotContainerComponent";

import {StokesAnalysisToolbarComponent} from "./StokesAnalysisToolbarComponent/StokesAnalysisToolbarComponent";
import {drawScatterColorbar, getScatterColorbarWidth, ScatterColorbar, type ScatterColorbarProps} from "./ScatterColorbar";

import "./StokesAnalysisComponent.scss";

type Border = {xMin: number; xMax: number; yMin: number; yMax: number};
type Point3D = {x: number; y: number; z?: number};
type SmoothedPoint3D = Point3D & {sourceZMin: number; sourceZMax: number};
type SourceChannelRange = {min: number; max: number};

export interface StokesExportName {
    plotName: string;
    exportTitle: string;
}

export function getStokesExportNames(isFractional: boolean): {q: StokesExportName; u: StokesExportName; pi: StokesExportName; pa: StokesExportName; qu: StokesExportName} {
    const prefix = isFractional ? "fractional-" : "";
    const fraction = isFractional ? "/I" : "";
    return {
        q: {plotName: `${prefix}Q-profile`, exportTitle: `Q${fraction} profile`},
        u: {plotName: `${prefix}U-profile`, exportTitle: `U${fraction} profile`},
        pi: {plotName: `${prefix}PI-profile`, exportTitle: `PI${fraction} profile`},
        pa: {plotName: `${prefix}PA-profile`, exportTitle: "PA profile"},
        qu: {plotName: `${prefix}QU-scatter`, exportTitle: `Q${fraction} vs U${fraction} scatter`}
    };
}

export function getSmoothedStokesExportName(name: StokesExportName): StokesExportName {
    return {plotName: `${name.plotName}-smoothed`, exportTitle: `${name.exportTitle} (smoothed)`};
}

@observer
export class StokesAnalysisComponent extends React.Component<WidgetProps> {
    private widgetId: string;
    private readonly cachedWidgetStore: StokesAnalysisWidgetStore;
    private readonly disposers: IReactionDisposer[] = [];
    private pointDefaultColor = Colors.GRAY2;
    private opacityOutRange = 0.1;
    private channelBorder: {xMin: number; xMax: number};
    private minProgress = 0;
    private cursorInfo: {isMouseEntered: boolean; quValue: Point2D; channel: number; pi: number; pa: number; xUnit: string};
    private static layoutRatioCutoffs = {
        vertical: 0.5,
        horizontal: 2
    };
    private multicolorLineColorOutRange = "hsla(0, 0%, 50%, 0.5)";

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "stokes",
            type: "stokes",
            minWidth: 320,
            minHeight: 400,
            defaultWidth: 520,
            defaultHeight: 650,
            title: "Stokes Analysis",
            isCloseable: true,
            helpType: HelpType.STOKES_ANALYSIS
        };
    }

    @observable width: number = 520;
    @observable height: number = 650;

    get widgetStore(): StokesAnalysisWidgetStore {
        return this.cachedWidgetStore;
    }

    @computed get profileStore(): SpectralProfileStore | null {
        const appStore = AppStore.Instance;
        if (this.widgetStore.effectiveFrame) {
            const fileId = this.widgetStore.effectiveFrame.frameInfo.fileId;
            if (fileId === undefined) {
                return null;
            }
            const regionId = this.widgetStore.effectiveRegionId;
            const frameMap = appStore.spectralProfiles.get(fileId);
            if (frameMap && regionId !== null) {
                return frameMap.get(regionId) || null;
            }
        }
        return null;
    }

    @computed get exportHeaders(): string[] {
        const {effectiveFrame: frame, effectiveRegionId: regionId} = this.widgetStore;
        if (!frame || regionId === null) {
            return [];
        }
        const {profileStore} = this;
        const statsType = frame.getRegion(regionId)?.isClosedRegion ? this.widgetStore.statsType : CARTA.StatsType.Sum;
        const pixelsOf = (coordinate: StokesCoordinate) => profileStore?.getProfile(coordinate, statsType)?.pixels;
        return inputCommentsOf(frame, regionId, {
            "Stokes Q": pixelsOf(StokesCoordinate.LinearPolarizationQ),
            "Stokes U": pixelsOf(StokesCoordinate.LinearPolarizationU),
            ...(this.widgetStore.isFractionalPolVisible ? {"Stokes I": pixelsOf(StokesCoordinate.TotalIntensity)} : {})
        });
    }

    @computed get exportQUScatterHeaders(): string[] {
        return this.widgetStore.smoothingStore.type === SmoothingType.NONE ? this.exportHeaders : this.exportHeaders.concat(this.widgetStore.smoothingStore.comments);
    }

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);

        this.widgetId = props.id;
        const appStore = AppStore.Instance;
        if (!props.docked && props.id === StokesAnalysisComponent.WidgetConfig.type) {
            const id = appStore.widgetsStore.addWidget(StokesAnalysisComponent.WidgetConfig.type);
            if (id) {
                appStore.widgetsStore.changeWidgetId(props.id, id);
                this.widgetId = id;
            }
        } else {
            if (!appStore.widgetsStore.stokesAnalysisWidgets.has(this.widgetId)) {
                appStore.widgetsStore.stokesAnalysisWidgets.set(this.widgetId, new StokesAnalysisWidgetStore());
            }
        }
        this.cachedWidgetStore = appStore.widgetsStore.stokesAnalysisWidgets.get(this.widgetId) ?? new StokesAnalysisWidgetStore();

        this.disposers.push(
            autorun(() => {
                if (this.widgetStore) {
                    let progressString = "";
                    const currentData = this.plotData;
                    if (currentData && isFinite(currentData.qProgress) && isFinite(currentData.uProgress)) {
                        const minProgress = Math.min(currentData.qProgress, currentData.uProgress, currentData.iProgress);
                        if (minProgress < 1) {
                            progressString = `[${toFixed(minProgress * 100)}% complete]`;
                        }
                        this.minProgress = minProgress;
                    }
                    this.widgetStore.setProgressString(progressString);
                }
            })
        );
        this.disposers.push(
            autorun(() => {
                if (this.widgetStore) {
                    const title = this.widgetStore.tabTitle;
                    if (title !== undefined) {
                        appStore.widgetsStore.setWidgetTitle(this.widgetId, title);
                    }
                } else {
                    appStore.widgetsStore.setWidgetTitle(this.widgetId, `Stokes Analysis: Cursor`);
                }
            })
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    /** Whether the widget size has been measured. The first measurement keeps the zoom range of the scatter plot. Each later resize resets it. */
    private hasMeasuredSize = false;

    @action private onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
        if (this.hasMeasuredSize) {
            this.widgetStore.clearScatterPlotXYBounds();
        }
        this.hasMeasuredSize = true;
    };

    // true: red->blue, false: blue->red. chartjs plot tick lables with increasing order by default, no need to check for CDELT
    private getColorMapOrder(frame: FrameStore): boolean {
        const defaultType = frame?.spectralAxis?.type.code;
        let ctype = frame?.spectralType ?? defaultType;
        if (ctype === SpectralType.CHANNEL) {
            ctype = defaultType;
        }

        switch (ctype) {
            case SpectralColorMap.FREQ:
            case SpectralColorMap.ENER:
            case SpectralColorMap.WAVE:
                return true;
            default:
                return false;
        }
    }

    @computed get currentChannelValue(): number | null {
        const frame = this.widgetStore.effectiveFrame;
        if (!frame || !frame.channelValues) {
            return null;
        }
        const channel = frame.shownChannel;
        if (channel < 0 || channel >= frame.channelValues.length) {
            return null;
        }
        return frame.isCoordChannel ? channel : frame.channelValues[channel];
    }

    @computed get requiredChannelValue(): number | null {
        const frame = this.widgetStore.effectiveFrame;
        if (!frame || !frame.channelValues) {
            return null;
        }
        const channel = frame.chosen.channel;
        if (channel < 0 || channel >= frame.channelValues.length) {
            return null;
        }
        return frame.isCoordChannel ? channel : frame.channelValues[channel];
    }

    onChannelChanged = (x: number) => {
        const frame = this.widgetStore.effectiveFrame;
        if (AnimatorStore.Instance.isAnimationActive) {
            return;
        }

        if (frame && frame.channelInfo) {
            const channelInfo = frame.channelInfo;
            let nearestIndex;
            if (frame.isCoordChannel) {
                nearestIndex = channelInfo.getChannelIndexSimple(x);
            } else {
                if ((frame.spectralAxis && !frame.spectralAxis.valid) || frame.isSpectralPropsEqual) {
                    nearestIndex = channelInfo.getChannelIndexWCS(x);
                } else {
                    // invert x in selected widget wcs to frame's default wcs
                    const nativeX = frame.convertToNativeWCS(x);
                    if (nativeX !== undefined && isFinite(nativeX)) {
                        nearestIndex = channelInfo.getChannelIndexWCS(nativeX);
                    }
                }
            }
            if (nearestIndex !== null && nearestIndex !== undefined) {
                frame.setChannel(nearestIndex);
            }
        }
    };

    onScatterChannelChanged = (x: number, y: number, data: Point3D[]) => {
        const frame = this.widgetStore.effectiveFrame;
        if (AnimatorStore.Instance.isAnimationActive) {
            return;
        }
        if (data.length > 0 && frame && frame.channelInfo) {
            const channelInfo = frame.channelInfo;
            const zIndex = this.matchZindex(x, y, data);
            let nearestIndex;
            if (frame.isCoordChannel) {
                nearestIndex = channelInfo.getChannelIndexSimple(zIndex);
            } else {
                if ((frame.spectralAxis && !frame.spectralAxis.valid) || frame.isSpectralPropsEqual) {
                    nearestIndex = channelInfo.getChannelIndexWCS(zIndex);
                } else {
                    // invert x in selected widget wcs to frame's default wcs
                    const nativeX = frame.convertToNativeWCS(zIndex);
                    if (nativeX !== undefined && isFinite(nativeX)) {
                        nearestIndex = channelInfo.getChannelIndexWCS(nativeX);
                    }
                }
            }
            if (nearestIndex !== null && nearestIndex !== undefined) {
                frame.setChannel(nearestIndex);
            }
        }
    };

    private matchZindex(x: number, y: number, data: Point3D[]): number {
        let channel = 0;
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            if (element.x === x && element.y === y) {
                channel = element.z ?? 0;
                break;
            }
        }
        return channel;
    }

    private getSourceChannelRange(point: Point3D): SourceChannelRange {
        const smoothedPoint = point as Partial<SmoothedPoint3D>;
        if (smoothedPoint.sourceZMin !== undefined && smoothedPoint.sourceZMax !== undefined) {
            return {min: smoothedPoint.sourceZMin, max: smoothedPoint.sourceZMax};
        }
        const z = point.z ?? 0;
        return {min: z, max: z};
    }

    private isChannelInSourceRange(channel: number, point: Point3D): boolean {
        const sourceRange = this.getSourceChannelRange(point);
        return channel >= sourceRange.min && channel <= sourceRange.max;
    }

    private matchXYindex(z: number, data: readonly Point3D[]): Point3D {
        let point = data[0];
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            if (this.isChannelInSourceRange(z, element)) {
                point = element;
                break;
            }
        }
        return point;
    }

    private static calculateLayout = (width: number, height: number): string | null => {
        if (width && height) {
            const ratio = width / height;
            const verticalDiff = Math.abs(ratio - StokesAnalysisComponent.layoutRatioCutoffs.vertical);
            const horizontalDiff = Math.abs(ratio - StokesAnalysisComponent.layoutRatioCutoffs.horizontal);

            const minValue = Math.min(verticalDiff, horizontalDiff);

            if (minValue === verticalDiff) {
                return "vertical";
            } else if (minValue === horizontalDiff) {
                return "horizontal";
            }
            return null;
        }
        return null;
    };

    onGraphCursorMoved = _.throttle(x => {
        this.widgetStore.setlinePlotCursorX(x);
    }, 33);

    onScatterGraphCursorMoved = _.throttle((x, y) => {
        this.widgetStore.setScatterPlotCursor({x: x, y: y});
    }, 33);

    private static calculatePA(qData: Float32Array | Float64Array, uData: Float32Array | Float64Array): Array<number> {
        const vals: number[] = [];
        if (qData && uData && qData.length === uData.length) {
            for (let i = 0; i < qData.length; i++) {
                // Unit degree
                vals[i] = polarizationAngle(qData[i], uData[i]);
            }
        }
        return vals;
    }

    private static calculatePI(qData: Float32Array | Float64Array, uData: Float32Array | Float64Array): Array<number> {
        const vals: number[] = [];
        if (qData && uData && qData.length === uData.length) {
            for (let i = 0; i < qData.length; i++) {
                vals[i] = polarizedIntensity(qData[i], uData[i]);
            }
        }
        return vals;
    }

    private static calculateFractionalPol(targetData: Array<number> | Float32Array | Float64Array, dataIz: Float32Array | Float64Array): Array<number> {
        const vals: number[] = [];
        if (targetData && dataIz && targetData.length === dataIz.length) {
            for (let i = 0; i < targetData.length; i++) {
                vals[i] = normalising(targetData[i], dataIz[i]);
            }
        }
        return vals;
    }

    private calculateCompositeProfile(statsType: CARTA.StatsType): {
        qProfile: Array<number>;
        qProfileSmoothed: Array<number>;
        qSmoothedX: Array<number>;
        uProfile: Array<number>;
        uProfileSmoothed: Array<number>;
        uSmoothedX: Array<number>;
        piProfile: Array<number>;
        piProfileSmoothed: Array<number>;
        paProfile: Array<number>;
        paProfileSmoothed: Array<number>;
        qProgress: number;
        uProgress: number;
        iProgress: number;
    } | null {
        if (this.profileStore) {
            const qProfileOriginal = this.profileStore.getProfile(StokesCoordinate.LinearPolarizationQ, statsType);
            const uProfileOriginal = this.profileStore.getProfile(StokesCoordinate.LinearPolarizationU, statsType);

            if (qProfileOriginal && uProfileOriginal && qProfileOriginal.values && uProfileOriginal.values && this.widgetStore.effectiveFrame?.channelValues) {
                const qProfileSmoothedValues = this.widgetStore.smoothingStore.getSmoothingValues(this.widgetStore.effectiveFrame.channelValues, qProfileOriginal.values);
                const uProfileSmoothedValues = this.widgetStore.smoothingStore.getSmoothingValues(this.widgetStore.effectiveFrame.channelValues, uProfileOriginal.values);
                let qProfile: number[] = [];
                let uProfile: number[] = [];
                let piProfile: number[] = [];
                let paProfile: number[] = [];
                let qProfileSmoothed: number[] = [];
                let uProfileSmoothed: number[] = [];
                let qSmoothedX: number[] = [];
                let uSmoothedX: number[] = [];
                let piProfileSmoothed: number[] = [];
                let paProfileSmoothed: number[] = [];
                qProfile = Array.prototype.slice.call(qProfileOriginal.values);
                uProfile = Array.prototype.slice.call(uProfileOriginal.values);
                piProfile = StokesAnalysisComponent.calculatePI(qProfileOriginal.values, uProfileOriginal.values);
                paProfile = StokesAnalysisComponent.calculatePA(qProfileOriginal.values, uProfileOriginal.values);
                if (this.widgetStore.smoothingStore.type !== SmoothingType.NONE) {
                    qProfileSmoothed = Array.prototype.slice.call(qProfileSmoothedValues.y);
                    uProfileSmoothed = Array.prototype.slice.call(uProfileSmoothedValues.y);
                    qSmoothedX = Array.from(qProfileSmoothedValues.x);
                    uSmoothedX = Array.from(uProfileSmoothedValues.x);
                    if (qProfileSmoothedValues.y && uProfileSmoothedValues.y) {
                        piProfileSmoothed = StokesAnalysisComponent.calculatePI(qProfileSmoothedValues.y, uProfileSmoothedValues.y);
                        paProfileSmoothed = StokesAnalysisComponent.calculatePA(qProfileSmoothedValues.y, uProfileSmoothedValues.y);
                    }
                }
                if (this.widgetStore.isFractionalPolVisible) {
                    const iProfileOriginal = this.profileStore.getProfile(StokesCoordinate.TotalIntensity, statsType);
                    if (iProfileOriginal && iProfileOriginal.values) {
                        piProfile = StokesAnalysisComponent.calculateFractionalPol(piProfile, iProfileOriginal.values);
                        qProfile = StokesAnalysisComponent.calculateFractionalPol(qProfile, iProfileOriginal.values);
                        uProfile = StokesAnalysisComponent.calculateFractionalPol(uProfile, iProfileOriginal.values);
                        if (this.widgetStore.smoothingStore.type !== SmoothingType.NONE) {
                            const iProfileSmoothedValues = this.widgetStore.smoothingStore.getSmoothingValues(this.widgetStore.effectiveFrame.channelValues, iProfileOriginal.values);
                            if (iProfileSmoothedValues.y) {
                                piProfileSmoothed = StokesAnalysisComponent.calculateFractionalPol(piProfileSmoothed, iProfileSmoothedValues.y);
                                qProfileSmoothed = StokesAnalysisComponent.calculateFractionalPol(qProfileSmoothed, iProfileSmoothedValues.y);
                                uProfileSmoothed = StokesAnalysisComponent.calculateFractionalPol(uProfileSmoothed, iProfileSmoothedValues.y);
                            }
                        }
                        return {
                            qProfile,
                            qProfileSmoothed,
                            qSmoothedX,
                            uProfile,
                            uProfileSmoothed,
                            uSmoothedX,
                            piProfile,
                            piProfileSmoothed,
                            paProfile,
                            paProfileSmoothed,
                            qProgress: qProfileOriginal.progress,
                            uProgress: uProfileOriginal.progress,
                            iProgress: iProfileOriginal.progress
                        };
                    }
                }
                return {
                    qProfile,
                    qProfileSmoothed,
                    qSmoothedX,
                    uProfile,
                    uProfileSmoothed,
                    uSmoothedX,
                    piProfile,
                    piProfileSmoothed,
                    paProfile,
                    paProfileSmoothed,
                    qProgress: qProfileOriginal.progress,
                    uProgress: uProfileOriginal.progress,
                    iProgress: 1
                };
            }
        }
        return null;
    }

    private getSmoothedSourceChannelRanges(channelValues: Array<number>, smoothedLength: number): SourceChannelRange[] | undefined {
        if (this.widgetStore.smoothingStore.type !== SmoothingType.BINNING) {
            return undefined;
        }

        const binWidth = this.widgetStore.smoothingStore.binWidth;
        const sourceRanges: SourceChannelRange[] = [];
        for (let index = 0; index < smoothedLength; index++) {
            const start = index * binWidth;
            const end = Math.min(start + binWidth, channelValues.length);
            if (start >= end) {
                return undefined;
            }
            const sourceChannels = channelValues.slice(start, end);
            const sourceRange = minMaxArray(sourceChannels);
            sourceRanges.push({min: sourceRange.minVal, max: sourceRange.maxVal});
        }
        return sourceRanges;
    }

    private getChartAreaWH(chartArea: ChartArea): {width: number; height: number} {
        if (chartArea && chartArea.right && chartArea.bottom) {
            return {width: Math.abs(chartArea.right - chartArea.left), height: Math.abs(chartArea.bottom - chartArea.top)};
        } else {
            return {width: 0, height: 0};
        }
    }

    private resizeScatterData(xMin: number, xMax: number, yMin: number, yMax: number): Border {
        if (!this.widgetStore.areAxesEqual) {
            return {xMin: xMin, xMax: xMax, yMin: yMin, yMax: yMax};
        }
        let xLimit = Math.max(Math.abs(xMin), Math.abs(xMax));
        let yLimit = Math.max(Math.abs(yMin), Math.abs(yMax));
        if (this.widgetStore.scatterChartArea) {
            const currentChartArea = this.getChartAreaWH(this.widgetStore.scatterChartArea);
            if (currentChartArea.width !== 0 && currentChartArea.height !== 0) {
                const ratio = currentChartArea.width / currentChartArea.height;
                if (ratio < 1) {
                    yLimit = yLimit * (1 / ratio);
                }
                if (ratio > 1) {
                    xLimit = xLimit * ratio;
                }
            }
        }
        return {xMin: -xLimit, xMax: xLimit, yMin: -yLimit, yMax: yLimit};
    }

    private calculateXYborder(xValues: Array<number>, yValues: Array<number>, isLinePlots: boolean, type: StokesCoordinate): Border {
        const xBounds = minMaxArray(xValues);
        const yBounds = minMaxArray(yValues);
        let xMin = xBounds.minVal;
        let xMax = xBounds.maxVal;
        let yMin = yBounds.minVal;
        let yMax = yBounds.maxVal;

        if (!this.widgetStore.isLinePlotsAutoScaledX && isLinePlots) {
            const localXMin = clamp(this.widgetStore.sharedMinX ?? xMin, xMin, xMax);
            const localXMax = clamp(this.widgetStore.sharedMaxX ?? xMax, xMin, xMax);
            xMin = localXMin;
            xMax = localXMax;
        }

        if (yMin === Number.MAX_VALUE) {
            yMin = Number.NEGATIVE_INFINITY;
            yMax = Number.POSITIVE_INFINITY;
        }

        if (!this.widgetStore.isPolAngleAutoScaledY && isLinePlots && type === StokesCoordinate.PolarizationAngle) {
            const localYMin = clamp(this.widgetStore.polAngleMinY ?? yMin, yMin, yMax);
            const localYMax = clamp(this.widgetStore.polAngleMaxY ?? yMax, yMin, yMax);
            yMin = localYMin;
            yMax = localYMax;
        }
        if (!this.widgetStore.isPolIntensityAutoScaledY && isLinePlots && type === StokesCoordinate.PolarizedIntensity) {
            const localYMin = clamp(this.widgetStore.polIntensityMinY ?? yMin, yMin, yMax);
            const localYMax = clamp(this.widgetStore.polIntensityMaxY ?? yMax, yMin, yMax);
            yMin = localYMin;
            yMax = localYMax;
        }
        if (!this.widgetStore.isQULinePlotAutoScaledY && isLinePlots && (type === StokesCoordinate.LinearPolarizationQ || type === StokesCoordinate.LinearPolarizationU)) {
            const localYMin = clamp(this.widgetStore.quMinY ?? yMin, yMin, yMax);
            const localYMax = clamp(this.widgetStore.quMaxY ?? yMax, yMin, yMax);
            yMin = localYMin;
            yMax = localYMax;
        } else if (isLinePlots) {
            // extend y range a bit gor line plots
            const range = yMax - yMin;
            yMin -= range * VERTICAL_RANGE_PADDING;
            yMax += range * VERTICAL_RANGE_PADDING;
        }
        return {xMin, xMax, yMin, yMax};
    }

    private assembleLinePlotData(
        profile: Array<number>,
        channelValues: Array<number>,
        type: StokesCoordinate
    ): {
        dataset: Array<Point2D>;
        border: Border;
    } | null {
        if (profile && profile.length && channelValues && profile.length === channelValues.length) {
            const border = this.calculateXYborder(channelValues, profile, true, type);
            const values: Array<{x: number; y: number}> = [];
            for (let i = 0; i < channelValues.length; i++) {
                const x = channelValues[i];
                const y = profile[i];

                if (x < border.xMin || x > border.xMax || y < border.yMin || y > border.yMax) {
                    values.push({x: x, y: NaN});
                } else {
                    values.push({x, y});
                }
            }
            return {dataset: values, border};
        }
        return null;
    }

    private assembleScatterPlotData(
        qProfile: Array<number>,
        uProfile: Array<number>,
        type: StokesCoordinate,
        channelValues?: Array<number>,
        sourceChannelRanges?: SourceChannelRange[]
    ): {
        dataset: Array<Point3D>;
        border: Border;
    } | null {
        const frame = this.widgetStore.effectiveFrame;
        const profileChannelValues = channelValues ?? frame?.channelValues;
        if (qProfile && qProfile.length && uProfile && uProfile.length && frame && profileChannelValues && profileChannelValues.length && qProfile.length === uProfile.length && qProfile.length === profileChannelValues.length) {
            const border = this.calculateXYborder(qProfile, uProfile, false, type);
            const values: Array<Point3D> = [];
            // centered origin and equal scaler
            const equalScalerBorder = this.resizeScatterData(border.xMin, border.xMax, border.yMin, border.yMax);
            // the visible scatter range: zoomed bounds when the user has zoomed, otherwise the full plot range
            const widgetStore = this.widgetStore;
            const visibleBorder: Border = widgetStore.areAxesEqual
                ? {
                      xMin: widgetStore.quScatterEqualXmin ?? equalScalerBorder.xMin,
                      xMax: widgetStore.quScatterEqualXmax ?? equalScalerBorder.xMax,
                      yMin: widgetStore.quScatterEqualYmin ?? equalScalerBorder.yMin,
                      yMax: widgetStore.quScatterEqualYmax ?? equalScalerBorder.yMax
                  }
                : {
                      xMin: widgetStore.quScatterMinX ?? equalScalerBorder.xMin,
                      xMax: widgetStore.quScatterMaxX ?? equalScalerBorder.xMax,
                      yMin: widgetStore.quScatterMinY ?? equalScalerBorder.yMin,
                      yMax: widgetStore.quScatterMaxY ?? equalScalerBorder.yMax
                  };
            this.widgetStore.scatterOutRangePointsZIndex = [];
            for (let i = 0; i < profileChannelValues.length; i++) {
                const x = qProfile[i];
                const y = uProfile[i];
                const z = profileChannelValues[i];
                const sourceRange = sourceChannelRanges?.[i];
                const point: Point3D | SmoothedPoint3D = sourceRange ? {x, y, z, sourceZMin: sourceRange.min, sourceZMax: sourceRange.max} : {x, y, z};
                values.push(point);

                // update line plot color array
                if (x < visibleBorder.xMin || x > visibleBorder.xMax || y < visibleBorder.yMin || y > visibleBorder.yMax) {
                    this.widgetStore.scatterOutRangePointsZIndex.push(this.getSourceChannelRange(point));
                }
            }
            return {dataset: values, border: equalScalerBorder};
        }
        return null;
    }

    private compareVariable(a: number, b: number, c: number, d: number): boolean {
        return a === b && a === c && a === d && a !== null;
    }

    private getScatterColor(percentage: number, isReversed: boolean): string {
        const colorMap = this.widgetStore.colorPixel.color;
        const mapSize = this.widgetStore.colorPixel.size;
        if (isReversed) {
            percentage = 1 - percentage;
        }
        const index = Math.round(percentage * (mapSize - 1)) * 4;
        const opacity = this.widgetStore.pointTransparency ? this.widgetStore.pointTransparency : 1;
        return `rgba(${colorMap[index]}, ${colorMap[index + 1]}, ${colorMap[index + 2]}, ${opacity})`;
    }

    /** Returns the values along the spectral axis of the first and the last color: those that the line plots show. */
    private getScatterColorRange(data: Array<Point3D>, {xMin, xMax}: {xMin: number; xMax: number}): {minVal: number; maxVal: number} {
        return minMaxPointArrayZ(
            data.filter(point => {
                const {min, max} = this.getSourceChannelRange(point);
                return max >= xMin && min <= xMax;
            })
        );
    }

    private fillScatterColor(data: Array<Point3D>, interactionBorder: {xMin: number; xMax: number}, isZIndexEnabled: boolean): Array<string> {
        const scatterColors: string[] = [];
        const widgetStore = this.widgetStore;
        if (data && data.length && isZIndexEnabled && interactionBorder && widgetStore) {
            const xlinePlotRange = interactionBorder;
            const outOfRangeColor = `hsla(0, 0%, 50%, ${this.opacityOutRange})`;
            const frame = widgetStore.effectiveFrame;
            if (!frame) {
                return scatterColors;
            }
            const isColorMapReversed = this.getColorMapOrder(frame);
            const minMaxZ = this.getScatterColorRange(data, xlinePlotRange);
            for (let index = 0; index < data.length; index++) {
                const point = data[index];
                let pointColor = this.pointDefaultColor;
                let isOutOfRange = true;
                const sourceRange = this.getSourceChannelRange(point);
                if (sourceRange.max >= xlinePlotRange.xMin && sourceRange.min <= xlinePlotRange.xMax) {
                    isOutOfRange = false;
                }
                let percentage = point.z !== undefined ? (point.z - minMaxZ.minVal) / (minMaxZ.maxVal - minMaxZ.minVal) : 0;
                if (widgetStore.isInvertedColorMap) {
                    percentage = 1 - percentage;
                }
                pointColor = isOutOfRange ? outOfRangeColor : this.getScatterColor(percentage, isColorMapReversed);
                scatterColors.push(pointColor);
            }
        }
        return scatterColors;
    }

    private fillLineColor(data: Array<Point2D>, lineColor: string): Array<string> {
        const lineColors: string[] = [];
        if (data && data.length && lineColor) {
            for (let index = 0; index < data.length; index++) {
                const point = data[index];
                if (!(this.widgetStore.scatterOutRangePointsZIndex && this.widgetStore.scatterOutRangePointsZIndex.some(range => point.x >= range.min && point.x <= range.max))) {
                    lineColors.push(lineColor);
                } else {
                    lineColors.push(this.multicolorLineColorOutRange);
                }
            }
        }
        return lineColors;
    }

    private closestChannel(channel: number, data: Array<Point3D>): Point3D {
        const sourcePoint = data.find(point => this.isChannelInSourceRange(channel, point));
        if (sourcePoint) {
            return sourcePoint;
        }
        return data.reduce((closest, point) => (Math.abs((point.z ?? 0) - channel) < Math.abs((closest.z ?? 0) - channel) ? point : closest), data[0]);
    }

    private getScatterChannel(data: Array<Point3D>, channel: {channelCurrent: number; channelHovered: number}, isZIndexEnabled: boolean): {currentChannel: Point3D; hoveredChannel: Point3D} {
        const indicator = {currentChannel: data[0], hoveredChannel: data[0]};
        if (data && data.length && isZIndexEnabled && channel) {
            const channelCurrent = channel.channelCurrent;
            const channelHovered = channel.channelHovered;
            if (channelCurrent !== undefined && channelCurrent !== null) {
                indicator.currentChannel = this.matchXYindex(channelCurrent, data);
                if (channelHovered !== undefined && channelHovered !== null) {
                    const close = this.closestChannel(channelHovered, data);
                    if (this.channelBorder && this.channelBorder.xMin !== 0) {
                        const closeRange = this.getSourceChannelRange(close);
                        if (closeRange.min > this.channelBorder.xMax || closeRange.max < this.channelBorder.xMin || !this.widgetStore.isMouseMoveIntoLinePlots) {
                            indicator.hoveredChannel = indicator.currentChannel;
                        } else {
                            indicator.hoveredChannel = close;
                        }
                    } else {
                        indicator.hoveredChannel = close;
                    }
                }
            }
        }
        return indicator;
    }

    @computed get plotData(): {
        qValues: {dataset: Array<Point2D>; border: Border};
        uValues: {dataset: Array<Point2D>; border: Border};
        piValues: {dataset: Array<Point2D>; border: Border};
        paValues: {dataset: Array<Point2D>; border: Border};
        qSmoothedValues: {dataset: Array<Point2D>; border: Border};
        uSmoothedValues: {dataset: Array<Point2D>; border: Border};
        piSmoothedValues: {dataset: Array<Point2D>; border: Border};
        paSmoothedValues: {dataset: Array<Point2D>; border: Border};
        quValues: {dataset: Array<Point3D>; border: Border};
        quSmoothedValues: {dataset: Array<Point3D>; border: Border};
        qProgress: number;
        uProgress: number;
        iProgress: number;
    } | null {
        const frame = this.widgetStore.effectiveFrame;
        if (!frame) {
            return null;
        }

        let compositeProfile: {
            qProfile: Array<number>;
            uProfile: Array<number>;
            piProfile: Array<number>;
            paProfile: Array<number>;
            qProfileSmoothed: Array<number>;
            uProfileSmoothed: Array<number>;
            qSmoothedX: Array<number>;
            uSmoothedX: Array<number>;
            piProfileSmoothed: Array<number>;
            paProfileSmoothed: Array<number>;
            qProgress: number;
            uProgress: number;
            iProgress: number;
        } | null = null;
        const regionId = this.widgetStore.effectiveRegionId;
        if (frame.regionSet) {
            const region = frame.regionSet.regions.find(r => r.regionId === regionId);
            if (region) {
                compositeProfile = this.calculateCompositeProfile(region.isClosedRegion ? this.widgetStore.statsType : CARTA.StatsType.Sum);
            }
        }
        const channelInfo = frame.channelInfo;
        if (compositeProfile && channelInfo) {
            const quDic = this.assembleScatterPlotData(compositeProfile.qProfile, compositeProfile.uProfile, StokesCoordinate.PolarizationQU);
            const smoothedSourceChannelRanges = this.getSmoothedSourceChannelRanges(frame.channelValues, compositeProfile.qSmoothedX.length);
            const quSmoothedDic = this.assembleScatterPlotData(compositeProfile.qProfileSmoothed, compositeProfile.uProfileSmoothed, StokesCoordinate.PolarizationQU, compositeProfile.qSmoothedX, smoothedSourceChannelRanges);
            const piDic = this.assembleLinePlotData(compositeProfile.piProfile, frame.channelValues, StokesCoordinate.PolarizedIntensity);
            const paDic = this.assembleLinePlotData(compositeProfile.paProfile, frame.channelValues, StokesCoordinate.PolarizationAngle);
            const qDic = this.assembleLinePlotData(compositeProfile.qProfile, frame.channelValues, StokesCoordinate.LinearPolarizationQ);
            const uDic = this.assembleLinePlotData(compositeProfile.uProfile, frame.channelValues, StokesCoordinate.LinearPolarizationU);
            const piSmoothedDic = this.assembleLinePlotData(compositeProfile.piProfileSmoothed, compositeProfile.qSmoothedX, StokesCoordinate.PolarizedIntensity);
            const paSmoothedDic = this.assembleLinePlotData(compositeProfile.paProfileSmoothed, compositeProfile.qSmoothedX, StokesCoordinate.PolarizationAngle);
            const qSmoothedDic = this.assembleLinePlotData(compositeProfile.qProfileSmoothed, compositeProfile.qSmoothedX, StokesCoordinate.LinearPolarizationQ);
            const uSmoothedDic = this.assembleLinePlotData(compositeProfile.uProfileSmoothed, compositeProfile.uSmoothedX, StokesCoordinate.LinearPolarizationU);

            // Create fallback empty datasets for null results
            const emptyDataset = {dataset: new Array<Point2D>(), border: {xMin: 0, xMax: 0, yMin: 0, yMax: 0}};
            const emptyScatterDataset = {dataset: new Array<Point3D>(), border: {xMin: 0, xMax: 0, yMin: 0, yMax: 0}};

            return {
                qValues: qDic || emptyDataset,
                uValues: uDic || emptyDataset,
                piValues: piDic || emptyDataset,
                paValues: paDic || emptyDataset,
                qSmoothedValues: qSmoothedDic || emptyDataset,
                uSmoothedValues: uSmoothedDic || emptyDataset,
                piSmoothedValues: piSmoothedDic || emptyDataset,
                paSmoothedValues: paSmoothedDic || emptyDataset,
                quValues: quDic || emptyScatterDataset,
                quSmoothedValues: quSmoothedDic || emptyScatterDataset,
                qProgress: compositeProfile.qProgress,
                uProgress: compositeProfile.uProgress,
                iProgress: compositeProfile.iProgress
            };
        }
        return null;
    }

    private fillProfilerDataInLinePlots = (
        quDataset: readonly Point3D[],
        piDataset: readonly Point2D[],
        paDataset: readonly Point2D[],
        lineCursorProfiler: number,
        profilerData: {q: number; u: number; pi: number; pa: number; channel: number}
    ) => {
        const piNearest = binarySearchByX(piDataset, lineCursorProfiler);
        const paNearest = binarySearchByX(paDataset, lineCursorProfiler);
        if (piNearest && piNearest.point && paNearest && paNearest.point) {
            const cursor = this.matchXYindex(piNearest.point.x, quDataset);
            profilerData.q = cursor.x;
            profilerData.u = cursor.y;
            profilerData.channel = cursor.z ?? 0;
            profilerData.pi = piNearest.point.y;
            profilerData.pa = paNearest.point.y;
        }
    };

    private fillProfilerDataInScatterPlots = (
        quDataset: readonly Point3D[],
        piDataset: readonly Point2D[],
        paDataset: readonly Point2D[],
        scatterCursorProfiler: Point3D,
        profilerData: {q: number; u: number; pi: number; pa: number; channel: number}
    ) => {
        const minIndex = closestPointIndexToCursor(scatterCursorProfiler, quDataset);
        if (minIndex >= 0) {
            const currentScatterData = quDataset[minIndex];
            if (currentScatterData && currentScatterData.z !== undefined) {
                const piNearest = binarySearchByX(piDataset, currentScatterData.z);
                const paNearest = binarySearchByX(paDataset, currentScatterData.z);
                profilerData.q = currentScatterData.x;
                profilerData.u = currentScatterData.y;
                if (piNearest && piNearest.point && paNearest && paNearest.point) {
                    profilerData.channel = piNearest.point.x;
                    profilerData.pi = piNearest.point.y;
                    profilerData.pa = paNearest.point.y;
                }
            }
        }
    };

    private getCursorInfo = (
        quDataset: readonly Point3D[],
        piDataset: readonly Point2D[],
        paDataset: readonly Point2D[],
        scatterCursorProfiler: Point3D,
        lineCursorProfiler: number,
        scatterCursorImage: Point3D,
        lineCursorImage: number
    ): {isMouseEntered: boolean; quValue: Point2D; channel: number; pi: number; pa: number; xUnit: string} | null => {
        let cursorInfo: {isMouseEntered: boolean; quValue: Point2D; channel: number; pi: number; pa: number; xUnit: string} | null = null;
        const isMouseEntered = this.widgetStore.isMouseMoveIntoLinePlots || this.widgetStore.isMouseMoveIntoScatterPlots;
        const xUnit = this.widgetStore.effectiveFrame ? this.widgetStore.effectiveFrame.spectralUnitStr : "Channel";
        if (isMouseEntered) {
            const profilerData = {q: NaN, u: NaN, pi: NaN, pa: NaN, channel: NaN};
            if (this.widgetStore.isMouseMoveIntoLinePlots) {
                this.fillProfilerDataInLinePlots(quDataset, piDataset, paDataset, lineCursorProfiler, profilerData);
            }
            if (this.widgetStore.isMouseMoveIntoScatterPlots) {
                this.fillProfilerDataInScatterPlots(quDataset, piDataset, paDataset, scatterCursorProfiler, profilerData);
            }
            cursorInfo = {
                isMouseEntered: isMouseEntered,
                quValue: {x: profilerData.q, y: profilerData.u},
                channel: profilerData.channel,
                pi: profilerData.pi,
                pa: profilerData.pa,
                xUnit: xUnit
            };
        } else {
            const piNearest = binarySearchByX(piDataset, lineCursorImage);
            const paNearest = binarySearchByX(paDataset, lineCursorImage);
            cursorInfo = {
                isMouseEntered: isMouseEntered,
                quValue: {x: scatterCursorImage ? scatterCursorImage.x : NaN, y: scatterCursorImage ? scatterCursorImage.y : NaN},
                channel: lineCursorImage,
                pi: piNearest && piNearest.point ? piNearest.point.y : NaN,
                pa: paNearest && paNearest.point ? paNearest.point.y : NaN,
                xUnit: xUnit
            };
        }
        return cursorInfo;
    };

    private genProfilerInfo = (): string[] => {
        const profilerInfo: string[] = [];
        if (!this.cursorInfo || this.cursorInfo.quValue.x === null || this.cursorInfo.quValue.y === null || isNaN(this.cursorInfo.quValue.x) || isNaN(this.cursorInfo.quValue.y)) {
            return profilerInfo;
        }
        const frame = this.widgetStore.effectiveFrame;
        if (frame && this.plotData) {
            const xLabel = this.cursorInfo.xUnit === "Channel" ? "Channel " + toFixed(this.cursorInfo.channel) : formatNumber(this.cursorInfo.channel, 6) + " " + this.cursorInfo.xUnit;
            const isFractionalPol = this.widgetStore.isFractionalPolVisible;
            const qLabel = isFractionalPol ? ", Q/I: " : ", Q: ";
            const uLabel = isFractionalPol ? ", U/I: " : ", U: ";
            const piLabel = isFractionalPol ? ", PI/I: " : ", PI: ";
            const cursorString =
                "(" + xLabel + qLabel + formatNumber(this.cursorInfo.quValue.x, 3) + uLabel + formatNumber(this.cursorInfo.quValue.y, 3) + piLabel + formatNumber(this.cursorInfo.pi, 3) + ", PA: " + toFixed(this.cursorInfo.pa, 2) + ")";
            profilerInfo.push(`${this.cursorInfo.isMouseEntered ? "Cursor:" : "Data:"} ${cursorString}`);
        }
        return profilerInfo;
    };

    render() {
        const appStore = AppStore.Instance;
        if (!this.widgetStore) {
            return <NonIdealState icon={"error"} title={"Missing profile"} description={"Profile not found"} />;
        }
        const frame = this.widgetStore.effectiveFrame;
        const imageName = this.widgetStore.effectiveFrame ? this.widgetStore.effectiveFrame.filename : undefined;
        const exportNames = getStokesExportNames(this.widgetStore.isFractionalPolVisible);
        const quLinePlotProps: LinePlotComponentProps = {
            xLabel: "Channel",
            yLabel: "Value",
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            plotName: "quLine",
            tickTypeY: TickType.Scientific,
            shouldShowXAxisTicks: false,
            shouldShowXAxisLabel: false,
            shouldShowLegend: true,
            xTickMarkLength: 0,
            graphCursorMoved: this.onGraphCursorMoved,
            isGroupSubPlot: true,
            shouldScrollZoom: true,
            graphZoomedX: this.widgetStore.setSharedXBounds,
            graphZoomedY: this.widgetStore.setQULinePlotYBounds,
            graphZoomedXY: this.widgetStore.setQULinePlotsXYBounds,
            graphZoomReset: this.widgetStore.clearLinePlotsXYBounds,
            graphClicked: this.onChannelChanged,
            markers: [],
            mouseEntered: this.widgetStore.setMouseMoveIntoLinePlots,
            multiColorMultiLinesColors: new Map(),
            // settings
            plotType: this.widgetStore.plotType,
            borderWidth: this.widgetStore.lineWidth,
            pointRadius: this.widgetStore.linePlotPointSize,
            multiPlotPropsMap: new Map<string, MultiPlotProps>()
        };

        const piLinePlotProps: LinePlotComponentProps = {
            xLabel: "Channel",
            yLabel: "Value",
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            ...exportNames.pi,
            tickTypeY: TickType.Scientific,
            shouldShowXAxisTicks: false,
            shouldShowXAxisLabel: false,
            xTickMarkLength: 0,
            graphCursorMoved: this.onGraphCursorMoved,
            isGroupSubPlot: true,
            shouldScrollZoom: true,
            graphZoomedX: this.widgetStore.setSharedXBounds,
            graphZoomedY: this.widgetStore.setPolIntensityYBounds,
            graphZoomedXY: this.widgetStore.setPolIntensityXYBounds,
            graphZoomReset: this.widgetStore.clearLinePlotsXYBounds,
            graphClicked: this.onChannelChanged,
            markers: [],
            mouseEntered: this.widgetStore.setMouseMoveIntoLinePlots,
            // settings
            plotType: this.widgetStore.plotType,
            borderWidth: this.widgetStore.lineWidth,
            pointRadius: this.widgetStore.linePlotPointSize,
            multiPlotPropsMap: new Map<string, MultiPlotProps>(),
            order: 1
        };

        const paLinePlotProps: LinePlotComponentProps = {
            xLabel: "Channel",
            yLabel: "Value",
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            ...exportNames.pa,
            tickTypeY: TickType.Integer,
            shouldShowXAxisTicks: true,
            shouldShowXAxisLabel: true,
            graphCursorMoved: this.onGraphCursorMoved,
            isGroupSubPlot: true,
            shouldScrollZoom: true,
            graphZoomedX: this.widgetStore.setSharedXBounds,
            graphZoomedY: this.widgetStore.setPolAngleYBounds,
            graphZoomedXY: this.widgetStore.setPolAngleXYBounds,
            graphZoomReset: this.widgetStore.clearLinePlotsXYBounds,
            graphClicked: this.onChannelChanged,
            markers: [],
            mouseEntered: this.widgetStore.setMouseMoveIntoLinePlots,
            // settings
            plotType: this.widgetStore.plotType,
            borderWidth: this.widgetStore.lineWidth,
            pointRadius: this.widgetStore.linePlotPointSize,
            multiPlotPropsMap: new Map<string, MultiPlotProps>(),
            order: 1
        };

        let scatterColorbarProps: ScatterColorbarProps | undefined;
        const quScatterPlotProps: ScatterPlotComponentProps = {
            xLabel: "Channel",
            yLabel: "Channel",
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            ...exportNames.qu,
            tickTypeX: TickType.Scientific,
            tickTypeY: TickType.Scientific,
            shouldShowXAxisTicks: true,
            shouldShowXAxisLabel: true,
            plotType: PlotType.POINTS,
            zeroLineWidth: this.widgetStore.referenceAxesThickness,
            xZeroLineColor: this.widgetStore.referenceAxesColor,
            shouldShowZeroLine: this.widgetStore.shouldShowReferenceAxes,
            isGroupSubPlot: true,
            colorRangeEnd: 240,
            isZIndex: true,
            graphCursorMoved: this.onScatterGraphCursorMoved,
            graphClicked: this.onScatterChannelChanged,
            graphZoomReset: this.widgetStore.clearScatterPlotXYBounds,
            mouseEntered: this.widgetStore.setMouseMoveIntoScatterPlots,
            shouldScrollZoom: true,
            graphZoomedXY: this.widgetStore.areAxesEqual ? this.widgetStore.setQUScatterPlotEqualXYBounds : this.widgetStore.setQUScatterPlotXYBounds,
            updateChartArea: this.widgetStore.setScatterChartAres,
            // settings
            pointRadius: this.widgetStore.scatterPlotPointSize
        };

        const className = "profile-container-" + StokesAnalysisComponent.calculateLayout(this.width, this.height);
        let interactionBorder = {xMin: 0, xMax: 0};
        if (this.profileStore && frame) {
            const cursorX = {
                profiler: this.widgetStore.linePlotcursorX,
                image: this.currentChannelValue,
                unit: frame.spectralUnitStr
            };
            const currentPlotData = this.plotData;
            const channel = {channelCurrent: 0, channelHovered: 0};
            if (currentPlotData && currentPlotData.piValues && currentPlotData.paValues && currentPlotData.qValues && currentPlotData.uValues && currentPlotData.quValues) {
                piLinePlotProps.data = currentPlotData.piValues.dataset;
                paLinePlotProps.data = currentPlotData.paValues.dataset;
                quScatterPlotProps.data = this.widgetStore.smoothingStore.type === SmoothingType.NONE ? currentPlotData.quValues.dataset : currentPlotData.quSmoothedValues.dataset;

                const lineOpacity = this.minProgress < 1.0 ? 0.15 + this.minProgress / 4.0 : 1.0;
                quLinePlotProps.opacity = lineOpacity;
                piLinePlotProps.opacity = lineOpacity;
                paLinePlotProps.opacity = lineOpacity;
                quLinePlotProps.opacity = lineOpacity;

                const primaryLineColor = getColorForTheme(this.widgetStore.primaryLineColor);
                const ulinePlotColor = getColorForTheme(this.widgetStore.secondaryLineColor);
                piLinePlotProps.lineColor = primaryLineColor;
                paLinePlotProps.lineColor = primaryLineColor;

                const qPlotProps: MultiPlotProps = {
                    imageName: imageName ?? "Unknown",
                    ...exportNames.q,
                    data: currentPlotData.qValues.dataset,
                    type: this.widgetStore.plotType,
                    borderColor: primaryLineColor,
                    order: 1
                };
                const uPlotProps: MultiPlotProps = {
                    imageName: imageName ?? "Unknown",
                    ...exportNames.u,
                    data: currentPlotData.uValues.dataset,
                    type: this.widgetStore.plotType,
                    borderColor: ulinePlotColor,
                    order: 1
                };
                if (quLinePlotProps.multiPlotPropsMap) {
                    quLinePlotProps.multiPlotPropsMap.set(StokesCoordinate.LinearPolarizationQ, qPlotProps);
                    quLinePlotProps.multiPlotPropsMap.set(StokesCoordinate.LinearPolarizationU, uPlotProps);
                }

                const smoothingStore = this.widgetStore.smoothingStore;
                if (smoothingStore.type !== SmoothingType.NONE && currentPlotData.qSmoothedValues && currentPlotData.uSmoothedValues && currentPlotData.piSmoothedValues && currentPlotData.piSmoothedValues) {
                    const smoothedQPlotProps: MultiPlotProps = {
                        imageName: imageName ?? "Unknown",
                        ...getSmoothedStokesExportName(exportNames.q),
                        data: currentPlotData.qSmoothedValues.dataset,
                        type: smoothingStore.lineType,
                        borderColor: primaryLineColor,
                        borderWidth: this.widgetStore.lineWidth + 1,
                        pointRadius: this.widgetStore.linePlotPointSize + 1
                    };
                    const smoothedUPlotProps: MultiPlotProps = {
                        imageName: imageName ?? "Unknown",
                        ...getSmoothedStokesExportName(exportNames.u),
                        data: currentPlotData.uSmoothedValues.dataset,
                        type: smoothingStore.lineType,
                        borderColor: ulinePlotColor,
                        borderWidth: this.widgetStore.lineWidth + 1,
                        pointRadius: this.widgetStore.linePlotPointSize + 1
                    };
                    const smoothedPiPlotProps: MultiPlotProps = {
                        imageName: imageName ?? "Unknown",
                        ...getSmoothedStokesExportName(exportNames.pi),
                        data: currentPlotData.piSmoothedValues.dataset,
                        type: smoothingStore.lineType,
                        borderColor: primaryLineColor,
                        borderWidth: this.widgetStore.lineWidth + 1,
                        pointRadius: this.widgetStore.linePlotPointSize + 1
                    };
                    const smoothedPaPlotProps: MultiPlotProps = {
                        imageName: imageName ?? "Unknown",
                        ...getSmoothedStokesExportName(exportNames.pa),
                        data: currentPlotData.paSmoothedValues.dataset,
                        type: smoothingStore.lineType,
                        borderColor: getColorForTheme(smoothingStore.colorMap.get(StokesCoordinate.PolarizationAngle) ?? primaryLineColor),
                        borderWidth: this.widgetStore.lineWidth + 1,
                        pointRadius: this.widgetStore.linePlotPointSize + 1
                    };
                    if (quLinePlotProps.multiPlotPropsMap) {
                        quLinePlotProps.multiPlotPropsMap.set(StokesCoordinate.LinearPolarizationQ + "_smoothed", smoothedQPlotProps);
                        quLinePlotProps.multiPlotPropsMap.set(StokesCoordinate.LinearPolarizationU + "_smoothed", smoothedUPlotProps);
                    }
                    if (piLinePlotProps.multiPlotPropsMap) {
                        piLinePlotProps.multiPlotPropsMap.set("smoothed", smoothedPiPlotProps);
                    }
                    if (paLinePlotProps.multiPlotPropsMap) {
                        paLinePlotProps.multiPlotPropsMap.set("smoothed", smoothedPaPlotProps);
                    }
                }

                const isDataLoaded = currentPlotData.qProgress === 1 && currentPlotData.uProgress === 1 && currentPlotData.iProgress === 1;
                let qlinePlotWithInteractionColor;
                let ulinePlotWithInteractionColor;
                if (smoothingStore.type !== SmoothingType.NONE && !smoothingStore.isOverlayOn) {
                    qlinePlotWithInteractionColor = isDataLoaded ? this.fillLineColor(currentPlotData.qValues.dataset, TRANSPARENT_COLOR) : [];
                    ulinePlotWithInteractionColor = isDataLoaded ? this.fillLineColor(currentPlotData.uValues.dataset, TRANSPARENT_COLOR) : [];
                    piLinePlotProps.multiColorSingleLineColors = isDataLoaded ? this.fillLineColor(currentPlotData.piValues.dataset, TRANSPARENT_COLOR) : [];
                    paLinePlotProps.multiColorSingleLineColors = isDataLoaded ? this.fillLineColor(currentPlotData.paValues.dataset, TRANSPARENT_COLOR) : [];
                } else {
                    qlinePlotWithInteractionColor = isDataLoaded ? this.fillLineColor(currentPlotData.qValues.dataset, primaryLineColor) : [];
                    ulinePlotWithInteractionColor = isDataLoaded ? this.fillLineColor(currentPlotData.uValues.dataset, ulinePlotColor) : [];
                    piLinePlotProps.multiColorSingleLineColors = isDataLoaded ? this.fillLineColor(currentPlotData.piValues.dataset, primaryLineColor) : [];
                    paLinePlotProps.multiColorSingleLineColors = isDataLoaded ? this.fillLineColor(currentPlotData.paValues.dataset, primaryLineColor) : [];
                }
                if (quLinePlotProps.multiColorMultiLinesColors) {
                    quLinePlotProps.multiColorMultiLinesColors.set(StokesCoordinate.LinearPolarizationQ, qlinePlotWithInteractionColor);
                    quLinePlotProps.multiColorMultiLinesColors.set(StokesCoordinate.LinearPolarizationU, ulinePlotWithInteractionColor);
                }

                const qBorder = currentPlotData.qValues.border;
                const uBorder = currentPlotData.uValues.border;
                const piBorder = currentPlotData.piValues.border;
                const paBorder = currentPlotData.paValues.border;
                const quBorder = currentPlotData.quValues.border;

                if (this.compareVariable(qBorder.xMin, uBorder.xMin, piBorder.xMin, paBorder.xMin) && this.compareVariable(qBorder.xMax, uBorder.xMax, piBorder.xMax, paBorder.xMax)) {
                    interactionBorder = {xMin: paBorder.xMin, xMax: paBorder.xMax};
                    this.channelBorder = {xMin: paBorder.xMin, xMax: paBorder.xMax};
                    if (this.widgetStore.isLinePlotsAutoScaledX) {
                        quLinePlotProps.xMin = qBorder.xMin;
                        quLinePlotProps.xMax = qBorder.xMax;
                        piLinePlotProps.xMin = piBorder.xMin;
                        piLinePlotProps.xMax = piBorder.xMax;
                        paLinePlotProps.xMin = paBorder.xMin;
                        paLinePlotProps.xMax = paBorder.xMax;
                    } else {
                        quLinePlotProps.xMin = this.widgetStore.sharedMinX;
                        quLinePlotProps.xMax = this.widgetStore.sharedMaxX;
                        piLinePlotProps.xMin = this.widgetStore.sharedMinX;
                        piLinePlotProps.xMax = this.widgetStore.sharedMaxX;
                        paLinePlotProps.xMin = this.widgetStore.sharedMinX;
                        paLinePlotProps.xMax = this.widgetStore.sharedMaxX;
                        interactionBorder = {xMin: this.widgetStore.sharedMinX ?? 0, xMax: this.widgetStore.sharedMaxX ?? 0};
                    }
                    const dataBackgroundColor = this.fillScatterColor(quScatterPlotProps.data, interactionBorder, true);
                    quScatterPlotProps.dataBackgroundColor = dataBackgroundColor;
                    if (this.widgetStore.isColorbarVisible && quScatterPlotProps.data?.length) {
                        const {minVal, maxVal} = this.getScatterColorRange(quScatterPlotProps.data, interactionBorder);
                        const isReversed = this.getColorMapOrder(frame) !== this.widgetStore.isInvertedColorMap;
                        const colorbarProps: ScatterColorbarProps = {
                            from: isReversed ? maxVal : minVal,
                            to: isReversed ? minVal : maxVal,
                            // Set below, with those of the line plots
                            label: "Channel",
                            isDarkMode: appStore.isDarkTheme,
                            getColor: position => this.getScatterColor(position, false)
                        };
                        if (maxVal > minVal) {
                            scatterColorbarProps = colorbarProps;
                            quScatterPlotProps.exportRightPadding = getScatterColorbarWidth(colorbarProps) * devicePixelRatio;
                            quScatterPlotProps.drawExport = (ctx, {top, bottom}) => drawScatterColorbar(ctx, colorbarProps, 0, top, bottom);
                        }
                    }

                    if (this.widgetStore.isQULinePlotAutoScaledY) {
                        quLinePlotProps.yMin = qBorder.yMin < uBorder.yMin ? qBorder.yMin : uBorder.yMin;
                        quLinePlotProps.yMax = qBorder.yMax > uBorder.yMax ? qBorder.yMax : uBorder.yMax;
                    } else {
                        quLinePlotProps.yMin = this.widgetStore.quMinY;
                        quLinePlotProps.yMax = this.widgetStore.quMaxY;
                    }

                    if (this.widgetStore.isPolIntensityAutoScaledY) {
                        piLinePlotProps.yMin = piBorder.yMin;
                        piLinePlotProps.yMax = piBorder.yMax;
                    } else {
                        piLinePlotProps.yMin = this.widgetStore.polIntensityMinY;
                        piLinePlotProps.yMax = this.widgetStore.polIntensityMaxY;
                    }

                    if (this.widgetStore.isPolAngleAutoScaledY) {
                        paLinePlotProps.yMin = paBorder.yMin;
                        paLinePlotProps.yMax = paBorder.yMax;
                    } else {
                        paLinePlotProps.yMin = this.widgetStore.polAngleMinY;
                        paLinePlotProps.yMax = this.widgetStore.polAngleMaxY;
                    }
                }

                if (this.widgetStore.areAxesEqual) {
                    quScatterPlotProps.xMin = this.widgetStore.quScatterEqualXmin !== undefined ? this.widgetStore.quScatterEqualXmin : quBorder.xMin;
                    quScatterPlotProps.xMax = this.widgetStore.quScatterEqualXmax !== undefined ? this.widgetStore.quScatterEqualXmax : quBorder.xMax;
                    quScatterPlotProps.yMin = this.widgetStore.quScatterEqualYmin !== undefined ? this.widgetStore.quScatterEqualYmin : quBorder.yMin;
                    quScatterPlotProps.yMax = this.widgetStore.quScatterEqualYmax !== undefined ? this.widgetStore.quScatterEqualYmax : quBorder.yMax;
                } else {
                    quScatterPlotProps.xMin = this.widgetStore.quScatterMinX !== undefined ? this.widgetStore.quScatterMinX : quBorder.xMin;
                    quScatterPlotProps.xMax = this.widgetStore.quScatterMaxX !== undefined ? this.widgetStore.quScatterMaxX : quBorder.xMax;
                    quScatterPlotProps.yMin = this.widgetStore.quScatterMinY !== undefined ? this.widgetStore.quScatterMinY : quBorder.yMin;
                    quScatterPlotProps.yMax = this.widgetStore.quScatterMaxY !== undefined ? this.widgetStore.quScatterMaxY : quBorder.yMax;
                }

                const imagePoint = cursorX.image !== null ? this.matchXYindex(cursorX.image, quScatterPlotProps.data) : {x: 0, y: 0, z: 0};
                const scatterCursorInfor = {
                    profiler: {x: this.widgetStore.scatterPlotCursorX, y: this.widgetStore.scatterPlotCursorY},
                    image: imagePoint,
                    unit: frame.spectralUnitStr
                };
                quScatterPlotProps.cursorXY = scatterCursorInfor;
                const cursorInfo = this.getCursorInfo(
                    quScatterPlotProps.data,
                    this.widgetStore.smoothingStore.type === SmoothingType.NONE ? currentPlotData.piValues.dataset : currentPlotData.piSmoothedValues.dataset,
                    this.widgetStore.smoothingStore.type === SmoothingType.NONE ? currentPlotData.paValues.dataset : currentPlotData.paSmoothedValues.dataset,
                    scatterCursorInfor.profiler,
                    cursorX.profiler,
                    scatterCursorInfor.image,
                    cursorX.image ?? 0
                );
                if (cursorInfo) {
                    this.cursorInfo = cursorInfo;
                }
                if (this.cursorInfo && this.cursorInfo.quValue) {
                    quScatterPlotProps.cursorNearestPoint = this.cursorInfo.quValue;
                }
            }

            paLinePlotProps.yLabel = "PA (Degrees)";
            if (this.widgetStore.isFractionalPolVisible) {
                quLinePlotProps.yLabel = "Value (%)";
                piLinePlotProps.yLabel = "PI/I (%)";
                quScatterPlotProps.xLabel = "Q/I (%)";
                quScatterPlotProps.yLabel = "U/I (%)";
            } else {
                quLinePlotProps.yLabel = "Value (" + frame.headerUnit + ")";
                piLinePlotProps.yLabel = "PI (" + frame.headerUnit + ")";
                quScatterPlotProps.xLabel = "Stokes Q (" + frame.headerUnit + ")";
                quScatterPlotProps.yLabel = "Stokes U (" + frame.headerUnit + ")";
            }

            if (frame.spectralAxis && !frame.isCoordChannel) {
                paLinePlotProps.xLabel = piLinePlotProps.xLabel = quLinePlotProps.xLabel = frame.spectralLabel;
            }

            paLinePlotProps.markers = [];
            piLinePlotProps.markers = [];
            quLinePlotProps.markers = [];

            if (this.cursorInfo && this.cursorInfo.channel && this.widgetStore.isMouseMoveIntoScatterPlots) {
                const lineCursorIndicator = {
                    value: this.cursorInfo.channel,
                    id: "marker-profiler-cursor-stokes2",
                    draggable: false,
                    horizontal: false,
                    color: appStore.isDarkTheme ? Colors.GRAY4 : Colors.GRAY2,
                    opacity: 0.8,
                    isMouseMove: !this.widgetStore.isMouseMoveIntoLinePlots,
                    interactionMarker: true
                };
                paLinePlotProps.markers.push(lineCursorIndicator);
                piLinePlotProps.markers.push(lineCursorIndicator);
                quLinePlotProps.markers.push(lineCursorIndicator);
            }

            if (cursorX.profiler !== null) {
                const cursor = {
                    value: cursorX.profiler,
                    id: "marker-profiler-cursor-stokes",
                    draggable: false,
                    horizontal: false,
                    color: appStore.isDarkTheme ? Colors.GRAY4 : Colors.GRAY2,
                    opacity: 0.8,
                    isMouseMove: !this.widgetStore.isMouseMoveIntoLinePlots
                };
                paLinePlotProps.markers.push(cursor);
                piLinePlotProps.markers.push(cursor);
                quLinePlotProps.markers.push(cursor);
                if (cursor && cursor.value !== undefined && cursor.value !== null) {
                    channel.channelHovered = cursor.value;
                }
            }

            if (cursorX.image !== null) {
                const channelCurrent = {
                    value: cursorX.image,
                    id: "marker-channel-current",
                    opacity: 0.4,
                    draggable: false,
                    horizontal: false
                };

                paLinePlotProps.markers.push(channelCurrent);
                piLinePlotProps.markers.push(channelCurrent);
                quLinePlotProps.markers.push(channelCurrent);

                if (this.requiredChannelValue !== null) {
                    const channelRequired = {
                        value: this.requiredChannelValue,
                        id: "marker-channel-required",
                        draggable: !AnimatorStore.Instance.isAnimationActive,
                        dragMove: this.onChannelChanged,
                        horizontal: false
                    };
                    paLinePlotProps.markers.push(channelRequired);
                    piLinePlotProps.markers.push(channelRequired);
                    quLinePlotProps.markers.push(channelRequired);
                }

                if (channelCurrent && channelCurrent.value && typeof channelCurrent.value !== "undefined") {
                    channel.channelCurrent = channelCurrent.value;
                }
            }

            if (quScatterPlotProps.data && quScatterPlotProps.data.length && interactionBorder) {
                const scatterChannelInteraction = this.getScatterChannel(quScatterPlotProps.data, channel, true);
                quScatterPlotProps.indicatorInteractionChannel = {
                    currentChannel: scatterChannelInteraction.currentChannel,
                    hoveredChannel: scatterChannelInteraction.hoveredChannel,
                    start: this.widgetStore.isMouseMoveIntoLinePlots
                };
            }

            paLinePlotProps.comments = this.exportHeaders;
            piLinePlotProps.comments = this.exportHeaders;
            quLinePlotProps.comments = this.exportHeaders;
            quScatterPlotProps.comments = this.exportQUScatterHeaders;
        }

        if (scatterColorbarProps) {
            scatterColorbarProps.label = quLinePlotProps.xLabel ?? "";
        }
        const {scatterChartArea} = this.widgetStore;
        return (
            <ResizeDetector onResize={this.onResize} throttleTime={33}>
                <div className={"stokes-widget"}>
                    <div className={className}>
                        <div className="profile-plot-toolbar">
                            <StokesAnalysisToolbarComponent widgetStore={this.widgetStore} id={this.widgetId} />
                        </div>
                        <div className="profile-plot-qup">
                            <div className="profile-plot-qu">
                                <LinePlotComponent {...quLinePlotProps} />
                            </div>
                            <div className="profile-plot-pi">
                                <LinePlotComponent {...piLinePlotProps} />
                            </div>
                            <div className="profile-plot-pa">
                                <LinePlotComponent {...paLinePlotProps} />
                            </div>
                        </div>
                        <div className="profile-plot-qvsu">
                            <div className="profile-plot-scatter">
                                <ScatterPlotComponent {...quScatterPlotProps} />
                            </div>
                            {scatterColorbarProps && scatterChartArea && <ScatterColorbar {...scatterColorbarProps} top={scatterChartArea.top} bottom={scatterChartArea.bottom} />}
                        </div>
                        <ProfilerInfoComponent info={this.genProfilerInfo()} />
                    </div>
                </div>
            </ResizeDetector>
        );
    }
}
