import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {SpectralType} from "enums/spectral";
import {AppStore} from "stores";
import {getTransformedChannelList} from "utilities";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("utilities", () => ({getTransformedChannelList: rs.fn()}));

rs.mock("services", () => ({
    TileService: {
        Instance: {
            cancelAllChannelMapRequests: rs.fn(),
            cancelChannelMapRequests: rs.fn(),
            requestChannelMapTiles: rs.fn(),
            requestTiles: rs.fn()
        }
    }
}));

rs.mock("stores", () => {
    const {observable} = rs.requireActual("mobx");
    const animatorStore = observable.object(
        {
            step: 1,
            maxStep: 50,
            stopAnimation: rs.fn(),
            setStep(step: number) {
                this.step = step;
            }
        },
        {},
        {deep: false}
    );
    return {
        AppStore: {
            Instance: {
                animatorStore,
                preferenceStore: {
                    imageCompressionQuality: 11
                },
                getFrame: rs.fn(() => ({})),
                getImageCompressionQuality: rs.fn(() => 11),
                imageViewConfigStore: observable.object(
                    {
                        visibleImages: [
                            {
                                type: 0,
                                store: observable.object(
                                    {
                                        channel: 0,
                                        stokes: 0,
                                        requiredChannel: 0,
                                        frameInfo: {fileId: 1, fileInfoExtended: {depth: 12}},
                                        requiredFrameView: false,
                                        requiredTiles: [[], {x: 0, y: 0}],
                                        spectralSiblings: [],
                                        wcsInfo3D: {},
                                        renderConfig: {isVisible: true},
                                        setChannel: rs.fn()
                                    },
                                    {},
                                    {deep: false}
                                )
                            }
                        ],
                        visibleFrames: []
                    },
                    {},
                    {deep: false}
                ),
                spectralMatchingType: "CHANNEL",
                updateChannels: rs.fn()
            }
        }
    };
});

import {TileService} from "services";

