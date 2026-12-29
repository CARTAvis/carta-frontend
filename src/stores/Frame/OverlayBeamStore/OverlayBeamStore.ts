import {action, makeObservable, observable} from "mobx";

import {BeamOverlayMode, type BeamType, OverlayCorner} from "enums";
import {PreferenceStore} from "stores";

export class OverlayBeamStore {
    @observable isVisible: boolean;
    @observable color: string;
    @observable type: BeamType;
    @observable width: number;
    @observable corner: OverlayCorner = OverlayCorner.BottomLeft;
    /** The shift from the corner toward the center of the panel, in screen pixels. */
    @observable shiftX: number = 0;
    @observable shiftY: number = 0;
    @observable channelMapMode: BeamOverlayMode = BeamOverlayMode.BottomLeft;

    constructor() {
        const preference = PreferenceStore.Instance;
        this.isVisible = preference.isBeamVisible;
        this.color = preference.beamColor;
        this.type = preference.beamType;
        this.width = preference.beamWidth;
        makeObservable(this);
    }

    @action setVisible = (isVisible: boolean) => {
        this.isVisible = isVisible;
    };

    @action setColor = (color: string) => {
        this.color = color;
    };

    @action setType = (type: BeamType) => {
        this.type = type;
    };

    @action setWidth = (width: number) => {
        this.width = width;
    };

    @action setCorner = (corner: OverlayCorner) => {
        this.corner = corner;
    };

    @action setShiftX = (shift: number) => {
        this.shiftX = shift;
    };

    @action setShiftY = (shift: number) => {
        this.shiftY = shift;
    };

    /** Sets the beam placement used in channel map mode. */
    @action setChannelMapMode = (mode: BeamOverlayMode) => {
        this.channelMapMode = mode;
    };
}
