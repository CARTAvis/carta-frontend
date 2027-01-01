import {when} from "mobx";

import {ImageType} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {getSvgText} from "utilities/export/svgExport";

import {imageOf} from "./ImageSettings";
import {watchImage} from "./JobWatch";
import {ScriptingError} from "./ScriptingJob";

const DEFAULT_WAIT_MS = 60000;
const MAX_SCALE = 10;

export interface ViewExportSettings {
    /** The default is "png". */
    format?: "png" | "svg" | "pdf";
    /** How much finer the view is drawn than on the screen. The default is 1. */
    scale?: number;
    /** The size of the result, in pixels. The view gets another size for it, with the same field. One of them alone keeps the shape of the view. */
    width?: number;
    height?: number;
    /** A CSS color. Transparent by default. */
    background?: string;
    /** The longest wait until everything is drawn */
    timeoutMs?: number;
    /** Shows this image for the export, and then the view from before. The default is the view as it is. */
    fileId?: number;
    /** Shows this channel of the image for the export, and then the channel from before. It needs `fileId`. */
    channel?: number;
}

export interface ExportedView {
    /** The data URL of a PNG, the text of an SVG, or a PDF as base64 */
    data: string;
    /** The size in pixels. It is not given for a PNG, which has it. */
    width?: number;
    height?: number;
    /** The pixels of the screen for one pixel of the browser */
    pixelRatio: number;
    /** The scale that was used. It is lower than the wanted one if the canvas would have been too large. */
    scale: number;
    /** What the view still waited for when the time ran out */
    pending: string[];
}

/** The largest side of an image that the browser can draw, or undefined if it does not say */
function largestCanvasSide(): number | undefined {
    const gl = document.createElement("canvas").getContext("webgl2");
    const [width, height] = gl?.getParameter(gl.MAX_VIEWPORT_DIMS) ?? [];
    const side = gl ? Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE), width, height) : NaN;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return side > 0 ? side : undefined;
}

/**
 * Exports the image view for scripts. One request changes the view, waits until it is drawn, takes the picture and changes the view back, so
 * that nothing stays changed when the script fails, is stopped or ends. The exports come one after the other.
 */
export class ViewExports {
    private last: Promise<unknown> = Promise.resolve();

    constructor(
        private readonly appStore: AppStore,
        /** Runs code so that its changes are those of a script */
        private readonly runCall: <T>(execute: () => T) => T
    ) {}

    /**
     * @param signal - is aborted when the user stops the scripts
     * @throws A `ScriptingError` when there is nothing to export, when a setting is not valid, when the user changes what the view shows, when an image of the
     * view is closed, or when the connection is lost
     */
    add(settings: ViewExportSettings, signal: AbortSignal): Promise<ExportedView> {
        const run = async () => {
            // The user can export, too.
            await when(() => !this.appStore.isExportingImage, {signal});
            return this.export(settings, signal);
        };
        const result = this.last.then(run, run);
        this.last = result;
        return result;
    }

