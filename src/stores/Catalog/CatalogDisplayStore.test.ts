import {type MockInstance, rs} from "@rstest/core";

rs.mock("services/CatalogWebGLService", () => ({
    CatalogWebGLService: {
        Instance: {
            updateDataTexture: rs.fn(),
            clearDataTexture: rs.fn()
        }
    }
}));

import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {AngularSizeUnit, CatalogDisplayMode, CatalogOverlay, CatalogOverlayShape, CatalogSettingsTabs, CatalogSizeUnits, CatalogTextureType, PreferenceKeys} from "enums";
import {CatalogWebGLService} from "services";
import {CatalogDisplayStore, type CatalogProfileStore, CatalogStore, PreferenceStore} from "stores";

// These tests draw catalogs, not choose their overlay axes, and their catalogs carry nothing that
// choosing reads. Choosing is covered by CatalogDisplayStoreAxes.test.ts.
let shouldAutoSelectOriginally: boolean;
beforeAll(() => {
    shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
});
afterAll(() => {
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
});

describe("CatalogDisplayStore angular size axis type", () => {
    test("keeps axis mode per catalog and converts radius values to diameters", () => {
        const diameterDisplayStore = new CatalogDisplayStore(0);
        const radiusDisplayStore = new CatalogDisplayStore(1);

        diameterDisplayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        radiusDisplayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        radiusDisplayStore.setCatalogSourceRadiusType("radius");

        expect(diameterDisplayStore.catalogSourceRadiusType).toBe("diameter");
        expect(radiusDisplayStore.catalogSourceRadiusType).toBe("radius");
        expect(diameterDisplayStore.pixelSizeFactor).toBe(1);
        expect(radiusDisplayStore.pixelSizeFactor).toBe(2);
        expect(radiusDisplayStore.catalogSize).toBe(radiusDisplayStore.showedCatalogSize * 2);

        radiusDisplayStore.setCatalogDisplayMode(CatalogDisplayMode.CANVAS);
        radiusDisplayStore.setCanvasSizeUnit(CatalogSizeUnits.ARCSEC);
        expect(radiusDisplayStore.pixelSizeFactor).toBe(1);

        diameterDisplayStore.dispose();
        radiusDisplayStore.dispose();
    });

    test("applies the mode to an existing mapped overlay", () => {
        const fileId = 987654;
        const profileStore = {
            get1DPlotData: rs.fn(() => ({wcsData: new Float32Array([2, 4])}))
        };
        const calculateCatalogSize = rs.spyOn(CARTACompute, "CalculateCatalogSize").mockReturnValue(new Float32Array([2, 4]));
        const displayStore = new CatalogDisplayStore(fileId);
        const previousProfileStore = CatalogStore.Instance.catalogProfileStores.get(fileId);
        CatalogStore.Instance.catalogProfileStores.set(fileId, profileStore as unknown as CatalogProfileStore);

        try {
            displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
            displayStore.setSizeMap("size");
            displayStore.setSizeColumnMin(2, "default");
            displayStore.setSizeColumnMax(4, "default");

            const diameterCall = calculateCatalogSize.mock.calls[calculateCatalogSize.mock.calls.length - 1];
            displayStore.setCatalogSourceRadiusType("radius");
            const radiusCall = calculateCatalogSize.mock.calls[calculateCatalogSize.mock.calls.length - 1];

            expect(diameterCall?.[7]).toBe(1);
            expect(radiusCall?.[7]).toBe(2);
            expect(displayStore.catalogSize).toBe(displayStore.showedCatalogSize * 2);
        } finally {
            displayStore.dispose();
            if (previousProfileStore) {
                CatalogStore.Instance.catalogProfileStores.set(fileId, previousProfileStore);
            } else {
                CatalogStore.Instance.catalogProfileStores.delete(fileId);
            }
            calculateCatalogSize.mockRestore();
        }
    });

    test("recomputes a fixed angular size when its world unit changes", () => {
        const displayStore = new CatalogDisplayStore(0);

        displayStore.setCatalogSourceRadiusType("radius");
        displayStore.setCatalogSize(12);
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);

        expect(displayStore.catalogSize).toBe(24);

        displayStore.setWorldSizeUnit(AngularSizeUnit.ARCMIN);

        expect(displayStore.showedCatalogSize).toBe(12);
        expect(displayStore.pixelSizeFactor).toBe(120);
        expect(displayStore.catalogSize).toBe(1440);

        displayStore.dispose();
    });

    test("leaves the sources with no size to draw until an angular size column is mapped", () => {
        const fileId = 987655;
        const profileStore = {
            get1DPlotData: rs.fn(() => ({wcsData: new Float32Array([2, 4])}))
        };
        const calculateCatalogSize = rs.spyOn(CARTACompute, "CalculateCatalogSize").mockReturnValue(new Float32Array([2, 4]));
        const displayStore = new CatalogDisplayStore(fileId);
        CatalogStore.Instance.catalogProfileStores.set(fileId, profileStore as unknown as CatalogProfileStore);

        try {
            expect(displayStore.isSourceSizeDefined).toBe(true);

            displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
            expect(displayStore.isSourceSizeDefined).toBe(false);

            displayStore.setSizeMap("size");
            expect(displayStore.isSourceSizeDefined).toBe(true);

            // A fixed size is a size again once the sources are no longer drawn on the sky.
            displayStore.setCatalogDisplayMode(CatalogDisplayMode.CANVAS);
            displayStore.setSizeMap(CatalogOverlay.NONE);
            expect(displayStore.isSourceSizeDefined).toBe(true);
        } finally {
            displayStore.dispose();
            runInAction(() => CatalogStore.Instance.catalogProfileStores.delete(fileId));
            calculateCatalogSize.mockRestore();
        }
    });

    test("clamps a fixed size when its canvas unit changes range", () => {
        const displayStore = new CatalogDisplayStore(0);

        displayStore.setCatalogSize(30);
        displayStore.setCanvasSizeUnit(CatalogSizeUnits.DEG);

        expect(displayStore.showedCatalogSize).toBe(10);
        expect(displayStore.catalogSize).toBe(10 * displayStore.pixelSizeFactor);

        displayStore.dispose();
    });
});

