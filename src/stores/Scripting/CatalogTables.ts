import {CARTA} from "carta-protobuf";

import {CatalogPlotType, CatalogSystemType, ImageType} from "enums";
import {type WorkspaceCatalogTableColumn} from "models";
import {type AppStore, CatalogNotHeldError, type CatalogRowChoice, CatalogStore, InMemoryRowSource, saveCatalogOnServer, takeCatalogToSave} from "stores";
import {CatalogTableError, catalogValueOf, isCatalogNumericDataType, type ProcessedColumnData} from "utilities";
import {errorCodeOf, messageOf} from "utilities/scripting/errors";

import {openFrameOf} from "./AnalysisJobs";
import {catalogDescriptionOf, catalogOf, checkCatalogIdle, type ScriptingCatalogDescription} from "./CatalogJobs";
import {ScriptingError} from "./ScriptingJob";
import {listWidgets, placeBesideImage, revealWidget, type ScriptingWidget} from "./WidgetTools";

/** A table that a script gives. */
export interface CatalogTableSettings {
    /** The name that the user sees. */
    name: string;
    /** The columns, in the form that a workspace saves. */
    columns: WorkspaceCatalogTableColumn[];
    /** The coordinate system of the position columns. The default is ICRS. */
    system?: string;
}

export interface CatalogRowsOptions {
    /** Gives only the selected rows. */
    isSelectedOnly?: boolean;
    /** The names of the columns. The default is every column that the session holds. */
    columns?: string[];
    /** The first row to give, counted in the rows that the table shows. The default is 0. */
    start?: number;
    /** The most rows to give. The default is all. */
    maxRows?: number;
}

/** Rows of a catalog, in the order of the table. */
export interface ScriptingCatalogRows {
    /**
     * The numbers of the rows. For a catalog that the session holds whole, such as a table of a script, they count its rows in their first
     * order. For a file, they count the rows that are read, which change with the filters and the order.
     */
    rows: number[];
    /** How many rows there are, also those before `start` and after `maxRows`. */
    numRows: number;
    /** The values of each column. An integer that JSON would round is a string of its digits, and a missing value is null. */
    columns: {name: string; type: string; values: (string | number | boolean | null)[]}[];
}

export interface SelectCatalogRowsOptions {
    /** Moves the view to the selected rows, as a click in the table does. */
    isCentered?: boolean;
}

export interface CatalogWidgetOptions {
    /** Opens a new widget above the layout, where it can cover the image. By default it is beside the image. */
    isFloating?: boolean;
}

export interface CatalogPlotSettings extends CatalogWidgetOptions {
    type: "scatter" | "histogram";
    xColumn: string;
    /** For a scatter plot */
    yColumn?: string;
    /** The number of bins of a histogram */
    numBins?: number;
    /** Whether the counts of a histogram have a logarithmic axis */
    isLogScale?: boolean;
}

/**
 * Adds a table of a script to an image, as a catalog. No file is needed. A workspace saves its rows.
 *
 * @throws A `ScriptingError` when the image is not open, or when the table is not valid.
 */
export async function addCatalogTable(appStore: AppStore, fileId: number, settings: CatalogTableSettings): Promise<ScriptingCatalogDescription> {
    const frame = openFrameOf(appStore, fileId);
    const {name, columns, system} = settings ?? {};
    if (typeof name !== "string" || !name.trim()) {
        throw new ScriptingError("invalid_settings", "The table needs a name", "settings.name");
    }
    if (system !== undefined && !Object.values(CatalogSystemType).includes(system as CatalogSystemType)) {
        throw new ScriptingError("invalid_settings", `The system must be one of ${Object.values(CatalogSystemType).join(", ")}`, "settings.system");
    }
    let catalogId: number | undefined;
    try {
        catalogId = await CatalogStore.Instance.openTable(frame, name.trim(), columns, {system: system as CatalogSystemType | undefined, isShownInWidgets: false});
    } catch (err) {
        if (err instanceof CatalogTableError) {
            throw new ScriptingError("invalid_settings", err.message, `settings.${err.parameter}`);
        }
        throw err;
    }
    if (catalogId === undefined) {
        throw new ScriptingError("image_closed", `Image ${fileId} was closed`);
    }
    return catalogDescriptionOf(catalogId);
}