    private async export(settings: ViewExportSettings, signal: AbortSignal): Promise<ExportedView> {
        const {appStore} = this;
        const {format = "png", scale = 1, background = "rgba(255, 255, 255, 0)"} = settings ?? {};
        if (!["png", "svg", "pdf"].includes(format)) {
            throw new ScriptingError("invalid_settings", 'Give the format as "png", "svg" or "pdf"', "settings.format");
        }
        if (!(Number.isInteger(scale) && scale >= 1 && scale <= MAX_SCALE)) {
            throw new ScriptingError("invalid_settings", `The scale must be a whole number from 1 to ${MAX_SCALE}`, "settings.scale");
        }
        const frame = settings.fileId === undefined ? undefined : imageOf(appStore, settings.fileId);
        if (settings.channel !== undefined && !(frame && Number.isInteger(settings.channel) && settings.channel >= 0 && settings.channel < frame.numChannels)) {
            throw new ScriptingError("invalid_settings", `The image has no channel ${settings.channel}`, "settings.channel");
        }
        const svgExport = format === "png" ? undefined : await import("utilities/export/imageViewSvgExport");

        /** What gives the view back, the last change first */
        const restores: (() => void)[] = [];
        try {
            this.runCall(() => {
                if (frame) {
                    this.show(frame, settings.channel, restores);
                }
                this.prepare(settings, scale, restores);
                // Exports of several channels come one after the other. Without this, each would wait for the time between two requests.
                appStore.planeRequests.sendNow(frame?.spectralGroup.filter(image => image.isPlaneDue) ?? []);
            });
            const shown = this.shownPlane();
            const pending = await this.waitUntilDrawn(Number(settings.timeoutMs) > 0 ? Number(settings.timeoutMs) : DEFAULT_WAIT_MS, signal);
            // An animation changes the channel by itself.
            if (!appStore.animatorStore.isAnimationActive && this.shownPlane().some((value, i) => value !== shown[i])) {
                throw new ScriptingError("view_changed", "The view shows another image or plane than the one to export, because it was changed at the same time");
            }
            const common = {pixelRatio: appStore.pixelRatio / appStore.imageRatio, scale: appStore.imageRatio, pending};
            const {activeFrame, imageViewConfigStore} = appStore;
            const isImageShown = !!activeFrame && (format === "png" || imageViewConfigStore.visibleFrames.includes(activeFrame));
            if (!svgExport) {
                const data = isImageShown ? appStore.getImageDataUrl(background) : null;
                if (!data) {
                    throw new ScriptingError("image_not_open", "The image view shows no active image");
                }
                return {data, ...common};
            }
            const svg = isImageShown ? svgExport.getImageViewSvg(background, format === "pdf") : null;
            if (!svg) {
                throw new ScriptingError("image_not_open", "The image view shows no active image");
            }
            const [width, height] = ["width", "height"].map(name => Number(svg.getAttribute(name)));
            const data = format === "pdf" ? await (await import("utilities/export/pdfExport")).getPdfBase64(svg) : getSvgText(svg);
            return {data, width, height, ...common};
        } finally {
            this.runCall(() => {
                for (const restore of restores.reverse()) {
                    try {
                        restore();
                    } catch (err) {
                        // The others still have to run.
                        console.error(err);
                    }
                }
            });
        }
    }

    /**
     * Waits until the view is drawn.
     *
     * @returns what the view still waited for when the time ran out
     * @throws when the rest cannot come, or when the time ran out because an image was moved
     */
    private async waitUntilDrawn(timeoutMs: number, signal: AbortSignal): Promise<string[]> {
        const {appStore} = this;
        signal.throwIfAborted();
        // The preview of a PV image is not in `frames`.
        const frames = appStore.imageViewConfigStore.visibleFrames.filter(frame => appStore.frames.includes(frame));
        if (frames.some(frame => !appStore.isImageAvailable(frame))) {
            throw new ScriptingError("connection_lost", "An image of the view is not on the backend, because the connection was lost");
        }
        const places = () => frames.flatMap(({center, effectiveZoomLevel}) => [center.x, center.y, effectiveZoomLevel.x, effectiveZoomLevel.y]);
        const placesBefore = places();
        const end = new AbortController();
        const stop = () => end.abort(signal.reason);
        signal.addEventListener("abort", stop);
        const stopWatching = watchImage(appStore, frames, (reason, message) => end.abort(new ScriptingError(reason, `The view cannot be exported, because ${message}`)));
        try {
            const pending = await appStore.waitForImageData(timeoutMs, end.signal);
            end.signal.throwIfAborted();
            if (pending.length && places().some((value, i) => value !== placesBefore[i])) {
                throw new ScriptingError("view_changed", `The view was not drawn in time, because an image was moved. Still missing: ${pending.join(", ")}`);
            }
            return pending;
        } finally {
            stopWatching();
            signal.removeEventListener("abort", stop);
        }
    }

    /** What the view shows: the image, the channel and the polarization */
    private shownPlane(): unknown[] {
        const {activeImage, activeFrame} = this.appStore;
        return [activeImage?.store, activeFrame?.requiredChannel, activeFrame?.requiredStokes];
    }

    private show(frame: FrameStore, channel: number | undefined, restores: (() => void)[]) {
        const {appStore} = this;
        const {activeImage} = appStore;
        if (activeImage?.store !== frame) {
            appStore.setActiveImageById(ImageType.FRAME, frame.frameInfo.fileId);
            restores.push(() => {
                // Unless the user has chosen another one meanwhile
                if (activeImage && appStore.activeImage?.store === frame) {
                    appStore.setActiveImageById(activeImage.type, activeImage.store.id);
                }
            });
        }
        const channelBefore = frame.requiredChannel;
        if (channel !== undefined && channel !== channelBefore) {
            frame.setChannel(channel);
            restores.push(() => {
                if (appStore.frames.includes(frame) && frame.requiredChannel === channel) {
                    frame.setChannel(channelBefore);
                }
            });
        }
    }

