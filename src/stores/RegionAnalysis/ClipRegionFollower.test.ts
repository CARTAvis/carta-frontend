import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}}));
import type {AppStore, PreferenceStore} from "stores";

import {ClipRule, FrameScaling} from "enums";
import type {FrameStore, Pixels} from "stores/Frame";
import {RenderConfigStore} from "stores/Frame/RenderConfigStore/RenderConfigStore";

import {ClipRegionFollower} from "./ClipRegionFollower";
import {ClipRuleApplier} from "./ClipRuleApplier";

function histogramOf(min: number, max: number) {
    return {numBins: 4, binWidth: (max - min) / 4, firstBinCenter: min + (max - min) / 8, bins: [1, 1, 1, 1], mean: 0, stdDev: 1};
}

const REGION = {regionId: 5, isClosedRegion: true, regionType: 3, controlPoints: [], rotation: 0};

const PIXELS = {tag: 1} as Pixels;

function createSession() {
    const regions = observable([REGION], {deep: false});
    const frame = observable(
        {
            frameInfo: {fileId: 1, fileInfoExtended: {depth: 9}},
            polarizations: [],
            shown: undefined,
            shownStokes: 0,
            chosen: {},
            requested: {pixels: PIXELS},
            get shownChannel() {
                return (this as any).shown?.channel ?? 2;
            },
            getRegion: (id: number) => regions.find(({regionId}) => regionId === id)
        } as unknown as FrameStore,
        {frameInfo: false, getRegion: false},
        {deep: false}
    );
    const renderConfig = new RenderConfigStore({percentile: 100, scaling: FrameScaling.LINEAR, colormap: "inferno"} as PreferenceStore, frame);
    Object.assign(frame, {renderConfig, regionSet: {regions}});
    const ofRegion = observable.map<string, unknown>({}, {deep: false});
    const calculate = rs.fn(() => ({result: Promise.resolve({result: {median: 20, q1: 20 - 0.6745}}), cancel: rs.fn()}));
    const animatorStore = observable({isAnimationActive: false});
    const appStore = observable(
        {frames: [frame], animatorStore, isImageAvailable: () => true, regionAnalyses: {calculate}, regionHistograms: new Map([[1, new Map([[5, ofRegion]])]])},
        {animatorStore: false, regionAnalyses: false, regionHistograms: false},
        {deep: false}
    ) as unknown as AppStore;
    const stops = [new ClipRegionFollower(appStore).follow(), new ClipRuleApplier(appStore).follow()];
    const showImage = (channel: number) =>
        runInAction(() => {
            const histogram = histogramOf(0, 1000);
            frame.shown = {channel, stokes: 0, pixels: PIXELS, histogram};
            renderConfig.applyChannelHistogram();
        });
    const showRegion = (channel: number, min: number, max: number) => runInAction(() => ofRegion.set("0|auto,auto", {channel, stokes: 0, pixels: PIXELS, histogram: histogramOf(min, max)}));
    const showEmptyRegion = (channel: number) => runInAction(() => ofRegion.set("0|auto,auto", {channel, stokes: 0, pixels: PIXELS, histogram: {bins: [0], binWidth: 0, firstBinCenter: 0}}));
    const range = () => [renderConfig.scaleMinVal, renderConfig.scaleMaxVal];
    return {frame, renderConfig, regions, animatorStore, calculate, showImage, showRegion, showEmptyRegion, range, stop: () => stops.forEach(stop => stop())};
}

