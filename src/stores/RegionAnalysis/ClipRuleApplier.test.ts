import {rs} from "@rstest/core";
import type {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}}));
import type {AppStore, PreferenceStore} from "stores";

import {ClipRule, FrameScaling} from "enums";
import type {FrameStore, Pixels} from "stores/Frame";
import {RenderConfigStore} from "stores/Frame/RenderConfigStore/RenderConfigStore";

import {ClipRuleApplier} from "./ClipRuleApplier";

const HISTOGRAM = {numBins: 4, binWidth: 100, firstBinCenter: 50, bins: [1, 1, 1, 1], mean: 200, stdDev: 1};

const PIXELS = {tag: 1} as Pixels;

function createSession() {
    const frame = observable(
        {frameInfo: {fileId: 1, fileInfoExtended: {depth: 9}}, polarizations: [], shown: undefined, chosen: {channel: 0, stokes: 0}, requested: {pixels: PIXELS}} as unknown as FrameStore,
        {frameInfo: false},
        {deep: false}
    );
    const preference = {percentile: 99.9, scaling: FrameScaling.LINEAR, colormap: "inferno"} as PreferenceStore;
    const renderConfig = new RenderConfigStore(preference, frame);
    Object.assign(frame, {renderConfig});
    const sent: {request: {plane: {channel: number; stokes: number}}; answer: (median?: number) => Promise<void>; cancel: ReturnType<typeof rs.fn>}[] = [];
    const calculate = rs.fn(request => {
        const cancel = rs.fn();
        const result = new Promise((resolve, reject) => {
            const answer = async (median?: number) => {
                if (median === undefined) {
                    reject(new Error("no"));
                } else {
                    resolve({result: {median, q1: median - 0.6745, q3: median, mad: 1}, firstChannel: 0});
                }
                await new Promise(done => setTimeout(done));
            };
            sent.push({request, answer, cancel});
        });
        return {result, cancel};
    });
    const animatorStore = observable({isAnimationActive: false});
    const appStore = observable({frames: [frame], animatorStore, isImageAvailable: () => true, regionAnalyses: {calculate}}, {animatorStore: false, regionAnalyses: false}, {deep: false});
    const stop = new ClipRuleApplier(appStore as unknown as AppStore).follow();
    return {frame, renderConfig, sent, animatorStore, appStore, stop};
}

/** The backend sends the histogram with the image. */
function show(frame: FrameStore, channel: number, quartiles?: {median: number; q1: number}) {
    runInAction(() => {
        const histogram = {...HISTOGRAM, ...(quartiles && {quartiles})};
        frame.shown = {channel, stokes: 0, pixels: PIXELS, histogram};
        frame.renderConfig.applyChannelHistogram();
    });
}