describe("CatalogDisplayStore overlay maps after replotting", () => {
    const fileId = 246810;
    const catalogStore = CatalogStore.Instance;
    let columnData: Float32Array;
    let previousProfileStore: CatalogProfileStore | undefined;
    let displayStore: CatalogDisplayStore;
    let updateDataTexture: MockInstance<typeof CatalogWebGLService.Instance.updateDataTexture>;

    // Rebuilding the overlay positions (Plot, a filter, streamed data) resets and refills the plotted source count
    const replot = (sourceCount: number) => {
        runInAction(() => {
            catalogStore.catalogCounts.set(fileId, 0);
            catalogStore.catalogCounts.set(fileId, sourceCount);
        });
    };

    beforeEach(() => {
        columnData = Float32Array.from([10, 20, 30, 40]);
        // the catalog data of the profile store is not observable: the accessor returns whatever data is currently loaded
        const profileStore = {get1DPlotData: rs.fn(() => ({wcsData: columnData}))};
        previousProfileStore = catalogStore.catalogProfileStores.get(fileId) as CatalogProfileStore | undefined;
        runInAction(() => {
            catalogStore.catalogProfileStores.set(fileId, profileStore as unknown as CatalogProfileStore);
            catalogStore.catalogCounts.set(fileId, columnData.length);
        });
        updateDataTexture = rs.spyOn(CatalogWebGLService.Instance, "updateDataTexture").mockImplementation(() => {});
        rs.spyOn(CARTACompute, "CalculateCatalogColor").mockImplementation((column: Float32Array) => Float32Array.from(column));
        rs.spyOn(CARTACompute, "CalculateCatalogSize").mockImplementation((column: Float32Array) => Float32Array.from(column));
        displayStore = new CatalogDisplayStore(fileId);
    });

    afterEach(() => {
        displayStore.dispose();
        runInAction(() => {
            if (previousProfileStore) {
                catalogStore.catalogProfileStores.set(fileId, previousProfileStore);
            } else {
                catalogStore.catalogProfileStores.delete(fileId);
            }
            catalogStore.catalogCounts.delete(fileId);
        });
        rs.restoreAllMocks();
    });

    test("recomputes the color texture from the current catalog data when the sources are replotted", () => {
        displayStore.setColorMapColumn("ANG_DIST");
        expect(displayStore.colorColumnMin.default).toBe(10);
        expect(displayStore.colorColumnMax.default).toBe(40);
        expect(updateDataTexture).toHaveBeenLastCalledWith(fileId, Float32Array.from([0, 10, 20, 30]), CatalogTextureType.Color);

        // a filter replaces the loaded catalog data without any observable change (#2849)
        updateDataTexture.mockClear();
        columnData = Float32Array.from([20, 30]);
        expect(updateDataTexture).not.toHaveBeenCalled();

        replot(columnData.length);
        expect(displayStore.colorColumnMin.default).toBe(20);
        expect(displayStore.colorColumnMax.default).toBe(30);
        expect(updateDataTexture).toHaveBeenLastCalledWith(fileId, Float32Array.from([0, 10]), CatalogTextureType.Color);
    });

    test("takes the automatic ranges from the rows up to the row limit, when more are held", () => {
        const rows = observable({rowLimit: 4});
        const profileStore = {get1DPlotData: () => ({wcsData: columnData}), rows};
        runInAction(() => catalogStore.catalogProfileStores.set(fileId, profileStore as unknown as CatalogProfileStore));
        displayStore.setColorMapColumn("ANG_DIST");
        displayStore.setSizeMap("ANG_DIST");
        expect(displayStore.colorColumnMax.default).toBe(40);

        runInAction(() => (rows.rowLimit = 2));
        replot(2);
        expect([displayStore.colorColumnMin.default, displayStore.colorColumnMax.default]).toEqual([10, 20]);
        expect([displayStore.sizeColumnMin.default, displayStore.sizeColumnMax.default]).toEqual([10, 20]);
    });

    test("keeps a customized color range when the same sources are replotted", () => {
        displayStore.setColorMapColumn("ANG_DIST");
        displayStore.setColorColumnMin(15, "clipd");
        displayStore.setColorColumnMax(35, "clipd");

        replot(columnData.length);
        expect(displayStore.colorColumnMin.default).toBe(10);
        expect(displayStore.colorColumnMin.clipd).toBe(15);
        expect(displayStore.colorColumnMax.default).toBe(40);
        expect(displayStore.colorColumnMax.clipd).toBe(35);
        expect(CARTACompute.CalculateCatalogColor).toHaveBeenLastCalledWith(Float32Array.from([-5, 5, 15, 25]), false, 0, 20, expect.anything(), expect.anything(), expect.anything());
    });

    test("keeps dates that differ by a minute apart", () => {
        const minute = 1 / 1440;
        columnData = Float64Array.from([2460000.5, 2460000.5 + minute, 2460000.5 + 2 * minute]);
        replot(columnData.length);
        displayStore.setColorMapColumn("ANG_DIST");
        expect([displayStore.colorColumnMin.default, displayStore.colorColumnMax.default]).toEqual([columnData[0], columnData[2]]);

        const [column, , min, max] = rs.mocked(CARTACompute.CalculateCatalogColor).mock.lastCall!;
        expect((column[1] - min) / (max - min)).toBeCloseTo(0.5, 5);
    });

    test("recomputes the size texture from the current catalog data when the sources are replotted", () => {
        displayStore.setSizeMap("FLUX");
        expect(updateDataTexture).toHaveBeenLastCalledWith(fileId, Float32Array.from([0, 10, 20, 30]), CatalogTextureType.Size);

        columnData = Float32Array.from([20, 30]);
        replot(columnData.length);
        expect(displayStore.sizeColumnMin.default).toBe(20);
        expect(displayStore.sizeColumnMax.default).toBe(30);
        expect(updateDataTexture).toHaveBeenLastCalledWith(fileId, Float32Array.from([0, 10]), CatalogTextureType.Size);
    });

    test("keeps the canvas size range when the sources are replotted", () => {
        displayStore.setSizeMap("FLUX");
        displayStore.setSizeMax(30);
        displayStore.setSizeMin(8);

        columnData = Float32Array.from([20, 30]);
        replot(columnData.length);
        expect([displayStore.sizeMin.diameter, displayStore.sizeMax.diameter]).toEqual([8, 30]);
    });

    // In world mode the columns are used as they are: the output range has to follow the data range (PR #2965 review)
    test("keeps the angular size range equal to the data range when the sources are replotted", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setSizeMap("MAJOR_AXIS");
        expect([displayStore.sizeMin.diameter, displayStore.sizeMax.diameter]).toEqual([10, 40]);

        columnData = Float32Array.from([20, 30]);
        replot(columnData.length);
        expect([displayStore.sizeColumnMin.clipd, displayStore.sizeColumnMax.clipd]).toEqual([20, 30]);
        expect([displayStore.sizeMin.diameter, displayStore.sizeMax.diameter]).toEqual([20, 30]);
        expect(CARTACompute.CalculateCatalogSize).toHaveBeenLastCalledWith(expect.any(Float32Array), 20, 30, 20, 30, expect.anything(), expect.anything(), expect.anything(), expect.anything(), expect.anything());
    });

    test("keeps the position angle range equal to the data range when the sources are replotted", () => {
        rs.spyOn(CARTACompute, "CalculateCatalogOrientation").mockImplementation((column: Float32Array) => Float32Array.from(column));
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setOrientationMapColumn("PA");
        expect([displayStore.angleMin, displayStore.angleMax]).toEqual([10, 40]);

        columnData = Float32Array.from([20, 30]);
        replot(columnData.length);
        expect([displayStore.orientationMin.clipd, displayStore.orientationMax.clipd]).toEqual([20, 30]);
        expect([displayStore.angleMin, displayStore.angleMax]).toEqual([20, 30]);
        expect(CARTACompute.CalculateCatalogOrientation).toHaveBeenLastCalledWith(Float32Array.from([0, 10]), 0, 10, 20, 30, expect.anything(), expect.anything(), expect.anything());
    });
});

