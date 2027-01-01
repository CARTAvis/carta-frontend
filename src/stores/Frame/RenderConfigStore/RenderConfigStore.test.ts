import {rs} from "@rstest/core";

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()}
}));

import {isComputedProp, isObservableProp} from "mobx";

import {ClipRule, FrameScaling} from "enums";
import {type PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {RenderConfigStore} from "./RenderConfigStore";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

interface RenderConfigPreferenceOverrides {
    scalingAlphaLog: number;
    scalingAlphaPower: number;
    scalingAlphaSinh: number;
    scalingAlphaAsinh: number;
    scalingGamma: number;
}

function createRenderConfig(overrides: Partial<RenderConfigPreferenceOverrides> = {}, polarizations: number[] = []): RenderConfigStore {
    const preference = {
        percentile: 99.9,
        scalingAlphaLog: 1_000,
        scalingAlphaPower: 1_000,
        scalingAlphaSinh: 1 / 3,
        scalingAlphaAsinh: 0.1,
        scalingGamma: 1,
        scaling: FrameScaling.LINEAR,
        colormap: "inferno",
        colormapHex: "#FFFFFF",
        colormapHexStart: "#000000",
        colormapHexMiddle: "",
        colormapGamma: 1,
        ...overrides
    } as PreferenceStore;
    const frame = {polarizations, getIntensityFactorFrom: () => 1} as unknown as FrameStore;
    return new RenderConfigStore(preference, frame);
}

describe("RenderConfigStore alpha validation", () => {
    test("sanitizes alpha values loaded from preferences", () => {
        const renderConfig = createRenderConfig({
            scalingAlphaLog: 1e300,
            scalingAlphaPower: 1e-300,
            scalingAlphaSinh: Number.POSITIVE_INFINITY,
            scalingAlphaAsinh: Number.NaN,
            scalingGamma: Number.POSITIVE_INFINITY
        });

        expect(renderConfig.alphaLog).toBe(1_000_000);
        expect(renderConfig.alphaPower).toBe(0.000001);
        expect(renderConfig.alphaSinh).toBeCloseTo(1 / 3);
        expect(renderConfig.alphaAsinh).toBe(0.1);
        expect(renderConfig.gamma).toBe(0.3);
    });

    test("clamps finite setter values and rejects non-finite values", () => {
        const renderConfig = createRenderConfig();
        renderConfig.setScaling(FrameScaling.LOG);

        renderConfig.setAlpha(1e300);
        expect(renderConfig.alphaLog).toBe(1_000_000);

        renderConfig.setAlpha(Number.NaN);
        expect(renderConfig.alphaLog).toBe(1_000_000);

        renderConfig.setGamma(1e300);
        expect(renderConfig.gamma).toBe(10);

        renderConfig.setGamma(Number.NaN);
        expect(renderConfig.gamma).toBe(10);
    });

    test("updates Log without changing Gamma while Gamma preview is active", () => {
        const renderConfig = createRenderConfig({scalingAlphaLog: 5});
        renderConfig.setGamma(1.5);
        renderConfig.setScaling(FrameScaling.GAMMA);

        renderConfig.setScalingParameter(FrameScaling.LOG, 1_000);

        expect(renderConfig.alphaLog).toBe(1_000);
        expect(renderConfig.gamma).toBe(1.5);
    });

    test.each([
        [FrameScaling.LOG, "alphaLog", 25],
        [FrameScaling.POWER, "alphaPower", 0.5],
        [FrameScaling.SINH, "alphaSinh", 0.6],
        [FrameScaling.ASINH, "alphaAsinh", 0.2],
        [FrameScaling.GAMMA, "gamma", 1.5]
    ] as const)("updates only the parameter for scaling %s", (scaling, property, value) => {
        const renderConfig = createRenderConfig();
        const originalValues = {
            alphaLog: renderConfig.alphaLog,
            alphaPower: renderConfig.alphaPower,
            alphaSinh: renderConfig.alphaSinh,
            alphaAsinh: renderConfig.alphaAsinh,
            gamma: renderConfig.gamma
        };

        renderConfig.setScalingParameter(scaling, value);

        expect(renderConfig[property]).toBe(value);
        for (const [otherProperty, originalValue] of Object.entries(originalValues)) {
            if (otherProperty !== property) {
                expect(renderConfig[otherProperty]).toBe(originalValue);
            }
        }
    });

    test("sanitizes current workspace alpha values", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({alphaLog: 1e300, alphaPower: 1e300, alphaSinh: 1e-300, alphaAsinh: Number.POSITIVE_INFINITY, gamma: 1e300});

        expect(renderConfig.alphaLog).toBe(1_000_000);
        expect(renderConfig.alphaPower).toBe(1_000_000);
        expect(renderConfig.alphaSinh).toBe(0.05);
        expect(renderConfig.alphaAsinh).toBe(0.1);
        expect(renderConfig.gamma).toBe(10);
    });

    test("ignores unsupported workspace scaling values", () => {
        const renderConfig = createRenderConfig();
        renderConfig.setScaling(FrameScaling.LOG);

        renderConfig.applyConfig({scaling: FrameScaling.EXP});
        expect(renderConfig.scaling).toBe(FrameScaling.LOG);

        renderConfig.applyConfig({scaling: FrameScaling.ASINH});
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
    });
});

