import * as React from "react";
import {Layer, Line, Rect, Stage} from "react-konva";
import {CARTA} from "carta-protobuf";
import classNames from "classnames";
import type Konva from "konva";
import * as _ from "lodash";
import {action, type IReactionDisposer, makeObservable, observable, reaction, runInAction} from "mobx";
import {observer} from "mobx-react";
import type {CursorInfo, FrameView, Point2D} from "models";

import {DialogId, ImageViewLayer, RegionMode} from "enums";
import {ZoomPoint} from "models/Zoom/ZoomPoint";
import {AppStore, PreferenceStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {add2D, average2D, getRectFromPoints, length2D, pointDistanceSquared, type Rect2D, subtract2D} from "utilities";
import {setupKonvaPopoutDragListeners} from "utilities/konva/popoutDrag";
import {isAnnulusRegionType} from "utilities/region/region";

import {getBeamPlotProps} from "../BeamProfileOverlay/BeamProfileOverlayComponent";
import {getCornerPlacement, isPointInBox, type ScreenBox} from "../overlayPlacement";
import {getScaleBarLayout} from "../ScaleBarOverlay/ScaleBarOverlayComponent";

import {CompassAnnotation, RulerAnnotation} from "./CompassAndRulerAnnotationComponent";
import {CursorRegionComponent} from "./CursorRegionComponent";
import {LineSegmentRegionComponent} from "./LineSegmentRegionComponent";
import {MeasuredAreaComponent} from "./MeasuredAreaComponent";
import {PointRegionComponent} from "./PointRegionComponent";
import {isRegionInSelectionRect} from "./regionSelectionCanvasGeometry";
import {adjustPosToMutatedStage, canvasToImagePos, canvasToRegionImagePos, canvasToTransformedImagePos, getEffectiveZoomLevel, getWheelDelta, getZoomAxisForWheel, imageToCanvasPos, regionImageToCanvasPos} from "./shared";
import {SimpleShapeRegionComponent} from "./SimpleShapeRegionComponent";

import "./RegionViewComponent.scss";

export interface RegionViewComponentProps {
    frame: FrameStore;
    dragPanningEnabled: boolean;
    docked: boolean;
    width: number;
    height: number;
    left: number;
    top: number;
    onClickToCenter: (cursorInfo: CursorInfo) => void;
    /** The beam and scale bar drawn in this panel, which can be dragged. Undefined if none can be dragged. */
    overlays?: DraggableOverlays;
}

export interface DraggableOverlays {
    /** The space between the overlays and the edges of the panel, in pixels. */
    padding: number;
    isBeamShown: boolean;
    isScaleBarShown: boolean;
    /** The height that the cursor information covers at the top of the panel. */
    coveredTop?: number;
    /** The channel of the beam in this panel. */
    channel?: number;
}

const LINE_HEIGHT = 15;
const DUPLICATE_POINT_THRESHOLD = 0.01;
const DOUBLE_CLICK_DISTANCE = 5;
const POINTER_DRAG_THRESHOLD = 4;
const REGION_SELECTION_BOX_FILL = "rgba(98, 171, 221, 0.36)";

interface RegionSelectionBox {
    start: Point2D;
    end: Point2D;
}

/** The distance from an overlay within which a press starts a drag, in screen pixels. */
const OVERLAY_HIT_MARGIN = 3;

type OverlayTarget = "beam" | "scaleBar";

interface OverlayDragState {
    target: OverlayTarget;
    /** The pointer position at the press, in client coordinates. */
    start: Point2D;
    startBox: ScreenBox;
    hasMoved: boolean;
}

interface MiddleClickPanState {
    dragNode: Konva.Node;
    start: Point2D;
    started: boolean;
}

type SuppressedClickButton = number | "all";

@observer
export class RegionViewComponent extends React.Component<RegionViewComponentProps> {
    @observable creatingRegion: RegionStore | null = null;
    @observable private overlayDrag: OverlayDragState | null = null;
    @observable private isPointerOverOverlay = false;
    @observable currentCursorPos: Point2D = {x: 0, y: 0};
    @observable private regionSelectionBox: RegionSelectionBox | null = null;
    @observable private frame: FrameStore;
    /**
     * The scale of the stage. A change draws the regions again, because the stage gets its scale only
     * after the first draw. Otherwise an annotation that the view opens with, such as a restored one,
     * keeps the wrong size until the zoom changes.
     */
    @observable private stageScale: Point2D = {x: 1, y: 1};

    private readonly disposers: IReactionDisposer[] = [];
    private stageRef;
    private stageResizeOffset: Point2D;
    private regionStartPoint: Point2D;
    private mousePreviousClick: Point2D = {x: -1000, y: -1000};
    private mouseClickDistance: number = 0;
    private isDragPanning: boolean;
    private initialPanPosition: Point2D;
    /** The image that a drag moves: the spatial reference of a matched image. */
    private movingFrame: FrameStore | null = null;
    private initialDragCenter: Point2D;
    private initialFrameView: FrameView;
    private initialPinchZoom: number;
    private initialPinchDistance: number;
    private suppressedClickButton: SuppressedClickButton | null = null;
    private shouldSuppressNextRegionClickSelection = false;
    private didRegionSelectionStartOnRegion = false;
    private regionSelectionDragNode: Konva.Node | null = null;
    private middleClickPan: MiddleClickPanState | null = null;
    private layerRef = React.createRef<any>();
    private popoutDragCleanup: (() => void) | null = null;

    constructor(props: any) {
        super(props);

        this.frame = props.frame;
        this.stageRef = React.createRef();
        this.stageResizeOffset = {x: 0, y: 0};

        makeObservable(this);

        // Sync stage when matched, tracking frame's spatialReference only.
        this.disposers.push(
            reaction(
                () => this.frame?.spatialReference,
                spatialReference => {
                    if (spatialReference) {
                        this.syncStage(spatialReference.centerMovement, spatialReference.effectiveZoomLevel);
                    }
                }
            )
        );

        this.disposers.push(
            reaction(
                () => {
                    const frame = this.frame;
                    if (frame) {
                        if (frame.spatialReference) {
                            // Update stage when spatial reference move/zoom(frame is sibling),
                            // tracking spatial reference's centerMovement/effectiveZoomLevel to move/zoom stage.
                            return {centerMovement: frame.spatialReference.centerMovement, zoom: frame.spatialReference.effectiveZoomLevel};
                        }
                        return {centerMovement: frame.centerMovement, zoom: frame.effectiveZoomLevel};
                    }
                    return undefined;
                },
                (reference, prevReference) => {
                    const frame = this.frame;
                    if (
                        reference &&
                        (reference.centerMovement.x !== prevReference?.centerMovement?.x ||
                            reference.centerMovement.y !== prevReference?.centerMovement?.y ||
                            reference.zoom.x !== prevReference?.zoom?.x ||
                            reference.zoom.y !== prevReference?.zoom?.y) &&
                        frame
                    ) {
                        this.syncStage(reference.centerMovement, reference.zoom);
                    }
                }
            )
        );
    }

    componentDidMount() {
        const frame = this.frame?.spatialReference ?? this.frame;
        if (frame) {
            this.syncStage(frame.centerMovement, frame.effectiveZoomLevel);
        }
        this.setupPopoutDragListeners();
    }

    componentWillUnmount() {
        this.movingFrame?.endMoving();
        this.movingFrame = null;
        this.removeOverlayDragListeners();
        this.restoreRegionSelectionDragNode();
        this.restoreMiddleClickPan();
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
        this.cleanupPopoutDragListeners();
    }

    @action componentDidUpdate(prevProps) {
        // Update observable frame when props change
        if (prevProps.frame !== this.props.frame) {
            this.frame = this.props.frame;
        }

        // Regions have already rendered at the new size using the previous stage transform.
        // Cancel the change in syncStage's origin in stage coordinates so they do not move twice.
        if (prevProps.width !== this.props.width || prevProps.height !== this.props.height) {
            const stage = this.stageRef.current;
            if (stage && this.frame.isStretchedToView) {
                const reference = this.frame.spatialReference ?? this.frame;
                this.syncStage(reference.centerMovement, reference.effectiveZoomLevel, stage.getPosition());
                return;
            }

            if (stage) {
                const offset = {x: (this.props.width - prevProps.width) / 2, y: (this.props.height - prevProps.height) / 2};
                const zoom = {x: stage.scaleX(), y: stage.scaleY()};
                const mutatedOffset = {x: (offset.x * (1 - zoom.x * this.frame.aspectRatio)) / zoom.x, y: (offset.y * (1 - zoom.y)) / zoom.y};
                this.stageResizeOffset = add2D(this.stageResizeOffset, mutatedOffset);

                const frame = this.frame?.spatialReference ?? this.frame;
                if (frame) {
                    this.syncStage(frame.centerMovement, frame.effectiveZoomLevel);
                }
            }
        }
    }

    updateCursorPos = _.throttle((x: number, y: number) => {
        const frame = this.frame;
        if (frame.wcsInfo) {
            const imagePos = canvasToTransformedImagePos(x, y, frame, this.props.width, this.props.height);
            this.frame.setCursorPosition(imagePos);
        }
    }, 100);

    /**
     * Popping out the image viewer moves this component to the popout window without mounting it again.
     * So this also runs when the pointer enters, before a drag can start.
     */
    private setupPopoutDragListeners = () => {
        this.cleanupPopoutDragListeners();
        this.popoutDragCleanup = setupKonvaPopoutDragListeners(this.stageRef.current);
    };

    private cleanupPopoutDragListeners() {
        if (this.popoutDragCleanup) {
            this.popoutDragCleanup();
            this.popoutDragCleanup = null;
        }
    }

    private getCursorPosImageSpace = (offsetX: number, offsetY: number): Point2D | null => {
        return canvasToRegionImagePos(offsetX, offsetY, this.frame, this.props.width, this.props.height);
    };

    @action private regionCreationStart = (mouseEvent: MouseEvent) => {
        if (this.creatingRegion) {
            return;
        }
        const frame = this.frame;
        if (frame.isPreview) {
            return;
        }
        const regionType = frame.regionSet.newRegionType;
        const cursorPosImageSpace = this.getCursorPosImageSpace(mouseEvent.offsetX, mouseEvent.offsetY);
        if (!cursorPosImageSpace) {
            return;
        }
        switch (regionType) {
            case CARTA.RegionType.POINT:
                this.creatingRegion = frame.regionSet.addPointRegion(cursorPosImageSpace, false);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.RECTANGLE:
                this.creatingRegion = frame.regionSet.addRectangularRegion(cursorPosImageSpace, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ELLIPSE:
                this.creatingRegion = frame.regionSet.addEllipticalRegion(cursorPosImageSpace, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNULUS:
                this.creatingRegion = frame.regionSet.addAnnulusRegion(cursorPosImageSpace, 0, 0, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNANNULUS:
                this.creatingRegion = frame.regionSet.addAnnAnnulusRegion(cursorPosImageSpace, 0, 0, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.POLYGON:
                this.creatingRegion = frame.regionSet.addPolygonalRegion([cursorPosImageSpace], true);
                this.polygonRegionCreating(mouseEvent);
                break;
            case CARTA.RegionType.LINE:
                this.creatingRegion = frame.regionSet.addLineRegion([cursorPosImageSpace, cursorPosImageSpace], true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.POLYLINE:
                this.creatingRegion = frame.regionSet.addPolylineRegion([cursorPosImageSpace], true);
                this.polygonRegionCreating(mouseEvent);
                break;
            case CARTA.RegionType.ANNPOINT:
                this.creatingRegion = frame.regionSet.addAnnPointRegion(cursorPosImageSpace, frame.pointShapeCache, false);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNRECTANGLE:
                this.creatingRegion = frame.regionSet.addAnnRectangularRegion(cursorPosImageSpace, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNELLIPSE:
                this.creatingRegion = frame.regionSet.addAnnEllipticalRegion(cursorPosImageSpace, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNPOLYGON:
                this.creatingRegion = frame.regionSet.addAnnPolygonalRegion([cursorPosImageSpace], true);
                this.polygonRegionCreating(mouseEvent);
                break;
            case CARTA.RegionType.ANNLINE:
                this.creatingRegion = frame.regionSet.addAnnLineRegion([cursorPosImageSpace, cursorPosImageSpace], true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNPOLYLINE:
                this.creatingRegion = frame.regionSet.addAnnPolylineRegion([cursorPosImageSpace], true);
                this.polygonRegionCreating(mouseEvent);
                break;
            case CARTA.RegionType.ANNVECTOR:
                this.creatingRegion = frame.regionSet.addAnnVectorRegion([cursorPosImageSpace, cursorPosImageSpace], true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNTEXT:
                this.creatingRegion = frame.regionSet.addAnnTextRegion(cursorPosImageSpace, 0, 0, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNCOMPASS:
                this.creatingRegion = frame.regionSet.addAnnCompassRegion(cursorPosImageSpace, 100, true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            case CARTA.RegionType.ANNRULER:
                this.creatingRegion = frame.regionSet.addAnnRulerRegion([cursorPosImageSpace, cursorPosImageSpace], true);
                this.regionStartPoint = cursorPosImageSpace;
                break;
            default:
                return;
        }
        this.creatingRegion.beginCreating();
    };

    @action private regionCreationEnd = (mouseEvent?: MouseEvent) => {
        let frame = this.frame;
        if (!this.creatingRegion || frame.regionSet.mode !== RegionMode.CREATING) {
            return;
        }
        const regionType = this.frame.regionSet.newRegionType;
        switch (regionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNANNULUS:
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.ANNVECTOR:
            case CARTA.RegionType.ANNTEXT:
                frame = this.frame.spatialReference || this.frame;
                if (this.creatingRegion.controlPoints.length > 1 && length2D(this.creatingRegion.size) === 0) {
                    const sizeFactor = PreferenceStore.Instance.regionSize * (this.creatingRegion.regionType === CARTA.RegionType.RECTANGLE || this.creatingRegion.regionType === CARTA.RegionType.ANNRECTANGLE ? 1.0 : 0.5);
                    const zoom = frame.effectiveZoomLevel;
                    const size = this.creatingRegion.regionType === CARTA.RegionType.LINE ? {x: 2, y: 0} : {x: 1, y: 1};
                    const zoomX = isAnnulusRegionType(this.creatingRegion.regionType) ? zoom.y : zoom.x;
                    const zoomY = isAnnulusRegionType(this.creatingRegion.regionType) ? zoom.x : zoom.y;
                    this.creatingRegion.setSize({x: (size.x * sizeFactor) / zoomX, y: (size.y * sizeFactor) / zoomY});
                }
                break;
            case CARTA.RegionType.ANNCOMPASS:
            case CARTA.RegionType.ANNRULER:
            case CARTA.RegionType.POINT:
            case CARTA.RegionType.ANNPOINT:
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
                break;
            default:
                return;
        }

        const isCreatingPolygonalRegion = this.creatingRegion.isPolygonalRegion;

        // Handle region completion
        if (
            this.creatingRegion.isValid &&
            (!isCreatingPolygonalRegion || this.creatingRegion.controlPoints.length > 2) &&
            ((regionType !== CARTA.RegionType.LINE && regionType !== CARTA.RegionType.ANNLINE && regionType !== CARTA.RegionType.ANNVECTOR) || this.creatingRegion.controlPoints.length === 2)
        ) {
            this.creatingRegion.endCreating();
            frame.regionSet.selectSingleRegion(this.creatingRegion);
        } else {
            frame.regionSet.deleteRegion(this.creatingRegion);
        }

        if (isCreatingPolygonalRegion) {
            // avoid mouse up event triggering region creation start
            setTimeout(() => {
                runInAction(() => {
                    this.creatingRegion = null;
                });
            }, 1);
        } else {
            this.creatingRegion = null;
        }

        // Switch to moving mode after region creation. Use a timeout to allow the handleClick function to execute first
        setTimeout(() => {
            this.frame.regionSet.setMode(RegionMode.MOVING);
            AppStore.Instance.updateActiveLayer(ImageViewLayer.RegionMoving);
        }, 1);
    };

    @action private polygonRegionAddPoint = (mouseEvent: MouseEvent) => {
        if (!this.creatingRegion) {
            return;
        }
        const cursorPosImageSpace = this.getCursorPosImageSpace(mouseEvent.offsetX, mouseEvent.offsetY);
        if (!cursorPosImageSpace) {
            return;
        }

        if (this.creatingRegion.controlPoints.length) {
            const previousPoint = this.creatingRegion.controlPoints[this.creatingRegion.controlPoints.length - 1];
            // prevent duplicate points
            if (Math.abs(previousPoint.x - cursorPosImageSpace.x) > DUPLICATE_POINT_THRESHOLD || Math.abs(previousPoint.y - cursorPosImageSpace.y) > DUPLICATE_POINT_THRESHOLD) {
                this.creatingRegion.setControlPoints([...this.creatingRegion.controlPoints, cursorPosImageSpace]);
            }
        }

        this.polygonRegionCreating(mouseEvent);
    };

    private regionCreating(mouseEvent: MouseEvent) {
        if (!this.creatingRegion) {
            return;
        }
        const cursorPosImageSpace = this.getCursorPosImageSpace(mouseEvent.offsetX, mouseEvent.offsetY);
        if (!cursorPosImageSpace) {
            return;
        }
        const frame = this.frame;
        const zoom = getEffectiveZoomLevel(frame);

        let dx = cursorPosImageSpace.x - this.regionStartPoint.x;
        let dy = cursorPosImageSpace.y - this.regionStartPoint.y;
        if (mouseEvent.shiftKey && this.creatingRegion.regionType !== CARTA.RegionType.LINE) {
            const maxDiff = Math.max(Math.abs(dx), Math.abs(dy));
            dx = Math.sign(dx) * maxDiff;
            dy = Math.sign(dy) * maxDiff;
        }
        const isCtrlPressed = mouseEvent.ctrlKey || mouseEvent.metaKey;
        const isRegionCornerMode = AppStore.Instance.preferenceStore.isRegionCornerMode;
        if ((isRegionCornerMode && !isCtrlPressed) || (!isRegionCornerMode && isCtrlPressed)) {
            // corner-to-corner region creation
            const endPoint = {x: this.regionStartPoint.x + dx, y: this.regionStartPoint.y + dy};
            const center = {x: (this.regionStartPoint.x + endPoint.x) / 2.0, y: (this.regionStartPoint.y + endPoint.y) / 2.0};
            switch (this.creatingRegion.regionType) {
                case CARTA.RegionType.RECTANGLE:
                case CARTA.RegionType.ANNRECTANGLE:
                    this.creatingRegion.setControlPoints([center, {x: Math.abs(dx), y: Math.abs(dy)}]);
                    break;
                case CARTA.RegionType.ANNTEXT:
                    this.creatingRegion.setControlPoints([center, {x: Math.abs((dx * zoom.x) / AppStore.Instance.imageRatio), y: Math.abs((dy * zoom.y) / AppStore.Instance.imageRatio)}]);
                    break;
                case CARTA.RegionType.ELLIPSE:
                case CARTA.RegionType.ANNELLIPSE:
                case CARTA.RegionType.ANNULUS:
                case CARTA.RegionType.ANNANNULUS: {
                    const outerSize = {y: Math.abs(dx) / 2.0, x: Math.abs(dy) / 2.0};
                    if (isAnnulusRegionType(this.creatingRegion.regionType)) {
                        this.creatingRegion.setControlPoints([center, outerSize, {x: outerSize.x * 0.5, y: outerSize.y * 0.5}]);
                    } else {
                        this.creatingRegion.setControlPoints([center, outerSize]);
                    }
                    break;
                }
                case CARTA.RegionType.LINE:
                case CARTA.RegionType.ANNLINE:
                case CARTA.RegionType.ANNVECTOR:
                case CARTA.RegionType.ANNRULER:
                    this.creatingRegion.setControlPoints([this.regionStartPoint, cursorPosImageSpace]);
                    break;
                default:
                    break;
            }
        } else {
            // center-to-corner region creation
            switch (this.creatingRegion.regionType) {
                case CARTA.RegionType.RECTANGLE:
                case CARTA.RegionType.ANNRECTANGLE:
                    this.creatingRegion.setControlPoints([this.regionStartPoint, {x: 2 * Math.abs(dx), y: 2 * Math.abs(dy)}]);
                    break;
                case CARTA.RegionType.ANNTEXT:
                    this.creatingRegion.setControlPoints([this.regionStartPoint, {x: 2 * Math.abs((dx * zoom.x) / AppStore.Instance.imageRatio), y: 2 * Math.abs((dy * zoom.y) / AppStore.Instance.imageRatio)}]);
                    break;
                case CARTA.RegionType.ELLIPSE:
                case CARTA.RegionType.ANNELLIPSE:
                case CARTA.RegionType.ANNULUS:
                case CARTA.RegionType.ANNANNULUS: {
                    const outerSizeCC = {y: Math.abs(dx), x: Math.abs(dy)};
                    if (isAnnulusRegionType(this.creatingRegion.regionType)) {
                        this.creatingRegion.setControlPoints([this.regionStartPoint, outerSizeCC, {x: outerSizeCC.x * 0.5, y: outerSizeCC.y * 0.5}]);
                    } else {
                        this.creatingRegion.setControlPoints([this.regionStartPoint, outerSizeCC]);
                    }
                    break;
                }
                case CARTA.RegionType.LINE:
                case CARTA.RegionType.ANNLINE:
                case CARTA.RegionType.ANNVECTOR:
                    this.creatingRegion.setControlPoints([{x: cursorPosImageSpace.x - 2 * dx, y: cursorPosImageSpace.y - 2 * dy}, cursorPosImageSpace]);
                    break;
                case CARTA.RegionType.ANNRULER:
                    this.creatingRegion.setControlPoints([this.regionStartPoint, cursorPosImageSpace]);
                    break;
                default:
                    break;
            }
        }
    }

    @action private polygonRegionCreating = (mouseEvent: MouseEvent) => {
        this.currentCursorPos = {x: mouseEvent.offsetX, y: mouseEvent.offsetY};
    };

    handleDragStart = (konvaEvent: Konva.KonvaEventObject<DragEvent>) => {
        if (this.overlayDrag) {
            konvaEvent.target.stopDrag();
            return;
        }
        if (this.regionSelectionBox) {
            return;
        }

        // Only handle stage drag events
        if (konvaEvent.target === konvaEvent.currentTarget) {
            if (this.props.dragPanningEnabled) {
                this.isDragPanning = true;
                if (this.frame) {
                    const frame = this.frame.spatialReference || this.frame;
                    const stage = konvaEvent.target.getStage();
                    if (stage) {
                        this.initialPanPosition = stage.getPointerPosition() ?? stage.getPosition();
                        this.initialDragCenter = frame.center;
                        this.initialFrameView = frame.requiredFrameView;
                        frame.startMoving();
                        this.movingFrame = frame;
                    }
                }
            }
        }
    };

    handleDragMove = (konvaEvent: Konva.KonvaEventObject<DragEvent>) => {
        if (this.regionSelectionBox || this.overlayDrag) {
            return;
        }

        // Only handle stage drag events
        if (konvaEvent.target === konvaEvent.currentTarget) {
            let isPanDrag = true;
            if (konvaEvent.evt.type === "touchmove") {
                const touchEvent = konvaEvent.evt as unknown as TouchEvent;

                if (touchEvent.touches.length > 1 && touchEvent.target) {
                    isPanDrag = false;
                    const rect = (touchEvent.target as any).getBoundingClientRect();
                    const touch0 = {x: touchEvent.touches[0].pageX - rect.left, y: touchEvent.touches[0].pageY - rect.top};
                    const touch1 = {x: touchEvent.touches[1].pageX - rect.left, y: touchEvent.touches[1].pageY - rect.top};
                    this.handlePinch(touch0, touch1);
                } else {
                    this.initialPinchDistance = -1;
                    this.initialPinchZoom = -1;
                }
            }

            if (isPanDrag) {
                const stage = konvaEvent.target.getStage();
                if (stage) {
                    this.handlePan(stage.getPointerPosition() ?? stage.getPosition());
                }
            }
        }
    };

    handleDragEnd = (konvaEvent: Konva.KonvaEventObject<DragEvent>) => {
        if (this.regionSelectionBox) {
            return;
        }

        this.finishMiddleClickPan();

        // Only handle stage drag events
        if (konvaEvent.target === konvaEvent.currentTarget) {
            this.isDragPanning = false;
            this.movingFrame?.endMoving();
            this.movingFrame = null;
        }
        this.initialPinchDistance = -1;
        this.initialPinchZoom = -1;
    };

    handlePinch = (touch0: Point2D, touch1: Point2D) => {
        const frame = this.frame;

        if (!frame || !touch0 || !touch1) {
            return;
        }

        const deltaTouch = subtract2D(touch1, touch0);
        const distance = length2D(deltaTouch);
        const centerCanvasSpace = average2D([touch0, touch1]);
        // ignore invalid
        if (!isFinite(distance) || distance <= 0) {
            return;
        }

        if (this.initialPinchDistance > 0) {
            const zoomFactor = distance / this.initialPinchDistance;
            const centerImageSpace = canvasToTransformedImagePos(centerCanvasSpace.x, centerCanvasSpace.y, frame, this.props.width, this.props.height);
            // The initial zoom is the zoom of the spatial reference, so it needs no scaling to it.
            frame.zoomToPoint(centerImageSpace.x, centerImageSpace.y, this.initialPinchZoom * zoomFactor, true);
        } else {
            this.initialPinchDistance = distance;
            const zoom = getEffectiveZoomLevel(frame);
            this.initialPinchZoom = Math.max(zoom.x, zoom.y);
        }
    };

    handlePan = (currentPanPosition: Point2D) => {
        // ignore invalid offsets
        if (!currentPanPosition || !isFinite(currentPanPosition.x) || !isFinite(currentPanPosition.y)) {
            return;
        }
        const frame = this.movingFrame ?? (this.frame ? this.frame.spatialReference || this.frame : null);
        if (frame) {
            const dragOffset = subtract2D(currentPanPosition, this.initialPanPosition);
            const frameView = this.initialFrameView ?? frame.requiredFrameView;
            const initialCenterCanvasSpace = imageToCanvasPos(this.initialDragCenter.x, this.initialDragCenter.y, frameView, this.props.width, this.props.height);
            const newCenterCanvasSpace = subtract2D(initialCenterCanvasSpace, dragOffset);
            const newCenterImageSpace = canvasToImagePos(newCenterCanvasSpace.x, newCenterCanvasSpace.y, frameView, this.props.width, this.props.height);
            frame.setCenter(newCenterImageSpace.x, newCenterImageSpace.y);
        }
    };

    handleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const mouseEvent = konvaEvent.evt;
        const frame = this.frame;

        if (this.shouldSuppressClick(mouseEvent)) {
            return;
        }

        const isSecondaryClick = mouseEvent.button !== 0 || mouseEvent.ctrlKey || mouseEvent.metaKey;

        // Record click position and distance
        this.mouseClickDistance = pointDistanceSquared(mouseEvent, this.mousePreviousClick);
        this.mousePreviousClick = {x: mouseEvent.x, y: mouseEvent.y};

        // Ignore clicks that aren't on the stage. Allow middle-click to pass through for panning,
        // but block modifier-clicks on regions so they don't pan/center when clicking a region.
        const isMiddleClick = mouseEvent.button === 1;
        if (konvaEvent.target !== konvaEvent.currentTarget && !isMiddleClick) {
            return;
        }

        // Ignore region creation mode clicks
        if (frame.regionSet.mode === RegionMode.CREATING && mouseEvent.button === 0) {
            return;
        }

        // Clicking on empty stage in drag-to-pan mode should clear selection and highlight cursor region.
        if (this.props.dragPanningEnabled && !isSecondaryClick && mouseEvent.button === 0) {
            frame.regionSet.clearSelection();
        }

        if (frame.wcsInfo && this.props.onClickToCenter && (!this.props.dragPanningEnabled || isSecondaryClick)) {
            const cursorPosImageSpace = canvasToTransformedImagePos(mouseEvent.offsetX, mouseEvent.offsetY, frame, this.props.width, this.props.height);
            this.props.onClickToCenter(frame.getCursorInfo(cursorPosImageSpace));
        }
    };

    @action private setStageScale = (scale: Point2D) => {
        if (scale.x !== this.stageScale.x || scale.y !== this.stageScale.y) {
            this.stageScale = scale;
        }
    };

    private syncStage = (refCenterMovement: Point2D, refFrameZoom: Point2D, resizeOrigin?: Point2D) => {
        const stage = this.stageRef.current;
        if (stage && refCenterMovement && isFinite(refCenterMovement.x) && isFinite(refCenterMovement.y) && isFinite(refFrameZoom.x) && isFinite(refFrameZoom.y)) {
            const scale = {x: refFrameZoom.x / AppStore.Instance.imageRatio, y: refFrameZoom.y / AppStore.Instance.imageRatio};
            stage.scale(scale);
            this.setStageScale(scale);
            const origin = {x: (this.props.width * (1 - refFrameZoom.x * this.frame.aspectRatio)) / 2, y: (this.props.height * (1 - refFrameZoom.y)) / 2};
            const centerMovementCanvas = {x: refCenterMovement.x * ((refFrameZoom.x * this.frame.aspectRatio) / devicePixelRatio), y: -refCenterMovement.y * (refFrameZoom.y / devicePixelRatio)};
            const newOrigin = add2D(origin, centerMovementCanvas);
            if (resizeOrigin && refFrameZoom.x > 0 && refFrameZoom.y > 0) {
                // Stretched images change pixel aspect ratio on resize. Regions already rendered
                // against the previous stage position, so preserve it and use the new scale for subsequent pans.
                const delta = subtract2D(newOrigin, resizeOrigin);
                this.stageResizeOffset = {x: delta.x / refFrameZoom.x, y: delta.y / refFrameZoom.y};
                return;
            }
            // Correct the origin if region view is ever resized
            const correctedOrigin = subtract2D(newOrigin, {x: this.stageResizeOffset.x * refFrameZoom.x, y: this.stageResizeOffset.y * refFrameZoom.y});
            stage.position(correctedOrigin);
        }
    };

    public stageZoomToPoint = (x: number, y: number, zoom: number | Point2D) => {
        const stage = this.stageRef.current;
        if (stage) {
            const newZoom = typeof zoom === "number" ? {x: zoom, y: zoom} : zoom;
            const imageRatio = AppStore.Instance.imageRatio;
            const newStageZoom = {x: newZoom.x / imageRatio, y: newZoom.y / imageRatio};
            const oldScale = {x: stage.scaleX(), y: stage.scaleY()};
            const origin = stage.getPosition();
            const cursorPointTo = {
                x: (x - origin.x) / oldScale.x,
                y: (y - origin.y) / oldScale.y
            };
            const newOrigin = {
                x: x - cursorPointTo.x * newStageZoom.x,
                y: y - cursorPointTo.y * newStageZoom.y
            };
            stage.scale(newStageZoom);
            this.setStageScale(newStageZoom);
            stage.position(newOrigin);
        }
    };

    handleWheel = (konvaEvent: Konva.KonvaEventObject<WheelEvent>) => {
        const mouseEvent = konvaEvent.evt;
        const frame = this.frame;
        if (frame) {
            const cursorPosImageSpace = canvasToTransformedImagePos(mouseEvent.offsetX, mouseEvent.offsetY, frame, this.props.width, this.props.height);
            const delta = -getWheelDelta(mouseEvent) * (mouseEvent.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : LINE_HEIGHT);
            const zoomSpeed = 1 + Math.abs(delta / 750.0);

            const scale = delta > 0 ? zoomSpeed : 1.0 / zoomSpeed;
            const zoomAxis = getZoomAxisForWheel(frame, mouseEvent.shiftKey);
            if (zoomAxis) {
                const zoomFrame = frame.spatialReference ?? frame;
                frame.zoomToPointAxis(zoomAxis, cursorPosImageSpace, zoomFrame.effectiveZoomLevel[zoomAxis] * scale);
                return;
            }

            // If frame is spatially matched, apply zoom to the reference frame, rather than the active frame
            const zoomFrame = frame.spatialReference ?? frame;
            const zoom = zoomFrame.effectiveZoomLevel;
            const newZoom = Math.max(zoom.x, zoom.y) * scale;
            frame.zoomToPoint(cursorPosImageSpace.x, cursorPosImageSpace.y, newZoom, true);

            // Zoom stage
            const canZoomAtCursor = !frame.spatialReference || !frame.spatialTransformAST || !!canvasToRegionImagePos(mouseEvent.offsetX, mouseEvent.offsetY, frame, this.props.width, this.props.height);
            const zoomCenter = PreferenceStore.Instance.zoomPoint === ZoomPoint.CURSOR && canZoomAtCursor ? {x: mouseEvent.offsetX, y: mouseEvent.offsetY} : {x: this.props.width / 2, y: this.props.height / 2};
            this.stageZoomToPoint(zoomCenter.x, zoomCenter.y, {x: zoom.x * scale, y: zoom.y * scale});
        }
    };

    private shouldStartRegionSelection = (konvaEvent: Konva.KonvaEventObject<MouseEvent>): boolean => {
        const mouseEvent = konvaEvent.evt;
        const targetId = konvaEvent.target?.id?.();
        return mouseEvent.button === 0 && mouseEvent.shiftKey && !targetId && !this.frame.regionSet.isLocked;
    };

    private getRegionSelectionCanvasPoint = (mouseEvent: MouseEvent): Point2D => {
        return adjustPosToMutatedStage({x: mouseEvent.offsetX, y: mouseEvent.offsetY}, this.stageRef.current);
    };

    private disableDraggableNode = (node: Konva.Node): Konva.Node => {
        node.draggable(false);
        return node;
    };

    private restoreDraggableNode = (node: Konva.Node | null): void => {
        if (node) {
            node.draggable(true);
        }
    };

    private restoreRegionSelectionDragNode = (): void => {
        this.restoreDraggableNode(this.regionSelectionDragNode);
        this.regionSelectionDragNode = null;
    };

    private restoreMiddleClickPan = (): void => {
        if (this.middleClickPan) {
            this.restoreDraggableNode(this.middleClickPan.dragNode);
        }
        this.middleClickPan = null;
    };

    private suppressNextClick = (button: SuppressedClickButton = "all"): void => {
        this.suppressedClickButton = button;
    };

    private clearSuppressedClick = (button?: number): void => {
        if (this.suppressedClickButton !== null && (button === undefined || this.suppressedClickButton === "all" || this.suppressedClickButton === button)) {
            this.suppressedClickButton = null;
        }
    };

    private shouldSuppressClick = (mouseEvent: MouseEvent): boolean => {
        if (this.suppressedClickButton === null) {
            return false;
        }

        if (this.suppressedClickButton === "all" || this.suppressedClickButton === mouseEvent.button) {
            this.suppressedClickButton = null;
            return true;
        }

        return false;
    };

    private finishMiddleClickPan = (): void => {
        const shouldSuppressClick = this.middleClickPan?.started;
        this.restoreMiddleClickPan();
        if (shouldSuppressClick) {
            this.suppressNextClick(1);
        }
    };

    private getRegionSelectionDragNode = (konvaEvent: Konva.KonvaEventObject<MouseEvent>): Konva.Node | null => {
        let node: Konva.Node | null = konvaEvent.target;
        while (node && node !== konvaEvent.currentTarget) {
            if (node.draggable()) {
                return node;
            }
            node = node.getParent();
        }
        return null;
    };

    private shouldSuppressRegionSelection = (evt?: MouseEvent): boolean => {
        if (evt?.button === 0 && this.shouldSuppressNextRegionClickSelection) {
            this.shouldSuppressNextRegionClickSelection = false;
            return true;
        }
        return false;
    };

    /** Returns whether the pointer is on a region or an annotation, which have ids. */
    private isOnRegion = (konvaEvent: Konva.KonvaEventObject<MouseEvent>): boolean => {
        return !!konvaEvent.target?.id?.();
    };

    /** Returns the beam or scale bar at a point of the canvas, with its box. The scale bar is on top. */
    private getOverlayAt = (point: Point2D): {target: OverlayTarget; box: ScreenBox} | undefined => {
        const overlays = this.props.overlays;
        if (!overlays || !this.frame) {
            return undefined;
        }
        if (overlays.isScaleBarShown) {
            const box = getScaleBarLayout(this.frame, overlays.padding, overlays.coveredTop)?.box;
            if (box && isPointInBox(point, box, OVERLAY_HIT_MARGIN)) {
                return {target: "scaleBar", box};
            }
        }
        if (overlays.isBeamShown) {
            const box = getBeamPlotProps(this.frame, overlays.padding, overlays.channel, undefined, overlays.coveredTop)?.box;
            if (box && isPointInBox(point, box, OVERLAY_HIT_MARGIN)) {
                return {target: "beam", box};
            }
        }
        return undefined;
    };

    /** Starts to drag the beam or the scale bar if a left press without Shift is on one of them. */
    @action private startOverlayDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>): boolean => {
        const mouseEvent = konvaEvent.evt;
        if (mouseEvent.button !== 0 || mouseEvent.shiftKey || this.isOnRegion(konvaEvent)) {
            return false;
        }
        // The overlays are fixed on the screen, so use the position on the canvas, not on the moved stage
        const overlay = this.getOverlayAt({x: mouseEvent.offsetX, y: mouseEvent.offsetY});
        if (!overlay) {
            return false;
        }
        this.overlayDrag = {target: overlay.target, start: {x: mouseEvent.clientX, y: mouseEvent.clientY}, startBox: overlay.box, hasMoved: false};
        // Listen on the window, so that the drag ends when the button is released outside the panel
        window.addEventListener("mousemove", this.handleOverlayDragMove);
        window.addEventListener("mouseup", this.handleOverlayDragEnd);
        return true;
    };

    @action private handleOverlayDragMove = (mouseEvent: MouseEvent) => {
        const drag = this.overlayDrag;
        const overlays = this.props.overlays;
        if (!drag || !overlays || !this.frame) {
            return;
        }
        const shift = {x: mouseEvent.clientX - drag.start.x, y: mouseEvent.clientY - drag.start.y};
        if (!drag.hasMoved && shift.x * shift.x + shift.y * shift.y < POINTER_DRAG_THRESHOLD * POINTER_DRAG_THRESHOLD) {
            return;
        }
        drag.hasMoved = true;
        const box = {...drag.startBox, left: drag.startBox.left + shift.x, top: drag.startBox.top + shift.y};
        const panel = {width: this.frame.renderWidth, height: this.frame.renderHeight};
        // The beam pads its corner by the padding times the device pixel ratio
        const padding = drag.target === "beam" ? overlays.padding * devicePixelRatio : overlays.padding;
        const placement = getCornerPlacement(box, panel, padding, overlays.coveredTop);
        const settings = drag.target === "beam" ? this.frame.overlayBeamSettings : this.frame.overlayScaleBarSettings;
        settings.setCorner(placement.corner);
        settings.setShiftX(placement.shiftX);
        settings.setShiftY(placement.shiftY);
    };

    @action private handleOverlayDragEnd = (mouseEvent: MouseEvent) => {
        this.removeOverlayDragListeners();
        // The button can be released away from the last move
        this.handleOverlayDragMove(mouseEvent);
        // A drag that ends on the stage is followed by a click, which should not center the image or select a region
        const container = this.stageRef.current?.container();
        if (this.overlayDrag?.hasMoved && container?.contains(mouseEvent.target as Node)) {
            this.suppressNextClick(0);
        }
        this.overlayDrag = null;
    };

    private removeOverlayDragListeners = () => {
        window.removeEventListener("mousemove", this.handleOverlayDragMove);
        window.removeEventListener("mouseup", this.handleOverlayDragEnd);
    };

    @action private handleStageMouseDown = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        // The suppression flag is only valid for the click that immediately follows a box selection, so a new gesture always invalidates it.
        this.shouldSuppressNextRegionClickSelection = false;

        if (this.frame.regionSet.mode === RegionMode.CREATING) {
            this.handleMouseDown(konvaEvent);
            return;
        }

        const mouseEvent = konvaEvent.evt;
        if (mouseEvent.button === 1) {
            this.clearSuppressedClick(1);
        }
        if (this.props.dragPanningEnabled && mouseEvent.button === 1 && konvaEvent.target !== konvaEvent.currentTarget) {
            const dragNode = this.getRegionSelectionDragNode(konvaEvent);
            if (dragNode) {
                this.middleClickPan = {
                    dragNode: this.disableDraggableNode(dragNode),
                    start: {x: mouseEvent.x, y: mouseEvent.y},
                    started: false
                };
            }
            return;
        }

        if (this.startOverlayDrag(konvaEvent)) {
            return;
        }

        if (this.shouldStartRegionSelection(konvaEvent)) {
            const start = this.getRegionSelectionCanvasPoint(mouseEvent);
            this.regionSelectionBox = {start, end: start};
            this.didRegionSelectionStartOnRegion = konvaEvent.target !== konvaEvent.currentTarget;
            const dragNode = this.didRegionSelectionStartOnRegion ? this.getRegionSelectionDragNode(konvaEvent) : null;
            if (dragNode) {
                this.regionSelectionDragNode = this.disableDraggableNode(dragNode);
            }
            this.suppressNextClick();
        }
    };

    private handleMouseDown = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        switch (this.frame.regionSet.newRegionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNANNULUS:
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.ANNVECTOR:
            case CARTA.RegionType.ANNTEXT:
            case CARTA.RegionType.ANNRULER:
                this.regionCreationStart(konvaEvent.evt);
                break;
            case CARTA.RegionType.POINT:
            case CARTA.RegionType.ANNPOINT:
            case CARTA.RegionType.ANNCOMPASS:
                this.regionCreationStart(konvaEvent.evt);
                this.regionCreationEnd();
                break;
            default:
                break;
        }
    };

    @action private handleStageMouseUp = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        this.finishMiddleClickPan();

        if (this.regionSelectionBox) {
            this.finishRegionSelection();
            return;
        }

        if (this.frame.regionSet.mode === RegionMode.CREATING) {
            this.handleMouseUp(konvaEvent);
        }
    };

    private handleMouseUp = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        this.isDragPanning = false;
        switch (this.frame.regionSet.newRegionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNANNULUS:
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.ANNVECTOR:
            case CARTA.RegionType.ANNTEXT:
            case CARTA.RegionType.ANNRULER:
                this.regionCreationEnd();
                break;
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
                if (!this.creatingRegion) {
                    this.regionCreationStart(konvaEvent.evt);
                } else {
                    this.polygonRegionAddPoint(konvaEvent.evt);
                }
                break;
            default:
                break;
        }
    };

    @action handleMove = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const mouseEvent = konvaEvent.evt;
        if (this.regionSelectionBox) {
            this.regionSelectionBox.end = this.getRegionSelectionCanvasPoint(mouseEvent);
            return;
        }

        if (this.middleClickPan && !this.middleClickPan.started) {
            if (mouseEvent.buttons & 4) {
                const dragDistance = pointDistanceSquared(mouseEvent, this.middleClickPan.start);
                if (dragDistance < POINTER_DRAG_THRESHOLD * POINTER_DRAG_THRESHOLD) {
                    return;
                }
                this.middleClickPan.started = true;
                this.stageRef.current?.startDrag();
            } else {
                this.restoreMiddleClickPan();
            }
            return;
        }

        if (this.props.dragPanningEnabled && this.isDragPanning) {
            return;
        }

        const frame = this.frame;
        if (frame.regionSet.mode === RegionMode.CREATING && this.creatingRegion) {
            switch (this.creatingRegion.regionType) {
                case CARTA.RegionType.RECTANGLE:
                case CARTA.RegionType.ANNRECTANGLE:
                case CARTA.RegionType.ELLIPSE:
                case CARTA.RegionType.ANNELLIPSE:
                case CARTA.RegionType.ANNULUS:
                case CARTA.RegionType.ANNANNULUS:
                case CARTA.RegionType.LINE:
                case CARTA.RegionType.ANNLINE:
                case CARTA.RegionType.ANNVECTOR:
                case CARTA.RegionType.ANNTEXT:
                case CARTA.RegionType.ANNRULER:
                    this.regionCreating(mouseEvent);
                    break;
                case CARTA.RegionType.POLYGON:
                case CARTA.RegionType.ANNPOLYGON:
                case CARTA.RegionType.POLYLINE:
                case CARTA.RegionType.ANNPOLYLINE:
                    this.polygonRegionCreating(mouseEvent);
                    break;
                default:
                    break;
            }
        } else {
            this.isPointerOverOverlay = !mouseEvent.shiftKey && !this.isOnRegion(konvaEvent) && !!this.getOverlayAt({x: mouseEvent.offsetX, y: mouseEvent.offsetY});
            if (!AppStore.Instance.isCursorFrozen) {
                this.updateCursorPos(mouseEvent.offsetX, mouseEvent.offsetY);
                if (this.frame !== AppStore.Instance.hoveredFrame) {
                    AppStore.Instance.setHoveredFrame(this.frame);
                }
            }
        }
    };

    private getRegionSelectionRect = (): Rect2D | undefined => {
        if (!this.regionSelectionBox) {
            return undefined;
        }
        const {start, end} = this.regionSelectionBox;
        return getRectFromPoints(start, end);
    };

    private isSelectionRectLargeEnough = (rect: Rect2D): boolean => {
        return rect.width >= POINTER_DRAG_THRESHOLD && rect.height >= POINTER_DRAG_THRESHOLD;
    };

    @action private finishRegionSelection = () => {
        const selectionRect = this.getRegionSelectionRect();
        const isLargeEnough = !!selectionRect && this.isSelectionRectLargeEnough(selectionRect);
        this.shouldSuppressNextRegionClickSelection = isLargeEnough;
        this.didRegionSelectionStartOnRegion = false;
        this.regionSelectionBox = null;
        this.restoreRegionSelectionDragNode();

        if (!selectionRect || !isLargeEnough) {
            this.clearSuppressedClick();
            return;
        }

        this.suppressNextClick(0);

        const selectionGeometryContext = {
            frame: this.frame,
            layerWidth: this.props.width,
            layerHeight: this.props.height,
            stage: this.stageRef.current
        };
        const selectedIds = this.frame.regionSet.regionsAndAnnotationsForRender
            .filter(region => region.isVisible && !region.isLocked && isRegionInSelectionRect(region, selectionRect, selectionGeometryContext))
            .map(region => region.regionId);

        this.frame.regionSet.applyRegionBoxSelection(selectedIds);
    };

    @action private handleStageDoubleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (this.mouseClickDistance > DOUBLE_CLICK_DISTANCE * DOUBLE_CLICK_DISTANCE) {
            // Ignore the double click distance longer than DOUBLE_CLICK_DISTANCE
            return;
        }
        if (this.creatingRegion?.isPolygonalRegion) {
            this.regionCreationEnd();
        }
    };

    @action onKeyDown = (ev: React.KeyboardEvent) => {
        const frame = this.frame;
        if (frame && frame.regionSet.mode === RegionMode.CREATING && this.creatingRegion && ev.key === "Escape") {
            frame.regionSet.deleteRegion(this.creatingRegion);
            this.creatingRegion = null;
            frame.regionSet.setMode(RegionMode.MOVING);
            AppStore.Instance.updateActiveLayer(ImageViewLayer.RegionMoving);
        }
    };

    render() {
        const frame = this.frame;
        const regionSet = frame.regionSet;
        const className = classNames("region-stage", {docked: this.props.docked});

        AppStore.Instance.updateLayerPixelRatio(this.layerRef);

        let creatingLine: React.ReactNode = null;
        const selectionRect = this.getRegionSelectionRect();
        const selectionBox =
            selectionRect && this.isSelectionRectLargeEnough(selectionRect) ? (
                <Rect x={selectionRect.x} y={selectionRect.y} width={selectionRect.width} height={selectionRect.height} fill={REGION_SELECTION_BOX_FILL} listening={false} />
            ) : null;
        if (this.currentCursorPos && this.creatingRegion?.isPolygonalRegion && this.creatingRegion.isValid) {
            const controlPoints = this.creatingRegion.controlPoints;
            const lineEnd = regionImageToCanvasPos(controlPoints[controlPoints.length - 1], frame, this.props.width, this.props.height, this.stageRef.current);
            const lineStart = regionImageToCanvasPos(controlPoints[0], frame, this.props.width, this.props.height, this.stageRef.current);
            const cusorCanvasPos = adjustPosToMutatedStage(this.currentCursorPos, this.stageRef.current);
            const isPolyline = this.creatingRegion.regionType === CARTA.RegionType.POLYLINE || this.creatingRegion.regionType === CARTA.RegionType.ANNPOLYLINE;
            let points: number[];
            if (!lineEnd) {
                points = [];
            } else if (controlPoints.length > 1 && !isPolyline && lineStart) {
                points = [lineStart.x ?? 0, lineStart.y ?? 0, cusorCanvasPos.x ?? 0, cusorCanvasPos.y ?? 0, lineEnd.x ?? 0, lineEnd.y ?? 0];
            } else {
                points = [lineEnd.x ?? 0, lineEnd.y ?? 0, cusorCanvasPos.x ?? 0, cusorCanvasPos.y ?? 0];
            }
            creatingLine = points.length > 0 && (
                <Line points={points} dash={[5]} stroke={this.creatingRegion.color} strokeWidth={this.creatingRegion.lineWidth} strokeScaleEnabled={false} opacity={0.5} lineJoin={"round"} listening={false} perfectDrawEnabled={false} />
            );
        }

        let cursor: string = "default";
        if (this.props.frame?.isPreview && AppStore.Instance.activeFrame?.regionSet.mode === RegionMode.CREATING) {
            cursor = "not-allowed";
        } else if (regionSet.mode === RegionMode.CREATING) {
            cursor = "crosshair";
        } else if ((regionSet.focusedRegion && regionSet.focusedRegion.isEditing) || this.overlayDrag || this.isPointerOverOverlay) {
            cursor = "move";
        } else if (regionSet.focusedRegion === regionSet.regions[0] || !regionSet.focusedRegion) {
            cursor = "default";
        }

        return (
            <div onKeyDown={this.onKeyDown} onPointerEnter={this.setupPopoutDragListeners} tabIndex={0}>
                <Stage
                    ref={this.stageRef}
                    className={className}
                    width={this.props.width}
                    height={this.props.height}
                    style={{left: this.props.left, top: this.props.top, cursor}}
                    onClick={this.handleClick}
                    onWheel={this.handleWheel}
                    onMouseMove={this.handleMove}
                    onDblClick={this.handleStageDoubleClick}
                    onMouseDown={this.handleStageMouseDown}
                    onMouseUp={this.handleStageMouseUp}
                    draggable={regionSet.mode !== RegionMode.CREATING && this.props.dragPanningEnabled && !this.regionSelectionBox && !this.overlayDrag}
                    onDragStart={this.handleDragStart}
                    onDragMove={this.handleDragMove}
                    onDragEnd={this.handleDragEnd}
                    x={0}
                    y={0}
                >
                    <Layer ref={this.layerRef} opacity={regionSet.isLocked ? 0.7 : 1} listening={!regionSet.isLocked}>
                        <RegionComponents
                            frame={frame}
                            regions={frame?.regionSet?.regionsAndAnnotationsForRender}
                            width={this.props.width}
                            height={this.props.height}
                            stageRef={this.stageRef}
                            stageScale={this.stageScale}
                            shouldSuppressSelect={this.shouldSuppressRegionSelection}
                        />
                        <MeasuredAreaComponent frame={frame} width={this.props.width} height={this.props.height} stageRef={this.stageRef} />
                        <CursorRegionComponent frame={frame} width={this.props.width} height={this.props.height} stageRef={this.stageRef} />
                        {creatingLine}
                        {selectionBox}
                    </Layer>
                </Stage>
            </div>
        );
    }
}

interface RegionComponentsProps {
    frame: FrameStore;
    regions: RegionStore[];
    width: number;
    height: number;
    stageRef: any;
    /** The scale of the stage. A change draws the regions again. */
    stageScale?: Point2D;
    shouldSuppressSelect?: (evt?: MouseEvent) => boolean;
}

@observer
export class RegionComponents extends React.Component<RegionComponentsProps> {
    private handleSelect = (region: RegionStore, evt?: MouseEvent) => {
        if (this.props.shouldSuppressSelect?.(evt)) {
            return;
        }

        this.props.frame.regionSet.selectRegionFromList(region, this.props.regions, {toggle: !!(evt?.ctrlKey || evt?.metaKey)});
    };
    private handleRegionDoubleClicked = (region: RegionStore) => {
        const appStore = AppStore.Instance;
        if (region) {
            const frame = appStore.getFrame(region.fileId);
            if (frame) {
                const isMultiSelected = frame.regionSet.selectedRegionCount > 1 && frame.regionSet.selectedRegionIds.has(region.regionId);
                if (!isMultiSelected) {
                    frame.regionSet.selectSingleRegion(region);
                } else {
                    frame.regionSet.setFocusedRegion(region);
                }
                appStore.dialogStore.showDialog(DialogId.Region);
            }
        }
    };

    public render() {
        const regions = this.props.regions;

        // Draw nothing for a closed image. Its AST handles are deleted, and the ruler would measure with them.
        // That leaves AST in an error state, and the next image then opens without world coordinates.
        if (this.props.frame?.isDisposed) {
            return null;
        }

        if (!AppStore.Instance.fileBrowserStore.isLoadingDialogOpen && regions?.length) {
            const regionSet = this.props.frame?.regionSet;
            // An export draws no control points, as the SVG and PDF do not.
            const isExporting = AppStore.Instance.isExportingImage;
            return regions.map(r => {
                const isFocused = r === regionSet.focusedRegion;
                const commonProps = {
                    region: r,
                    frame: this.props.frame,
                    layerWidth: this.props.width,
                    layerHeight: this.props.height,
                    stageRef: this.props.stageRef,
                    stageScale: this.props.stageScale,
                    selected: !isExporting && regionSet.selectedRegionIds.has(r.regionId),
                    isFocused,
                    onSelect: this.handleSelect,
                    onDoubleClick: this.handleRegionDoubleClicked
                };

                if (r.regionType === CARTA.RegionType.POINT || r.regionType === CARTA.RegionType.ANNPOINT) {
                    return <PointRegionComponent {...commonProps} key={r.regionId} />;
                } else if (r.regionType === CARTA.RegionType.ANNCOMPASS) {
                    return <CompassAnnotation {...commonProps} key={r.regionId} />;
                } else if (r.regionType === CARTA.RegionType.ANNRULER) {
                    return <RulerAnnotation {...commonProps} key={r.regionId} />;
                } else {
                    const allProps = {
                        ...commonProps,
                        listening: regionSet.mode !== RegionMode.CREATING,
                        isRegionCornerMode: AppStore.Instance.preferenceStore.isRegionCornerMode
                    };
                    return r.isPolygonalRegion || r.isLineLikeRegion ? <LineSegmentRegionComponent {...allProps} key={r.regionId} /> : <SimpleShapeRegionComponent {...allProps} key={r.regionId} />;
                }
            });
        }
        return null;
    }
}
