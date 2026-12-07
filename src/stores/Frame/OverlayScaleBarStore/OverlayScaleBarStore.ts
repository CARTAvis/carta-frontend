import {action, computed, makeObservable, observable} from "mobx";

import {BeamOverlayMode, DistanceUnit, type ScaleBarCorner, ScaleBarLengthMode, ScaleBarUnit} from "enums";
import {PreferenceStore} from "stores";
import {distanceToParsec, formatScaleBarLabel, getAutoScaleBarLength, isAngularScaleBarUnit, scaleBarLengthToArcsec} from "utilities";

/** The fraction of the panel width that an automatic scale bar spans at most. */
export const AUTO_SCALE_BAR_WIDTH_FRACTION = 0.2;

export interface ScaleBarLength {
    length: number;
    unit: ScaleBarUnit;
    arcsec: number;
}

/** Settings of the scale bar of one image. */
export class OverlayScaleBarStore {
    @observable isVisible: boolean;
    @observable lengthMode: ScaleBarLengthMode = ScaleBarLengthMode.Auto;
    /** The length in `unit`. It is used in the fixed length mode. */
    @observable length: number = 1;
    /** The unit of a fixed length. In the automatic mode, it picks angular or physical units. */
    @observable unit: ScaleBarUnit = ScaleBarUnit.Arcsec;
    /** The distance to the source, in `distanceUnit`. Physical units need it. */
    @observable distance: number | undefined = undefined;
    @observable distanceUnit: DistanceUnit = DistanceUnit.Parsec;
    @observable isLabelVisible: boolean = true;
    /** The label text. If it is empty, the label is the length with its unit. */
    @observable customLabel: string = "";
    @observable corner: ScaleBarCorner;
    /** The shift from the corner toward the center of the panel, in screen pixels. */
    @observable shiftX: number = 0;
    @observable shiftY: number = 0;
    @observable color: string;
    @observable width: number;
    @observable fontSize: number;
    @observable channelMapMode: BeamOverlayMode = BeamOverlayMode.BottomLeft;

    constructor() {
        const preference = PreferenceStore.Instance;
        this.isVisible = preference.isScaleBarVisible;
        this.color = preference.scaleBarColor;
        this.width = preference.scaleBarWidth;
        this.fontSize = preference.scaleBarFontSize;
        this.corner = preference.scaleBarCorner;
        makeObservable(this);
    }

    @computed get distancePc(): number | undefined {
        return distanceToParsec(this.distance, this.distanceUnit);
    }

    @computed get isPhysicalUnit(): boolean {
        return !isAngularScaleBarUnit(this.unit);
    }

    /** Whether a physical unit is chosen without a valid distance. */
    @computed get isDistanceMissing(): boolean {
        return this.isPhysicalUnit && this.distancePc === undefined;
    }

    /**
     * Returns the length to draw, or undefined if there is none.
     * @param maxArcsec - The angle that an automatic scale bar spans at most.
     */
    getLength(maxArcsec: number): ScaleBarLength | undefined {
        if (this.lengthMode === ScaleBarLengthMode.Auto) {
            const auto = getAutoScaleBarLength(maxArcsec, this.unit, this.distancePc);
            if (!auto) {
                return undefined;
            }
            return {...auto, arcsec: scaleBarLengthToArcsec(auto.length, auto.unit, this.distancePc)};
        }
        const arcsec = scaleBarLengthToArcsec(this.length, this.unit, this.distancePc);
        return isFinite(arcsec) ? {length: this.length, unit: this.unit, arcsec} : undefined;
    }

    getLabel(length: ScaleBarLength): string {
        const customLabel = this.customLabel.trim();
        return customLabel ? customLabel : formatScaleBarLabel(length.length, length.unit);
    }

    @action setVisible = (isVisible: boolean) => {
        this.isVisible = isVisible;
    };

    @action setLengthMode = (mode: ScaleBarLengthMode) => {
        this.lengthMode = mode;
    };

    @action setLength = (length: number) => {
        if (isFinite(length) && length > 0) {
            this.length = length;
        }
    };

    @action setUnit = (unit: ScaleBarUnit) => {
        this.unit = unit;
    };

    @action setDistance = (distance: number | undefined) => {
        this.distance = distance !== undefined && isFinite(distance) && distance > 0 ? distance : undefined;
    };

    @action setDistanceUnit = (unit: DistanceUnit) => {
        this.distanceUnit = unit;
    };

    @action setLabelVisible = (isVisible: boolean) => {
        this.isLabelVisible = isVisible;
    };

    @action setCustomLabel = (label: string) => {
        this.customLabel = label;
    };

    @action setCorner = (corner: ScaleBarCorner) => {
        this.corner = corner;
    };

    @action setShiftX = (shift: number) => {
        this.shiftX = shift;
    };

    @action setShiftY = (shift: number) => {
        this.shiftY = shift;
    };

    @action setColor = (color: string) => {
        this.color = color;
    };

    @action setWidth = (width: number) => {
        this.width = width;
    };

    @action setFontSize = (fontSize: number) => {
        this.fontSize = fontSize;
    };

    /** Sets the scale bar placement used in channel map mode. */
    @action setChannelMapMode = (mode: BeamOverlayMode) => {
        this.channelMapMode = mode;
    };
}
