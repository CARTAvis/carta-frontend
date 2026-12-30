import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {configure, isObservableArray, runInAction} from "mobx";

import {CatalogSystemType, CatalogType, CatalogUpdateMode, PreferenceKeys} from "enums";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogStore, type FrameStore, PreferenceStore} from "stores";
import {type ProcessedColumnData} from "utilities";

import {CatalogOnlineQueryProfileStore} from "../CatalogOnlineQuery/CatalogOnlineQueryProfileStore";

import {CatalogProfileStore} from "./CatalogProfileStore";

configure({safeDescriptors: false});

const DISPLAYED_COLUMN_SIZE = 3;

type ColumnSpec = {name: string; dataType?: CARTA.ColumnType; units?: string; data?: ProcessedColumnData["data"]};

const CreateProfileStore = (columns: ColumnSpec[], system?: string, dataSize = 0, equinox?: string, epoch?: string): CatalogProfileStore => {
    const catalogHeader = columns.map((column, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: column.dataType ?? CARTA.ColumnType.Double, name: column.name, units: column.units}));
    const catalogData = new Map<number, ProcessedColumnData>();
    columns.forEach((column, index) => {
        if (column.data) {
            catalogData.set(index, {dataType: column.dataType ?? CARTA.ColumnType.Double, data: column.data});
        }
    });

    return new CatalogProfileStore(
        {
            dataSize,
            directory: "",
            fileId: 1,
            fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog", coosys: system ? [new CARTA.Coosys({system, equinox, epoch})] : undefined})
        },
        catalogHeader,
        catalogData,
        CatalogType.FILE
    );
};

const DisplayedColumnNames = (store: CatalogProfileStore): string[] => {
    const names: string[] = [];
    store.catalogControlHeader.forEach((header, name) => {
        if (header.display) {
            names.push(name);
        }
    });
    return names;
};

describe("CatalogProfileStore initial column display", () => {
    let originalColumnSize: number;
    let shouldAutoSelectOriginally: boolean;

    beforeAll(() => {
        originalColumnSize = PreferenceStore.Instance.catalogDisplayedColumnSize;
        shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
    });

    beforeEach(() => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE, DISPLAYED_COLUMN_SIZE);
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, true);
    });

    afterAll(() => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE, originalColumnSize);
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
    });

    test("displays the first N columns", () => {
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "note"}]);
        expect(DisplayedColumnNames(store)).toEqual(["id", "flux", "mag"]);
    });

    test("also displays the best candidate for each overlay axis", () => {
        // Which columns land in the first N is an accident of file order, so a catalog whose
        // coordinates sit further along would otherwise open with no way to plot it.
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "note"}, {name: "RAJ2000"}, {name: "DEJ2000"}]);
        expect(DisplayedColumnNames(store)).toEqual(["id", "flux", "mag", "RAJ2000", "DEJ2000"]);
    });

    test("nominates no columns when the user has turned off automatic axis selection", () => {
        // The extra columns are only worth a slot because auto-select is going to want them.
        // Guessing at them anyway would be doing the very thing the preference asks us not to.
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "note"}, {name: "RAJ2000"}, {name: "DEJ2000"}]);
        expect(DisplayedColumnNames(store)).toEqual(["id", "flux", "mag"]);
    });

    test("brings a unitless string coordinate column along, so its values can be sniffed", () => {
        // This is the case that cannot recover later: without values there is nothing to
        // recognize, and without being displayed there are no values.
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "RAJ2000", dataType: CARTA.ColumnType.String}, {name: "DEJ2000", dataType: CARTA.ColumnType.String}]);
        expect(DisplayedColumnNames(store)).toContain("RAJ2000");
        expect(DisplayedColumnNames(store)).toContain("DEJ2000");
    });

    test("follows the catalog's own coordinate system", () => {
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "RAJ2000"}, {name: "DEJ2000"}, {name: "GLON"}, {name: "GLAT"}], "GALACTIC");

        const displayed = DisplayedColumnNames(store);
        expect(displayed).toContain("GLON");
        expect(displayed).toContain("GLAT");
        expect(displayed).not.toContain("RAJ2000");
    });

    test("does not promote a column that could never hold a coordinate", () => {
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "note"}, {name: "RAJ2000", dataType: CARTA.ColumnType.Bool}]);
        expect(DisplayedColumnNames(store)).not.toContain("RAJ2000");
    });

    test("does not promote an error or proper-motion column", () => {
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "e_RAJ2000"}, {name: "pmRA"}]);

        const displayed = DisplayedColumnNames(store);
        expect(displayed).not.toContain("e_RAJ2000");
        expect(displayed).not.toContain("pmRA");
    });

    test("promotes nothing when no name looks like a coordinate", () => {
        const store = CreateProfileStore([{name: "id"}, {name: "flux"}, {name: "mag"}, {name: "note"}, {name: "comment"}]);
        expect(DisplayedColumnNames(store)).toEqual(["id", "flux", "mag"]);
    });
});

