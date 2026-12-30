import * as React from "react";
import {FormGroup, InputGroup, TextArea} from "@blueprintjs/core";
import type * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {CoordinateComponent, CoordNumericInput, ImageCoordNumericInput} from "components/Shared";
import {CoordinateMode, InputType} from "enums";
import {IsValidWcsPoint, Point2D, WCSPoint2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore, type TextAnnotationStore, WCS_PRECISION} from "stores/Frame";
import {closeTo, divide2D, formattedArcsec, getFormattedWCSPoint, getPixelValueFromWCS, getValueFromArcsecString, hasPointMoved, isWCSStringFormatValid, multiply2D} from "utilities";

import "./RectangularRegionForm.scss";

@observer
export class RectangularRegionForm extends React.Component<{region: RegionStore; frame: FrameStore; wcsInfo: AST.FrameSet | null}> {
    private get textScale(): Point2D {
        const zoom = (this.props.frame.spatialReference ?? this.props.frame).effectiveZoomLevel;
        return {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y};
    }

    private getFixedScreenScale(isFixedScreenSize: boolean): Point2D {
        return isFixedScreenSize ? this.textScale : {x: 1, y: 1};
    }

    get topRightPoint(): Point2D {
        const region = this.props.region;
        if (!region || region.controlPoints.length !== 2) {
            return {x: NaN, y: NaN};
        }

        const centerPoint = region.center;
        const sizeDims = region.regionType === CARTA.RegionType.ANNTEXT ? multiply2D(region.size, this.textScale) : region.size;
        return {x: centerPoint.x + sizeDims.x / 2.0, y: centerPoint.y + sizeDims.y / 2.0};
    }

    get bottomLeftPoint(): Point2D {
        const region = this.props.region;
        if (!region || region.controlPoints.length !== 2) {
            return {x: NaN, y: NaN};
        }

        const centerPoint = region.center;
        const sizeDims = region.regionType === CARTA.RegionType.ANNTEXT ? multiply2D(region.size, this.textScale) : region.size;
        return {x: centerPoint.x - sizeDims.x / 2.0, y: centerPoint.y - sizeDims.y / 2.0};
    }

    // size determined by reference frame
    get sizeWCS(): WCSPoint2D | null {
        const region = this.props.region;
        if (!region || region.controlPoints.length !== 2 || !region.size || !this.props.frame) {
            return null;
        }
        const size = region.regionType === CARTA.RegionType.ANNTEXT ? multiply2D(region.size, this.textScale) : region.size;
        const wcsSize = this.props.frame.getWcsSizeInArcsec(size);
        if (IsValidWcsPoint(wcsSize)) {
            const formattedX = formattedArcsec(wcsSize.x, WCS_PRECISION);
            const formattedY = formattedArcsec(wcsSize.y, WCS_PRECISION);
            if (formattedX && formattedY) {
                return {x: formattedX, y: formattedY};
            }
        }
        return null;
    }

    get centerWCS(): WCSPoint2D | null {
        const region = this.props.region;
        if (!region || !this.props.wcsInfo) {
            return null;
        }
        return getFormattedWCSPoint(this.props.wcsInfo, region.center);
    }

    get topRightWCS(): WCSPoint2D | null {
        const region = this.props.region;
        if (!region || !this.props.wcsInfo) {
            return null;
        }
        return getFormattedWCSPoint(this.props.wcsInfo, this.topRightPoint);
    }

    get bottomLeftWCS(): WCSPoint2D | null {
        const region = this.props.region;
        if (!region || !this.props.wcsInfo) {
            return null;
        }
        return getFormattedWCSPoint(this.props.wcsInfo, this.bottomLeftPoint);
    }

    private static readonly RegionPixelEps = 1.0e-3;

    private handleNameChange = ev => {
        this.props.region.setName(ev.currentTarget.value);
    };

    private handleCenterXChange = (value: number): boolean => {
        const existingValue = this.props.region.center.x;
        if (isFinite(value) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            this.props.region.setCenter({x: value, y: this.props.region.center.y});
            return true;
        }
        return false;
    };

    private handleCenterYChange = (value: number): boolean => {
        const existingValue = this.props.region.center.y;
        if (isFinite(value) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            this.props.region.setCenter({x: this.props.region.center.x, y: value});
            return true;
        }
        return false;
    };

