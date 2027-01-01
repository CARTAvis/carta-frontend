import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";
import {autorun} from "mobx";

import {CatalogPlotType, CatalogType, ImageType} from "enums";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogOnlineQueryProfileStore, CatalogProfileStore, CatalogStore, WidgetsStore} from "stores";
import {getCatalogRows} from "stores/Scripting/CatalogTables";
import {type ProcessedColumnData} from "utilities";
import * as exportUtilities from "utilities/export/export";

import {CatalogPlotComponent} from "./CatalogPlotComponent";

/*
 * Which rows a plot of a catalog shows, and what it asks the backend for.
 *
 * The first 50 rows of FLUX, which the table holds, are 0 to 49. The later ones are 1000 and more.
 */

const CATALOG = 50_001;
const IMAGE = {frameInfo: {fileId: 10, fileInfo: {}}, restFreqStore: {customRestFreq: {}}, isValidWcs: false, wcsInfo: 0};
const NAMES = ["ID", "FLUX", "MAG"];
const HEADER = NAMES.map((name, columnIndex) => new CARTA.CatalogHeader({columnIndex, dataType: CARTA.ColumnType.Double, name}));
const [ID, FLUX, MAG] = [0, 1, 2];
const DESCENDING = CARTA.SortingType.Descending;

const ValueAt = (row: number, column: number) => (column === FLUX ? (row < 50 ? row : 950 + row) : column === MAG ? (row % 10 === 0 ? NaN : -row) : row);

interface Sent {
    requestId: number;
    request: CARTA.CatalogFilterRequest.$Properties;
}
let sent: Sent[];
let plots: CatalogPlotComponent[];
let canSend: boolean;

const STORE = CatalogStore.Instance;
const LastRequest = () => sent[sent.length - 1]?.request;

beforeEach(() => {
    rs.restoreAllMocks();
    sent = [];
    plots = [];
    canSend = true;
    AppStore.Instance.setActiveImage({type: ImageType.FRAME, store: IMAGE} as any);
    rs.spyOn(AppStore.Instance, "getFrame").mockImplementation(fileId => (fileId === 10 ? IMAGE : undefined) as any);
    let nextId = 200;
    rs.spyOn(AppStore.Instance.backendService, "setCatalogFilterRequest").mockImplementation(request => {
        if (!canSend) {
            return false;
        }
        sent.push({requestId: nextId++, request: CARTA.CatalogFilterRequest.toObject(CARTA.CatalogFilterRequest.decode(CARTA.CatalogFilterRequest.encode(request).finish()), {defaults: true}) as CARTA.CatalogFilterRequest.$Properties});
        return nextId - 1;
    });
});

afterEach(() => {
    plots.forEach(plot => plot.componentWillUnmount());
    STORE.widgetBindings.componentIds().forEach(id => STORE.widgetBindings.closeComponent(id));
    WidgetsStore.Instance.catalogPlotWidgets.clear();
    STORE.resetRequests("test cleanup");
    STORE.catalogProfileStores.clear();
    STORE.catalogImageIds.clear();
    STORE.catalogDisplayStores.forEach(store => store.dispose());
    STORE.catalogDisplayStores.clear();
    AppStore.Instance.setActiveImage(null);
});

function columnsOf(numRows: number) {
    return new Map<number, ProcessedColumnData>(NAMES.map((_, column) => [column, {dataType: CARTA.ColumnType.Double, data: Array.from({length: numRows}, (_value, row) => ValueAt(row, column))}]));
}

/** A file catalog as it is after it was opened: the table has the first 50 rows. */
function openCatalog(dataSize = 200): CatalogProfileStore {
    const profileStore = new CatalogProfileStore({dataSize, directory: "", fileId: CATALOG, fileInfo: new CARTA.CatalogFileInfo({name: "a.vot"})}, HEADER, columnsOf(Math.min(50, dataSize)), CatalogType.FILE);
    STORE.catalogProfileStores.set(CATALOG, profileStore);
    STORE.catalogImageIds.set(CATALOG, 10);
    STORE.getOrCreateCatalogDisplayStore(CATALOG);
    return profileStore;
}

