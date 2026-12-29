import * as React from "react";
import {Group, Layer, Line, Rect, Ring, Stage} from "react-konva";
import {Colors} from "@blueprintjs/core";
import {type Chart, type ChartArea, type ChartOptions, type Tick} from "chart.js";
import {action, computed, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {ResizeDetector} from "components/Shared";
import {type MultiPlotProps, PlotContainerComponent} from "components/Shared/LinePlot/PlotContainer/PlotContainerComponent";
import {ToolbarComponent} from "components/Shared/LinePlot/Toolbar/ToolbarComponent";
import {DragMode, InteractionMode, type PlotType, TickType, ZoomMode} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {clamp, exportTsvFile, getExportFileName, getNumberFormat, toExponential} from "utilities";

import "./ScatterPlotComponent.scss";

type Point3D = {x: number; y: number; z?: number};

export class ScatterPlotComponentProps {
    width?: number;
    height?: number;
    data?: {x: number; y: number; z?: number}[];
    dataStat?: {mean: number; rms: number};
    cursorXY?: {profiler: Point3D; image: Point3D; unit: string};
    comments?: string[];
    xMin?: number;
    xMax?: number;
    yMin?: number;
    yMax?: number;
    xLabel?: string;
    yLabel?: string;
    isLogY?: boolean;
    lineColor?: string;
    opacity?: number;
    isDarkMode?: boolean;
    imageName?: string;
    plotName?: string;
    exportTitle?: string;
    tickTypeX?: TickType;
    tickTypeY?: TickType;
    shouldShowTopAxis?: boolean;
    topAxisTickFormatter?: (value: number, index: number, values: Tick[]) => string | number;
    graphClicked?: (x: number, y: number, data: {x: number; y: number; z?: number}[]) => void;
    graphRightClicked?: (x: number) => void;
    graphZoomedX?: (xMin: number, xMax: number) => void;
    graphZoomedY?: (yMin: number, yMax: number) => void;
    graphZoomedXY?: (xMin: number, xMax: number, yMin: number, yMax: number) => void;
    graphZoomReset?: () => void;
    graphSelectionReset?: () => void;
    graphCursorMoved?: (x: number, y: number) => void;
    mouseEntered?: (value: boolean) => void;
    shouldScrollZoom?: boolean;
    colorRangeEnd?: number;
    shouldShowXAxisTicks?: boolean;
    shouldShowXAxisLabel?: boolean;
    xZeroLineColor?: string;
    yZeroLineColor?: string;
    shouldShowZeroLine?: boolean;
    shouldShowLegend?: boolean;
    xTickMarkLength?: number;
    plotType?: PlotType;
    dataBackgroundColor?: Array<string>;
    isGroupSubPlot?: boolean;
    isZIndex?: boolean;
    pointRadius?: number;
    indicatorInteractionChannel?: {currentChannel: Point3D; hoveredChannel: Point3D; start: boolean};
    zeroLineWidth?: number;
    cursorNearestPoint?: {x: number; y: number};
    cursorNearestPointAt?: (x: number, y: number) => {x: number; y: number} | undefined;
    cursorIndicatorStyle?: "ring" | "crosshair";
    cursorHitRadius?: number;
    updateChartArea?: (chartArea: ChartArea) => void;
    multiPlotPropsMap?: Map<string, MultiPlotProps>;
    shouldAlignChartAreaRight?: boolean;
    dragAction?: DragMode | false;
    onBoxSelected?: (xMin: number, xMax: number, yMin: number, yMax: number) => void;
    onLassoSelected?: (polygonGraphCoords: Point2D[]) => void;
    renderOverlay?: (width: number, height: number, chartArea: ChartArea | undefined) => React.ReactNode;
    toolbarChildren?: React.ReactNode;
    extraPluginOptions?: ChartOptions<"scatter">["plugins"];
    customExportImage?: () => void;
    customExportData?: () => void;
    /** The room at the right of the exported picture, in its pixels */
    exportRightPadding?: number;
    /** Draws beside the plot in the exported picture, in pixels of the page, from the left edge of that room. */
    drawExport?: (ctx: CanvasRenderingContext2D, chartArea: ChartArea) => void;
}

// Maximum time between double clicks
const DOUBLE_CLICK_THRESHOLD = 300;
const DOUBLE_CLICK_DISTANCE = 5;
// Minimum pixel distance before turning a click into a drag event
const DRAG_THRESHOLD = 3;
// Maximum pixel distance before turing an X or Y zoom into an XY zoom
const XY_ZOOM_THRESHOLD = 20;
const MAX_LASSO_VERTICES = 512;
// indicator default Radius
const INNERRADIUS = 0.5;
const OUTERRADIUS = 3;

@observer
export class ScatterPlotComponent extends React.Component<ScatterPlotComponentProps> {
    private markerOpacity = 0.8;
    private plotRef: Chart;
    private containerRef = React.createRef<HTMLDivElement>();
    private previousClickTime: number;
    private previousClickPosition: Point2D | undefined;
    private pendingClickHandle: ReturnType<typeof setTimeout> | undefined;
    private stageClickStartX: number;
    private stageClickStartY: number;
    private hasActiveStageInteraction = false;
    private panPrevious: {x: number; y: number};
    private interactionOwnerWindow: Window | null = null;

    @observable selectionBoxStart = {x: 0, y: 0};
    @observable selectionBoxEnd = {x: 0, y: 0};
    @observable lassoPoints: number[] = [];

    // Initialize the field so MobX observes chart layout updates from the first render.
    @observable.ref chartArea: ChartArea | undefined = undefined;
    @observable width = 0;
    @observable height = 0;
    @observable isMouseEntered = false;
    @observable interactionMode = InteractionMode.NONE;

    @computed get isSelecting() {
        return this.interactionMode === InteractionMode.SELECTING;
    }

    @computed get isPanning() {
        return this.interactionMode === InteractionMode.PANNING;
    }

    @computed get isLassoSelecting() {
        return this.interactionMode === InteractionMode.LASSO_SELECTING;
    }

    constructor(props: ScatterPlotComponentProps) {
        super(props);
        makeObservable(this);
    }

    componentWillUnmount() {
        clearTimeout(this.pendingClickHandle);
        this.pendingClickHandle = undefined;
        this.stopInteractionTracking();
    }

    onPlotRefUpdated = plotRef => {
        this.plotRef = plotRef;
    };

    @action updateChart = (chartArea: ChartArea) => {
        this.chartArea = chartArea;
        if (this.props.updateChartArea) {
            this.props.updateChartArea(chartArea);
        }
    };

    @action resize = (w, h) => {
        this.width = w;
        this.height = h;
    };

    @action showMouseEnterWidget = () => {
        this.isMouseEntered = true;
        // set mouseEtered to true, if mouse entered into the plots or mouse already in plots
        if (this.props.mouseEntered) {
            this.props.mouseEntered(true);
        }
    };

    @action hideMouseEnterWidget = () => {
        this.isMouseEntered = false;
    };

    @action endInteractions() {
        this.interactionMode = InteractionMode.NONE;
        this.hasActiveStageInteraction = false;
        this.stopInteractionTracking();
    }

    private stopInteractionTracking = () => {
        this.interactionOwnerWindow?.removeEventListener("mouseup", this.onWindowMouseUp);
        this.interactionOwnerWindow = null;
    };

    private onWindowMouseUp = (event: MouseEvent) => {
        const chartArea = this.chartArea;
        const container = this.containerRef.current;
        if (chartArea && container && (this.isSelecting || this.isLassoSelecting)) {
            const rect = container.getBoundingClientRect();
            const x = clamp(event.clientX - rect.left, chartArea.left, chartArea.right);
            const y = clamp(event.clientY - rect.top, chartArea.top, chartArea.bottom);
            if (this.isSelecting) {
                this.updateSelection(x, y);
            } else {
                this.updateLassoSelection(x, y);
            }
        }
        this.completeDragInteraction();
        this.endInteractions();
    };

    onMouseEnter = () => {
        this.showMouseEnterWidget();
    };

    onMouseMove = () => {
        this.showMouseEnterWidget();
    };

    onMouseLeave = () => {
        this.hideMouseEnterWidget();
        if (this.props.mouseEntered) {
            this.props.mouseEntered(false);
        }
    };

    onKeyDown = (ev: React.KeyboardEvent) => {
        if ((this.isSelecting || this.isLassoSelecting) && ev.key === "Escape") {
            this.endInteractions();
        }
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

    private getPixelValue(value: number, min: number, max: number, isX: boolean) {
        if (!this.chartArea) {
            return undefined;
        }
        let fraction = (value - min) / (max - min);
        if (!isX) {
            fraction = 1 - fraction;
            return fraction * (this.chartArea.bottom - this.chartArea.top) + this.chartArea.top;
        }
        return fraction * (this.chartArea.right - this.chartArea.left) + this.chartArea.left;
    }

    private getValueForPixelX(pixel: number) {
        if (!this.chartArea || this.props.xMax === undefined || this.props.xMin === undefined) {
            return undefined;
        }
        const fraction = (pixel - this.chartArea.left) / (this.chartArea.right - this.chartArea.left);
        return fraction * (this.props.xMax - this.props.xMin) + this.props.xMin;
    }

    private getValueForPixelY(pixel: number) {
        if (!this.chartArea || this.props.yMax === undefined || this.props.yMin === undefined) {
            return undefined;
        }
        const fraction = (this.chartArea.bottom - pixel) / (this.chartArea.bottom - this.chartArea.top);
        return fraction * (this.props.yMax - this.props.yMin) + this.props.yMin;
    }

    private genXline(id: string, markerColor: string, markerOpacity: number, valueCanvasSpace: number) {
        const chartArea = this.chartArea;
        const lineSegments: React.JSX.Element[] = [];
        if (chartArea) {
            lineSegments.push(<Line listening={false} key={0} points={[0, chartArea.top, 0, chartArea.bottom]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} />);
        }
        return (
            <Group key={id} x={valueCanvasSpace} y={0}>
                {lineSegments}
            </Group>
        );
    }

    private genYline(id: string, markerColor: string, markerOpacity: number, valueCanvasSpace: number) {
        const chartArea = this.chartArea;
        const lineSegments: React.JSX.Element[] = [];
        if (chartArea) {
            lineSegments.push(<Line listening={false} key={0} points={[chartArea.left, 0, chartArea.right, 0]} strokeWidth={1} stroke={markerColor} opacity={markerOpacity} />);
        }
        return (
            <Group key={id} x={0} y={valueCanvasSpace}>
                {lineSegments}
            </Group>
        );
    }

    private genCircle(id: string, markerColor: string, valueCanvasSpaceX: number, valueCanvasSpaceY: number) {
        let innerRadius = INNERRADIUS;
        let outerRadius = OUTERRADIUS;
        if (this.props && this.props.pointRadius) {
            innerRadius = this.props.pointRadius - 1 <= 0 ? INNERRADIUS : this.props.pointRadius - 1;
            outerRadius = this.props.pointRadius + 2.5;
        }
        return (
            <Group key={id} x={valueCanvasSpaceX} y={valueCanvasSpaceY}>
                <Ring innerRadius={innerRadius} outerRadius={outerRadius} fill={markerColor} />
            </Group>
        );
    }

    private genIndicator = () => {
        const chartArea = this.chartArea;
        const indicator: React.JSX.Element[] = [];
        const channel = this.props.indicatorInteractionChannel;
        const markerOpacity = this.markerOpacity;
        if (
            chartArea &&
            channel &&
            channel.hoveredChannel &&
            !isNaN(channel.hoveredChannel.x) &&
            !isNaN(channel.hoveredChannel.y) &&
            !this.isMouseEntered &&
            channel.start &&
            this.props.xMin !== undefined &&
            this.props.xMax !== undefined &&
            this.props.yMin !== undefined &&
            this.props.yMax !== undefined
        ) {
            const channelH = this.props.indicatorInteractionChannel.hoveredChannel;
            const markerColor = this.props.isDarkMode ? Colors.GRAY4 : Colors.GRAY2;
            if (channelH.x >= this.props.xMin && channelH.x <= this.props.xMax && channelH.y >= this.props.yMin && channelH.y <= this.props.yMax) {
                const xPixelValue = this.getPixelValue(channelH.x, this.props.xMin, this.props.xMax, true);
                const yPixelValue = this.getPixelValue(channelH.y, this.props.yMin, this.props.yMax, false);
                if (xPixelValue !== undefined && yPixelValue !== undefined) {
                    const xCanvasSpace = Math.floor(xPixelValue);
                    const yCanvasSpace = Math.floor(yPixelValue);
                    indicator.push(this.genCircle("scatter-indicator-y-hovered-interaction-circle", markerColor, xCanvasSpace, yCanvasSpace));
                }
            }
        }
        if (
            chartArea &&
            channel &&
            channel.currentChannel &&
            !isNaN(channel.currentChannel.x) &&
            !isNaN(channel.currentChannel.y) &&
            this.props.xMin !== undefined &&
            this.props.xMax !== undefined &&
            this.props.yMin !== undefined &&
            this.props.yMax !== undefined
        ) {
            const channelC = this.props.indicatorInteractionChannel.currentChannel;
            const markerColor = this.props.isDarkMode ? Colors.RED4 : Colors.RED2;
            if (channelC.x >= this.props.xMin && channelC.x <= this.props.xMax && channelC.y >= this.props.yMin && channelC.y <= this.props.yMax) {
                const xPixelValue = this.getPixelValue(channelC.x, this.props.xMin, this.props.xMax, true);
                const yPixelValue = this.getPixelValue(channelC.y, this.props.yMin, this.props.yMax, false);
                if (xPixelValue !== undefined && yPixelValue !== undefined) {
                    const xCanvasSpace = Math.floor(xPixelValue);
                    const yCanvasSpace = Math.floor(yPixelValue);
                    indicator.push(this.genXline("scatter-indicator-x-current-interactive", markerColor, markerOpacity, xCanvasSpace));
                    indicator.push(this.genYline("scatter-indicator-y-current-interactive", markerColor, markerOpacity, yCanvasSpace));
                }
            }
        }
        if (this.isMouseEntered && this.props.cursorNearestPoint && this.props.xMin !== undefined && this.props.xMax !== undefined && this.props.yMin !== undefined && this.props.yMax !== undefined) {
            const nearestPoint = this.props.cursorNearestPoint;
            const markerColor = this.props.isDarkMode ? Colors.GRAY4 : this.props.cursorIndicatorStyle === "crosshair" ? Colors.DARK_GRAY3 : Colors.GRAY2;
            if (nearestPoint.x >= this.props.xMin && nearestPoint.x <= this.props.xMax && nearestPoint.y >= this.props.yMin && nearestPoint.y <= this.props.yMax) {
                const devicePixelRatio = window.devicePixelRatio || 1;
                const xPixelValue = this.getPixelValue(nearestPoint.x, this.props.xMin, this.props.xMax, true);
                const yPixelValue = this.getPixelValue(nearestPoint.y, this.props.yMin, this.props.yMax, false);
                if (xPixelValue !== undefined && yPixelValue !== undefined) {
                    const x = Math.floor(xPixelValue) + 0.5 * devicePixelRatio;
                    const y = Math.floor(yPixelValue) + 0.5 * devicePixelRatio;
                    if (this.props.cursorIndicatorStyle === "crosshair") {
                        indicator.push(this.genXline("scatter-indicator-x-hovered-nearest", markerColor, markerOpacity, x));
                        indicator.push(this.genYline("scatter-indicator-y-hovered-nearest", markerColor, markerOpacity, y));
                    } else {
                        indicator.push(this.genCircle("scatter-indicator-y-hovered-circle", markerColor, x, y));
                    }
                }
            }
        }
        return indicator;
    };

    exportImage = () => {
        if (this.props.customExportImage) {
            this.props.customExportImage();
            return;
        }
        const scatter = this.plotRef;
        const canvas = scatter.canvas;
        const plotName = this.props.plotName || "unknown";
        const imageName = this.props.imageName || "unknown";
        const ownerDocument = canvas.ownerDocument;
        const ownerWindow = ownerDocument.defaultView ?? window;

        const composedCanvas = ownerDocument.createElement("canvas") as HTMLCanvasElement;
        const ratio = scatter.currentDevicePixelRatio || 1;
        composedCanvas.width = canvas.width + (this.props.exportRightPadding ?? 0);
        composedCanvas.height = canvas.height;

        const ctx = composedCanvas.getContext("2d");
        if (ctx) {
            ctx.fillStyle = AppStore.Instance.preferenceStore.hasTransparentImageBackground ? "rgba(255, 255, 255, 0.0)" : this.props.isDarkMode ? Colors.DARK_GRAY1 : Colors.LIGHT_GRAY5;
            ctx.fillRect(0, 0, composedCanvas.width, composedCanvas.height);
            ctx.drawImage(canvas, 0, 0);

            // Composite overlay canvases (e.g. WebGL scatter) marked with data-overlay attribute.
            if (this.containerRef.current) {
                const overlayCanvases = this.containerRef.current.querySelectorAll<HTMLCanvasElement>("canvas[data-overlay]");
                overlayCanvases.forEach(c => {
                    if (c.width > 0 && c.height > 0) {
                        ctx.drawImage(c, 0, 0);
                    }
                });
            }

            if (this.props.drawExport) {
                ctx.save();
                ctx.translate(canvas.width, 0);
                ctx.scale(ratio, ratio);
                this.props.drawExport(ctx, scatter.chartArea);
                ctx.restore();
            }

            composedCanvas.toBlob(blob => {
                if (blob) {
                    const link = ownerDocument.createElement("a") as HTMLAnchorElement;
                    // Trim filename before timestamp to 200 characters to prevent browser errors
                    link.download = `${getExportFileName(imageName, plotName)}.png`;
                    link.href = ownerWindow.URL.createObjectURL(blob);
                    link.dispatchEvent(new ownerWindow.MouseEvent("click"));
                }
            }, "image/png");
        }
    };

    exportData = () => {
        if (this.props.customExportData) {
            this.props.customExportData();
            return;
        }
        const plotName = this.props.plotName || "unknown";
        const imageName = this.props.imageName || "unknown";

        let comment = `# ${imageName} ${this.props.exportTitle ?? plotName}`;
        if (this.props.xLabel) {
            comment += `\n# xLabel: ${this.props.xLabel}`;
        }
        if (this.props.yLabel) {
            comment += `\n# yLabel: ${this.props.yLabel}`;
        }

        if (this.props.comments && this.props.comments.length) {
            comment += "\n" + this.props.comments.map(c => "# " + c).join("\n");
        }

        const header = "# x\ty";

        let rows: string[] = [];
        if (plotName === "histogram" && this.props.data) {
            rows = this.props.data.map(o => `${toExponential(o.x, 10)}\t${toExponential(o.y, 10)}`);
        } else {
            if (this.props.data && this.props.data.length) {
                if (this.props.tickTypeX === TickType.Scientific) {
                    rows = this.props.data.map(o => `${toExponential(o.x, 10)}\t${toExponential(o.y, 10)}`);
                } else {
                    rows = this.props.data.map(o => `${o.x}\t${toExponential(o.y, 10)}`);
                }
            }
        }

        exportTsvFile(imageName, plotName, `${comment}\n${header}\n${rows.join("\n")}\n`);
    };

    onStageMouseMove = ev => {
        const chartArea = this.chartArea;
        if (chartArea && (this.props.data || (this.props.multiPlotPropsMap?.size ?? 0) > 0)) {
            const mouseEvent: MouseEvent = ev.evt;
            const mousePosX = clamp(mouseEvent.offsetX, chartArea.left - 1, chartArea.right + 1);
            const mousePosY = clamp(mouseEvent.offsetY, chartArea.top - 1, chartArea.bottom + 1);
            // Cursor move updates
            if (this.interactionMode === InteractionMode.NONE && this.props.graphCursorMoved) {
                const cursorXPosGraphSpace = this.getValueForPixelX(mousePosX);
                const cursorYPosGraphSpace = this.getValueForPixelY(mousePosY);
                if (cursorXPosGraphSpace !== undefined && cursorYPosGraphSpace !== undefined) {
                    this.props.graphCursorMoved(cursorXPosGraphSpace, cursorYPosGraphSpace);
                }
            }
            if (this.isPanning && this.props.graphZoomedXY) {
                const currentPanX = mousePosX;
                const currentPanY = mousePosY;
                const prevPanGraphSpaceX = this.getValueForPixelX(this.panPrevious.x);
                const currentPanGraphSpaceX = this.getValueForPixelX(currentPanX);
                const prevPanGraphSpaceY = this.getValueForPixelY(this.panPrevious.y);
                const currentPanGraphSpaceY = this.getValueForPixelY(currentPanY);

                if (
                    prevPanGraphSpaceX !== undefined &&
                    currentPanGraphSpaceX !== undefined &&
                    prevPanGraphSpaceY !== undefined &&
                    currentPanGraphSpaceY !== undefined &&
                    this.props.xMin !== undefined &&
                    this.props.xMax !== undefined &&
                    this.props.yMin !== undefined &&
                    this.props.yMax !== undefined
                ) {
                    const deltaX = currentPanGraphSpaceX - prevPanGraphSpaceX;
                    const deltaY = currentPanGraphSpaceY - prevPanGraphSpaceY;
                    this.updatePan(currentPanX, currentPanY);
                    const pinMinX = this.props.xMin - deltaX;
                    const pinMaxX = this.props.xMax - deltaX;
                    const pinMinY = this.props.yMin - deltaY;
                    const pinMaxY = this.props.yMax - deltaY;
                    this.props.graphZoomedXY(pinMinX, pinMaxX, pinMinY, pinMaxY);
                }
            }
            if (this.isSelecting) {
                this.updateSelection(mousePosX, mousePosY);
            }
            if (this.isLassoSelecting) {
                this.updateLassoSelection(mousePosX, mousePosY);
            }
        }
    };

    @action startSelection(x: number, y: number) {
        this.interactionMode = InteractionMode.SELECTING;
        this.selectionBoxStart = {x, y};
        this.selectionBoxEnd = {x, y};
    }

    @action startPanning(x: number, y: number) {
        this.interactionMode = InteractionMode.PANNING;
        this.panPrevious = {x, y};
    }

    @action startLassoSelection(x: number, y: number) {
        this.interactionMode = InteractionMode.LASSO_SELECTING;
        this.lassoPoints = [x, y];
    }

    @action updateSelection(x: number, y: number) {
        this.selectionBoxEnd = {x, y};
    }

    @action updateLassoSelection(x: number, y: number) {
        this.lassoPoints.push(x, y);
    }

    @action updatePan(x: number, y: number) {
        this.panPrevious = {x, y};
    }

    onStageMouseDown = ev => {
        const mouseEvent: MouseEvent = ev.evt;
        this.hasActiveStageInteraction = false;
        const chartArea = this.chartArea;
        if (chartArea && (mouseEvent.offsetX < chartArea.left || mouseEvent.offsetX > chartArea.right || mouseEvent.offsetY < chartArea.top || mouseEvent.offsetY > chartArea.bottom)) {
            return;
        }
        if (mouseEvent.button !== 0) {
            return;
        }
        this.stageClickStartX = mouseEvent.offsetX;
        this.stageClickStartY = mouseEvent.offsetY;
        const isPanModifier = mouseEvent.shiftKey || (!this.props.dragAction && (mouseEvent.ctrlKey || mouseEvent.altKey));
        if (this.props.dragAction === false) {
            return;
        }
        if (isPanModifier) {
            this.startPanning(mouseEvent.offsetX, mouseEvent.offsetY);
        } else if (this.props.dragAction === DragMode.Lasso) {
            this.startLassoSelection(mouseEvent.offsetX, mouseEvent.offsetY);
        } else {
            this.startSelection(mouseEvent.offsetX, mouseEvent.offsetY);
        }
        this.hasActiveStageInteraction = true;
        this.interactionOwnerWindow = this.containerRef.current?.ownerDocument.defaultView ?? window;
        this.interactionOwnerWindow.addEventListener("mouseup", this.onWindowMouseUp);
    };

    private isNearestPointAtPixel = (pixel: Point2D, point: Point2D | undefined) => {
        if (!point || this.props.xMin === undefined || this.props.xMax === undefined || this.props.yMin === undefined || this.props.yMax === undefined) {
            return false;
        }
        const pointX = this.getPixelValue(point.x, this.props.xMin, this.props.xMax, true);
        const pointY = this.getPixelValue(point.y, this.props.yMin, this.props.yMax, false);
        if (pointX === undefined || pointY === undefined) {
            return false;
        }
        const hitRadius = this.props.cursorHitRadius;
        const distanceX = pointX - pixel.x;
        const distanceY = pointY - pixel.y;
        return hitRadius === undefined || distanceX * distanceX + distanceY * distanceY <= hitRadius * hitRadius;
    };

    onStageDoubleClick = (mousePoint: Point2D, nearestPoint?: Point2D) => {
        const isSelectionMode = this.props.dragAction === DragMode.Select || this.props.dragAction === DragMode.Lasso;
        if (isSelectionMode && this.isNearestPointAtPixel(mousePoint, nearestPoint)) {
            this.props.graphSelectionReset?.();
            return;
        }
        this.props.graphZoomReset?.();
    };

    onStageClick = ev => {
        // Store event details for later callback use
        const mousePoint: Point2D = {x: ev.evt.offsetX, y: ev.evt.offsetY};
        const mouseButton = ev.evt.button;
        let nearestPoint = this.props.cursorNearestPoint;
        if (this.props.cursorNearestPointAt) {
            const clickX = this.getValueForPixelX(mousePoint.x);
            const clickY = this.getValueForPixelY(mousePoint.y);
            if (clickX !== undefined && clickY !== undefined) {
                nearestPoint = this.props.cursorNearestPointAt(clickX, clickY);
            }
        }
        // Handle double-clicks
        const currentTime = performance.now();
        const delta = currentTime - this.previousClickTime;
        this.previousClickTime = currentTime;
        if (delta < DOUBLE_CLICK_THRESHOLD) {
            const previousClickPosition = this.previousClickPosition;
            const clickDistance = previousClickPosition ? Math.hypot(mousePoint.x - previousClickPosition.x, mousePoint.y - previousClickPosition.y) : Infinity;
            if (clickDistance <= DOUBLE_CLICK_DISTANCE) {
                this.previousClickPosition = undefined;
                clearTimeout(this.pendingClickHandle);
                this.pendingClickHandle = undefined;
                this.onStageDoubleClick(mousePoint, nearestPoint);
                return;
            }
        }

        clearTimeout(this.pendingClickHandle);
        this.pendingClickHandle = undefined;
        this.previousClickPosition = mousePoint;
        this.pendingClickHandle = setTimeout(() => {
            // Ignore click-drags for click handling
            const mouseMoveDist = {x: Math.abs(mousePoint.x - this.stageClickStartX), y: Math.abs(mousePoint.y - this.stageClickStartY)};
            if (mouseMoveDist.x > 1 || mouseMoveDist.y > 1) {
                return;
            }
            const nearestPointX = nearestPoint && this.props.xMin !== undefined && this.props.xMax !== undefined ? this.getPixelValue(nearestPoint.x, this.props.xMin, this.props.xMax, true) : undefined;
            const nearestPointY = nearestPoint && this.props.yMin !== undefined && this.props.yMax !== undefined ? this.getPixelValue(nearestPoint.y, this.props.yMin, this.props.yMax, false) : undefined;
            const hitRadius = this.props.cursorHitRadius;
            const distanceX = nearestPointX === undefined ? Infinity : nearestPointX - mousePoint.x;
            const distanceY = nearestPointY === undefined ? Infinity : nearestPointY - mousePoint.y;
            // Do left-click callback if it exists
            if (this.props.graphClicked && mouseButton === 0 && nearestPoint && this.props.data && (hitRadius === undefined || distanceX * distanceX + distanceY * distanceY <= hitRadius * hitRadius)) {
                this.props.graphClicked(nearestPoint.x, nearestPoint.y, this.props.data);
            }
        }, DOUBLE_CLICK_THRESHOLD);
    };

    private completeDragInteraction = () => {
        this.previousClickPosition = undefined;
        if (!(this.props.data || this.props.dragAction)) {
            return;
        }
        if (this.isLassoSelecting && this.props.onLassoSelected && this.lassoPoints.length >= 6) {
            const polygonGraph: Point2D[] = [];
            const vertexCount = this.lassoPoints.length / 2;
            const step = Math.max(1, Math.ceil(vertexCount / MAX_LASSO_VERTICES));
            for (let vertex = 0; vertex < vertexCount; vertex += step) {
                const i = vertex * 2;
                const gx = this.getValueForPixelX(this.lassoPoints[i]);
                const gy = this.getValueForPixelY(this.lassoPoints[i + 1]);
                if (gx !== undefined && gy !== undefined) {
                    polygonGraph.push({x: gx, y: gy});
                }
            }
            const lastIndex = this.lassoPoints.length - 2;
            if (lastIndex >= 0 && (vertexCount - 1) % step !== 0) {
                const gx = this.getValueForPixelX(this.lassoPoints[lastIndex]);
                const gy = this.getValueForPixelY(this.lassoPoints[lastIndex + 1]);
                if (gx !== undefined && gy !== undefined) {
                    polygonGraph.push({x: gx, y: gy});
                }
            }
            if (polygonGraph.length >= 3) {
                this.props.onLassoSelected(polygonGraph);
            }
        } else if (this.isSelecting) {
            const deltaX = Math.abs(this.selectionBoxEnd.x - this.selectionBoxStart.x);
            const deltaY = Math.abs(this.selectionBoxEnd.y - this.selectionBoxStart.y);
            if (deltaX < DRAG_THRESHOLD && deltaY < DRAG_THRESHOLD) {
                return;
            }
            if (this.props.dragAction === DragMode.Select && this.props.onBoxSelected) {
                const minX = this.getValueForPixelX(Math.min(this.selectionBoxStart.x, this.selectionBoxEnd.x));
                const maxX = this.getValueForPixelX(Math.max(this.selectionBoxStart.x, this.selectionBoxEnd.x));
                const minY = this.getValueForPixelY(Math.max(this.selectionBoxStart.y, this.selectionBoxEnd.y));
                const maxY = this.getValueForPixelY(Math.min(this.selectionBoxStart.y, this.selectionBoxEnd.y));
                if (minX !== undefined && maxX !== undefined && minY !== undefined && maxY !== undefined) {
                    this.props.onBoxSelected(minX, maxX, minY, maxY);
                }
            } else if (this.zoomMode !== ZoomMode.NONE) {
                const minCanvasSpace = Math.min(this.selectionBoxStart.x, this.selectionBoxEnd.x);
                const maxCanvasSpace = Math.max(this.selectionBoxStart.x, this.selectionBoxEnd.x);
                const minX = this.getValueForPixelX(minCanvasSpace);
                const maxX = this.getValueForPixelX(maxCanvasSpace);
                const minY = this.getValueForPixelY(Math.max(this.selectionBoxStart.y, this.selectionBoxEnd.y));
                const maxY = this.getValueForPixelY(Math.min(this.selectionBoxStart.y, this.selectionBoxEnd.y));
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
    };

    onStageMouseUp = ev => {
        const mouseEvent: MouseEvent = ev.evt;
        if (!this.hasActiveStageInteraction) {
            return;
        }
        this.hasActiveStageInteraction = false;
        // Redirect clicks
        const mouseMoveDist = {x: Math.abs(mouseEvent.offsetX - this.stageClickStartX), y: Math.abs(mouseEvent.offsetY - this.stageClickStartY)};
        const shouldCompleteLasso = this.isLassoSelecting && this.lassoPoints.length >= 6;
        if (!shouldCompleteLasso && mouseMoveDist.x < DRAG_THRESHOLD && mouseMoveDist.y < DRAG_THRESHOLD) {
            this.onStageClick(ev);
        } else {
            this.completeDragInteraction();
        }
        this.endInteractions();
    };

    onStageWheel = ev => {
        if (this.props.data && this.props.shouldScrollZoom && this.props.graphZoomedXY && this.chartArea && this.props.xMin !== undefined && this.props.xMax !== undefined && this.props.yMin !== undefined && this.props.yMax !== undefined) {
            const wheelEvent: WheelEvent = ev.evt;
            const chartArea = this.chartArea;
            const lineHeight = 15;
            const zoomSpeed = 0.001;
            if (wheelEvent.offsetX > chartArea.right || wheelEvent.offsetX < chartArea.left || wheelEvent.offsetY > chartArea.bottom || wheelEvent.offsetY < chartArea.top) {
                return;
            }
            const delta = wheelEvent.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? wheelEvent.deltaY : wheelEvent.deltaY * lineHeight;
            const currentRangeX = this.props.xMax - this.props.xMin;
            const fractionX = (wheelEvent.offsetX - chartArea.left) / (chartArea.right - chartArea.left);
            const rangeChangeX = zoomSpeed * delta * currentRangeX;

            const currentRangeY = this.props.yMax - this.props.yMin;
            const fractionY = (wheelEvent.offsetY - chartArea.top) / (chartArea.bottom - chartArea.top);
            const rangeChangeY = zoomSpeed * delta * currentRangeY;

            const zoomMinX = this.props.xMin - rangeChangeX * fractionX;
            const zoomMaxX = this.props.xMax + rangeChangeX * (1 - fractionX);
            const zoomMinY = this.props.yMin - rangeChangeY * (1 - fractionY);
            const zoomMaxY = this.props.yMax + rangeChangeY * fractionY;
            if (zoomMinX < zoomMaxX && zoomMinY < zoomMaxY) {
                this.props.graphZoomedXY(zoomMinX, zoomMaxX, zoomMinY, zoomMaxY);
            }
        }
    };

    get zoomMode(): ZoomMode {
        const absDelta = {x: Math.abs(this.selectionBoxEnd.x - this.selectionBoxStart.x), y: Math.abs(this.selectionBoxEnd.y - this.selectionBoxStart.y)};
        if (absDelta.x > XY_ZOOM_THRESHOLD && absDelta.y > XY_ZOOM_THRESHOLD && this.props.graphZoomedXY) {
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

    private genSelectionRect = (): React.JSX.Element[] | null => {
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
            }
        }

        // Lasso polygon rendering
        if (this.isLassoSelecting && this.lassoPoints.length >= 4) {
            const lassoColor = this.props.isDarkMode ? Colors.LIGHT_GRAY4 : Colors.DARK_GRAY1;
            return [<Line key={"lasso"} points={this.lassoPoints} stroke={lassoColor} strokeWidth={2} closed={false} dash={[5, 5]} fill={lassoColor} fillEnabled={true} opacity={0.8} />];
        }

        // Box selection for dragAction === DragMode.Select
        if (this.isSelecting && this.props.dragAction === DragMode.Select && (absDelta.x > DRAG_THRESHOLD || absDelta.y > DRAG_THRESHOLD) && chartArea) {
            const selectionColor = this.props.isDarkMode ? Colors.GRAY3 : Colors.DARK_GRAY1;
            selectionRect = [<Rect fill={selectionColor} key={0} opacity={0.3} x={start.x} y={start.y} width={delta.x} height={delta.y} stroke={selectionColor} strokeWidth={1} />];
        }

        return selectionRect;
    };

    render() {
        return (
            <ResizeDetector onResize={this.resize} throttleTime={33} targetRef={this.containerRef}>
                <div
                    ref={this.containerRef}
                    className={"scatter-plot-component"}
                    data-panning={this.isPanning || undefined}
                    style={{cursor: this.isPanning ? "move" : "crosshair"}}
                    onKeyDown={this.onKeyDown}
                    onMouseEnter={this.onMouseEnter}
                    onMouseMove={this.onMouseMove}
                    onMouseLeave={this.onMouseLeave}
                    tabIndex={0}
                >
                    {this.width > 0 && this.height > 0 && (
                        <PlotContainerComponent {...this.props} numberFormat={getNumberFormat()} plotRefUpdated={this.onPlotRefUpdated} chartAreaUpdated={this.updateChart} width={this.width} height={this.height} />
                    )}
                    {this.width > 0 && this.height > 0 && this.props.renderOverlay && this.props.renderOverlay(this.width, this.height, this.chartArea)}
                    {this.width > 0 && this.height > 0 && (
                        <Stage className={"annotation-stage"} width={this.width} height={this.height} onMouseMove={this.onStageMouseMove} onMouseDown={this.onStageMouseDown} onMouseUp={this.onStageMouseUp} onWheel={this.onStageWheel}>
                            <Layer>
                                {this.genIndicator()}
                                {this.genBorderRect()}
                                {this.genSelectionRect()}
                            </Layer>
                        </Stage>
                    )}
                    {(this.props.data !== undefined || (this.props.multiPlotPropsMap?.size ?? 0) > 0) && (
                        <ToolbarComponent isDarkMode={this.props.isDarkMode ?? false} isVisible={this.isMouseEntered} exportImage={this.exportImage} exportData={this.exportData}>
                            {this.props.toolbarChildren}
                        </ToolbarComponent>
                    )}
                </div>
            </ResizeDetector>
        );
    }
}