describe("CatalogDisplayStore data-derived range cache", () => {
    test("scans only rows appended after the cached prefix", () => {
        const displayStore = new CatalogDisplayStore(13579);
        let numReads = 0;
        const countReads = (values: number[]) => new Proxy(values, {get: (target, key) => (typeof key === "string" && /^\d+$/.test(key) && numReads++, Reflect.get(target, key))});
        let data = countReads([1, 2, 3, 4]);
        const profileStore = {
            catalogControlHeader: new Map([["VALUE", {filter: "", display: true}]]),
            rows: {visibleRowCount: 2, activeQuery: {sortColumn: null, sortingType: null}},
            get1DPlotData: () => ({wcsData: data})
        } as unknown as CatalogProfileStore;
        const columnRange = (displayStore as any).columnRange.bind(displayStore);

        try {
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 1, max: 2});

            data = countReads([1, 2, 3, 4]);
            profileStore.rows.visibleRowCount = 4;
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 1, max: 4});
            expect(numReads).toBe(4);

            data = countReads([10, 20, 30, 40]);
            profileStore.rows.visibleRowCount = 2;
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 10, max: 20});
            expect(numReads).toBe(6);

            profileStore.rows.visibleRowCount = 4;
            profileStore.rows.activeQuery = {...profileStore.rows.activeQuery, sortColumn: "VALUE", sortingType: CARTA.SortingType.Ascending};
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 10, max: 40});
            expect(numReads).toBe(10);

            profileStore.catalogControlHeader.get("VALUE")!.filter = "> 15";
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 10, max: 40});
            expect(numReads).toBe(14);

            displayStore.setSizeMap("VALUE");
            expect(columnRange(profileStore, "VALUE")).toEqual({min: 10, max: 40});
            expect(numReads).toBe(18);
        } finally {
            displayStore.dispose();
        }
    });
});

