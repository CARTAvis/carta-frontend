import * as React from "react";
import {Arrow, Circle, Group, Layer, Line, Rect, Stage, Text} from "react-konva";
import {Colors} from "@blueprintjs/core";
import {type Chart, type ChartArea, type Tick} from "chart.js";
import type Konva from "konva";
import {action, computed, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {ResizeDetector} from "components/Shared";
import {InteractionMode, LinePlotSelectingMode, type PlotType, TickType, ZoomMode} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {clamp, exportTsvFile, getExportFileName, getNumberFormat, type NonlinearAxis, toExponential} from "utilities";
import {setupKonvaPopoutDragListeners} from "utilities/konva/popoutDrag";

import {type MultiPlotProps, PlotContainerComponent, type PlotContainerProps} from "./PlotContainer/PlotContainerComponent";
import {ToolbarComponent} from "./Toolbar/ToolbarComponent";

import "./LinePlotComponent.scss";

export interface LineMarker {
    value: number;
    id: string;
    color?: string;
    opacity?: number;
    dash?: number[];
    label?: string;
    horizontal: boolean;
    width?: number;
    draggable?: boolean;
    dragCustomBoundary?: {xMin?: number; xMax?: number; yMin?: number; yMax?: number};
    dragMove?: (val: number) => void;
    isMouseMove?: boolean;
    interactionMarker?: boolean;
}

export function genMeanRmsMarkers(histogram: {mean?: number | null; stdDev?: number | null} | null | undefined, isDarkTheme: boolean): LineMarker[] {
    const mean = histogram?.mean;
    const stdDev = histogram?.stdDev;
    if (mean == null || !isFinite(mean) || stdDev == null || !(stdDev > 0)) {
        return [];
    }
    const color = isDarkTheme ? Colors.GREEN4 : Colors.GREEN2;
    return [
        {value: mean, id: "marker-mean", draggable: false, horizontal: false, color, dash: [5]},
        {value: mean, id: "marker-rms", draggable: false, horizontal: false, width: stdDev, opacity: 0.2, color}
    ];
}

export interface LinePlotInsideBoxMarker {
    boundary: {xMin: number; xMax: number; yMin: number; yMax: number};
    color?: string;
    opacity?: number;
    strokeColor?: string | null;
    text?: string;
}

export interface LinePlotInsideTextMarker {
    x: number;
    y: number;
    text: string;
    fontSize?: number;
    color?: string;
    opacity?: number;
}

export class LinePlotComponentProps {
    width?: number;
    height?: number;
    testId?: string;
    data?: Point2D[];
    comments?: string[];
    xMin?: number;
    xMax?: number;
    yMin?: number;
    yMax?: number;
    xLabel?: string;
    yLabel?: string;
    isLogY?: boolean;
    /** Whether the values are counts. Then a logarithmic axis draws a count of 0 at 0.5, and has no ticks below 1. */
    isHistogram?: boolean;
    lineColor?: string;
    opacity?: number;
    isDarkMode?: boolean;
    imageName?: string;
    plotName?: string;
    exportTitle?: string;
    tickTypeX?: TickType;
    /** The marks of a linear axis whose labels are not numbers, such as dates. */
    getTicksX?: (min: number, max: number) => {value: number; label: string}[];
    /** Left out for a linear axis. All other properties have the values, and not the positions on the axis. */
    axisX?: NonlinearAxis;
    tickTypeY?: TickType;
    markers?: LineMarker[];
    shouldShowTopAxis?: boolean;
    topAxisTickFormatter?: (value: number, index: number, values: Tick[]) => string | number;
    /** The place is in the values of the axes. `chartArea` is the area between the axes, in pixels. */
    graphClicked?: (x: number, y?: number, chartArea?: ChartArea) => void;
    graphRightClicked?: (x: number) => void;
    graphZoomedX?: (xMin: number, xMax: number) => void;
    graphZoomedY?: (yMin: number, yMax: number) => void;
    graphZoomedXY?: (xMin: number, xMax: number, yMin: number, yMax: number) => void;
    graphZoomReset?: () => void;
    /** Like `graphClicked` */
    graphCursorMoved?: (x: number, y?: number, chartArea?: ChartArea) => void;
    shouldScrollZoom?: boolean;
    shouldShowXAxisTicks?: boolean;
    shouldShowXAxisLabel?: boolean;
    shouldShowYAxisTicks?: boolean;
    shouldShowYAxisLabel?: boolean;
    /** The line at y = 0 is only drawn with its color. */
    yZeroLineColor?: string;
    shouldShowZeroLine?: boolean;
    shouldShowLegend?: boolean;
    xTickMarkLength?: number;
    plotType?: PlotType;
    isGroupSubPlot?: boolean;
    isZIndex?: boolean;
    pointRadius?: number;
    zeroLineWidth?: number;
    mouseEntered?: (value: boolean) => void;
    multiColorSingleLineColors?: Array<string>;
    multiColorMultiLinesColors?: Map<string, Array<string>>;
    borderWidth?: number;
    selectingMode?: LinePlotSelectingMode;
    setSelectedRange?: (min: number, max: number) => void;
    isSelectingInsideBox?: boolean;
    setSelectedInsideBox?: (minX: number, maxX: number, minY: number, maxY: number) => void;
    setSelectedLine?: (startX: number, endX: number, startY: number, endY: number) => void;
    insideBoxes?: LinePlotInsideBoxMarker[];
    insideTexts?: LinePlotInsideTextMarker[];
    /** A point with a ring around it, in the values of the axes. It is not in the exported picture. */
    ringedPoint?: Point2D;
    order?: number;
    multiPlotPropsMap?: Map<string, MultiPlotProps>;
    fullResolutionData?: Point2D[];
    exportCommentsGenerator?: (plotKey: string, plot: MultiPlotProps) => string[] | undefined;
    /** A low second plot between the plot and its X axis */
    strip?: PlotContainerProps["strip"];
    /** Saves the table of the plot. Left out for the x and y values */
    exportData?: () => void;
}

// Maximum time between double clicks
const DOUBLE_CLICK_THRESHOLD = 300;
// Minimum pixel distance before turning a click into a drag event
const DRAG_THRESHOLD = 3;
// Thickness of the rectangle used for detecting hits
const MARKER_HITBOX_THICKNESS = 16;
// Maximum pixel distance before turing an X or Y zoom into an XY zoom
const XY_ZOOM_THRESHOLD = 20;

// Default text size in pixels
const DEFAULT_FONT_SIZE = 12;

export const VERTICAL_RANGE_PADDING = 0.05;

@observer
export class LinePlotComponent extends React.Component<LinePlotComponentProps> {
    private plotRef: Chart;
    private stageRef;
    private containerRef = React.createRef<HTMLDivElement>();
    private stageClickStartX?: number;
    private stageClickStartY?: number;
    private panPrevious: number;
    private previousClickTime: number;
    private pendingClickHandle: ReturnType<typeof setTimeout> | undefined;
    private forceUpdateHandle: ReturnType<typeof setTimeout> | undefined;
    private popoutDragCleanup: (() => void) | null = null;

    @observable chartArea: ChartArea;
    @observable hoveredMarker: LineMarker;
    @observable width = 0;
    @observable height = 0;
    @observable interactionMode = InteractionMode.NONE;
    @observable panStart = 0;
    @observable selectionBoxStart = {x: 0, y: 0};
    @observable selectionBoxEnd = {x: 0, y: 0};
    @observable isMouseEntered = false;
    @observable isMarkerDragging = false;

    @computed get isSelecting() {
        return this.interactionMode === InteractionMode.SELECTING;
    }

    @computed get isPanning() {
        return this.interactionMode === InteractionMode.PANNING;
    }

    componentDidUpdate() {
        this.setupPopoutDragListeners();
    }

    componentDidMount() {
        this.setupPopoutDragListeners();
    }

    componentWillUnmount() {
        clearTimeout(this.pendingClickHandle);
        this.pendingClickHandle = undefined;
        clearTimeout(this.forceUpdateHandle);
        this.forceUpdateHandle = undefined;
        this.cleanupPopoutDragListeners();
    }

    private setupPopoutDragListeners() {
        this.cleanupPopoutDragListeners();
        this.popoutDragCleanup = setupKonvaPopoutDragListeners(this.stageRef);
    }

    private cleanupPopoutDragListeners() {
        if (this.popoutDragCleanup) {
            this.popoutDragCleanup();
            this.popoutDragCleanup = null;
        }
    }

    get zoomMode(): ZoomMode {
        const absDelta = {x: Math.abs(this.selectionBoxEnd.x - this.selectionBoxStart.x), y: Math.abs(this.selectionBoxEnd.y - this.selectionBoxStart.y)};
        if (this.props.selectingMode === LinePlotSelectingMode.LINE) {
            return ZoomMode.NONE;
        } else if (absDelta.x > XY_ZOOM_THRESHOLD && absDelta.y > XY_ZOOM_THRESHOLD && this.props.graphZoomedXY) {
            return ZoomMode.XY;
        } else if (this.props.graphZoomedX && this.props.graphZoomedY) {
            return absDelta.x > absDelta.y ? ZoomMode.X : ZoomMode.Y;
        } else if (this.props.graphZoomedX) {
            return ZoomMode.X;
        } else if (this.props.graphZoomedY) {
            return ZoomMode.Y;
        } else {
            return ZoomMode.NONE;
        }
    }

    get cursorShape(): string {
        const isHovering = this.hoveredMarker !== undefined && !this.isSelecting;
        if (this.isPanning || isHovering) {
            return "move";
        } else if (this.props.selectingMode === LinePlotSelectingMode.HORIZONTAL) {
            return "ew-resize";
        } else if (this.props.selectingMode === LinePlotSelectingMode.VERTICAL) {
            return "ns-resize";
        } else if (this.props.selectingMode === LinePlotSelectingMode.BOX && this.props.setSelectedInsideBox && this.props.isSelectingInsideBox) {
            return "pointer";
        }
        return "crosshair";
    }

    constructor(props: LinePlotComponentProps) {
        super(props);
        makeObservable(this);
    }

    /** Returns where a value is on the axis. The positions are linear in the pixels. */
    private toPositionX(value: number): number {
        return this.props.axisX ? this.props.axisX.toPosition(value) : value;
    }

    private toValueX(position: number): number {
        return this.props.axisX ? this.props.axisX.toValue(position) : position;
    }

    /** Returns the properties of the plot with the positions on the axis in place of the values. */
    private getPlotContainerProps(): PlotContainerProps {
        const {axisX, xMin, xMax, data, multiPlotPropsMap} = this.props;
        if (!axisX) {
            return this.props;
        }
        const convert = <T extends {x: number}>(points: T[]): T[] => points.map(point => ({...point, x: axisX.toPosition(point.x)}));
        return {
            ...this.props,
            xMin: xMin === undefined ? undefined : axisX.toPosition(xMin),
            xMax: xMax === undefined ? undefined : axisX.toPosition(xMax),
            data: data && convert(data),
            multiPlotPropsMap:
                multiPlotPropsMap &&
                new Map(
                    Array.from(multiPlotPropsMap, ([key, plot]) => [
                        key,
                        {...plot, data: convert(plot.data), errorColumns: plot.errorColumns?.map(column => ({...column, x: [axisX.toPosition(column.x[0]), axisX.toPosition(column.x[1])] as [number, number]}))}
                    ])
                ),
            getTicksX: axisX.getTicks
        };
    }

    private getValueForPixelX(pixel: number) {
        if (!this.chartArea || this.props.xMin === undefined || this.props.xMax === undefined) {
            return undefined;
        }
        const fraction = (pixel - this.chartArea.left) / (this.chartArea.right - this.chartArea.left);
        const [min, max] = [this.toPositionX(this.props.xMin), this.toPositionX(this.props.xMax)];
        return this.toValueX(fraction * (max - min) + min);
    }

    private getValueForPixelY(pixel: number, isLogScale: boolean = false) {
        if (!this.chartArea || this.props.yMin === undefined || this.props.yMax === undefined) {
            return undefined;
        }
        if (isLogScale) {
            let value = this.chartArea.bottom - pixel;
            value /= this.chartArea.bottom - this.chartArea.top;
            value *= Math.log10(this.props.yMax / this.props.yMin);
            return Math.pow(10, Math.log10(this.props.yMin) + value);
        } else {
            const fraction = (this.chartArea.bottom - pixel) / (this.chartArea.bottom - this.chartArea.top);
            return fraction * (this.props.yMax - this.props.yMin) + this.props.yMin;
        }
    }

    private getPixelForValueX(value: number) {
        if (!this.chartArea || this.props.xMin == null || this.props.xMax == null) {
            return undefined;
        }
        const [min, max] = [this.toPositionX(this.props.xMin), this.toPositionX(this.props.xMax)];
        const fraction = (this.toPositionX(value) - min) / (max - min);
        return fraction * (this.chartArea.right - this.chartArea.left) + this.chartArea.left;
    }

    private getPixelForValueY(value: number, isLogScale: boolean = false) {
        if (!this.chartArea || this.props.yMin == null || this.props.yMax == null) {
            return undefined;
        }
        let fraction;
        if (isLogScale) {
            fraction = (Math.log(this.props.yMax) - Math.log(value)) / (Math.log(this.props.yMax) - Math.log(this.props.yMin));
        } else {
            fraction = (this.props.yMax - value) / (this.props.yMax - this.props.yMin);
        }
        return fraction * (this.chartArea.bottom - this.chartArea.top) + this.chartArea.top;
    }

    private getCanvasSpaceX(x: number) {
        const pixelValue = this.getPixelForValueX(x);
        return pixelValue !== undefined ? Math.floor(pixelValue) + 0.5 * devicePixelRatio : NaN;
    }

    private getCanvasSpaceY(y: number) {
        const pixelValue = this.getPixelForValueY(y, this.props.isLogY);
        return pixelValue !== undefined ? Math.floor(pixelValue) + 0.5 * devicePixelRatio : NaN;
    }

    onPlotRefUpdated = plotRef => {
        this.plotRef = plotRef;
    };

    @action updateChart = (chartArea: ChartArea) => {
        this.chartArea = chartArea;
        // Ensure the component re-renders after chartArea is updated.
        // This addresses a timing issue where the MobX-triggered re-render
        // may be batched by React 18 when chartArea is set inside a useEffect
        // callback from react-chartjs-2. This can happen both during the initial
        // mount and on subsequent chart area updates (e.g. after a dialog open
        // animation completes and the chart resizes to its final dimensions).
        // Scheduling a forceUpdate in the next macrotask ensures the re-render
        // is processed and markers are drawn at the correct positions.
        clearTimeout(this.forceUpdateHandle);
        this.forceUpdateHandle = setTimeout(() => {
            this.forceUpdateHandle = undefined;
            this.forceUpdate();
        }, 0);
    };

    @action resize = (w, h) => {
        this.width = w;
        this.height = h;
    };

    @action showMouseEnterWidget = () => {
        this.isMouseEntered = true;
        if (this.props.mouseEntered) {
            this.props.mouseEntered(true);
        }
    };

    @action hideMouseEnterWidget = () => {
        this.isMouseEntered = false;
        if (this.props.mouseEntered) {
            this.props.mouseEntered(false);
        }
    };

    dragBoundsFuncVertical = (pos: Point2D, marker: LineMarker) => {
        let xMin = this.chartArea.left;
        let xMax = this.chartArea.right;
        if (marker.dragCustomBoundary?.xMin !== undefined) {
            xMin = this.getCanvasSpaceX(marker.dragCustomBoundary.xMin);
        }
        if (marker.dragCustomBoundary?.xMax !== undefined) {
            xMax = this.getCanvasSpaceX(marker.dragCustomBoundary.xMax);
        }
        return {x: clamp(pos.x, xMin, xMax), y: 0};
    };

    dragBoundsFuncHorizontal = (pos: Point2D, marker: LineMarker) => {
        let yMin = this.chartArea.top;
        let yMax = this.chartArea.bottom;
        if (marker.dragCustomBoundary?.yMin !== undefined) {
            yMin = this.getCanvasSpaceY(marker.dragCustomBoundary.yMin);
        }
        if (marker.dragCustomBoundary?.yMax !== undefined) {
            yMax = this.getCanvasSpaceY(marker.dragCustomBoundary.yMax);
        }
        return {x: 0, y: clamp(pos.y, yMin, yMax)};
    };

    @action onMarkerDragStart = () => {
        this.isMarkerDragging = true;
    };

    @action onMarkerDragEnd = () => {
        this.isMarkerDragging = false;
    };

    onMarkerDragged = (ev: Konva.KonvaEventObject<DragEvent>, marker: LineMarker) => {
        if (this.props.markers) {
            if (marker && marker.dragMove) {
                let newPositionDataSpace;
                if (marker.horizontal) {
                    newPositionDataSpace = this.getValueForPixelY(ev.target.getAbsolutePosition().y, this.props.isLogY);
                } else {
                    newPositionDataSpace = this.getValueForPixelX(ev.target.getAbsolutePosition().x);
                }
                if (newPositionDataSpace !== undefined) {
                    marker.dragMove(newPositionDataSpace);
                }
            }
        }
        // Cursor move updates
        if (this.props.graphCursorMoved) {
            const cursorPosGraphSpace = this.getValueForPixelX(ev.target.getAbsolutePosition().x);
            if (cursorPosGraphSpace !== undefined) {
                this.props.graphCursorMoved(cursorPosGraphSpace);
            }
        }
    };

    @action setHoveredMarker(marker: LineMarker) {
        this.hoveredMarker = marker;
    }

    @action startSelection(x: number, y: number) {
        this.interactionMode = InteractionMode.SELECTING;
        this.selectionBoxStart = {x, y};
        this.selectionBoxEnd = {x, y};
    }

    @action startPanning(x: number) {
        this.interactionMode = InteractionMode.PANNING;
        this.panPrevious = x;
    }

    onStageMouseDown = ev => {
        const mouseEvent: MouseEvent = ev.evt;
        this.stageClickStartX = mouseEvent.offsetX;
        this.stageClickStartY = mouseEvent.offsetY;
        const isModifierPressed = mouseEvent.ctrlKey || mouseEvent.shiftKey || mouseEvent.altKey;
        if (this.hoveredMarker === undefined && !isModifierPressed) {
            this.startSelection(mouseEvent.offsetX, mouseEvent.offsetY);
        } else if (isModifierPressed) {
            this.startPanning(mouseEvent.offsetX);
        }
    };

    @action endInteractions() {
        this.interactionMode = InteractionMode.NONE;
    }

    onStageMouseUp = ev => {
        const mouseEvent: MouseEvent = ev.evt;
        // Redirect clicks
        const mouseMoveDist = {x: Math.abs(mouseEvent.offsetX - (this.stageClickStartX ?? 0)), y: Math.abs(mouseEvent.offsetY - (this.stageClickStartY ?? 0))};
        if (mouseMoveDist.x < DRAG_THRESHOLD && mouseMoveDist.y < DRAG_THRESHOLD) {
            this.onStageClick(ev);
        } else {
            if (this.props.data || (this.props.multiPlotPropsMap && this.props.multiPlotPropsMap.size > 0)) {
                this.stageClickStartX = undefined;
                this.stageClickStartY = undefined;
                if (this.isSelecting && this.props.setSelectedLine && this.props.selectingMode === LinePlotSelectingMode.LINE) {
                    const startX = this.getValueForPixelX(this.selectionBoxStart.x);
                    const endX = this.getValueForPixelX(this.selectionBoxEnd.x);
                    const startY = this.getValueForPixelY(this.selectionBoxStart.y, this.props.isLogY);
                    const endY = this.getValueForPixelY(this.selectionBoxEnd.y, this.props.isLogY);
                    if (startX !== undefined && endX !== undefined && startY !== undefined && endY !== undefined) {
                        this.props.setSelectedLine(startX, endX, startY, endY);
                    }
                } else if (this.isSelecting && this.zoomMode !== ZoomMode.NONE) {
                    let minCanvasSpace = Math.min(this.selectionBoxStart.x, this.selectionBoxEnd.x);
                    let maxCanvasSpace = Math.max(this.selectionBoxStart.x, this.selectionBoxEnd.x);
                    const minX = this.getValueForPixelX(minCanvasSpace);
                    const maxX = this.getValueForPixelX(maxCanvasSpace);

                    minCanvasSpace = Math.min(this.selectionBoxStart.y, this.selectionBoxEnd.y);
                    maxCanvasSpace = Math.max(this.selectionBoxStart.y, this.selectionBoxEnd.y);
                    // Canvas space y-axis is inverted, so min/max are switched when transforming to graph space
                    const minY = this.getValueForPixelY(maxCanvasSpace, this.props.isLogY);
                    const maxY = this.getValueForPixelY(minCanvasSpace, this.props.isLogY);

                    if (this.props.setSelectedRange && this.props.selectingMode === LinePlotSelectingMode.HORIZONTAL && minX !== undefined && maxX !== undefined) {
                        this.props.setSelectedRange(minX, maxX);
                    } else if (this.props.setSelectedRange && this.props.selectingMode === LinePlotSelectingMode.VERTICAL && minY !== undefined && maxY !== undefined) {
                        this.props.setSelectedRange(minY, maxY);
                    } else if (
                        this.props.setSelectedInsideBox &&
                        this.props.isSelectingInsideBox &&
                        this.props.selectingMode === LinePlotSelectingMode.BOX &&
                        minX !== undefined &&
                        maxX !== undefined &&
                        minY !== undefined &&
                        maxY !== undefined
                    ) {
                        this.props.setSelectedInsideBox(minX, maxX, minY, maxY);
                    } else {
                        if (this.zoomMode === ZoomMode.X && this.props.graphZoomedX && minX !== undefined && maxX !== undefined) {
                            this.props.graphZoomedX(minX, maxX);
                        }
                        if (this.zoomMode === ZoomMode.Y && this.props.graphZoomedY && minY !== undefined && maxY !== undefined) {
                            this.props.graphZoomedY(minY, maxY);
                        } else if (this.zoomMode === ZoomMode.XY && this.props.graphZoomedXY && minX !== undefined && maxX !== undefined && minY !== undefined && maxY !== undefined) {
                            this.props.graphZoomedXY(minX, maxX, minY, maxY);
                        }
                    }
                }
            }
        }
        this.endInteractions();
    };

    @action updateSelection(x: number, y: number) {
        this.selectionBoxEnd = {x, y};
    }

    @action updatePan(x: number) {
        this.panPrevious = x;
    }

    onStageMouseMove = ev => {
        if (this.props.data || (this.props.multiPlotPropsMap && this.props.multiPlotPropsMap.size > 0)) {
            const mouseEvent: MouseEvent = ev.evt;
            const chartArea = this.chartArea;
            const mousePosX = clamp(mouseEvent.offsetX, chartArea.left - 1, chartArea.right + 1);
            const mousePosY = clamp(mouseEvent.offsetY, chartArea.top - 1, chartArea.bottom + 1);
            if (this.isSelecting) {
                this.updateSelection(mousePosX, mousePosY);
            } else if (this.isPanning && this.props.graphZoomedX) {
                const currentPan = mousePosX;
                const prevPanGraphSpace = this.getValueForPixelX(this.panPrevious);
                const currentPanGraphSpace = this.getValueForPixelX(currentPan);
                if (prevPanGraphSpace !== undefined && currentPanGraphSpace !== undefined && this.props.xMin !== undefined && this.props.xMax !== undefined) {
                    const delta = this.toPositionX(currentPanGraphSpace) - this.toPositionX(prevPanGraphSpace);
                    this.updatePan(currentPan);
                    // Shift zoom to counteract drag's delta
                    this.props.graphZoomedX(this.toValueX(this.toPositionX(this.props.xMin) - delta), this.toValueX(this.toPositionX(this.props.xMax) - delta));
                }
            }
            // Cursor move updates
            if (this.interactionMode === InteractionMode.NONE && this.props.graphCursorMoved) {
                const cursorPosGraphSpace = this.getValueForPixelX(mousePosX);
                if (cursorPosGraphSpace !== undefined) {
                    this.props.graphCursorMoved(cursorPosGraphSpace, this.getValueForPixelY(mousePosY, this.props.isLogY), chartArea);
                }
            }
        }
    };

    onStageClick = ev => {
        // Store event details for later callback use
        const mousePoint: Point2D = {x: ev.evt.offsetX, y: ev.evt.offsetY};
        const mouseButton = ev.evt.button;
        // Handle double-clicks
        const currentTime = performance.now();
        const delta = currentTime - this.previousClickTime;
        this.previousClickTime = currentTime;
        if (delta < DOUBLE_CLICK_THRESHOLD) {
            this.onStageDoubleClick();
            clearTimeout(this.pendingClickHandle);
            this.pendingClickHandle = undefined;
            return;
        } else {
            clearTimeout(this.pendingClickHandle);
            this.pendingClickHandle = undefined;
            this.pendingClickHandle = setTimeout(() => {
                // Ignore click-drags for click handling
                const mouseMoveDist = {x: Math.abs(mousePoint.x - (this.stageClickStartX ?? 0)), y: Math.abs(mousePoint.y - (this.stageClickStartY ?? 0))};
                if (mouseMoveDist.x > 1 || mouseMoveDist.y > 1) {
                    return;
                }
                // Do left-click callback if it exists
                if (this.props.graphClicked && mouseButton === 0) {
                    const xCanvasSpace = mousePoint.x;
                    const xGraphSpace = this.getValueForPixelX(xCanvasSpace);
                    if (xGraphSpace !== undefined) {
                        this.props.graphClicked(xGraphSpace, this.getValueForPixelY(mousePoint.y, this.props.isLogY), this.chartArea);
                    }
                }
                // Do right-click callback if it exists
                else if (this.props.graphRightClicked && mouseButton === 2) {
                    const xCanvasSpace = mousePoint.x;
                    const xGraphSpace = this.getValueForPixelX(xCanvasSpace);
                    if (xGraphSpace !== undefined) {
                        this.props.graphRightClicked(xGraphSpace);
                    }
                }
            }, DOUBLE_CLICK_THRESHOLD);
        }
    };

    onStageRightClick = ev => {
        // block default handling if we have a right-click handler
        if (this.props.graphRightClicked) {
            ev.evt.preventDefault();
        }
    };

    onStageDoubleClick = () => {
        if (this.props.graphZoomReset) {
            this.props.graphZoomReset();
        }
    };

    onStageWheel = ev => {
        if (
            (this.props.data || (this.props.multiPlotPropsMap && this.props.multiPlotPropsMap.size > 0)) &&
            this.props.shouldScrollZoom &&
            this.props.graphZoomedX &&
            this.chartArea &&
            this.props.xMin !== undefined &&
            this.props.xMax !== undefined
        ) {
            const wheelEvent: WheelEvent = ev.evt;
            const chartArea = this.chartArea;
            const lineHeight = 15;
            const zoomSpeed = 0.001;
            if (wheelEvent.offsetX > chartArea.right || wheelEvent.offsetX < chartArea.left) {
                return;
            }
            const delta = wheelEvent.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? wheelEvent.deltaY : wheelEvent.deltaY * lineHeight;
            const [currentMin, currentMax] = [this.toPositionX(this.props.xMin), this.toPositionX(this.props.xMax)];
            const currentRange = currentMax - currentMin;
            const fraction = (wheelEvent.offsetX - chartArea.left) / (chartArea.right - chartArea.left);
            const rangeChange = zoomSpeed * delta * currentRange;
            const minX = this.toValueX(currentMin - rangeChange * fraction);
            const maxX = this.toValueX(currentMax + rangeChange * (1 - fraction));
            if (minX < maxX) {
                this.props.graphZoomedX(minX, maxX);
            }
        }
    };

    onKeyDown = (ev: React.KeyboardEvent) => {
        if (this.isSelecting && ev.key === "Escape") {
            this.endInteractions();
        }
    };

    onMouseEnter = () => {
        this.showMouseEnterWidget();
    };

    onMouseMove = () => {
        this.showMouseEnterWidget();
    };

    onMouseLeave = () => {
        this.hideMouseEnterWidget();
    };

    private exportSubPlotImage(isVisible: boolean) {
        const scatterChart = this.plotRef;
        scatterChart.config["_config"].options.scales["x"].ticks.display = isVisible;
        let tickMarkLength = 10;
        if (!isVisible) {
            tickMarkLength = 0;
        }
        scatterChart.config["_config"].options.scales["x"].grid.tickLength = tickMarkLength;
        scatterChart.config["_config"].options.scales["x"].title.display = isVisible;
        scatterChart.update();
    }

    private shouldShowPlotXAxis() {
        const scatterChart = this.plotRef;
        if (this.props.isGroupSubPlot === true) {
            if (scatterChart && scatterChart.config["_config"].options.scales["x"].ticks.display === false) {
                return true;
            }
        }
        return false;
    }

    exportImage = () => {
        const scatter = this.plotRef;
        const shouldShowPlotXAxis = this.shouldShowPlotXAxis();
        if (shouldShowPlotXAxis) {
            this.exportSubPlotImage(true);
        }
        const canvas = scatter.canvas;
        const plotName = this.props.plotName || "unknown";
        const imageName = this.props.imageName || "unknown";

        // Use the canvas's own document/window so that cross-document compositing
        // works correctly when the widget is in a FlexLayout popout window.
        const ownerDoc = canvas.ownerDocument;
        const ownerWindow = ownerDoc.defaultView ?? window;

        const composedCanvas = ownerDoc.createElement("canvas") as HTMLCanvasElement;
        composedCanvas.width = canvas.width;
        composedCanvas.height = canvas.height;

        const ctx = composedCanvas.getContext("2d");
        if (!ctx) {
            return;
        }
        ctx.fillStyle = AppStore.Instance.preferenceStore.hasTransparentImageBackground ? "rgba(255, 255, 255, 0.0)" : this.props.isDarkMode ? Colors.DARK_GRAY1 : Colors.LIGHT_GRAY5;
        ctx.fillRect(0, 0, composedCanvas.width, composedCanvas.height);
        ctx.drawImage(canvas, 0, 0);

        // plot chart border
        const chartBorder = this.genChartBorder();
        if (chartBorder) {
            ctx.beginPath();
            ctx.strokeStyle = this.props.isDarkMode ? Colors.DARK_GRAY5 : Colors.LIGHT_GRAY1;
            ctx.lineWidth = 1;
            ctx.rect(chartBorder.x, chartBorder.y, chartBorder.width, chartBorder.height);
            ctx.stroke();
        }

        // plot Mean/RMS
        const devicePixelRatio = ownerWindow.devicePixelRatio || 1;
        const meanRMS = this.genMeanRMSForPngPlot(devicePixelRatio);
        if (meanRMS?.mean) {
            // plot mean
            ctx.beginPath();
            ctx.setLineDash(meanRMS.mean.dash);
            ctx.strokeStyle = meanRMS.mean.color;
            ctx.lineWidth = 1;
            ctx.moveTo(meanRMS.mean.x1, meanRMS.mean.y1);
            ctx.lineTo(meanRMS.mean.x2, meanRMS.mean.y2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        if (meanRMS?.RMS) {
            // plot RMS
            ctx.fillStyle = meanRMS.RMS.color;
            ctx.globalAlpha = meanRMS.RMS.opacity;
            ctx.fillRect(meanRMS.RMS.x, meanRMS.RMS.y, meanRMS.RMS.width, meanRMS.RMS.height);
            ctx.globalAlpha = 1.0;
        }

        // plot spectral lines
        const spectralLines = this.genSpectralLinesForPngPlot(devicePixelRatio);
        spectralLines?.forEach(spectralLine => {
            // plot line
            ctx.beginPath();
            ctx.strokeStyle = spectralLine.color;
            ctx.lineWidth = 1;
            ctx.moveTo(spectralLine.x, spectralLine.yBottom);
            ctx.lineTo(spectralLine.x, spectralLine.yTop);
            ctx.stroke();
            // plot rotated text
            ctx.save();
            ctx.font = "12px Arial";
            ctx.translate(spectralLine.x, spectralLine.yBottom);
            ctx.rotate(-Math.PI / 2);
            ctx.fillStyle = spectralLine.color;
            ctx.fillText(spectralLine.text, 0, 10);
            ctx.restore();
        });

        composedCanvas.toBlob(blob => {
            if (blob) {
                const link = ownerDoc.createElement("a") as HTMLAnchorElement;
                link.download = `${getExportFileName(imageName, plotName)}.png`;
                link.href = ownerWindow.URL.createObjectURL(blob);
                link.dispatchEvent(new ownerWindow.MouseEvent("click"));
            }
        }, "image/png");

        if (shouldShowPlotXAxis) {
            this.exportSubPlotImage(false);
        }
    };

    exportData = () => {
        // TODO: Delete this block when LinePlotComponent fully supports multiple lines
        if (this.props.data && this.props.data.length > 0) {
            let rows: string[] = [];
            const plotName = this.props.plotName || "unknown";
            const imageName = this.props.imageName || "unknown";
            let comment = `# ${imageName} ${this.props.exportTitle ?? plotName}`;
            if (this.props.xLabel) {
                comment += `\n# xLabel: ${this.props.xLabel}`;
            }
            if (this.props.yLabel) {
                comment += `\n# yLabel: ${this.props.yLabel}`;
            }
            if (this.props.comments && this.props.comments.length > 0) {
                comment += "\n" + this.props.comments.map(c => "# " + c).join("\n");
            }

            // data part
            rows.push("# x\ty");
            const shouldUseScientificForm = plotName === "histogram" || this.props.tickTypeX === TickType.Scientific;
            const data = this.props.fullResolutionData?.some(data => data !== undefined) ? this.props.fullResolutionData : this.props.data;
            if (data) {
                rows = rows.concat(data.map(o => (shouldUseScientificForm ? `${toExponential(o.x, 10)}\t${toExponential(o.y, 10)}` : `${o.x}\t${toExponential(o.y, 10)}`)));
            }

            exportTsvFile(imageName, plotName, `${comment}\n${rows.join("\n")}\n`);
        }

        this.props.multiPlotPropsMap?.forEach((multiPlotProp, key) => {
            if (multiPlotProp.shouldNotExport) {
                return;
            }

            const rows: string[] = [];
            let comment = `# ${multiPlotProp.imageName} ${multiPlotProp.exportTitle ?? multiPlotProp.plotName}`;
            if (this.props.xLabel) {
                comment += `\n# xLabel: ${this.props.xLabel}`;
            }
            if (this.props.yLabel) {
                comment += `\n# yLabel: ${this.props.yLabel}`;
            }
            if (this.props.comments && this.props.comments.length > 0) {
                comment += "\n" + this.props.comments.map(c => "# " + c).join("\n");
            }
            const commentsForExport = this.props.exportCommentsGenerator?.(key, multiPlotProp) ?? multiPlotProp.comments;
            commentsForExport?.forEach(comment => rows.push(`# ${comment}\t`));

            // data part
            let columnsHeader = "# x\ty";
            if (multiPlotProp.followingData) {
                multiPlotProp.followingData.forEach(dataName => {
                    columnsHeader = columnsHeader + `\t${dataName}`;
                });
            }
            rows.push(columnsHeader);

            multiPlotProp.data.forEach(o => {
                let rowData = `${o.x}\t${toExponential(o.y, 10)}`;
                // append following data
                if (multiPlotProp.followingData && this.props.multiPlotPropsMap) {
                    multiPlotProp.followingData.forEach(dataName => {
                        const followingData = this.props.multiPlotPropsMap!.get(dataName);
                        if (followingData?.data) {
                            followingData.data.forEach(obj => {
                                if (obj.x === o.x) {
                                    rowData = rowData + `\t${toExponential(obj.y, 6)}`;
                                }
                            });
                        }
                    });
                }
                rows.push(rowData);
            });

            exportTsvFile(multiPlotProp.imageName, multiPlotProp.plotName, `${comment}\n${rows.join("\n")}\n`);
        });
    };

    private calcMarkerBox = (marker: LineMarker): {lowerBound: number; height: number} | undefined => {
        if (!marker || !marker.width) {
            return undefined;
        }
        const chartArea = this.chartArea;
        const thickness1 = this.getPixelForValueY(marker.value - marker.width / 2.0, this.props.isLogY);
        const thickness2 = this.getPixelForValueY(marker.value + marker.width / 2.0, this.props.isLogY);
        if (!thickness1 || !thickness2) {
            return undefined;
        }
        const thickness = thickness1 - thickness2;
        const valueCanvasSpace = this.getCanvasSpaceY(marker.value);
        const lowerBound = clamp(valueCanvasSpace - thickness, chartArea.top, chartArea.bottom);
        const upperBound = clamp(valueCanvasSpace + thickness, chartArea.top, chartArea.bottom);
        const hight = upperBound - lowerBound;
        return {
            lowerBound: lowerBound,
            height: hight
        };
    };

    private genHorizontalLine = (marker: LineMarker, isHovering: boolean, markerColor: string, markerOpacity: number, valueCanvasSpace: number) => {
        const chartArea = this.chartArea;
        const lineWidth = chartArea.right - chartArea.left;
        const isHoverMarker = isHovering && this.hoveredMarker.id === marker.id;
        const midPoint = (chartArea.left + chartArea.right) / 2.0;

        let lineSegments: React.JSX.Element[] = [];
        // TODO: sort out hover marker, marker with width, draggable marker
        if (!marker.width && (valueCanvasSpace < Math.floor(chartArea.top - 1) || valueCanvasSpace > Math.ceil(chartArea.bottom + 1))) {
            return undefined;
        }
        if (isHoverMarker) {
            const arrowSize = MARKER_HITBOX_THICKNESS / 1.5;
            const arrowStart = 3;
            lineSegments = [
                <Line listening={false} key={0} points={[chartArea.left, 0, chartArea.right, 0]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} dash={marker.dash} />,
                <Arrow listening={false} key={1} x={midPoint} y={0} points={[0, -arrowStart, 0, -arrowStart - arrowSize]} pointerLength={arrowSize} pointerWidth={arrowSize} opacity={markerOpacity} fill={markerColor} />,
                <Arrow listening={false} key={2} x={midPoint} y={0} points={[0, arrowStart, 0, arrowStart + arrowSize]} pointerLength={arrowSize} pointerWidth={arrowSize} opacity={markerOpacity} fill={markerColor} />
            ];
        } else {
            if (marker.width) {
                const boxInfo = this.calcMarkerBox(marker);
                const yTop = (boxInfo?.lowerBound ?? 0) - valueCanvasSpace;
                lineSegments = [<Rect listening={false} key={0} x={chartArea.left} y={yTop} width={lineWidth} height={boxInfo?.height ?? 0} fill={markerColor} opacity={markerOpacity} />];
            } else {
                lineSegments = [<Line listening={false} key={0} points={[chartArea.left, 0, chartArea.right, 0]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} dash={marker.dash} />];
            }
        }
        if (marker.label) {
            lineSegments.push(<Text align={"left"} fill={markerColor} key={lineSegments.length} text={marker.label} x={chartArea.left} y={0} />);
        }

        if (marker.draggable) {
            return (
                <Group key={marker.id + "-draggable"} x={0} y={valueCanvasSpace} draggable={true} dragBoundFunc={pos => this.dragBoundsFuncHorizontal(pos, marker)} onDragMove={ev => this.onMarkerDragged(ev, marker)}>
                    <Rect x={chartArea.left} y={-MARKER_HITBOX_THICKNESS / 2.0} width={lineWidth} height={MARKER_HITBOX_THICKNESS} onMouseEnter={() => this.setHoveredMarker(marker)} onMouseLeave={() => this.setHoveredMarker(undefined!)} />
                    {lineSegments}
                </Group>
            );
        } else {
            return (
                <Group key={marker.id} x={0} y={valueCanvasSpace}>
                    {lineSegments}
                </Group>
            );
        }
    };

    private genVerticalLine = (marker: LineMarker, isHovering: boolean, markerColor: string, markerOpacity: number, valueCanvasSpace: number, isShowingLabels?: boolean) => {
        const chartArea = this.chartArea;
        const lineHeight = chartArea.bottom - chartArea.top;
        const isHoverMarker = isHovering && this.hoveredMarker.id === marker.id;
        const midPoint = (chartArea.top + chartArea.bottom) / 2.0;

        let lineSegments: React.JSX.Element[] = [];
        // TODO: sort out hover marker, marker with width, draggable marker
        if (!marker.width && (valueCanvasSpace < Math.floor(chartArea.left - 1) || valueCanvasSpace > Math.ceil(chartArea.right + 1))) {
            return undefined;
        }
        if (isHoverMarker) {
            const arrowSize = MARKER_HITBOX_THICKNESS / 1.5;
            const arrowStart = 3;
            lineSegments = [
                <Line listening={false} key={0} points={[0, chartArea.top, 0, chartArea.bottom]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} />,
                <Arrow listening={false} key={1} x={0} y={midPoint} points={[-arrowStart, 0, -arrowStart - arrowSize, 0]} pointerLength={arrowSize} pointerWidth={arrowSize} opacity={markerOpacity} fill={markerColor} />,
                <Arrow listening={false} key={2} x={0} y={midPoint} points={[arrowStart, 0, arrowStart + arrowSize, 0]} pointerLength={arrowSize} pointerWidth={arrowSize} opacity={markerOpacity} fill={markerColor} />
            ];
        } else {
            if (marker.width) {
                const box = this.calcVerticalMarkerBox(marker);
                if (box) {
                    lineSegments = [<Rect listening={false} key={0} x={box.left - valueCanvasSpace} y={chartArea.top} width={box.width} height={lineHeight} fill={markerColor} opacity={markerOpacity} />];
                }
            } else {
                lineSegments = [<Line listening={false} key={0} points={[0, chartArea.top, 0, chartArea.bottom]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} dash={marker.dash} />];
            }
        }
        if (isShowingLabels && marker.label) {
            lineSegments.push(<Text align={"left"} fill={markerColor} key={lineSegments.length} text={marker.label} rotation={-90} x={0} y={chartArea.bottom} />);
        }

        if (marker.draggable) {
            return (
                <Group
                    key={marker.id + "-draggable"}
                    x={valueCanvasSpace}
                    y={0}
                    draggable={true}
                    dragBoundFunc={pos => this.dragBoundsFuncVertical(pos, marker)}
                    onDragStart={this.onMarkerDragStart}
                    onDragEnd={this.onMarkerDragEnd}
                    onDragMove={ev => this.onMarkerDragged(ev, marker)}
                >
                    <Rect x={-MARKER_HITBOX_THICKNESS / 2.0} y={chartArea.top} width={MARKER_HITBOX_THICKNESS} height={lineHeight} onMouseEnter={() => this.setHoveredMarker(marker)} onMouseLeave={() => this.setHoveredMarker(undefined!)} />
                    {lineSegments}
                </Group>
            );
        } else {
            return (
                <Group key={marker.id} x={valueCanvasSpace} y={0}>
                    {lineSegments}
                </Group>
            );
        }
    };

    private genLines = () => {
        const chartArea = this.chartArea;
        const isHovering = this.hoveredMarker !== undefined && !this.isSelecting;

        const lines: React.JSX.Element[] = [];
        if (this.props.markers && this.props.markers.length && chartArea) {
            // TODO: refactoring to pull out this logic from horizontal lines
            const chartAreaWidth = Math.abs(chartArea.right - chartArea.left);
            const verticalLabelsTotalWidth = this.props.markers.length * DEFAULT_FONT_SIZE;
            const isShowingVerticalLabels = verticalLabelsTotalWidth / 2 < chartAreaWidth;
            for (let i = 0; i < this.props.markers.length; i++) {
                const marker = this.props.markers[i];
                const markerColor = marker.color || (this.props.isDarkMode ? Colors.RED4 : Colors.RED2);
                const markerOpacity = marker.isMouseMove && (!this.isMouseEntered || this.isMarkerDragging) ? 0 : (marker.opacity ?? 1);
                if (marker.horizontal) {
                    const valueCanvasSpace = this.getCanvasSpaceY(marker.value);
                    if (isNaN(valueCanvasSpace)) {
                        continue;
                    }
                    const line = this.genHorizontalLine(marker, isHovering, markerColor, markerOpacity, valueCanvasSpace);
                    if (line) {
                        lines.push(line);
                    }
                } else {
                    const valueCanvasSpace = this.getCanvasSpaceX(marker.value);
                    if (isNaN(valueCanvasSpace)) {
                        continue;
                    }
                    if (marker.interactionMarker) {
                        const markerOpacityInteraction = !marker.isMouseMove && this.isMouseEntered ? 0 : (marker.opacity ?? 1);
                        const line = this.genVerticalLine(marker, isHovering, markerColor, markerOpacityInteraction, valueCanvasSpace);
                        if (line) {
                            lines.push(line);
                        }
                    } else {
                        const line = this.genVerticalLine(marker, isHovering, markerColor, markerOpacity, valueCanvasSpace, isShowingVerticalLabels);
                        if (line) {
                            lines.push(line);
                        }
                    }
                }
            }
        }
        return lines;
    };

    private genRing = () => {
        const {ringedPoint, isDarkMode, isLogY} = this.props;
        const {chartArea} = this;
        const x = ringedPoint && this.getPixelForValueX(ringedPoint.x);
        const y = ringedPoint && this.getPixelForValueY(ringedPoint.y, isLogY);
        if (!chartArea || x === undefined || y === undefined || !(x >= chartArea.left && x <= chartArea.right && y >= chartArea.top && y <= chartArea.bottom)) {
            return null;
        }
        return <Circle x={x} y={y} radius={7} stroke={isDarkMode ? Colors.LIGHT_GRAY5 : Colors.DARK_GRAY1} strokeWidth={1.2} listening={false} />;
    };

    private genSelectionRect = () => {
        let selectionRect: React.JSX.Element[] | null = null;
        const chartArea = this.chartArea;
        const start = this.selectionBoxStart;
        const end = this.selectionBoxEnd;
        const delta = {x: end.x - start.x, y: end.y - start.y};
        const absDelta = {x: Math.abs(delta.x), y: Math.abs(delta.y)};

        if (this.isSelecting && (absDelta.x > DRAG_THRESHOLD || absDelta.y > DRAG_THRESHOLD) && chartArea) {
            const w = chartArea.right - chartArea.left;
            const h = chartArea.bottom - chartArea.top;

            if (this.zoomMode === ZoomMode.X) {
                // Determine appropriate bounds for the zoom markers, so that they don't extend past the chart area
                const heightAbove = clamp(XY_ZOOM_THRESHOLD, 0, start.y - chartArea.top);
                const heightBelow = clamp(XY_ZOOM_THRESHOLD, 0, chartArea.bottom - start.y);
                // Selection rectangle consists of a filled rectangle with vertical drag handles on either side
                selectionRect = [
                    <Rect fill={Colors.GRAY3} key={0} opacity={0.2} x={start.x} y={chartArea.top} width={delta.x} height={h} />,
                    <Line stroke={Colors.GRAY3} key={1} x={start.x} y={start.y} points={[0, -heightAbove, 0, heightBelow]} strokeWidth={3} />,
                    <Line stroke={Colors.GRAY3} key={2} x={end.x} y={start.y} points={[0, -heightAbove, 0, heightBelow]} strokeWidth={3} />
                ];
            } else if (this.zoomMode === ZoomMode.Y) {
                // Determine appropriate bounds for the zoom markers, so that they don't extend past the chart area
                const widthLeft = clamp(XY_ZOOM_THRESHOLD, 0, start.x - chartArea.left);
                const widthRight = clamp(XY_ZOOM_THRESHOLD, 0, chartArea.right - start.x);
                // Selection rectangle consists of a filled rectangle with horizontal drag handles on either side
                selectionRect = [
                    <Rect fill={Colors.GRAY3} key={0} opacity={0.2} x={chartArea.left} y={start.y} width={w} height={delta.y} />,
                    <Line stroke={Colors.GRAY3} key={1} x={start.x} y={start.y} points={[-widthLeft, 0, widthRight, 0]} strokeWidth={3} />,
                    <Line stroke={Colors.GRAY3} key={2} x={start.x} y={end.y} points={[-widthLeft, 0, widthRight, 0]} strokeWidth={3} />
                ];
            } else if (this.zoomMode === ZoomMode.XY) {
                // Selection rectangle consists of a filled rectangle with drag corners
                selectionRect = [
                    <Rect fill={Colors.GRAY3} key={0} opacity={0.2} x={start.x} y={start.y} width={delta.x} height={delta.y} />,
                    <Line stroke={Colors.GRAY3} key={1} x={start.x} y={start.y} points={[0, XY_ZOOM_THRESHOLD / 2.0, 0, 0, XY_ZOOM_THRESHOLD / 2.0, 0]} strokeWidth={3} scaleX={Math.sign(delta.x)} scaleY={Math.sign(delta.y)} />,
                    <Line stroke={Colors.GRAY3} key={2} x={end.x} y={start.y} points={[0, XY_ZOOM_THRESHOLD / 2.0, 0, 0, -XY_ZOOM_THRESHOLD / 2.0, 0]} strokeWidth={3} scaleX={Math.sign(delta.x)} scaleY={Math.sign(delta.y)} />,
                    <Line stroke={Colors.GRAY3} key={3} x={start.x} y={end.y} points={[0, -XY_ZOOM_THRESHOLD / 2.0, 0, 0, XY_ZOOM_THRESHOLD / 2.0, 0]} strokeWidth={3} scaleX={Math.sign(delta.x)} scaleY={Math.sign(delta.y)} />,
                    <Line stroke={Colors.GRAY3} key={4} x={end.x} y={end.y} points={[-XY_ZOOM_THRESHOLD / 2.0, 0, 0, 0, 0, -XY_ZOOM_THRESHOLD / 2.0]} strokeWidth={3} scaleX={Math.sign(delta.x)} scaleY={Math.sign(delta.y)} />
                ];
            } else if (this.zoomMode === ZoomMode.NONE && this.props.selectingMode === LinePlotSelectingMode.LINE) {
                // Selection rectangle consists of a filled rectangle with drag corners
                selectionRect = [<Line stroke={Colors.GRAY3} key={1} points={[start.x, start.y, end.x, end.y]} strokeWidth={3} />];
            }
        }
        return selectionRect;
    };

    private genChartBorder = (): {x: number; y: number; width: number; height: number} | undefined => {
        const chartArea = this.chartArea;
        let border: {x: number; y: number; width: number; height: number} | undefined = undefined;
        const devicePixelRatio = window.devicePixelRatio || 1;
        if (chartArea) {
            border = {
                x: (Math.floor(chartArea.left) - 0.5) * devicePixelRatio,
                y: (Math.floor(chartArea.top) - 0.5) * devicePixelRatio,
                width: Math.ceil(chartArea.right - chartArea.left + 1) * devicePixelRatio,
                height: Math.ceil(chartArea.bottom - chartArea.top + 1) * devicePixelRatio
            };
        }
        return border;
    };

    private genBorderRect = (): React.JSX.Element | null => {
        const chartArea = this.chartArea;
        let borderRect: React.JSX.Element | null = null;
        const devicePixelRatio = window.devicePixelRatio || 1;
        if (chartArea) {
            borderRect = (
                // Shift by half a pixel for sharp 1px lines
                <Rect
                    x={Math.floor(chartArea.left) - 0.5 * devicePixelRatio}
                    y={Math.floor(chartArea.top) - 0.5 * devicePixelRatio}
                    width={Math.ceil(chartArea.right - chartArea.left + 1)}
                    height={Math.ceil(chartArea.bottom - chartArea.top + 1)}
                    listening={false}
                    stroke={this.props.isDarkMode ? Colors.DARK_GRAY5 : Colors.LIGHT_GRAY1}
                    strokeWidth={1}
                />
            );
        }
        return borderRect;
    };

    private genInsideBoxes = () => {
        const chartArea = this.chartArea;
        const insideBoxes: React.JSX.Element[] = [];
        if (this.props.insideBoxes && chartArea) {
            for (let i = 0; i < this.props.insideBoxes.length; i++) {
                const box = this.props.insideBoxes[i];
                const xMin = this.getPixelForValueX(box.boundary.xMin);
                const xMax = this.getPixelForValueX(box.boundary.xMax);
                const yMin = this.getPixelForValueY(box.boundary.yMin);
                const yMax = this.getPixelForValueY(box.boundary.yMax);

                if (xMin === undefined || xMax === undefined || yMin === undefined || yMax === undefined || xMin > chartArea.right || xMax < chartArea.left || yMin < chartArea.top || yMax > chartArea.bottom) {
                    continue;
                }
                const xStart = Math.max(xMin, chartArea.left);
                const xEnd = Math.min(xMax, chartArea.right);
                const yStart = Math.max(yMax, chartArea.top);
                const yEnd = Math.min(yMin, chartArea.bottom);
                insideBoxes.push(<Rect key={i} x={xStart} y={yStart} width={xEnd - xStart} height={yEnd - yStart} fill={box.color} opacity={box.opacity} stroke={box.strokeColor || undefined} strokeWidth={1} />);
                if (box.text) {
                    insideBoxes.push(<Text key={i + "-text"} text={box.text} x={xStart} y={(yStart + yEnd) / 2} width={xEnd - xStart} align={"center"} fill={this.props.isDarkMode ? Colors.LIGHT_GRAY4 : Colors.GRAY1} />);
                }
            }
        }
        return insideBoxes;
    };

    private genInsideTexts = () => {
        const chartArea = this.chartArea;
        const insideTexts: React.JSX.Element[] = [];
        if (this.props.insideTexts && chartArea) {
            for (let i = 0; i < this.props.insideTexts.length; i++) {
                const insideText = this.props.insideTexts[i];
                const x = this.getPixelForValueX(insideText.x);
                const y = this.getPixelForValueY(insideText.y);
                if (x === undefined || y === undefined) {
                    continue;
                }
                if (x > chartArea.right || x < chartArea.left || y < chartArea.top || y > chartArea.bottom) {
                    continue;
                }
                const fontSize = insideText.fontSize ? insideText.fontSize : 12;
                insideTexts.push(
                    <Text
                        key={i + "-text"}
                        text={insideText.text}
                        fontSize={fontSize}
                        x={x - (insideText.text.length * fontSize) / 2}
                        y={y}
                        width={insideText.text.length * fontSize}
                        align={"center"}
                        fill={insideText.color ? insideText.color : this.props.isDarkMode ? Colors.LIGHT_GRAY4 : Colors.GRAY1}
                        opacity={insideText.opacity}
                    />
                );
            }
        }
        return insideTexts;
    };

    private calcVerticalMarkerBox = (marker: LineMarker): {left: number; width: number} | undefined => {
        if (!marker || !marker.width) {
            return undefined;
        }
        const chartArea = this.chartArea;
        if (this.props.axisX && chartArea) {
            // The two sides of the band are not as wide as each other.
            const [left, right] = [marker.value - marker.width, marker.value + marker.width].map(value => clamp(this.getPixelForValueX(value) ?? NaN, chartArea.left, chartArea.right));
            return isNaN(left) || isNaN(right) ? undefined : {left, width: right - left};
        }
        const thickness1 = this.getPixelForValueX(marker.value + marker.width / 2.0);
        const thickness2 = this.getPixelForValueX(marker.value - marker.width / 2.0);
        const valueCanvasSpace = this.getCanvasSpaceX(marker.value);
        if (thickness1 === undefined || thickness2 === undefined || isNaN(valueCanvasSpace)) {
            return undefined;
        }
        const thickness = thickness1 - thickness2;
        const lowerBound = clamp(valueCanvasSpace - thickness, chartArea.left, chartArea.right);
        const upperBound = clamp(valueCanvasSpace + thickness, chartArea.left, chartArea.right);
        return {left: lowerBound, width: upperBound - lowerBound};
    };

    private genMeanRMSForPngPlot = (
        devicePixelRatio: number
    ): {
        mean?: {color: string; dash: number[]; x1: number; y1: number; x2: number; y2: number};
        RMS?: {color: string; opacity: number; x: number; y: number; width: number; height: number};
    } => {
        const meanRMS: {
            mean?: {color: string; dash: number[]; x1: number; y1: number; x2: number; y2: number};
            RMS?: {color: string; opacity: number; x: number; y: number; width: number; height: number};
        } = {};
        const chartArea = this.chartArea;
        if (chartArea) {
            const left = chartArea.left * devicePixelRatio;
            const right = chartArea.right * devicePixelRatio;
            const top = chartArea.top * devicePixelRatio;
            const bottom = chartArea.bottom * devicePixelRatio;
            this.props.markers?.forEach(marker => {
                if (marker?.id.match(/^marker-mean/)) {
                    const color = marker.color || Colors.GREEN4;
                    const dash = marker.dash || [2, 2];
                    if (marker.horizontal) {
                        const canvasY = this.getCanvasSpaceY(marker.value);
                        if (!isNaN(canvasY) && canvasY >= Math.floor(chartArea.top - 1) && canvasY <= Math.ceil(chartArea.bottom + 1)) {
                            meanRMS.mean = {color, dash, x1: left, y1: canvasY * devicePixelRatio, x2: right, y2: canvasY * devicePixelRatio};
                        }
                    } else {
                        const canvasX = this.getCanvasSpaceX(marker.value);
                        if (!isNaN(canvasX) && canvasX >= Math.floor(chartArea.left - 1) && canvasX <= Math.ceil(chartArea.right + 1)) {
                            meanRMS.mean = {color, dash, x1: canvasX * devicePixelRatio, y1: top, x2: canvasX * devicePixelRatio, y2: bottom};
                        }
                    }
                }
                if (marker?.id.match(/^marker-rms/)) {
                    const color = marker.color || Colors.GREEN4;
                    const opacity = marker.opacity ?? 0.15;
                    if (marker.horizontal) {
                        const boxInfo = this.calcMarkerBox(marker);
                        if (!isNaN(this.getCanvasSpaceY(marker.value)) && boxInfo?.lowerBound !== undefined && boxInfo?.height !== undefined) {
                            meanRMS.RMS = {color, opacity, x: left, y: boxInfo.lowerBound * devicePixelRatio, width: right - left, height: boxInfo.height * devicePixelRatio};
                        }
                    } else {
                        const boxInfo = this.calcVerticalMarkerBox(marker);
                        if (boxInfo) {
                            meanRMS.RMS = {color, opacity, x: boxInfo.left * devicePixelRatio, y: top, width: boxInfo.width * devicePixelRatio, height: bottom - top};
                        }
                    }
                }
            });
        }
        return meanRMS;
    };

    private genSpectralLinesForPngPlot = (devicePixelRatio: number): {color: string; text: string; x: number; yBottom: number; yTop: number}[] => {
        const spectralLines: {color: string; text: string; x: number; yBottom: number; yTop: number}[] = [];
        const chartArea = this.chartArea;
        if (chartArea) {
            this.props.markers?.forEach(marker => {
                const canvasX = this.getCanvasSpaceX(marker.value);
                if (marker?.id.match(/^spectral-line-/) && !isNaN(canvasX) && marker.color && marker.label) {
                    spectralLines.push({
                        color: marker.color,
                        text: marker.label,
                        x: canvasX * devicePixelRatio,
                        yBottom: chartArea.bottom * devicePixelRatio,
                        yTop: chartArea.top * devicePixelRatio
                    });
                }
            });
        }
        return spectralLines;
    };

    render() {
        return (
            <ResizeDetector onResize={this.resize} throttleTime={33} targetRef={this.containerRef}>
                <div
                    ref={this.containerRef}
                    className={"line-plot-component"}
                    style={{cursor: this.cursorShape}}
                    onKeyDown={this.onKeyDown}
                    onMouseEnter={this.onMouseEnter}
                    onMouseMove={this.onMouseMove}
                    onMouseLeave={this.onMouseLeave}
                    tabIndex={0}
                    data-testid={this.props.testId ? this.props.testId + "-plot" : "profiler-plot"}
                >
                    {this.width > 0 && this.height > 0 && (
                        <PlotContainerComponent {...this.getPlotContainerProps()} numberFormat={getNumberFormat()} plotRefUpdated={this.onPlotRefUpdated} chartAreaUpdated={this.updateChart} width={this.width} height={this.height} />
                    )}
                    {this.width > 0 && this.height > 0 && (
                        <Stage
                            className={"annotation-stage"}
                            ref={ref => {
                                this.stageRef = ref;
                            }}
                            width={this.width}
                            height={this.height}
                            onMouseDown={this.onStageMouseDown}
                            onMouseUp={this.onStageMouseUp}
                            onContextMenu={this.onStageRightClick}
                            onMouseMove={this.onStageMouseMove}
                            onWheel={this.onStageWheel}
                        >
                            <Layer>
                                {this.genLines()}
                                {this.genSelectionRect()}
                                {this.genInsideBoxes()}
                                {this.genInsideTexts()}
                                {this.genRing()}
                                {this.genBorderRect()}
                            </Layer>
                        </Stage>
                    )}
                    {(this.props.data !== undefined || (this.props.multiPlotPropsMap?.size ?? 0) > 0) && (
                        <ToolbarComponent isDarkMode={this.props.isDarkMode ?? false} isVisible={this.isMouseEntered ?? false} exportImage={this.exportImage} exportData={this.props.exportData ?? this.exportData} />
                    )}
                </div>
            </ResizeDetector>
        );
    }
}
