import {rs} from "@rstest/core";

rs.mock("services", () => ({
    PreviewWebGLService: {Instance: {}},
    TileService: {Instance: {tileStream: {subscribe: rs.fn()}}},
    TileWebGLService: {Instance: {cmapTexture: {}}}
}));
rs.mock("stores", () => ({
    AppStore: Object.defineProperty({}, "Instance", {configurable: true, get: () => undefined})
}));

import {ImageType} from "enums";
import {AppStore} from "stores";

import {RasterViewComponent} from "./RasterViewComponent";

describe("RasterViewComponent", () => {
    afterEach(() => rs.restoreAllMocks());

    test("composites every channel-map layer without clearing earlier layers", () => {
        const clearRect = rs.fn();
        const compositeStates: Array<{alpha: number; operation: string}> = [];
        const context = {
            clearRect,
            globalAlpha: 1,
            globalCompositeOperation: "source-over",
            drawImage: rs.fn(() => compositeStates.push({alpha: context.globalAlpha, operation: context.globalCompositeOperation}))
        };
        const makeFrame = (channel: number) => ({
            channel,
            stokes: 0,
            polarizations: [],
            isPreview: false,
            renderWidth: 10,
            renderHeight: 10,
            renderConfig: {
                histChannel: channel,
                isVisible: true,
                stokesIndex: 0,
                isUsingCubeHistogram: false
            }
        });
        const baseFrame = makeFrame(0);
        const secondFrame = makeFrame(2);
        const image = {type: ImageType.COLOR_BLENDING, store: {baseFrame, frames: [baseFrame, secondFrame], alpha: [0.25, 0.75]}};
        const component = new RasterViewComponent({image, channel: [0, 1], column: 0, row: 0, pixelHighlightValue: NaN} as any) as any;
        component.canvas = {width: 10, height: 10, getContext: () => context};
        component.gl = {canvas: {height: 10}};
        component.updateCanvasSize = rs.fn();
        component.updateUniforms = rs.fn();
        component.renderMultipleCanvas = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            setCanvasUpdated: rs.fn(),
            imageViewConfigStore: {numImageColumns: 1, numImageRows: 1},
            channelMapStore: {isChannelMapEnabled: true, getChannelsForFrame: frame => (frame === baseFrame ? [0, 1] : [2, 2])},
            pixelRatio: 1
        } as any);

        component.updateCanvas();

        expect(clearRect).toHaveBeenCalledTimes(1);
        expect(component.renderMultipleCanvas).toHaveBeenNthCalledWith(1, baseFrame, [0, 1]);
        expect(component.renderMultipleCanvas).toHaveBeenNthCalledWith(2, secondFrame, [2, 2]);
        expect(compositeStates).toEqual([
            {alpha: 0.25, operation: "lighter"},
            {alpha: 0.75, operation: "lighter"}
        ]);

        // A layer whose Stokes histogram is out of date keeps the previous blend instead of a partial one.
        compositeStates.length = 0;
        clearRect.mockClear();
        secondFrame.stokes = 1;
        component.updateCanvas();
        expect(clearRect).not.toHaveBeenCalled();
        expect(compositeStates).toEqual([]);

        compositeStates.length = 0;
        secondFrame.stokes = 0;
        secondFrame.renderConfig.isVisible = false;
        component.renderMultipleCanvas.mockClear();
        component.updateCanvas();
        expect(component.renderMultipleCanvas).toHaveBeenCalledTimes(1);
        expect(compositeStates).toEqual([{alpha: 0.25, operation: "lighter"}]);

        component.props = {...component.props, image: {type: ImageType.FRAME, store: baseFrame}, channel: undefined};
        component.renderCanvas = rs.fn();
        component.updateCanvas();
        expect(compositeStates.at(-1)).toEqual({alpha: 1, operation: "source-over"});
    });

    test("keeps drawing a single frame while its tiles for a new channel load", () => {
        const context = {clearRect: rs.fn(), globalAlpha: 1, globalCompositeOperation: "source-over", drawImage: rs.fn()};
        // The histogram still belongs to channel 0 after the frame moved to channel 3.
        const frame = {channel: 3, stokes: 0, polarizations: [], isPreview: false, renderWidth: 10, renderHeight: 10, renderConfig: {histChannel: 0, isVisible: true, stokesIndex: 0, isUsingCubeHistogram: false}};
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}, column: 0, row: 0, pixelHighlightValue: NaN} as any) as any;
        component.canvas = {width: 10, height: 10, getContext: () => context};
        component.gl = {canvas: {height: 10}};
        component.updateCanvasSize = rs.fn();
        component.updateUniforms = rs.fn();
        component.renderCanvas = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            setCanvasUpdated: rs.fn(),
            imageViewConfigStore: {numImageColumns: 1, numImageRows: 1},
            channelMapStore: {isChannelMapEnabled: false},
            pixelRatio: 1
        } as any);

        component.updateCanvas();

        expect(component.renderCanvas).not.toHaveBeenCalled();
        expect(context.drawImage).toHaveBeenCalledTimes(1);
    });

    test("keeps the previous normal-view blend until every visible layer has its new channel", () => {
        const context = {clearRect: rs.fn(), globalAlpha: 1, globalCompositeOperation: "source-over", drawImage: rs.fn()};
        const makeFrame = (histChannel: number) => ({
            channel: 1,
            stokes: 0,
            polarizations: [],
            isPreview: false,
            renderWidth: 10,
            renderHeight: 10,
            renderConfig: {histChannel, isVisible: true, stokesIndex: 0, isUsingCubeHistogram: false}
        });
        const ready = makeFrame(1);
        const stale = makeFrame(0);
        const image = {type: ImageType.COLOR_BLENDING, store: {baseFrame: ready, frames: [ready, stale], alpha: [1, 1]}};
        const component = new RasterViewComponent({image, column: 0, row: 0, pixelHighlightValue: NaN} as any) as any;
        component.canvas = {width: 10, height: 10, getContext: () => context};
        component.gl = {canvas: {height: 10}};
        component.updateCanvasSize = rs.fn();
        component.updateUniforms = rs.fn();
        component.renderCanvas = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            setCanvasUpdated: rs.fn(),
            imageViewConfigStore: {numImageColumns: 1, numImageRows: 1},
            channelMapStore: {isChannelMapEnabled: false},
            pixelRatio: 1
        } as any);

        component.updateCanvas();
        expect(context.clearRect).not.toHaveBeenCalled();
        expect(context.drawImage).not.toHaveBeenCalled();

        // A hidden stale layer does not hold back the blend.
        stale.renderConfig.isVisible = false;
        component.updateCanvas();
        expect(component.renderCanvas).toHaveBeenCalledTimes(1);
        expect(context.drawImage).toHaveBeenCalledTimes(1);

        stale.renderConfig.isVisible = true;
        stale.renderConfig.histChannel = 1;
        component.updateCanvas();
        expect(context.drawImage).toHaveBeenCalledTimes(3);
    });
});
