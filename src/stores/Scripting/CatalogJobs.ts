import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction} from "mobx";

import {AngularSizeUnit, CatalogDisplayMode, CatalogOverlay, CatalogPlotType, CatalogSizeUnits, CatalogSystemType, CatalogType, RadiusUnits} from "enums";
import {type CatalogInfo, type WorkspaceCatalogConfig, type WorkspaceCatalogImageOverlay, type WorkspaceCatalogQuerySource, type WorkspaceCatalogTableConfig} from "models";
import {CatalogApiService} from "services";
import {AppStore, CATALOG_OVERLAY_SHAPE_VALUES, CatalogProfileStore, CatalogStore, StreamingRowSource} from "stores";
import {type FrameStore} from "stores/Frame";
import {ProtobufProcessing} from "utilities";
import {messageOf} from "utilities/scripting/errors";

import {openFrameOf} from "./AnalysisJobs";
import {watchConnection, watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The names of the catalog types, as a script reads them. */
const CATALOG_TYPE_NAMES: Record<CatalogType, string> = {[CatalogType.FILE]: "file", [CatalogType.SIMBAD]: "simbad", [CatalogType.VIZIER]: "vizier", [CatalogType.TABLE]: "table"};

/** One column of a catalog. */
export interface ScriptingCatalogColumn {
    name: string;
    /** The type of the values, such as "String", "Double" or "Bool". */
    type: string;
    unit: string;
    description: string;
}

/** What a script reads about a catalog. */
export interface ScriptingCatalogDescription {
    catalogId: number;
    imageFileId: number | null;
    /** "file", "simbad", "vizier" or "table". */
    type: string;
    /** The file name, or the name of the query. */
    name: string;
    directory: string;
    /** The number of rows of the catalog. */
    numRows: number;
    columns: ScriptingCatalogColumn[];
    /** The coordinate system of the position columns, such as "ICRS" or "Pixel0". */
    coordinateSystem: string;
    /** The largest number of rows that the table and the overlay read. Online catalogs hold all their rows. */
    maxRows: number;
    /** The filter of each filtered column, as the rows were read with it. */
    filters: Record<string, string>;
    /** The number of rows that match the filters, or null before the backend tells. */
    numMatchingRows: number | null;
    /** The overlay that is drawn on the image, or null. */
    overlay: (WorkspaceCatalogImageOverlay & {numDrawn: number}) | null;
    /** The style, in the format that a workspace saves. `setCatalogStyle` takes the same keys. */
    style: WorkspaceCatalogConfig;
    /** Whether rows are being read. */
    isLoading: boolean;
}

/** The settings of a catalog load job. */
export interface CatalogLoadSettings {
    /** The folder, as the file browser shows it. */
    directory: string;
    filename: string;
}

/** The settings of a job that draws a catalog. A setting that is left out keeps the value that the catalog has. */
export interface CatalogOverlaySettings extends Pick<WorkspaceCatalogConfig, "color" | "size" | "shape"> {
    /** The column of the x coordinate, such as "RA". CARTA chooses the columns when the catalog opens, if it can. */
    xColumn?: string;
    /** The column of the y coordinate, such as "DEC". */
    yColumn?: string;
    /** The coordinate system of the columns. The default is the system of the catalog. */
    system?: string;
    /** The largest number of rows to draw. The default is the row limit of the catalog. File catalogs only. */
    maxRows?: number;
    /** The filter of each column, with the syntax of the catalog widget, such as "\>5", "1..5" or text. It replaces every filter. The default keeps the filters. */
    filters?: Record<string, string> | null;
}

/** What a job that draws a catalog returns. */
export interface CatalogOverlayResult {
    catalogId: number;
    /** The file ID of the image that the catalog is drawn on. */
    fileId: number;
    /** The columns that were used. */
    xColumn: string;
    yColumn: string;
    /** How many rows were read. */
    rows: number;
    /** How many of the rows have a position. It can be outside the image. */
    sources: number;
}

/**
 * Returns a catalog and its profile.
 *
 * @throws A `ScriptingError` when no catalog has the file ID `catalogId`.
 */
export function catalogOf(catalogId: number) {
    const catalogStore = CatalogStore.Instance;
    const profileStore = catalogStore.catalogProfileStores.get(catalogId);
    if (!profileStore) {
        throw new ScriptingError("unknown_catalog", `There is no catalog with the file ID ${catalogId}`);
    }
    return {catalogStore, profileStore, displayStore: catalogStore.getOrCreateCatalogDisplayStore(catalogId)};
}

/** Returns what a script reads about a catalog. */
export function catalogDescriptionOf(catalogId: number): ScriptingCatalogDescription {
    const {catalogStore, profileStore, displayStore} = catalogOf(catalogId);
    const style = displayStore.toConfig();
    const {imageOverlay, ...rest} = style;
    const filters: Record<string, string> = {};
    profileStore.rows.activeQuery.filters.texts.forEach((text, column) => {
        if (text) {
            filters[column] = text;
        }
    });
    return {
        catalogId,
        imageFileId: catalogStore.imageIdOf(catalogId) ?? null,
        type: CATALOG_TYPE_NAMES[profileStore.catalogType] ?? "file",
        name: profileStore.catalogInfo.fileInfo?.name ?? "",
        directory: profileStore.catalogInfo.directory ?? "",
        numRows: profileStore.catalogInfo.dataSize,
        columns: profileStore.catalogHeader.map(header => ({
            name: header.name ?? "",
            type: CARTA.ColumnType[header.dataType ?? CARTA.ColumnType.UnsupportedType] ?? "",
            unit: header.units ?? "",
            description: header.description ?? ""
        })),
        coordinateSystem: profileStore.catalogCoordinateSystem.system,
        maxRows: profileStore.isFileBasedCatalog ? profileStore.rows.rowLimit : profileStore.catalogInfo.dataSize,
        filters,
        // An online catalog holds every row, so it knows how many match at once.
        numMatchingRows: profileStore.isFileBasedCatalog ? (profileStore.rows.filteredRowCount ?? null) : profileStore.rows.matchingRowCount,
        overlay: imageOverlay ? {...imageOverlay, numDrawn: catalogStore.catalogCounts.get(catalogId) ?? 0} : null,
        style: rest,
        isLoading: profileStore.isLoadingOntoImage || catalogStore.catalogRequests.isPending(catalogId)
    };
}

/**
 * Throws when a catalog reads rows, because a new request would replace the request that reads them.
 *
 * @throws A `ScriptingError` when the catalog is busy.
 */
export function checkCatalogIdle(catalogId: number) {
    const {catalogStore, profileStore} = catalogOf(catalogId);
    if (profileStore.isLoadingOntoImage || catalogStore.catalogRequests.isPending(catalogId)) {
        throw new ScriptingError("catalog_busy", `Catalog ${catalogId} is reading rows`);
    }
}

/** @throws A `ScriptingError` when a style has a value that is not one of the choices. */
function checkStyleChoices(style: WorkspaceCatalogConfig, argument: string) {
    // A workspace that opens falls back to the default of a value that it does not know. A script is told instead.
    const choices: [keyof WorkspaceCatalogConfig, readonly unknown[]][] = [
        ["shape", CATALOG_OVERLAY_SHAPE_VALUES],
        ["displayMode", Object.values(CatalogDisplayMode)],
        ["canvasSizeUnit", Object.values(CatalogSizeUnits)],
        ["worldSizeUnit", Object.values(AngularSizeUnit)],
        ["sourceRadiusType", ["diameter", "radius"]]
    ];
    for (const [key, values] of choices) {
        if (style[key] !== undefined && !values.includes(style[key])) {
            throw new ScriptingError("invalid_settings", `The ${key} must be one of ${values.join(", ")}`, `${argument}.${key}`);
        }
    }
}

/** Merges the axis settings that a script gives into the current ones. */
function mergedAxis<T extends object>(current: T | undefined, given: unknown): T | undefined {
    return given && typeof given === "object" ? ({...(current ?? {}), ...given} as T) : current;
}

/**
 * Changes the style of a catalog, in the format that a workspace saves. A key that is not given keeps
 * its value. A value out of range is clamped, as when a workspace opens. When a mapped column changes
 * on a drawn overlay, the overlay is drawn again, so that its rows hold the column.
 *
 * @returns The description of the catalog with the new style.
 * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when a column is not valid.
 */
export function setCatalogStyle(catalogId: number, style: WorkspaceCatalogConfig): ScriptingCatalogDescription {
    if (!style || typeof style !== "object") {
        throw new ScriptingError("invalid_settings", "Give the style as an object", "style");
    }
    checkCatalogIdle(catalogId);
    checkStyleChoices(style, "style");
    const {catalogStore, displayStore} = catalogOf(catalogId);
    const current = displayStore.toConfig();
    const mappedColumnsOf = (config: WorkspaceCatalogConfig) => [config.sizeAxis?.mapColumn, config.sizeMinorAxis?.mapColumn, config.colorAxis?.mapColumn, config.orientationAxis?.mapColumn].join("\n");
    const config: WorkspaceCatalogConfig = {
        ...current,
        ...style,
        sizeAxis: mergedAxis(current.sizeAxis, style.sizeAxis),
        sizeMinorAxis: mergedAxis(current.sizeMinorAxis, style.sizeMinorAxis),
        colorAxis: mergedAxis(current.colorAxis, style.colorAxis),
        orientationAxis: mergedAxis(current.orientationAxis, style.orientationAxis),
        imageOverlay: undefined
    };
    const outcome = displayStore.applyConfig(config);
    if (!outcome.success) {
        throw new ScriptingError("invalid_settings", outcome.errors.join("; "), outcome.setting && style[outcome.setting] ? `style.${outcome.setting}` : undefined);
    }
    if (current.imageOverlay && mappedColumnsOf(current) !== mappedColumnsOf(displayStore.toConfig())) {
        catalogStore.plotImageOverlay(catalogId, current.imageOverlay);
    }
    return catalogDescriptionOf(catalogId);
}

/**
 * Closes a catalog on the backend and removes it and its overlay.
 *
 * @throws A `ScriptingError` when there is no such catalog, or when the backend does not close it.
 */
export function removeCatalog(catalogId: number): void {
    const {catalogStore} = catalogOf(catalogId);
    if (!catalogStore.close(catalogId)) {
        throw new ScriptingError("request_failed", `The backend did not close catalog ${catalogId}`);
    }
}

/**
 * A job that opens a catalog file on an image. It does not open a catalog widget, and the widgets do
 * not show the catalog until the image in front changes. Cancelling the job closes the catalog when
 * the backend has read it.
 */
export class CatalogLoadJob extends ScriptingJob {
    @observable private resultValue: ScriptingCatalogDescription | null = null;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        private readonly frame: FrameStore,
        private readonly loadSettings: CatalogLoadSettings
    ) {
        super(id, "catalogLoad");
        makeObservable(this);
    }

    /**
     * Starts to open a catalog file on the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, fileId: number, settings: CatalogLoadSettings): CatalogLoadJob {
        const frame = openFrameOf(appStore, fileId);
        if (!settings || typeof settings !== "object" || typeof settings.filename !== "string" || !settings.filename.trim()) {
            throw new ScriptingError("invalid_settings", "Give the catalog as {directory, filename}", "settings.filename");
        }
        const job = new CatalogLoadJob(id, frame, {directory: typeof settings.directory === "string" ? settings.directory : "", filename: settings.filename.trim()});
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const {backendService} = appStore;
        this.disposeWatch = watchConnection(appStore, (reason, message) => this.fail(reason, message));
        const {directory, filename} = this.loadSettings;
        try {
            const catalogId = await CatalogStore.Instance.open(
                this.frame,
                async fileId => {
                    const ack = await backendService.loadCatalogFile(directory, filename, fileId, StreamingRowSource.INIT_TABLE_ROWS);
                    if (!ack.dataSize) {
                        throw new Error("the catalog has no rows");
                    }
                    this.notes.push(...(ack.outcome?.notes ?? []));
                    const catalogInfo: CatalogInfo = {fileId, directory, fileInfo: ack.fileInfo ?? {}, dataSize: ack.dataSize};
                    return new CatalogProfileStore(catalogInfo, (ack.headers ?? []) as CARTA.CatalogHeader[], ProtobufProcessing.processCatalogData(ack.previewData ?? {}), CatalogType.FILE);
                },
                {isShownInWidgets: false}
            );
            if (catalogId === undefined) {
                this.fail("image_closed", `image ${this.frame.frameInfo.fileId} was closed`);
                return;
            }
            if (!this.isRunning) {
                // The job was cancelled while the backend read the catalog.
                CatalogStore.Instance.close(catalogId);
                return;
            }
            runInAction(() => {
                this.resultValue = catalogDescriptionOf(catalogId);
            });
            this.end("done");
        } catch (err) {
            this.failRequest(err);
        }
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): ScriptingCatalogDescription | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.frame.frameInfo.fileId, ...this.loadSettings};
    }

    cancel() {
        this.end("cancelled");
    }
}

/** Returns the columns of the positions: those that the script gives, or those that CARTA chose. */
function positionColumnsOf(catalogId: number, settings: CatalogOverlaySettings): {xColumn: string; yColumn: string} {
    const {profileStore, displayStore} = catalogOf(catalogId);
    // The axes of another plot type are not positions.
    const {xAxis, yAxis} = displayStore.catalogPlotType === CatalogPlotType.ImageOverlay ? displayStore : {xAxis: CatalogOverlay.NONE, yAxis: CatalogOverlay.NONE};
    const [xColumn, yColumn] = [settings.xColumn ?? xAxis, settings.yColumn ?? yAxis];
    const names = Array.from(profileStore.catalogControlHeader.keys());
    for (const [setting, column] of [
        ["xColumn", xColumn],
        ["yColumn", yColumn]
    ]) {
        if (column === CatalogOverlay.NONE) {
            throw new ScriptingError("invalid_settings", `CARTA could not choose the columns of the positions. Give ${setting}, one of: ${names.join(", ")}`, `settings.${setting}`);
        }
        if (typeof column !== "string" || !names.includes(column)) {
            throw new ScriptingError("invalid_settings", `Catalog ${catalogId} has no column "${String(column)}". Its columns are: ${names.join(", ")}`, `settings.${setting}`);
        }
    }
    return {xColumn, yColumn};
}

/**
 * A job that draws a catalog on its image, as the Plot button of the catalog widget does. It applies
 * the filters and the row limit first. The rows are read again from the first, and drawn as they come.
 * Cancelling the job stops waiting for the rows, which are still drawn.
 */
export class CatalogOverlayJob extends ScriptingJob {
    @observable.ref private resultValue: CatalogOverlayResult | null = null;
    private readonly disposers: (() => void)[] = [];

    private constructor(
        id: number,
        readonly catalogId: number,
        private readonly frame: FrameStore,
        private readonly overlay: WorkspaceCatalogImageOverlay,
        private readonly filters: Record<string, string> | null
    ) {
        super(id, "catalogOverlay");
        makeObservable(this);
    }

    /**
     * Starts to draw the catalog with the ID `catalogId`.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, catalogId: number, settings: CatalogOverlaySettings = {}): CatalogOverlayJob {
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the overlay settings as an object", "settings");
        }
        checkCatalogIdle(catalogId);
        const {catalogStore, profileStore, displayStore} = catalogOf(catalogId);
        const fileId = catalogStore.imageIdOf(catalogId);
        if (fileId === undefined) {
            throw new ScriptingError("image_closed", `The image of catalog ${catalogId} is closed`);
        }
        const frame = openFrameOf(appStore, fileId);
        const {xColumn, yColumn} = positionColumnsOf(catalogId, settings);
        const system = settings.system ?? profileStore.catalogCoordinateSystem.system;
        if (!Object.values(CatalogSystemType).includes(system as CatalogSystemType)) {
            throw new ScriptingError("invalid_settings", `The system must be one of ${Object.values(CatalogSystemType).join(", ")}`, "settings.system");
        }
        const maxRows = settings.maxRows ?? (profileStore.isFileBasedCatalog ? profileStore.rows.rowLimit : profileStore.catalogInfo.dataSize);
        if (!Number.isInteger(maxRows) || maxRows < 1) {
            throw new ScriptingError("invalid_settings", "maxRows must be a whole number of at least 1", "settings.maxRows");
        }
        const filters = settings.filters ?? null;
        if (filters !== null) {
            if (typeof filters !== "object" || Array.isArray(filters)) {
                throw new ScriptingError("invalid_settings", "Give the filters as {column: text}", "settings.filters");
            }
            for (const [column, text] of Object.entries(filters)) {
                if (!profileStore.catalogControlHeader.has(column) || typeof text !== "string") {
                    throw new ScriptingError("invalid_settings", `The filter of "${column}" must be text, on a column of the catalog`, "settings.filters");
                }
            }
        }
        const style = Object.fromEntries((["color", "size", "shape"] as const).filter(key => settings[key] !== undefined).map(key => [key, settings[key]]));
        checkStyleChoices(style, "settings");

        // The position columns are checked as the workspace restore checks them, before anything changes.
        const outcome = displayStore.applyConfig({...displayStore.toConfig(), ...style, plotType: CatalogPlotType.ImageOverlay, xAxis: xColumn, yAxis: yColumn, imageOverlay: undefined});
        if (!outcome.success) {
            const parameters: Partial<Record<keyof WorkspaceCatalogConfig, string>> = {xAxis: "settings.xColumn", yAxis: "settings.yColumn"};
            throw new ScriptingError("invalid_settings", outcome.errors.join("; "), outcome.setting && parameters[outcome.setting]);
        }
        const overlay: WorkspaceCatalogImageOverlay = {xAxis: xColumn, yAxis: yColumn, system: system as CatalogSystemType, maxRows};
        const job = new CatalogOverlayJob(id, catalogId, frame, overlay, filters);
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const {catalogId, frame, overlay, filters} = this;
        const {catalogStore, profileStore} = catalogOf(catalogId);
        this.disposers.push(
            watchImage(appStore, frame, (reason, message) => this.fail(reason, message)),
            reaction(
                () => catalogStore.catalogProfileStores.get(catalogId) === profileStore,
                isOpen => !isOpen && this.fail("catalog_closed", `catalog ${catalogId} was closed`)
            )
        );
        profileStore.setCatalogCoordinateSystem(overlay.system);
        const tableConfig: WorkspaceCatalogTableConfig = {maxRows: overlay.maxRows};
        if (filters) {
            const columnSettings: NonNullable<WorkspaceCatalogTableConfig["columnSettings"]> = {};
            profileStore.catalogControlHeader.forEach((_, column) => (columnSettings[column] = {filter: filters[column] ?? ""}));
            tableConfig.columnSettings = columnSettings;
            // A filter applies only to the columns that the table shows.
            tableConfig.displayedColumns = [...new Set([...profileStore.displayedColumnHeaders.map(header => header.name ?? ""), ...Object.keys(filters).filter(column => filters[column])])];
        }
        profileStore.applyTableConfig(tableConfig);
        let outcome: Awaited<ReturnType<CatalogStore["restoreCatalogFromWorkspace"]>>;
        try {
            outcome = await catalogStore.restoreCatalogFromWorkspace(catalogId, {overlay});
        } catch (err) {
            this.failRequest(err);
            return;
        }
        if (!this.isRunning) {
            return;
        }
        if (!outcome.success) {
            this.fail("request_failed", messageOf(outcome.message ?? "the catalog could not be drawn"));
            return;
        }
        const {x, y} = catalogStore.catalogGLData.get(catalogId) ?? {x: [], y: []};
        const rows = catalogStore.catalogCounts.get(catalogId) ?? 0;
        let sources = 0;
        for (let i = 0; i < rows; i++) {
            if (Number.isFinite(x[i]) && Number.isFinite(y[i])) {
                sources++;
            }
        }
        runInAction(() => (this.resultValue = {catalogId, fileId: frame.frameInfo.fileId, xColumn: overlay.xAxis, yColumn: overlay.yAxis, rows, sources}));
        this.end("done");
    }

    get progress(): number {
        if (this.status === "done") {
            return 1;
        }
        const progress = CatalogStore.Instance.catalogProfileStores.get(this.catalogId)?.rows.progress;
        return this.isRunning && typeof progress === "number" && Number.isFinite(progress) ? Math.min(Math.max(progress, 0), 0.99) : 0;
    }

    get result(): CatalogOverlayResult | null {
        return this.resultValue;
    }

    get settings() {
        const {xAxis: xColumn, yAxis: yColumn, system, maxRows} = this.overlay;
        return {catalogId: this.catalogId, fileId: this.frame.frameInfo.fileId, xColumn, yColumn, system, maxRows, filters: this.filters};
    }

    protected onEnd() {
        this.disposers.splice(0).forEach(dispose => dispose());
    }

    cancel() {
        this.end("cancelled");
    }
}

/** The units of a search radius. */
const RADIUS_UNITS = Object.values(RadiusUnits) as string[];

/** Returns whether the browser says that it is offline. */
function isOffline(): boolean {
    return typeof navigator !== "undefined" && navigator.onLine === false;
}

/** Ends a job with the error of an online query. */
function endWithQueryError(job: ScriptingJob, err: unknown, service: string) {
    if (isOffline()) {
        job.fail("offline", `the browser is offline, so it could not reach ${service}`);
        return;
    }
    job.fail("request_failed", `${service}: ${messageOf(err)}`);
}

/** The area of an online search. */
export interface CatalogAreaSettings {
    /** The center, as ICRS right ascension and declination in degrees. Give it, or `objectName`. */
    center?: {ra: number; dec: number} | null;
    /** An object name that SIMBAD resolves to the center. */
    objectName?: string | null;
    radius: number;
    /** "deg", "arcmin" or "arcsec". The default is "deg". */
    radiusUnit?: string;
}

/** The settings of an online catalog query. */
export interface CatalogQuerySettings extends CatalogAreaSettings {
    /** "simbad" or "vizier". */
    database: string;
    /** The largest number of objects of each catalog. The default is 1000. */
    maxObjects?: number;
    /** The VizieR tables to read, such as "I/239/hip_main". VizieR only. */
    tables?: string[];
}

/** The settings of a VizieR table search. */
export interface VizierTableSearchSettings extends CatalogAreaSettings {
    /** The keywords of the tables, such as "2MASS". The default is none. */
    keywords?: string;
}

/**
 * Returns the area of a search, without its center when the center is an object name.
 *
 * @throws A `ScriptingError` when the settings are not valid, or when the browser is offline.
 */
function areaOf(settings: CatalogAreaSettings) {
    if (!settings || typeof settings !== "object") {
        throw new ScriptingError("invalid_settings", "Give the search settings as an object", "settings");
    }
    const center = settings.center ?? null;
    const objectName = typeof settings.objectName === "string" ? settings.objectName.trim() : "";
    if ((center === null) === !objectName) {
        throw new ScriptingError("invalid_settings", "Give either the center or the object name");
    }
    if (center !== null && (typeof center !== "object" || !Number.isFinite(center.ra) || !Number.isFinite(center.dec) || Math.abs(center.dec) > 90)) {
        throw new ScriptingError("invalid_settings", "Give the center as {ra, dec} in degrees", "settings.center");
    }
    const radiusUnit = settings.radiusUnit ?? RadiusUnits.DEGREES;
    if (!RADIUS_UNITS.includes(radiusUnit)) {
        throw new ScriptingError("invalid_settings", `The radius unit must be ${RADIUS_UNITS.join(", ")}`, "settings.radiusUnit");
    }
    if (!Number.isFinite(settings.radius) || settings.radius <= 0) {
        throw new ScriptingError("invalid_settings", "The radius must be a positive number", "settings.radius");
    }
    if (isOffline()) {
        throw new ScriptingError("offline", "The browser is offline");
    }
    return {center: center ? {ra: center.ra, dec: center.dec} : null, objectName: objectName || null, radius: settings.radius, radiusUnit: radiusUnit as RadiusUnits};
}

/**
 * Returns the center of a search in degrees.
 *
 * @throws A `ScriptingError` with the code not_found when SIMBAD does not know the object.
 */
async function centerOf(area: ReturnType<typeof areaOf>, signal: AbortSignal): Promise<{ra: number; dec: number}> {
    if (area.center) {
        return area.center;
    }
    const center = await CatalogApiService.Instance.resolveSimbadObject(area.objectName ?? "", signal);
    if (!center) {
        throw new ScriptingError("not_found", `SIMBAD does not know the object "${area.objectName}"`, "settings.objectName");
    }
    return center;
}

/**
 * A job that queries SIMBAD or VizieR for the objects in a circle, and opens each result as a catalog
 * on an image, without the online query dialog or a catalog widget. Draw a catalog with
 * `startCatalogOverlay`. Cancelling the job aborts its requests, and closes the catalogs that come back
 * after it.
 */
export class CatalogQueryJob extends ScriptingJob {
    @observable private resultValue: {center: {ra: number; dec: number}; catalogs: ScriptingCatalogDescription[]} | null = null;
    /** Aborts the HTTP requests of the job when it ends. */
    private readonly abortController = new AbortController();

    private constructor(
        id: number,
        private readonly frame: FrameStore,
        private readonly area: ReturnType<typeof areaOf>,
        private readonly database: "simbad" | "vizier",
        private readonly maxObjects: number,
        private readonly tables: string[]
    ) {
        super(id, "catalogQuery");
        makeObservable(this);
    }

    /**
     * Starts a query for the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, when the settings are not valid, or when the browser is offline.
     */
    static start(id: number, appStore: AppStore, fileId: number, settings: CatalogQuerySettings): CatalogQueryJob {
        const frame = openFrameOf(appStore, fileId);
        const area = areaOf(settings);
        const database = settings.database;
        if (database !== "simbad" && database !== "vizier") {
            throw new ScriptingError("invalid_settings", "The database must be simbad or vizier", "settings.database");
        }
        const maxObjects = settings.maxObjects ?? 1000;
        if (!Number.isInteger(maxObjects) || maxObjects < 1) {
            throw new ScriptingError("invalid_settings", "maxObjects must be a whole number of at least 1", "settings.maxObjects");
        }
        const tables = settings.tables ?? [];
        if (!Array.isArray(tables) || tables.some(table => typeof table !== "string" || !table.trim())) {
            throw new ScriptingError("invalid_settings", "Give the tables as a list of VizieR table names", "settings.tables");
        }
        if ((database === "vizier") !== tables.length > 0) {
            throw new ScriptingError("invalid_settings", "Give the tables for VizieR, and only for VizieR", "settings.tables");
        }
        const job = new CatalogQueryJob(
            id,
            frame,
            area,
            database,
            maxObjects,
            tables.map(table => table.trim())
        );
        void job.run();
        return job;
    }

    private async run() {
        try {
            const center = await centerOf(this.area, this.abortController.signal);
            if (!this.isRunning) {
                return;
            }
            const source: WorkspaceCatalogQuerySource = {
                type: this.database,
                center: {x: center.ra, y: center.dec},
                system: CatalogSystemType.ICRS,
                radius: this.area.radius,
                radiusUnits: this.area.radiusUnit,
                maxObjects: this.maxObjects
            };
            const service = CatalogApiService.Instance;
            const fileId = this.frame.frameInfo.fileId;
            const catalogIds =
                this.database === "simbad"
                    ? [(await service.loadSimbadCatalog(source, fileId, {isFromScript: true, signal: this.abortController.signal})).fileId].filter((id): id is number => id !== undefined)
                    : await service.loadVizierCatalogs(source, this.tables, fileId, {isFromScript: true, signal: this.abortController.signal});
            if (!this.isRunning) {
                // The job was cancelled while the catalogs came.
                catalogIds.forEach(catalogId => CatalogStore.Instance.close(catalogId));
                return;
            }
            if (AppStore.Instance.getFrame(fileId) !== this.frame) {
                this.fail("image_closed", `image ${fileId} was closed`);
                return;
            }
            runInAction(() => {
                this.resultValue = {center, catalogs: catalogIds.map(catalogId => catalogDescriptionOf(catalogId))};
            });
            this.end("done");
        } catch (err) {
            if (!this.isRunning) {
                return;
            }
            if (err instanceof ScriptingError) {
                this.failWith(err);
            } else {
                endWithQueryError(this, err, this.database === "simbad" ? "SIMBAD" : "VizieR");
            }
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result() {
        return this.resultValue;
    }

    get settings() {
        return {
            fileId: this.frame.frameInfo.fileId,
            database: this.database,
            center: this.area.center,
            objectName: this.area.objectName,
            radius: this.area.radius,
            radiusUnit: this.area.radiusUnit,
            maxObjects: this.maxObjects,
            tables: this.tables
        };
    }

    protected onEnd() {
        this.abortController.abort();
    }

    cancel() {
        this.end("cancelled");
    }
}

/** A job that lists the VizieR tables with sources in a circle, and that match keywords. */
export class VizierTableSearchJob extends ScriptingJob {
    /** Aborts the HTTP requests of the job when it ends. */
    private readonly abortController = new AbortController();
    @observable private resultValue: {center: {ra: number; dec: number}; tables: {name: string; id: string; description: string; coordinateSystem: string}[]} | null = null;

    private constructor(
        id: number,
        private readonly area: ReturnType<typeof areaOf>,
        private readonly keywords: string
    ) {
        super(id, "vizierTableSearch");
        makeObservable(this);
    }

    /**
     * Starts a search.
     *
     * @throws A `ScriptingError` when the settings are not valid, or when the browser is offline.
     */
    static start(id: number, settings: VizierTableSearchSettings): VizierTableSearchJob {
        const area = areaOf(settings);
        if (settings.keywords !== undefined && settings.keywords !== null && typeof settings.keywords !== "string") {
            throw new ScriptingError("invalid_settings", "The keywords must be text", "settings.keywords");
        }
        const job = new VizierTableSearchJob(id, area, (settings.keywords ?? "").trim());
        void job.run();
        return job;
    }

    private async run() {
        try {
            const center = await centerOf(this.area, this.abortController.signal);
            if (!this.isRunning) {
                return;
            }
            const resources = await CatalogApiService.Instance.searchVizierTables({x: String(center.ra), y: String(center.dec)}, this.area.radius, this.area.radiusUnit, this.keywords, this.abortController.signal);
            if (!this.isRunning) {
                return;
            }
            const tables = Array.from(resources.values()).map(resource => ({
                name: resource.table?.name ?? "",
                id: resource.id ?? "",
                description: resource.description ?? resource.table?.description ?? "",
                coordinateSystem: resource.coosys?.system ?? ""
            }));
            runInAction(() => {
                this.resultValue = {center, tables};
            });
            this.end("done");
        } catch (err) {
            if (!this.isRunning) {
                return;
            }
            if (err instanceof ScriptingError) {
                this.failWith(err);
            } else {
                endWithQueryError(this, err, "VizieR");
            }
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result() {
        return this.resultValue;
    }

    get settings() {
        return {center: this.area.center, objectName: this.area.objectName, radius: this.area.radius, radiusUnit: this.area.radiusUnit, keywords: this.keywords};
    }

    protected onEnd() {
        this.abortController.abort();
    }

    cancel() {
        this.end("cancelled");
    }
}
