import {rs} from "@rstest/core";

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()}
}));

import {FrameScaling} from "enums";
import {type PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {reduceNoise} from "utilities/scaling/noiseReduction";

import {RenderConfigStore} from "./RenderConfigStore";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_2.json");

interface RenderConfigPreferenceOverrides {
    scalingAlphaLog: number;
    scalingAlphaPower: number;
    scalingAlphaSinh: number;
    scalingAlphaAsinh: number;
    scalingGamma: number;
    isAutoScaling: boolean;
    noiseReduction: number;
}

function createRenderConfig(overrides: Partial<RenderConfigPreferenceOverrides> = {}): RenderConfigStore {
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
        ...overrides
    } as PreferenceStore;
    const frame = {polarizations: []} as unknown as FrameStore;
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

/** A histogram with four bins of one count each, from 0 to 5, as the store reads its bin edges. */
const HISTOGRAM = {numBins: 4, binWidth: 1, firstBinCenter: 0.5, bins: [1, 1, 1, 1], mean: 2, stdDev: 1};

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

    test("keeps its own custom colormap colors when a workspace saved none", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({colorMap: RenderConfigStore.COLOR_MAPS_CUSTOM});

        expect(renderConfig.customColormapHexStart).toBe("#000000");
        expect(renderConfig.customColormapHexEnd).toBe("#FFFFFF");
    });

    test("restores a cube histogram percentile as saved, without taking it from the channel histogram", () => {
        const renderConfig = createRenderConfig();

        renderConfig.applyConfig({useCubeHistogram: true, useCubeHistogramContours: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});
        renderConfig.updateChannelHistogram(HISTOGRAM);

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
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([0, 5]);
    });

    test("follows a streaming cube histogram when no restore is waiting for it", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});

        renderConfig.updateCubeHistogram(HISTOGRAM, 0.75);

        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([0, 5]);
    });

    test("keeps a restored range as a custom one when its cube histogram does not come", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [100], scaleMin: [-1], scaleMax: [9]});
        renderConfig.awaitCompleteCubeHistogram();

        renderConfig.keepRangeWithoutCubeHistogram();
        renderConfig.updateChannelHistogram(HISTOGRAM);

        expect(renderConfig.isUsingCubeHistogram).toBe(false);
        expect(renderConfig.selectedPercentileVal).toBe(-1);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([-1, 9]);
    });

    test("keeps the range of the polarization it is told to, as a custom one", () => {
        const renderConfig = createRenderConfig();
        renderConfig.applyConfig({useCubeHistogram: true, selectedPercentile: [99.5, 100], scaleMin: [-1, -2], scaleMax: [9, 8]});

        renderConfig.keepRangeWithoutCubeHistogram(1);

        expect(renderConfig.selectedPercentile).toEqual([99.5, -1]);
        expect(renderConfig.scaleMax).toEqual([9, 8]);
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
        renderConfig.updateChannelHistogram(HISTOGRAM);

        expect(renderConfig.selectedPercentileVal).toBe(-1);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([2, 3]);
    });
});