describe("CatalogProfileStore coordinate system", () => {
    const systemOf = (system: string | undefined) => CreateProfileStore([{name: "RAJ2000"}, {name: "DEJ2000"}], system).catalogCoordinateSystem.system;

    // VOTable 1.4, section 3.4.
    test.each([
        ["ICRS", CatalogSystemType.ICRS],
        ["eq_FK5", CatalogSystemType.FK5],
        ["eq_FK4", CatalogSystemType.FK4],
        ["ecl_FK5", CatalogSystemType.Ecliptic],
        ["ecl_FK4", CatalogSystemType.Ecliptic],
        ["galactic", CatalogSystemType.Galactic]
    ])("reads the standard VOTable COOSYS value %s", (system, expected) => {
        expect(systemOf(system)).toBe(expected);
    });

    test("does not let the equatorial spellings swallow the ecliptic ones", () => {
        // "ecl_FK5" contains "FK5". Read as FK5, the x axis becomes RA, and an ecliptic longitude
        // written sexagesimally is then scaled by fifteen.
        expect(systemOf("ecl_FK5")).not.toBe(CatalogSystemType.FK5);
        expect(systemOf("ecl_FK4")).not.toBe(CatalogSystemType.FK4);
    });

    test("is case and whitespace insensitive", () => {
        expect(systemOf("  ECL_FK5  ")).toBe(CatalogSystemType.Ecliptic);
        expect(systemOf("Eq_Fk4")).toBe(CatalogSystemType.FK4);
    });

    test.each([
        ["ECLIPTIC", CatalogSystemType.Ecliptic],
        ["GALACTIC", CatalogSystemType.Galactic],
        ["FK5", CatalogSystemType.FK5],
        ["FK4", CatalogSystemType.FK4],
        ["PIX0", CatalogSystemType.Pixel0],
        ["PIX1", CatalogSystemType.Pixel1]
    ])("still accepts the looser spelling %s", (system, expected) => {
        expect(systemOf(system)).toBe(expected);
    });

    test.each([["xy"], ["barycentric"], ["geo_app"], ["nonsense"], [""], [undefined]])("falls back to ICRS for %s", system => {
        expect(systemOf(system as string)).toBe(CatalogSystemType.ICRS);
    });

    test("an ecliptic file gets ecliptic axes, not equatorial ones", () => {
        const store = CreateProfileStore([{name: "ELON"}, {name: "ELAT"}], "ecl_FK5");
        expect(store.activedSystem).toEqual({x: "ELON", y: "ELAT"});
    });

    test("preserves the FK4 reference frame declared by an ecliptic catalog", () => {
        const store = CreateProfileStore([{name: "ELON"}, {name: "ELAT"}], "ecl_FK4");

        expect(store.catalogCoordinateSystem).toEqual(expect.objectContaining({system: CatalogSystemType.Ecliptic, equinox: "B1950.0", epoch: "B1950.0"}));
    });

    test("uses explicit catalog equinox and epoch values", () => {
        const store = CreateProfileStore([{name: "ELON"}, {name: "ELAT"}], "ecl_FK4", 0, "B1975.0", "B1976.5");

        expect(store.catalogCoordinateSystem).toEqual(expect.objectContaining({equinox: "B1975.0", epoch: "B1976.5"}));
    });

    test("resets equinox and epoch when the user changes coordinate systems", () => {
        const store = CreateProfileStore([{name: "RA"}, {name: "DEC"}], "eq_FK5", 0, "J2015.5", "J2015.5");

        store.setCatalogCoordinateSystem(CatalogSystemType.FK4);

        expect(store.catalogCoordinateSystem).toEqual(expect.objectContaining({system: CatalogSystemType.FK4, equinox: "B1950.0", epoch: "B1950.0"}));
    });

    test("keeps catalog column arrays shallow", () => {
        const store = CreateProfileStore([{name: "label", dataType: CARTA.ColumnType.String, data: ["value"]}]);

        expect(isObservableArray(store.rows.originalData.get(0)?.data)).toBe(false);
    });

    test("uses the filtered data view for online coordinate eligibility", () => {
        const catalogHeader = [new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.String, name: "ra"}), new CARTA.CatalogHeader({columnIndex: 1, dataType: CARTA.ColumnType.String, name: "dec"})];
        const catalogData = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["not a coordinate", "12:30:00"]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["not a coordinate", "-21:57:15"]}]
        ]);
        const store = new CatalogOnlineQueryProfileStore(
            {
                dataSize: 2,
                directory: "",
                fileId: 1,
                fileInfo: new CARTA.CatalogFileInfo({name: "online-catalog"})
            },
            catalogHeader,
            catalogData,
            CatalogType.SIMBAD
        );

        runInAction(() => {
            store.rows.filterIndexMap = [0];
            store.rows.visibleRowCount = 1;
        });
        expect(store.getCoordinateEligibility("ra").status).toBe("ineligible");

        runInAction(() => {
            store.rows.filterIndexMap = [1];
        });
        expect(store.getCoordinateEligibility("ra").status).toBe("eligible");
    });
});