function openPlot(xColumnName: string, yColumnName?: string): CatalogPlotComponent {
    const plotType = yColumnName ? CatalogPlotType.D2Scatter : CatalogPlotType.Histogram;
    const id = WidgetsStore.Instance.addCatalogPlotWidget({xColumnName, yColumnName, plotType})!;
    STORE.widgetBindings.register(`component-${id}`, CATALOG, id);
    const plot = new CatalogPlotComponent({id, docked: false} as any);
    plots.push(plot);
    return plot;
}

/** Answers a request with one part of its rows, as the backend does. The values are those of the file in the order `rowAt`, or only those of a list. */
function respond({requestId, request}: Sent, {size = Infinity, start = request.subsetStartIndex!, numMatching = 200, rowAt = (row: number) => row} = {}) {
    const places = request.rows ?? [];
    const requestEnd = Math.min(request.subsetStartIndex! + request.subsetDataSize!, places.length || numMatching);
    const end = Math.max(start, Math.min(requestEnd, start + size));
    const columns: {[column: number]: CARTA.ColumnData.$Properties} = {};
    for (const column of request.columnIndices ?? []) {
        const values = Float64Array.from({length: end - start}, (_, i) => ValueAt(rowAt(places.length ? places[start + i] : start + i), column));
        columns[column] = {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(values.buffer)};
    }
    const message = new CARTA.CatalogFilterResponse({fileId: CATALOG, filterDataSize: numMatching, requestEndIndex: requestEnd, subsetDataSize: end - start, subsetEndIndex: end, progress: end >= requestEnd ? 1 : 0.5, columns});
    STORE.handleFilterStream({requestId, message});
    return end;
}
const Answer = (options = {}) => respond(sent[sent.length - 1], options);

const NumDrawn = (plot: CatalogPlotComponent) => plot.histogramData.bins.reduce((sum, {y}) => sum + y, 0);

/** The text at the lower left of the plot */
function textOf(plot: CatalogPlotComponent): string | null {
    const {unmount} = render(<>{(plot as any).renderRowsText()}</>);
    const text = screen.getByTestId("catalog-plot-rows").textContent;
    unmount();
    return text;
}

