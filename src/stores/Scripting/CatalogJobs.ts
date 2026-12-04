import {CARTA} from "carta-protobuf";
import {comparer, makeObservable, observable, reaction, runInAction} from "mobx";

import {AngularSizeUnit, CatalogDisplayMode, CatalogOverlay, CatalogPlotType, CatalogSizeUnits, CatalogSystemType, CatalogType, ConnectionStatus} from "enums";
import {type CatalogInfo, type WorkspaceCatalogConfig, type WorkspaceCatalogImageOverlay, type WorkspaceCatalogTableConfig} from "models";
import {AppStore, CATALOG_OVERLAY_SHAPE_VALUES, CatalogProfileStore, CatalogStore, StreamingRowSource} from "stores";
import {type FrameStore} from "stores/Frame";
import {ProtobufProcessing} from "utilities";

import {openFrameOf} from "./AnalysisJobs";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The names of the catalog types, as a script reads them. */
const CATALOG_TYPE_NAMES: Record<CatalogType, string> = {[CatalogType.FILE]: "file", [CatalogType.SIMBAD]: "simbad", [CatalogType.VIZIER]: "vizier"};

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
    catalogFileId: number;
    imageFileId: number | null;
    /** "file", "simbad" or "vizier". */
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

/** The settings of a catalog plot job. */
export interface CatalogPlotSettings {
    /** The columns of the positions. */
    xColumn: string;
    yColumn: string;
    /** The coordinate system of the columns. The default is the system of the catalog. */
    system?: string;
    /** The largest number of rows to draw. The default is the row limit of the catalog. File catalogs only. */
    maxRows?: number;
    /** The filter of each column, with the syntax of the catalog widget, such as "\>5", "1..5" or text. It replaces every filter. The default keeps the filters. */
    filters?: Record<string, string> | null;
}

/**
 * Returns a catalog and its profile.
 *
 * @throws A `ScriptingError` when no catalog has the file ID `catalogFileId`.
 */
export function catalogOf(catalogFileId: number) {
    const catalogStore = CatalogStore.Instance;
    const profileStore = catalogStore.catalogProfileStores.get(catalogFileId);
    if (!profileStore) {
        throw new ScriptingError("unknown_catalog", `There is no catalog with the file ID ${catalogFileId}`);
    }
    return {catalogStore, profileStore, displayStore: catalogStore.getOrCreateCatalogDisplayStore(catalogFileId)};
}

/** Returns what a script reads about a catalog. */
export function catalogDescriptionOf(catalogFileId: number): ScriptingCatalogDescription {
    const {catalogStore, profileStore, displayStore} = catalogOf(catalogFileId);
    const style = displayStore.toConfig();
    const {imageOverlay, ...rest} = style;
    const filters: Record<string, string> = {};
    profileStore.rows.activeQuery.filters.texts.forEach((text, column) => {
        if (text) {
            filters[column] = text;
        }
    });
    return {
        catalogFileId,
        imageFileId: catalogStore.imageIdOf(catalogFileId) ?? null,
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
        overlay: imageOverlay ? {...imageOverlay, numDrawn: catalogStore.catalogCounts.get(catalogFileId) ?? 0} : null,
        style: rest,
        isLoading: profileStore.isLoadingOntoImage || catalogStore.catalogRequests.isPending(catalogFileId)
    };
}

/**
 * Throws when a catalog reads rows, because a new request would replace the request that reads them.
 *
 * @throws A `ScriptingError` when the catalog is busy.
 */
function checkCatalogIdle(catalogFileId: number) {
    const {catalogStore, profileStore} = catalogOf(catalogFileId);
    if (profileStore.isLoadingOntoImage || catalogStore.catalogRequests.isPending(catalogFileId)) {
        throw new ScriptingError("catalog_busy", `Catalog ${catalogFileId} is reading rows`);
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
export function setCatalogStyle(catalogFileId: number, style: WorkspaceCatalogConfig): ScriptingCatalogDescription {
    if (!style || typeof style !== "object") {
        throw new ScriptingError("invalid_settings", "Give the style as an object");
    }
    checkCatalogIdle(catalogFileId);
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
            throw new ScriptingError("invalid_settings", `The ${key} must be one of ${values.join(", ")}`);
        }
    }
    const {catalogStore, displayStore} = catalogOf(catalogFileId);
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
        throw new ScriptingError("invalid_settings", outcome.errors.join("; "));
    }
    if (current.imageOverlay && mappedColumnsOf(current) !== mappedColumnsOf(displayStore.toConfig())) {
        catalogStore.plotImageOverlay(catalogFileId, current.imageOverlay);
    }
    return catalogDescriptionOf(catalogFileId);
}