describe("RenderConfigStore workspace round trip", () => {
    test("writes only fields the workspace schema declares", () => {
        const renderConfig = createRenderConfig();

        const declared = WORKSPACE_SCHEMA.definitions["render-config"].properties;

        expect(Object.keys(renderConfig.toConfig()).filter(key => !(key in declared))).toEqual([]);
    });

    test("returns the applied config", () => {
        const renderConfig = createRenderConfig();
        const config = {
            scaling: FrameScaling.LOG,
            colorMap: "viridis",
            bias: 0.1,
            contrast: 1.2,
            gamma: 2,
            alphaLog: 500,
            alphaPower: 500,
            alphaSinh: 0.2,
            alphaAsinh: 0.2,
            inverted: true,
            selectedPercentile: [90],
            scaleMin: [0],
            scaleMax: [1],
            visible: false
        };

        renderConfig.applyConfig(config);

        expect(renderConfig.toConfig()).toEqual({...config, customColormapHexStart: "#000000", customColormapHexEnd: "#FFFFFF", useCubeHistogram: false, useCubeHistogramContours: false});
    });
});

/** A histogram with four bins of one count each, from 0 to 4. */
/** Does what `FrameStore.show` does with a new histogram. */
function showHistogram(renderConfig: RenderConfigStore, histogram: object) {
    Object.assign((renderConfig as unknown as {frame: object}).frame, {shown: {channel: 0, stokes: 0, placeKey: "", histogram}});
    renderConfig.applyChannelHistogram();
}

const HISTOGRAM = {numBins: 4, binWidth: 1, firstBinCenter: 0.5, bins: [1, 1, 1, 1], mean: 2, stdDev: 1};

test("the 100% limits are the outer edges of the first and the last bin", () => {
    const renderConfig = createRenderConfig();
    showHistogram(renderConfig, HISTOGRAM);
    renderConfig.setPercentileRank(100);

    expect([renderConfig.histogramMin, renderConfig.histogramMax]).toEqual([0, 4]);
    expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([0, 4]);
});

test.each([-1, 0, 1])("applies a preview limit of %s to both ends of the range", limit => {
    const renderConfig = createRenderConfig();
    renderConfig.setCustomScale(-5, 5);

    renderConfig.setPreviewHistogramMin(limit);
    renderConfig.setPreviewHistogramMax(limit);
    expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([limit, limit]);

    renderConfig.setPreviewHistogramMin(null);
    renderConfig.setPreviewHistogramMax(null);
    expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([-5, 5]);
});