describe("a clip range from a region", () => {
    test("follows the region and the channel, and goes back to the image", () => {
        const {renderConfig, showImage, showRegion, showEmptyRegion, range, stop} = createSession();
        showImage(2);
        expect(range()).toEqual([0, 1000]);
        renderConfig.setClipRegion(5);
        showRegion(2, 0, 20);
        expect(range()).toEqual([0, 20]);
        // The region moves.
        showRegion(2, 10, 30);
        expect(range()).toEqual([10, 30]);
        // The image shows the next channel before the region is calculated.
        showImage(3);
        expect(range()).toEqual([10, 30]);
        showRegion(3, 20, 40);
        expect(range()).toEqual([20, 40]);
        // It moves out of the image.
        showEmptyRegion(3);
        expect(range()).toEqual([20, 40]);
        renderConfig.setClipRegion(null);
        expect(range()).toEqual([0, 1000]);
        stop();
    });

    test("does not change a custom range, or during an animation", () => {
        const {renderConfig, animatorStore, showImage, showRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setClipRegion(5);
        showRegion(2, 0, 20);
        runInAction(() => (animatorStore.isAnimationActive = true));
        showImage(3);
        showRegion(3, 20, 40);
        expect(range()).toEqual([0, 20]);
        runInAction(() => (animatorStore.isAnimationActive = false));
        expect(range()).toEqual([20, 40]);

        renderConfig.setCustomScale(1, 2);
        showRegion(3, 50, 60);
        expect([range(), renderConfig.clipRegionId, renderConfig.clipHistogram]).toEqual([[1, 2], 5, histogramOf(50, 60)]);
        renderConfig.setPercentileRank(100);
        expect(range()).toEqual([50, 60]);
        stop();
    });

    test("ends with the region, and keeps the range then", () => {
        const {renderConfig, regions, showImage, showRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setClipRegion(5);
        showRegion(2, 0, 20);
        runInAction(() => regions.clear());
        expect([renderConfig.clipRegionId, range()]).toEqual([null, [0, 20]]);
        showImage(3);
        expect(range()).toEqual([0, 20]);
        stop();
    });

    test("goes on with the region that takes the place of another one when images are matched", () => {
        const {renderConfig, regions, showImage, showRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setClipRegion(5);
        showRegion(2, 0, 20);
        runInAction(() => {
            regions.replace([{...REGION, regionId: 8}]);
            renderConfig.followClipRegion(8);
        });
        expect([renderConfig.clipRegionId, renderConfig.selectedPercentileVal, range()]).toEqual([8, 100, [0, 20]]);
        stop();
    });

    test("uses the pixels of the region for a rule", async () => {
        const {renderConfig, calculate, showImage, showRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setClipRegion(5);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect(calculate).not.toHaveBeenCalled();
        showRegion(2, 0, 25);
        expect(calculate).toHaveBeenCalledWith(expect.objectContaining({kind: "quantiles", region: expect.objectContaining({shape: expect.objectContaining({regionType: 3})})}));
        await new Promise(done => setTimeout(done));
        expect(range()).toEqual([expect.closeTo(17), 25]);
        stop();
    });

    test("a rule does not wait for a region that has no pixels in the new channel, and goes on in the next one", async () => {
        const {renderConfig, showImage, showRegion, showEmptyRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setClipRegion(5);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        showRegion(2, 0, 25);
        await new Promise(done => setTimeout(done));
        const before = range();
        showImage(3);
        expect(renderConfig.isClipRulePending).toBe(true);
        showEmptyRegion(3);
        expect([renderConfig.isClipRulePending, range()]).toEqual([false, before]);

        showImage(4);
        expect(renderConfig.isClipRulePending).toBe(true);
        showRegion(4, 0, 22);
        await new Promise(done => setTimeout(done));
        expect([renderConfig.isClipRulePending, range()[1]]).toEqual([false, 22]);
        stop();
    });

    test("a region takes the place of a custom range and of the histogram of the cube, and a restored one does not", () => {
        const {renderConfig, showImage, showRegion, range, stop} = createSession();
        showImage(2);
        renderConfig.setUseCubeHistogram(true);
        renderConfig.setCustomScale(1, 2);
        renderConfig.setClipRegion(5);
        showRegion(2, 0, 20);
        expect([range(), renderConfig.isUsingCubeHistogram]).toEqual([[0, 20], false]);
        renderConfig.setUseCubeHistogram(true);
        expect(renderConfig.clipRegionId).toBeNull();

        renderConfig.setCustomScale(1, 2);
        renderConfig.setClipRegion(5, true);
        expect([range(), renderConfig.toConfig().clipRegionId]).toEqual([[1, 2], 5]);
        renderConfig.applyConfig({...renderConfig.toConfig()});
        expect(renderConfig.clipRegionId).toBeNull();
        stop();
    });
});