describe("CatalogProfileStore plot data", () => {
    // The default system is ICRS, so the y axis of the image overlay is a declination. A scatter
    // plot of two arbitrary columns goes through the same store and must not inherit that.
    test("reads scatter columns as plain numbers, whatever the overlay axes mean", () => {
        const store = CreateProfileStore([
            {name: "velocity", data: new Float64Array([120, -430])},
            {name: "flux", data: new Float64Array([1500, 91])}
        ]);

        const coords = store.get2DPlotData("velocity", "flux", store.rows.data);
        expect(Array.from(coords.wcsX ?? [])).toEqual([120, -430]);
        expect(Array.from(coords.wcsY ?? [])).toEqual([1500, 91]);
    });

    test("offers no scatter data for a column that is not numeric", () => {
        const store = CreateProfileStore([
            {name: "flux", data: new Float64Array([1, 2])},
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, units: "hms", data: ["12:30:00", "13:00:00"]}
        ]);

        const coords = store.get2DPlotData("flux", "RAJ2000", store.rows.data);
        expect(coords.wcsX).toBeUndefined();
        expect(coords.wcsY).toBeUndefined();
    });

    test("drops a declination beyond a pole from the overlay", () => {
        const store = CreateProfileStore([
            {name: "RAJ2000", data: new Float64Array([10, 20])},
            {name: "DEJ2000", data: new Float64Array([45, 91])}
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS);
        expect(coords.wcsY?.[0]).toBe(45);
        expect(coords.wcsY?.[1]).toBeNaN();
    });

    test("measures that bound in degrees, not in the column's own units", () => {
        // The transform scales arcsec and arcmin columns itself, so the values stay unscaled here;
        // only the comparison is converted. 3600 arcsec is one degree, nowhere near a pole.
        const store = CreateProfileStore([
            {name: "RAJ2000", units: "arcsec", data: new Float64Array([36000, 72000])},
            {name: "DEJ2000", units: "arcsec", data: new Float64Array([3600, 400000])}
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS);
        expect(coords.wcsY?.[0]).toBe(3600);
        expect(coords.wcsY?.[1]).toBeNaN();
    });

    test("drops a rejected latitude from an integer column instead of moving it to the equator", () => {
        // An integer typed array cannot hold NaN, so a rejected source would otherwise be plotted
        // at latitude zero.
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.Int32, data: new Int32Array([10, 20])},
            {name: "DEJ2000", dataType: CARTA.ColumnType.Int32, data: new Int32Array([45, 100])}
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS);
        expect(coords.wcsY?.[0]).toBe(45);
        expect(coords.wcsY?.[1]).toBeNaN();
    });

    test("reads an unmarked sexagesimal column as the system it is drawn in, not the one the control is on", () => {
        // 12:30:00 is 187.5 degrees read as a right ascension and 12.5 read as a galactic
        // longitude. A restored overlay keeps the system it was drawn in while the widget's
        // coordinate control can be left anywhere, so the reading has to follow the overlay.
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, data: ["12:30:00", "12:30:00"]},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String, data: ["-21:57:15", "-21:57:15"]}
        ]);
        store.setCatalogCoordinateSystem(CatalogSystemType.Galactic);

        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS).wcsX?.[0]).toBeCloseTo(187.5);
        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.Galactic).wcsX?.[0]).toBeCloseTo(12.5);
    });

    test("checks a latitude against its pole for the system it is drawn in", () => {
        // Pixel axes are not a sky frame, so nothing is out of range there. An overlay drawn on a
        // sky system still has a pole to check against, whatever the control has been left on.
        const store = CreateProfileStore([
            {name: "RAJ2000", data: new Float64Array([10, 20])},
            {name: "DEJ2000", data: new Float64Array([45, 91])}
        ]);
        store.setCatalogCoordinateSystem(CatalogSystemType.Pixel0);

        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS).wcsY?.[1]).toBeNaN();
        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.Pixel0).wcsY?.[1]).toBe(91);
    });

    test("keeps reading a column the same way once its format is known", () => {
        // A filter response carries only its own chunk of rows. Re-deciding the format from a
        // chunk of blanks would declare the column unreadable and drop the chunk, and since the
        // overlay is written at absolute row offsets that shifts every chunk after it.
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, data: ["12:30:00", "13:00:00"]},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String, data: ["-21:57:15", "-22:00:00"]}
        ]);
        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS).wcsX).toBeDefined();

        const blankChunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["", ""]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["", ""]}]
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", blankChunk, CatalogSystemType.ICRS);
        expect(coords.wcsX).toHaveLength(2);
        expect(coords.wcsY).toHaveLength(2);
        expect(coords.wcsX?.every(isNaN)).toBe(true);
    });

    test("keeps an unresolved early chunk aligned until a later chunk identifies its format", () => {
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String}
        ]);
        const blankChunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["", ""]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["", ""]}]
        ]);

        // The first chunk still needs two slots in the GL buffer; it must not be omitted while the
        // sniffer has no evidence yet.
        const earlyCoords = store.get2DCoordinateData("RAJ2000", "DEJ2000", blankChunk, CatalogSystemType.ICRS);
        expect(earlyCoords.wcsX).toEqual([NaN, NaN]);
        expect(earlyCoords.wcsY).toEqual([NaN, NaN]);

        runInAction(() => {
            store.rows.originalData.set(0, {dataType: CARTA.ColumnType.String, data: ["", "12:30:00"]});
            store.rows.originalData.set(1, {dataType: CARTA.ColumnType.String, data: ["", "-21:57:15"]});
        });

        const laterChunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["12:30:00"]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["-21:57:15"]}]
        ]);
        const laterCoords = store.get2DCoordinateData("RAJ2000", "DEJ2000", laterChunk, CatalogSystemType.ICRS);
        expect(laterCoords.wcsX?.[0]).toBeCloseTo(187.5, 10);
        expect(laterCoords.wcsY?.[0]).toBeCloseTo(-21.954166666666667, 10);
    });

    test("keeps an early noisy chunk aligned until a later majority identifies its format", () => {
        const store = CreateProfileStore(
            [
                {name: "RAJ2000", dataType: CARTA.ColumnType.String},
                {name: "DEJ2000", dataType: CARTA.ColumnType.String}
            ],
            undefined,
            3
        );
        const earlyChunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["12:30:00", "--"]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["-21:57:15", "--"]}]
        ]);

        runInAction(() => {
            store.rows.originalData.set(0, earlyChunk.get(0)!);
            store.rows.originalData.set(1, earlyChunk.get(1)!);
        });
        runInAction(() => (store.rows.loadedRowCount = 2));

        // One recognized value out of two inspected values is not a majority, but the rows still
        // occupy these absolute positions in the streamed overlay buffer.
        const earlyCoords = store.get2DCoordinateData("RAJ2000", "DEJ2000", earlyChunk, CatalogSystemType.ICRS);
        expect(earlyCoords.wcsX).toEqual([NaN, NaN]);
        expect(earlyCoords.wcsY).toEqual([NaN, NaN]);

        runInAction(() => {
            store.rows.originalData.set(0, {dataType: CARTA.ColumnType.String, data: ["12:30:00", "--", "13:00:00"]});
            store.rows.originalData.set(1, {dataType: CARTA.ColumnType.String, data: ["-21:57:15", "--", "-22:00:00"]});
        });

        const laterChunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["13:00:00"]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["-22:00:00"]}]
        ]);
        const laterCoords = store.get2DCoordinateData("RAJ2000", "DEJ2000", laterChunk, CatalogSystemType.ICRS);
        expect(laterCoords.wcsX?.[0]).toBeCloseTo(195, 10);
        expect(laterCoords.wcsY?.[0]).toBe(-22);
    });

    test("drops the rows it cannot read, not the chunk they arrived in", () => {
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, data: ["12:30:00"]},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String, data: ["-21:57:15"]}
        ]);
        expect(store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS).wcsX).toBeDefined();

        const chunk = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.String, data: ["12:30:00", "---"]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["-21:57:15", "---"]}]
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", chunk, CatalogSystemType.ICRS);
        expect(coords.wcsX?.[0]).toBeCloseTo(187.5, 10);
        expect(coords.wcsX?.[1]).toBeNaN();
        expect(coords.wcsY?.[1]).toBeNaN();
    });

    test("parses a string coordinate column for the overlay", () => {
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, units: "hms", data: ["12:30:00"]},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String, units: "dms", data: ["-21:57:15.4625"]}
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS);
        expect(coords.wcsX?.[0]).toBeCloseTo(187.5, 10);
        expect(coords.wcsY?.[0]).toBeCloseTo(-21.954295, 6);
    });

    test("can read only the received prefix of an allocated streamed column", () => {
        const store = CreateProfileStore([
            {name: "RAJ2000", dataType: CARTA.ColumnType.String, units: "hms", data: ["12:30:00", "13:00:00", undefined]},
            {name: "DEJ2000", dataType: CARTA.ColumnType.String, units: "dms", data: ["-21:57:15", "-22:00:00", undefined]}
        ]);

        const coords = store.get2DCoordinateData("RAJ2000", "DEJ2000", store.rows.data, CatalogSystemType.ICRS, 2);

        expect(coords.wcsX).toHaveLength(2);
        expect(coords.wcsY).toHaveLength(2);
    });
});

