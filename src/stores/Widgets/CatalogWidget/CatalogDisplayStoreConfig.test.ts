import {rs} from "@rstest/core";

rs.mock("services/CatalogWebGLService", () => ({
    CatalogWebGLService: {
        Instance: {
            updateDataTexture: rs.fn(),
            clearDataTexture: rs.fn()
        }
    }
}));

import Ajv from "ajv";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {AngularSizeUnit, CatalogDisplayMode, CatalogOverlay, CatalogOverlayShape, CatalogPlotType, CatalogSettingsTabs, CatalogSizeUnits, CatalogType, ColorMap, FrameScaling, WorkspaceItemKind} from "enums";
import {WORKSPACE_VERSION, type WorkspaceCatalogConfig} from "models/Workspace";
import {CatalogDisplayStore, CatalogProfileStore, CatalogStore, CatalogWidgetStore, WorkspaceIdRegistry} from "stores";
import {type ProcessedColumnData} from "utilities";
import {closedSchema} from "utilities/schema/closedSchema";

/** Column data every catalog in these tests carries, so that mapped columns resolve to a range. */
const COLUMNS: ReadonlyArray<{name: string; values: number[]}> = [
    {name: "Fmag", values: [1, 4, 7, 10]},
    {name: "Bmag", values: [2, 5, 8, 11]},
    {name: "Vmag", values: [3, 6, 9, 12]},
    {name: "PA", values: [0, 45, 90, 135]},
    {name: "RA", values: [10, 20, 30, 40]},
    {name: "DEC", values: [-10, -5, 0, 5]}
];

/** A column no axis can be plotted against, for configs that name the wrong kind of column. */
const STRING_COLUMN = "Name";
const UNSUPPORTED_COLUMN = "Unsupported";
/** A string column the image overlay can still read, because its units declare the format. */
const STRING_COORDINATE_COLUMN = "RAJ2000";

let nextCatalogFileId = 0;
const CREATED_STORES: CatalogDisplayStore[] = [];

function createProfileStore(catalogFileId: number, scale: number = 1): CatalogProfileStore {
    const catalogHeader = COLUMNS.map((column, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name: column.name}));
    const catalogData = new Map<number, ProcessedColumnData>(COLUMNS.map((column, index) => [index, {dataType: CARTA.ColumnType.Double, data: Float64Array.from(column.values.map(value => value * scale))}]));

    catalogHeader.push(new CARTA.CatalogHeader({columnIndex: COLUMNS.length, dataType: CARTA.ColumnType.String, name: STRING_COLUMN}));
    catalogData.set(COLUMNS.length, {dataType: CARTA.ColumnType.String, data: ["a", "b", "c", "d"]});
    catalogHeader.push(new CARTA.CatalogHeader({columnIndex: COLUMNS.length + 1, dataType: CARTA.ColumnType.UnsupportedType, name: UNSUPPORTED_COLUMN}));
    catalogData.set(COLUMNS.length + 1, {dataType: CARTA.ColumnType.UnsupportedType, data: []});
    catalogHeader.push(new CARTA.CatalogHeader({columnIndex: COLUMNS.length + 2, dataType: CARTA.ColumnType.String, name: STRING_COORDINATE_COLUMN, units: "h:m:s"}));
    catalogData.set(COLUMNS.length + 2, {dataType: CARTA.ColumnType.String, data: ["10:24:33.1", "10:25:01.7", "10:25:44.0", "10:26:12.9"]});

    return new CatalogProfileStore({dataSize: COLUMNS[0].values.length, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, catalogHeader, catalogData, CatalogType.FILE);
}

/**
 * A store whose catalog data is loaded, as {@link CatalogDisplayStore.applyConfig} requires. The
 * scale multiplies every column, for a catalog holding the same columns over a different range.
 */
function createStore(scale: number = 1): CatalogDisplayStore {
    nextCatalogFileId += 1;
    const catalogFileId = nextCatalogFileId;
    runInAction(() => CatalogStore.Instance.catalogProfileStores.set(catalogFileId, createProfileStore(catalogFileId, scale)));

    const store = new CatalogDisplayStore(catalogFileId);
    CREATED_STORES.push(store);
    return store;
}

/** A store with no catalog data behind it. */
function createStoreWithoutData(): CatalogDisplayStore {
    nextCatalogFileId += 1;
    const store = new CatalogDisplayStore(nextCatalogFileId);
    CREATED_STORES.push(store);
    return store;
}

/** A store with something set in every group of the display config. */
function createConfiguredStore(): CatalogDisplayStore {
    const store = createStore();

    store.setCatalogColor("#112233");
    store.setHighlightColor("#445566");
    store.setCatalogShape(CatalogOverlayShape.BOX_LINED);
    store.setCatalogSize(12);
    store.setThickness(4);
    store.setCatalogPlotType(CatalogPlotType.D2Scatter);
    store.setWorldSizeUnit(AngularSizeUnit.ARCMIN);
    store.setCatalogSourceRadiusType("radius");
    store.setxAxis("RA");
    store.setyAxis("DEC");

    store.setSizeMap("Fmag");
    store.setSizeArea(true);
    store.setSizeScalingType(FrameScaling.LOG);
    store.setSizeScalingParameter(500);
    store.setSizeColumnMin(2, "clipd");
    store.setSizeColumnMax(8, "clipd");

    store.setSizeMinorMap("Bmag");
    store.setSizeMinorScalingType(FrameScaling.POWER);
    store.setSizeMinorColumnMin(3, "clipd");
    store.setSizeMinorColumnMax(9, "clipd");

    store.setColorMapColumn("Vmag");
    store.setColorMap(ColorMap.Inferno);
    store.setColorMapDirection(true);
    store.setColorScalingType(FrameScaling.SQRT);
    store.setColorColumnMin(4, "clipd");
    store.setColorColumnMax(10, "clipd");

    store.setOrientationMapColumn("PA");
    store.setOrientationScalingType(FrameScaling.GAMMA);
    store.setOrientationMin(5, "clipd");
    store.setOrientationMax(11, "clipd");
    store.setAngleMin(30);
    store.setAngleMax(300);

    return store;
}