describe("RenderConfigStore workspace restore", () => {
    test("saves the colors of a custom colormap", () => {
        const renderConfig = createRenderConfig();
        renderConfig.setColorMap(RenderConfigStore.COLOR_MAPS_CUSTOM);
        renderConfig.setCustomHexStart("#112233");
        renderConfig.setCustomHexEnd("#445566");

        expect(renderConfig.toConfig()).toEqual(expect.objectContaining({colorMap: RenderConfigStore.COLOR_MAPS_CUSTOM, customColormapHexStart: "#112233", customColormapHexEnd: "#445566"}));
    });

    test("restores both colors of a custom colormap", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({colorMap: RenderConfigStore.COLOR_MAPS_CUSTOM, customColormapHexStart: "#112233", customColormapHexEnd: "#445566"});

        expect(renderConfig.colorMap).toBe(RenderConfigStore.COLOR_MAPS_CUSTOM);
        expect(renderConfig.customColormapHexStart).toBe("#112233");
        expect(renderConfig.customColormapHexEnd).toBe("#445566");
    });

    test("restores the middle color and the midtones, and sets them back for a workspace of two colors", () => {
        const custom = {start: "#112233", middle: "#ffffff", end: "#445566", gamma: 2.2};
        const saved = createRenderConfig();
        saved.setColormapStyle({colormap: "custom", numSteps: 8, custom});
        const config = JSON.parse(JSON.stringify(saved.toConfig()));
        expect(config).toMatchObject({customColormapHexMiddle: "#ffffff", customColormapGamma: 2.2});

        const renderConfig = createRenderConfig();
        renderConfig.applyConfig(config);
        expect(renderConfig.colormapStyle).toEqual({colormap: "custom", inverted: false, numSteps: 8, custom});

        const other = createRenderConfig();
        other.updateFrom(renderConfig);
        expect(other.customColormap).toEqual(custom);

        renderConfig.applyConfig({customColormapHexStart: "#000000", customColormapHexEnd: "#00ff00"});
        expect(renderConfig.customColormap).toEqual({start: "#000000", middle: "", end: "#00ff00", gamma: 1});
        expect(renderConfig.toConfig()).toMatchObject({customColormapHexMiddle: undefined, customColormapGamma: undefined});
    });

    test("keeps its own custom colormap colors when a workspace saved none", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({colorMap: RenderConfigStore.COLOR_MAPS_CUSTOM});

        expect(renderConfig.customColormapHexStart).toBe("#000000");
        expect(renderConfig.customColormapHexEnd).toBe("#FFFFFF");
    });

    test("restores a cube histogram percentile as saved, without taking it from the channel histogram", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({useCubeHistogram: true, useCubeHistogramContours: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});
        showHistogram(renderConfig, HISTOGRAM);

        expect(renderConfig.isUsingCubeHistogram).toBe(true);
        expect(renderConfig.isUsingCubeHistogramContours).toBe(true);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([-1, 9]);
    });

    test("keeps a restored range while the cube histogram streams, and takes the percentile from the complete one", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});

        renderConfig.awaitCompleteCubeHistogram();
        renderConfig.updateCubeHistogram(HISTOGRAM, 0.75);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([-1, 9]);

        renderConfig.updateCubeHistogram(HISTOGRAM, 1);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([0, 4]);
    });

    test("follows a streaming cube histogram when no restore is waiting for it", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});

        renderConfig.updateCubeHistogram(HISTOGRAM, 0.75);

        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([0, 4]);
    });

    test("keeps a restored range as a custom one when its cube histogram does not come", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});
        renderConfig.awaitCompleteCubeHistogram();

        renderConfig.keepRangeWithoutCubeHistogram();
        showHistogram(renderConfig, HISTOGRAM);

        expect(renderConfig.isUsingCubeHistogram).toBe(false);
        expect(renderConfig.selectedPercentileVal).toBe(-1);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([-1, 9]);
    });

    test("keeps the range of the polarization it is told to, as a custom one", () => {
        const renderConfig = createRenderConfig({}, [1, 2]);
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [99.5, 100], scaleMin: [-1, -2], scaleMax: [9, 8]});

        renderConfig.keepRangeWithoutCubeHistogram(1);

        expect(renderConfig.selectedPercentile).toEqual([99.5, -1]);
        expect(renderConfig.scaleMax).toEqual([9, 8]);
    });

    test("keeps a range for each polarization when the workspace saved another number of them", () => {
        const renderConfig = createRenderConfig({}, [1, 2, 3]);
        renderConfig.applyConfig({scaleMin: [-5], scaleMax: [], selectedPercentile: [-1, 99, 98, 97]});
        expect([renderConfig.scaleMin, renderConfig.scaleMax, renderConfig.selectedPercentile]).toEqual([
            [-5, 0, 0],
            [1, 1, 1],
            [-1, 99, 98]
        ]);
    });

    test("forgets that the cube histogram was asked for once it is cleared", () => {
        const renderConfig = createRenderConfig();

        renderConfig.markCubeHistogramRequested();
        renderConfig.updateCubeHistogram(HISTOGRAM, 0.75);
        expect(renderConfig.isCubeHistogramRequested).toBe(true);

        renderConfig.updateCubeHistogram(null, 0);
        expect(renderConfig.isCubeHistogramRequested).toBe(false);
    });

    test("keeps a restored custom range when a histogram arrives", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({selectedPercentile: [-1], scaleMin: [2], scaleMax: [3]});
        showHistogram(renderConfig, HISTOGRAM);

        expect(renderConfig.selectedPercentileVal).toBe(-1);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([2, 3]);
    });
});