describe("CatalogProfileStore column update streams", () => {
    test("keeps column-update mode through intermediate chunks", () => {
        const profileStore = new CatalogProfileStore(
            {dataSize: 4, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "catalog"})},
            [new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "value"})],
            new Map([[0, {dataType: CARTA.ColumnType.Double, data: Float64Array.from([1, 2, 3, 4])}]]),
            CatalogType.FILE
        );
        runInAction(() => (profileStore.rows.isFetchingColumns = true));

        profileStore.rows.accept(
            new CARTA.CatalogFilterResponse({
                fileId: 1,
                filterDataSize: 4,
                progress: 0,
                requestEndIndex: 4,
                subsetDataSize: 1,
                subsetEndIndex: 1,
                columns: {0: {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(Float64Array.from([5]).buffer)}}
            })
        );

        expect(profileStore.rows.isFetchingColumns).toBe(true);

        profileStore.rows.accept(
            new CARTA.CatalogFilterResponse({
                fileId: 1,
                filterDataSize: 4,
                progress: 1,
                requestEndIndex: 4,
                subsetDataSize: 3,
                subsetEndIndex: 4,
                columns: {0: {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(Float64Array.from([6, 7, 8]).buffer)}}
            })
        );

        expect(profileStore.rows.isFetchingColumns).toBe(false);
    });
});