/** The file-based profile store behind a display store, for tests that grow its loaded rows. */
function profileStoreOf(store: CatalogDisplayStore): CatalogProfileStore {
    return CatalogStore.Instance.catalogProfileStores.get(store.catalogFileId) as CatalogProfileStore;
}

/** Replace the rows loaded for the first column, the way a streamed catalog batch does. */
function loadRows(profileStore: CatalogProfileStore, values: number[]) {
    runInAction(() => {
        profileStore.rows.originalData.set(0, {dataType: CARTA.ColumnType.Double, data: Float64Array.from(values)});
        profileStore.rows.visibleRowCount = values.length;
    });
}

/** Ask for the catalog's rows again with its table's filters, which clears the rows it holds. */
function reloadRows(profileStore: CatalogProfileStore) {
    profileStore.rows.applyFilters(profileStore.getTableFilters(), {xColumnName: "", yColumnName: ""}, profileStore.columnIndices);
}

/** Hand the catalog a backend response holding these values of its first column, from row `start`. */
function acceptRows(profileStore: CatalogProfileStore, values: number[], start: number, filterDataSize: number) {
    const data = Float64Array.from(values);
    const end = start + values.length;
    profileStore.rows.accept(
        new CARTA.CatalogFilterResponse({
            subsetDataSize: values.length,
            subsetEndIndex: end,
            requestEndIndex: end,
            filterDataSize,
            progress: 1,
            columns: {0: {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(data.buffer)}}
        })
    );
}

afterEach(() => {
    CREATED_STORES.forEach(store => store.dispose());
    CREATED_STORES.length = 0;
    runInAction(() => CatalogStore.Instance.catalogProfileStores.clear());
    rs.restoreAllMocks();
});