describe("ChannelMapStore", () => {
    const store = ChannelMapStore.Instance;

    afterEach(() => {
        rs.useRealTimers();
    });

    describe("setChannelMapEnabled", () => {
        it("updates the channel map mode correctly", () => {
            expect(store.isChannelMapEnabled).toBe(false);

            store.setChannelMapEnabled(true);
            expect(store.isChannelMapEnabled).toBe(true);
        });

        it("on disabling, stops every channel-map stream and requests only the missing single-channel tiles", () => {
            const app = AppStore.Instance as any;
            const tiles = [{encode: () => 42}];
            const shown = {channel: 2, stokes: 0, headerUnit: "K", frameInfo: {fileId: 1}, requiredTiles: [tiles, {x: 1, y: 2}]};
            const empty = {channel: 0, stokes: 0, frameInfo: {fileId: 3}, requiredTiles: [[], {x: 0, y: 0}]};
            runInAction(() => {
                app.imageViewConfigStore.visibleFrames = [shown, empty];
            });
            store.setChannelMapEnabled(true);
            const cancelAll = rs.mocked(TileService.Instance.cancelAllChannelMapRequests);
            const requestTiles = rs.mocked(TileService.Instance.requestTiles);
            cancelAll.mockClear();
            requestTiles.mockClear();
            app.updateChannels.mockClear();

            try {
                store.setChannelMapEnabled(false);

                expect(cancelAll).toHaveBeenCalledTimes(1);
                // Without the "channels changed" flag, so no new synchronised batch waits for the cancelled stream.
                expect(requestTiles.mock.calls).toEqual([[tiles, 1, 2, 0, {x: 1, y: 2}, 11]]);
                expect(app.updateChannels).not.toHaveBeenCalled();
            } finally {
                runInAction(() => {
                    app.imageViewConfigStore.visibleFrames = [];
                });
            }
        });
    });

    describe("setStartChannel", () => {
        it("sets the displayed channels correctly", () => {
            expect(store.startChannel).toBe(0);
            expect(store.endChannel).toBe(3);
            expect(store.channelArray).toEqual([0, 1, 2, 3]);

            store.setStartChannel(1);
            expect(store.startChannel).toBe(1);
            expect(store.endChannel).toBe(4);
            expect(store.channelArray).toEqual([1, 2, 3, 4]);
        });

        it("skips when the channel is out of range", () => {
            store.setStartChannel(-1);
            expect(store.startChannel).toBe(1);

            store.setStartChannel(100);
            expect(store.startChannel).toBe(1);
        });
    });

    describe("setPrevChannel", () => {
        it("sets the displayed channels correctly", () => {
            store.setPrevChannel();
            expect(store.startChannel).toBe(0);
            expect(store.endChannel).toBe(3);
            expect(store.channelArray).toEqual([0, 1, 2, 3]);
        });
    });

    describe("setNextChannel", () => {
        it("sets the displayed channels correctly", () => {
            store.setNextChannel();
            expect(store.startChannel).toBe(1);
            expect(store.endChannel).toBe(4);
            expect(store.channelArray).toEqual([1, 2, 3, 4]);
        });
    });

    describe("setPrevPage", () => {
        it("sets the displayed channels correctly", () => {
            store.setStartChannel(5);
            store.setPrevPage();
            expect(store.startChannel).toBe(1);
            expect(store.endChannel).toBe(4);
            expect(store.channelArray).toEqual([1, 2, 3, 4]);
        });

        it("skips when the new start is out of range", () => {
            store.setPrevPage();
            expect(store.startChannel).toBe(1);
        });
    });

    describe("setNextPage", () => {
        it("sets the displayed channels correctly", () => {
            store.setNextPage();
            expect(store.startChannel).toBe(5);
            expect(store.endChannel).toBe(8);
            expect(store.channelArray).toEqual([5, 6, 7, 8]);

            store.setNextPage();
            expect(store.startChannel).toBe(9);
            expect(store.endChannel).toBe(11);
            expect(store.channelArray).toEqual([9, 10, 11]);
        });

        it("skips when the new start is out of range", () => {
            store.setNextPage();
            expect(store.startChannel).toBe(9);
        });
    });

    describe("setNumColumns", () => {
        it("sets the image view panel config correctly", () => {
            store.setNumColumns(3);
            expect(store.numColumns).toBe(3);
            expect(store.numChannels).toBe(6);
        });

        it("skips when the number is invalid", () => {
            store.setNumColumns(NaN);
            expect(store.numColumns).toBe(3);

            store.setNumColumns(0);
            expect(store.numColumns).toBe(3);
        });
    });

    describe("setNumRows", () => {
        it("sets the image view panel config correctly", () => {
            store.setNumRows(3);
            expect(store.numRows).toBe(3);
            expect(store.numChannels).toBe(9);
        });

        it("skips when the number is invalid", () => {
            store.setNumRows(NaN);
            expect(store.numRows).toBe(3);

            store.setNumRows(0);
            expect(store.numRows).toBe(3);
        });
    });

    describe("totalChannelNum", () => {
        it("returns number of channels of the active image", () => {
            expect(store.totalChannelNum).toBe(12);
        });
    });
    test("a leading tile refresh does not subscribe to active channel changes within the page", () => {
        rs.useFakeTimers();
        const frame = rs.requireMock("stores").AppStore.Instance.imageViewConfigStore.visibleImages[0].store;
        const requestTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
        const originalChannel = frame.channel;
        store.setChannelMapEnabled(false);
        store.setStartChannel(0);
        requestTiles.mockClear().mockImplementation((_tiles, requestedFrame) => {
            void requestedFrame.channel;
            void requestedFrame.stokes;
        });
        try {
            runInAction(() => {
                frame.channel = 0;
                frame.requiredFrameView = true;
            });
            store.setChannelMapEnabled(true);
            runInAction(() => (frame.channel = 1));
            rs.advanceTimersByTime(100);
            expect(requestTiles).toHaveBeenCalledTimes(1);
        } finally {
            store.setChannelMapEnabled(false);
            runInAction(() => {
                frame.channel = originalChannel;
                frame.requiredFrameView = false;
            });
            requestTiles.mockReset();
        }
    });

    describe("color blending", () => {
        const setDisplayedImage = image => {
            runInAction(() => {
                rs.requireMock("stores").AppStore.Instance.imageViewConfigStore.visibleImages = image ? [image] : [];
            });
        };

        it("cancels a layer removed while channel map is on and skips a closed image", () => {
            rs.useFakeTimers();
            const app = AppStore.Instance as any;
            const frameImage = app.imageViewConfigStore.visibleImages[0];
            const baseFrame = frameImage.store;
            const layer = {...baseFrame, channel: 4, frameInfo: {fileId: 2, fileInfoExtended: {depth: 12}}, spectralSiblings: []};
            const requestChannelMapTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            const cancelRequests = rs.mocked(TileService.Instance.cancelChannelMapRequests);
            runInAction(() => (baseFrame.requiredFrameView = true));
            setDisplayedImage({type: 1, store: {isRasterVisible: true, frames: [baseFrame, layer]}});
            store.setChannelMapEnabled(true);
            rs.advanceTimersByTime(200);
            try {
                cancelRequests.mockClear();
                requestChannelMapTiles.mockClear();
                setDisplayedImage({type: 1, store: {isRasterVisible: true, frames: [baseFrame]}});
                rs.advanceTimersByTime(200);
                expect(cancelRequests.mock.calls).toContainEqual([2]);

                // The image closes before the throttled request runs.
                requestChannelMapTiles.mockClear();
                app.getFrame.mockReturnValue(undefined);
                store.requestTilesAfterSessionResume();
                expect(requestChannelMapTiles).not.toHaveBeenCalled();
            } finally {
                app.getFrame.mockReturnValue({});
                store.setChannelMapEnabled(false);
                runInAction(() => (baseFrame.requiredFrameView = false));
                setDisplayedImage(frameImage);
            }
        });

        it("stops streaming a hidden layer or a hidden blend raster and resumes when shown", () => {
            rs.useFakeTimers();
            const frameImage = AppStore.Instance.imageViewConfigStore.visibleImages[0];
            const baseFrame = frameImage.store;
            const layer = observable.object({...baseFrame, channel: 4, frameInfo: {fileId: 2, fileInfoExtended: {depth: 12}}, spectralSiblings: [], renderConfig: {isVisible: true}}, {}, {deep: false});
            const blend = observable.object({isRasterVisible: true, frames: [baseFrame, layer]}, {}, {deep: false});
            const requestChannelMapTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            const cancelRequests = rs.mocked(TileService.Instance.cancelChannelMapRequests);
            runInAction(() => (baseFrame.requiredFrameView = true));
            setDisplayedImage({type: 1, store: blend});
            store.setChannelMapEnabled(true);
            rs.advanceTimersByTime(200);
            const requestedFiles = () => requestChannelMapTiles.mock.calls.map(call => call[1].frameInfo.fileId);
            try {
                cancelRequests.mockClear();
                requestChannelMapTiles.mockClear();
                runInAction(() => (layer.renderConfig = {isVisible: false}));
                rs.advanceTimersByTime(200);
                expect(cancelRequests.mock.calls).toContainEqual([2]);
                expect(store.streamedFrames).toEqual([baseFrame]);
                expect(store.hasDisplayedTileChannel(2, 4, layer.stokes)).toBe(false);

                requestChannelMapTiles.mockClear();
                runInAction(() => (layer.renderConfig = {isVisible: true}));
                rs.advanceTimersByTime(200);
                expect(requestedFiles()).toContain(2);

                cancelRequests.mockClear();
                runInAction(() => (blend.isRasterVisible = false));
                rs.advanceTimersByTime(200);
                expect(store.streamedFrames).toEqual([]);
                expect(cancelRequests.mock.calls).toEqual(expect.arrayContaining([[baseFrame.frameInfo.fileId], [2]]));
                // The labels still follow the blend's base frame.
                expect(store.displayedFrame).toBe(baseFrame);
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => (baseFrame.requiredFrameView = false));
                setDisplayedImage(frameImage);
            }
        });

        it("ignores a polarization change of an image that is not shown in the channel map", () => {
            const frameImage = AppStore.Instance.imageViewConfigStore.visibleImages[0];
            const requestChannelMapTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            store.setChannelMapEnabled(true);
            requestChannelMapTiles.mockClear();
            try {
                store.handlePolarizationChanged({...frameImage.store, frameInfo: {fileId: 9}} as any);
                expect(requestChannelMapTiles).not.toHaveBeenCalled();
                store.handlePolarizationChanged(frameImage.store);
                expect(requestChannelMapTiles).toHaveBeenLastCalledWith(expect.anything(), frameImage.store, expect.anything(), 11, expect.any(Array), true);
            } finally {
                store.setChannelMapEnabled(false);
            }
        });

        it("maps matched layers and leaves cells outside their spectral range empty", () => {
            const frameImage = rs.requireMock("stores").AppStore.Instance.imageViewConfigStore.visibleImages[0];
            const baseFrame = frameImage.store;
            store.setNumColumns(2);
            store.setNumRows(2);
            store.setStartChannel(0);
            const matchedFrame = {...baseFrame, channel: 1, frameInfo: {fileId: 2, fileInfoExtended: {depth: 3}}, spectralSiblings: [baseFrame]};
            baseFrame.spectralSiblings = [matchedFrame];
            setDisplayedImage({type: 1, store: {isRasterVisible: true, frames: [baseFrame, matchedFrame]}});

            expect(store.getChannelsForFrame(matchedFrame)).toEqual([0, 1, 2, null]);

            baseFrame.spectralSiblings = [];
            setDisplayedImage(frameImage);
        });

        it("preserves descending cell order and requests valid transformed channels in ascending order", () => {
            const appStore = rs.requireMock("stores").AppStore.Instance;
            const frameImage = appStore.imageViewConfigStore.visibleImages[0];
            const baseFrame = frameImage.store;
            const matchedFrame = {...baseFrame, frameInfo: {fileId: 2, fileInfoExtended: {depth: 3}}};
            store.setNumColumns(2);
            store.setNumRows(3);
            store.setStartChannel(0);
            rs.mocked(getTransformedChannelList).mockReturnValue([2.49, 2.5, 2.51, NaN, 1, 0]);
            appStore.spectralMatchingType = SpectralType.FREQ;
            baseFrame.spectralSiblings = [matchedFrame];
            setDisplayedImage({type: 1, store: {isRasterVisible: true, frames: [baseFrame, matchedFrame]}});

            try {
                expect(store.getChannelsForFrame(matchedFrame)).toEqual([2, null, null, null, 1, 0]);
                store.setChannelMapEnabled(true);
                store.requestTilesAfterSessionResume();
                expect(TileService.Instance.requestChannelMapTiles).toHaveBeenLastCalledWith(expect.anything(), matchedFrame, expect.anything(), expect.any(Number), [0, 1, 2], false);
            } finally {
                store.setChannelMapEnabled(false);
                appStore.spectralMatchingType = SpectralType.CHANNEL;
                baseFrame.spectralSiblings = [];
                setDisplayedImage(frameImage);
            }
        });

        it("repeats an unmatched layer channel and requests it only once", () => {
            const frameImage = rs.requireMock("stores").AppStore.Instance.imageViewConfigStore.visibleImages[0];
            const baseFrame = frameImage.store;
            store.setNumColumns(2);
            store.setNumRows(2);
            store.setStartChannel(0);
            const unmatchedFrame = {...baseFrame, channel: 7, frameInfo: {fileId: 2, fileInfoExtended: {depth: 12}}, spectralSiblings: []};
            const requestChannelMapTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            setDisplayedImage({type: 1, store: {isRasterVisible: true, frames: [baseFrame, unmatchedFrame]}});
            store.setChannelMapEnabled(true);
            requestChannelMapTiles.mockClear();

            expect(store.getChannelsForFrame(unmatchedFrame)).toEqual([7, 7, 7, 7]);
            expect(store.hasDisplayedTileChannel(2, 7, unmatchedFrame.stokes)).toBe(true);
            expect(store.hasDisplayedTileChannel(2, 0, unmatchedFrame.stokes)).toBe(false);
            expect(store.hasDisplayedTileChannel(99, 7, unmatchedFrame.stokes)).toBe(false);
            store.requestTilesAfterSessionResume();

            expect(requestChannelMapTiles).toHaveBeenCalledTimes(2);
            expect(requestChannelMapTiles.mock.calls[0][4]).toEqual([0, 1, 2, 3]);
            expect(requestChannelMapTiles.mock.calls[1][4]).toEqual([7]);

            const cancelRequests = rs.mocked(TileService.Instance.cancelChannelMapRequests);
            cancelRequests.mockClear();
            setDisplayedImage(null);
            expect(cancelRequests.mock.calls).toEqual([[baseFrame.frameInfo.fileId], [2]]);

            store.setChannelMapEnabled(false);
            setDisplayedImage(frameImage);
        });
    });
});