describe("the rule for the clip range", () => {
    /** Values from 0 to 400, and noise with a standard deviation of 1 around 100 */
    const wideHistogram = {numBins: 4, binWidth: 100, firstBinCenter: 50, bins: [1, 1, 1, 1], mean: 200, stdDev: 1};
    const quantiles = {median: 100, q1: 100 - 0.6745};
    const rangeOf = (renderConfig: RenderConfigStore) => [renderConfig.scaleMinVal, renderConfig.scaleMaxVal];

    function createClipped(rule = ClipRule.ZSCALE) {
        const renderConfig = createRenderConfig();
        showHistogram(renderConfig, wideHistogram);
        renderConfig.setClipRule(rule);
        renderConfig.applyClipRule(quantiles);
        return renderConfig;
    }

    test("sets the scaling, its alpha and the range", () => {
        const renderConfig = createClipped(ClipRule.AUTO);
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
        expect(renderConfig.alphaAsinh).toBeCloseTo(3 / 303);
        expect(renderConfig.scaleMinVal).toBeCloseTo(97);
        expect(renderConfig.scaleMaxVal).toBe(400);
        expect(renderConfig.isClipRulePending).toBe(false);
    });

    test("keeps the range of the last plane until the rule is applied to the next one", () => {
        const renderConfig = createClipped();
        const before = rangeOf(renderConfig);
        showHistogram(renderConfig, {...wideHistogram, firstBinCenter: 1050});
        expect(rangeOf(renderConfig)).toEqual(before);
        expect(renderConfig.clipRule).toBe(ClipRule.ZSCALE);
    });

    test("the range is that of the channel, except a custom one and that of the cube", () => {
        const renderConfig = createClipped();
        expect(renderConfig.isRangeOfChannel).toBe(true);
        renderConfig.setPercentileRank(99);
        expect(renderConfig.isRangeOfChannel).toBe(true);
        renderConfig.setUseCubeHistogram(true);
        expect(renderConfig.isRangeOfChannel).toBe(false);
        renderConfig.setUseCubeHistogram(false);
        renderConfig.setCustomScale(0, 1);
        expect(renderConfig.isRangeOfChannel).toBe(false);
    });

    test("a new image, and a new polarization, shows the percentile first", () => {
        const preference = {percentile: 100, clipRule: ClipRule.AUTO, scaling: FrameScaling.LINEAR, colormap: "inferno"} as PreferenceStore;
        const renderConfig = new RenderConfigStore(preference, {polarizations: [1, 2]} as unknown as FrameStore);
        expect([renderConfig.clipRule, renderConfig.isClipRulePending]).toEqual([ClipRule.AUTO, true]);
        showHistogram(renderConfig, wideHistogram);
        expect(rangeOf(renderConfig)).toEqual([0, 400]);
        renderConfig.applyClipRule(quantiles);
        expect(renderConfig.scaleMinVal).toBeCloseTo(97);
        renderConfig.setStokesIndex(1);
        showHistogram(renderConfig, wideHistogram);
        expect(rangeOf(renderConfig)).toEqual([0, 400]);
    });

    test("a plane without noise has the percentile, and the rule stays", () => {
        const renderConfig = createClipped();
        renderConfig.applyClipRule({median: 0, q1: 0});
        expect(renderConfig.scaleMaxVal).toBeGreaterThan(300);
        expect(renderConfig.clipRule).toBe(ClipRule.ZSCALE);
        renderConfig.applyClipRule(quantiles);
        expect(renderConfig.scaleMaxVal).toBeCloseTo(106.8);
    });

    test.each<[string, (renderConfig: RenderConfigStore) => void]>([
        ["a custom range", c => c.setCustomScale(1, 2)],
        ["another scaling", c => c.setScaling(FrameScaling.LOG)],
        ["the custom percentile", c => c.setPercentileRank(-1)]
    ])("%s ends it, and the range no longer follows the histogram", (_, change) => {
        const renderConfig = createClipped();
        change(renderConfig);
        const range = rangeOf(renderConfig);
        expect([renderConfig.clipRule, renderConfig.isClipRulePending, renderConfig.selectedPercentileVal]).toEqual([null, false, -1]);
        showHistogram(renderConfig, {...wideHistogram, firstBinCenter: 1050});
        renderConfig.applyClipRule(quantiles);
        expect(rangeOf(renderConfig)).toEqual(range);
    });

    test("only the alpha of the scaling in use ends it", () => {
        const renderConfig = createClipped(ClipRule.AUTO);
        renderConfig.setGamma(2);
        renderConfig.previewScaling(FrameScaling.LOG);
        renderConfig.previewScaling(FrameScaling.ASINH);
        expect(renderConfig.clipRule).toBe(ClipRule.AUTO);
        renderConfig.setAlpha(0.5);
        expect(renderConfig.clipRule).toBeNull();
    });

    test("a percentile ends it, and the preferences bring it back", () => {
        const renderConfig = createClipped();
        renderConfig.setPercentileRank(100);
        expect([renderConfig.clipRule, renderConfig.selectedPercentileVal, ...rangeOf(renderConfig)]).toEqual([null, 100, 0, 400]);
        (renderConfig.preference as {clipRule: ClipRule}).clipRule = ClipRule.AUTO;
        renderConfig.resetClip();
        expect([renderConfig.clipRule, renderConfig.selectedPercentileVal]).toEqual([ClipRule.AUTO, 99.9]);
    });

    test("undoing it brings back the scaling and the percentile from before the first rule", () => {
        const renderConfig = createRenderConfig();
        showHistogram(renderConfig, wideHistogram);
        renderConfig.setScaling(FrameScaling.ASINH);
        renderConfig.setAlpha(0.5);
        renderConfig.setPercentileRank(100);
        for (const rule of [ClipRule.AUTO, ClipRule.ZSCALE]) {
            renderConfig.setClipRule(rule);
            renderConfig.applyClipRule(quantiles);
        }
        renderConfig.undoClipRule();
        expect([renderConfig.clipRule, renderConfig.isClipRulePending, renderConfig.scaling, renderConfig.alphaAsinh]).toEqual([null, false, FrameScaling.ASINH, 0.5]);
        expect([renderConfig.selectedPercentileVal, ...rangeOf(renderConfig)]).toEqual([100, 0, 400]);
        showHistogram(renderConfig, {...wideHistogram, firstBinCenter: 1050});
        expect(rangeOf(renderConfig)).toEqual([1000, 1400]);
    });

    test("undoing it brings back a custom range, and does nothing without a rule", () => {
        const renderConfig = createRenderConfig();
        showHistogram(renderConfig, wideHistogram);
        renderConfig.setCustomScale(5, 50);
        renderConfig.setClipRule(ClipRule.ZSCALE);
        renderConfig.applyClipRule(quantiles);
        renderConfig.undoClipRule();
        expect([renderConfig.selectedPercentileVal, ...rangeOf(renderConfig)]).toEqual([-1, 5, 50]);
        renderConfig.setCustomScale(6, 60);
        renderConfig.undoClipRule();
        expect(rangeOf(renderConfig)).toEqual([6, 60]);
    });

    test("an image that was opened with a rule goes to the scaling of the preferences and the percentile", () => {
        const preference = {percentile: 100, clipRule: ClipRule.AUTO, scaling: FrameScaling.LINEAR, colormap: "inferno"} as PreferenceStore;
        const renderConfig = new RenderConfigStore(preference, {polarizations: [1]} as unknown as FrameStore);
        showHistogram(renderConfig, wideHistogram);
        renderConfig.applyClipRule(quantiles);
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
        renderConfig.undoClipRule();
        expect([renderConfig.scaling, ...rangeOf(renderConfig)]).toEqual([FrameScaling.LINEAR, 0, 400]);
    });

    test("a workspace brings back the rule with its range, or no rule", () => {
        const config = createClipped().toConfig();
        const restored = createRenderConfig();
        restored.applyConfig(JSON.parse(JSON.stringify(config)));
        showHistogram(restored, wideHistogram);
        expect(restored.clipRule).toBe(ClipRule.ZSCALE);
        expect(restored.scaleMaxVal).toBeCloseTo(106.8);
        restored.applyConfig({selectedPercentile: [90], scaleMin: [0], scaleMax: [1]});
        expect(restored.clipRule).toBeNull();
        restored.applyConfig({clipRule: "other" as ClipRule});
        expect(restored.clipRule).toBeNull();
    });

    test("a matched image takes the range and has no rule of its own", () => {
        const renderConfig = createClipped();
        const matched = createRenderConfig();
        matched.setClipRule(ClipRule.AUTO);
        matched.updateFrom(renderConfig);
        expect(matched.clipRule).toBeNull();
        expect(rangeOf(matched)).toEqual(rangeOf(renderConfig));
    });
});