describe("CatalogProfileStore selected rows in the image", () => {
    const setZoom = rs.fn();
    const setCenter = rs.fn();

    beforeEach(() => {
        rs.spyOn(AppStore.Instance, "activeFrame", "get").mockReturnValue({renderWidth: 100, renderHeight: 200, setZoom, setCenter} as unknown as FrameStore);
        rs.spyOn(CatalogWebGLService.Instance, "updateDataTexture").mockImplementation(() => {});
    });

    afterEach(() => {
        CatalogStore.Instance.catalogGLData.delete(1);
        rs.restoreAllMocks();
        setZoom.mockClear();
        setCenter.mockClear();
    });

    const selectRowsAt = (x: number[], y: number[]) => {
        const store = CreateProfileStore([{name: "ra"}, {name: "dec"}], undefined, x.length);
        runInAction(() => {
            store.rows.mode = CatalogUpdateMode.ViewUpdate;
            CatalogStore.Instance.catalogGLData.set(1, {x: new Float32Array(x), y: new Float32Array(y)});
        });
        store.setSelectedPointIndices(
            x.map((_value, index) => index),
            true
        );
    };

    test("zooms to fit rows at different positions", () => {
        selectRowsAt([10, 20], [30, 30]);

        expect(setZoom).toHaveBeenCalledWith(10);
        expect(setCenter).toHaveBeenCalledWith(15, 30);
    });

    test("keeps the zoom for rows at the same position", () => {
        selectRowsAt([10, 10], [30, 30]);

        expect(setZoom).not.toHaveBeenCalled();
        expect(setCenter).toHaveBeenCalledWith(10, 30);
    });

    test("does not zoom or pan when the selected position on a matched image cannot map to the reference", () => {
        const bad = -Number.MAX_VALUE;
        const catalogFrame = {spatialReference: {}, spatialTransformAST: 1};
        rs.spyOn(CatalogStore.Instance, "frameOf").mockReturnValue(catalogFrame as unknown as FrameStore);
        rs.spyOn(AST, "transformPoint").mockReturnValue({x: bad, y: bad});

        selectRowsAt([10, 20], [30, 40]);

        expect(setZoom).not.toHaveBeenCalled();
        expect(setCenter).not.toHaveBeenCalled();
    });
});