    private handleCenterWCSXChange = (wcsString: string): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeX) && this.centerWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: wcsString, y: this.centerWCS.y});
            if (newPoint && hasPointMoved(newPoint, this.props.region.center, RectangularRegionForm.RegionPixelEps)) {
                this.props.region.setCenter(newPoint);
                return true;
            }
        }
        return false;
    };

    private handleCenterWCSYChange = (wcsString: string): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeY) && this.centerWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: this.centerWCS.x, y: wcsString});
            if (newPoint && hasPointMoved(newPoint, this.props.region.center, RectangularRegionForm.RegionPixelEps)) {
                this.props.region.setCenter(newPoint);
                return true;
            }
        }
        return false;
    };

    private handleWidthChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const scale = this.getFixedScreenScale(isFixedScreenSize);
        const existingValue = this.props.region.size.x * scale.x;
        if (isFinite(value) && value > 0 && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            this.props.region.setSize({x: value / scale.x, y: this.props.region.size.y});
            return true;
        }
        return false;
    };

    private handleWidthWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        const arcsecValue = getValueFromArcsecString(wcsString);
        if (arcsecValue !== null) {
            const value = this.props.frame.getImageXValueFromArcsec(arcsecValue);
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const existingValue = this.props.region.size.x * scale.x;
            if (isFinite(value) && value > 0 && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
                this.props.region.setSize({x: value / scale.x, y: this.props.region.size.y});
                return true;
            }
        }
        return false;
    };

    private handleHeightChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const scale = this.getFixedScreenScale(isFixedScreenSize);
        const existingValue = this.props.region.size.y * scale.y;
        if (isFinite(value) && value > 0 && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            this.props.region.setSize({x: this.props.region.size.x, y: value / scale.y});
            return true;
        }
        return false;
    };

    private handleHeightWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        const arcsecValue = getValueFromArcsecString(wcsString);
        if (arcsecValue !== null) {
            const value = this.props.frame.getImageYValueFromArcsec(arcsecValue);
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const existingValue = this.props.region.size.y * scale.y;
            if (isFinite(value) && value > 0 && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
                this.props.region.setSize({x: this.props.region.size.x, y: value / scale.y});
                return true;
            }
        }
        return false;
    };

    /** Moves the bottom-left corner to a new pixel position, keeping the top-right corner fixed. */
    private moveBottomLeftCorner = (newPoint: Point2D | null, isFixedScreenSize: boolean): boolean => {
        const corner = this.bottomLeftPoint;
        if (!newPoint || !hasPointMoved(newPoint, corner, RectangularRegionForm.RegionPixelEps)) {
            return false;
        }
        const region = this.props.region;
        const scale = this.getFixedScreenScale(isFixedScreenSize);
        const sizeDims = multiply2D(region.size, scale);
        const topRight = {x: region.center.x + sizeDims.x / 2.0, y: region.center.y + sizeDims.y / 2.0};
        const newCenter = {x: (newPoint.x + topRight.x) / 2.0, y: (newPoint.y + topRight.y) / 2.0};
        const newDims = divide2D({x: Math.abs(newPoint.x - topRight.x), y: Math.abs(newPoint.y - topRight.y)}, scale);
        if (newDims.x > 0 && newDims.y > 0) {
            region.setControlPoints([newCenter, newDims]);
            return true;
        }
        return false;
    };

    /** Moves the top-right corner to a new pixel position, keeping the bottom-left corner fixed. */
    private moveTopRightCorner = (newPoint: Point2D | null, isFixedScreenSize: boolean): boolean => {
        const corner = this.topRightPoint;
        if (!newPoint || !hasPointMoved(newPoint, corner, RectangularRegionForm.RegionPixelEps)) {
            return false;
        }
        const region = this.props.region;
        const scale = this.getFixedScreenScale(isFixedScreenSize);
        const sizeDims = multiply2D(region.size, scale);
        const bottomLeft = {x: region.center.x - sizeDims.x / 2.0, y: region.center.y - sizeDims.y / 2.0};
        const newCenter = {x: (newPoint.x + bottomLeft.x) / 2.0, y: (newPoint.y + bottomLeft.y) / 2.0};
        const newDims = divide2D({x: Math.abs(newPoint.x - bottomLeft.x), y: Math.abs(newPoint.y - bottomLeft.y)}, scale);
        if (newDims.x > 0 && newDims.y > 0) {
            region.setControlPoints([newCenter, newDims]);
            return true;
        }
        return false;
    };

    private handleLeftValueChange = (value: number, existingValue: number, isFixedScreenSize: boolean = false): boolean => {
        if (isFinite(value) && isFinite(existingValue) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            const region = this.props.region;
            const centerPoint = region.center;
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const sizeDims = multiply2D(region.size, scale);
            const rightValue = centerPoint.x + sizeDims.x / 2.0;
            const newCenter = {x: (value + rightValue) / 2.0, y: centerPoint.y};
            const newDims = divide2D({x: Math.abs(value - rightValue), y: sizeDims.y}, scale);
            if (newDims.x > 0 && newDims.y > 0) {
                region.setControlPoints([newCenter, newDims]);
                return true;
            }
        }
        return false;
    };

    private handleLeftChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const existingValue = this.bottomLeftPoint.x;
        return this.handleLeftValueChange(value, existingValue, isFixedScreenSize);
    };

    private handleLeftWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeX) && this.bottomLeftWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: wcsString, y: this.bottomLeftWCS.y});
            return this.moveBottomLeftCorner(newPoint, isFixedScreenSize);
        }
        return false;
    };

    private handleBottomValueChange = (value: number, existingValue: number, isFixedScreenSize: boolean = false): boolean => {
        if (isFinite(value) && isFinite(existingValue) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            const region = this.props.region;
            const centerPoint = region.center;
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const sizeDims = multiply2D(region.size, scale);
            const topValue = centerPoint.y + sizeDims.y / 2.0;
            const newCenter = {x: centerPoint.x, y: (value + topValue) / 2.0};
            const newDims = divide2D({x: sizeDims.x, y: Math.abs(value - topValue)}, scale);
            if (newDims.x > 0 && newDims.y > 0) {
                region.setControlPoints([newCenter, newDims]);
                return true;
            }
        }
        return false;
    };

    private handleBottomChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const existingValue = this.bottomLeftPoint.y;
        return this.handleBottomValueChange(value, existingValue, isFixedScreenSize);
    };

    private handleBottomWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeY) && this.bottomLeftWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: this.bottomLeftWCS.x, y: wcsString});
            return this.moveBottomLeftCorner(newPoint, isFixedScreenSize);
        }
        return false;
    };

    private handleRightValueChange = (value: number, existingValue: number, isFixedScreenSize: boolean = false): boolean => {
        if (isFinite(value) && isFinite(existingValue) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            const region = this.props.region;
            const centerPoint = region.center;
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const sizeDims = multiply2D(region.size, scale);
            const leftValue = centerPoint.x - sizeDims.x / 2.0;
            const newCenter = {x: (value + leftValue) / 2.0, y: centerPoint.y};
            const newDims = divide2D({x: Math.abs(value - leftValue), y: sizeDims.y}, scale);
            if (newDims.x > 0 && newDims.y > 0) {
                region.setControlPoints([newCenter, newDims]);
                return true;
            }
        }
        return false;
    };

    private handleRightChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const existingValue = this.topRightPoint.x;
        return this.handleRightValueChange(value, existingValue, isFixedScreenSize);
    };

    private handleRightWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeX) && this.topRightWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: wcsString, y: this.topRightWCS.y});
            return this.moveTopRightCorner(newPoint, isFixedScreenSize);
        }
        return false;
    };

    private handleTopValueChange = (value: number, existingValue: number, isFixedScreenSize: boolean = false): boolean => {
        if (isFinite(value) && isFinite(existingValue) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            const region = this.props.region;
            const centerPoint = region.center;
            const scale = this.getFixedScreenScale(isFixedScreenSize);
            const sizeDims = multiply2D(region.size, scale);
            const bottomValue = centerPoint.y - sizeDims.y / 2.0;
            const newCenter = {x: centerPoint.x, y: (value + bottomValue) / 2.0};
            const newDims = divide2D({x: sizeDims.x, y: Math.abs(value - bottomValue)}, scale);
            if (newDims.x > 0 && newDims.y > 0) {
                region.setControlPoints([newCenter, newDims]);
                return true;
            }
        }
        return false;
    };

    private handleTopChange = (value: number, isFixedScreenSize: boolean = false): boolean => {
        const existingValue = this.topRightPoint.y;
        return this.handleTopValueChange(value, existingValue, isFixedScreenSize);
    };

    private handleTopWCSChange = (wcsString: string, isFixedScreenSize: boolean = false): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeY) && this.topRightWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: this.topRightWCS.x, y: wcsString});
            return this.moveTopRightCorner(newPoint, isFixedScreenSize);
        }
        return false;
    };

    private handleRotationChange = (value: number): boolean => {
        const existingValue = this.props.region.rotation;
        if (isFinite(value) && !closeTo(value, existingValue, RectangularRegionForm.RegionPixelEps)) {
            this.props.region.setRotation(value);
            return true;
        }
        return false;
    };

    public render() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        // dummy variables related to wcs to trigger re-render
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const system = overlaySettings.global.explicitSystem;
        const formatX = overlaySettings.numbers.formatTypeX;
        const formatY = overlaySettings.numbers.formatTypeY;
        /* eslint-enable @typescript-eslint/no-unused-vars */
        const isImgCoordinates = overlaySettings.isImgCoordinates;

        const region = this.props.region;
        const isTextAnnotation = region.regionType === CARTA.RegionType.ANNTEXT;
        if (!region || region.controlPoints.length !== 2 || (region.regionType !== CARTA.RegionType.RECTANGLE && region.regionType !== CARTA.RegionType.ANNRECTANGLE && region.regionType !== CARTA.RegionType.ANNTEXT)) {
            return null;
        }

        // center
        const centerPoint = region.center;
        const centerWCSPoint = this.centerWCS;
        const centerInputX = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-center-x-input"
                coord={region.coordinate}
                inputType={InputType.XCoord}
                value={centerPoint?.x}
                onChange={this.handleCenterXChange}
                valueWcs={centerWCSPoint?.x ?? null}
                onChangeWcs={this.handleCenterWCSXChange}
                wcsDisabled={!this.props.wcsInfo || !centerWCSPoint}
            />
        );
        const centerInputY = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-center-y-input"
                coord={region.coordinate}
                inputType={InputType.YCoord}
                value={centerPoint?.y}
                onChange={this.handleCenterYChange}
                valueWcs={centerWCSPoint?.y ?? null}
                onChangeWcs={this.handleCenterWCSYChange}
                wcsDisabled={!this.props.wcsInfo || !centerWCSPoint}
            />
        );
        const centerInfoString = region.coordinate === CoordinateMode.Image ? `WCS: ${isImgCoordinates ? "-" : centerWCSPoint ? WCSPoint2D.toString(centerWCSPoint) : ""}` : `Image: ${Point2D.toString(centerPoint, "px", 3)}`;

        const isRotated = Math.abs(region.rotation) > 1e-3;
        // bottom left
        const bottomLeftPoint = this.bottomLeftPoint;
        const bottomLeftWCSPoint = this.bottomLeftWCS;
        const bottomLeftInputX = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-bottom-left-x-input"
                coord={region.coordinate}
                inputType={InputType.XCoord}
                value={bottomLeftPoint?.x}
                onChange={(value: number) => this.handleLeftChange(value, isTextAnnotation)}
                valueWcs={bottomLeftWCSPoint?.x ?? null}
                onChangeWcs={(wcsValue: string) => this.handleLeftWCSChange(wcsValue, isTextAnnotation)}
                disabled={isRotated}
                wcsDisabled={!this.props.wcsInfo || !bottomLeftWCSPoint || isRotated}
            />
        );
        const bottomLeftInputY = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-bottom-left-y-input"
                coord={region.coordinate}
                inputType={InputType.YCoord}
                value={bottomLeftPoint?.y}
                onChange={(value: number) => this.handleBottomChange(value, isTextAnnotation)}
                valueWcs={bottomLeftWCSPoint?.y ?? null}
                onChangeWcs={(wcsValue: string) => this.handleBottomWCSChange(wcsValue, isTextAnnotation)}
                disabled={isRotated}
                wcsDisabled={!this.props.wcsInfo || !bottomLeftWCSPoint || isRotated}
            />
        );
        const bottomLeftInfoString =
            region.coordinate === CoordinateMode.Image ? `WCS: ${isImgCoordinates ? "-" : bottomLeftWCSPoint ? WCSPoint2D.toString(bottomLeftWCSPoint) : ""}` : `Image: ${Point2D.toString(this.bottomLeftPoint, "px", 3)}`;

        // top right
        const topRightPoint = this.topRightPoint;
        const topRightWCSPoint = this.topRightWCS;
        const topRightInputX = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-top-right-x-input"
                coord={region.coordinate}
                inputType={InputType.XCoord}
                value={topRightPoint?.x}
                onChange={(value: number) => this.handleRightChange(value, isTextAnnotation)}
                valueWcs={topRightWCSPoint?.x ?? null}
                onChangeWcs={(wcsValue: string) => this.handleRightWCSChange(wcsValue, isTextAnnotation)}
                disabled={isRotated}
                wcsDisabled={!this.props.wcsInfo || !topRightWCSPoint || isRotated}
            />
        );
        const topRightInputY = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-top-right-y-input"
                coord={region.coordinate}
                inputType={InputType.YCoord}
                value={topRightPoint?.y}
                onChange={(value: number) => this.handleTopChange(value, isTextAnnotation)}
                valueWcs={topRightWCSPoint?.y ?? null}
                onChangeWcs={(wcsValue: string) => this.handleTopWCSChange(wcsValue, isTextAnnotation)}
                disabled={isRotated}
                wcsDisabled={!this.props.wcsInfo || !topRightWCSPoint || isRotated}
            />
        );
        const topRightInfoString = region.coordinate === CoordinateMode.Image ? `WCS: ${isImgCoordinates ? "-" : topRightWCSPoint ? WCSPoint2D.toString(topRightWCSPoint) : ""}` : `Image: ${Point2D.toString(this.topRightPoint, "px", 3)}`;

        // size
        const size = isTextAnnotation ? multiply2D(region.size, this.textScale) : region.size;
        const sizeWCS = this.sizeWCS;
        const sizeWidthInput = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-width-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={size.x}
                onChange={(value: number) => this.handleWidthChange(value, isTextAnnotation)}
                valueWcs={sizeWCS?.x ?? null}
                onChangeWcs={(wcsValue: string) => this.handleWidthWCSChange(wcsValue, isTextAnnotation)}
                wcsDisabled={!this.props.wcsInfo}
                customPlaceholder="Width"
            />
        );
        const sizeHeightInput = (
            <CoordNumericInput
                data-testid="region-dialog-rectangular-height-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={size.y}
                onChange={(value: number) => this.handleHeightChange(value, isTextAnnotation)}
                valueWcs={sizeWCS?.y ?? null}
                onChangeWcs={(wcsValue: string) => this.handleHeightWCSChange(wcsValue, isTextAnnotation)}
                wcsDisabled={!this.props.wcsInfo}
                customPlaceholder="Height"
            />
        );
        const sizeInfoString = region.coordinate === CoordinateMode.Image ? `WCS: ${isImgCoordinates ? "-" : this.sizeWCS ? WCSPoint2D.toString(this.sizeWCS, 3) : ""}` : `Image: ${Point2D.toString(size, "px", 3)}`;
        const pxUnit = region.coordinate === CoordinateMode.Image ? "(px)" : "";

        return (
            <div className="region-form" data-testid="region-dialog-rectangular-form">
                <FormGroup label={region.isAnnotation ? "Annotation name" : "Region name"} inline={true}>
                    <InputGroup data-testid="region-dialog-rectangular-name-input" placeholder={region.isAnnotation ? "Enter an annotation name" : "Enter a region name"} value={region.name} onChange={this.handleNameChange} />
                </FormGroup>
                {region.regionType === CARTA.RegionType.ANNTEXT && (
                    <FormGroup className="ann-text-input" label="Text" inline={true}>
                        <TextArea
                            data-testid="region-dialog-rectangular-text-input"
                            placeholder="Enter text annotation"
                            value={(region as TextAnnotationStore).text}
                            onChange={event => (region as TextAnnotationStore).setText(event.currentTarget.value)}
                        />
                    </FormGroup>
                )}
                <FormGroup label="Coordinate" inline={true}>
                    <CoordinateComponent data-testid="region-dialog-rectangular-coordinate" selectedValue={region.coordinate} onChange={region.setCoordinate} disableCoordinate={!this.props.wcsInfo} />
                </FormGroup>
                <FormGroup label="Center" labelInfo={pxUnit} inline={true}>
                    {centerInputX}
                    {centerInputY}
                    <span className="info-string">{centerInfoString}</span>
                </FormGroup>
                <FormGroup label="Size" labelInfo={pxUnit} inline={true}>
                    {sizeWidthInput}
                    {sizeHeightInput}
                    <span className="info-string">{sizeInfoString}</span>
                </FormGroup>
                <FormGroup label="Bottom-left" labelInfo={pxUnit} inline={true}>
                    {bottomLeftInputX}
                    {bottomLeftInputY}
                    <span className="info-string">{bottomLeftInfoString}</span>
                </FormGroup>
                <FormGroup label="Top-right" labelInfo={pxUnit} inline={true}>
                    {topRightInputX}
                    {topRightInputY}
                    <span className="info-string">{topRightInfoString}</span>
                </FormGroup>
                <FormGroup label="P.A." labelInfo="(deg)" inline={true}>
                    <ImageCoordNumericInput data-testid="region-dialog-rectangular-rotation-input" value={region.rotation} onChange={this.handleRotationChange} disabled={!this.props.frame?.hasSquarePixels} customPlaceholder="P.A." />
                </FormGroup>
            </div>
        );
    }
}
