import {computed, makeObservable} from "mobx";

import {type TileService} from "services";

import {type ChannelMapStore} from "../ChannelMapStore/ChannelMapStore";
import {type FrameStore} from "../Frame";

export class LoadingStateStore {
    constructor(
        private readonly tileService: TileService,
        private readonly channelMapStore: ChannelMapStore,
        private readonly getActiveFrame: () => FrameStore | null,
        private readonly getVisibleFrames: () => FrameStore[],
        /** Returns whether the rows of a catalog that is drawn over an image are on their way. */
        private readonly isStreamingCatalog: () => boolean = () => false,
        /** Returns whether an animation plays. Then the shown channel follows the animation. */
        private readonly isAnimating: () => boolean = () => false,
        /** Returns whether a PV preview is asked for, or its new data is being shown. */
        private readonly isUpdatingPvPreview: () => boolean = () => false
    ) {
        makeObservable(this);
    }

    @computed get remainingTiles() {
        return this.channelMapStore.isChannelMapEnabled ? this.tileService.channelMapRemainingTiles : this.getVisibleFrames().reduce((count, frame) => count + this.tileService.getNormalViewRemainingTiles(frame.frameInfo.fileId), 0);
    }

    @computed get isLoadingContours() {
        const progress = this.getActiveFrame()?.contourProgress;
        return progress !== undefined && progress >= 0 && progress < 1;
    }

    @computed get isLoadingVectorOverlay() {
        const progress = this.getActiveFrame()?.vectorOverlayStore.progress;
        return progress !== undefined && progress >= 0 && progress < 1;
    }

    /**
     * Returns what the image view still waits for: "tiles", "channel", "contours", "vectorOverlay",
     * "catalogs" or "pvPreview". "channel" means that a shown image has not reached the channel or the Stokes
     * that it is set to. The tiles of that channel may not have been asked for yet.
     */
    @computed get pendingItems(): string[] {
        const frames = this.getVisibleFrames();
        const isPending = (progress: number | undefined) => progress !== undefined && progress >= 0 && progress < 1;
        const items: string[] = [];
        if (this.remainingTiles > 0) {
            items.push("tiles");
        }
        // In channel map mode the panels show other channels, so the channel of an image does not tell.
        if (!this.isAnimating() && !this.channelMapStore.isChannelMapEnabled && frames.some(frame => frame.requiredChannel !== frame.channel || frame.requiredStokes !== frame.stokes)) {
            items.push("channel");
        }
        if (frames.some(frame => isPending(frame.contourProgress))) {
            items.push("contours");
        }
        if (frames.some(frame => isPending(frame.vectorOverlayStore.progress))) {
            items.push("vectorOverlay");
        }
        if (this.isStreamingCatalog()) {
            items.push("catalogs");
        }
        if (this.isUpdatingPvPreview()) {
            items.push("pvPreview");
        }
        return items;
    }

    @computed get isLoading() {
        return this.pendingItems.length > 0;
    }
}