describe("CatalogDisplayStore drawn style", () => {
    test("puts back the style that a layout changed, with a drawn size outside the range of a layout and the minor size tab", () => {
        const displayStore = new CatalogDisplayStore(0);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeAxisTab(CatalogSettingsTabs.SIZE_MINOR);
        runInAction(() => (displayStore.catalogSize = 200));
        const style = displayStore.drawnStyle();

        displayStore.applyLayoutStyle({catalogColor: "#ff0000", catalogSize: 10, catalogShape: CatalogOverlayShape.CIRCLE_LINED, thickness: 4});
        displayStore.restoreDrawnStyle(style);

        expect(displayStore.drawnStyle()).toEqual(style);
        expect([displayStore.catalogSize, displayStore.sizeAxisTabId]).toEqual([200, CatalogSettingsTabs.SIZE_MINOR]);
    });
});

describe("CatalogDisplayStore plotted source predicate", () => {
    const fileId = 246811;
    const catalogStore = CatalogStore.Instance;
    let majorData: Float32Array;
    let minorData: Float32Array;
    let previousProfileStore: CatalogProfileStore | undefined;
    let displayStore: CatalogDisplayStore;

    beforeEach(() => {
        majorData = Float32Array.from([4, NaN, Infinity, 6]);
        minorData = Float32Array.from([2, 3, 4, NaN]);
        const profileStore = {
            get1DPlotData: rs.fn((column: string) => ({
                wcsData: column === "MinorAxis" ? minorData : majorData
            }))
        };
        previousProfileStore = catalogStore.catalogProfileStores.get(fileId) as CatalogProfileStore | undefined;
        runInAction(() => {
            catalogStore.catalogProfileStores.set(fileId, profileStore as unknown as CatalogProfileStore);
            catalogStore.catalogCounts.set(fileId, majorData.length);
        });
        rs.spyOn(CatalogWebGLService.Instance, "updateDataTexture").mockImplementation(() => {});
        rs.spyOn(CatalogWebGLService.Instance, "clearDataTexture").mockImplementation(() => {});
        rs.spyOn(CARTACompute, "CalculateCatalogSize").mockImplementation((column: Float32Array) => Float32Array.from(column));
        displayStore = new CatalogDisplayStore(fileId);
    });

    afterEach(() => {
        displayStore.dispose();
        runInAction(() => {
            if (previousProfileStore) {
                catalogStore.catalogProfileStores.set(fileId, previousProfileStore);
            } else {
                catalogStore.catalogProfileStores.delete(fileId);
            }
            catalogStore.catalogCounts.delete(fileId);
        });
        rs.restoreAllMocks();
    });

    test("returns undefined in CANVAS mode even when the mapped column contains NaN", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.CANVAS);
        displayStore.setSizeMap("MajorAxis");
        expect(displayStore.getPlottedSourcePredicate()).toBeUndefined();
    });

    test("returns false for all sources in WORLD mode when no size column is mapped", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        const predicate = displayStore.getPlottedSourcePredicate();
        expect(predicate).toBeDefined();
        expect([0, 1, 2, 3].map(index => predicate!(index))).toEqual([false, false, false, false]);
    });

    test("filters non-finite major sizes in WORLD mode and ignores unmapped minor sizes", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.CIRCLE_LINED);
        displayStore.setSizeMap("MajorAxis");
        const predicate = displayStore.getPlottedSourcePredicate();
        expect(predicate).toBeDefined();
        expect([0, 1, 2, 3].map(index => predicate!(index))).toEqual([true, false, false, true]);

        // Minor axis stays ignored when the shape is not ELLIPSE_LINED, even if a minor column is selected.
        displayStore.setSizeMinorMap("MinorAxis");
        const nonEllipsePredicate = displayStore.getPlottedSourcePredicate();
        expect([0, 1, 2, 3].map(index => nonEllipsePredicate!(index))).toEqual([true, false, false, true]);
    });

    test.each([NaN, Infinity])("filters a minor size of %s alongside non-finite major sizes in WORLD mode", invalidSize => {
        minorData = Float32Array.from([2, 3, 4, invalidSize]);
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMinorMap("MinorAxis");

        const predicate = displayStore.getPlottedSourcePredicate();
        expect(predicate).toBeDefined();
        expect([0, 1, 2, 3].map(index => predicate!(index))).toEqual([true, false, false, false]);
    });

    test.each(["major", "minor"])("filters finite %s sizes that overflow during angular conversion", axis => {
        majorData = Float32Array.of(0.001, axis === "major" ? 1e38 : 0.001);
        minorData = Float32Array.of(0.0005, axis === "minor" ? 1e38 : 0.0005);
        rs.mocked(CARTACompute.CalculateCatalogSize).mockImplementation((column, _min, _max, _sizeMin, _sizeMax, _scaling, _type, factor) => Float32Array.from(column, value => value * factor));
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setWorldSizeUnit(AngularSizeUnit.DEG);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMinorMap("MinorAxis");

        const predicate = displayStore.getPlottedSourcePredicate()!;
        expect(predicate(0)).toBe(true);
        expect(predicate(1)).toBe(false);
    });

    test.each(["major", "minor"])("filters finite %s sizes that overflow float32 during shader tuning or zoom scaling", axis => {
        majorData = Float32Array.of(1, axis === "major" ? 2e38 : 1);
        minorData = Float32Array.of(1, axis === "minor" ? 2e38 : 1);
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setSizeMap("MajorAxis");

        if (axis === "major") {
            displayStore.setCatalogShape(CatalogOverlayShape.CIRCLE_LINED);
            expect(displayStore.getPlottedSourcePredicate(1)!(1)).toBe(true);
            expect(displayStore.getPlottedSourcePredicate(2)!(1)).toBe(false);
            expect(displayStore.getPlottedSourcePredicate(0.5)!(1)).toBe(true);
        }

        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMinorMap("MinorAxis");
        expect(displayStore.getPlottedSourcePredicate(1)!(0)).toBe(true);
        expect(displayStore.getPlottedSourcePredicate(1)!(1)).toBe(false);
    });

    test("keeps angular size textures and selection when both clip ranges are missing", () => {
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMinorMap("MinorAxis");
        const clearDataTexture = rs.mocked(CatalogWebGLService.Instance.clearDataTexture);
        clearDataTexture.mockClear();

        runInAction(() => {
            displayStore.sizeColumnMin.clipd = undefined;
            displayStore.sizeColumnMax.clipd = undefined;
            displayStore.sizeMinorColumnMin.clipd = undefined;
            displayStore.sizeMinorColumnMax.clipd = undefined;
        });

        expect(displayStore.sizeArray()).toEqual(majorData);
        expect(displayStore.sizeMinorArray()).toEqual(minorData);
        expect(clearDataTexture).not.toHaveBeenCalled();
        const predicate = displayStore.getPlottedSourcePredicate()!;
        expect([0, 1, 2, 3].map(predicate)).toEqual([true, false, false, false]);
    });

    test("clears stale Size and SizeMinor textures when mapped size data becomes empty", () => {
        const clearDataTexture = rs.mocked(CatalogWebGLService.Instance.clearDataTexture);
        displayStore.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        displayStore.setCatalogShape(CatalogOverlayShape.ELLIPSE_LINED);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMinorMap("MinorAxis");
        clearDataTexture.mockClear();

        // Unmapping minor size clears SizeMinor.
        displayStore.setSizeMinorMap(CatalogOverlay.NONE);
        expect(clearDataTexture).toHaveBeenCalledWith(fileId, CatalogTextureType.SizeMinor);

        // Switching major size to an empty column clears Size.
        clearDataTexture.mockClear();
        majorData = new Float32Array(0);
        displayStore.setSizeMap("EmptyMajor");
        expect(clearDataTexture).toHaveBeenCalledWith(fileId, CatalogTextureType.Size);

        // Unmapping major size also clears Size.
        clearDataTexture.mockClear();
        majorData = Float32Array.from([4, 6]);
        displayStore.setSizeMap("MajorAxis");
        displayStore.setSizeMap(CatalogOverlay.NONE);
        expect(clearDataTexture).toHaveBeenCalledWith(fileId, CatalogTextureType.Size);
    });
});

describe("CatalogDisplayStore reset of the overlay maps", () => {
    test("puts back the color map and the source sizes that a new catalog starts with", () => {
        const fresh = new CatalogDisplayStore(0);
        const displayStore = new CatalogDisplayStore(1);
        displayStore.setColorMap("jet");
        displayStore.setSizeArea(true);
        displayStore.setSizeMin(30);
        displayStore.setSizeMax(300);
        displayStore.setSizeMinorArea(true);
        displayStore.setMinorSizeMin(40);
        displayStore.setMinorSizeMax(400);

        displayStore.resetMaps();

        expect(displayStore.colorMap).toBe(fresh.colorMap);
        expect(displayStore.colorMap).toBe("viridis");
        expect(displayStore.sizeMin).toEqual(fresh.sizeMin);
        expect(displayStore.sizeMax).toEqual(fresh.sizeMax);
        expect(displayStore.sizeMinorMin).toEqual(fresh.sizeMinorMin);
        expect(displayStore.sizeMinorMax).toEqual(fresh.sizeMinorMax);

        fresh.dispose();
        displayStore.dispose();
    });
});
