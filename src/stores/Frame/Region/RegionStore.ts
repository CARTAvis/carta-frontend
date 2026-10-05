import {Colors, type IconName} from "@blueprintjs/core";
import type * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {throttle} from "lodash";
import {action, computed, flow, makeObservable, observable, runInAction} from "mobx";

import {CoordinateMode, PreferenceKeys, RegionOpacity} from "enums";
import type {CustomIconName} from "icons/CustomIcons";
import {IsValidWcsPoint, type Point2D} from "models";
import {type BackendService} from "services";
import {AppStore, PreferenceStore, WidgetsStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {
    add2D,
    getAnnulusInnerSize,
    getApproximateEllipsePoints,
    getApproximatePolygonPoints,
    getMovedSimpleShapeSide,
    getRegionCenterFromPoints,
    getRegionPixelProperties,
    getSimpleShapePointSelectionOrder,
    isAstBadPoint,
    length2D,
    MIN_EDITED_REGION_DIMENSION,
    minMax2D,
    rotate2D,
    scale2D,
    SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX,
    SIMPLE_SHAPE_ROTATION_POINT_INDEX,
    simplePolygonPointTest,
    simplePolygonTest,
    subtract2D,
    transformPoint,
    translateRegionPoints
} from "utilities";

export const CURSOR_REGION_ID = 0;
/** The widths in pixels that a spatial profile along a line region can sample. */
export const LINE_REGION_SAMPLE_WIDTH_MIN = 1;
export const LINE_REGION_SAMPLE_WIDTH_MAX = 20;
export const FOCUS_REGION_RATIO = 0.4;

export const CENTER_POINT_INDEX = 0;
export const SIZE_POINT_INDEX = 1;

// New region types should support point selection by default. Add a type here only
// when selecting individual control points is intentionally unsupported.
const POINT_SELECTION_UNSUPPORTED_REGION_TYPES = new Set<CARTA.RegionType>([CARTA.RegionType.POINT, CARTA.RegionType.ANNPOINT]);

const SIMPLE_SHAPE_REGION_TYPES = new Set<CARTA.RegionType>([CARTA.RegionType.RECTANGLE, CARTA.RegionType.ANNRECTANGLE, CARTA.RegionType.ELLIPSE, CARTA.RegionType.ANNELLIPSE, CARTA.RegionType.ANNTEXT]);
const LINE_LIKE_REGION_TYPES = new Set<CARTA.RegionType>([CARTA.RegionType.LINE, CARTA.RegionType.ANNLINE, CARTA.RegionType.ANNVECTOR, CARTA.RegionType.ANNRULER]);
const ROTATION_SELECTABLE_LINE_LIKE_REGION_TYPES = new Set<CARTA.RegionType>([CARTA.RegionType.LINE, CARTA.RegionType.ANNLINE, CARTA.RegionType.ANNVECTOR]);
const POLYGONAL_REGION_TYPES = new Set<CARTA.RegionType>([CARTA.RegionType.POLYGON, CARTA.RegionType.POLYLINE, CARTA.RegionType.ANNPOLYGON, CARTA.RegionType.ANNPOLYLINE]);

export class RegionStore {
    readonly fileId: number;
    @observable regionId: number = -1;
    @observable name: string = "";
    @observable color: string = "";
    @observable lineWidth: number = 2;
    @observable dashLength: number = 0;
    @observable regionType: CARTA.RegionType = CARTA.RegionType.POINT;
    @observable coordinate: CoordinateMode = CoordinateMode.Image;
    // Shallow observable, since control point updates are atomic
    @observable.shallow controlPoints: Point2D[] = [];
    @observable rotation: number = 0;
    @observable isEditing: boolean = false;
    @observable isCreating: boolean = false;
    @observable isLocked: boolean = false;
    @observable opacity: RegionOpacity = RegionOpacity.Visible;
    @observable isSimplePolygon: boolean = true;
    @observable activeFrame: FrameStore;
    @observable lineRegionSampleWidth: number = 3;
    @observable selectedPointIndex: number = -1; // -1 means no point selected, >=0 means specific control point selected

    @observable statsArea: "annulus" | "inner" = "inner";
    @observable statsBackground: "none" | "annulus" | "inner" = "none";

    @action setStatsArea = (area: string) => {
        if (area === "annulus" || area === "inner") {
            this.statsArea = area;
            if (this.statsBackground === area) {
                this.statsBackground = "none";
            }
        }
    };

    @action setStatsBackground = (background: string) => {
        if (background === "none" || background === "annulus" || background === "inner") {
            this.statsBackground = background === this.statsArea ? "none" : background;
        }
    };

    /* eslint-disable @typescript-eslint/naming-convention */
    public static get MIN_LINE_WIDTH(): number {
        return PreferenceStore.Instance.getMinConstraint(PreferenceKeys.REGION_LINE_WIDTH) ?? 0.5;
    }
    public static get MAX_LINE_WIDTH(): number {
        return PreferenceStore.Instance.getMaxConstraint(PreferenceKeys.REGION_LINE_WIDTH) ?? 10;
    }
    public static get MAX_DASH_LENGTH(): number {
        return PreferenceStore.Instance.getMaxConstraint(PreferenceKeys.REGION_DASH_LENGTH) ?? 50;
    }
    public static get MIN_LABEL_OFFSET(): number {
        return PreferenceStore.Instance.getMinConstraint(PreferenceKeys.REGION_LABEL_OFFSET) ?? -50;
    }
    public static get MAX_LABEL_OFFSET(): number {
        return PreferenceStore.Instance.getMaxConstraint(PreferenceKeys.REGION_LABEL_OFFSET) ?? 50;
    }
    /* eslint-enable @typescript-eslint/naming-convention */

    private static readonly TargetVertexCount = 200;

    private readonly backendService: BackendService;
    protected readonly regionApproximationMap: Map<AST.Mapping, Point2D[]>;
    private readonly annulusApproximationMap: Map<AST.Mapping, {outer: Point2D[]; inner: Point2D[]}>;
    public modifiedTimestamp: number;
    @observable.ref private annulusStatsRegions: {annulus: number; inner: number; geometry: string} | null = null;
    private annulusStatsRequest: Promise<void> | null = null;
    private annulusStatsGeneration = 0;
    private annulusStatsSession = 0;

    private getAnnulusStatsGeometry = () => JSON.stringify([this.regionId, this.controlPoints, this.rotation]);

    @computed get annulusStatsRegionIds(): {annulus: number; inner: number} | null {
        if (this.regionType !== CARTA.RegionType.ANNULUS || this.isCreating || this.isEditing || this.annulusStatsRegions?.geometry !== this.getAnnulusStatsGeometry()) {
            return null;
        }
        return this.annulusStatsRegions;
    }

    hasAnnulusStatsRegion = (regionId: number): boolean => this.annulusStatsRegions?.annulus === regionId || this.annulusStatsRegions?.inner === regionId;

    /** Create ordinary backend regions for a fixed annulus geometry, shared by statistics widgets. */
    ensureAnnulusStatsRegions = (): Promise<void> => {
        if (this.regionType !== CARTA.RegionType.ANNULUS || this.regionId <= 0 || !this.isValid || this.isCreating || this.isEditing || this.annulusStatsRegionIds) {
            return Promise.resolve();
        }
        if (this.annulusStatsRequest) {
            return this.annulusStatsRequest;
        }

        const geometry = this.getAnnulusStatsGeometry();
        const generation = this.annulusStatsGeneration;
        const session = this.annulusStatsSession;
        const annulus = {regionType: CARTA.RegionType.ANNULUS, rotation: this.rotation, controlPoints: this.controlPoints.map(point => ({...point}))};
        const inner = {regionType: CARTA.RegionType.ELLIPSE, rotation: annulus.rotation, controlPoints: [annulus.controlPoints[0], annulus.controlPoints[2]]};
        const createdIds: number[] = [];

        this.annulusStatsRequest = Promise.resolve().then(async () => {
            try {
                for (const region of [annulus, inner]) {
                    const ack = await this.backendService.setRegion(this.fileId, -1, region);
                    if (ack.success === false || !ack.regionId || ack.regionId <= 0) {
                        throw new Error(ack.message || "Could not create annulus statistics region");
                    }
                    createdIds.push(ack.regionId);
                    if (generation !== this.annulusStatsGeneration) {
                        return;
                    }
                }
                runInAction(() => {
                    const previous = this.annulusStatsRegions;
                    this.annulusStatsRegions = {annulus: createdIds[0], inner: createdIds[1], geometry};
                    createdIds.length = 0;
                    if (previous) {
                        this.removeAnnulusStatsRegions([previous.annulus, previous.inner]);
                    }
                });
            } finally {
                // A reconnect invalidates IDs from the old backend session.
                if (session === this.annulusStatsSession) {
                    this.removeAnnulusStatsRegions(createdIds);
                }
                if (generation === this.annulusStatsGeneration) {
                    this.annulusStatsRequest = null;
                }
            }
        });
        return this.annulusStatsRequest;
    };

    private removeAnnulusStatsRegions = (ids: number[]) => {
        if (ids.length) {
            ids.forEach(id => this.backendService.removeRegion(id));
            AppStore.Instance.clearRegionStats(ids);
        }
    };

    @action clearAnnulusStatsRegions = (shouldRemoveBackend = true) => {
        if (shouldRemoveBackend && !this.annulusStatsRegions && !this.annulusStatsRequest) {
            return;
        }
        // Always advance the session on reconnect, including canceled requests still awaiting an ack.
        if (!shouldRemoveBackend) {
            this.annulusStatsSession++;
        }
        this.annulusStatsGeneration++;
        this.annulusStatsRequest = null;
        const previous = this.annulusStatsRegions;
        this.annulusStatsRegions = null;
        if (previous) {
            if (shouldRemoveBackend) {
                this.removeAnnulusStatsRegions([previous.annulus, previous.inner]);
            } else {
                AppStore.Instance.clearRegionStats([previous.annulus, previous.inner]);
            }
        }
    };

    public static regionTypeString(regionType: CARTA.RegionType): string {
        switch (regionType) {
            case CARTA.RegionType.POINT:
                return "Point";
            case CARTA.RegionType.ANNPOINT:
                return "Point - Ann";
            case CARTA.RegionType.LINE:
                return "Line";
            case CARTA.RegionType.ANNLINE:
                return "Line - Ann";
            case CARTA.RegionType.RECTANGLE:
                return "Rectangle";
            case CARTA.RegionType.ANNRECTANGLE:
                return "Rectangle - Ann";
            case CARTA.RegionType.ELLIPSE:
                return "Ellipse";
            case CARTA.RegionType.ANNELLIPSE:
                return "Ellipse - Ann";
            case CARTA.RegionType.ANNULUS:
                return "Annulus";
            case CARTA.RegionType.POLYGON:
                return "Polygon";
            case CARTA.RegionType.ANNPOLYGON:
                return "Polygon - Ann";
            case CARTA.RegionType.POLYLINE:
                return "Polyline";
            case CARTA.RegionType.ANNPOLYLINE:
                return "Polyline - Ann";
            case CARTA.RegionType.ANNVECTOR:
                return "Vector - Ann";
            case CARTA.RegionType.ANNTEXT:
                return "Text - Ann";
            case CARTA.RegionType.ANNCOMPASS:
                return "Compass - Ann";
            case CARTA.RegionType.ANNRULER:
                return "Ruler - Ann";
            default:
                return "Not Implemented";
        }
    }

    @computed get visualOpacity(): number {
        let baseOpacity = 1;
        if (this.isTemporary) {
            baseOpacity = 0.5;
        } else if (this.isLocked) {
            baseOpacity = 0.7;
        }
        return baseOpacity * this.opacity;
    }

    public static isRegionCustomIcon(regionType: CARTA.RegionType): boolean {
        switch (regionType) {
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
            case CARTA.RegionType.ANNRULER:
            case CARTA.RegionType.ANNULUS:
                return true;
            default:
                return false;
        }
    }

    public static regionIconString(regionType: CARTA.RegionType): IconName | CustomIconName {
        switch (regionType) {
            case CARTA.RegionType.POINT:
            case CARTA.RegionType.ANNPOINT:
                return "symbol-square";
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
                return "line";
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
                return "square";
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
                return "circle";
            case CARTA.RegionType.ANNULUS:
                return "annulus";
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
                return "polygon-filter";
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
                return "polyline";
            case CARTA.RegionType.ANNVECTOR:
                return "arrow-top-right";
            case CARTA.RegionType.ANNCOMPASS:
                return "compass";
            case CARTA.RegionType.ANNTEXT:
                return "font";
            case CARTA.RegionType.ANNRULER:
                return "distanceMeasuring";
            default:
                return "error";
        }
    }

    public static readonly AVAILABLE_REGION_TYPES = new Map<CARTA.RegionType, string>([
        [CARTA.RegionType.POINT, "Point"],
        [CARTA.RegionType.LINE, "Line"],
        [CARTA.RegionType.RECTANGLE, "Rectangle"],
        [CARTA.RegionType.ELLIPSE, "Ellipse"],
        [CARTA.RegionType.POLYGON, "Polygon"],
        [CARTA.RegionType.POLYLINE, "Polyline"],
        [CARTA.RegionType.ANNULUS, "Annulus"]
    ]);

    public static readonly AVAILABLE_ANNOTATION_TYPES = new Map<CARTA.RegionType, string>([
        [CARTA.RegionType.ANNPOINT, "Point"],
        [CARTA.RegionType.ANNLINE, "Line"],
        [CARTA.RegionType.ANNRECTANGLE, "Rectangle"],
        [CARTA.RegionType.ANNELLIPSE, "Ellipse"],
        [CARTA.RegionType.ANNPOLYGON, "Polygon"],
        [CARTA.RegionType.ANNPOLYLINE, "Polyline"],
        [CARTA.RegionType.ANNVECTOR, "Vector"],
        [CARTA.RegionType.ANNTEXT, "Text"],
        [CARTA.RegionType.ANNCOMPASS, "Compass"],
        [CARTA.RegionType.ANNRULER, "Ruler"]
    ]);

    public static isRegionTypeValid(regionType: CARTA.RegionType): boolean {
        return RegionStore.AVAILABLE_REGION_TYPES.has(regionType);
    }

    public static isRegionLineWidthValid(regionLineWidth: number): boolean {
        return regionLineWidth >= RegionStore.MIN_LINE_WIDTH && regionLineWidth <= RegionStore.MAX_LINE_WIDTH;
    }

    public static isRegionDashLengthValid(regionDashLength: number): boolean {
        return regionDashLength >= 0 && regionDashLength <= RegionStore.MAX_DASH_LENGTH;
    }

    @computed get isTemporary(): boolean {
        return this.regionId < 0;
    }

    @computed get center(): Point2D {
        if (!this.isValid) {
            return {x: 0, y: 0};
        }
        return getRegionCenterFromPoints(this.controlPoints, this.regionType);
    }

    /**
     * Returns the sizes of regions and annotations. For line regions and annotations, vector annotations, and ruler annotations, returns x and y absolute displacements.
     * @returns The x and y size components.
     */
    @computed get size(): Point2D {
        switch (this.regionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNTEXT:
            case CARTA.RegionType.ANNCOMPASS:
                return this.controlPoints[SIZE_POINT_INDEX];
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
                return this.boundingBox;
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.ANNVECTOR:
            case CARTA.RegionType.ANNRULER:
                const size = subtract2D(this.controlPoints[0], this.controlPoints[1]);
                return {x: Math.abs(size.x), y: Math.abs(size.y)};
            default:
                return {x: 0, y: 0};
        }
    }

    @computed get wcsSize(): Point2D {
        const frame = this.activeFrame;
        if (!this.size || !frame?.isValidWcs) {
            return {x: 0, y: 0};
        }
        const wcsSize = frame.getWcsSizeInArcsec(this.size);
        return IsValidWcsPoint(wcsSize) ? wcsSize : {x: 0, y: 0};
    }

    @computed get innerSize(): Point2D {
        if (this.regionType === CARTA.RegionType.ANNULUS && this.controlPoints.length >= 3) {
            return this.controlPoints[2];
        }
        return {x: 0, y: 0};
    }

    @computed get wcsInnerSize(): Point2D {
        const frame = this.activeFrame;
        if (!this.innerSize || !frame?.isValidWcs) {
            return {x: 0, y: 0};
        }
        const wcsSize = frame.getWcsSizeInArcsec(this.innerSize);
        return IsValidWcsPoint(wcsSize) ? wcsSize : {x: 0, y: 0};
    }

    @computed get boundingBox(): Point2D {
        if (!this.isValid) {
            return {x: 0, y: 0};
        }
        switch (this.regionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ANNTEXT:
                return this.size;
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNCOMPASS:
                return scale2D(this.size, 2);
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
            case CARTA.RegionType.ANNRULER:
                const boundingBox = minMax2D(this.controlPoints);
                return subtract2D(boundingBox.maxPoint, boundingBox.minPoint);
            default:
                return {x: 0, y: 0};
        }
    }

    @computed get boundingBoxArea(): number {
        const box = this.boundingBox;
        return box.x * box.y;
    }

    @computed get isClosedRegion(): boolean {
        switch (this.regionType) {
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNULUS:
            case CARTA.RegionType.ANNTEXT:
                return true;
            default:
                return false;
        }
    }

    @computed get isValid(): boolean {
        // All regions require at least one control point
        if (!this.controlPoints || !this.controlPoints.length) {
            return false;
        }

        // Basic validation, ensuring that the region has the correct number of control points
        switch (this.regionType) {
            case CARTA.RegionType.POINT:
            case CARTA.RegionType.ANNPOINT:
                return this.controlPoints.length === 1;
            case CARTA.RegionType.RECTANGLE:
            case CARTA.RegionType.ANNRECTANGLE:
            case CARTA.RegionType.ELLIPSE:
            case CARTA.RegionType.ANNELLIPSE:
            case CARTA.RegionType.ANNCOMPASS:
                return this.controlPoints.length === 2 && this.size.x > 0 && this.size.y > 0;
            case CARTA.RegionType.ANNULUS:
                return this.controlPoints.length === 3 && this.size.x > 0 && this.size.y > 0 && this.innerSize.x > 0 && this.innerSize.y > 0 && this.innerSize.x < this.size.x && this.innerSize.y < this.size.y;
            case CARTA.RegionType.ANNTEXT:
                return this.controlPoints.length === 2;
            case CARTA.RegionType.POLYGON:
            case CARTA.RegionType.ANNPOLYGON:
            case CARTA.RegionType.POLYLINE:
            case CARTA.RegionType.ANNPOLYLINE:
            case CARTA.RegionType.ANNRULER:
                return this.controlPoints.length >= 1;
            case CARTA.RegionType.LINE:
            case CARTA.RegionType.ANNLINE:
            case CARTA.RegionType.ANNVECTOR:
                return this.controlPoints.length === 1 || this.controlPoints.length === 2;
            default:
                return false;
        }
    }

    @computed get isAnnotation(): boolean {
        return RegionStore.AVAILABLE_ANNOTATION_TYPES.has(this.regionType);
    }

    @computed get nameString(): string {
        if (this.regionId === CURSOR_REGION_ID) {
            return "Cursor";
        } else if (this.name && this.name !== "") {
            return this.name;
        } else if (this.isAnnotation) {
            return `Annotation ${this.regionId > CURSOR_REGION_ID ? this.regionId : "..."}`;
        } else {
            // temporary region id < 0, use "..." for representation
            return `Region ${this.regionId > CURSOR_REGION_ID ? this.regionId : "..."}`;
        }
    }

    @computed get regionProperties(): string {
        return getRegionPixelProperties(this.regionType, this.controlPoints, this.rotation);
    }

    @computed get isPreviewCut(): boolean {
        for (const value of WidgetsStore.Instance.pvGeneratorWidgets.values()) {
            if (value.pvCutRegionId === this.regionId) {
                return true;
            }
        }
        return false;
    }

    @computed get isPointSelectionSupported(): boolean {
        return !POINT_SELECTION_UNSUPPORTED_REGION_TYPES.has(this.regionType);
    }

    @computed get canSelectPoint(): boolean {
        return this.isPointSelectionSupported && (this.activeFrame?.regionSet?.selectedRegionCount ?? 0) <= 1;
    }

    @computed get selectablePointCount(): number {
        const hasSquarePixels = !!this.activeFrame?.hasSquarePixels;
        if (this.isSimpleShapeRegion) {
            return hasSquarePixels ? 9 : 8;
        }
        if (this.regionType === CARTA.RegionType.ANNULUS) {
            return 10;
        }
        if (this.isRotationSelectableLineLikeRegion) {
            return this.controlPoints.length + (hasSquarePixels ? 1 : 0);
        }
        if (this.isCompassRegion) {
            return 1;
        }
        return this.controlPoints.length;
    }

    @computed get isSimpleShapeRegion(): boolean {
        return SIMPLE_SHAPE_REGION_TYPES.has(this.regionType);
    }

    @computed get isLineLikeRegion(): boolean {
        return LINE_LIKE_REGION_TYPES.has(this.regionType);
    }

    @computed get isRotationSelectableLineLikeRegion(): boolean {
        return ROTATION_SELECTABLE_LINE_LIKE_REGION_TYPES.has(this.regionType);
    }

    @computed get isPolygonalRegion(): boolean {
        return POLYGONAL_REGION_TYPES.has(this.regionType);
    }

    @computed get isCompassRegion(): boolean {
        return this.regionType === CARTA.RegionType.ANNCOMPASS;
    }

    @computed get isVisible(): boolean {
        return this.opacity !== RegionOpacity.Invisible;
    }

    @computed get rotationPointIndex(): number {
        if (this.isSimpleShapeRegion || this.regionType === CARTA.RegionType.ANNULUS) {
            return SIMPLE_SHAPE_ROTATION_POINT_INDEX;
        }
        if (this.isRotationSelectableLineLikeRegion) {
            return this.controlPoints.length;
        }
        return -1;
    }

    @computed get hasSelectedRotationPoint(): boolean {
        return !!this.activeFrame?.hasSquarePixels && this.rotationPointIndex >= 0 && this.selectedPointIndex === this.rotationPointIndex;
    }

    @computed get hasSelectedPoint(): boolean {
        return this.selectedPointIndex >= 0 && this.selectedPointIndex < this.selectablePointCount;
    }

    public getRegionApproximation(astTransform: AST.Mapping): Point2D[] {
        let approximatePoints = this.regionApproximationMap.get(astTransform);
        if (!approximatePoints) {
            if (this.regionType === CARTA.RegionType.POINT) {
                approximatePoints = [transformPoint(astTransform, this.center, false)];
            }
            if (this.regionType === CARTA.RegionType.ELLIPSE || this.regionType === CARTA.RegionType.ANNELLIPSE || this.regionType === CARTA.RegionType.ANNULUS) {
                approximatePoints = getApproximateEllipsePoints(astTransform, this.center, this.size.y, this.size.x, this.rotation, RegionStore.TargetVertexCount);
            } else if (this.regionType === CARTA.RegionType.RECTANGLE || this.regionType === CARTA.RegionType.ANNRECTANGLE || this.regionType === CARTA.RegionType.ANNTEXT) {
                const halfWidth = this.size.x / 2;
                const halfHeight = this.size.y / 2;
                const rotation = (this.rotation * Math.PI) / 180.0;
                const points: Point2D[] = [
                    add2D(this.center, rotate2D({x: -halfWidth, y: -halfHeight}, rotation)),
                    add2D(this.center, rotate2D({x: +halfWidth, y: -halfHeight}, rotation)),
                    add2D(this.center, rotate2D({x: +halfWidth, y: +halfHeight}, rotation)),
                    add2D(this.center, rotate2D({x: -halfWidth, y: +halfHeight}, rotation))
                ];
                approximatePoints = getApproximatePolygonPoints(astTransform, points, RegionStore.TargetVertexCount);
            } else if (this.regionType === CARTA.RegionType.POLYGON) {
                approximatePoints = getApproximatePolygonPoints(astTransform, this.controlPoints, RegionStore.TargetVertexCount, !this.isCreating);
            } else {
                approximatePoints = getApproximatePolygonPoints(astTransform, this.controlPoints, RegionStore.TargetVertexCount, false);
            }
            this.regionApproximationMap.set(astTransform, approximatePoints);
        }
        return approximatePoints;
    }

    public getAnnulusApproximation(astTransform: AST.Mapping): {outer: Point2D[]; inner: Point2D[]} {
        let approximation = this.annulusApproximationMap.get(astTransform);
        if (!approximation) {
            approximation = {
                outer: getApproximateEllipsePoints(astTransform, this.center, this.size.y, this.size.x, this.rotation, RegionStore.TargetVertexCount),
                inner: getApproximateEllipsePoints(astTransform, this.center, this.innerSize.y, this.innerSize.x, this.rotation, RegionStore.TargetVertexCount)
            };
            this.annulusApproximationMap.set(astTransform, approximation);
        }
        return approximation;
    }

    private getLineAngle = (start: Point2D, end: Point2D): number => {
        // A line whose ends are at one point, such as a ruler made by a click, has no direction.
        if (start.x === end.x && start.y === end.y) {
            return 0;
        }
        let angle = (Math.atan((end.x - start.x) / (start.y - end.y)) * 180.0) / Math.PI;
        if (end.y > start.y) {
            angle += 180;
        }
        angle = (angle + 360) % 360;
        return angle;
    };

    constructor(
        backendService: BackendService,
        fileId: number,
        activeFrame: FrameStore,
        controlPoints: Point2D[],
        regionType: CARTA.RegionType,
        regionId: number = -1,
        rotation: number = 0,
        name: string = "",
        color: string = Colors.TURQUOISE5,
        lineWidth: number = 2,
        dashLength: number = 0
    ) {
        makeObservable(this);
        this.fileId = fileId;
        this.activeFrame = activeFrame;
        this.controlPoints = controlPoints;
        this.regionType = regionType;
        this.regionId = regionId;
        this.name = name;
        this.color = color;
        this.lineWidth = lineWidth;
        this.dashLength = dashLength;
        this.rotation = rotation;
        this.backendService = backendService;
        if (activeFrame.isValidWcs) {
            this.coordinate = CoordinateMode.World;
        } else {
            this.coordinate = CoordinateMode.Image;
        }
        this.isSimplePolygon = true;

        // Force rotation to zero if image pixes are non-square
        if (!this.activeFrame?.hasSquarePixels) {
            this.rotation = 0;
        }

        this.regionApproximationMap = new Map();
        this.annulusApproximationMap = new Map();
        if (this.regionType === CARTA.RegionType.POLYGON || this.regionType === CARTA.RegionType.ANNPOLYGON) {
            this.simplePolygonTest();
        }
        if (this.isLineLikeRegion && controlPoints.length === 2) {
            this.rotation = this.controlPoints.length === 2 ? this.getLineAngle(this.controlPoints[0], this.controlPoints[1]) : 0;
        }
        this.modifiedTimestamp = performance.now();
    }

    @action setRegionId = (id: number) => {
        const previousRegionId = this.regionId;
        this.regionId = id;
        this.activeFrame?.regionSet?.replaceRegionId(previousRegionId, id);
    };

    @action setCenter = (p: Point2D, shouldSkipUpdate = false) => {
        // A line computes its end points from the center, and null + 1 is 1, so a bad center is refused first
        if (isAstBadPoint(p)) {
            return;
        }
        if (this.isLineLikeRegion) {
            const rotation = (this.rotation * Math.PI) / 180.0;
            // the rotation angle is defined to be 0 at North (mostly in +y axis) and increases counter-clockwisely. This is
            // different from the usual definition in math where 0 degree is in the +x axis. The extra 90-degree offset swaps
            // cos and sin with a proper +/-1 constant applied.
            const dx = length2D(this.size) * Math.sin(rotation);
            const dy = length2D(this.size) * -1 * Math.cos(rotation);
            const newStart = {x: p.x - dx / 2, y: p.y - dy / 2};
            const newEnd = {x: p.x + dx / 2, y: p.y + dy / 2};
            this.setControlPoints([newStart, newEnd]);
        } else {
            this.setControlPoint(CENTER_POINT_INDEX, p, shouldSkipUpdate);
        }
    };

    @action translate = (delta: Point2D, shouldSkipUpdate = false) => {
        if (!delta || (delta.x === 0 && delta.y === 0)) {
            return;
        }

        const translatedPoints = translateRegionPoints(this.controlPoints, this.regionType, delta);
        if (this.isPolygonalRegion || this.isLineLikeRegion) {
            this.setControlPoints(translatedPoints, shouldSkipUpdate, false);
            return;
        }

        this.setCenter(translatedPoints[CENTER_POINT_INDEX], shouldSkipUpdate);
    };

    /**
     * Sets the size for regions and annotations
     *
     * @param p - Specifies the x and y size components.
     *            For line regions and annotations, vector annotations, and ruler annotations, the function sets the new start and end positions while keeping the rotation within the same quadrant.
     * @param shouldSkipUpdate - Whether to update the changes with the backend.
     */
    @action setSize = (p: Point2D, shouldSkipUpdate = false) => {
        if (isAstBadPoint(p)) {
            return;
        }
        if (this.isLineLikeRegion) {
            const rotation = (this.rotation * Math.PI) / 180.0;
            const x = Math.abs(p.x);
            const y = Math.abs(p.y);
            const dx = x * Math.sign(Math.sin(rotation) || 1);
            const dy = y * -Math.sign(Math.cos(rotation) || 1);
            const newStart = {x: this.center.x - dx / 2, y: this.center.y - dy / 2};
            const newEnd = {x: this.center.x + dx / 2, y: this.center.y + dy / 2};
            this.setControlPoints([newStart, newEnd], shouldSkipUpdate);
        } else if (this.regionType === CARTA.RegionType.ANNULUS && this.controlPoints.length >= 3) {
            const ratio = this.size.y > 0 ? this.innerSize.y / this.size.y : 0.5;
            this.setAnnulusGeometry(this.center, p, {x: ratio, y: ratio}, shouldSkipUpdate);
        } else {
            this.setControlPoint(SIZE_POINT_INDEX, p, shouldSkipUpdate);
        }
    };

    @action setInnerSize = (p: Point2D, shouldSkipUpdate = false) => {
        if (this.regionType === CARTA.RegionType.ANNULUS && this.controlPoints.length >= 3) {
            // Enforce same shape as outer ring: inner aspect ratio must match outer aspect ratio.
            const diffX = Math.abs(p.x - this.innerSize.x);
            const diffY = Math.abs(p.y - this.innerSize.y);
            const axis = diffY > diffX ? "y" : "x";
            this.setControlPoint(2, getAnnulusInnerSize(this.size, p, axis), shouldSkipUpdate);
        }
    };

    @action setAnnulusGeometry = (center: Point2D, outerSize: Point2D, innerRatio: Point2D, shouldSkipUpdate = false) => {
        if (this.regionType === CARTA.RegionType.ANNULUS && this.controlPoints.length >= 3) {
            const size = {
                x: Math.max(MIN_EDITED_REGION_DIMENSION * 2, Math.abs(outerSize.x)),
                y: Math.max(MIN_EDITED_REGION_DIMENSION * 2, Math.abs(outerSize.y))
            };
            const innerSize = getAnnulusInnerSize(size, {x: size.x * innerRatio.x, y: size.y * innerRatio.y});
            this.setControlPoints([center, size, innerSize], shouldSkipUpdate);
        }
    };

    @action setControlPoint = (index: number, p: Point2D, shouldSkipUpdate = false) => {
        // Check for control point NaN values
        if (index >= 0 && index < this.controlPoints.length && !isAstBadPoint(p) && isFinite(p?.x) && isFinite(p?.y)) {
            this.regionApproximationMap.clear();
            this.annulusApproximationMap.clear();
            this.modifiedTimestamp = performance.now();
            this.controlPoints[index] = p;
            if (!this.isEditing && !shouldSkipUpdate) {
                this.updateRegion();
            } else if (this.regionType === CARTA.RegionType.LINE && this.regionId !== -1 && !this.isCreating && this.isPreviewCut) {
                if (PreferenceStore.Instance.isLowBandwidthMode) {
                    this.lowBandWidthThrottledUpdateRegion(true);
                } else {
                    this.throttledUpdateRegion(true);
                }
            }
            if (this.regionType === CARTA.RegionType.POLYGON || this.regionType === CARTA.RegionType.ANNPOLYGON) {
                this.simplePolygonTest(index);
            }

            if (this.isLineLikeRegion) {
                this.rotation = this.controlPoints.length === 2 ? this.getLineAngle(this.controlPoints[0], this.controlPoints[1]) : 0;
            }
        }
    };

    @action setControlPoints = (points: Point2D[], shouldSkipUpdate = false, hasShapeChanged = true) => {
        // Check for control point NaN values
        if (!points.length) {
            return;
        }

        for (const p of points) {
            if (isAstBadPoint(p) || !isFinite(p?.x) || !isFinite(p?.y)) {
                return;
            }
        }

        this.regionApproximationMap.clear();
        this.annulusApproximationMap.clear();
        this.modifiedTimestamp = performance.now();
        this.controlPoints = points;
        if (hasShapeChanged && (this.regionType === CARTA.RegionType.POLYGON || this.regionType === CARTA.RegionType.ANNPOLYGON)) {
            this.simplePolygonTest();
        }

        if (this.isLineLikeRegion) {
            this.rotation = points.length === 2 ? this.getLineAngle(points[0], points[1]) : 0;
        }

        if (!this.isEditing && !shouldSkipUpdate) {
            this.updateRegion();
        } else if (this.regionType === CARTA.RegionType.LINE && this.regionId !== -1 && !this.isCreating && this.isPreviewCut) {
            if (PreferenceStore.Instance.isLowBandwidthMode) {
                this.lowBandWidthThrottledUpdateRegion(true);
            } else {
                this.throttledUpdateRegion(true);
            }
        }
    };

    @action removeControlPoint = (index: number, shouldSkipUpdate = false, hasShapeChanged = true) => {
        if (index < 0 || index >= this.controlPoints.length) {
            return;
        }

        const points = this.controlPoints.slice();
        points.splice(index, 1);
        this.setControlPoints(points, shouldSkipUpdate, hasShapeChanged);
        this.deselectPoint();
    };

    @action removeSelectedPoint = () => {
        if (this.isPolygonalRegion && this.hasSelectedPoint && this.controlPoints.length >= 4) {
            this.removeControlPoint(this.selectedPointIndex);
            return true;
        }

        return false;
    };

    private simplePolygonTest(point: number = -1) {
        const points = this.controlPoints.slice();
        // Only allow optimised test if the polygon is currently marked as simple, to avoid cases where multiple line segments intersect
        if (point >= 0 && this.isSimplePolygon) {
            this.isSimplePolygon = simplePolygonPointTest(points, point) && simplePolygonPointTest(points, point - 1);
        } else {
            this.isSimplePolygon = simplePolygonTest(points);
        }
    }

    @action setRotation = (angle: number, shouldSkipUpdate = false) => {
        // Images with non-square pixels do not support rotations
        if (!this.activeFrame?.hasSquarePixels) {
            return;
        }
        if (this.isLineLikeRegion) {
            const rotation = (((angle + 360) % 360) * Math.PI) / 180.0;
            // the rotation angle is defined to be 0 at North (mostly in +y axis) and increases counter-clockwisely. This is
            // different from the usual definition in math where 0 degree is in the +x axis. The extra 90-degree offset swaps
            // cos and sin with a proper +/-1 constant applied.
            const dx = length2D(this.size) * Math.sin(rotation);
            const dy = -length2D(this.size) * Math.cos(rotation);
            const newStart = {x: this.center.x - dx / 2, y: this.center.y - dy / 2};
            const newEnd = {x: this.center.x + dx / 2, y: this.center.y + dy / 2};
            this.setControlPoints([newStart, newEnd]);
        } else {
            this.rotation = (angle + 360) % 360;
            this.regionApproximationMap.clear();
            this.annulusApproximationMap.clear();
            this.modifiedTimestamp = performance.now();
            if (!this.isEditing && !shouldSkipUpdate) {
                this.updateRegion();
            }
        }
    };

    @action setName = (name: string) => {
        this.name = name;
    };

    // Appearance properties don't need to be sync'd with the backend
    @action setColor = (color: string) => {
        this.color = color;

        if (this.isAnnotation) {
            this.modifiedTimestamp = performance.now();
        }
    };

    @action setLineWidth = (lineWidth: number) => {
        this.lineWidth = lineWidth;

        if (this.isAnnotation) {
            this.modifiedTimestamp = performance.now();
        }
    };

    @action setDashLength = (dashLength: number) => {
        this.dashLength = dashLength;

        if (this.isAnnotation) {
            this.modifiedTimestamp = performance.now();
        }
    };

    @action beginCreating = () => {
        this.isCreating = true;
        this.isEditing = true;
    };

    @flow.bound *endCreating() {
        this.isCreating = false;
        this.isEditing = false;

        // re-calculate projected points when the status changes from unclosed to closed
        if (this.regionType === CARTA.RegionType.POLYGON) {
            this.regionApproximationMap.clear();
            this.annulusApproximationMap.clear();
        }

        if (this.regionType !== CARTA.RegionType.POINT && this.regionType !== CARTA.RegionType.ANNPOINT) {
            try {
                const ack = yield this.backendService.setRegion(this.fileId, -1, this);
                console.log(`Updating regionID from ${this.regionId} to ${ack.regionId}`);
                this.setRegionId(ack.regionId);
            } catch (err) {
                console.error(err);
            }
        }
    }

    @action beginEditing = () => {
        this.isEditing = true;
    };

    @action endEditing = () => {
        this.isEditing = false;
        this.updateRegion();
    };

    @action toggleLock = () => {
        if (this.regionId !== CURSOR_REGION_ID) {
            this.isLocked = !this.isLocked;
        }
    };

    @action setLineRegionSampleWidth = (width: number) => {
        this.lineRegionSampleWidth = width;
    };

    @action setLocked = (isLocked: boolean) => {
        if (this.regionId !== CURSOR_REGION_ID) {
            this.isLocked = isLocked;
        }
    };

    @action setVisible = (isVisible: boolean) => {
        this.setOpacity(isVisible ? RegionOpacity.Visible : RegionOpacity.Invisible);
    };

    @action toggleVisible = () => {
        this.setVisible(!this.isVisible);
    };

    @action setOpacity = (opacity: RegionOpacity) => {
        if (this.regionId !== CURSOR_REGION_ID) {
            this.opacity = opacity;
        }
    };

    @action selectPoint = (index: number) => {
        if (this.canSelectPoint && index >= 0 && index < this.selectablePointCount) {
            this.selectedPointIndex = index;
        }
    };

    @action deselectPoint = () => {
        this.selectedPointIndex = -1;
    };

    @action selectNextPoint = () => {
        this.cyclePointSelection(1);
    };

    @action selectPreviousPoint = () => {
        this.cyclePointSelection(-1);
    };

    private cyclePointSelection = (direction: 1 | -1) => {
        const count = this.selectablePointCount;
        if (!this.canSelectPoint || count <= 0) {
            return;
        }

        if (this.isSimpleShapeRegion || this.regionType === CARTA.RegionType.ANNULUS) {
            this.cycleSimpleShapePointSelection(direction);
            return;
        }

        if (this.selectedPointIndex < 0) {
            this.selectedPointIndex = direction > 0 ? 0 : count - 1;
            return;
        }

        this.selectedPointIndex = (this.selectedPointIndex + direction + count) % count;
    };

    private cycleSimpleShapePointSelection = (direction: 1 | -1) => {
        const selectionOrder = getSimpleShapePointSelectionOrder(!!this.activeFrame?.hasSquarePixels, this.regionType === CARTA.RegionType.ANNULUS);
        if (!selectionOrder.length) {
            return;
        }

        const selectedOrderIndex = selectionOrder.indexOf(this.selectedPointIndex);
        if (selectedOrderIndex < 0) {
            this.selectedPointIndex = direction > 0 ? selectionOrder[0] : selectionOrder[selectionOrder.length - 1];
            return;
        }

        this.selectedPointIndex = selectionOrder[(selectedOrderIndex + direction + selectionOrder.length) % selectionOrder.length];
    };

    @action moveSelectedPoint = (deltaX: number, deltaY: number) => {
        if (!this.hasSelectedPoint || this.hasSelectedRotationPoint) {
            return;
        }

        if (this.isCompassRegion) {
            this.moveSelectedCompassPoint(deltaX);
            return;
        }

        if (this.isSimpleShapeRegion) {
            this.moveSelectedSimpleShapeSide(deltaX, deltaY);
            return;
        }

        if (this.regionType === CARTA.RegionType.ANNULUS) {
            if (this.selectedPointIndex === SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX) {
                const rotation = (this.rotation * Math.PI) / 180.0;
                const localDelta = rotate2D({x: deltaX, y: deltaY}, -rotation);
                const newInnerX = Math.max(MIN_EDITED_REGION_DIMENSION, Math.min(this.size.x * 0.99, this.innerSize.x + localDelta.y));
                this.setInnerSize({x: newInnerX, y: this.innerSize.y});
                return;
            }
            this.moveSelectedSimpleShapeSide(deltaX, deltaY);
            return;
        }

        const currentPoint = this.controlPoints[this.selectedPointIndex];
        this.setControlPoint(this.selectedPointIndex, {x: currentPoint.x + deltaX, y: currentPoint.y + deltaY});
    };

    protected moveSelectedCompassPoint(deltaX: number) {
        void deltaX;
    }

    @action rotateSelectedPoint = (deltaDegrees: number) => {
        if (this.hasSelectedRotationPoint && deltaDegrees !== 0) {
            this.setRotation(this.rotation + deltaDegrees);
        }
    };

    private moveSelectedSimpleShapeSide = (deltaX: number, deltaY: number) => {
        const edit = getMovedSimpleShapeSide({
            regionType: this.regionType,
            center: this.center,
            size: this.size,
            rotation: this.rotation,
            selectedPointIndex: this.selectedPointIndex,
            delta: {x: deltaX, y: deltaY},
            textScale: this.textAnnotationScale
        });
        if (edit) {
            if (this.regionType === CARTA.RegionType.ANNULUS) {
                const ratio = this.size.y > 0 ? this.innerSize.y / this.size.y : 0.5;
                this.setAnnulusGeometry(edit.center, edit.size, {x: ratio, y: ratio});
            } else {
                this.setControlPoints([edit.center, edit.size]);
            }
        }
    };

    private get textAnnotationScale(): Point2D {
        const zoom = (this.activeFrame?.spatialReference ?? this.activeFrame)?.effectiveZoomLevel ?? {x: 1, y: 1};
        return {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y};
    }

    @action focusCenter = () => {
        if (this.activeFrame) {
            this.activeFrame.setCenter(this.center.x, this.center.y);

            const zoomFrame = this.activeFrame.spatialReference ?? this.activeFrame;
            const zoom = zoomFrame.effectiveZoomLevel;
            if (this.activeFrame.renderWidth < zoom.x * this.boundingBox.x || this.activeFrame.renderHeight < zoom.y * this.boundingBox.y) {
                const fitScale = FOCUS_REGION_RATIO * Math.min(this.activeFrame.renderWidth / (zoom.x * this.boundingBox.x), this.activeFrame.renderHeight / (zoom.y * this.boundingBox.y));
                if (zoomFrame.isAxisZoomable) {
                    zoomFrame.setAxisZoom(zoom.x * fitScale, zoom.y * fitScale);
                } else {
                    this.activeFrame.setZoom(zoom.x * fitScale);
                }
            }
        }
    };

    @action setCoordinate = (coordinate: CoordinateMode) => {
        if (coordinate) {
            this.coordinate = coordinate;
        }
    };

    // Update the region with the backend
    // TODO: Determine whether we should await when calling this function from above
    private updateRegion = async (isRequestingPreview: boolean = false) => {
        if (this.isValid) {
            if (this.regionId === CURSOR_REGION_ID) {
                AppStore.Instance.resetCursorRegionSpectralProfileProgress(this.fileId);
                this.backendService.setCursor(this.fileId, this.center.x, this.center.y);
            } else {
                try {
                    AppStore.Instance.resetRegionSpectralProfileProgress(this.regionId);
                    await this.backendService.setRegion(this.fileId, this.regionId, this, isRequestingPreview);
                    console.log("Region updated");
                } catch (err) {
                    console.error(err);
                }
            }
        }
    };

    private throttledUpdateRegion = throttle(this.updateRegion, 100);
    private lowBandWidthThrottledUpdateRegion = throttle(this.updateRegion, 200);
}