    private prepare({width, height}: ViewExportSettings, scale: number, restores: (() => void)[]) {
        const {appStore} = this;
        if (width !== undefined || height !== undefined) {
            this.resize(width, height, scale, restores);
        }
        const ratioBefore = appStore.imageRatio;
        // The overlays leave no room for the cursor information, which is not in the picture.
        restores.push(() => {
            appStore.setImageRatio(ratioBefore);
            appStore.setIsExportingImage(false);
        });
        appStore.setIsExportingImage(true);
        appStore.setImageRatio(scale);
    }

    private resize(width: number | undefined, height: number | undefined, scale: number, restores: (() => void)[]) {
        const {appStore} = this;
        const {fullViewWidth: viewWidth, fullViewHeight: viewHeight} = appStore;
        const pixelRatio = appStore.pixelRatio / appStore.imageRatio;
        for (const [name, value] of Object.entries({width, height})) {
            if (value !== undefined && !(Number.isFinite(value) && value > 0)) {
                throw new ScriptingError("invalid_settings", "The size must be a positive number of pixels", `settings.${name}`);
            }
        }
        const wantedWidth = width === undefined ? undefined : width / (pixelRatio * scale);
        const wantedHeight = height === undefined ? undefined : height / (pixelRatio * scale);
        // The view has whole pixels of the browser. A part of one would leave an undrawn strip at the edge.
        const newWidth = Math.round(wantedWidth ?? (viewWidth * wantedHeight!) / viewHeight);
        const newHeight = Math.round(wantedHeight ?? (viewHeight * wantedWidth!) / viewWidth);
        if (!(newWidth >= 1 && newHeight >= 1)) {
            throw new ScriptingError("invalid_settings", `The view would be smaller than one browser pixel (${newWidth} x ${newHeight}). Use a larger size or a smaller scale`);
        }
        const limit = largestCanvasSide();
        const largest = Math.max(newWidth, newHeight) * pixelRatio;
        if (limit !== undefined && largest > limit) {
            throw new ScriptingError(
                "invalid_settings",
                `The image view would be ${Math.round(largest)} device pixels wide or high, but this browser can draw at most ${limit} with WebGL. Use a smaller width or height, and a larger scale for more pixels`
            );
        }

        // The view keeps its zoom when it gets another size. The zoom changes with it here, so that the field stays. A matched image follows its reference.
        const zooms = appStore.frames.filter(frame => !frame.spatialReference).map(frame => ({frame, isAxisZoomable: frame.isAxisZoomable, ...frame.effectiveZoomLevel}));
        const setZoom = ({frame, isAxisZoomable, x, y}: (typeof zooms)[number], ratio: number) => (isAxisZoomable ? frame.setAxisZoom(x * ratio, y * ratio) : frame.setZoom(x * ratio, true));
        // The area inside the margins for the labels and the color bar is the same for every image.
        const [first] = zooms;
        const areaOf = () => [first.frame.renderWidth, first.frame.renderHeight];
        const areaBefore = first ? areaOf() : [];
        if (areaBefore.some(side => side <= 1)) {
            throw new ScriptingError("invalid_settings", "The image view has no room for the image inside the margins for the labels and the colorbar, so its field cannot be kept. Make the view larger first");
        }
        restores.push(() => {
            zooms.filter(({frame}) => appStore.frames.includes(frame)).forEach(zoom => setZoom(zoom, 1));
            appStore.setImageViewDimensions(viewWidth, viewHeight);
        });
        appStore.setImageViewDimensions(newWidth, newHeight);
        if (first) {
            // The margins can change with the size of the view.
            const area = areaOf();
            if (area.some(side => side <= 1)) {
                throw new ScriptingError("invalid_settings", `The view of ${newWidth} x ${newHeight} browser pixels has no room for the image inside the margins for the labels and the colorbar. Use a larger size or a smaller scale`);
            }
            const ratio = Math.min(area[0] / areaBefore[0], area[1] / areaBefore[1]);
            zooms.forEach(zoom => setZoom(zoom, ratio));
        }
    }
}
