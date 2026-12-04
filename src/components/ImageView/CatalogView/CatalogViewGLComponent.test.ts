import {rs} from "@rstest/core";
import * as CARTACompute from "carta_computation";
import {runInAction} from "mobx";

rs.hoisted(() => {
    if (!globalThis.WebGL2RenderingContext) {
        (globalThis as any).WebGL2RenderingContext = {
            BLEND: 0x0be2,
            SRC_ALPHA: 0x0302,
            ONE_MINUS_SRC_ALPHA: 0x0303,
            DEPTH_TEST: 0x0b71,
            LEQUAL: 0x0203,
            COLOR_BUFFER_BIT: 0x4000,
            DEPTH_BUFFER_BIT: 0x0100,
            TEXTURE_2D: 0x0de1,
            TEXTURE1: 0x84c1,
            TEXTURE2: 0x84c2,
            TEXTURE3: 0x84c3,
            TEXTURE4: 0x84c4,
            TEXTURE5: 0x84c5,
            TEXTURE6: 0x84c6,
            TEXTURE7: 0x84c7,
            TRIANGLES: 0x0004
        };
    }
});

import {CatalogDisplayMode, CatalogOverlayShape, CatalogTextureType} from "enums";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogDisplayStore, type CatalogProfileStore, CatalogStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {CatalogViewGLComponent} from "./CatalogViewGLComponent";

