import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {AppStore} from "stores";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            animatorStore: {stopAnimation: rs.fn()},
            isImageAvailable: () => true,
            imageViewConfigStore: {
                visibleImages: [{type: 0, store: {frameInfo: {fileInfoExtended: {depth: 12}}}}]
            }
        }
    }
}));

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

        it("stops an animation, because the map waits for its end and has no button to stop it", () => {
            const {stopAnimation} = AppStore.Instance.animatorStore;
            runInAction(() => (store.isChannelMapEnabled = false));
            // The backend must know the end of the animation before the map.
            const wasEnabled: boolean[] = [];
            rs.mocked(stopAnimation).mockImplementation(() => wasEnabled.push(store.isChannelMapEnabled));

            store.setChannelMapEnabled(true);
            expect(wasEnabled).toEqual([false]);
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

        it("stops at the first channel", () => {
            store.setPrevPage();
            expect(store.startChannel).toBe(0);
            store.setStartChannel(1);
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

    describe("setChannelStep", () => {
        afterEach(() => {
            store.setChannelStep(1);
            store.setStartChannel(9);
        });

        it("displays every nth channel, up to the end of the image", () => {
            store.setStartChannel(1);
            store.setChannelStep(3);
            expect([store.channelArray, store.endChannel]).toEqual([[1, 4, 7, 10], 10]);
            store.setChannelStep(5);
            expect([store.channelArray, store.endChannel]).toEqual([[1, 6, 11], 11]);
            store.setChannelStep(11);
            expect([store.channelArray, store.endChannel]).toEqual([[1], 1]);
        });

        it("skips an invalid step", () => {
            store.setChannelStep(2);
            [0, -1, 1.5, NaN, 12].forEach(store.setChannelStep);
            expect([store.channelStep, store.maxChannelStep]).toEqual([2, 11]);
        });

        it("moves by the step, and not before the first channel", () => {
            store.setStartChannel(1);
            store.setChannelStep(2);
            store.setNextChannel();
            expect(store.startChannel).toBe(3);
            store.setNextPage();
            expect(store.channelArray).toEqual([11]);
            store.setPrevPage();
            expect(store.channelArray).toEqual([3, 5, 7, 9]);
            store.setPrevChannel();
            store.setPrevChannel();
            expect(store.startChannel).toBe(0);
        });

        it("gives the channel of the next panel, or the same one at the ends of the image", () => {
            store.setChannelStep(5);
            expect([store.getAdjacentChannel(5, 1), store.getAdjacentChannel(5, -1), store.getAdjacentChannel(10, 1), store.getAdjacentChannel(0, -1)]).toEqual([10, 0, 10, 0]);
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
});
