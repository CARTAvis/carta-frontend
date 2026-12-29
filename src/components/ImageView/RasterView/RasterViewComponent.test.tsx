import {rs} from "@rstest/core";

// jsdom has no WebGL 2. The names of its constants are enough here.
rs.hoisted(() => {
    (globalThis as any).WebGL2RenderingContext = {TEXTURE0: 0};
});

import {ImageType} from "enums";
import {PreviewWebGLService} from "services";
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
        rs.spyOn(PreviewWebGLService, "Instance", "get").mockReturnValue({shaderUniforms: {}, gl} as unknown as PreviewWebGLService);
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
});

describe("RasterViewComponent color blending", () => {
    // Each canvas is a list of pixels. A layer of the shared canvas has null where it has no pixel.
    type Pixel = {color: string; alpha: number} | null;

    /** A canvas that keeps for each pixel what was drawn on it. */
    function createCanvas(length: number) {
        const canvas = {width: length, height: 1, pixels: Array<Pixel[]>(length).fill([])};
        const context = {
            canvas,
            globalAlpha: 1,
            globalCompositeOperation: "source-over",
            clearRect: () => (canvas.pixels = canvas.pixels.map(() => [])),
            drawImage(source: {pixels: Pixel[][]}) {
                canvas.pixels = canvas.pixels.map((drawn, i) => {
                    const added = source.pixels[i].filter(pixel => pixel !== null);
                    if (this.globalCompositeOperation === "destination-out") {
                        return added.length ? [] : drawn;
                    }
                    if (this.globalCompositeOperation === "destination-in") {
                        return added.length ? drawn : [];
                    }
                    return [...drawn, ...added.map(({color, alpha}) => ({color, alpha: alpha * this.globalAlpha}))];
                });
            }
        };
        return {...canvas, getContext: () => context, context, pixels: () => canvas.pixels.map(drawn => drawn.map(pixel => `${pixel?.color} ${pixel?.alpha}`).join(" + "))};
    }

    /** Draws layers. A layer has the value 1, NaN, or undefined outside the image. */
    function draw(layers: (number | undefined)[][], alpha: number[]) {
        const length = layers[0].length;
        const target = createCanvas(length);
        const shared: {pixels: Pixel[][]} = {pixels: []};
        const maskCanvases = [createCanvas(length), createCanvas(length)];
        const component = Object.assign(Object.create(RasterViewComponent.prototype), {maskCanvases});
        const render = ({index}: {index: number}, selection: number) => {
            shared.pixels = layers[index].map(value => {
                if (value === undefined) {
                    return [null];
                }
                const hasNoValue = isNaN(value);
                const isLeftOut = (selection === 1 && hasNoValue) || (selection === 2 && !hasNoValue);
                return [isLeftOut ? null : {color: hasNoValue ? (selection === 3 ? "black" : "nan") : `layer${index}`, alpha: 1}];
            });
            return true;
        };
        component.drawColorBlending(target.context, {frames: layers.map((_, index) => ({index})), alpha}, render, (context: any) => context.drawImage(shared));
        return target.pixels();
    }

    test("a pixel without a value adds nothing, and has the NaN color only if no layer has a value", () => {
        expect(
            draw(
                [
                    [1, 1, NaN, NaN, undefined, undefined],
                    [1, NaN, 1, NaN, NaN, undefined]
                ],
                [1, 0.5]
            )
        ).toEqual(["layer0 1 + layer1 0.5", "layer0 1 + black 0.5", "black 1 + layer1 0.5", "nan 1 + nan 1", "nan 1", ""]);
    });

    test("a layer with the alpha 0 is not visible, so its values do not count", () => {
        expect(draw([[NaN], [1]], [1, 0])).toEqual(["nan 1"]);
        expect(draw([[1], [NaN]], [0, 0])).toEqual([""]);
    });
});