describe("the settings of the colormap", () => {
    // Matched images share these settings, and a workspace saves them. Each one has a value that is not its default.
    const colormapSettings = {
        isInverted: true,
        numSteps: 8,
        customColormapHexStart: "#112233",
        customColormapHexMiddle: "#445566",
        customColormapHexEnd: "#778899",
        customColormapGamma: 2.2
    };
    // The other settings, and values that belong to the shown plane or the view.
    const otherObservables = [
        ["scaling", "alphaLog", "alphaPower", "alphaSinh", "alphaAsinh", "gamma", "bias", "contrast", "isVisible"],
        ["colorMapIndex", "customColormapName"],
        ["clipRule", "isClipRulePending", "clipRegionId", "clipRegionHistogram", "selectedPercentile", "scaleMin", "scaleMax", "stokesIndex"],
        ["cubeHistogram", "isUsingCubeHistogram", "isUsingCubeHistogramContours", "cubeHistogramProgress", "isCubeHistogramRequested", "hasCubeHistogramFailed"],
        ["previewHistogramMax", "previewHistogramMin"]
    ].flat();

    // If this fails for a new observable, add it to one of the lists above. A setting of the colormap belongs to the first one.
    test("every observable of the store is in one of the lists", () => {
        const renderConfig = createRenderConfig();
        const observables = Object.getOwnPropertyNames(renderConfig).filter(name => isObservableProp(renderConfig, name) && !isComputedProp(renderConfig, name));

        expect(observables.sort()).toEqual([...Object.keys(colormapSettings), ...otherObservables].sort());
    });

    test("are saved, restored and shared", () => {
        const renderConfig = createRenderConfig();
        Object.assign(renderConfig, colormapSettings);

        const restored = createRenderConfig();
        restored.applyConfig(JSON.parse(JSON.stringify(renderConfig.toConfig())));
        expect(restored).toMatchObject(colormapSettings);

        const matched = createRenderConfig();
        matched.updateFrom(renderConfig);
        expect(matched).toMatchObject(colormapSettings);
    });

    test.each([
        ["numSteps", 1],
        ["customColormapGamma", 0.01]
    ])("%s has the limits of the workspace schema", (name, step) => {
        const {minimum, maximum} = WORKSPACE_SCHEMA.definitions["render-config"].properties[name];
        const isRestored = (value: number) => {
            const renderConfig = createRenderConfig();
            renderConfig.applyConfig({[name]: value});
            return renderConfig[name as "numSteps" | "customColormapGamma"] === value;
        };

        expect([minimum - step, minimum, maximum, maximum + step].map(isRestored)).toEqual([false, true, true, false]);
    });

    test("a workspace with wrong colors keeps the ends of the image, and has no middle", () => {
        const renderConfig = createRenderConfig();
        renderConfig.setCustomColormap({start: "#112233", middle: "#445566", end: "#778899"});

        renderConfig.applyConfig({customColormapHexStart: "nonsense", customColormapHexMiddle: "nonsense", customColormapHexEnd: "nonsense"});

        expect(renderConfig.customColormap).toEqual({name: undefined, start: "#112233", middle: "", end: "#778899", gamma: 1});
    });
});

