import {rs} from "@rstest/core";
import {observable, runInAction, when} from "mobx";

import {LoadingStateStore} from "./LoadingStateStore";

describe("LoadingStateStore", () => {
    const pendingTiles = observable.map<number, number>();
    const tileService = {channelMapRemainingTiles: 0, getNormalViewRemainingTiles: (fileId: number) => pendingTiles.get(fileId) ?? 0};
    const channelMapStore = {isChannelMapEnabled: false};
    const activeFrame = {
        frameInfo: {fileId: 1},
        contourProgress: -1,
        vectorOverlayStore: {progress: -1}
    };
    const otherFrame = {
        frameInfo: {fileId: 2},
        contourProgress: -1,
        vectorOverlayStore: {progress: -1}
    };
    const store = new LoadingStateStore(
        tileService as never,
        channelMapStore as never,
        () => activeFrame as never,
        () => [activeFrame, otherFrame] as never
    );

    beforeEach(() => {
        tileService.channelMapRemainingTiles = 0;
        pendingTiles.clear();
        channelMapStore.isChannelMapEnabled = false;
        activeFrame.contourProgress = -1;
        activeFrame.vectorOverlayStore.progress = -1;
        otherFrame.contourProgress = -1;
        otherFrame.vectorOverlayStore.progress = -1;
    });

    test("derives loading state from the active frame", () => {
        activeFrame.contourProgress = 0.5;
        activeFrame.vectorOverlayStore.progress = 0.25;

        expect(store.isLoadingContours).toBe(true);
        expect(store.isLoadingVectorOverlay).toBe(true);
        expect(store.isLoading).toBe(true);
    });

    test("includes non-active visible frames in aggregate loading state", () => {
        otherFrame.contourProgress = 0.5;

        expect(store.isLoadingContours).toBe(false);
        expect(store.isLoading).toBe(true);
    });

    test("uses channel-map rendering state for tile loading", () => {
        channelMapStore.isChannelMapEnabled = true;
        tileService.channelMapRemainingTiles = 40;

        expect(store.remainingTiles).toBe(40);
        expect(store.isLoading).toBe(true);
    });

    test("includes pending L2 decompressions in normal-view tile loading", () => {
        pendingTiles.set(2, 1);

        expect(store.remainingTiles).toBe(1);
        expect(store.isLoading).toBe(true);
    });

    test("ignores tiles pending for frames outside the current page", () => {
        pendingTiles.set(3, 2);

        expect(store.remainingTiles).toBe(0);
        expect(store.isLoading).toBe(false);
    });

    test("notifies waiters when the last visible tile finishes", async () => {
        runInAction(() => pendingTiles.set(2, 1));
        const onReady = rs.fn();
        const dispose = when(
            () => !store.isLoading,
            () => onReady()
        );
        expect(onReady).not.toHaveBeenCalled();

        runInAction(() => pendingTiles.delete(2));

        expect(onReady).toHaveBeenCalledTimes(1);
        dispose();
    });

    describe("pending items", () => {
        const frame = observable({frameInfo: {fileId: 1}, channel: 0, requiredChannel: 0, stokes: 0, requiredStokes: 0, contourProgress: -1, vectorOverlayStore: {progress: -1}});
        const state = observable({isStreamingCatalog: false, isAnimating: false, isUpdatingPvPreview: false});
        const pendingStore = new LoadingStateStore(
            tileService as never,
            channelMapStore as never,
            () => frame as never,
            () => [frame] as never,
            () => state.isStreamingCatalog,
            () => state.isAnimating,
            () => state.isUpdatingPvPreview
        );

        test("include a shown image that has not reached its channel, except while an animation plays", () => {
            runInAction(() => (frame.requiredChannel = 3));
            expect(pendingStore.pendingItems).toEqual(["channel"]);
            runInAction(() => (state.isAnimating = true));
            expect(pendingStore.pendingItems).toEqual([]);
            runInAction(() => {
                state.isAnimating = false;
                frame.channel = 3;
            });
            expect(pendingStore.isLoading).toBe(false);
        });

        test("include catalogs, PV previews, tiles, contours and vector overlays", () => {
            runInAction(() => {
                state.isStreamingCatalog = true;
                state.isUpdatingPvPreview = true;
                pendingTiles.set(1, 2);
                frame.contourProgress = 0.5;
                frame.vectorOverlayStore.progress = 0;
            });
            expect(pendingStore.pendingItems).toEqual(["tiles", "contours", "vectorOverlay", "catalogs", "pvPreview"]);
            runInAction(() => {
                state.isStreamingCatalog = false;
                state.isUpdatingPvPreview = false;
                frame.contourProgress = 1;
                frame.vectorOverlayStore.progress = 1;
            });
        });
    });
});
