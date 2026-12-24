import {type Mock, rs} from "@rstest/core";
import {autorun, observable, runInAction} from "mobx";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("services", () => ({
    TileService: {
        Instance: {
            cancelChannelMapRequests: rs.fn(),
            requestChannelMapTiles: rs.fn()
        }
    }
}));

rs.mock("stores", () => {
    const {observable} = rs.requireActual("mobx");
    const throttledRequestContours = Object.assign(rs.fn(), {cancel: rs.fn()});
    const animatorStore = observable.object(
        {
            step: 1,
            minStep: 1,
            maxStep: 50,
            stopAnimation: rs.fn(),
            setStep(step: number) {
                if (Number.isInteger(step) && step >= this.minStep && step <= this.maxStep) {
                    this.step = step;
                }
            }
        },
        {},
        {deep: false}
    );
    return {
        AppStore: {
            Instance: {
                animatorStore,
                contourFrames: observable.map(),
                contourRequestStore: {
                    leaveChannelMap: rs.fn(),
                    reset: rs.fn(),
                    throttledRequestContours
                },
                preferenceStore: {
                    imageCompressionQuality: 11
                },
                imageViewConfigStore: {
                    visibleImages: [
                        {
                            type: 0,
                            store: observable.object(
                                {
                                    channel: 0,
                                    requiredChannel: 0,
                                    frameInfo: {fileId: 1, fileInfoExtended: observable.object({depth: 12})},
                                    requiredFrameView: false,
                                    requiredTiles: [[], {x: 0, y: 0}],
                                    setChannel: rs.fn()
                                },
                                {},
                                {deep: false}
                            )
                        }
                    ],
                    visibleFrames: []
                },
                updateChannels: rs.fn()
            }
        }
    };
});

import {TileService} from "services";