describe("a colormap with steps", () => {
    test("has only sensible numbers of colors", () => {
        const renderConfig = createRenderConfig();
        for (const [given, expected] of [
            [8, 8],
            [1, 0],
            [2, 2],
            [65, 0],
            [64, 64],
            [2.5, 0],
            [NaN, 0]
        ]) {
            renderConfig.setNumSteps(given);
            expect(renderConfig.numSteps).toBe(expected);
        }
    });

    test("goes into a workspace only with steps, and an old workspace is smooth", () => {
        const renderConfig = createRenderConfig();
        expect(JSON.parse(JSON.stringify(renderConfig.toConfig()))).not.toHaveProperty("numSteps");
        renderConfig.setNumSteps(5);
        const restored = createRenderConfig();
        restored.applyConfig(renderConfig.toConfig());
        expect(restored.numSteps).toBe(5);
        restored.applyConfig({scaleMin: [0]});
        expect(restored.numSteps).toBe(0);
        restored.applyConfig({numSteps: 1000});
        expect(restored.numSteps).toBe(0);
    });

    test("is shared with matched images, and shown in the colorbar", () => {
        const renderConfig = createRenderConfig();
        renderConfig.setColorMap("custom");
        renderConfig.setNumSteps(4);
        const colors = renderConfig.colorscaleArray.filter(value => typeof value === "string");
        expect(new Set(colors)).toEqual(new Set(["rgb(0, 0, 0, 255)", "rgb(85, 85, 85, 255)", "rgb(170, 170, 170, 255)", "rgb(255, 255, 255, 255)"]));
        const matched = createRenderConfig();
        matched.updateFrom(renderConfig);
        expect(matched.numSteps).toBe(4);
    });
});

test("a matched image takes the range through the unit of the reference", () => {
    const factors = {reference: 1, first: 10, second: 1000 as number | undefined};
    const create = (name: "reference" | "first" | "second") => {
        const renderConfig = createRenderConfig();
        const frame = {getIntensityFactorFrom: () => factors[name], renderConfig};
        Object.assign(renderConfig, {frame});
        return {frame: frame as unknown as FrameStore, renderConfig};
    };
    const [reference, first, second] = [create("reference"), create("first"), create("second")];
    first.renderConfig.setCustomScale(-10, 50);
    reference.renderConfig.updateFrom(first.renderConfig, reference.frame);
    second.renderConfig.updateFrom(first.renderConfig, reference.frame);
    expect([reference.renderConfig.scaleMinVal, reference.renderConfig.scaleMaxVal]).toEqual([-1, 5]);
    expect([second.renderConfig.scaleMinVal, second.renderConfig.scaleMaxVal]).toEqual([-1000, 5000]);
    // A channel without a beam has no factor. The range stays as it is.
    factors.second = undefined;
    second.renderConfig.updateFrom(createRenderConfig(), reference.frame);
    expect(second.renderConfig.scaleMaxVal).toBe(5000);
});
