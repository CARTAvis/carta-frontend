import {Colors} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {action, makeObservable, observable} from "mobx";

import {Font, FontStyle} from "enums";
import {type Point2D} from "models";
import {type FrameStore} from "stores/Frame";
import {getPixelSizes, isAstBad, isAstBadPoint, MIN_EDITED_REGION_DIMENSION, transformPoint} from "utilities";
import {DEFAULT_CROSSHAIR_GAP, isCrosshair, pointWidthFor} from "utilities/region/pointShapes";

import {getUniqueTimestamp, RegionStore} from "./Region/RegionStore";

const NUMBER_OF_POINT_TRANSFORMED = 201;

/** Splits a list of x and y values into points that AST could convert. A path can leave the sky partway. */
function getValidPath(values: ArrayLike<number>, shouldStopAtBadPoint: boolean): number[] {
    const path: number[] = [];
    for (let i = 0; i + 1 < values.length; i += 2) {
        if (!isAstBad(values[i]) && !isAstBad(values[i + 1])) {
            path.push(values[i], values[i + 1]);
        } else if (shouldStopAtBadPoint) {
            break;
        }
    }
    return path;
}

export class PointAnnotationStore extends RegionStore {
    @observable pointShape: CARTA.PointAnnotationShape = CARTA.PointAnnotationShape.SQUARE;
    @observable pointWidth: number = 6;
    /** The space in the middle of a crosshair, in percent of its width */
    @observable pointGap: number = DEFAULT_CROSSHAIR_GAP;

    constructor(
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
        super(fileId, activeFrame, controlPoints, regionType, regionId, rotation, name, color, lineWidth, dashLength);
        this.modifiedTimestamp = getUniqueTimestamp();
        makeObservable(this);
    }