/**
 * Closes a catalog on the backend and removes it and its overlay.
 *
 * @throws A `ScriptingError` when there is no such catalog, or when the backend does not close it.
 */
export function removeCatalog(catalogFileId: number): void {
    const {catalogStore} = catalogOf(catalogFileId);
    if (!catalogStore.close(catalogFileId)) {
        throw new ScriptingError("request_failed", `The backend did not close catalog ${catalogFileId}`);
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
            throw new ScriptingError("invalid_settings", "Give the catalog as {directory, filename}");
        }
        const job = new CatalogLoadJob(id, frame, {directory: typeof settings.directory === "string" ? settings.directory : "", filename: settings.filename.trim()});
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const backendService = appStore.backendService;
        this.disposeWatch = reaction(
            () => backendService.connectionStatus === ConnectionStatus.ACTIVE,
            isConnected => {
                if (!isConnected) {
                    this.end("failed", "the connection to the backend was lost", "connection_lost");
                }
            },
            {fireImmediately: true}
        );
        if (!this.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.disposeWatch();
            this.disposeWatch = undefined;
            return;
        }
        const {directory, filename} = this.loadSettings;
        try {
            const catalogFileId = await CatalogStore.Instance.open(
                this.frame,
                async fileId => {
                    const ack = await backendService.loadCatalogFile(directory, filename, fileId, StreamingRowSource.INIT_TABLE_ROWS);
                    if (!ack.success || !ack.dataSize) {
                        throw new Error(ack.message || "the backend loaded no catalog");
                    }
                    const catalogInfo: CatalogInfo = {fileId, directory, fileInfo: ack.fileInfo ?? {}, dataSize: ack.dataSize};
                    return new CatalogProfileStore(catalogInfo, (ack.headers ?? []) as CARTA.CatalogHeader[], ProtobufProcessing.processCatalogData(ack.previewData ?? {}), CatalogType.FILE);
                },
                {isShownInWidgets: false}
            );
            if (catalogFileId === undefined) {
                this.end("failed", `image ${this.frame.frameInfo.fileId} was closed`, "image_closed");
                return;
            }
            if (!this.isRunning) {
                // The job was cancelled while the backend read the catalog.
                CatalogStore.Instance.close(catalogFileId);
                return;
            }
            runInAction(() => {
                this.resultValue = catalogDescriptionOf(catalogFileId);
            });
            this.end("done");
        } catch (err) {
            const message = (err instanceof Error ? err.message : String(err ?? "")).trim().replace(/\.$/, "") || "the backend could not load the catalog";
            this.end("failed", message, "request_failed");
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

/**
 * A job that draws a catalog on its image, as the Plot button of the catalog widget does. It applies
 * the filters and the row limit first. The rows are read again from the first, and drawn as they come.
 * The backend cannot stop the rows: cancelling the job only stops waiting for them.
 */
export class CatalogPlotJob extends ScriptingJob {
    @observable private resultValue: ScriptingCatalogDescription | null = null;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        readonly catalogFileId: number,
        private readonly overlay: WorkspaceCatalogImageOverlay,
        private readonly filters: Record<string, string> | null
    ) {
        super(id, "catalogPlot");
        makeObservable(this);
    }

    /**
     * Starts to draw the catalog with the file ID `catalogFileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when there is no such catalog, when it
     *         reads rows, or when the settings are not valid.
     */
    static start(id: number, catalogFileId: number, settings: CatalogPlotSettings): CatalogPlotJob {
        if (AppStore.Instance.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the plot settings as an object");
        }
        checkCatalogIdle(catalogFileId);
        const {catalogStore, profileStore, displayStore} = catalogOf(catalogFileId);
        if (catalogStore.imageIdOf(catalogFileId) === undefined) {
            throw new ScriptingError("image_closed", `The image of catalog ${catalogFileId} is closed`);
        }
        for (const column of [settings.xColumn, settings.yColumn]) {
            if (typeof column !== "string" || column === CatalogOverlay.NONE || !profileStore.catalogControlHeader.has(column)) {
                throw new ScriptingError("invalid_settings", `Catalog ${catalogFileId} has no column "${String(column)}"`);
            }
        }
        const system = settings.system ?? profileStore.catalogCoordinateSystem.system;
        if (!Object.values(CatalogSystemType).includes(system as CatalogSystemType)) {
            throw new ScriptingError("invalid_settings", `The system must be one of ${Object.values(CatalogSystemType).join(", ")}`);
        }
        const maxRows = settings.maxRows ?? (profileStore.isFileBasedCatalog ? profileStore.rows.rowLimit : profileStore.catalogInfo.dataSize);
        if (!Number.isInteger(maxRows) || maxRows < 1) {
            throw new ScriptingError("invalid_settings", "maxRows must be a whole number of at least 1");
        }
        const filters = settings.filters ?? null;
        if (filters !== null) {
            if (typeof filters !== "object" || Array.isArray(filters)) {
                throw new ScriptingError("invalid_settings", "Give the filters as {column: text}");
            }
            for (const [column, text] of Object.entries(filters)) {
                if (!profileStore.catalogControlHeader.has(column) || typeof text !== "string") {
                    throw new ScriptingError("invalid_settings", `The filter of "${column}" must be text, on a column of the catalog`);
                }
            }
        }

        // The position columns are checked as the workspace restore checks them, before anything changes.
        const outcome = displayStore.applyConfig({...displayStore.toConfig(), plotType: CatalogPlotType.ImageOverlay, xAxis: settings.xColumn, yAxis: settings.yColumn, imageOverlay: undefined});
        if (!outcome.success) {
            throw new ScriptingError("invalid_settings", outcome.errors.join("; "));
        }
        const overlay: WorkspaceCatalogImageOverlay = {xAxis: settings.xColumn, yAxis: settings.yColumn, system: system as CatalogSystemType, maxRows};
        const job = new CatalogPlotJob(id, catalogFileId, overlay, filters);
        void job.run();
        return job;
    }

    private async run() {
        const {catalogStore, profileStore} = catalogOf(this.catalogFileId);
        const appStore = AppStore.Instance;
        // The rows stop when the connection is lost, or when a workspace load closes the catalog.
        this.disposeWatch = reaction(
            () => ({
                isConnected: appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
                isLoadingWorkspace: appStore.isLoadingWorkspace,
                isOpen: catalogStore.catalogProfileStores.has(this.catalogFileId) && catalogStore.imageIdOf(this.catalogFileId) !== undefined
            }),
            ({isConnected, isLoadingWorkspace, isOpen}) => {
                if (!isConnected) {
                    this.end("failed", "the connection to the backend was lost", "connection_lost");
                } else if (isLoadingWorkspace) {
                    this.end("failed", "a workspace was loaded", "workspace_loaded");
                } else if (!isOpen) {
                    this.end("failed", `catalog ${this.catalogFileId} or its image was closed`, "catalog_closed");
                }
            },
            {equals: comparer.structural, fireImmediately: true}
        );
        if (!this.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.disposeWatch();
            this.disposeWatch = undefined;
            return;
        }
        profileStore.setCatalogCoordinateSystem(this.overlay.system);
        const tableConfig: WorkspaceCatalogTableConfig = {maxRows: this.overlay.maxRows};
        if (this.filters) {
            const columnSettings: NonNullable<WorkspaceCatalogTableConfig["columnSettings"]> = {};
            profileStore.catalogControlHeader.forEach((_, column) => (columnSettings[column] = {filter: this.filters?.[column] ?? ""}));
            tableConfig.columnSettings = columnSettings;
            // A filter applies only to the columns that the table shows.
            tableConfig.displayedColumns = [...new Set([...profileStore.displayedColumnHeaders.map(header => header.name ?? ""), ...Object.keys(this.filters).filter(column => this.filters?.[column])])];
        }
        profileStore.applyTableConfig(tableConfig);
        let outcome: Awaited<ReturnType<CatalogStore["restoreCatalogFromWorkspace"]>>;
        try {
            outcome = await catalogStore.restoreCatalogFromWorkspace(this.catalogFileId, {overlay: this.overlay});
        } catch (err) {
            this.end("failed", (err instanceof Error ? err.message : String(err ?? "")) || "the catalog could not be drawn", "request_failed");
            return;
        }
        if (!this.isRunning) {
            return;
        }
        if (!catalogStore.catalogProfileStores.has(this.catalogFileId)) {
            this.end("failed", `catalog ${this.catalogFileId} was closed`, "catalog_closed");
        } else if (!outcome.success) {
            this.end("failed", outcome.message ?? "the catalog could not be drawn", "request_failed");
        } else {
            runInAction(() => {
                this.resultValue = catalogDescriptionOf(this.catalogFileId);
            });
            this.end("done");
        }
    }

    get progress(): number {
        if (this.status === "done") {
            return 1;
        }
        const progress = CatalogStore.Instance.catalogProfileStores.get(this.catalogFileId)?.rows.progress;
        return typeof progress === "number" && Number.isFinite(progress) ? Math.min(Math.max(progress, 0), 0.99) : 0;
    }

    get result(): ScriptingCatalogDescription | null {
        return this.resultValue;
    }

    get settings() {
        return {catalogFileId: this.catalogFileId, xColumn: this.overlay.xAxis, yColumn: this.overlay.yAxis, system: this.overlay.system, maxRows: this.overlay.maxRows, filters: this.filters};
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }

    cancel() {
        this.end("cancelled");
    }
}