describe("CatalogViewGLComponent angular size NaN handling", () => {
    const fileId = 357913;
    const catalogStore = CatalogStore.Instance;
    let majorData: Float32Array;
    let minorData: Float32Array;
    let displayStore: CatalogDisplayStore;
    let mockProfileStore: {
        get1DPlotData: ReturnType<typeof rs.fn>;
        getOriginIndices: ReturnType<typeof rs.fn>;
        setSelectedPointIndices: ReturnType<typeof rs.fn>;
        selectedPointIndices: number[];
    };
    let mockFrame: FrameStore;
    let previousProfileStore: CatalogProfileStore | undefined;
    let previousShaderUniforms: unknown;
    let component: CatalogViewGLComponent;

    const createMockGL = () =>
        ({
            enable: rs.fn(),
            blendFunc: rs.fn(),
            depthFunc: rs.fn(),
            clear: rs.fn(),
            uniform1f: rs.fn(),
            uniform1i: rs.fn(),
            uniform2f: rs.fn(),
            uniform3f: rs.fn(),
            activeTexture: rs.fn(),
            bindTexture: rs.fn(),
            drawArrays: rs.fn(),
            finish: rs.fn()
        }) as unknown as WebGL2RenderingContext;

    beforeEach(() => {
        majorData = Float32Array.from([4, NaN]);
        minorData = Float32Array.from([2, 2]);
        mockProfileStore = {
            get1DPlotData: rs.fn((column: string) => ({
                wcsData: column === "MinorAxis" ? minorData : majorData
            })),
            getOriginIndices: rs.fn((indices: number[]) => indices),
            setSelectedPointIndices: rs.fn(),
            selectedPointIndices: []
        };
        previousProfileStore = catalogStore.catalogProfileStores.get(fileId) as CatalogProfileStore | undefined;
        mockFrame = {
            id: 10,
            frameInfo: {fileId: 10},
            renderWidth: 100,
            renderHeight: 100,
            requiredFrameView: {xMin: 0, xMax: 100, yMin: 0, yMax: 100},
            effectiveZoomLevel: {x: 1, y: 1},
            aspectRatio: 1,
            spatialReference: null,
            spatialSiblings: [],
            spectralSiblings: [],
            requiredChannel: 0,
            channel: 0,
            requiredStokes: 0,
            stokes: 0
        } as unknown as FrameStore;

        previousShaderUniforms = (CatalogWebGLService.Instance as any).shaderUniforms;
        rs.spyOn(CatalogWebGLService.Instance, "updateDataTexture").mockImplementation(() => {});
        rs.spyOn(CARTACompute, "CalculateCatalogSize").mockImplementation((column: Float32Array) => Float32Array.from(column));

        displayStore = new CatalogDisplayStore(fileId);
        runInAction(() => {
            AppStore.Instance.imageViewConfigStore.addFrame(mockFrame);
            catalogStore.catalogProfileStores.set(fileId, mockProfileStore as unknown as CatalogProfileStore);
            catalogStore.catalogDisplayStores.set(fileId, displayStore);
            catalogStore.catalogCounts.set(fileId, 2);
            catalogStore.catalogGLData.set(fileId, {x: Float32Array.from([10, 50]), y: Float32Array.from([10, 50])});
            catalogStore.imageAssociatedCatalogId.set(10, [fileId]);
        });
        const addedFrame = AppStore.Instance.imageViewConfigStore.visibleFrames.find(f => f.id === 10)!;
        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue(addedFrame);

        component = new CatalogViewGLComponent({docked: false, frame: addedFrame});
        (component as any).catalogWebGLService = CatalogWebGLService.Instance;
    });

    afterEach(() => {
        displayStore.dispose();
        runInAction(() => {
            if (previousProfileStore) {
                catalogStore.catalogProfileStores.set(fileId, previousProfileStore);
            } else {
                catalogStore.catalogProfileStores.delete(fileId);
            }
            catalogStore.catalogDisplayStores.delete(fileId);
            catalogStore.catalogCounts.delete(fileId);
            catalogStore.catalogGLData.delete(fileId);
            catalogStore.imageAssociatedCatalogId.delete(10);
            AppStore.Instance.imageViewConfigStore.removeFrame(10);
        });
        (CatalogWebGLService.Instance as any).shaderUniforms = previousShaderUniforms;
        rs.restoreAllMocks();
    });

    test("sets IsAngularSizeMode uniform and skips drawing when required angular textures are missing", () => {
        const gl = createMockGL();
        (component as any).gl = gl;
        const uniforms = {
            LineThickness: {name: "LineThickness"},
            ShowSelectedSource: {name: "ShowSelectedSource"},
            RangeOffset: {name: "RangeOffset"},
            RangeScale: {name: "RangeScale"},
            ScaleAdjustment: {name: "ScaleAdjustment"},
            RotationAngle: {name: "RotationAngle"},
            ZoomLevel: {name: "ZoomLevel"},
            PixelRatio: {name: "PixelRatio"},
            SizeMajorMapEnabled: {name: "SizeMajorMapEnabled"},
            AreaMode: {name: "AreaMode"},
            IsImagePixelSize: {name: "IsImagePixelSize"},
            IsAngularSizeMode: {name: "IsAngularSizeMode"},
            SizeTexture: {name: "SizeTexture"},
            CmapEnabled: {name: "CmapEnabled"},
            FeatherWidth: {name: "FeatherWidth"},
            OmapEnabled: {name: "OmapEnabled"},
            SizeMinorMapEnabled: {name: "SizeMinorMapEnabled"},
            AreaModeMinor: {name: "AreaModeMinor"},
            SizeMinorTexture: {name: "SizeMinorTexture"},
            ControlMapEnabled: {name: "ControlMapEnabled"},
            ControlMapTexture: {name: "ControlMapTexture"},
            PositionTexture: {name: "PositionTexture"},
            PointColor: {name: "PointColor"},
            SelectedSourceColor: {name: "SelectedSourceColor"},
            ShapeType: {name: "ShapeType"},
            PointSize: {name: "PointSize"}
        };
        (CatalogWebGLService.Instance as any).shaderUniforms = uniforms;
        rs.spyOn(CatalogWebGLService.Instance, "updatePositionTexture").mockReturnValue(true);

        const sizeTex = {} as WebGLTexture;
        const getDataTextureSpy = rs.spyOn(CatalogWebGLService.Instance, "getDataTexture").mockImplementation((_id, type) => {
            if (type === CatalogTextureType.Size) {
                return sizeTex;
            }
            if (type === CatalogTextureType.Position) {
                return {} as WebGLTexture;
            }
            return null;
        });

        // CANVAS mode sets IsAngularSizeMode = 0 and draws.
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.CANVAS);
        (component as any).renderCatalog();
        expect(gl.uniform1i).toHaveBeenCalledWith(uniforms.IsAngularSizeMode, 0);
        expect(gl.drawArrays).toHaveBeenCalledTimes(1);

        // WORLD mode with Size texture sets IsAngularSizeMode = 1 and draws.
        (gl.drawArrays as ReturnType<typeof rs.fn>).mockClear();
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setSizeMap("MajorAxis");
        (component as any).renderCatalog();
        expect(gl.uniform1i).toHaveBeenCalledWith(uniforms.IsAngularSizeMode, 1);
        expect(gl.drawArrays).toHaveBeenCalledTimes(1);

        // WORLD mode without Size texture skips drawArrays.
        (gl.drawArrays as ReturnType<typeof rs.fn>).mockClear();
        getDataTextureSpy.mockImplementation((_id, type) => (type === CatalogTextureType.Position ? ({} as WebGLTexture) : null));
        (component as any).renderCatalog();
        expect(gl.drawArrays).not.toHaveBeenCalled();

        // WORLD mode ELLIPSE_LINED with SizeMinor mapped but missing SizeMinor texture skips drawArrays.
        getDataTextureSpy.mockImplementation((_id, type) => {
            if (type === CatalogTextureType.Size || type === CatalogTextureType.Position) {
                return {} as WebGLTexture;
            }
            return null;
        });
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMinorMap("MinorAxis");
        (component as any).renderCatalog();
        expect(gl.drawArrays).not.toHaveBeenCalled();
    });

    test("onClick skips NaN-size sources in WORLD mode and selects nothing when all sizes are NaN", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setSizeMap("MajorAxis");
        // Click near source 1 at image (50, 50) -> canvas offsetX=50, offsetY=50 (since height=100, y flipped).
        // Source 1 has NaN major size, so source 0 must be selected instead.
        (component as any).onClick({nativeEvent: {offsetX: 50, offsetY: 50}});
        expect(mockProfileStore.setSelectedPointIndices).toHaveBeenCalledWith([0], false);

        // When all sources have NaN sizes, clicking selects nothing.
        mockProfileStore.setSelectedPointIndices.mockClear();
        majorData = Float32Array.from([NaN, NaN]);
        displayStore.setSizeMap("AllNaN");
        (component as any).onClick({nativeEvent: {offsetX: 10, offsetY: 90}});
        expect(mockProfileStore.setSelectedPointIndices).not.toHaveBeenCalled();

        // Switching back to CANVAS mode restores selection for NaN-size sources.
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.CANVAS);
        (component as any).onClick({nativeEvent: {offsetX: 50, offsetY: 50}});
        expect(mockProfileStore.setSelectedPointIndices).toHaveBeenCalledWith([1], false);
    });

    test("onClick skips NaN minor-size ellipses and zoom-overflowing sizes in WORLD mode", () => {
        // Finite major sizes, but source 1 has NaN minor size in ELLIPSE_LINED mode.
        majorData = Float32Array.from([4, 4]);
        minorData = Float32Array.from([2, NaN]);
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMinorMap("MinorAxis");

        (component as any).onClick({nativeEvent: {offsetX: 50, offsetY: 50}});
        expect(mockProfileStore.setSelectedPointIndices).toHaveBeenCalledWith([0], false);

        // Finite texture size 2e38 in CIRCLE_LINED mode overflows float32 when zoomed to 2x.
        mockProfileStore.setSelectedPointIndices.mockClear();
        majorData = Float32Array.from([4, 2e38]);
        displayStore.setCatalogShape(CatalogOverlayShape.CIRCLE_LINED);
        displayStore.setSizeMap("ZoomOverflowMajor");
        runInAction(() => {
            (component.props.frame as any).effectiveZoomLevel = {x: 2, y: 2};
        });

        (component as any).onClick({nativeEvent: {offsetX: 50, offsetY: 50}});
        expect(mockProfileStore.setSelectedPointIndices).toHaveBeenCalledWith([0], false);
    });

    test("onClick searches only plotted sources from visible catalogs", () => {
        const hiddenFileId = fileId + 1;
        const hiddenDisplayStore = new CatalogDisplayStore(hiddenFileId);
        const selectHiddenPoint = rs.fn();
        try {
            majorData = Float32Array.of(4, NaN, 4);
            displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
            displayStore.setSizeMap("MajorAxis");
            runInAction(() => {
                catalogStore.catalogGLData.set(fileId, {x: Float32Array.of(10, 50, 50), y: Float32Array.of(10, 50, 50)});
                catalogStore.catalogGLData.set(hiddenFileId, {x: Float32Array.of(50), y: Float32Array.of(50)});
                catalogStore.catalogCounts.set(hiddenFileId, 1);
                catalogStore.catalogDisplayStores.set(hiddenFileId, hiddenDisplayStore);
                catalogStore.catalogProfileStores.set(hiddenFileId, {...mockProfileStore, setSelectedPointIndices: selectHiddenPoint} as unknown as CatalogProfileStore);
                catalogStore.imageAssociatedCatalogId.set(11, [hiddenFileId]);
            });

            (component as any).onClick({nativeEvent: {offsetX: 50, offsetY: 50}});

            expect(mockProfileStore.setSelectedPointIndices).toHaveBeenCalledWith([0], false);
            expect(selectHiddenPoint).not.toHaveBeenCalled();
        } finally {
            hiddenDisplayStore.dispose();
            runInAction(() => {
                catalogStore.catalogGLData.delete(hiddenFileId);
                catalogStore.catalogCounts.delete(hiddenFileId);
                catalogStore.catalogDisplayStores.delete(hiddenFileId);
                catalogStore.catalogProfileStores.delete(hiddenFileId);
                catalogStore.imageAssociatedCatalogId.delete(11);
            });
        }
    });

    test("CatalogWebGLService.clearDataTexture removes cached textures when gl is present and is a no-op when null", () => {
        const service = CatalogWebGLService.Instance;
        const previousGl = (service as any).gl;
        const previousSizeTextures = (service as any).sizeTextures;
        const sizeTextures = new Map<number, WebGLTexture | null>([[fileId, {} as WebGLTexture]]);

        try {
            (service as any).sizeTextures = sizeTextures;
            (service as any).gl = createMockGL();
            service.clearDataTexture(fileId, CatalogTextureType.Size);
            expect(service.getDataTexture(fileId, CatalogTextureType.Size)).toBeUndefined();

            sizeTextures.set(fileId, {} as WebGLTexture);
            (service as any).gl = null;
            service.clearDataTexture(fileId, CatalogTextureType.Size);
            expect(service.getDataTexture(fileId, CatalogTextureType.Size)).toBeDefined();
        } finally {
            (service as any).gl = previousGl;
            (service as any).sizeTextures = previousSizeTextures;
        }
    });
});