    @action setPointShape = (pointShape: CARTA.PointAnnotationShape) => {
        this.pointShape = pointShape;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    /**
     * Changes the shape, and also the size if only one of the two shapes is a crosshair, because these have other sizes.
     *
     * @param preferred - the shape and the size that the user prefers.
     */
    @action changePointShape = (shape: CARTA.PointAnnotationShape, {pointAnnotationShape, pointAnnotationWidth}: {pointAnnotationShape: CARTA.PointAnnotationShape; pointAnnotationWidth: number}) => {
        if (isCrosshair(shape) !== isCrosshair(this.pointShape)) {
            this.setPointWidth(pointWidthFor(shape, {shape: pointAnnotationShape, width: pointAnnotationWidth}));
        }
        this.setPointShape(shape);
    };

    @action setPointWidth = (width: number) => {
        this.pointWidth = width;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setPointGap = (gap: number) => {
        this.pointGap = gap;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    public getAnnotationStyles = () => {
        return {
            pointShape: this.pointShape,
            pointWidth: this.pointWidth,
            ...(isCrosshair(this.pointShape) ? {pointGap: this.pointGap} : {})
        };
    };

    public getAnnotationStylesForExport = () => {
        return this.getAnnotationStyles();
    };

    public initializeStyles = (annotationStyles: {pointShape: CARTA.PointAnnotationShape; pointWidth: number; pointGap?: number}) => {
        this.setPointShape(annotationStyles.pointShape);
        this.setPointWidth(annotationStyles.pointWidth);
        this.setPointGap(annotationStyles.pointGap || DEFAULT_CROSSHAIR_GAP);
    };
}

export class TextAnnotationStore extends RegionStore {
    @observable text: string = "Double click to edit text";
    @observable fontSize: number = 20;
    @observable fontStyle: FontStyle = FontStyle.NORMAL;
    @observable font: Font = Font.HELVETICA;
    @observable position: CARTA.TextAnnotationPosition = CARTA.TextAnnotationPosition.CENTER;

    constructor(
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
        super(fileId, activeFrame, controlPoints, regionType, regionId, rotation, name, color, lineWidth, dashLength);
        this.modifiedTimestamp = getUniqueTimestamp();
        makeObservable(this);
    }

    @action setText = (text: string) => {
        this.text = text;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFontSize = (fontSize: number) => {
        this.fontSize = fontSize;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFontStyle = (fontStyle: string) => {
        switch (fontStyle) {
            case "bold":
                this.fontStyle = FontStyle.BOLD;
                break;
            case "italic":
                this.fontStyle = FontStyle.ITALIC;
                break;
            case "bold_italic":
                this.fontStyle = FontStyle.BOLD_ITALIC;
                break;
            default:
                this.fontStyle = fontStyle as FontStyle;
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFont = (font: Font) => {
        this.font = font;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setPosition = (position: CARTA.TextAnnotationPosition) => {
        this.position = position;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    public getAnnotationStyles = () => {
        return {
            textLabel0: this.text,
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            textPosition: this.position
        };
    };

    public getAnnotationStylesForExport = () => {
        return {
            textLabel0: this.text,
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            textPosition: this.position
        };
    };

    public initializeStyles = (annotationStyles: {textLabel0: string; fontSize: number; fontStyle: FontStyle; font: Font; textPosition: CARTA.TextAnnotationPosition}) => {
        this.setText(annotationStyles.textLabel0 ?? this.text);
        this.setFontSize(annotationStyles.fontSize || this.fontSize);
        this.setFontStyle(annotationStyles.fontStyle || this.fontStyle);
        this.setFont(annotationStyles.font || this.font);
        this.setPosition(annotationStyles.textPosition || this.position);
    };
}

export class VectorAnnotationStore extends RegionStore {
    @observable pointerWidth: number = 10;
    @observable pointerLength: number = 10;

    constructor(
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
        super(fileId, activeFrame, controlPoints, regionType, regionId, rotation, name, color, lineWidth, dashLength);
        makeObservable(this);
        this.modifiedTimestamp = getUniqueTimestamp();
    }

    @action setPointerWidth = (pointerWidth: number) => {
        this.pointerWidth = pointerWidth;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setPointerLength = (pointerLength: number) => {
        this.pointerLength = pointerLength;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    public getAnnotationStyles = () => {
        return {
            pointerWidth: this.pointerWidth,
            pointerLength: this.pointerLength
        };
    };

    public initializeStyles = (annotationStyles: {pointerWidth: number; pointerLength: number}) => {
        this.setPointerWidth(annotationStyles.pointerWidth ?? this.pointerWidth);
        this.setPointerLength(annotationStyles.pointerLength ?? this.pointerLength);
    };
}

/**
 * Returns the annotation styles of a region from a workspace, ready to restore. For a compass, leaves out the label offsets.
 * The label offsets that a workspace saves for a compass are not offsets from the default places. CARTA did not use them
 * when it opened a workspace. Leaving them out puts the labels at their default places, as before.
 */
export function getWorkspaceAnnotationStyles(regionType: CARTA.RegionType, annotationStyles: any): any {
    if (regionType === CARTA.RegionType.ANNCOMPASS && annotationStyles) {
        return _.omit(annotationStyles, ["northTextOffset", "eastTextOffset"]);
    }
    return annotationStyles;
}

export class CompassAnnotationStore extends RegionStore {
    @observable length: number = 100;
    @observable northLabel: string = "N";
    @observable eastLabel: string = "E";
    @observable fontSize: number = 20;
    @observable fontStyle: FontStyle = FontStyle.NORMAL;
    @observable font: Font = Font.HELVETICA;
    @observable pointerWidth: number = 10;
    @observable pointerLength: number = 10;
    /**
     * The offsets of the north and east labels from their default places, in pixels. The compass component works out the default places from the size of the labels.
     * A positive x moves a label left, and a positive y moves it up.
     */
    @observable northTextOffset: Point2D = {x: 0, y: 0};
    @observable eastTextOffset: Point2D = {x: 0, y: 0};
    @observable hasNorthArrowhead: boolean = true;
    @observable hasEastArrowhead: boolean = true;

    constructor(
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
        super(fileId, activeFrame, controlPoints, regionType, regionId, rotation, name, color, lineWidth, dashLength);
        this.modifiedTimestamp = getUniqueTimestamp();
        this.setLength(controlPoints[1].x, true);
        makeObservable(this);
    }

    @action setLabel = (label: string, isNorth: boolean) => {
        if (isNorth) {
            this.northLabel = label;
        } else {
            this.eastLabel = label;
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFontSize = (fontSize: number) => {
        this.fontSize = fontSize;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFontStyle = (fontStyle: string) => {
        switch (fontStyle) {
            case "bold":
                this.fontStyle = FontStyle.BOLD;
                break;
            case "italic":
                this.fontStyle = FontStyle.ITALIC;
                break;
            case "bold_italic":
                this.fontStyle = FontStyle.BOLD_ITALIC;
                break;
            default:
                this.fontStyle = fontStyle as FontStyle;
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFont = (font: Font) => {
        this.font = font;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setPointerWidth = (width: number) => {
        this.pointerWidth = width;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setPointerLength = (length: number) => {
        this.pointerLength = length;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    /** Sets the length of both arrows. The backend only accepts a positive length. */
    @action setLength = (length: number, shouldSkipUpdate: boolean = false) => {
        if (!isFinite(length)) {
            return;
        }
        this.length = Math.max(MIN_EDITED_REGION_DIMENSION, Math.abs(length));
        this.setControlPoint(1, {x: this.length, y: this.length}, shouldSkipUpdate);
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    protected override moveSelectedCompassPoint(deltaX: number) {
        if (deltaX !== 0) {
            this.setLength(Math.max(MIN_EDITED_REGION_DIMENSION, this.length + deltaX));
        }
    }

    @action setNorthTextOffset = (offset: number, isX: boolean) => {
        if (isX) {
            this.northTextOffset = {...this.northTextOffset, x: offset};
        } else {
            this.northTextOffset = {...this.northTextOffset, y: offset};
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setEastTextOffset = (offset: number, isX: boolean) => {
        if (isX) {
            this.eastTextOffset = {...this.eastTextOffset, x: offset};
        } else {
            this.eastTextOffset = {...this.eastTextOffset, y: offset};
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setNorthArrowhead = (hasNorthArrowhead: boolean) => {
        this.hasNorthArrowhead = hasNorthArrowhead;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setEastArrowhead = (hasEastArrowhead: boolean) => {
        this.hasEastArrowhead = hasEastArrowhead;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    /** Returns the paths of the arrows. They are empty when the origin has no world coordinate, such as outside the sky. */
    public getCompassApproximation(wcsInfo: AST.FrameSet | null, isSpatiallyMatched?: boolean, spatialTransform?: AST.Mapping): {northApproximatePoints: number[]; eastApproximatePoints: number[]} {
        const originPoint = isSpatiallyMatched && spatialTransform ? transformPoint(spatialTransform, this.controlPoints[0], false) : this.controlPoints[0];

        // Early return for invalid WCS or an origin outside the sky - rendering component handles this case separately
        if (!wcsInfo || !this.activeFrame.isValidWcs || isAstBadPoint(originPoint)) {
            return {northApproximatePoints: [], eastApproximatePoints: []};
        }

        const frameView = this.activeFrame.requiredFrameViewForRegionRender;
        const top = frameView.yMax;
        const bottom = frameView.yMin;
        const left = frameView.xMin;
        const right = frameView.xMax;
        const width = right - left;
        const height = top - bottom;
        const transformed = AST.transformPoint(wcsInfo, originPoint.x, originPoint.y);
        if (isAstBadPoint(transformed)) {
            return {northApproximatePoints: [], eastApproximatePoints: []};
        }

        const pixelSizeArcsec = getPixelSizes(this.activeFrame);
        const xPixelSizeRad = ((pixelSizeArcsec.x / 3600) * Math.PI) / 180;
        const yPixelSizeRad = ((pixelSizeArcsec.y / 3600) * Math.PI) / 180;
        const angularWidth = Math.abs(xPixelSizeRad * width);
        const angularHeight = Math.abs(yPixelSizeRad * height);

        const {dirX, dirY} = this.activeFrame;
        // The same longitudes are closer together near a pole. A whole turn is the longest way.
        const longitudeWidth = Math.min(angularWidth / Math.cos(dirY === 1 ? transformed.x : transformed.y), 2 * Math.PI);
        const eastApproximatePoints = AST.getAxisPointArray(wcsInfo, NUMBER_OF_POINT_TRANSFORMED, dirX, transformed.x, transformed.y, longitudeWidth);
        const northApproximatePoints = AST.getAxisPointArray(wcsInfo, NUMBER_OF_POINT_TRANSFORMED, dirY, transformed.x, transformed.y, angularHeight);
        return {northApproximatePoints: getValidPath(northApproximatePoints, true), eastApproximatePoints: getValidPath(eastApproximatePoints, true)};
    }

    public getAnnotationStyles = () => {
        return {
            textLabel0: this.northLabel,
            textLabel1: this.eastLabel,
            isNorthArrow: this.hasNorthArrowhead,
            isEastArrow: this.hasEastArrowhead,
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            northTextOffset: this.northTextOffset,
            eastTextOffset: this.eastTextOffset,
            pointerWidth: this.pointerWidth,
            pointerLength: this.pointerLength,
            length: this.length
        };
    };

    public getAnnotationStylesForExport = () => {
        return {
            textLabel0: this.northLabel,
            textLabel1: this.eastLabel,
            isNorthArrow: this.hasNorthArrowhead,
            isEastArrow: this.hasEastArrowhead,
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            coordinateSystem: "PIXEL"
        };
    };

    public initializeStyles = (annotationStyles: {
        textLabel0: string;
        textLabel1: string;
        fontSize: number;
        fontStyle: FontStyle;
        font: Font;
        pointerWidth: number;
        pointerLength: number;
        length: number;
        northTextOffset: Point2D;
        eastTextOffset: Point2D;
        isNorthArrow: boolean;
        isEastArrow: boolean;
    }) => {
        this.setLabel(annotationStyles.textLabel0 ?? this.northLabel, true);
        this.setLabel(annotationStyles.textLabel1 ?? this.eastLabel, false);
        this.setFontSize(annotationStyles.fontSize ?? this.fontSize);
        this.setFontStyle(annotationStyles.fontStyle ?? this.fontStyle);
        this.setFont(annotationStyles.font ?? this.font);
        this.setPointerWidth(annotationStyles.pointerWidth ?? this.pointerWidth);
        this.setPointerLength(annotationStyles.pointerLength ?? this.pointerLength);
        this.setLength(annotationStyles.length ?? this.length, true);
        this.setNorthTextOffset(annotationStyles.northTextOffset?.x ?? this.northTextOffset.x, true);
        this.setNorthTextOffset(annotationStyles.northTextOffset?.y ?? this.northTextOffset.y, false);
        this.setEastTextOffset(annotationStyles.eastTextOffset?.x ?? this.eastTextOffset.x, true);
        this.setEastTextOffset(annotationStyles.eastTextOffset?.y ?? this.eastTextOffset.y, false);
        this.setNorthArrowhead(annotationStyles.isNorthArrow ?? this.hasNorthArrowhead);
        this.setEastArrowhead(annotationStyles.isEastArrow ?? this.hasEastArrowhead);
    };
}

export class RulerAnnotationStore extends RegionStore {
    @observable fontSize: number = 13;
    @observable fontStyle: FontStyle = FontStyle.NORMAL;
    @observable font: Font = Font.HELVETICA;
    @observable decimals: number = 6;
    @observable isAuxiliaryLineVisible: boolean = true;
    @observable auxiliaryLineDashLength: number = 0;
    @observable isAuxiliaryTextVisible: boolean = true;
    @observable textOffset: Point2D = {x: 0, y: 0};
    @observable xTextOffset: Point2D = {x: 0, y: 0};
    @observable yTextOffset: Point2D = {x: 0, y: 0};

    constructor(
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
        super(fileId, activeFrame, controlPoints, regionType, regionId, rotation, name, color, lineWidth, dashLength);
        this.modifiedTimestamp = getUniqueTimestamp();
        makeObservable(this);
    }

    @action setFontSize = (fontSize: number) => {
        this.fontSize = fontSize;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFontStyle = (fontStyle: string) => {
        switch (fontStyle) {
            case "bold":
                this.fontStyle = FontStyle.BOLD;
                break;
            case "italic":
                this.fontStyle = FontStyle.ITALIC;
                break;
            case "bold_italic":
                this.fontStyle = FontStyle.BOLD_ITALIC;
                break;
            default:
                this.fontStyle = fontStyle as FontStyle;
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setFont = (font: Font) => {
        this.font = font;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setDecimals = (decimals: number) => {
        this.decimals = decimals;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setAuxiliaryLineVisible = (isVisible: boolean) => {
        this.isAuxiliaryLineVisible = isVisible;
        if (!isVisible) {
            this.setAuxiliaryTextVisible(false);
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setAuxiliaryLineDashLength = (length: number) => {
        this.auxiliaryLineDashLength = length;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setAuxiliaryTextVisible = (isVisible: boolean) => {
        this.isAuxiliaryTextVisible = isVisible;
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setTextOffset = (offset: number, isX: boolean) => {
        if (isX) {
            this.textOffset = {...this.textOffset, x: offset};
        } else {
            this.textOffset = {...this.textOffset, y: offset};
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setXTextOffset = (offset: number, isX: boolean) => {
        if (isX) {
            this.xTextOffset = {...this.xTextOffset, x: offset};
        } else {
            this.xTextOffset = {...this.xTextOffset, y: offset};
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    @action setYTextOffset = (offset: number, isX: boolean) => {
        if (isX) {
            this.yTextOffset = {...this.yTextOffset, x: offset};
        } else {
            this.yTextOffset = {...this.yTextOffset, y: offset};
        }
        this.modifiedTimestamp = getUniqueTimestamp();
    };

    /**
     * Returns the paths of the ruler and its auxiliary lines. They are empty when an end has no world coordinate, such as
     * outside the sky. The auxiliary lines are also empty when only their corner is outside the sky.
     */
    public getCurveApproximation(wcsInfo: AST.FrameSet | null, mapping?: AST.Mapping): {xApproximatePoints: number[]; yApproximatePoints: number[]; hypotenuseApproximatePoints: number[]; corner: Point2D} {
        const emptyCurves = {xApproximatePoints: [], yApproximatePoints: [], hypotenuseApproximatePoints: [], corner: {x: NaN, y: NaN}};
        if (!wcsInfo) {
            return emptyCurves;
        }

        const xIn = new Float64Array(2);
        const yIn = new Float64Array(2);

        // If matched, transform image coordinate of reference image to matched image using Mapping
        const imagePointStart = mapping ? transformPoint(mapping, this.controlPoints[0], false) : this.controlPoints[0];
        const imagePointFinish = mapping ? transformPoint(mapping, this.controlPoints[1], false) : this.controlPoints[1];
        if (isAstBadPoint(imagePointStart) || isAstBadPoint(imagePointFinish)) {
            return {xApproximatePoints: [], yApproximatePoints: [], hypotenuseApproximatePoints: [], corner: {x: NaN, y: NaN}};
        }
        xIn[0] = imagePointStart.x;
        xIn[1] = imagePointFinish.x;
        yIn[0] = imagePointStart.y;
        yIn[1] = imagePointFinish.y;

        const transformed = AST.transformPointArrays(wcsInfo, xIn, yIn);

        const startX = transformed.x[0];
        const finishX = transformed.x[1];
        const cornerX = transformed.x[1];
        const startY = transformed.y[0];
        const finishY = transformed.y[1];
        const cornerY = transformed.y[0];

        const corner = {x: cornerX, y: cornerY};
        const start = {x: startX, y: startY};
        const finish = {x: finishX, y: finishY};
        if (isAstBadPoint(start) || isAstBadPoint(finish)) {
            return emptyCurves;
        }

        const hypotenuseApproximatePoints = getValidPath(AST.getGeodesicPointArray(wcsInfo, NUMBER_OF_POINT_TRANSFORMED, start, finish), false);
        const cornerPixel = transformPoint(wcsInfo, corner, false);
        if (isAstBadPoint(cornerPixel)) {
            return {xApproximatePoints: [], yApproximatePoints: [], hypotenuseApproximatePoints, corner: {x: NaN, y: NaN}};
        }

        const xApproximatePoints = getValidPath(AST.getGeodesicPointArray(wcsInfo, NUMBER_OF_POINT_TRANSFORMED, corner, start), false);
        const yApproximatePoints = getValidPath(AST.getGeodesicPointArray(wcsInfo, NUMBER_OF_POINT_TRANSFORMED, finish, corner), false);

        return {xApproximatePoints, yApproximatePoints, hypotenuseApproximatePoints, corner: cornerPixel};
    }

    public getAnnotationStyles = () => {
        return {
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            auxiliaryLineVisible: this.isAuxiliaryLineVisible,
            auxiliaryLineDashLength: this.auxiliaryLineDashLength,
            auxiliaryTextVisible: this.isAuxiliaryTextVisible,
            decimals: this.decimals,
            textOffset: this.textOffset,
            xTextOffset: this.xTextOffset,
            yTextOffset: this.yTextOffset
        };
    };

    public getAnnotationStylesForExport = () => {
        return {
            fontSize: this.fontSize,
            fontStyle: this.fontStyle,
            font: this.font,
            coordinateSystem: "PIXEL"
        };
    };

    public initializeStyles = (annotationStyles: {
        fontSize: number;
        fontStyle: FontStyle;
        font: Font;
        auxiliaryLineVisible: boolean;
        auxiliaryLineDashLength: number;
        auxiliaryTextVisible: boolean;
        decimals?: number;
        textOffset: Point2D;
        xTextOffset: Point2D;
        yTextOffset: Point2D;
    }) => {
        this.setFontSize(annotationStyles.fontSize ?? this.fontSize);
        this.setFontStyle(annotationStyles.fontStyle ?? this.fontStyle);
        this.setFont(annotationStyles.font ?? this.font);
        this.setAuxiliaryLineVisible(annotationStyles.auxiliaryLineVisible ?? this.isAuxiliaryLineVisible);
        this.setAuxiliaryLineDashLength(annotationStyles.auxiliaryLineDashLength ?? this.auxiliaryLineDashLength);
        this.setAuxiliaryTextVisible(annotationStyles.auxiliaryTextVisible ?? this.isAuxiliaryTextVisible);
        if (Number.isInteger(annotationStyles.decimals) && (annotationStyles.decimals as number) >= 0 && (annotationStyles.decimals as number) <= 6) {
            this.setDecimals(annotationStyles.decimals as number);
        }
        this.setTextOffset(annotationStyles.textOffset?.x ?? this.textOffset.x, true);
        this.setTextOffset(annotationStyles.textOffset?.y ?? this.textOffset.y, false);
        this.setXTextOffset(annotationStyles.xTextOffset?.x ?? this.xTextOffset.x, true);
        this.setXTextOffset(annotationStyles.xTextOffset?.y ?? this.xTextOffset.y, false);
        this.setYTextOffset(annotationStyles.yTextOffset?.x ?? this.yTextOffset.x, true);
        this.setYTextOffset(annotationStyles.yTextOffset?.y ?? this.yTextOffset.y, false);
    };
}
