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
        private readonly getContourProgress: (frame: FrameStore) => number = frame => frame.contourProgress
    ) {
        makeObservable(this);
    }

    @computed get remainingTiles() {
        return this.channelMapStore.isChannelMapEnabled ? this.tileService.channelMapRemainingTiles : this.getVisibleFrames().reduce((count, frame) => count + this.tileService.getNormalViewRemainingTiles(frame.frameInfo.fileId), 0);
    }

    @computed get contourProgress() {
        const frame = this.getActiveFrame();
        return frame ? this.getContourProgress(frame) : -1;
    }

    @computed get isLoadingContours() {
        return this.contourProgress >= 0 && this.contourProgress < 1;
    }

    @computed get isLoadingVectorOverlay() {
        const progress = this.getActiveFrame()?.vectorOverlayStore.progress;
        return progress !== undefined && progress >= 0 && progress < 1;
    }

    @computed get isLoading() {
        return (
            this.remainingTiles > 0 ||
            this.getVisibleFrames().some(frame => {
                const contourProgress = this.getContourProgress(frame);
                const vectorProgress = frame.vectorOverlayStore.progress;
                return (contourProgress >= 0 && contourProgress < 1) || (vectorProgress >= 0 && vectorProgress < 1);
            })
        );
    }
}
