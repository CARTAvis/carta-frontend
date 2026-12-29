import * as React from "react";
import {Colors, FormGroup, HTMLSelect, NonIdealState} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import type {Tick} from "chart.js";
import * as _ from "lodash";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {LinePlotComponent, type LinePlotComponentProps, ProfilerInfoComponent, RegionSelectorComponent, ResizeDetector, VERTICAL_RANGE_PADDING} from "components/Shared";
import {HelpType, PlotType, Polarizations, SmoothingType, TickType} from "enums";
import {type Point2D, type WCSPoint2D} from "models";
import {AppStore, type DefaultWidgetConfig, type SpatialProfileStore, type WidgetProps} from "stores";
import {type FrameStore} from "stores/Frame";
import {SpatialProfileWidgetStore} from "stores/Widgets";
import {ASTSettingsString, binarySearchByX, clamp, formattedExponential, getColorForTheme, isAstBadPoint, isAstBadWCSPoint, setAstStringSystem, toFixed, transformPoint, TRANSPARENT_COLOR} from "utilities";

import {type MultiPlotProps} from "../Shared/LinePlot/PlotContainer/PlotContainerComponent";

import "./SpatialProfilerComponent.scss";

// The fixed size of the settings panel popover (excluding the show/hide button)
const AUTOSCALE_THROTTLE_TIME = 100;