/** How the rows that a catalog holds are numbered for a script. The stores count the rows that pass the filters instead. */
function rowNumbersOf(catalogId: number) {
    const {profileStore} = catalogOf(catalogId);
    const {rows} = profileStore;
    const numHeld = Math.max(0, ...Array.from(rows.data.values(), column => column.data?.length ?? 0));
    const filtered = rows instanceof InMemoryRowSource ? rows.filterIndexMap : undefined;
    return {
        profileStore,
        /** The rows that the table shows, as indices into the data that passes the filters */
        shown: rows.getSortedIndices(Array.from({length: Math.min(rows.visibleRowCount, numHeld)}, (_, i) => i)),
        toNumber: (dataRow: number) => filtered?.[dataRow] ?? dataRow
    };
}

function checkWholeNumber(value: number | undefined, name: string, min: number) {
    if (value !== undefined && (!Number.isInteger(value) || value < min)) {
        throw new ScriptingError("invalid_settings", `${name} must be a whole number of at least ${min}`, `options.${name}`);
    }
}

/**
 * Returns the rows that the table of a catalog holds, or only the selected ones. Selected rows that the table has not read are read first.
 *
 * @throws A `ScriptingError` when there is no such catalog, when it reads rows, when a column is not there or not read, or
 * when the rows cannot be read.
 */
export async function getCatalogRows(catalogId: number, {isSelectedOnly = false, columns, start = 0, maxRows}: CatalogRowsOptions = {}): Promise<ScriptingCatalogRows> {
    checkCatalogIdle(catalogId);
    checkWholeNumber(start, "start", 0);
    checkWholeNumber(maxRows, "maxRows", 1);
    const {profileStore, shown, toNumber} = rowNumbersOf(catalogId);
    const {rows, catalogHeader} = profileStore;
    const isHeld = (header: CARTA.CatalogHeader) => rows.data.get(header.columnIndex)?.data !== undefined;
    const headers = columns
        ? columns.map((name, i) => {
              const header = catalogHeader.find(other => other.name === name);
              if (!header) {
                  throw new ScriptingError("invalid_settings", `Catalog ${catalogId} has no column "${name}". Its columns are: ${catalogHeader.map(other => other.name).join(", ")}`, `options.columns[${i}]`);
              }
              if (!isHeld(header)) {
                  throw new ScriptingError("invalid_settings", `The column "${name}" is not read, because the table of the catalog does not show it`, `options.columns[${i}]`);
              }
              return header;
          })
        : catalogHeader.filter(isHeld);
    const all = isSelectedOnly ? rows.getSortedIndices(profileStore.selectedPointIndices.slice().sort((a, b) => a - b)) : shown;
    const given = all.slice(start, maxRows === undefined ? undefined : start + maxRows);
    const values: (string | number | boolean | null)[][] = headers.map(({columnIndex}) => {
        const column = rows.data.get(columnIndex);
        return given.map(row => (column ? catalogValueOf(column, row) : null));
    });
    const numbers = given.map(toNumber);
    const {extraRows} = profileStore;
    const numRead = rows instanceof InMemoryRowSource ? Infinity : rows.loadedRowCount;
    const places = new Map(extraRows && headers.length ? given.flatMap((row, place) => (row >= numRead ? [[row, place]] : [])) : []);
    if (places.size) {
        // A plot can select rows that the table has not read.
        const take = (row: number, columns: Map<number, ProcessedColumnData>, place: number) =>
            headers.forEach(({columnIndex}, i) => {
                const column = columns.get(columnIndex);
                values[i][places.get(row)!] = column ? catalogValueOf(column, place) : null;
            });
        try {
            await extraRows?.read(
                Array.from(places.keys()).sort((a, b) => a - b),
                headers.map(({columnIndex}) => columnIndex),
                take
            );
        } catch (error) {
            throw new ScriptingError("catalog_busy", `The selected rows of catalog ${catalogId} could not be read: ${(error as Error).message}`);
        }
    }
    return {
        rows: numbers,
        numRows: all.length,
        columns: headers.map(({name, dataType}, i) => ({name, type: CARTA.ColumnType[dataType] ?? "", values: values[i]}))
    };
}

