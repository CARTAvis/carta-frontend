import * as React from "react";
import {FormGroup, InputGroup} from "@blueprintjs/core";
import type * as AST from "ast_wrapper";
import {observer} from "mobx-react";

import {CoordinateComponent, CoordNumericInput, ImageCoordNumericInput} from "components/Shared";
import {CoordinateMode, InputType} from "enums";
import {IsValidWcsPoint, Point2D, WCSPoint2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore, WCS_PRECISION} from "stores/Frame";
import {closeTo, formattedArcsec, getAnnulusInnerSize, getFormattedWCSPoint, getPixelValueFromWCS, getValueFromArcsecString, isWCSStringFormatValid, MIN_EDITED_REGION_DIMENSION} from "utilities";
import {isAnnulusRegionType} from "utilities/region/region";

@observer
export class AnnulusRegionForm extends React.Component<{region: RegionStore; frame: FrameStore; wcsInfo: AST.FrameSet | null}> {
    private static readonly RegionPixelEps = 1.0e-3;

    private formatWcsSize(size: Point2D): WCSPoint2D | null {
        const {region, frame, wcsInfo} = this.props;
        if (!wcsInfo) {
            return null;
        }
        const wcsSize = frame.getAnnulusWcsSizeInArcsec(size, region.rotation);
        if (IsValidWcsPoint(wcsSize)) {
            const x = formattedArcsec(wcsSize.x, WCS_PRECISION);
            const y = formattedArcsec(wcsSize.y, WCS_PRECISION);
            if (x && y) {
                return {x, y};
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

    private handleNameChange = ev => {
        this.props.region.setName(ev.currentTarget.value);
    };

    private handleCenterXChange = (value: number): boolean => {
        const existingValue = this.props.region.center.x;
        if (isFinite(value) && !closeTo(value, existingValue, AnnulusRegionForm.RegionPixelEps)) {
            this.props.region.setCenter({x: value, y: this.props.region.center.y});
            return true;
        }
        return false;
    };

    private handleCenterYChange = (value: number): boolean => {
        const existingValue = this.props.region.center.y;
        if (isFinite(value) && !closeTo(value, existingValue, AnnulusRegionForm.RegionPixelEps)) {
            this.props.region.setCenter({x: this.props.region.center.x, y: value});
            return true;
        }
        return false;
    };

    /** Whether the point is not the center. In a rotated image, one world coordinate can change both pixel coordinates. */
    private isAnotherCenter(point: Point2D | null | undefined): point is Point2D {
        const {center} = this.props.region;
        return !!point && isFinite(point.x) && isFinite(point.y) && !(closeTo(point.x, center.x, AnnulusRegionForm.RegionPixelEps) && closeTo(point.y, center.y, AnnulusRegionForm.RegionPixelEps));
    }

    private handleCenterWCSXChange = (wcsString: string): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeX) && this.centerWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: wcsString, y: this.centerWCS.y});
            if (this.isAnotherCenter(newPoint)) {
                this.props.region.setCenter(newPoint);
                return true;
            }
        }
        return false;
    };

    private handleCenterWCSYChange = (wcsString: string): boolean => {
        if (isWCSStringFormatValid(wcsString, AppStore.Instance.overlaySettings.numbers.formatTypeY) && this.centerWCS) {
            const newPoint = getPixelValueFromWCS(this.props.wcsInfo, {x: this.centerWCS.x, y: wcsString});
            if (this.isAnotherCenter(newPoint)) {
                this.props.region.setCenter(newPoint);
                return true;
            }
        }
        return false;
    };

    private handleAxisChange(value: number, axis: keyof Point2D, isInner: boolean): boolean {
        if (!isFinite(value) || value <= 0) {
            return false;
        }

        const region = this.props.region;
        const size = isInner ? region.innerSize : region.size;
        const newSize = {...size, [axis]: value};
        if (isInner) {
            const clampedSize = getAnnulusInnerSize(region.size, newSize, axis);
            if (closeTo(clampedSize.x, size.x, AnnulusRegionForm.RegionPixelEps) && closeTo(clampedSize.y, size.y, AnnulusRegionForm.RegionPixelEps)) {
                return false;
            }
            region.setInnerSize(newSize, false, axis);
        } else {
            const clampedValue = Math.max(MIN_EDITED_REGION_DIMENSION * 2, value);
            if (closeTo(clampedValue, size[axis], AnnulusRegionForm.RegionPixelEps)) {
                return false;
            }
            region.setSize(newSize);
        }
        return true;
    }

    private handleWcsAxisChange(wcsString: string, axis: keyof Point2D, isInner: boolean): boolean {
        const arcsecValue = getValueFromArcsecString(wcsString);
        if (arcsecValue === null) {
            return false;
        }
        const {frame, region} = this.props;
        return this.handleAxisChange(arcsecValue / frame.getAnnulusWcsAxisScale(region.rotation)[axis], axis, isInner);
    }

    private handleRotationChange = (value: number): boolean => {
        const existingValue = this.props.region.rotation;
        if (isFinite(value) && !closeTo(value, existingValue, AnnulusRegionForm.RegionPixelEps)) {
            this.props.region.setRotation(value);
            return true;
        }
        return false;
    };

    public render() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const system = overlaySettings.global.explicitSystem;
        const formatX = overlaySettings.numbers.formatTypeX;
        const formatY = overlaySettings.numbers.formatTypeY;
        /* eslint-enable @typescript-eslint/no-unused-vars */
        const isImgCoordinates = overlaySettings.isImgCoordinates;

        const region = this.props.region;
        if (!region || region.controlPoints.length < 3 || !isAnnulusRegionType(region.regionType)) {
            return null;
        }

        const centerPoint = region.center;
        const centerWCSPoint = this.centerWCS;
        const xInput = (
            <CoordNumericInput
                data-testid="annulus-center-x-input"
                coord={region.coordinate}
                inputType={InputType.XCoord}
                value={centerPoint?.x}
                onChange={this.handleCenterXChange}
                valueWcs={centerWCSPoint?.x ?? null}
                onChangeWcs={this.handleCenterWCSXChange}
                wcsDisabled={!this.props.wcsInfo || !centerWCSPoint}
            />
        );
        const yInput = (
            <CoordNumericInput
                data-testid="annulus-center-y-input"
                coord={region.coordinate}
                inputType={InputType.YCoord}
                value={centerPoint?.y}
                onChange={this.handleCenterYChange}
                valueWcs={centerWCSPoint?.y ?? null}
                onChangeWcs={this.handleCenterWCSYChange}
                wcsDisabled={!this.props.wcsInfo || !centerWCSPoint}
            />
        );
        const infoString = region.coordinate === CoordinateMode.Image ? `WCS: ${isImgCoordinates ? "-" : centerWCSPoint ? WCSPoint2D.toString(centerWCSPoint) : ""}` : `Image: ${Point2D.toString(centerPoint, "px", 3)}`;

        const outerSize = region.size;
        const outerSizeWCS = this.formatWcsSize(outerSize);
        const outerWidthInput = (
            <CoordNumericInput
                data-testid="annulus-outer-major-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={outerSize.x}
                onChange={value => this.handleAxisChange(value, "x", false)}
                valueWcs={outerSizeWCS?.x ?? null}
                onChangeWcs={value => this.handleWcsAxisChange(value, "x", false)}
                wcsDisabled={!outerSizeWCS}
                customPlaceholder="Semi-major"
            />
        );
        const outerHeightInput = (
            <CoordNumericInput
                data-testid="annulus-outer-minor-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={outerSize.y}
                onChange={value => this.handleAxisChange(value, "y", false)}
                valueWcs={outerSizeWCS?.y ?? null}
                onChangeWcs={value => this.handleWcsAxisChange(value, "y", false)}
                wcsDisabled={!outerSizeWCS}
                customPlaceholder="Semi-minor"
            />
        );
        const outerSizeInfoString =
            region.coordinate === CoordinateMode.Image
                ? `WCS (Semi-major, Semi-minor): ${isImgCoordinates ? "-" : outerSizeWCS ? WCSPoint2D.toString(outerSizeWCS, 3) : ""}`
                : `Image (Semi-major, Semi-minor): ${Point2D.toString(outerSize, "px", 3)}`;

        const innerSize = region.innerSize;
        const innerSizeWCS = this.formatWcsSize(innerSize);
        const innerWidthInput = (
            <CoordNumericInput
                data-testid="annulus-inner-major-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={innerSize.x}
                onChange={value => this.handleAxisChange(value, "x", true)}
                valueWcs={innerSizeWCS?.x ?? null}
                onChangeWcs={value => this.handleWcsAxisChange(value, "x", true)}
                wcsDisabled={!innerSizeWCS}
                customPlaceholder="Semi-major"
            />
        );
        const innerHeightInput = (
            <CoordNumericInput
                data-testid="annulus-inner-minor-input"
                coord={region.coordinate}
                inputType={InputType.Size}
                value={innerSize.y}
                onChange={value => this.handleAxisChange(value, "y", true)}
                valueWcs={innerSizeWCS?.y ?? null}
                onChangeWcs={value => this.handleWcsAxisChange(value, "y", true)}
                wcsDisabled={!innerSizeWCS}
                customPlaceholder="Semi-minor"
            />
        );
        const innerSizeInfoString =
            region.coordinate === CoordinateMode.Image
                ? `WCS (Semi-major, Semi-minor): ${isImgCoordinates ? "-" : innerSizeWCS ? WCSPoint2D.toString(innerSizeWCS, 3) : ""}`
                : `Image (Semi-major, Semi-minor): ${Point2D.toString(innerSize, "px", 3)}`;

        const pxUnit = region.coordinate === CoordinateMode.Image ? "(px)" : "";
        return (
            <div className="region-form" data-testid="annulus-region-form">
                <FormGroup label={region.isAnnotation ? "Annotation name" : "Region name"} inline={true}>
                    <InputGroup data-testid="annulus-name-input" placeholder={region.isAnnotation ? "Enter an annotation name" : "Enter a region name"} value={region.name} onChange={this.handleNameChange} />
                </FormGroup>
                <FormGroup label="Coordinate" inline={true}>
                    <CoordinateComponent data-testid="annulus-coordinate" selectedValue={region.coordinate} onChange={region.setCoordinate} disableCoordinate={!this.props.wcsInfo} />
                </FormGroup>
                <FormGroup label="Center" labelInfo={pxUnit} inline={true}>
                    {xInput}
                    {yInput}
                    <span className="info-string">{infoString}</span>
                </FormGroup>
                <FormGroup label="Outer axes" labelInfo={pxUnit} inline={true}>
                    {outerWidthInput}
                    {outerHeightInput}
                    <span className="info-string">{outerSizeInfoString}</span>
                </FormGroup>
                <FormGroup label="Inner axes" labelInfo={pxUnit} inline={true}>
                    {innerWidthInput}
                    {innerHeightInput}
                    <span className="info-string">{innerSizeInfoString}</span>
                    <span className="info-string">Inner axes keep the outer axis ratio; changing one updates the other.</span>
                </FormGroup>
                <FormGroup label="P.A." labelInfo="(deg)" inline={true}>
                    <ImageCoordNumericInput data-testid="annulus-rotation-input" value={region.rotation} onChange={this.handleRotationChange} disabled={!this.props.frame?.hasSquarePixels} customPlaceholder="P.A." />
                </FormGroup>
            </div>
        );
    }
}