describe("RenderConfigStore auto scaling", () => {
    // One bin holds all the noise, and a source is far above it.
    const coarseHistogram = {numBins: 100, binWidth: 10, firstBinCenter: 0, bins: [9900, ...new Array(98).fill(0), 100]};

    function answer(renderConfig: RenderConfigStore, overrides: {channel?: number; min?: number} = {}) {
        const {channel, numBins, min, max} = renderConfig.noiseHistogramRequest!;
        const binWidth = (max - min) / numBins;
        // The noise has a sigma of 0.5 around 0. The first request covers -5 to 85.
        const bins = Array.from({length: numBins}, (_, i) => {
            const x = min + (i + 0.5) * binWidth;
            return Math.round((9900 * binWidth * Math.exp(-2 * x * x)) / (0.5 * Math.sqrt(2 * Math.PI)));
        });
        return renderConfig.receiveNoiseHistogram({
            regionId: -1,
            channel: overrides.channel ?? channel,
            config: {fixedNumBins: true, numBins, fixedBounds: true, bounds: {min: overrides.min ?? min, max}},
            histograms: {numBins, binWidth, firstBinCenter: min + binWidth / 2, bins}
        });
    }

    function finish(renderConfig: RenderConfigStore) {
        for (let i = 0; i < 10 && renderConfig.noiseHistogramRequest; i++) {
            expect(answer(renderConfig)).toBe(true);
        }
        expect(renderConfig.noiseHistogramRequest).toBeNull();
    }

    function createAuto() {
        const renderConfig = createRenderConfig({isAutoScaling: true});
        renderConfig.updateChannelHistogram(coarseHistogram);
        return renderConfig;
    }

    test("is off unless the preference is on", () => {
        const renderConfig = createRenderConfig();
        renderConfig.updateChannelHistogram(coarseHistogram);
        expect(renderConfig.isAutoScaling).toBe(false);
        expect(renderConfig.noiseHistogramRequest).toBeNull();
        expect(renderConfig.selectedPercentileVal).toBe(99.9);
    });

    test("requests finer histograms, and then sets the scaling and the range", () => {
        const renderConfig = createAuto();
        expect(renderConfig.noiseHistogramRequest).not.toBeNull();
        // Until the answer comes, the image has a percentile range and its scaling.
        expect(renderConfig.scaling).toBe(FrameScaling.LINEAR);
        expect(renderConfig.scaleMaxVal).toBeGreaterThan(900);

        finish(renderConfig);
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
        expect(renderConfig.scaleMaxVal).toBeGreaterThan(900);
        expect(renderConfig.isAutoScaling).toBe(true);
        expect(renderConfig.selectedPercentileVal).toBe(-1);
    });

    test("keeps the scaling for another channel, and updates the range without another request", () => {
        const renderConfig = createAuto();
        finish(renderConfig);
        renderConfig.setHistChannel(1);
        renderConfig.updateChannelHistogram({...coarseHistogram, binWidth: 20});
        expect(renderConfig.noiseHistogramRequest).toBeNull();
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
        expect(renderConfig.scaleMaxVal).toBeGreaterThan(1900);
    });

    test("takes only the histograms that it requested", () => {
        const renderConfig = createAuto();
        expect(answer(renderConfig, {channel: 7})).toBe(false);
        expect(answer(renderConfig, {min: -1234})).toBe(false);
        expect(renderConfig.receiveNoiseHistogram({regionId: -1, channel: 0, config: {fixedNumBins: false, fixedBounds: false}, histograms: coarseHistogram})).toBe(false);
        expect(renderConfig.scaling).toBe(FrameScaling.LINEAR);
    });

    test("does not use an answer that comes after the user set the range", () => {
        const renderConfig = createAuto();
        const request = renderConfig.noiseHistogramRequest!;
        renderConfig.setCustomScale(1, 2);
        const isTaken = renderConfig.receiveNoiseHistogram({
            regionId: -1,
            channel: request.channel,
            config: {fixedNumBins: true, numBins: request.numBins, fixedBounds: true, bounds: {min: request.min, max: request.max}},
            histograms: coarseHistogram
        });
        // The histogram is still not one for a widget.
        expect(isTaken).toBe(true);
        expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual([1, 2]);
    });

    test.each<[string, (renderConfig: RenderConfigStore) => void]>([
        ["a percentile", r => r.setPercentileRank(95)],
        ["a range", r => r.setCustomScale(0, 1)],
        ["a scaling", r => r.setScaling(FrameScaling.LOG)],
        ["an alpha", r => r.setScalingParameter(FrameScaling.ASINH, 0.5)],
        ["a matched image", r => r.updateFrom(createRenderConfig())],
        ["a workspace", r => r.applyConfig({scaling: FrameScaling.SQRT})]
    ])("ends when %s sets the rendering", (_, change) => {
        const renderConfig = createAuto();
        change(renderConfig);
        expect(renderConfig.isAutoScaling).toBe(false);
        expect(renderConfig.noiseHistogramRequest).toBeNull();
    });

    test("goes on after a preview of a scaling, and starts again on request", () => {
        const renderConfig = createAuto();
        finish(renderConfig);
        renderConfig.previewScaling(FrameScaling.LOG);
        renderConfig.previewScaling(FrameScaling.ASINH);
        expect(renderConfig.isAutoScaling).toBe(true);

        renderConfig.setPercentileRank(90);
        renderConfig.setScaling(FrameScaling.LINEAR);
        renderConfig.startAutoScaling();
        finish(renderConfig);
        expect(renderConfig.scaling).toBe(FrameScaling.ASINH);
    });

    test("saves the result in a workspace as a custom range", () => {
        const renderConfig = createAuto();
        finish(renderConfig);
        const restored = createRenderConfig({isAutoScaling: true});
        restored.applyConfig(renderConfig.toConfig());
        restored.updateChannelHistogram({...coarseHistogram, binWidth: 20});
        expect(restored.scaling).toBe(renderConfig.scaling);
        expect(restored.alphaAsinh).toBe(renderConfig.alphaAsinh);
        expect([restored.scaleMinVal, restored.scaleMaxVal]).toEqual([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]);
    });

    describe("noise reduction", () => {
        const withReduction = (noiseReduction = 2) => {
            const renderConfig = createRenderConfig({noiseReduction});
            renderConfig.updateChannelHistogram(coarseHistogram);
            return renderConfig;
        };

        test("is off by default, and then does not measure the noise", () => {
            const renderConfig = createRenderConfig();
            renderConfig.updateChannelHistogram(coarseHistogram);
            expect(renderConfig.noiseReduction).toBe(0);
            expect(renderConfig.noiseHistogramRequest).toBeNull();
            expect(renderConfig.noiseCurve).toBeNull();
        });

        test("measures the noise without auto scaling, and does not change the scaling or the range", () => {
            const renderConfig = withReduction();
            const range = [renderConfig.scaleMinVal, renderConfig.scaleMaxVal];
            expect(renderConfig.noiseCurve).toBeNull();
            finish(renderConfig);
            const curve = renderConfig.noiseCurve!;
            const width = range[1] - range[0];
            expect(range[0] + curve.center * width).toBeCloseTo(0, 1);
            expect((curve.width * width) / 0.5).toBeCloseTo(2, 1);
            expect(renderConfig.scaling).toBe(FrameScaling.LINEAR);
            expect([renderConfig.scaleMinVal, renderConfig.scaleMaxVal]).toEqual(range);
            expect(renderConfig.selectedPercentileVal).toBe(99.9);
        });

        test("goes on when the user sets the range or the scaling, and stops when it is turned off", () => {
            const renderConfig = withReduction();
            finish(renderConfig);
            renderConfig.setCustomScale(-5, 5);
            renderConfig.setScaling(FrameScaling.ASINH);
            expect(renderConfig.noiseCurve?.center).toBeCloseTo(0.5, 1);
            expect(renderConfig.noiseHistogramRequest).toBeNull();
            renderConfig.setNoiseReduction(0);
            expect(renderConfig.noiseCurve).toBeNull();
        });

        test("uses the noise that auto scaling measured, and keeps auto scaling", () => {
            const renderConfig = createAuto();
            finish(renderConfig);
            renderConfig.setNoiseReduction(3);
            expect(renderConfig.noiseHistogramRequest).toBeNull();
            expect(renderConfig.noiseCurve).not.toBeNull();
            expect(renderConfig.isAutoScaling).toBe(true);
        });

        test("takes the strength and the noise of a matched image, without a request of its own", () => {
            const renderConfig = withReduction();
            finish(renderConfig);
            const matched = createRenderConfig();
            matched.updateFrom(renderConfig);
            matched.updateChannelHistogram(coarseHistogram);
            expect(matched.noiseCurve).toEqual(renderConfig.noiseCurve);
            expect(matched.noiseHistogramRequest).toBeNull();
        });

        test("limits the strength, and ignores a value that is not a number", () => {
            const renderConfig = createRenderConfig();
            renderConfig.setNoiseReduction(100);
            expect(renderConfig.noiseReduction).toBe(5);
            renderConfig.setNoiseReduction(Number.NaN);
            expect(renderConfig.noiseReduction).toBe(5);
        });

        test("is saved in a workspace when it is on, and is off for a workspace without it", () => {
            const renderConfig = withReduction();
            finish(renderConfig);
            const restored = createRenderConfig();
            restored.applyConfig(renderConfig.toConfig());
            restored.updateChannelHistogram(coarseHistogram);
            finish(restored);
            expect(restored.noiseCurve).toEqual(renderConfig.noiseCurve);
            renderConfig.applyConfig({});
            expect(renderConfig.noiseReduction).toBe(0);
            expect("noiseReduction" in renderConfig.toConfig()).toBe(false);
        });

        test("moves the colors of the color bar to the values that the image shows them at", () => {
            const renderConfig = withReduction();
            finish(renderConfig);
            renderConfig.setCustomScale(-2, 10);
            // The other colormaps are in an image, which the tests do not load.
            renderConfig.setColorMap("custom");
            const positions = () => {
                const stops = renderConfig.colorscaleArray;
                return new Map(stops.flatMap((stop, k) => (k % 2 ? [[stop as string, 1 - (stops[k - 1] as number)] as const] : [])));
            };
            const reduced = positions();
            const curve = renderConfig.noiseCurve;
            renderConfig.setNoiseReduction(0);
            const linear = positions();
            // The last colors can share a position at the end of the bar, so allow a step of the colormap.
            const inside = [...reduced].filter(([color, position]) => position > 0 && position < 1 && linear.has(color));
            expect(inside.length).toBeGreaterThan(100);
            for (const [color, position] of inside) {
                expect(reduceNoise(position, curve)).toBeCloseTo(linear.get(color)!, 2);
            }
        });
    });
});