describe("ChannelMapStore", () => {
    const store = ChannelMapStore.Instance;

    afterEach(() => {
        store.setChannelMapEnabled(false);
        const app = rs.requireMock("stores").AppStore.Instance;
        app.imageViewConfigStore.visibleFrames = [];
        const frame = store.displayedFrame;
        if (frame) {
            runInAction(() => {
                frame.channel = frame.requiredChannel = 0;
                frame.stokes = frame.requiredStokes = 0;
            });
        }
        store.setNumRows(2);
        store.setNumColumns(2);
        store.setChannelStep(1);
        store.setStartChannel(0);
        rs.restoreAllMocks();
        rs.useRealTimers();
    });

    describe("setChannelMapEnabled", () => {
        it("updates the channel map mode correctly", () => {
            expect(store.isChannelMapEnabled).toBe(false);

            store.setChannelMapEnabled(true);
            expect(store.isChannelMapEnabled).toBe(true);
        });

        it("stops animation before enabling channel-map mode", () => {
            const stopAnimation = rs.requireMock("stores").AppStore.Instance.animatorStore.stopAnimation as Mock;
            store.setChannelMapEnabled(false);
            stopAnimation.mockClear();

            store.setChannelMapEnabled(true);

            expect(stopAnimation).toHaveBeenCalledTimes(1);
        });

        it("starts from a newly selected channel before its raster response arrives", () => {
            const frame = store.displayedFrame as unknown as {channel: number; requiredChannel: number};
            store.setStartChannel(0);

            runInAction(() => {
                frame.channel = 0;
                frame.requiredChannel = 4;
            });

            expect(store.startChannel).toBe(4);
            expect(store.channelArray[0]).toBe(4);

            runInAction(() => {
                frame.requiredChannel = 0;
            });
        });

        it("cancels the pending throttle when disabled", () => {
            const request = (store as any).throttledRequestChannels;
            const cancel = rs.spyOn(request, "cancel");
            store.setChannelMapEnabled(true);

            store.setChannelMapEnabled(false);

            expect(cancel).toHaveBeenCalledTimes(1);
            const contourRequestStore = rs.requireMock("stores").AppStore.Instance.contourRequestStore;
            expect(contourRequestStore.throttledRequestContours.cancel).toHaveBeenCalled();
            expect(contourRequestStore.reset).toHaveBeenCalled();
            expect(contourRequestStore.leaveChannelMap).toHaveBeenCalledTimes(1);
        });

        it("cancels the pending debounce when disabled", () => {
            const request = (store as any).debouncedSetActiveChannel;
            const cancel = rs.spyOn(request, "cancel");
            store.setChannelMapEnabled(true);

            store.setChannelMapEnabled(false);

            expect(cancel).toHaveBeenCalledTimes(1);
        });

        it("does not request tiles while disabled", () => {
            const testStore = store as unknown as {
                requestChannels: (frame: unknown) => void;
            };
            const requestChannelMapTiles = TileService.Instance.requestChannelMapTiles as Mock;
            requestChannelMapTiles.mockClear();

            testStore.requestChannels(store.displayedFrame);

            expect(requestChannelMapTiles).not.toHaveBeenCalled();
        });

        it("requests the displayed frame after a polarization change", () => {
            const requestChannelMapTiles = TileService.Instance.requestChannelMapTiles as Mock;
            store.setChannelMapEnabled(true);
            requestChannelMapTiles.mockClear();

            store.handlePolarizationChanged(store.displayedFrame);

            expect(requestChannelMapTiles).toHaveBeenLastCalledWith(expect.any(Array), store.displayedFrame, expect.any(Object), expect.any(Number), [0, 1, 2, 3]);
            store.setChannelMapEnabled(false);
        });

        it("requests tiles after session resume", () => {
            const requestChannelMapTiles = TileService.Instance.requestChannelMapTiles as Mock;
            requestChannelMapTiles.mockClear();
            store.setChannelMapEnabled(true);

            store.requestTilesAfterSessionResume();

            expect(requestChannelMapTiles).toHaveBeenCalled();
            store.setChannelMapEnabled(false);
        });

        it("does not request channel-map tiles after a hidden frame changes polarization", () => {
            const hiddenFrame = {...store.displayedFrame} as typeof store.displayedFrame;
            const requestTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            store.setChannelMapEnabled(true);
            requestTiles.mockClear();
            try {
                store.handlePolarizationChanged(hiddenFrame);
                expect(requestTiles).not.toHaveBeenCalled();
            } finally {
                store.setChannelMapEnabled(false);
            }
        });

        it("synchronizes visible frames when disabled", () => {
            const appStore = rs.requireMock("stores").AppStore.Instance;
            const frame = {...store.displayedFrame, channel: 1, stokes: 0, requiredChannel: 2, requiredStokes: 1};
            appStore.imageViewConfigStore.visibleFrames = [frame];
            appStore.updateChannels.mockClear();

            store.setChannelMapEnabled(true);
            store.setChannelMapEnabled(false);

            expect(appStore.updateChannels).toHaveBeenCalledWith([{frame, channel: 2, stokes: 1}]);
        });

        it("promotes pending channel and Stokes selections when enabled", () => {
            const frame = store.displayedFrame as unknown as {channel: number; stokes: number; requiredChannel: number; requiredStokes: number};
            store.setChannelMapEnabled(false);
            runInAction(() => {
                frame.channel = 0;
                frame.stokes = 0;
                frame.requiredChannel = 3;
                frame.requiredStokes = 1;
            });

            store.setChannelMapEnabled(true);

            expect(frame.channel).toBe(3);
            expect(frame.stokes).toBe(1);

            runInAction(() => {
                frame.channel = 0;
                frame.stokes = 0;
                frame.requiredChannel = 0;
                frame.requiredStokes = 0;
            });
            store.setChannelMapEnabled(false);
        });

        it("aligns startChannel when enabling channel-map mode with requiredChannel outside channelArray", () => {
            const frame = store.displayedFrame as unknown as {requiredChannel: number};
            const previousChannel = frame.requiredChannel;
            store.setStartChannel(0);
            runInAction(() => {
                frame.requiredChannel = 1;
            });
            store.setChannelStep(2);

            try {
                expect(store.channelArray).toEqual([0, 2, 4, 6]);

                store.setChannelMapEnabled(true);

                expect(store.startChannel).toBe(1);
                expect(store.channelArray).toEqual([1, 3, 5, 7]);
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    frame.requiredChannel = previousChannel;
                });
                store.setStartChannel(0);
            }
        });

        it("promotes the fallback channel atomically when the active channel leaves the page", () => {
            rs.useFakeTimers();
            const frame = store.displayedFrame as unknown as {channel: number; requiredChannel: number; setChannel: Mock};
            store.setChannelMapEnabled(true);
            store.setStartChannel(0);
            runInAction(() => {
                frame.channel = 3;
                frame.requiredChannel = 3;
            });
            frame.setChannel.mockClear();
            frame.setChannel.mockImplementationOnce((channel: number) => {
                runInAction(() => {
                    frame.requiredChannel = channel;
                });
            });
            const selections: number[][] = [];
            const stopObserving = autorun(() => selections.push([frame.requiredChannel, frame.channel]));

            try {
                store.setNumColumns(1);
                rs.advanceTimersByTime(200);

                expect(frame.setChannel).toHaveBeenCalledWith(0);
                expect(selections).toEqual([
                    [3, 3],
                    [0, 0]
                ]);
            } finally {
                stopObserving();
                runInAction(() => {
                    frame.channel = 0;
                    frame.requiredChannel = 0;
                });
                store.setNumColumns(2);
                store.setChannelMapEnabled(false);
            }
        });
    });

    describe("contour requests", () => {
        it("requests the correct contour channels when spectral matching changes", () => {
            rs.useFakeTimers();
            const appStore = rs.requireMock("stores").AppStore.Instance;
            const requestContours = appStore.contourRequestStore.throttledRequestContours as Mock;
            const frame = store.displayedFrame;
            const contourFrame = observable.object(
                {
                    contourConfig: {levels: [1]},
                    frameInfo: {fileId: 2},
                    requiredChannel: 6,
                    requiredStokes: 0,
                    spectralReference: null
                },
                {},
                {deep: false}
            );
            store.setChannelMapEnabled(true);
            appStore.contourFrames.set(frame, [contourFrame]);
            rs.runOnlyPendingTimers();
            requestContours.mockClear();

            runInAction(() => {
                contourFrame.spectralReference = frame;
            });
            rs.advanceTimersByTime(100);
            expect(requestContours).toHaveBeenCalledWith(frame);

            requestContours.mockClear();
            runInAction(() => {
                contourFrame.spectralReference = null;
            });
            rs.advanceTimersByTime(100);
            expect(requestContours).toHaveBeenCalledWith(frame);

            store.setChannelMapEnabled(false);
            appStore.contourFrames.clear();
            rs.useRealTimers();
        });

        it("requests no contours outside the mode and leaves the channel map once", () => {
            rs.useFakeTimers();
            const appStore = rs.requireMock("stores").AppStore.Instance;
            const contourRequestStore = appStore.contourRequestStore;
            const requestContours = contourRequestStore.throttledRequestContours as Mock;
            const frame = store.displayedFrame;
            const contourFrame = observable.object(
                {
                    contourConfig: {levels: [1]},
                    frameInfo: {fileId: 2},
                    requiredChannel: 6,
                    requiredStokes: 0,
                    spectralReference: null
                },
                {},
                {deep: false}
            );
            appStore.contourFrames.set(frame, [contourFrame]);
            rs.runOnlyPendingTimers();
            requestContours.mockClear();
            contourRequestStore.leaveChannelMap.mockClear();

            // A channel change in the normal view, such as a frame of a playback, requests nothing.
            runInAction(() => {
                contourFrame.requiredChannel = 7;
            });
            rs.advanceTimersByTime(100);
            expect(requestContours).not.toHaveBeenCalled();
            expect(contourRequestStore.leaveChannelMap).not.toHaveBeenCalled();

            store.setChannelMapEnabled(true);
            rs.advanceTimersByTime(100);
            expect(requestContours).toHaveBeenCalledWith(frame);

            store.setChannelMapEnabled(false);
            runInAction(() => {
                contourFrame.requiredChannel = 6;
            });
            rs.advanceTimersByTime(100);
            expect(contourRequestStore.leaveChannelMap).toHaveBeenCalledTimes(1);

            appStore.contourFrames.clear();
            rs.useRealTimers();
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

        it("promotes the start channel before requesting channel-map tiles", () => {
            const frame = store.displayedFrame as unknown as {channel: number; setChannel: Mock};
            frame.channel = 0;
            frame.setChannel.mockClear();

            store.setChannelMapEnabled(true);
            store.setStartChannel(2);

            expect(frame.setChannel).toHaveBeenCalledWith(2);
            expect(frame.channel).toBe(2);

            store.setStartChannel(1);
            store.setChannelMapEnabled(false);
        });

        it("skips when the channel is out of range or non-integer", () => {
            store.setStartChannel(1);
            store.setStartChannel(-1);
            expect(store.startChannel).toBe(1);

            store.setStartChannel(1.5);
            expect(store.startChannel).toBe(1);

            store.setStartChannel(100);
            expect(store.startChannel).toBe(1);
        });

        it("re-selects the rendered channel when a different channel is pending", () => {
            const frame = store.displayedFrame as unknown as {channel: number; requiredChannel: number; setChannel: Mock};
            const previous = {channel: frame.channel, requiredChannel: frame.requiredChannel, start: store.startChannel};
            store.setChannelMapEnabled(true);
            store.setStartChannel(1);
            try {
                runInAction(() => {
                    frame.channel = 1;
                    frame.requiredChannel = 2;
                });
                frame.setChannel.mockClear();

                store.setStartChannel(1);

                expect(frame.setChannel).toHaveBeenCalledWith(1);
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    frame.requiredChannel = previous.requiredChannel;
                    frame.channel = previous.channel;
                });
                store.setStartChannel(previous.start);
            }
        });
    });

    describe("setChannelStep", () => {
        it("keeps the selected channel when reversing a step change before the fallback", () => {
            rs.useFakeTimers();
            const frame = store.displayedFrame as unknown as {requiredChannel: number; setChannel: rs.Mock};
            const previousChannel = frame.requiredChannel;
            const previousStart = store.startChannel;
            store.setStartChannel(0);
            runInAction(() => {
                frame.requiredChannel = 1;
            });
            frame.setChannel.mockClear();
            store.setChannelMapEnabled(true);
            try {
                store.setChannelStep(2);
                store.setChannelStep(1);
                rs.advanceTimersByTime(200);
                expect(frame.setChannel).not.toHaveBeenCalled();
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    frame.requiredChannel = previousChannel;
                });
                store.setStartChannel(previousStart);
            }
        });

        it("shares the channel step with the animator and derives sparse channels", () => {
            store.setStartChannel(1);
            store.setChannelStep(2);

            expect(store.channelStep).toBe(2);
            expect(store.endChannel).toBe(7);
            expect(store.channelArray).toEqual([1, 3, 5, 7]);

            store.setChannelStep(3);
            expect(store.channelArray).toEqual([1, 4, 7, 10]);

            store.setChannelStep(1);
            store.setStartChannel(0);
        });

        it("rejects invalid channel steps", () => {
            store.setChannelStep(0);
            expect(store.channelStep).toBe(1);

            store.setChannelStep(1.5);
            expect(store.channelStep).toBe(1);

            store.setChannelStep(13);
            expect(store.channelStep).toBe(1);
        });

        it("clamps channelStep to maxChannelStep when the image has fewer channels than animator step", () => {
            const frame = store.displayedFrame;
            const info = frame.frameInfo.fileInfoExtended;
            const depth = info.depth;
            try {
                store.setChannelStep(10);
                expect(store.channelStep).toBe(10);

                runInAction(() => {
                    info.depth = 6;
                });

                expect(store.maxChannelStep).toBe(6);
                expect(store.channelStep).toBe(6);
            } finally {
                runInAction(() => {
                    info.depth = depth;
                });
            }
        });

        it("resets startChannel when totalChannelNum shrinks below startChannel and requiredChannel", () => {
            const frame = store.displayedFrame as unknown as {
                requiredChannel: number;
                frameInfo: {fileInfoExtended: {depth: number}};
            };
            const info = frame.frameInfo.fileInfoExtended;
            const depth = info.depth;
            const previousChannel = frame.requiredChannel;
            store.setStartChannel(8);
            runInAction(() => {
                frame.requiredChannel = 9;
            });
            try {
                runInAction(() => {
                    info.depth = 5;
                });

                expect(store.startChannel).toBe(0);
                expect(store.channelArray).toEqual([0, 1, 2, 3]);
            } finally {
                runInAction(() => {
                    info.depth = depth;
                    frame.requiredChannel = previousChannel;
                });
                store.setStartChannel(0);
            }
        });

        it("requests the new channel list when the last channel stays the same", () => {
            rs.useFakeTimers();
            const frame = store.displayedFrame;
            const info = frame.frameInfo.fileInfoExtended;
            const requestTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            const depth = info.depth;
            store.setStartChannel(0);
            try {
                runInAction(() => {
                    info.depth = 7;
                    Object.assign(frame, {requiredFrameView: true});
                });
                store.setChannelMapEnabled(true);
                store.setChannelStep(2);
                rs.advanceTimersByTime(100);
                expect(requestTiles.mock.lastCall?.[4]).toEqual([0, 2, 4, 6]);
                requestTiles.mockClear();

                store.setChannelStep(3);
                rs.advanceTimersByTime(100);
                expect(requestTiles.mock.lastCall?.[4]).toEqual([0, 3, 6]);
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    info.depth = depth;
                    Object.assign(frame, {requiredFrameView: false});
                });
            }
        });

        it("waits for a valid channel list before requesting tiles after a depth change", () => {
            rs.useFakeTimers();
            const frame = store.displayedFrame;
            const info = frame.frameInfo.fileInfoExtended;
            const depth = info.depth;
            const previous = {channel: frame.channel, requiredChannel: frame.requiredChannel, start: store.startChannel};
            const requestTiles = rs.mocked(TileService.Instance.requestChannelMapTiles);
            try {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    Object.assign(frame, {channel: 8, requiredChannel: 8, requiredFrameView: true});
                });
                store.setStartChannel(8);
                store.setChannelMapEnabled(true);
                rs.advanceTimersByTime(101);
                requestTiles.mockClear();

                runInAction(() => {
                    info.depth = 3;
                    Object.assign(frame, {channel: 1, requiredChannel: 1});
                });
                rs.advanceTimersByTime(100);

                expect(requestTiles.mock.calls.map(call => call[4])).toEqual([[1, 2]]);
            } finally {
                store.setChannelMapEnabled(false);
                runInAction(() => {
                    info.depth = depth;
                    Object.assign(frame, {channel: previous.channel, requiredChannel: previous.requiredChannel, requiredFrameView: false});
                });
                store.setStartChannel(previous.start);
            }
        });
    });

    describe("setPrevChannel", () => {
        it("sets the displayed channels correctly", () => {
            store.setPrevChannel();
            expect(store.startChannel).toBe(0);
            expect(store.endChannel).toBe(3);
            expect(store.channelArray).toEqual([0, 1, 2, 3]);
        });

        it("clamps to channel 0 when startChannel is positive but less than channelStep", () => {
            store.setStartChannel(1);
            store.setChannelStep(3);
            store.setPrevChannel();
            expect(store.startChannel).toBe(0);
            expect(store.channelArray).toEqual([0, 3, 6, 9]);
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

        it("clamps to channel 0 when startChannel is less than a full page stride and skips at 0", () => {
            store.setPrevPage();
            expect(store.startChannel).toBe(0);

            store.setPrevPage();
            expect(store.startChannel).toBe(0);

            store.setStartChannel(1);
        });
    });

    describe("setNextPage", () => {
        it("sets the displayed channels correctly", () => {
            store.setStartChannel(1);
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
            store.setStartChannel(9);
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
            store.setNumColumns(3);
            store.setNumColumns(NaN);
            expect(store.numColumns).toBe(3);

            store.setNumColumns(0);
            expect(store.numColumns).toBe(3);
        });
    });

    describe("setNumRows", () => {
        it("sets the image view panel config correctly", () => {
            store.setNumColumns(3);
            store.setNumRows(3);
            expect(store.numRows).toBe(3);
            expect(store.numChannels).toBe(9);
        });

        it("skips when the number is invalid", () => {
            store.setNumRows(3);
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
});
