import {type Mock, rs} from "@rstest/core";

rs.mock("services", () => ({
    PreviewWebGLService: {Instance: {}},
    TileService: {Instance: {getTile: rs.fn(), tileStream: {subscribe: rs.fn()}}},
    TileWebGLService: {Instance: {cmapTexture: {}, gl: {}}}
}));
rs.mock("stores", () => ({
    AppStore: Object.defineProperty({}, "Instance", {configurable: true, get: () => undefined})
}));

import {ImageType} from "enums";
import {TileService} from "services";
import {AppStore} from "stores";

import {RasterViewComponent} from "./RasterViewComponent";

describe("RasterViewComponent", () => {
    afterEach(() => rs.restoreAllMocks());

    test("looks up the panel channel with the frame's Stokes value", () => {
        const frame = {frameInfo: {fileId: 1}, channel: 3, stokes: 2};
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}} as any) as any;
        const tileCache = TileService.Instance as any;
        tileCache.getTile.mockClear();

        component.renderTiles(frame, [{x: 0, y: 0, layer: 0}], 5, 1, false, 0, false);

        expect(tileCache.getTile).toHaveBeenCalledWith(1, 2, 5, 0, false);
    });

    test("ignores tile events for other files and off-page channels", () => {
        const frame = {frameInfo: {fileId: 1}};
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}, channel: [2, 3]} as any) as any;
        component.scheduleCanvasUpdate = rs.fn();
        component.componentDidMount();
        const subscribe = (TileService.Instance.tileStream as unknown as {subscribe: Mock}).subscribe;
        const notify = subscribe.mock.lastCall?.[0];

        notify({fileId: 2, channel: 2});
        notify({fileId: 1, channel: 4});
        notify({fileId: 1, channel: 3});

        expect(component.scheduleCanvasUpdate).toHaveBeenCalledTimes(1);
    });

    test("ignores normal-view tile events for stale channels or stokes", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({channelMapStore: {isChannelMapEnabled: false}} as any);
        const frame = {frameInfo: {fileId: 1}, channel: 2, stokes: 1};
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}} as any) as any;
        component.scheduleCanvasUpdate = rs.fn();
        component.componentDidMount();
        const subscribe = (TileService.Instance.tileStream as unknown as {subscribe: Mock}).subscribe;
        const notify = subscribe.mock.lastCall?.[0];

        notify({fileId: 1, channel: 1, stokes: 1});
        notify({fileId: 1, channel: 2, stokes: 0});
        notify({fileId: 1, channel: 2, stokes: 1});

        expect(component.scheduleCanvasUpdate).toHaveBeenCalledTimes(1);
    });

    test("keeps the current canvas until the new channel histogram is ready", () => {
        const clearRect = rs.fn();
        const drawImage = rs.fn();
        const frame = {
            channel: 2,
            stokes: 0,
            polarizations: [],
            isPreview: false,
            renderWidth: 10,
            renderHeight: 10,
            renderConfig: {
                histChannel: 1,
                stokesIndex: 0,
                isUsingCubeHistogram: false
            }
        };
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}, column: 0, row: 0, pixelHighlightValue: NaN} as any) as any;
        component.canvas = {width: 10, height: 10, getContext: () => ({clearRect, drawImage})};
        component.gl = {canvas: {height: 10}};
        component.updateCanvasSize = rs.fn();
        component.updateUniforms = rs.fn();
        component.renderCanvas = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            setCanvasUpdated: rs.fn(),
            imageViewConfigStore: {numImageColumns: 1, numImageRows: 1},
            pixelRatio: 1,
            channelMapStore: {isChannelMapEnabled: false}
        } as any);

        component.updateCanvas();
        expect(clearRect).not.toHaveBeenCalled();
        expect(drawImage).not.toHaveBeenCalled();

        frame.renderConfig.histChannel = 2;
        component.updateCanvas();
        expect(clearRect).toHaveBeenCalledTimes(1);
    });

    test("observes every histogram readiness field used to gate canvas updates", () => {
        const readChannel = rs.fn(() => 2);
        const readStokes = rs.fn(() => 0);
        const readHistChannel = rs.fn(() => 1);
        const readHistStokesIndex = rs.fn(() => 0);
        const readIsUsingCubeHistogram = rs.fn(() => false);
        const frame = {
            get channel() {
                return readChannel();
            },
            get stokes() {
                return readStokes();
            },
            polarizations: [],
            spatialReference: null,
            axisZoomLevel: {x: 1, y: 1},
            requiredFrameView: {},
            currentFrameView: {},
            isRenderable: true,
            renderWidth: 10,
            renderHeight: 10,
            overlayStore: {padding: {top: 0, left: 0}},
            renderConfig: {
                get histChannel() {
                    return readHistChannel();
                },
                get stokesIndex() {
                    return readHistStokesIndex();
                },
                get isUsingCubeHistogram() {
                    return readIsUsingCubeHistogram();
                },
                scaleMinVal: 0,
                scaleMaxVal: 1,
                colorMapIndex: 0,
                customColormapHexEnd: "#ffffff",
                customColormapHexStart: "#000000",
                contrast: 1,
                bias: 0,
                scaling: 0,
                gamma: 1,
                alpha: 1,
                isInverted: false,
                isVisible: true
            }
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            preferenceStore: {
                shouldUseSmoothedBiasContrast: false,
                nanColorHex: "#000000",
                isPixelGridVisible: false,
                pixelGridColor: "#000000"
            },
            imageViewConfigStore: {shouldUseSmoothedBiasContrast: false},
            imageRatio: 1
        } as any);
        const component = new RasterViewComponent({image: {type: ImageType.FRAME, store: frame}, column: 0, row: 0, pixelHighlightValue: NaN} as any);

        component.render();

        expect(readChannel).toHaveBeenCalled();
        expect(readStokes).toHaveBeenCalled();
        expect(readHistChannel).toHaveBeenCalled();
        expect(readHistStokesIndex).toHaveBeenCalled();
        expect(readIsUsingCubeHistogram).toHaveBeenCalled();
    });
});
