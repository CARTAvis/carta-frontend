import {action, autorun, makeObservable} from "mobx";
import type {AppStore} from "stores";

import type {FrameStore} from "stores/Frame";
import {limitRate} from "utilities/rate_limit/rate_limit";

/** Asks the backend for the planes that the images are set to. Everything that needs another plane of an image comes here. */
export class PlaneRequests {
    private static readonly INTERVAL = 500;

    /** The images whose planes the image view needs, but the backend was not asked for */
    private inView: FrameStore[] = [];
    /** The same for the images of `sendSoon` */
    private readonly others = new Set<FrameStore>();
    private readonly sendAtIntervals = limitRate(() => this.sendWaiting(), PlaneRequests.INTERVAL);

    constructor(private readonly appStore: AppStore) {
        makeObservable(this);
    }

    /** Asks for the planes of the images in view and of their matched images, whenever the user chooses others. Returns a function that stops it. */
    follow(): () => void {
        return autorun(() => {
            this.inView = this.dueImagesOf(this.appStore.imageViewConfigStore.visibleFrames);
            if (this.inView.length) {
                this.sendAtIntervals();
            } else if (![...this.others].some(frame => frame.isPlaneDue)) {
                // The images are back at the planes that they show.
                this.sendAtIntervals.cancel();
            }
        });
    }

    /** Asks for the plane of an image that can be out of view, and for those of its matched images, if they are set to others. */
    sendSoon(frame: FrameStore) {
        const due = this.dueImagesOf([frame]);
        if (due.length) {
            due.forEach(image => this.others.add(image));
            this.sendAtIntervals();
        }
    }

    /** Asks for the planes of the images at once, also for one that was asked for before, such as after a new mask. */
    @action sendNow(frames: FrameStore[]) {
        const {appStore} = this;
        const {channelMapStore, tileService} = appStore;
        const quality = appStore.preferenceStore.imageCompressionQuality;
        for (const frame of frames) {
            const isSameStokes = frame.requested.stokes === frame.requiredStokes;
            frame.request({channel: frame.requiredChannel, stokes: frame.requiredStokes});

            // The restored image takes the last plane.
            if (!appStore.isImageAvailable(frame)) {
                continue;
            }

            if (channelMapStore.isChannelMapEnabled) {
                // The backend must know the map before the new channel. Otherwise it drops the tiles that it still owes. A map of an
                // image without a plane, such as after a reconnect, sends the plane first. A map of another Stokes has to come after its plane.
                const {fileId} = frame.frameInfo;
                const isPlaneKnown = tileService.hasPlane(fileId);
                if (channelMapStore.streamedFrames.includes(frame) && (isSameStokes || !tileService.isChannelMapShown(fileId))) {
                    channelMapStore.requestChannels();
                }
                if (isPlaneKnown || !tileService.hasPlane(fileId)) {
                    tileService.requestTiles(frame, {tiles: [], focusPoint: {x: 0, y: 0}, quality}, true);
                }
            } else if (appStore.imageViewConfigStore.visibleFrames.includes(frame)) {
                const [tiles, focusPoint] = frame.requiredTiles;
                tileService.requestTiles(frame, {tiles, focusPoint, quality}, true);
            } else {
                tileService.requestTiles(frame, {tiles: [], focusPoint: {x: 0, y: 0}, quality}, true);
            }
        }
    }

    private sendWaiting() {
        const waiting = new Set([...this.inView, ...this.others]);
        this.others.clear();
        this.sendNow([...waiting].filter(frame => frame.isPlaneDue));
    }

    /** An animation sends the planes of its images itself, so only images that are matched to these and out of view count then. */
    private dueImagesOf(frames: FrameStore[]): FrameStore[] {
        const {animatorStore, imageViewConfigStore} = this.appStore;
        const matched = frames.flatMap(frame => frame.spectralSiblings).filter(frame => !imageViewConfigStore.visibleFrames.includes(frame));
        const images = animatorStore.isAnimationActive ? matched : [...frames, ...matched];
        return images.filter(frame => frame.isPlaneDue);
    }
}
