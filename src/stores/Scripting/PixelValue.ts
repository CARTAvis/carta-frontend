import {CARTA} from "carta-protobuf";
import {comparer, reaction} from "mobx";

import {ConnectionStatus, RegionId} from "enums";
import {type AppStore} from "stores";
import {type RegionStore} from "stores/Frame";

import {openFrameOf, statisticUnitOf, stokesChoiceOf} from "./AnalysisJobs";
import {ScriptingError} from "./ScriptingJob";

/** The settings of `getPixelValue`. */
export interface PixelValueSettings {
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
}

/** What `getPixelValue` returns. */
export interface PixelValueResult {
    fileId: number;
    x: number;
    y: number;
    channel: number;
    stokes: string | null;
    /** The value of the pixel. NaN is null. */
    value: number | null;
    unit: string;
}

/** The longest wait for the value, in milliseconds. */
const TIMEOUT_MS = 10000;

/**
 * Gets the value of one pixel in the channel that an image shows.
 *
 * The backend sends pixel values only for the cursor and for point regions. This uses a point region
 * that only the backend knows, so the cursor, the regions and the widgets of the user do not change.
 *
 * @throws A `ScriptingError` when the value cannot be read.
 */
export async function getPixelValue(appStore: AppStore, fileId: number, x: number, y: number, settings?: PixelValueSettings): Promise<PixelValueResult> {
    const frame = openFrameOf(appStore, fileId);
    const {width, height} = frame.frameInfo.fileInfoExtended;
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= width || y >= height) {
        throw new ScriptingError("invalid_settings", `x and y must be whole pixels inside image ${fileId}, which has ${width} x ${height} pixels`);
    }
    if (appStore.animatorStore.isAnimationActive) {
        throw new ScriptingError("animation_running", "Stop the animation first");
    }
    const stokes = stokesChoiceOf(frame, settings?.stokes);
    const channel = frame.requiredChannel;
    const {backendService} = appStore;
    appStore.sendChannelOfHiddenImage(frame);

    const point = {regionType: CARTA.RegionType.POINT, rotation: 0, controlPoints: [{x, y}]} as unknown as RegionStore;
    let regionId: number;
    try {
        const ack = await backendService.setRegion(fileId, RegionId.IMAGE, point);
        if (!ack.success || !ack.regionId) {
            throw new Error(ack.message || "The backend did not make the point");
        }
        regionId = ack.regionId;
    } catch (error) {
        throw new ScriptingError("request_failed", `The pixel value could not be read: ${error instanceof Error ? error.message : error}`);
    }

    const cleanUps: (() => void)[] = [];
    try {
        const value = await new Promise<number>((resolve, reject) => {
            const subscription = backendService.spatialProfileStream.subscribe(data => {
                const isStokes = stokes.backendStokes === undefined || data.stokes === stokes.backendStokes;
                if (data.fileId === fileId && data.regionId === regionId && data.channel === channel && isStokes) {
                    resolve(data.value ?? 0);
                }
            });
            cleanUps.push(() => subscription.unsubscribe());
            cleanUps.push(
                reaction(
                    () => ({
                        isOpen: appStore.frames.includes(frame),
                        isConnected: backendService.connectionStatus === ConnectionStatus.ACTIVE,
                        isChannelShown: frame.requiredChannel === channel
                    }),
                    ({isOpen, isConnected, isChannelShown}) => {
                        if (!isConnected) {
                            reject(new ScriptingError("connection_lost", "The connection to the backend was lost"));
                        } else if (!isOpen) {
                            reject(new ScriptingError("image_closed", "The image was closed"));
                        } else if (!isChannelShown) {
                            reject(new ScriptingError("channel_changed", "The channel of the image changed"));
                        }
                    },
                    {equals: comparer.structural, fireImmediately: true}
                )
            );
            const timer = setTimeout(() => reject(new ScriptingError("request_failed", "The backend did not send the pixel value")), TIMEOUT_MS);
            cleanUps.push(() => clearTimeout(timer));
            // The profile has only the pixel itself. The value comes with it.
            const coordinate = stokes.coordinate.replace(/z$/, "x");
            backendService.setSpatialRequirements({fileId, regionId, spatialProfiles: [{coordinate, start: x, end: x + 1, mip: 1}]});
        });
        return {fileId, x, y, channel, stokes: stokes.name, value: Number.isFinite(value) ? value : null, unit: statisticUnitOf(frame, stokes.polarization, CARTA.StatsType.Mean)};
    } finally {
        cleanUps.forEach(cleanUp => cleanUp());
        backendService.removeRegion(regionId);
        appStore.removeSpatialProfile(fileId, regionId);
    }
}