describe("the filter of a column of large whole numbers", () => {
    const configOf = (dataType: CARTA.ColumnType, filter: string) => {
        const header = [new CARTA.CatalogHeader({name: "ID", dataType, columnIndex: 0})];
        const store = new CatalogProfileStore({dataSize: 1, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "ids"})}, header, new Map(), CatalogType.FILE);
        store.setHeaderDisplay(true, "ID");
        store.setColumnFilter(filter, "ID");
        const {value, wholeValue, wholeSecondaryValue} = store.getUserFilters()[0];
        return {value, wholeValue, wholeSecondaryValue};
    };

    test("sends the exact number, and a range from the smaller one", () => {
        expect(configOf(CARTA.ColumnType.Int64, "== 5853498713190525697")).toMatchObject({value: 5853498713190525697, wholeValue: "5853498713190525697"});
        expect(configOf(CARTA.ColumnType.Uint64, "5853498713190525697..12")).toMatchObject({value: 12, wholeValue: "12", wholeSecondaryValue: "5853498713190525697"});
    });

    test("sends no text for other columns and numbers", () => {
        expect(configOf(CARTA.ColumnType.Double, "== 5853498713190525697").wholeValue).toBeFalsy();
        expect(configOf(CARTA.ColumnType.Int64, "== 7").wholeValue).toBeFalsy();
    });
});