describe("ClipRuleApplier", () => {
    test("asks for the quantiles of each plane that the image shows, and only with a rule", async () => {
        const {frame, renderConfig, sent, stop} = createSession();
        show(frame, 2);
        expect(sent).toHaveLength(0);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect(sent.map(({request}) => request)).toEqual([{kind: "quantiles", plane: {channel: 2, stokes: 0, pixels: PIXELS}, region: undefined}]);
        await sent[0].answer(100);
        expect(renderConfig.scaleMinVal).toBeCloseTo(97);
        expect(sent).toHaveLength(1);

        show(frame, 3);
        expect(renderConfig.isClipRulePending).toBe(true);
        await sent[1].answer(200);
        expect(renderConfig.scaleMinVal).toBeCloseTo(197);
        renderConfig.setPercentileRank(90);
        show(frame, 4);
        expect(sent).toHaveLength(2);
        stop();
    });

    test("uses the quartiles that come with the histogram at once, and asks for them when they are missing", async () => {
        const {frame, renderConfig, sent, stop} = createSession();
        renderConfig.setClipRule(ClipRule.ZSCALE);
        show(frame, 2);
        show(frame, 3, {median: 200, q1: 200 - 0.6745});
        expect(sent[0].cancel).toHaveBeenCalled();
        expect(sent).toHaveLength(1);
        expect(renderConfig.scaleMinVal).toBeCloseTo(197);
        expect(renderConfig.isClipRulePending).toBe(false);
        // The noise of a cube is that of its middle channel.
        renderConfig.setUseCubeHistogram(true);
        const quartiles = {median: 300, q1: 299};
        renderConfig.updateCubeHistogram({...HISTOGRAM, quartiles} as CARTA.Histogram.$Properties, 1);
        expect(sent).toHaveLength(2);
        stop();
    });

    test("does not wait for quantiles of a plane that could not be read", () => {
        const {frame, renderConfig, sent, stop} = createSession();
        renderConfig.setClipRule(ClipRule.ZSCALE);
        show(frame, 2, {median: 100, q1: 100 - 0.6745});
        runInAction(() => (frame.shown = {channel: 3, stokes: 0, pixels: PIXELS, histogram: undefined}));
        expect([renderConfig.isClipRulePending, sent.length]).toEqual([false, 0]);
        stop();
    });

    test("does not wait when the first plane could not be read", () => {
        const {frame, renderConfig, stop} = createSession();
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect(renderConfig.isClipRulePending).toBe(true);
        runInAction(() => (frame.shown = {channel: 0, stokes: 0, pixels: PIXELS, histogram: undefined}));
        expect(renderConfig.isClipRulePending).toBe(false);
        // The user chooses a rule for it.
        renderConfig.setClipRule(ClipRule.AUTO);
        expect(renderConfig.isClipRulePending).toBe(false);
        stop();
    });

    test("does not wait when the user chooses the same rule again", async () => {
        const {frame, renderConfig, sent, stop} = createSession();
        show(frame, 2, {median: 100, q1: 100 - 0.6745});
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect(renderConfig.isClipRulePending).toBe(false);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect(renderConfig.isClipRulePending).toBe(false);
        show(frame, 3);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        expect([renderConfig.isClipRulePending, sent.length]).toEqual([true, 1]);
        await sent[0].answer(200);
        expect(renderConfig.isClipRulePending).toBe(false);
        stop();
    });

    test("drops the answer for a plane or a rule that is no longer shown", async () => {
        const {frame, renderConfig, sent, stop} = createSession();
        show(frame, 2);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        show(frame, 3);
        expect(sent[0].cancel).toHaveBeenCalled();
        await sent[1].answer(200);
        await sent[0].answer(100);
        expect(renderConfig.scaleMinVal).toBeCloseTo(197);
        show(frame, 4);
        renderConfig.setCustomScale(1, 2);
        await sent[2].answer(100);
        expect(renderConfig.scaleMinVal).toBe(1);
        stop();
    });

    test("keeps the range during an animation, and chooses it again at its end", async () => {
        const {frame, renderConfig, sent, animatorStore, stop} = createSession();
        show(frame, 2);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        await sent[0].answer(100);
        runInAction(() => (animatorStore.isAnimationActive = true));
        show(frame, 3);
        show(frame, 4);
        expect(sent).toHaveLength(1);
        expect(renderConfig.scaleMinVal).toBeCloseTo(97);
        runInAction(() => (animatorStore.isAnimationActive = false));
        expect(sent[1].request.plane.channel).toBe(4);
        stop();
    });

    test("uses the middle channel for the range of a whole cube, whatever channel is shown", async () => {
        const {frame, renderConfig, sent, stop} = createSession();
        show(frame, 2);
        renderConfig.setClipRule(ClipRule.AUTO);
        await sent[0].answer(100);
        renderConfig.setUseCubeHistogram(true);
        renderConfig.updateCubeHistogram({...HISTOGRAM, binWidth: 1000, firstBinCenter: 500}, 0.5);
        expect(sent).toHaveLength(1);
        renderConfig.updateCubeHistogram({...HISTOGRAM, binWidth: 1000, firstBinCenter: 500}, 1);
        expect(sent[1].request.plane.channel).toBe(4);
        await sent[1].answer(100);
        expect(renderConfig.scaleMaxVal).toBe(4000);
        show(frame, 3);
        expect(sent).toHaveLength(2);
        expect(renderConfig.scaleMaxVal).toBe(4000);
        stop();
    });

    test("uses the percentile when the quantiles fail, and stops for a closed image", async () => {
        const error = rs.spyOn(console, "error").mockImplementation(() => {});
        const {frame, renderConfig, sent, appStore, stop} = createSession();
        renderConfig.setClipRule(ClipRule.AUTO);
        show(frame, 2);
        await sent[0].answer();
        expect(error).toHaveBeenCalled();
        expect([renderConfig.isClipRulePending, renderConfig.clipRule]).toEqual([false, ClipRule.AUTO]);
        expect(renderConfig.scaleMaxVal).toBeGreaterThan(300);
        show(frame, 3);
        runInAction(() => (appStore.frames = []));
        expect(sent[1].cancel).toHaveBeenCalled();
        error.mockRestore();
        stop();
    });
});