@observer
export class SpatialProfilerComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "spatial-profiler",
            type: "spatial-profiler",
            minWidth: 250,
            minHeight: 250,
            defaultWidth: 650,
            defaultHeight: 250,
            title: "X Profile: Cursor",
            isCloseable: true,
            helpType: HelpType.SPATIAL_PROFILER
        };
    }

    private cachedFormattedCoordinates: string[];
    private widgetId: string;
    private readonly cachedWidgetStore: SpatialProfileWidgetStore;
    private readonly disposers: IReactionDisposer[] = [];

    @observable width: number = 650;
    @observable height: number = 250;

    // auto-scaling range
    @observable autoScaleHorizontalMin: number = 0;
    @observable autoScaleHorizontalMax: number = 1;

    get widgetStore(): SpatialProfileWidgetStore {
        return this.cachedWidgetStore;
    }

    @computed get profileStore(): SpatialProfileStore | undefined {
        const widgetStore = this.widgetStore;
        if (widgetStore.effectiveFrame) {
            const fileId = widgetStore.effectiveFrame.frameInfo.fileId;
            if (fileId !== undefined) {
                const profileKey = `${fileId}-${widgetStore.effectiveRegionId}`;
                return AppStore.Instance.spatialProfiles.get(profileKey);
            }
        }
        return undefined;
    }

    /** The pixel that the shown profile goes through */
    @computed get profilePoint() {
        return this.profileStore?.getPoint(this.widgetStore.fullCoordinate);
    }

    @computed get frame(): FrameStore | undefined {
        if (this.widgetStore) {
            return AppStore.Instance.getFrame(this.widgetStore.fileId) || undefined;
        } else {
            return undefined;
        }
    }

    @computed get plotData(): {
        values: Array<Point2D>;
        fullResolutionValues: Array<Point2D>;
        smoothingValues: Array<Point2D>;
        xMin: number;
        xMax: number;
        yMin: number;
        yMax: number;
        yMean: number;
        yRms: number;
        ySmoothedMean: number;
        ySmoothedRms: number;
    } | null {
        if (!this.frame || !this.width || !this.profileStore) {
            return null;
        }

        // Use accurate profiles from server-sent data
        const coordinateData = this.profileStore.getProfile(this.widgetStore.fullCoordinate);
        if (!(coordinateData && coordinateData.values && coordinateData.values.length)) {
            return null;
        } else {
            let xMin: number;
            let xMax: number;
            if (this.lineAxis) {
                if (this.widgetStore.isAutoScaledX) {
                    xMin = this.autoScaleHorizontalMin;
                    xMax = this.autoScaleHorizontalMax;
                } else {
                    xMin = clamp(this.widgetStore.minX ?? this.lineAxis.min, this.lineAxis.min, this.lineAxis.max);
                    xMax = clamp(this.widgetStore.maxX ?? this.lineAxis.max, this.lineAxis.min, this.lineAxis.max);
                }
            } else {
                if (this.widgetStore.isAutoScaledX) {
                    xMin = this.autoScaleHorizontalMin;
                    xMax = this.autoScaleHorizontalMax;
                } else {
                    const {width, height} = this.frame.frameInfo.fileInfoExtended;
                    const size = this.widgetStore.isXProfile ? width : height;
                    xMin = clamp(this.widgetStore.minX ?? 0, 0, size);
                    xMax = clamp(this.widgetStore.maxX ?? size, 0, size);
                }
                xMin = Math.floor(xMin);
                xMax = Math.floor(xMax);
            }

            let yMin = Number.MAX_VALUE;
            let yMax = -Number.MAX_VALUE;
            let yMean: number = 0;
            let yRms: number = 0;
            let ySmoothedMean: number = 0;
            let ySmoothedRms: number = 0;

            // Variables for mean and RMS calculations
            let ySum = 0;
            let ySum2 = 0;
            let yCount = 0;

            let values: Array<Point2D> = [];
            let fullResolutionValues: Array<Point2D> = [];
            let smoothingValues: Array<{x: number; y: number}> = [];
            let N: number;

            if (this.lineAxis) {
                N = coordinateData.values.length;
                values = new Array(N);
                fullResolutionValues = new Array(N);
                const xArray: number[] = new Array(N);
                const numPixels = this.width;
                const decimationFactor = Math.round(N / numPixels);
                let startIndex: number | undefined;
                let endIndex: number | undefined;
                for (let i = 0; i < N; i++) {
                    const y = coordinateData.values[i];
                    const x =
                        this.widgetStore.effectiveRegion?.regionType === CARTA.RegionType.LINE && coordinateData.lineAxis
                            ? (i - (coordinateData.lineAxis.crpix ?? 0)) * (coordinateData.lineAxis.cdelt ?? 1)
                            : i * (coordinateData.lineAxis?.cdelt ?? 1);
                    if (x >= xMin && x <= xMax && isFinite(y)) {
                        yMin = Math.min(yMin, y);
                        yMax = Math.max(yMax, y);
                        yCount++;
                        ySum += y;
                        ySum2 += y * y;
                        if (startIndex === undefined) {
                            startIndex = i;
                        }
                        endIndex = i;
                    }
                    xArray[i] = x;
                    if (decimationFactor <= 1) {
                        values[i] = {x, y};
                    } else {
                        fullResolutionValues[i] = {x, y};
                    }
                }
                if (decimationFactor > 1 && startIndex !== undefined && endIndex !== undefined) {
                    values = this.widgetStore.smoothingStore.getDecimatedPoint2DArray(xArray, coordinateData.values, decimationFactor, startIndex, endIndex);
                }
                smoothingValues = this.widgetStore.smoothingStore.getSmoothingPoint2DArray(xArray, coordinateData.values);
            } else if ((coordinateData.mip ?? 0) > 1 || (coordinateData.start ?? 0) > 0 || (coordinateData.end ?? xMax) < xMax) {
                N = coordinateData.values.length;
                values = new Array(N);
                for (let i = 0; i < N; i++) {
                    const y = coordinateData.values[i];
                    const x = (coordinateData.start ?? 0) + i * (coordinateData.mip ?? 1);
                    if (x >= xMin && x <= xMax && isFinite(y)) {
                        yMin = Math.min(yMin, y);
                        yMax = Math.max(yMax, y);
                        yCount++;
                        ySum += y;
                        ySum2 += y * y;
                    }
                    values[i] = {x, y};
                }
            } else {
                N = Math.floor(Math.min(xMax - xMin + 1, coordinateData.values.length));
                if (N > 0) {
                    const xArray: number[] = new Array(coordinateData.values.length);
                    for (let i = 0; i < coordinateData.values.length; i++) {
                        xArray[i] = i;
                    }
                    const numPixels = this.width;
                    const decimationFactor = Math.round(N / numPixels);

                    if (decimationFactor <= 1 || this.widgetStore.plotType === PlotType.POINTS) {
                        // full resolution data
                        values = new Array(N);
                        for (let i = 0; i < N; i++) {
                            const y = coordinateData.values[i + xMin];
                            const x = (coordinateData.start ?? 0) + i + xMin;
                            if (x >= xMin && x <= xMax && isFinite(y)) {
                                yMin = Math.min(yMin, y);
                                yMax = Math.max(yMax, y);
                                yCount++;
                                ySum += y;
                                ySum2 += y * y;
                            }
                            values[i] = {x, y};
                        }
                    } else {
                        // Decimated data
                        fullResolutionValues = new Array(N);
                        for (let i = 0; i < N; i++) {
                            const val = coordinateData.values[i + xMin];
                            const x = (coordinateData.start ?? 0) + i + xMin;
                            if (isFinite(val)) {
                                yMin = Math.min(yMin, val);
                                yMax = Math.max(yMax, val);
                                yCount++;
                                ySum += val;
                                ySum2 += val * val;
                            }
                            fullResolutionValues[i] = {x, y: val};
                        }
                        values = this.widgetStore.smoothingStore.getDecimatedPoint2DArray(xArray, coordinateData.values, decimationFactor, xMin, xMax);
                    }
                    smoothingValues = this.widgetStore.smoothingStore.getSmoothingPoint2DArray(xArray, coordinateData.values, xMin, xMax);
                }
            }

            if (yCount > 0) {
                yMean = ySum / yCount;
                yRms = Math.sqrt(ySum2 / yCount - yMean * yMean);
            }

            if (yMin === Number.MAX_VALUE) {
                yMin = 0;
                yMax = 0;
            } else {
                // extend y range a bit
                const range = yMax - yMin;
                yMin -= range * VERTICAL_RANGE_PADDING;
                yMax += range * VERTICAL_RANGE_PADDING;
            }

            // Variables for smoothed mean and RMS calculations
            if (smoothingValues && this.widgetStore.smoothingStore.type !== SmoothingType.NONE) {
                let ySmoothedSum = 0;
                let ySmoothedSum2 = 0;
                let ySmoothedCount = 0;
                for (let i = 0; i < smoothingValues.length; i++) {
                    const ySmoothed = smoothingValues[i].y;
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

            return {values: values, fullResolutionValues, smoothingValues, xMin, xMax, yMin, yMax, yMean, yRms, ySmoothedMean, ySmoothedRms};
        }
    }

    @computed get exportHeader(): string[] {
        const headerString: string[] = [];
        if (this.widgetStore.effectiveRegion && this.widgetStore.effectiveFrame && this.widgetStore.effectiveRegionId !== null) {
            headerString.push(...this.widgetStore.effectiveFrame.getRegionProperties(this.widgetStore.effectiveRegionId));
        }
        return headerString;
    }

    // displaying offset/distance in the x axis for line and polyline regions
    @computed get lineAxis(): {label: string; min: number; max: number; unit: string} | null {
        const coordinateData = this.profileStore?.getProfile(this.widgetStore.fullCoordinate);
        if (coordinateData?.lineAxis && this.widgetStore.isLineOrPolyline) {
            const lineAxis = coordinateData.lineAxis;
            const min = lineAxis.axisType === CARTA.ProfileAxisType.Offset ? (0 - (lineAxis.crpix ?? 0)) * (lineAxis.cdelt ?? 1) : 0;
            const max = lineAxis.axisType === CARTA.ProfileAxisType.Offset ? ((coordinateData.end ?? 0) - (lineAxis.crpix ?? 0)) * (lineAxis.cdelt ?? 1) : (coordinateData.end ?? 0) * (lineAxis.cdelt ?? 1);
            return {label: lineAxis.axisType === CARTA.ProfileAxisType.Offset ? "Offset" : "Distance", min, max, unit: lineAxis.unit ?? ""};
        }
        return null;
    }

    @computed get nearestCursorPoint(): Point2D | null {
        if (this.widgetStore.isMouseMoveIntoLinePlots && this.plotData) {
            return binarySearchByX(this.plotData.values, this.widgetStore.cursorX)?.point ?? null;
        }
        return null;
    }

    @computed get pointInfo(): {
        posImageSpace: Point2D;
        posWCS: any;
        infoWCS: any;
        precision: Point2D;
    } | null {
        if (this.plotData) {
            if (this.nearestCursorPoint && this.profileStore && this.frame) {
                const y = this.profilePoint?.y;
                const x = this.profilePoint?.x;
                if (y != null && x != null) {
                    const pixelPoint = this.widgetStore.isXProfile ? {x: this.nearestCursorPoint.x, y} : {x, y: this.nearestCursorPoint.x};
                    return this.frame.getCursorInfo(pixelPoint);
                }
            } else if (this.widgetStore.effectiveRegion?.regionType === CARTA.RegionType.POINT && this.frame) {
                return this.frame.getCursorInfo(this.widgetStore.effectiveRegion.center);
            }
        }
        return null;
    }

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);

        this.widgetId = props.id;
        const appStore = AppStore.Instance;
        // Check if this widget hasn't been assigned an ID yet
        if (!props.docked && props.id === SpatialProfilerComponent.WidgetConfig.type) {
            // Assign the next unique ID
            const id = appStore.widgetsStore.addWidget(SpatialProfilerComponent.WidgetConfig.type);
            if (id) {
                appStore.widgetsStore.changeWidgetId(props.id, id);
                this.widgetId = id;
            }
        } else {
            if (!appStore.widgetsStore.spatialProfileWidgets.has(this.widgetId)) {
                appStore.widgetsStore.spatialProfileWidgets.set(this.widgetId, new SpatialProfileWidgetStore());
            }
        }
        this.cachedWidgetStore = appStore.widgetsStore.spatialProfileWidgets.get(this.widgetId) ?? new SpatialProfileWidgetStore();
        // Update widget title when region or coordinate changes
        this.disposers.push(
            autorun(() => {
                if (this.widgetStore) {
                    const currentData = this.plotData;
                    if (appStore && this.widgetStore.coordinate) {
                        appStore.widgetsStore.setWidgetTitle(this.widgetId, this.widgetStore.tabTitle);
                    }
                    if (currentData) {
                        this.widgetStore.initXYBoundaries(currentData.xMin, currentData.xMax, currentData.yMin, currentData.yMax);
                    }
                } else {
                    appStore.widgetsStore.setWidgetTitle(this.widgetId, `X Profile: Cursor`);
                }
            })
        );

        this.disposers.push(
            autorun(
                () => {
                    if (!this.frame || !this.width) {
                        return;
                    }
                    if (this.lineAxis) {
                        this.setAutoScaleBounds(this.lineAxis.min, this.lineAxis.max);
                    } else if (this.widgetStore.isXProfile) {
                        this.setAutoScaleBounds(clamp(this.frame.requiredFrameView.xMin, 0, this.frame.frameInfo.fileInfoExtended.width), clamp(this.frame.requiredFrameView.xMax, 0, this.frame.frameInfo.fileInfoExtended.width));
                    } else {
                        this.setAutoScaleBounds(clamp(this.frame.requiredFrameView.yMin, 0, this.frame.frameInfo.fileInfoExtended.height), clamp(this.frame.requiredFrameView.yMax, 0, this.frame.frameInfo.fileInfoExtended.height));
                    }
                },
                {delay: AUTOSCALE_THROTTLE_TIME}
            )
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    @action private setAutoScaleBounds = (min: number, max: number) => {
        this.autoScaleHorizontalMin = min;
        this.autoScaleHorizontalMax = max;
    };

    @action private onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
    };

    private formatTick(pointWCS: Point2D, astString: ASTSettingsString): WCSPoint2D | null {
        const wcsInfo = this.frame?.wcsInfo;
        if (!wcsInfo || isAstBadPoint(pointWCS)) {
            return null;
        }
        const normVals = AST.normalizeCoordinates(wcsInfo, pointWCS.x, pointWCS.y);
        const formatted = AST.getFormattedCoordinates(wcsInfo, normVals.x, normVals.y, astString.toString(), true);
        return isAstBadWCSPoint(formatted) ? null : formatted;
    }

    /** Formats the WCS label of each tick. A tick outside the sky gets an empty label. */
    private calculateFormattedValues(ticks: Tick[]) {
        if (!this.cachedFormattedCoordinates || this.cachedFormattedCoordinates.length !== ticks.length) {
            this.cachedFormattedCoordinates = new Array(ticks.length);
        }
        if (!this.frame || !this.profileStore || !this.widgetStore) {
            return;
        }

        const astString = new ASTSettingsString();
        const global = AppStore.Instance.overlaySettings.global;
        setAstStringSystem(astString, global.explicitSystem, global);

        if (this.widgetStore.isXProfile && this.profilePoint?.y != null) {
            for (let i = 0; i < ticks.length; i++) {
                const pointWCS = transformPoint(this.frame.wcsInfo, {x: ticks[i].value, y: this.profilePoint?.y});
                this.cachedFormattedCoordinates[i] = this.formatTick(pointWCS, astString)?.x ?? "";
            }
        } else if (this.profilePoint?.x != null) {
            for (let i = 0; i < ticks.length; i++) {
                const pointWCS = transformPoint(this.frame.wcsInfo, {x: this.profilePoint?.x, y: ticks[i].value});
                this.cachedFormattedCoordinates[i] = this.formatTick(pointWCS, astString)?.y ?? "";
            }
        }
        this.trimDecimals();
    }

    // Trims unnecessary decimals from the list of formatted coordinates
    private trimDecimals() {
        if (!this.cachedFormattedCoordinates || !this.cachedFormattedCoordinates.length) {
            return;
        }
        // If the existing tick list has repeats, don't trim
        if (SpatialProfilerComponent.hasRepeats(this.cachedFormattedCoordinates)) {
            return;
        }
        const firstLabel = this.cachedFormattedCoordinates.find(label => label);
        if (!firstLabel) {
            return;
        }
        const decimalIndex = firstLabel.indexOf(".");
        // Skip lists without decimals. This assumes that all ticks have the same number of decimals
        if (decimalIndex === -1) {
            return;
        }
        const pointInfoPrecision = this.widgetStore.isXProfile ? this.pointInfo?.precision.x : this.pointInfo?.precision.y;
        // Skip lists with no more decimals than pointInfo
        if (pointInfoPrecision === undefined || firstLabel.length - decimalIndex - 1 <= pointInfoPrecision) {
            return;
        }
        // Start trimming from the next digit of pointInfo to avoid offset between pointInfo and upper wcs axis value
        const initialTrimLength = firstLabel.length - decimalIndex - 1 - (pointInfoPrecision + 1);
        for (let trim = initialTrimLength; trim > 0; trim--) {
            const trimmedArray = this.cachedFormattedCoordinates.slice();
            for (let i = 0; i < trimmedArray.length; i++) {
                trimmedArray[i] = trimmedArray[i].slice(0, -trim);
            }
            if (!SpatialProfilerComponent.hasRepeats(trimmedArray)) {
                this.cachedFormattedCoordinates = trimmedArray;
                return;
            }
        }
    }

    private static hasRepeats(ticks: string[]): boolean {
        if (!ticks || ticks.length < 2) {
            return false;
        }
        let prevTick = ticks[0];
        for (let i = 1; i < ticks.length; i++) {
            const nextTick = ticks[i];
            // Ticks outside the sky all have an empty label
            if (nextTick && prevTick === nextTick) {
                return true;
            }
            prevTick = nextTick;
        }
        return false;
    }

    /** What the WCS labels depend on, besides the ticks */
    @computed private get wcsLabelKey(): string {
        const {isXProfile} = this.widgetStore;
        const {global, numbers} = AppStore.Instance.overlaySettings;
        return [
            this.frame?.frameInfo.fileId,
            global.explicitSystem,
            isXProfile ? numbers.formatStringX : numbers.formatStringY,
            isXProfile ? this.pointInfo?.precision.x : this.pointInfo?.precision.y,
            isXProfile ? this.profilePoint?.y : this.profilePoint?.x
        ].join();
    }

    /** Formats the WCS labels. It is another function when the labels change, because the plot is drawn again only for other props. */
    @computed private get wcsTickFormatter(): (v: number, i: number, values: Tick[]) => string | number {
        // Read the key, so that a change of it makes another function.
        void this.wcsLabelKey;
        return (v, i, values) => this.formatProfileAst(v, i, values);
    }

    private formatProfileAst = (v: number, i: number, values: Tick[]) => {
        if (!this.frame || !this.profileStore) {
            return v;
        }

        // Cache all formatted values
        if (i === 0) {
            this.calculateFormattedValues(values);
        }
        return this.cachedFormattedCoordinates[i];
    };

    private formatValue(value: number): string {
        return formattedExponential(value, this.frame?.pixelValueDecimals(value) ?? 5);
    }

    private genProfilerInfo = (): string[] => {
        const profilerInfo: string[] = [];
        if (this.plotData) {
            if (this.widgetStore.isMouseMoveIntoLinePlots) {
                // handle the value when cursor is in profiler
                if (this.pointInfo && this.nearestCursorPoint) {
                    const wcsLabel = this.pointInfo?.infoWCS && !this.lineAxis ? `WCS: ${this.widgetStore.isXProfile ? this.pointInfo.infoWCS.x : this.pointInfo.infoWCS.y}, ` : "";
                    const xLabel = this.lineAxis ? `${this.lineAxis.label}: ${formattedExponential(this.nearestCursorPoint.x, 5)} ${this.lineAxis.unit ?? ""}, ` : `Image: ${this.nearestCursorPoint.x} px, `;
                    const valueLabel = `${this.nearestCursorPoint.y !== undefined ? this.formatValue(this.nearestCursorPoint.y) : ""}`;

                    const smoothedProfilerInfo = this.genSmoothedProfilerInfo(this.plotData?.smoothingValues);

                    if (smoothedProfilerInfo && this.widgetStore.smoothingStore.isOverlayOn) {
                        profilerInfo.push(`Cursor: (${wcsLabel}${xLabel}${valueLabel}, Smoothed: ${smoothedProfilerInfo})`);
                    } else if (smoothedProfilerInfo) {
                        profilerInfo.push(`Cursor: (${smoothedProfilerInfo})`);
                    } else {
                        profilerInfo.push(`Cursor: (${wcsLabel}${xLabel}${valueLabel})`);
                    }
                }
            } else if (this.widgetStore.effectiveRegion?.regionType === CARTA.RegionType.POINT) {
                // get value directly from point region
                if (this.pointInfo?.posImageSpace) {
                    const wcsLabel = this.pointInfo?.infoWCS ? `WCS: ${this.widgetStore.isXProfile ? this.pointInfo.infoWCS.x : this.pointInfo.infoWCS.y}, ` : "";
                    const imageLabel = `Image: ${toFixed(this.widgetStore.isXProfile ? this.pointInfo.posImageSpace.x : this.pointInfo.posImageSpace.y)} px, `;
                    const valueLabel = `${this.profilePoint?.value != null ? this.formatValue(this.profilePoint.value) : ""}`;

                    const smoothedProfilerInfo =
                        this.profileStore && this.plotData?.smoothingValues ? this.genSmoothedProfilerInfo(this.plotData.smoothingValues, (this.widgetStore.isXProfile ? this.profilePoint?.x : this.profilePoint?.y) ?? undefined) : null;

                    if (smoothedProfilerInfo && this.widgetStore.smoothingStore.isOverlayOn) {
                        profilerInfo.push(`Data: (${wcsLabel}${imageLabel}${valueLabel}, Smoothed: ${smoothedProfilerInfo})`);
                    } else if (smoothedProfilerInfo) {
                        profilerInfo.push(`Data: (${smoothedProfilerInfo})`);
                    } else {
                        profilerInfo.push(`Data: (${wcsLabel}${imageLabel}${valueLabel})`);
                    }
                }
            }
            if (this.widgetStore.isMeanRmsVisible) {
                if (this.widgetStore.smoothingStore.type === SmoothingType.NONE) {
                    profilerInfo.push(` Mean/RMS: ${formattedExponential(this.plotData.yMean, 2) + " / " + formattedExponential(this.plotData.yRms, 2)}`);
                } else if (!this.widgetStore.smoothingStore.isOverlayOn) {
                    profilerInfo.push(` Mean/RMS: ${formattedExponential(this.plotData.ySmoothedMean, 2) + " / " + formattedExponential(this.plotData.ySmoothedRms, 2)}`);
                }
            }
        }
        return profilerInfo;
    };

    private genSmoothedProfilerInfo = (smoothedData: Point2D[], pointXValue?: number): string | null => {
        let profilerInfo = "";
        const nearest = binarySearchByX(smoothedData, pointXValue ?? this.widgetStore.cursorX);
        const smoothedXLabel =
            this.lineAxis && nearest?.point?.x != null ? `${this.lineAxis.label}: ${formattedExponential(nearest.point.x, 5)} ${this.lineAxis.unit ?? ""}, ` : nearest?.point?.x != null ? `Image: ${nearest.point.x} px, ` : "";

        if (pointXValue && nearest?.point?.y != null) {
            profilerInfo += this.formatValue(nearest.point.y);
        } else {
            // handle the value when cursor is in profiler
            if (nearest?.point?.y != null) {
                const valueLabel = this.formatValue(nearest.point.y);
                profilerInfo += valueLabel;
            }
        }

        return nearest && profilerInfo ? `${smoothedXLabel}${profilerInfo}` : null;
    };

    onGraphCursorMoved = _.throttle(x => {
        this.widgetStore.setCursor(x);
    }, 33);

    render() {
        const appStore = AppStore.Instance;
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return <NonIdealState icon={"error"} title={"Missing profile"} description={"Profile not found"} />;
        }

        const isXProfile = widgetStore.isXProfile;
        const xLabel = this.lineAxis ? `${this.lineAxis.label} (${this.lineAxis.unit ?? ""})` : `${isXProfile ? "X" : "Y"} coordinate`;
        const imageName = this.frame?.filename;
        const plotName = `${this.lineAxis ? "" : isXProfile ? "X " : "Y "}profile`;
        const linePlotProps: LinePlotComponentProps = {
            xLabel: xLabel,
            yLabel: "Value",
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            plotName: plotName,
            plotType: widgetStore.plotType,
            tickTypeY: TickType.Scientific,
            graphZoomedX: widgetStore.setXBounds,
            graphZoomedY: widgetStore.setYBounds,
            graphZoomedXY: widgetStore.setXYBounds,
            graphZoomReset: widgetStore.clearXYBounds,
            graphCursorMoved: this.onGraphCursorMoved,
            shouldScrollZoom: true,
            mouseEntered: widgetStore.setMouseMoveIntoLinePlots,
            zeroLineWidth: 2,
            borderWidth: widgetStore.lineWidth,
            pointRadius: widgetStore.linePlotPointSize,
            multiPlotPropsMap: new Map<string, MultiPlotProps>(),
            order: 1,
            testId: this.widgetId
        };

        if (appStore.activeFrame) {
            if (this.profileStore && this.frame) {
                if (this.frame.headerUnit) {
                    let unit: string;
                    if (this.widgetStore.effectivePolarization && [Polarizations.PFtotal, Polarizations.PFlinear].includes(this.widgetStore.effectivePolarization)) {
                        unit = "%";
                    } else if (this.widgetStore.effectivePolarization === Polarizations.Pangle) {
                        unit = "degree";
                    } else {
                        unit = this.frame.headerUnit;
                    }
                    linePlotProps.yLabel = `Value (${unit})`;
                }

                if (!this.widgetStore.isLineOrPolyline) {
                    linePlotProps.shouldShowTopAxis = true;
                    if (this.frame.isValidWcs && widgetStore.isWcsAxisVisible) {
                        linePlotProps.topAxisTickFormatter = this.wcsTickFormatter;
                    }
                }

                const currentPlotData = this.plotData;
                if (currentPlotData) {
                    linePlotProps.data = currentPlotData.values;
                    linePlotProps.fullResolutionData = currentPlotData.fullResolutionValues;

                    // set line color
                    const primaryLineColor = getColorForTheme(widgetStore.primaryLineColor);
                    linePlotProps.lineColor = primaryLineColor;
                    const smoothingStore = widgetStore.smoothingStore;
                    if (smoothingStore.type !== SmoothingType.NONE && currentPlotData?.smoothingValues) {
                        if (!smoothingStore.isOverlayOn) {
                            linePlotProps.lineColor = TRANSPARENT_COLOR;
                        }

                        const smoothingPlotProps: MultiPlotProps = {
                            imageName: imageName || "Unknown",
                            plotName: `${plotName}-smoothed`,
                            data: currentPlotData.smoothingValues,
                            type: smoothingStore.lineType,
                            borderColor: getColorForTheme(smoothingStore.lineColor),
                            borderWidth: smoothingStore.lineWidth,
                            pointRadius: smoothingStore.pointRadius,
                            order: 0,
                            comments: smoothingStore.comments
                        };
                        linePlotProps.multiPlotPropsMap?.set("smoothed", smoothingPlotProps);
                    }

                    // Determine scale in X and Y directions. If auto-scaling, use the bounds of the current data
                    if (widgetStore.isAutoScaledX) {
                        linePlotProps.xMin = currentPlotData.xMin;
                        linePlotProps.xMax = currentPlotData.xMax;
                    } else {
                        linePlotProps.xMin = widgetStore.minX;
                        linePlotProps.xMax = widgetStore.maxX;
                    }

                    if (widgetStore.isAutoScaledY) {
                        linePlotProps.yMin = currentPlotData.yMin;
                        linePlotProps.yMax = currentPlotData.yMax;
                    } else {
                        linePlotProps.yMin = widgetStore.minY;
                        linePlotProps.yMax = widgetStore.maxY;
                    }

                    // Use interpolated lines when decimating data to speed up rendering
                    if (currentPlotData.values && currentPlotData.values.length > this.width * 1.5) {
                        linePlotProps.plotType = PlotType.LINES;
                    }
                }

                const cursorX = {
                    profiler: widgetStore.cursorX,
                    image: isXProfile ? this.profilePoint?.x : this.profilePoint?.y,
                    unit: "px"
                };
                linePlotProps.markers = [];
                if (cursorX.image != null) {
                    linePlotProps.markers.push({
                        value: cursorX.image,
                        id: "marker-image-cursor",
                        draggable: false,
                        horizontal: false,
                        opacity: this.widgetStore.isLineOrPolyline ? 0.1 : 1
                    });
                }
                linePlotProps.markers.push({
                    value: cursorX.profiler,
                    id: "marker-profiler-cursor",
                    draggable: false,
                    horizontal: false,
                    color: appStore.isDarkTheme ? Colors.GRAY4 : Colors.GRAY2,
                    opacity: 0.8,
                    isMouseMove: true
                });

                if (widgetStore.isMeanRmsVisible && currentPlotData && isFinite(currentPlotData.yMean) && isFinite(currentPlotData.yRms)) {
                    if (this.widgetStore.smoothingStore.type === SmoothingType.NONE) {
                        linePlotProps.markers.push({
                            value: currentPlotData.yMean,
                            id: "marker-mean",
                            draggable: false,
                            horizontal: true,
                            color: appStore.isDarkTheme ? Colors.GREEN4 : Colors.GREEN2,
                            dash: [5]
                        });

                        linePlotProps.markers.push({
                            value: currentPlotData.yMean,
                            id: "marker-rms",
                            draggable: false,
                            horizontal: true,
                            width: currentPlotData.yRms,
                            opacity: 0.2,
                            color: appStore.isDarkTheme ? Colors.GREEN4 : Colors.GREEN2
                        });
                    } else if (!this.widgetStore.smoothingStore.isOverlayOn) {
                        linePlotProps.markers.push({
                            value: currentPlotData.ySmoothedMean,
                            id: "marker-smoothed-mean",
                            draggable: false,
                            horizontal: true,
                            color: appStore.isDarkTheme ? Colors.GREEN4 : Colors.GREEN2,
                            dash: [5]
                        });

                        linePlotProps.markers.push({
                            value: currentPlotData.ySmoothedMean,
                            id: "marker-smoothed-rms",
                            draggable: false,
                            horizontal: true,
                            width: currentPlotData.ySmoothedRms,
                            opacity: 0.2,
                            color: appStore.isDarkTheme ? Colors.GREEN4 : Colors.GREEN2
                        });
                    }
                }

                // TODO: Get comments from region info, rather than directly from cursor position
                if (appStore.activeFrame.cursorInfo) {
                    linePlotProps.comments = this.exportHeader;
                }
            }
        }

        return (
            <ResizeDetector onResize={this.onResize} throttleTime={33}>
                <div className={"spatial-profiler-widget"}>
                    <div className="profile-container">
                        <div className="profile-toolbar">
                            <RegionSelectorComponent widgetStore={widgetStore} />
                            {widgetStore.effectiveFrame?.hasStokes && (
                                <FormGroup label={"Polarization"} inline={true}>
                                    <HTMLSelect value={widgetStore.selectedStokes} options={widgetStore.stokesOptions} onChange={ev => widgetStore.setSelectedStokes(ev.currentTarget.value)} data-testid="polarization-dropdown" />
                                </FormGroup>
                            )}
                        </div>
                        <div className="profile-plot">
                            <LinePlotComponent {...linePlotProps} />
                        </div>
                        <div className="profile-info" data-testid={(isXProfile ? "x" : "y") + "-profiler-info"}>
                            <ProfilerInfoComponent info={this.genProfilerInfo()} />
                        </div>
                    </div>
                </div>
            </ResizeDetector>
        );
    }
}