/**
 * Selects rows of a catalog, by the numbers that `getCatalogRows` gives. The rows are marked on the image, in the table and in the plots.
 * An empty list clears the selection.
 *
 * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when the table does not show a row.
 */
export function selectCatalogRows(catalogId: number, numbers: number[], {isCentered = false}: SelectCatalogRowsOptions = {}): void {
    checkCatalogIdle(catalogId);
    const {profileStore, shown, toNumber} = rowNumbersOf(catalogId);
    if (!Array.isArray(numbers)) {
        throw new ScriptingError("invalid_settings", "Give the numbers of the rows as a list", "rows");
    }
    const places = new Map(shown.map((dataRow, place) => [toNumber(dataRow), place]));
    const selected = new Set(
        numbers.map((number, i) => {
            const place = places.get(number);
            if (place === undefined) {
                throw new ScriptingError("invalid_settings", `The table of catalog ${catalogId} does not show row ${number}. It shows ${shown.length} rows`, `rows[${i}]`);
            }
            return place;
        })
    );
    profileStore.setSelectedPointIndices(Array.from(selected), isCentered);
}

/** Runs what opens a widget for a catalog, and puts a new widget beside the image unless it is to float. It does so with the image of the catalog in front, because widgets show the catalogs of that image. */
function openWidget(appStore: AppStore, catalogId: number, isFloating: boolean, open: () => string | undefined, onOpen?: (widget: ScriptingWidget) => void): ScriptingWidget {
    const fileId = CatalogStore.Instance.imageIdOf(catalogId);
    if (fileId === undefined) {
        throw new ScriptingError("image_closed", `The image of catalog ${catalogId} is closed`);
    }
    // A matched image also shows the catalogs of the others.
    if (!CatalogStore.Instance.activeCatalogFiles.includes(catalogId)) {
        appStore.setActiveImageById(ImageType.FRAME, fileId);
    }
    const before = new Set(listWidgets(appStore).map(({id}) => id));
    const shownId = open();
    const widget = listWidgets(appStore).find(({id}) => (shownId === undefined ? !before.has(id) : id === shownId));
    if (!widget) {
        throw new ScriptingError("request_failed", "The widget did not open");
    }
    if (before.has(widget.id)) {
        revealWidget(appStore, widget);
        return widget;
    }
    onOpen?.(widget);
    return isFloating ? widget : placeBesideImage(appStore, widget);
}

/**
 * Shows a catalog in a table: in the one that shows it already, else in the first one, else in a new one. The image of the
 * catalog becomes the active one.
 *
 * @throws A `ScriptingError` when there is no such catalog.
 */
export function showCatalogTable(appStore: AppStore, catalogId: number, {isFloating = false}: CatalogWidgetOptions = {}): ScriptingWidget {
    catalogOf(catalogId);
    return openWidget(appStore, catalogId, isFloating, () => {
        const componentId = CatalogStore.Instance.widgetBindings.showInTable(catalogId);
        if (componentId === undefined) {
            appStore.widgetsStore.createFloatingCatalogWidget(catalogId);
        }
        return componentId;
    });
}

/**
 * Opens a plot of the columns of a catalog in a new widget. A selection in the plot also selects the rows in the table and on the
 * image. The image of the catalog becomes the active one.
 *
 * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when a setting is not valid.
 */
