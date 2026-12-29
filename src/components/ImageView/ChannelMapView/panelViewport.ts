import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {getChannelMapCell} from "utilities";

/** Returns the lower left corner of a panel of the channel map on a WebGL canvas of the given height, in its pixels. */
export function getPanelOffset(frame: FrameStore, index: number, canvasHeight: number): {x: number; y: number} {
    const {channelMapStore, pixelRatio} = AppStore.Instance;
    const {renderWidth: tileWidth, renderHeight: tileHeight, gapX, gapY} = frame.channelMapInnerOverlayStore;
    const {left, top} = getChannelMapCell(index, {numColumns: channelMapStore.numColumns, outerPadding: {left: 0, top: 0}, tileWidth, tileHeight, gapX, gapY});
    return {x: Math.round(left * pixelRatio), y: Math.round(canvasHeight - (top + tileHeight) * pixelRatio)};
}