describe("CatalogDisplayStore display config", () => {
    test.each([
        {finalMode: CatalogDisplayMode.WORLD, isMapped: false},
        {finalMode: CatalogDisplayMode.CANVAS, isMapped: false},
        {finalMode: CatalogDisplayMode.WORLD, isMapped: true},
        {finalMode: CatalogDisplayMode.CANVAS, isMapped: true}
    ])("keeps a workspace saveable after switching to angular size and then $finalMode, mapped: $isMapped", ({finalMode, isMapped}) => {
        const store = createStore();
        if (isMapped) {
            store.setSizeMap("Fmag");
            store.setSizeMinorMap("Bmag");
            store.setOrientationMapColumn("PA");
        }
        store.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        store.setCatalogDisplayMode(finalMode);

        const validate = new Ajv({strictTypes: false, allErrors: true}).compile(closedSchema(require("carta-schemas/workspace_schema_100.json")));
        const workspace = {
            workspaceVersion: WORKSPACE_VERSION,
            frontendVersion: "6.1.0-dev",
            files: [{id: 0, source: {type: "file", filename: "image.fits"}}],
            catalogs: [{id: 1, source: {type: "file", filename: "sources.vot"}, associatedImageId: 0, displayConfig: store.toConfig()}]
        };

        validate(workspace);
        expect(validate.errors).toBeNull();
        expect(validate(JSON.parse(JSON.stringify(workspace)))).toBe(true);
        if (isMapped) {
            expect(store.angleMin).toBe(0);
            expect(store.angleMax).toBe(135);
            if (finalMode === CatalogDisplayMode.WORLD) {
                expect(store.sizeMinorMin.diameter).toBe(2);
                expect(store.sizeMinorMax.diameter).toBe(11);
            }
        }
    });

    test("keeps angular size config saveable when mapped columns are cleared or contain only missing values", () => {
        const store = createStore();
        store.setSizeMap("Fmag");
        store.setSizeMinorMap("Bmag");
        store.setOrientationMapColumn("PA");
        store.setCatalogDisplayMode(CatalogDisplayMode.WORLD);

        store.setSizeMap(CatalogOverlay.NONE);
        store.setSizeMinorMap(CatalogOverlay.NONE);
        store.setOrientationMapColumn(CatalogOverlay.NONE);

        const validate = new Ajv({strictTypes: false, allErrors: true}).compile({
            $ref: "#/definitions/catalog-display-config",
            definitions: closedSchema(require("carta-schemas/workspace_schema_100.json")).definitions
        });
        expect(validate(store.toConfig())).toBe(true);
        expect(validate(JSON.parse(JSON.stringify(store.toConfig())))).toBe(true);

        loadRows(profileStoreOf(store), [NaN, NaN]);
        store.setSizeMap("Fmag");
        store.setSizeMinorMap("Fmag");
        store.setOrientationMapColumn("Fmag");

        expect(validate(store.toConfig())).toBe(true);
        expect(validate(JSON.parse(JSON.stringify(store.toConfig())))).toBe(true);
    });

    test("round-trips a configured store through another store", () => {
        const config = createConfiguredStore().toConfig();

        const restored = createStore();
        expect(restored.applyConfig(config)).toEqual({success: true, errors: []});

        expect(restored.toConfig()).toEqual(config);
    });

    test("returns fields the config leaves out to their defaults", () => {
        const store = createConfiguredStore();

        store.applyConfig({color: "#123456"});

        expect(store.catalogColor).toBe("#123456");
        expect(store.catalogShape).toBe(CatalogOverlayShape.CIRCLE_LINED);
        expect(store.thickness).toBe(2);
        expect(store.showedCatalogSize).toBe(10);
        expect(store.catalogPlotType).toBe(CatalogPlotType.ImageOverlay);
        expect(store.xAxis).toBe(CatalogOverlay.NONE);
        expect(store.sizeMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.sizeColumnMin.clipd).toBeUndefined();
        expect(store.isSizeAreaMode).toBe(false);
        expect(store.sizeScalingType).toBe(FrameScaling.LINEAR);
        expect(store.sizeMinorMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.colorMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.colorMap).toBe(ColorMap.Viridis);
        expect(store.isInvertedColorMap).toBe(false);
        expect(store.orientationMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.angleMin).toBe(CatalogDisplayStore.MIN_ANGLE);
        expect(store.angleMax).toBe(CatalogDisplayStore.MAX_ANGLE);
    });

    test("normalizes malformed scalar display config values", () => {
        const store = createStore();

        expect(
            store.applyConfig({
                displayMode: "invalid",
                canvasSizeUnit: "invalid",
                worldSizeUnit: "invalid",
                plotType: "invalid",
                shape: 999,
                size: "invalid",
                thickness: Infinity,
                sizeAxis: {
                    scalingType: 999,
                    min: {area: -1, diameter: 0},
                    max: {area: 99999, diameter: 999}
                },
                colorAxis: {colorMap: "invalid", scalingType: 999},
                orientationAxis: {scalingType: 999, angleMin: -10, angleMax: 9999}
            } as any)
        ).toEqual({success: true, errors: []});

        expect(store.catalogDisplayMode).toBe(CatalogDisplayMode.CANVAS);
        expect(store.canvasSizeUnit).toBe(CatalogSizeUnits.SCREENPIXEL);
        expect(store.worldSizeUnit).toBe(AngularSizeUnit.ARCSEC);
        expect(store.catalogPlotType).toBe(CatalogPlotType.ImageOverlay);
        expect(store.catalogShape).toBe(CatalogOverlayShape.CIRCLE_LINED);
        expect(store.showedCatalogSize).toBe(10);
        expect(store.thickness).toBe(2);
        expect(store.sizeScalingType).toBe(FrameScaling.LINEAR);
        expect(store.sizeMin).toEqual({area: 0, diameter: 1});
        expect(store.sizeMax).toEqual({area: CatalogDisplayStore.MAX_AREA_SIZE, diameter: CatalogDisplayStore.MAX_OVERLAY_SIZE});
        expect(store.colorMap).toBe(ColorMap.Viridis);
        expect(store.colorScalingType).toBe(FrameScaling.LINEAR);
        expect(store.angleMin).toBe(CatalogDisplayStore.MIN_ANGLE);
        expect(store.angleMax).toBe(CatalogDisplayStore.MAX_ANGLE);
    });

    test("restores the angular axis type, which scales the source size", () => {
        const store = createStore();
        store.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        store.setWorldSizeUnit(AngularSizeUnit.ARCSEC);
        store.setCatalogSize(12);
        store.setCatalogSourceRadiusType("radius");

        const config = store.toConfig();
        expect(config.sourceRadiusType).toBe("radius");

        const restored = createStore();
        expect(restored.applyConfig(config)).toEqual({success: true, errors: []});

        expect(restored.catalogSourceRadiusType).toBe("radius");
        expect(restored.pixelSizeFactor).toBe(2);
        expect(restored.showedCatalogSize).toBe(12);
        expect(restored.catalogSize).toBe(store.catalogSize);
    });

    test("returns the angular axis type to diameter when the config leaves it out", () => {
        const store = createStore();
        store.setCatalogDisplayMode(CatalogDisplayMode.WORLD);
        store.setCatalogSourceRadiusType("radius");

        store.applyConfig({displayMode: CatalogDisplayMode.WORLD});

        expect(store.catalogSourceRadiusType).toBe("diameter");
        expect(store.pixelSizeFactor).toBe(1);
    });

    test("keeps the clipped bounds a config carries when the mapped column changes", () => {
        const store = createStore();

        // Changing a mapped column makes the data-derived defaults recompute, which on its own
        // resets the clip to the full data range.
        store.applyConfig({
            sizeAxis: {mapColumn: "Fmag", columnMinClip: 2, columnMaxClip: 8},
            colorAxis: {mapColumn: "Vmag", columnMinClip: 4, columnMaxClip: 10},
            orientationAxis: {mapColumn: "PA", columnMinClip: 5, columnMaxClip: 11}
        });

        expect(store.sizeColumnMin.clipd).toBe(2);
        expect(store.sizeColumnMax.clipd).toBe(8);
        expect(store.colorColumnMin.clipd).toBe(4);
        expect(store.colorColumnMax.clipd).toBe(10);
        expect(store.orientationMin.clipd).toBe(5);
        expect(store.orientationMax.clipd).toBe(11);
    });

    test("clips a mapped column with no stated bounds to the full data range, however often it is applied", () => {
        const store = createStore();
        const config: WorkspaceCatalogConfig = {colorAxis: {mapColumn: "Vmag"}, sizeAxis: {mapColumn: "Fmag"}};

        store.applyConfig(config);

        expect(store.colorColumnMin.clipd).toBe(3);
        expect(store.colorColumnMax.clipd).toBe(12);
        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.sizeColumnMax.clipd).toBe(10);

        store.applyConfig(config);

        expect(store.colorColumnMin.clipd).toBe(3);
        expect(store.colorColumnMax.clipd).toBe(12);
        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.sizeColumnMax.clipd).toBe(10);
    });

    test("leaves out the clipped bounds of a column the user has not clipped", () => {
        const store = createStore();

        store.applyConfig({sizeAxis: {mapColumn: "Fmag"}, colorAxis: {mapColumn: "Vmag"}});

        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.toConfig().sizeAxis?.columnMinClip).toBeUndefined();
        expect(store.toConfig().sizeAxis?.columnMaxClip).toBeUndefined();
        expect(store.toConfig().colorAxis?.columnMinClip).toBeUndefined();
        expect(store.toConfig().colorAxis?.columnMaxClip).toBeUndefined();

        store.setSizeColumnMin(2, "clipd");

        expect(store.toConfig().sizeAxis?.columnMinClip).toBe(2);
        expect(store.toConfig().sizeAxis?.columnMaxClip).toBeUndefined();
    });

    test("clips to the data of the catalog a config is restored onto, rather than the data it was written from", () => {
        const source = createStore();
        source.applyConfig({sizeAxis: {mapColumn: "Fmag"}});

        // The same columns, over ten times the range.
        const target = createStore(10);
        expect(target.applyConfig(source.toConfig())).toEqual({success: true, errors: []});

        expect(target.sizeColumnMin.clipd).toBe(10);
        expect(target.sizeColumnMax.clipd).toBe(100);
    });

    test("keeps a clip the user authored when the data behind it differs", () => {
        const source = createStore();
        source.applyConfig({sizeAxis: {mapColumn: "Fmag"}});
        source.setSizeColumnMin(2, "clipd");
        source.setSizeColumnMax(8, "clipd");

        const target = createStore(10);
        target.applyConfig(source.toConfig());

        expect(target.sizeColumnMin.clipd).toBe(2);
        expect(target.sizeColumnMax.clipd).toBe(8);
    });

    describe.each([
        {
            label: "major minimum",
            source: "sizeColumnMin",
            target: "sizeMinorColumnMin",
            setter: "setSizeColumnMin",
            resetter: "resetSizeColumnValue",
            toggle: "toggleSizeColumnMinLock",
            axis: "sizeMinorAxis",
            clip: "columnMinClip",
            bound: "min",
            value: 3
        },
        {
            label: "major maximum",
            source: "sizeColumnMax",
            target: "sizeMinorColumnMax",
            setter: "setSizeColumnMax",
            resetter: "resetSizeColumnValue",
            toggle: "toggleSizeColumnMaxLock",
            axis: "sizeMinorAxis",
            clip: "columnMaxClip",
            bound: "max",
            value: 8
        },
        {
            label: "minor minimum",
            source: "sizeMinorColumnMin",
            target: "sizeColumnMin",
            setter: "setSizeMinorColumnMin",
            resetter: "resetSizeMinorColumnValue",
            toggle: "toggleSizeMinorColumnMinLock",
            axis: "sizeAxis",
            clip: "columnMinClip",
            bound: "min",
            value: 3
        },
        {
            label: "minor maximum",
            source: "sizeMinorColumnMax",
            target: "sizeColumnMax",
            setter: "setSizeMinorColumnMax",
            resetter: "resetSizeMinorColumnValue",
            toggle: "toggleSizeMinorColumnMaxLock",
            axis: "sizeAxis",
            clip: "columnMaxClip",
            bound: "max",
            value: 8
        }
    ] as const)("$label lock", ({source, target, setter, resetter, toggle, axis, clip, bound, value}) => {
        test("preserves an authored bound through lock/unlock and config restore", () => {
            const store = createStore();
            store.applyConfig({sizeAxis: {mapColumn: "Fmag"}, sizeMinorAxis: {mapColumn: "Bmag"}});

            store[setter](value, "clipd");
            store[toggle]();
            store[toggle]();

            expect(store[target].clipd).toBe(value);
            expect(store[target].isExplicit).toBe(true);
            const config = store.toConfig();
            expect(config[axis]?.[clip]).toBe(value);

            const restored = createStore();
            expect(restored.applyConfig(config)).toEqual({success: true, errors: []});
            expect(restored[target].clipd).toBe(value);
            expect(restored.toConfig()[axis]?.[clip]).toBe(value);
        });

        test("propagates authored-state changes when the locked value stays unchanged", () => {
            const store = createStore();
            store.applyConfig({sizeAxis: {mapColumn: "Fmag"}, sizeMinorAxis: {mapColumn: "Bmag"}});
            const defaultValue = store[source].clipd!;
            store[toggle]();
            expect(store[target].clipd).toBe(defaultValue);
            expect(store[target].isExplicit).toBe(false);

            store[setter](defaultValue, "clipd");
            expect(store[target].clipd).toBe(defaultValue);
            expect(store.toConfig()[axis]?.[clip]).toBe(defaultValue);

            store[resetter](bound);
            expect(store[target].clipd).toBe(defaultValue);
            expect(store[target].isExplicit).toBe(false);
            store[toggle]();
            expect(store.toConfig()[axis]?.[clip]).toBeUndefined();
        });

        test("replaces an authored target with a data-derived bound when locking", () => {
            const store = createStore();
            store.applyConfig({sizeAxis: {mapColumn: "Fmag", columnMinClip: value, columnMaxClip: value}, sizeMinorAxis: {mapColumn: "Bmag", columnMinClip: value, columnMaxClip: value}});
            store[resetter](bound);
            const defaultValue = store[source].clipd;
            expect(store[target].isExplicit).toBe(true);

            store[toggle]();
            store[toggle]();

            expect(store[target].clipd).toBe(defaultValue);
            expect(store[target].isExplicit).toBe(false);
            expect(store.toConfig()[axis]?.[clip]).toBeUndefined();
        });
    });

    test("restores both size axes when the major axis is locked", () => {
        const store = createStore();
        const config: WorkspaceCatalogConfig = {
            sizeAxis: {mapColumn: "Fmag", columnMinClip: 2, columnMaxClip: 8, columnMinLocked: true, columnMaxLocked: true},
            sizeMinorAxis: {mapColumn: "Bmag", columnMinClip: 30, columnMaxClip: 90}
        };

        store.applyConfig(config);

        expect(store.isSizeColumnMinLocked).toBe(true);
        expect(store.isSizeColumnMaxLocked).toBe(true);
        expect(store.sizeColumnMin.clipd).toBe(2);
        expect(store.sizeColumnMax.clipd).toBe(8);
        expect(store.sizeMinorColumnMin.clipd).toBe(2);
        expect(store.sizeMinorColumnMax.clipd).toBe(8);
        expect(store.toConfig().sizeMinorAxis?.columnMinClip).toBe(2);
        expect(store.toConfig().sizeMinorAxis?.columnMaxClip).toBe(8);
    });

    test("applies the size-map cascade when a config disables the major axis", () => {
        const store = createStore();
        store.setSizeMap("Fmag");
        store.setSizeMinorMap("Bmag");
        store.toggleSizeColumnMinLock();
        store.toggleSizeColumnMaxLock();

        expect(store.applyConfig({sizeAxis: {mapColumn: CatalogOverlay.NONE}, sizeMinorAxis: {mapColumn: "Bmag"}})).toEqual({success: true, errors: []});

        expect(store.sizeMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.sizeMinorMapColumn).toBe(CatalogOverlay.NONE);
        expect(store.isSizeColumnMinLocked).toBe(false);
        expect(store.isSizeColumnMaxLocked).toBe(false);
        expect(store.isSizeMinorColumnMinLocked).toBe(false);
        expect(store.isSizeMinorColumnMaxLocked).toBe(false);
    });

    test("rejects a config when the catalog data is not loaded, without changing anything", () => {
        const store = createStoreWithoutData();
        const before = store.toConfig();

        const result = store.applyConfig({color: "#123456", sizeAxis: {mapColumn: "Fmag", columnMinClip: 2, columnMaxClip: 8}});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual(["The catalog data has not been loaded"]);
        expect(store.toConfig()).toEqual(before);
    });

    test("rejects a config mapped to a column the catalog does not have, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const result = store.applyConfig({color: "#123456", colorAxis: {mapColumn: "Missing"}});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual(['The color axis is mapped to "Missing", which this catalog does not have']);
        expect(store.toConfig()).toEqual(before);
    });

    test("rejects a config whose image overlay axis the catalog does not have, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const result = store.applyConfig({color: "#123456", xAxis: "RA", yAxis: "Missing"});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual(['The y axis is set to "Missing", which this catalog does not have']);
        expect(store.toConfig()).toEqual(before);
    });

    test("rejects a config whose image overlay axis cannot hold a coordinate, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const result = store.applyConfig({color: "#123456", xAxis: STRING_COLUMN, yAxis: "DEC"});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual([`The x axis is set to "${STRING_COLUMN}", which cannot be read as a coordinate`]);
        expect(store.toConfig()).toEqual(before);
    });

    test("rejects an unsupported image overlay axis, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const result = store.applyConfig({xAxis: UNSUPPORTED_COLUMN, yAxis: "DEC"});

        expect(result).toEqual({success: false, errors: [`The x axis is set to "${UNSUPPORTED_COLUMN}", which cannot be read as a coordinate`], setting: "xAxis"});
        expect(store.toConfig()).toEqual(before);
    });

    // The axis menu offers string columns the overlay can parse, so a workspace that saved one
    // must be able to restore it. Validating the axis as a number instead would reject a setting
    // the user had plotted successfully before saving it.
    test("restores an image overlay axis set to a string coordinate column", () => {
        const store = createStore();

        expect(store.applyConfig({xAxis: STRING_COORDINATE_COLUMN, yAxis: "DEC"})).toEqual({success: true, errors: []});

        expect(store.xAxis).toBe(STRING_COORDINATE_COLUMN);
        expect(store.yAxis).toBe("DEC");
    });

    // A mapped column is read as a plain number, so the looser coordinate rule must not leak into
    // the groups that cannot parse anything.
    test("rejects a mapped column set to a string coordinate column, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const result = store.applyConfig({colorAxis: {mapColumn: STRING_COORDINATE_COLUMN}});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual([`The color axis is mapped to "${STRING_COORDINATE_COLUMN}", which is not a numeric column`]);
        expect(store.toConfig()).toEqual(before);
    });

    test("restores image overlay axes the catalog has", () => {
        const store = createStore();

        expect(store.applyConfig({xAxis: "RA", yAxis: "DEC"})).toEqual({success: true, errors: []});

        expect(store.xAxis).toBe("RA");
        expect(store.yAxis).toBe("DEC");
    });

    test("rejects a config while the catalog data is reloading, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        // A filter change clears the rows and puts the catalog back into loading; the headers stay,
        // so the columns a config names still look resolvable.
        const profileStore = CatalogStore.Instance.catalogProfileStores.get(store.catalogFileId);
        profileStore?.rows.applyFilters(profileStore.getTableFilters(), {xColumnName: "", yColumnName: ""}, profileStore.columnIndices);

        const result = store.applyConfig({color: "#123456", sizeAxis: {mapColumn: "Fmag", columnMinClip: 2, columnMaxClip: 8}});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual(["The catalog data is still loading"]);
        expect(store.toConfig()).toEqual(before);
    });

    test("rejects a config mapped to a column with no data, without changing anything", () => {
        const store = createStore();
        const before = store.toConfig();

        const profileStore = CatalogStore.Instance.catalogProfileStores.get(store.catalogFileId) as CatalogProfileStore;
        runInAction(() => {
            profileStore.rows.data.clear();
            profileStore.rows.isLoading = false;
        });

        const result = store.applyConfig({color: "#123456", sizeAxis: {mapColumn: "Fmag"}});

        expect(result.success).toBe(false);
        expect(result.errors).toEqual(['The size axis is mapped to "Fmag", which has no data to map']);
        expect(store.toConfig()).toEqual(before);
    });

    test.each([false, true])("recomputes all mapped ranges after replacing preview rows, authored clips: %s", hasAuthoredClips => {
        const store = createStore();
        const profileStore = profileStoreOf(store);
        loadRows(profileStore, [71.6, 275.06]);
        profileStore.setColumnFilter("50..100", "Fmag");
        const axis = {mapColumn: "Fmag", columnMinClip: hasAuthoredClips ? 60 : undefined, columnMaxClip: hasAuthoredClips ? 90 : undefined};
        expect(store.applyConfig({sizeAxis: axis, sizeMinorAxis: axis, colorAxis: axis, orientationAxis: axis})).toEqual({success: true, errors: []});

        // Restore first derives ranges from the unfiltered preview, then reloads the saved query.
        // Its first response can exceed the preview, with new extrema inside the replaced prefix.
        runInAction(() => {
            reloadRows(profileStore);
            acceptRows(profileStore, [50.47, 99.88, 73.4, 96.03], 0, 4);
        });

        const bounds = [
            [store.sizeColumnMin, store.sizeColumnMax],
            [store.sizeMinorColumnMin, store.sizeMinorColumnMax],
            [store.colorColumnMin, store.colorColumnMax],
            [store.orientationMin, store.orientationMax]
        ];
        for (const [min, max] of bounds) {
            expect(min.default).toBe(Math.fround(50.47));
            expect(max.default).toBe(Math.fround(99.88));
            expect(min.clipd).toBe(hasAuthoredClips ? 60 : Math.fround(50.47));
            expect(max.clipd).toBe(hasAuthoredClips ? 90 : Math.fround(99.88));
        }
    });

    test("keeps earlier mapped extrema when appending rows to a reloaded catalog", () => {
        const store = createStore();
        const profileStore = profileStoreOf(store);
        loadRows(profileStore, [71.6, 275.06]);
        store.applyConfig({sizeAxis: {mapColumn: "Fmag"}});

        runInAction(() => {
            reloadRows(profileStore);
            acceptRows(profileStore, [50.47, 99.88, 73.4], 0, 4);
        });
        expect(store.sizeColumnMin.clipd).toBe(Math.fround(50.47));
        expect(store.sizeColumnMax.clipd).toBe(Math.fround(99.88));

        runInAction(() => {
            profileStore.rows.isLoading = true;
            acceptRows(profileStore, [96.03], 3, 4);
        });

        expect(store.sizeColumnMin.clipd).toBe(Math.fround(50.47));
        expect(store.sizeColumnMax.clipd).toBe(Math.fround(99.88));
    });

    test("widens a data-derived clip when the rest of the catalog rows arrive", () => {
        const store = createStore();
        const profileStore = profileStoreOf(store);

        // A catalog carries only its preview rows when a restored config is applied to it.
        loadRows(profileStore, [1, 4]);

        expect(store.applyConfig({sizeAxis: {mapColumn: "Fmag"}})).toEqual({success: true, errors: []});
        expect(store.sizeColumnMax.clipd).toBe(4);

        // The remaining rows stream in once the user plots the catalog or scrolls the table.
        loadRows(profileStore, [1, 4, 7, 10]);

        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.sizeColumnMax.clipd).toBe(10);
        expect(store.sizeColumnMax.default).toBe(10);
        // The bounds still follow the data, so they are not written out as a clip the user authored.
        expect(store.toConfig().sizeAxis?.columnMinClip).toBeUndefined();
        expect(store.toConfig().sizeAxis?.columnMaxClip).toBeUndefined();
    });

    test("treats a column whose loaded rows hold no value as having no range", () => {
        const store = createStore();
        const profileStore = profileStoreOf(store);

        // A catalog stores a missing value as NaN, so a column can carry rows and still hold no range.
        loadRows(profileStore, [NaN, NaN]);
        expect(store.applyConfig({sizeAxis: {mapColumn: "Fmag"}})).toEqual({success: true, errors: []});

        loadRows(profileStore, [NaN, NaN, NaN, NaN]);

        expect(store.sizeColumnMin.clipd).toBe(0);
        expect(store.sizeColumnMax.clipd).toBe(0);
        expect(store.sizeColumnMin.default).toBe(0);
        expect(store.sizeColumnMax.default).toBe(0);
    });

    test("keeps a clip the user authored when the rest of the catalog rows arrive", () => {
        const store = createStore();
        const profileStore = profileStoreOf(store);

        loadRows(profileStore, [1, 4]);

        expect(store.applyConfig({sizeAxis: {mapColumn: "Fmag", columnMinClip: 2, columnMaxClip: 3}})).toEqual({success: true, errors: []});

        loadRows(profileStore, [1, 4, 7, 10]);

        expect(store.sizeColumnMin.clipd).toBe(2);
        expect(store.sizeColumnMax.clipd).toBe(3);
        expect(store.sizeColumnMax.default).toBe(10);
        expect(store.toConfig().sizeAxis?.columnMinClip).toBe(2);
        expect(store.toConfig().sizeAxis?.columnMaxClip).toBe(3);
    });

    test("leaves a locked minor size bound following the major axis as rows arrive", () => {
        const store = createStore();
        const profileStore = profileStoreOf(store);

        loadRows(profileStore, [1, 4]);

        expect(
            store.applyConfig({
                sizeAxis: {mapColumn: "Fmag", columnMinLocked: true, columnMaxLocked: true},
                sizeMinorAxis: {mapColumn: "Bmag"}
            })
        ).toEqual({success: true, errors: []});

        loadRows(profileStore, [1, 4, 7, 10]);

        expect(store.sizeMinorColumnMin.clipd).toBe(store.sizeColumnMin.clipd);
        expect(store.sizeMinorColumnMax.clipd).toBe(store.sizeColumnMax.clipd);
    });

    test("does not mistake a column whose range is inexact in float32 for one the user clipped", () => {
        const store = createStore();
        loadRows(profileStoreOf(store), [1.1, 4.3, 7.7, 10.9]);

        const config: WorkspaceCatalogConfig = {sizeAxis: {mapColumn: "Fmag"}};
        store.applyConfig(config);
        store.applyConfig(config);

        expect(store.sizeColumnMin.clipd).toBe(store.sizeColumnMin.default);
        expect(store.sizeColumnMax.clipd).toBe(store.sizeColumnMax.default);
        expect(store.toConfig().sizeAxis?.columnMinClip).toBeUndefined();
        expect(store.toConfig().sizeAxis?.columnMaxClip).toBeUndefined();
    });

    test("round-trips widget presentation through layout settings", () => {
        const widget = new CatalogWidgetStore();
        widget.setTableSeparatorPosition("40%");
        widget.setSettingsTab(7, CatalogSettingsTabs.COLOR);
        widget.setHeaderTableColumnWidth(3, 180);

        // A saved layout is reused against whatever catalogs a later session has open, so it names
        // none of them: no catalog file ID, and the settings section without a catalog attached.
        expect(widget.toLayoutSettings(7)).toEqual({
            tableSeparatorPosition: "40%",
            headerTableColumnWidths: [150, 75, 65, 180, 230],
            settingsTabId: CatalogSettingsTabs.COLOR
        });

        const restored = new CatalogWidgetStore();
        restored.applyLayoutSettings(widget.toLayoutSettings(7), 7);
        expect(restored.settingsTabFor(7)).toBe(CatalogSettingsTabs.COLOR);
        expect(restored.headerTableColumnWidths).toEqual([150, 75, 65, 180, 230]);
        expect(restored.toLayoutSettings(7)).toEqual(widget.toLayoutSettings(7));
    });

    test("keeps no section for a catalog when the layout names the default section", () => {
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 7, 70);
        const widget = new CatalogWidgetStore();

        widget.applyLayoutSettings({tableSeparatorPosition: "60%", settingsTabId: CatalogSettingsTabs.SIZE}, 7);

        expect(widget.settingsTabFor(7)).toBe(CatalogSettingsTabs.SIZE);
        expect(widget.workspaceSettingsTabs()).toEqual({});
        widget.applyLayoutSettings({tableSeparatorPosition: "60%", settingsTabId: CatalogSettingsTabs.COLOR}, 7);
        expect(widget.workspaceSettingsTabs()).toEqual({"70": CatalogSettingsTabs.COLOR});
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
    });

    test("keeps header table widths out of the catalog's display config", () => {
        // The header table belongs to the widget, so two widgets on one catalog size it separately.
        const first = new CatalogWidgetStore();
        const second = new CatalogWidgetStore();
        first.setHeaderTableColumnWidth(0, 300);

        expect(second.headerTableColumnWidths[0]).toBe(150);
        expect(createStore().toConfig()).not.toHaveProperty("headerTableColumnWidths");
    });

    test("ignores header table widths that do not cover every column", () => {
        const widget = new CatalogWidgetStore();
        widget.applyLayoutSettings({headerTableColumnWidths: [10, 20]});
        expect(widget.headerTableColumnWidths).toEqual([150, 75, 65, 100, 230]);

        widget.applyLayoutSettings({headerTableColumnWidths: [10, 20, NaN, 40, 50]});
        expect(widget.headerTableColumnWidths).toEqual([150, 75, 65, 100, 230]);
    });

    test("keeps a chosen bound that happens to equal the bound the previous column implied", () => {
        const store = createStore();
        // Fmag spans 1 to 10, so its lower bound settles on 1.
        store.applyConfig({sizeAxis: {mapColumn: "Fmag"}});
        expect(store.sizeColumnMin.clipd).toBe(1);

        // Bmag spans 2 to 11. The chosen lower bound of 1 is not the one Fmag implied by accident;
        // it was asked for, and switching columns must not take it as an automatic bound.
        const config: WorkspaceCatalogConfig = {sizeAxis: {mapColumn: "Bmag", columnMinClip: 1, columnMaxClip: 8}};
        store.applyConfig(config);

        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.sizeColumnMax.clipd).toBe(8);
        expect(store.sizeColumnMin.default).toBe(2);
        expect(store.sizeColumnMax.default).toBe(11);

        // And the same config applied again lands in the same place.
        store.applyConfig(config);

        expect(store.sizeColumnMin.clipd).toBe(1);
        expect(store.sizeColumnMax.clipd).toBe(8);
    });

    test("carries the chosen state of a bound across a lock, so it survives being saved", () => {
        const store = createStore();
        // Fmag spans 1 to 10 and Bmag spans 2 to 11, both taken from the data.
        store.applyConfig({sizeAxis: {mapColumn: "Fmag"}, sizeMinorAxis: {mapColumn: "Bmag"}});
        expect(store.sizeColumnMin.isExplicit).toBe(false);
        expect(store.sizeMinorColumnMin.isExplicit).toBe(false);

        store.toggleSizeColumnMinLock();
        store.setSizeColumnMin(2, "clipd");
        store.toggleSizeColumnMinLock();

        expect(store.sizeMinorColumnMin.clipd).toBe(2);
        expect(store.sizeMinorColumnMin.isExplicit).toBe(true);

        // Which is what makes the minor bound survive a round trip rather than falling back to the
        // bound its own column implies.
        const config = store.toConfig();
        expect(config.sizeMinorAxis?.columnMinClip).toBe(2);

        const restored = createStore();
        restored.applyConfig(config);
        expect(restored.sizeMinorColumnMin.clipd).toBe(2);
    });

    test("remembers the settings section of each catalog the widget has shown", () => {
        const widget = new CatalogWidgetStore();
        widget.setSettingsTab(1, CatalogSettingsTabs.ORIENTATION);

        expect(widget.settingsTabFor(2)).toBe(CatalogSettingsTabs.SIZE);
        widget.setSettingsTab(2, CatalogSettingsTabs.COLOR);

        expect(widget.settingsTabFor(1)).toBe(CatalogSettingsTabs.ORIENTATION);
        expect(widget.settingsTabFor(2)).toBe(CatalogSettingsTabs.COLOR);
    });

    test("keeps the settings section of each widget separate", () => {
        const first = new CatalogWidgetStore();
        const second = new CatalogWidgetStore();

        first.setSettingsTab(7, CatalogSettingsTabs.COLOR);

        expect(second.settingsTabFor(7)).toBe(CatalogSettingsTabs.SIZE);
    });

    test("restores the settings section from a layout written before it was kept per catalog", () => {
        const restored = new CatalogWidgetStore();
        restored.applyLayoutSettings({catalogFileId: 3, settingsTabId: CatalogSettingsTabs.ORIENTATION}, 1);

        expect(restored.settingsTabFor(1)).toBe(CatalogSettingsTabs.ORIENTATION);
        expect(restored.toLayoutSettings(1).settingsTabId).toBe(CatalogSettingsTabs.ORIENTATION);
    });

    test("names no catalog in its layout settings", () => {
        const widget = new CatalogWidgetStore();
        widget.setSettingsTab(7, CatalogSettingsTabs.COLOR);

        const settings = widget.toLayoutSettings(7);

        expect(settings.catalogFileId).toBeUndefined();
        expect(Object.keys(settings)).toEqual(["tableSeparatorPosition", "headerTableColumnWidths", "settingsTabId"]);
    });

    test("keeps the section of each catalog by the workspace's own catalog IDs", () => {
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 7, 70);
        const widget = new CatalogWidgetStore();
        widget.setSettingsTab(7, CatalogSettingsTabs.COLOR);
        // A catalog this session no longer has is not one the workspace can name.
        widget.setSettingsTab(8, CatalogSettingsTabs.ORIENTATION);

        const settingsTabs = widget.workspaceSettingsTabs();
        expect(settingsTabs).toEqual({"70": CatalogSettingsTabs.COLOR});

        // Reopened, the catalog is file 3 in the new session.
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 3, 70);
        const restored = new CatalogWidgetStore();
        restored.applyWorkspaceSettingsTabs(settingsTabs);

        expect(restored.settingsTabFor(3)).toBe(CatalogSettingsTabs.COLOR);
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
    });
});
