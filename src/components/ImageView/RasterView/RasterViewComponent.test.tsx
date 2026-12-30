import {rs} from "@rstest/core";

// jsdom has no WebGL 2. The names of its constants are enough here.
rs.hoisted(() => {
    (globalThis as any).WebGL2RenderingContext = {TEXTURE0: 0};
});

import {act, render} from "@testing-library/react";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ImageType} from "enums";
import {TileService, TileWebGLService} from "services";
import {AppStore} from "stores";

import {RasterViewComponent} from "./RasterViewComponent";

describe("RasterViewComponent PV preview", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("deletes the texture of each redraw after drawing it", () => {
        const calls: string[] = [];
        let numTextures = 0;
        const gl = new Proxy({} as any, {
            get: (_target, name: string) =>
                name === "createTexture"
                    ? () => `texture${++numTextures}`
                    : (...args: unknown[]) => {
                          if (name === "drawArrays") {
                              calls.push("draw");
                          } else if (name === "deleteTexture") {
                              calls.push(`delete ${args[0]}`);
                          }
                      }
        });
        rs.spyOn(TileWebGLService, "Instance", "get").mockReturnValue({shaderUniforms: {}, gl} as unknown as TileWebGLService);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({pixelRatio: 1, imageViewConfigStore: {isPixelGridVisible: false}} as unknown as AppStore);
        const frame = {
            isPreview: true,
            previewPVRasterData: new Float32Array(4),
            frameInfo: {fileInfoExtended: {width: 2, height: 2}},
            requiredFrameView: {xMin: 0, xMax: 2, yMin: 0, yMax: 2},
            effectiveZoomLevel: {x: 1, y: 1},
            zoomLevel: 1,
            aspectRatio: 1
        };
        const component = Object.assign(Object.create(RasterViewComponent.prototype), {gl, props: {image: {type: ImageType.PV_PREVIEW, store: frame}}});

        component.renderSingleTileCanvas(frame);
        component.renderSingleTileCanvas(frame);

        expect(calls).toEqual(["draw", "delete texture1", "draw", "delete texture2"]);
    });

    test("draws the image when the colormaps load after it", () => {
        const service = observable({gl: {}, cmapTexture: null as WebGLTexture | null}, {}, {deep: false});
        rs.spyOn(TileWebGLService, "Instance", "get").mockReturnValue(service as unknown as TileWebGLService);
        rs.spyOn(TileService, "Instance", "get").mockReturnValue({tileStream: new Subject()} as unknown as TileService);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({imageRatio: 1, imageViewConfigStore: {pixelGridColor: "#FFFFFF"}} as unknown as AppStore);
        const requestFrame = rs.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
        const frame = {
            isPreview: true,
            axisZoomLevel: {x: 1, y: 1},
            renderConfig: {},
            overlayStore: {padding: {left: 0, top: 0}}
        };
        render(<RasterViewComponent isDocked={true} image={{type: ImageType.PV_PREVIEW, store: frame} as any} pixelHighlightValue={NaN} row={0} column={0} renderWidth={10} renderHeight={10} />);
        expect(requestFrame).not.toHaveBeenCalled();

        act(() => runInAction(() => (service.cmapTexture = {})));

        expect(requestFrame).toHaveBeenCalledTimes(1);
    });
});