export function showCatalogPlot(appStore: AppStore, catalogId: number, settings: CatalogPlotSettings): ScriptingWidget {
    checkCatalogIdle(catalogId);
    const {profileStore, displayStore} = catalogOf(catalogId);
    const {type, xColumn, yColumn, numBins, isLogScale, isFloating} = settings ?? {};
    if (type !== "scatter" && type !== "histogram") {
        throw new ScriptingError("invalid_settings", "The type must be scatter or histogram", "settings.type");
    }
    const isScatter = type === "scatter";
    const numericColumns = profileStore.catalogHeader.filter(({dataType}) => isCatalogNumericDataType(dataType)).map(({name}) => name);
    const columns: [string, string | undefined][] = [["xColumn", xColumn], ...(isScatter ? ([["yColumn", yColumn]] as [string, string | undefined][]) : [])];
    for (const [setting, column] of columns) {
        if (!column || !numericColumns.includes(column)) {
            throw new ScriptingError("invalid_settings", `Give ${setting}, one of the columns with numbers: ${numericColumns.join(", ")}`, `settings.${setting}`);
        }
    }
    if (numBins !== undefined && (!Number.isInteger(numBins) || numBins < 1)) {
        throw new ScriptingError("invalid_settings", "numBins must be a whole number of at least 1", "settings.numBins");
    }
    // A file gives only the columns that the table shows.
    for (const [, column] of columns) {
        if (column && !profileStore.catalogControlHeader.get(column)?.display) {
            displayStore.setColumnDisplayed(column, true);
        }
    }
    const plotType = isScatter ? CatalogPlotType.D2Scatter : CatalogPlotType.Histogram;
    const applySettings = ({id}: ScriptingWidget) => {
        const plotId = CatalogStore.Instance.widgetBindings.displayedForComponent(id)?.widgetId;
        const plot = plotId === undefined ? undefined : appStore.widgetsStore.catalogPlotWidgets.get(plotId);
        plot?.applyConfig({nBinX: numBins, isLogScaleY: isLogScale});
    };
    return openWidget(
        appStore,
        catalogId,
        isFloating === true,
        () => {
            CatalogStore.Instance.widgetBindings.openPlot(catalogId, {xColumnName: xColumn, yColumnName: isScatter ? yColumn : undefined, plotType});
            return undefined;
        },
        applySettings
    );
}

export interface SaveCatalogSettings {
    /** The folder on the backend. The default is the top-level folder. */
    directory?: string;
    /** It ends in ".vot" or ".xml". */
    filename: string;
    /** The rows, or their numbers as `getCatalogRows` gives them. The default is every row, also those that the filters hide. */
    rows?: CatalogRowChoice | number[];
    /** Replaces an existing file. The default is false. */
    canOverwrite?: boolean;
}

/**
 * Saves a catalog that the session holds whole to a VOTable on the backend.
 *
 * @returns the number of rows.
 * @throws A `ScriptingError` when there is no such catalog, when it is from a file, when the settings are not valid, or when the file exists
 *         and `canOverwrite` is not set.
 */
export async function saveCatalog(appStore: AppStore, catalogId: number, settings: SaveCatalogSettings): Promise<{numRows: number}> {
    const {profileStore} = catalogOf(catalogId);
    const {directory = "", filename, rows = "all", canOverwrite = false} = settings ?? {};
    if (appStore.isReadOnly) {
        throw new ScriptingError("read_only", "Catalogs cannot be saved in read-only mode");
    }
    if (typeof filename !== "string" || filename.includes("/") || !/^.+\.(vot|xml)$/i.test(filename.trim())) {
        throw new ScriptingError("invalid_settings", `The file name "${String(filename ?? "")}" must end in .vot or .xml, without a "/"`, "settings.filename");
    }
    const numRows = profileStore.catalogInfo.dataSize;
    if (Array.isArray(rows) ? !rows.every(row => Number.isInteger(row) && row >= 0 && row < numRows) : !["all", "filtered", "selected"].includes(rows)) {
        throw new ScriptingError("invalid_settings", `The rows must be "all", "filtered", "selected" or a list of numbers from 0 to ${numRows - 1}`, "settings.rows");
    }
    try {
        const catalog = takeCatalogToSave(catalogId, Array.isArray(rows) ? [...new Set(rows)] : rows)!;
        if (!catalog.numRows) {
            throw new ScriptingError("invalid_settings", "There are no such rows to save", "settings.rows");
        }
        await saveCatalogOnServer(catalog, directory, filename.trim(), canOverwrite === true);
        return {numRows: catalog.numRows};
    } catch (err) {
        if (err instanceof ScriptingError) {
            throw err;
        }
        if (err instanceof CatalogNotHeldError) {
            throw new ScriptingError("unsupported_catalog", err.message);
        }
        if (errorCodeOf(err) === CARTA.ErrorCode.ERROR_FILE_EXISTS) {
            throw new ScriptingError("file_exists", `The file "${filename}" already exists`, "settings.filename");
        }
        throw new ScriptingError("request_failed", messageOf(err));
    }
}