describe("the rows of a catalog plot", () => {
    test("a histogram and its statistic use every row, not only those of the table", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        plot.widgetStore!.setStatisticColumn("FLUX");
        sent.forEach(request => respond(request));

        expect(NumDrawn(plot)).toBe(200);
        expect(plot.widgetStore!.statistic).toMatchObject({count: 200, max: 1149});
        // Only the column of the plot, and the table stays as it was.
        expect(sent.map(({request}) => [request.columnIndices, request.subsetStartIndex, request.subsetDataSize])).toEqual([[[FLUX], 0, 200]]);
        expect(profileStore.rows.visibleRowCount).toBe(50);
        expect(textOf(plot)).toBe("200 rows");
    });

    test("a scatter plot asks for its two columns, and counts the rows without a value", () => {
        openCatalog();
        const plot = openPlot("FLUX", "MAG");
        sent.forEach(request => respond(request));

        expect(plot.scatterData.xData.length).toBe(200);
        expect(plot.scatterData.border).toMatchObject({xMax: 1149, yMin: -199});
        expect(sent.map(({request}) => request.columnIndices)).toEqual([[FLUX, MAG]]);
        expect(plot.numRowsWithoutValue).toBe(20);
    });

    test("nothing is asked for when the table has all rows, and after a sort the values stay", () => {
        openCatalog(40);
        const plot = openPlot("FLUX");
        expect(NumDrawn(plot)).toBe(40);

        STORE.requestSortedRows(CATALOG, "ID", DESCENDING);
        expect(NumDrawn(plot)).toBe(40);
        Answer({numMatching: 40, rowAt: (row: number) => 39 - row});

        expect(sent.length).toBe(1);
        expect(sent[0].request.columnIndices).toEqual([ID, FLUX, MAG]);
        expect(textOf(plot)).toBe("40 rows");
    });

    test("scrolling goes first, and the plot goes on where it was", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        Answer({size: 80});
        expect(textOf(plot)).toBe("Loading: 80 of 200 rows");

        const plotRequest = sent[0];
        STORE.requestMoreRows(CATALOG);
        expect(LastRequest()).toMatchObject({columnIndices: [ID, FLUX, MAG], subsetStartIndex: 50});
        // The backend stopped this one. What is still on its way does not count.
        respond(plotRequest, {start: 80, size: 20});
        expect(textOf(plot)).toBe("Loading: 80 of 200 rows");

        // The table takes only its own answer.
        Answer({size: 60});
        expect(sent.length).toBe(2);
        respond(sent[1], {start: 110});
        expect(profileStore.rows.visibleRowCount).toBe(200);
        // Now the table has every row, so the plot needs no request.
        expect(sent.length).toBe(2);
        expect(NumDrawn(plot)).toBe(200);
    });

    test("the plot goes on after the table has read a part of the rows", () => {
        openCatalog(5000);
        const plot = openPlot("FLUX");
        Answer({size: 2000, numMatching: 5000});
        STORE.requestMoreRows(CATALOG);
        Answer({numMatching: 5000});

        expect(sent.length).toBe(3);
        expect(LastRequest()).toMatchObject({columnIndices: [FLUX], subsetStartIndex: 2000, subsetDataSize: 3000});
        Answer({numMatching: 5000});
        expect(NumDrawn(plot)).toBe(5000);
    });

    test("a plot of the first rows is read again after a sort", () => {
        const profileStore = openCatalog();
        profileStore.setMaxRows(100);
        const plot = openPlot("FLUX");
        Answer();
        expect(textOf(plot)).toBe("First 100 of 200 rows");

        STORE.requestSortedRows(CATALOG, "FLUX", DESCENDING);
        Answer({rowAt: (row: number) => 199 - row});
        Answer({rowAt: (row: number) => 199 - row});

        expect(LastRequest()).toMatchObject({columnIndices: [FLUX], sortColumn: "FLUX", subsetStartIndex: 0, subsetDataSize: 100});
        expect(plot.histogramData.start).toBe(1050);
        expect(textOf(plot)).toBe("First 100 of 200 rows, sorted by FLUX");
    });

    test("a selection after a sort selects the same sources in the table", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        Answer();
        STORE.requestSortedRows(CATALOG, "FLUX", DESCENDING);
        Answer({rowAt: (row: number) => 199 - row});
        expect(sent.length).toBe(2);

        // The first bin has the 50 rows with the lowest fluxes, which are the last ones of the table now.
        plot["selectHistogramRows"](plot.histogramData.binIndices[0]);
        expect(profileStore.selectedPointIndices).toEqual([]);
        Answer({rowAt: (row: number) => 199 - row});

        expect(profileStore.selectedPointIndices).toEqual(Array.from({length: 50}, (_, i) => 150 + i));
        expect(plot.histogramData.binIndices[0]).toEqual(profileStore.selectedPointIndices);
        expect(sent.length).toBe(3);
    });

    test("a selection that waited does not come back with its column", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        Answer();
        STORE.requestSortedRows(CATALOG, "FLUX", DESCENDING);
        Answer({rowAt: (row: number) => 199 - row});
        plot["selectHistogramRows"](plot.histogramData.binIndices[0]);
        plot.widgetStore!.setColumnX("ID");
        for (let i = 0; i < 3; i++) Answer({rowAt: (row: number) => 199 - row});
        plot.widgetStore!.setColumnX("FLUX");
        for (let i = 0; i < 3; i++) Answer({rowAt: (row: number) => 199 - row});

        expect(NumDrawn(plot)).toBe(200);
        expect(profileStore.selectedPointIndices).toEqual([]);
    });

    test("an open plot follows a filter and the row limit", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        Answer();

        profileStore.setColumnFilter("> 1000", "FLUX");
        STORE.requestFilteredRows(CATALOG);
        expect(textOf(plot)).toBe("Loading rows");
        Answer({numMatching: 149, rowAt: (row: number) => row + 51});
        Answer({numMatching: 149, rowAt: (row: number) => row + 51});
        expect(LastRequest()).toMatchObject({columnIndices: [FLUX], filterConfigs: [{columnName: "FLUX"}]});
        expect(plot.histogramData.start).toBe(1001);
        expect(textOf(plot)).toBe("149 filtered rows");

        profileStore.setMaxRows(20);
        expect(NumDrawn(plot)).toBe(20);
        expect(profileStore.rows.visibleRowCount).toBe(20);
        expect(textOf(plot)).toBe("First 20 of 149 filtered rows");
        const numRequests = sent.length;
        profileStore.setMaxRows(200);
        expect(NumDrawn(plot)).toBe(149);
        expect(sent.length).toBe(numRequests);
    });

    test("another column is read instead of the old one, and a closed plot stops the backend and frees its values", () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        Answer({size: 50});
        plot["handleColumnNameChange"]("X", "MAG");
        expect(LastRequest()).toMatchObject({columnIndices: [MAG], subsetStartIndex: 0, subsetDataSize: 200});
        expect((profileStore.extraRows.plots as any).columns.size).toBe(0);

        Answer({size: 50});
        plot.componentWillUnmount();
        expect(LastRequest()).toMatchObject({columnIndices: [], subsetDataSize: 0});
        expect((profileStore.extraRows.plots as any).columns.size).toBe(0);
        Answer();
        expect(sent.length).toBe(3);
    });

    test("the parts are drawn in a few large steps", () => {
        openCatalog(3200);
        const plot = openPlot("FLUX");
        const drawn: number[] = [];
        for (let start = 0; start < 3200; start = respond(sent[0], {start, size: 100, numMatching: 3200})) {
            drawn.push(NumDrawn(plot));
        }
        expect([...new Set(drawn)]).toEqual([0, 100, 200, 400, 800, 1600]);
        expect(NumDrawn(plot)).toBe(3200);
    });

    test("a failed load says so, and the Plot button tries again", () => {
        openCatalog();
        const plot = openPlot("FLUX");
        Answer({size: 80});
        STORE.handleFilterStream({requestId: sent[0].requestId, message: new CARTA.CatalogFilterResponse({fileId: CATALOG, progress: 1, outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "No memory"}})});
        expect(textOf(plot)).toBe("Not complete: 80 of 200 rows");
        expect(plot.rowsState.failure).toBe("No memory");
        expect(sent.length).toBe(1);

        canSend = false;
        plot["handlePlotClick"]();
        expect(textOf(plot)).toBe("Not complete: 80 of 200 rows");
        canSend = true;
        plot["handlePlotClick"]();
        expect(LastRequest()).toMatchObject({subsetStartIndex: 80, subsetDataSize: 120});
        Answer();
        expect(textOf(plot)).toBe("200 rows");
        plot["handlePlotClick"]();
        expect(sent.length).toBe(2);
    });

    test("an interrupted load goes on after the connection is back", () => {
        openCatalog();
        const plot = openPlot("FLUX");
        Answer({size: 80});
        STORE.resetRequests("The connection was lost");
        expect(textOf(plot)).toBe("Not complete: 80 of 200 rows");
        expect(sent.length).toBe(1);

        STORE.requestInterruptedRows(CATALOG);
        expect(LastRequest()).toMatchObject({columnIndices: [FLUX], subsetStartIndex: 80});
        Answer();
        expect(NumDrawn(plot)).toBe(200);
    });

    test("the table can show selected rows alone that it has not read", () => {
        const profileStore = openCatalog(500_000);
        const displayStore = STORE.getCatalogDisplayStore(CATALOG)!;
        profileStore.setSelectedPointIndices([3, 1000, 4000, 400_000], false);
        expect(sent).toEqual([]);

        let numBuilt = 0;
        const stop = autorun(() => profileStore.selectedData && numBuilt++);
        displayStore.setShowSelectedData(true);
        expect(LastRequest()).toMatchObject({columnIndices: [ID, FLUX, MAG], subsetStartIndex: 0, subsetDataSize: 3, rows: [1000, 4000, 400_000]});
        numBuilt = 0;
        Answer({numMatching: 500_000, size: 1});
        Answer({numMatching: 500_000, start: 1, size: 1});
        Answer({numMatching: 500_000, start: 2});
        stop();

        // Once for the whole answer, because this takes long with many selected rows.
        expect(numBuilt).toBe(1);
        expect(profileStore.selectedData.get(ID)?.data).toEqual([3, 1000, 4000, 400_000]);
        expect(profileStore.rows.visibleRowCount).toBe(50);
        expect(sent.length).toBe(1);
        expect(textOf(openPlot("FLUX"))).toBe("Loading: 0 of 500,000 rows");
    });

    test("rows that are not in view any more are not waited for", () => {
        const profileStore = openCatalog(500_000);
        const {selected} = profileStore.extraRows;
        profileStore.setSelectedPointIndices(
            Array.from({length: 1000}, (_, i) => 100 + 400 * i),
            false
        );
        selected.setView(0, 9);
        STORE.getCatalogDisplayStore(CATALOG)!.setShowSelectedData(true);
        const [first] = sent;
        // Fewer lines need no other request, and other ones do.
        selected.setView(2, 9);
        expect(sent.length).toBe(1);
        selected.setView(500, 502);
        expect(sent.length).toBe(2);
        expect(LastRequest()?.rows).toEqual([200_100, 200_500, 200_900]);
        respond(first, {numMatching: 500_000});
        expect(selected.rows.size).toBe(0);
        Answer({numMatching: 500_000});
        expect([...selected.rows.keys()]).toEqual([200_100, 200_500, 200_900]);
        expect(sent.length).toBe(2);
    });

    test("a script asks for very many rows in some requests, and hears of missing ones", async () => {
        const profileStore = openCatalog(500_000);
        const rows = Array.from({length: 150_000}, (_, i) => 100 + 3 * i);
        profileStore.setSelectedPointIndices(rows, false);
        const reading = getCatalogRows(CATALOG, {isSelectedOnly: true, columns: ["ID"]});
        expect(LastRequest()?.rows).toEqual(rows.slice(0, 100_000));
        Answer({numMatching: 500_000});
        expect(LastRequest()?.rows).toEqual(rows.slice(100_000));
        Answer({numMatching: 500_000});
        expect((await reading).columns[0].values).toEqual(rows);

        const refused = expect(getCatalogRows(CATALOG, {isSelectedOnly: true, columns: ["ID"]})).rejects.toMatchObject({message: expect.stringContaining("fewer rows")});
        const {requestId} = sent[sent.length - 1];
        STORE.handleFilterStream({requestId, message: new CARTA.CatalogFilterResponse({fileId: CATALOG, filterDataSize: 500_000, progress: 1})});
        await refused;
    });

    test("a script gets selected rows that the table has not read, also if the user scrolls meanwhile", async () => {
        const profileStore = openCatalog(500_000);
        profileStore.setSelectedPointIndices([400_000, 120, 3, 60], false);
        const reading = getCatalogRows(CATALOG, {isSelectedOnly: true, columns: ["FLUX", "ID"]});
        expect(LastRequest()).toMatchObject({columnIndices: [FLUX, ID], subsetStartIndex: 0, subsetDataSize: 3, rows: [60, 120, 400_000]});
        Answer({numMatching: 500_000, size: 1});

        STORE.requestMoreRows(CATALOG);
        expect(LastRequest()).toMatchObject({columnIndices: [ID, FLUX, MAG], subsetStartIndex: 50});
        Answer({numMatching: 500_000});
        // Only what is still missing
        expect(LastRequest()).toMatchObject({columnIndices: [FLUX, ID], subsetStartIndex: 0, subsetDataSize: 2, rows: [120, 400_000]});
        Answer({numMatching: 500_000});

        const rows = [3, 60, 120, 400_000];
        expect(await reading).toEqual({
            rows,
            numRows: 4,
            columns: [
                {name: "FLUX", type: "Double", values: rows.map(row => ValueAt(row, FLUX))},
                {name: "ID", type: "Double", values: rows.map(row => ValueAt(row, ID))}
            ]
        });
        // The numbers of the rows alone need no request.
        const numSent = sent.length;
        expect(await getCatalogRows(CATALOG, {isSelectedOnly: true, columns: []})).toEqual({rows, numRows: 4, columns: []});
        expect(sent.length).toBe(numSent);
    });

    test("two scripts at once get their own rows, before a plot goes on", async () => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX");
        profileStore.setSelectedPointIndices([100, 150], false);
        const readings = [getCatalogRows(CATALOG, {isSelectedOnly: true, columns: ["ID"], maxRows: 1}), getCatalogRows(CATALOG, {isSelectedOnly: true, columns: ["ID"], start: 1})];
        for (let i = 0; i < 10 && NumDrawn(plot) < 200; i++) {
            Answer();
        }
        expect((await Promise.all(readings)).map(({rows, columns}) => [rows, columns[0].values])).toEqual([
            [[100], [100]],
            [[150], [150]]
        ]);
        expect(NumDrawn(plot)).toBe(200);
    });

    test("a script is told when the selected rows cannot be read", async () => {
        const profileStore = openCatalog();
        const read = () => {
            profileStore.setSelectedPointIndices([100], false);
            return expect(getCatalogRows(CATALOG, {isSelectedOnly: true})).rejects;
        };
        let refused = read().toMatchObject({reason: "catalog_busy", message: expect.stringContaining("the order changed")});
        STORE.requestSortedRows(CATALOG, "FLUX", CARTA.SortingType.Descending);
        Answer();
        await refused;

        refused = read().toMatchObject({message: expect.stringContaining("connection")});
        STORE.resetRequests("lost");
        await refused;
        profileStore.extraRows.resume();

        canSend = false;
        await read().toMatchObject({message: expect.stringContaining("could not be sent")});
        canSend = true;

        refused = read().toMatchObject({message: expect.stringContaining("closed")});
        rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(true);
        rs.spyOn(CatalogWebGLService.Instance, "clearTexture").mockImplementation(() => {});
        STORE.close(CATALOG);
        await refused;
    });

    test("a plot takes no old rows when a script changes the filter and then asks for the rows", () => {
        const profileStore = openCatalog(40);
        const plot = openPlot("FLUX");
        // The answer also says how many rows there are.
        STORE.requestSortedRows(CATALOG, "ID", CARTA.SortingType.Descending);
        Answer({numMatching: 40, rowAt: (row: number) => 39 - row});
        expect(NumDrawn(plot)).toBe(40);

        profileStore.applyTableConfig({columnSettings: {FLUX: {filter: "> 1029"}}});
        expect(textOf(plot)).toBe("Loading rows");
        void STORE.restoreCatalogFromWorkspace(CATALOG, {});
        Answer({numMatching: 10, rowAt: (row: number) => 39 - row});
        expect(textOf(plot)).toBe("10 filtered rows");
        expect(NumDrawn(plot)).toBe(10);
        expect(plot.histogramData.start).toBe(ValueAt(30, FLUX));
    });

    test("a filter that is typed but not applied stays out when a column is shown", () => {
        const profileStore = openCatalog(40);
        const plot = openPlot("FLUX");
        profileStore.setColumnFilter("> 1029", "FLUX");
        STORE.getCatalogDisplayStore(CATALOG)!.setColumnDisplayed("MAG", false);
        STORE.getCatalogDisplayStore(CATALOG)!.setColumnDisplayed("MAG", true);
        expect(LastRequest()).toMatchObject({filterConfigs: [], subsetDataSize: 40});
        Answer({numMatching: 40});
        expect(profileStore.rows.visibleRowCount).toBe(40);
        expect(textOf(plot)).toBe("40 rows");
        // It can still be applied.
        expect(profileStore.shouldUpdateTableView).toBe(true);
        STORE.requestFilteredRows(CATALOG);
        expect(LastRequest()!.filterConfigs!.length).toBe(1);
    });

    test("a plot is not drawn again for each part that comes", () => {
        openCatalog(3000);
        const plot = openPlot("FLUX");
        const drawn: number[] = [];
        const stop = autorun(() => drawn.push(NumDrawn(plot)));
        for (let start = 0; start < 3000; start += 100) {
            respond(sent[0], {start, size: 100, numMatching: 3000});
        }
        stop();
        expect(drawn).toEqual([0, 100, 200, 400, 800, 1600, 3000]);
    });

    test("every row that came is drawn when Max rows is lowered, and after a failure", () => {
        const profileStore = openCatalog(3000);
        const plot = openPlot("FLUX");
        for (let start = 0; start < 1500; start += 100) {
            respond(sent[0], {start, size: 100, numMatching: 3000});
        }
        expect(NumDrawn(plot)).toBeLessThan(1200);
        profileStore.setMaxRows(1200);
        expect(textOf(plot)).toBe("First 1,200 of 3,000 rows");
        expect(NumDrawn(plot)).toBe(1200);
    });

    test.each(["failure", "lost connection"])("the rows that came are drawn after a %s", reason => {
        openCatalog(3000);
        const plot = openPlot("FLUX");
        for (let start = 0; start < 1500; start += 100) {
            respond(sent[0], {start, size: 100, numMatching: 3000});
        }
        if (reason === "failure") {
            STORE.handleFilterStream({requestId: sent[0].requestId, message: new CARTA.CatalogFilterResponse({fileId: CATALOG, progress: 1, outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "No memory"}})});
        } else {
            STORE.resetRequests("lost");
        }
        expect(textOf(plot)).toBe("Not complete: 1,500 of 3,000 rows");
        expect(NumDrawn(plot)).toBe(1500);
    });

    test.each([
        ["another column", (plot: CatalogPlotComponent) => plot["handleColumnNameChange"]("X", "ID")],
        ["a deselection", (plot: CatalogPlotComponent) => plot["onDeselect"]()],
        ["a selection in the table", () => STORE.catalogProfileStores.get(CATALOG)!.setSelectedPointIndices([7], false)],
        ["another order", () => STORE.requestSortedRows(CATALOG, "ID", CARTA.SortingType.Descending)]
    ])("a selection that waits for the order of the table is dropped after %s", (_name, change) => {
        const profileStore = openCatalog();
        const plot = openPlot("FLUX", "ID");
        Answer();
        STORE.requestSortedRows(CATALOG, "FLUX", CARTA.SortingType.Descending);
        Answer({rowAt: (row: number) => 199 - row});
        plot["onBoxSelected"](0, 1020, -1000, 1000);
        expect(profileStore.selectedPointIndices).toEqual([]);

        const numSent = sent.length;
        change(plot as CatalogPlotComponent);
        const selected = profileStore.selectedPointIndices;
        for (let i = numSent - 1; i < sent.length; i++) {
            respond(sent[i], {rowAt: (row: number) => 199 - row});
        }
        expect(profileStore.selectedPointIndices).toBe(selected);
        expect(selected.length).toBeLessThan(2);
    });

    test("the text files say which rows they have", () => {
        const exported = rs.spyOn(exportUtilities, "exportTsvFile").mockImplementation(() => {});
        const profileStore = openCatalog();
        profileStore.setMaxRows(100);
        const histogram = openPlot("FLUX");
        const scatter = openPlot("FLUX", "MAG");
        while (histogram.rowsState.numLoaded < 100 || scatter.rowsState.numLoaded < 100) {
            Answer();
        }
        histogram["exportHistogramData"]();
        scatter["exportScatterData"]();

        expect(exported.mock.calls.map(call => call[2].split("\n").slice(0, 2))).toEqual([
            ["# Catalog Histogram: FLUX", "# First 100 of 200 rows"],
            ["# Catalog Scatter: FLUX vs MAG", "# First 100 of 200 rows"]
        ]);
    });

    test("an online catalog has every row here", () => {
        const profileStore = new CatalogOnlineQueryProfileStore({dataSize: 60, directory: "", fileId: CATALOG, fileInfo: new CARTA.CatalogFileInfo({name: "online"})}, HEADER, columnsOf(60), CatalogType.VIZIER);
        STORE.catalogProfileStores.set(CATALOG, profileStore);
        STORE.catalogImageIds.set(CATALOG, 10);
        STORE.getOrCreateCatalogDisplayStore(CATALOG);
        const plot = openPlot("FLUX");
        expect(NumDrawn(plot)).toBe(60);
        expect(textOf(plot)).toBe("60 rows");

        profileStore.setHeaderDisplay(true, "FLUX");
        profileStore.setColumnFilter("> 1000", "FLUX");
        STORE.requestFilteredRows(CATALOG);
        expect(textOf(plot)).toBe("9 filtered rows");
        expect(sent).toEqual([]);
    });
});