describe("RasterViewComponent color blending", () => {
    // Each pixel is the list of what was drawn on it, or empty.
    type Pixels = string[][];

    /** Draws layers. A layer has the value 1, NaN, or undefined outside the image. */
    function draw(layers: (number | undefined)[][], alpha: number[], nanAlpha = 1) {
        const target = {
            pixels: layers[0].map(() => []) as Pixels,
            globalAlpha: 1,
            globalCompositeOperation: "source-over"
        };
        let shared: Pixels = [];
        let copyCount = 0;
        // What the shader and the blending of WebGL do for each selection
        const render = ({index}: {index: number}, selection: number, shouldKeepPixels = false) => {
            const drawn = layers[index].map((value, i) => {
                const before = shouldKeepPixels ? shared[i] : [];
                if (value === undefined) {
                    return before;
                }
                const hasNoValue = isNaN(value);
                switch (selection) {
                    case 1:
                        return hasNoValue ? before : [];
                    case 2:
                    case 4:
                        return hasNoValue ? [selection === 2 ? "nan" : "black"] : before;
                    default:
                        return [hasNoValue ? "black" : `layer${index}`];
                }
            });
            shared = drawn;
            return true;
        };
        const copy = () => {
            copyCount++;
            target.pixels = target.pixels.map((drawn, i) => {
                const added = shared[i].map(color => `${color} ${target.globalAlpha}`);
                if (!added.length) {
                    return drawn;
                }
                return target.globalCompositeOperation === "lighter" ? [...drawn, ...added] : target.globalCompositeOperation === "destination-out" ? [] : nanAlpha < 1 ? [...drawn, ...added] : added;
            });
        };
        Object.create(RasterViewComponent.prototype).drawColorBlending(target, {frames: layers.map((_, index) => ({index})), alpha}, render, copy, nanAlpha);
        return {pixels: target.pixels.map(drawn => drawn.join(" + ")), copyCount};
    }

    const layerValues = [
        [1, 1, NaN, NaN, undefined, undefined],
        [1, NaN, 1, NaN, NaN, undefined]
    ];
    const sums = ["layer0 1 + layer1 0.5", "layer0 1 + black 0.5", "black 1 + layer1 0.5"];

    test("a pixel without a value adds nothing, and has the NaN color only if no layer has a value", () => {
        expect(draw(layerValues, [1, 0.5])).toEqual({pixels: [...sums, "nan 1", "nan 1", ""], copyCount: 3});
    });

    test("nothing is behind a NaN color that is not opaque", () => {
        expect(draw(layerValues, [1, 0.5], 0.5)).toEqual({pixels: [...sums, "nan 1", "nan 1", ""], copyCount: 4});
        expect(draw(layerValues, [1, 0.5], 0)).toEqual({pixels: [...sums, "", "", ""], copyCount: 3});
    });

    test("a layer with the alpha 0 is not visible, so its values do not count", () => {
        expect(draw([[NaN], [1]], [1, 0]).pixels).toEqual(["nan 1"]);
        expect(draw([[1], [NaN]], [0, 0]).pixels).toEqual([""]);
    });
});

describe("RasterViewComponent redraw", () => {
    const makeWindow = () => {
        const callbacks = new Map<number, () => void>();
        let id = 0;
        return {
            requestAnimationFrame: rs.fn((callback: () => void) => {
                callbacks.set(++id, callback);
                return id;
            }),
            cancelAnimationFrame: rs.fn((canceledId: number) => callbacks.delete(canceledId)),
            giveFrame: () => {
                const waiting = Array.from(callbacks.values());
                callbacks.clear();
                waiting.forEach(callback => callback());
            }
        };
    };
    const canvasIn = (ownerWindow: object) => ({ownerDocument: {defaultView: ownerWindow}});

    const setUp = (ownerWindow: object) => {
        const component = new RasterViewComponent({image: undefined} as any) as any;
        component.canvas = canvasIn(ownerWindow);
        component.updateCanvas = rs.fn();
        return component;
    };

    test("draws once for the updates of one frame, with a frame of the window that shows the canvas", () => {
        const popout = makeWindow();
        const component = setUp(popout);

        component.scheduleCanvasUpdate();
        component.scheduleCanvasUpdate();
        expect(popout.requestAnimationFrame).toHaveBeenCalledTimes(1);
        popout.giveFrame();
        expect(component.updateCanvas).toHaveBeenCalledTimes(1);

        component.scheduleCanvasUpdate();
        popout.giveFrame();
        expect(component.updateCanvas).toHaveBeenCalledTimes(2);
    });

    test("does not wait for the frame of a window that the canvas left", () => {
        const [main, popout] = [makeWindow(), makeWindow()];
        const component = setUp(main);

        component.scheduleCanvasUpdate();
        component.canvas = canvasIn(popout);
        component.scheduleCanvasUpdate();
        popout.giveFrame();
        expect(component.updateCanvas).toHaveBeenCalledTimes(1);

        main.giveFrame();
        expect(component.updateCanvas).toHaveBeenCalledTimes(1);
    });

    test("cancels the waiting frame when it unmounts", () => {
        const popout = makeWindow();
        const component = setUp(popout);

        component.scheduleCanvasUpdate();
        component.componentWillUnmount();
        popout.giveFrame();
        expect(component.updateCanvas).not.toHaveBeenCalled();
    });
});
