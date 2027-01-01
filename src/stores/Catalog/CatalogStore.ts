import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, autorun, computed, makeObservable, observable} from "mobx";

import {CatalogOverlay, CatalogPlotType, CatalogSystemType, CatalogType, WorkspaceItemKind} from "enums";
import {type WorkspaceCatalogImageOverlay, type WorkspaceCatalogSelection, type WorkspaceCatalogTableColumn} from "models";
import {CatalogWebGLService, type StreamedMessage} from "services";
import {AppStore, CatalogDisplayStore, CatalogOnlineQueryProfileStore, type CatalogProfileStore, WidgetsStore} from "stores";
import {CatalogWidgetBindingStore} from "stores/Catalog/CatalogWidgetBindingStore";
import {type FrameStore} from "stores/Frame";
import {WorkspaceIdRegistry} from "stores/Workspace/WorkspaceIdRegistry";
import {CatalogAxisEligibility, type CatalogCoordinateSystem, getDegreesPerCatalogUnit, minMaxArray, PendingRequestTracker, readCatalogTable, type RequestOutcome, setAstCatalogSystem} from "utilities";

type CatalogOverlayCoords = {
    x: Float32Array;
    y: Float32Array;
};

export interface WorkspaceCatalogRestoreOptions {
    overlay?: WorkspaceCatalogImageOverlay;
    selection?: WorkspaceCatalogSelection;
    /** How many rows of the table's query the catalog had loaded when it was saved. */
    loadedRows?: number;
}

/** Whether row restoration was accepted, and how it ended (including an online catalog). */
export interface CatalogRestoreOutcome extends RequestOutcome {
    didStart: boolean;
}

/** The two columns of the drawn overlay. Without a drawn overlay, the columns that the widget has chosen. Undefined when either column is None. */
function getPlottedOverlayColumns(displayStore: CatalogDisplayStore | undefined): [string, string] | undefined {
    const plottedStore = displayStore?.hasPlottedImageOverlay ? displayStore : undefined;
    const xColumn = plottedStore?.plottedImageOverlayXAxis ?? displayStore?.xAxis;
    const yColumn = plottedStore?.plottedImageOverlayYAxis ?? displayStore?.yAxis;
    if (!xColumn || !yColumn || xColumn === CatalogOverlay.NONE || yColumn === CatalogOverlay.NONE) {
        return undefined;
    }
    return [xColumn, yColumn];
}

export class CatalogStore {
    private static staticInstance: CatalogStore;

    public static get Instance() {
        if (!CatalogStore.staticInstance) {
            CatalogStore.staticInstance = new CatalogStore();
        }
        return CatalogStore.staticInstance;
    }

    @observable private _catalogGLData: Map<number, CatalogOverlayCoords> = new Map();
    @observable catalogCounts: Map<number, number> = new Map();
    /** Catalog file IDs held for catalogs that are still loading. */
    private readonly pendingFileIds = observable.set<number>();
    /** The largest file ID that a catalog of the page has or had */
    private lastFileId = 0;
    /** Catalog file ID : the file ID of the image it is overlaid on, in the order catalogs were opened. */
    readonly catalogImageIds = observable.map<number, number>();
    /** Which catalog each table and plot widget shows. */
    public readonly widgetBindings = new CatalogWidgetBindingStore(
        this,
        () => WidgetsStore.Instance,
        message => AppStore.Instance.logStore.addWarning(message, ["catalog"])
    );
    // catalog file Id : catalog Profile store
    @observable catalogProfileStores: Map<number, CatalogProfileStore | CatalogOnlineQueryProfileStore> = new Map();
    // Catalog display state is scoped to the catalog, not to an overlay widget.
    @observable catalogDisplayStores: Map<number, CatalogDisplayStore> = new Map();
    private static readonly CatalogRestoreTimeout = 30_000;
    /**
     * The catalog requests whose rows are still arriving, keyed by catalog file ID.
     *
     * A catalog answers with a run of responses rather than a reply, so whoever asked has to be
     * told when the last one has come, when none is coming, and when another request has taken
     * over. That is the same bookkeeping for any streamed request, so a tracker keeps it rather
     * than this store.
     */
    public readonly catalogRequests = new PendingRequestTracker<number>({
        timeoutMs: CatalogStore.CatalogRestoreTimeout,
        timeoutMessage: "Timed out waiting for catalog data",
        supersededMessage: "The catalog restore was superseded",
        onFailure: catalogFileId => {
            this.catalogProfileStores.get(catalogFileId)?.rows.abandon();
        }
    });

    private constructor() {
        makeObservable(this);
        // Rows for plots are asked for while the table asks for none.
        autorun(() =>
            this.catalogProfileStores.forEach(({extraRows}, catalogFileId) => {
                if (extraRows?.hasWork) {
                    extraRows.next(request => this.sendExtraRequest(catalogFileId, request));
                }
            })
        );
    }

    @computed get catalogGLData() {
        return this._catalogGLData;
    }

    /** Send one catalog request and account for a send that could not start a stream. */
    private sendFilterRequest(catalogFileId: number, filter: CARTA.CatalogFilterRequest.$Properties): number | false {
        const appStore = AppStore.Instance;
        // The catalog's own image, not the one in front: a restore can ask for rows before any
        // image is in front, and a catalog's rows are asked for whichever image is.
        if (!this.frameOf(catalogFileId)) {
            this.catalogRequests.finish(catalogFileId, false, "The catalog request could not be sent");
            return false;
        }

        let requestId: number | false;
        try {
            requestId = appStore.backendService.setCatalogFilterRequest(filter);
        } catch (error) {
            this.catalogRequests.finish(catalogFileId, false, "The catalog request could not be sent");
            throw error;
        }
        if (typeof requestId === "number") {
            this.catalogRequests.attach(catalogFileId, requestId);
            this.catalogProfileStores.get(catalogFileId)?.extraRows?.stopped();
        } else {
            this.catalogRequests.finish(catalogFileId, false, "The catalog request could not be sent");
        }
        return requestId;
    }

    /** Sends a request for rows beside those of the table. Returns its ID, or false. */
    private sendExtraRequest(catalogFileId: number, request: CARTA.CatalogFilterRequest): number | false {
        try {
            return this.frameOf(catalogFileId) ? AppStore.Instance.backendService.setCatalogFilterRequest(request) : false;
        } catch (error) {
            console.error(error);
            return false;
        }
    }

    private clearSelectedRows(profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore, displayStore?: CatalogDisplayStore): void {
        profileStore.setSelectedPointIndices([], false);
        displayStore?.setShowSelectedData(false);
    }

    /** A column-only refresh must not erase the overlay that is already drawn. */
    private shouldPreserveImageOverlayDuringColumnUpdate(profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore, displayStore: CatalogDisplayStore): boolean {
        if (!profileStore.rows.isFetchingColumns || !displayStore.hasPlottedImageOverlay || displayStore.plottedImageOverlaySystem === undefined) {
            return false;
        }
        const {plottedImageOverlayXAxis: xAxis, plottedImageOverlayYAxis: yAxis} = displayStore;
        if (xAxis === CatalogOverlay.NONE || yAxis === CatalogOverlay.NONE) {
            return false;
        }
        const coords = profileStore.get2DCoordinateData(xAxis, yAxis, profileStore.rows.data, displayStore.plottedImageOverlaySystem);
        return Boolean(coords.wcsX && coords.wcsY);
    }

    /** Apply the current table filters, including columns needed by a hidden overlay mapping. */
    @action requestFilteredRows(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        const displayStore = this.getCatalogDisplayStore(catalogFileId);
        if (!profileStore || !displayStore) {
            return;
        }
        const shouldSkipRequest = !profileStore.rows.isFetchingColumns && (profileStore.isLoadingOntoImage || !profileStore.shouldUpdateTableView || !profileStore.hasFilter);
        if (shouldSkipRequest) {
            return;
        }

        this.clearSelectedRows(profileStore, displayStore);
        if (!this.shouldPreserveImageOverlayDuringColumnUpdate(profileStore, displayStore)) {
            this.removeImageOverlay(catalogFileId);
        }
        const request = profileStore.rows.applyFilters(profileStore.getTableFilters(), profileStore.columnIndices);
        // Rows held here have been filtered already.
        if (request) {
            profileStore.updateTableStatus(false);
            this.sendFilterRequest(catalogFileId, request);
        }
    }

    /** Ask again for the rows the table shows, with the columns it now shows. Keep the rows. Keep the overlay when the rows held can still place it. */
    @action requestColumns(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        const displayStore = this.getCatalogDisplayStore(catalogFileId);
        if (!profileStore || !displayStore) {
            return;
        }
        const filters = profileStore.getTableFilters();
        const request = profileStore.rows.fetchColumns(filters, profileStore.columnIndices);
        if (!request) {
            // Rows held here have every column already. A hidden column does not filter the rows,
            // as for a file catalog. So filter the rows again when the shown columns change the
            // applied filters. A filter that the user has not applied yet stays out.
            const applied = profileStore.getAppliedFilters();
            if (!isEqual(applied.configs, profileStore.rows.activeQuery.filters.configs)) {
                this.clearSelectedRows(profileStore, displayStore);
                this.removeImageOverlay(catalogFileId);
                profileStore.rows.applyFilters(applied, profileStore.columnIndices);
            }
            return;
        }
        this.clearSelectedRows(profileStore, displayStore);
        if (!this.shouldPreserveImageOverlayDuringColumnUpdate(profileStore, displayStore)) {
            this.removeImageOverlay(catalogFileId);
        }
        profileStore.updateTableStatus(false);
        this.sendFilterRequest(catalogFileId, request);
    }

    /** Sort the table again after the user changes the sort order. A file catalog asks the backend for its rows again. An online catalog sorts the rows it holds. */
    @action requestSortedRows(catalogFileId: number, columnName: string, sortingType: CARTA.SortingType | null): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        if (!profileStore) {
            return;
        }
        this.clearSelectedRows(profileStore, this.getCatalogDisplayStore(catalogFileId));
        this.removeImageOverlay(catalogFileId);
        const request = profileStore.rows.sortBy(columnName, sortingType);
        if (request) {
            this.sendFilterRequest(catalogFileId, request);
        }
    }

    /**
     * Ask for the next table chunk only when the previous one has finished.
     *
     * A restore still waiting for its rows counts as unfinished too. The restore marks the catalog as
     * loading, so this is only a safeguard: the wait is what the restore itself is held open by, and
     * a request sent while it is open would take over from it and leave it reported as failed.
     */
    @action requestMoreRows(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        const displayStore = this.getCatalogDisplayStore(catalogFileId);
        if (!profileStore || this.catalogRequests.isPending(catalogFileId) || displayStore?.isShowingSelectedData) {
            return;
        }
        const request = profileStore.rows.loadMore(profileStore.columnIndices);
        if (request) {
            this.sendFilterRequest(catalogFileId, request);
        }
    }

    /** Asks again for the rows of the plots after a failure. Otherwise, the plots get their rows by themselves. */
    requestPlotRows(catalogFileId: number): void {
        this.catalogProfileStores.get(catalogFileId)?.extraRows?.retry();
    }

    /** Restore the table's default request while clearing its selection and display mappings. */
    @action resetCatalogRows(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        const displayStore = this.getCatalogDisplayStore(catalogFileId);
        if (!profileStore || !displayStore) {
            return;
        }
        profileStore.resetUserFilters();
        const request = profileStore.rows.reset(profileStore.columnIndices);
        this.clearSelectedRows(profileStore, displayStore);
        this.clearImageCoordsData(catalogFileId);
        if (request) {
            this.sendFilterRequest(catalogFileId, request);
        }
        displayStore.resetMaps();
    }

    /** Accept only the current stream, then update its rows and finish its request. */
    @action handleFilterStream = ({requestId, message: catalogFilter}: StreamedMessage<CARTA.CatalogFilterResponse>): void => {
        const catalogFileId = catalogFilter.fileId;
        if (this.catalogProfileStores.get(catalogFileId)?.extraRows?.accept(catalogFilter, requestId)) {
            return;
        }
        if (!this.catalogRequests.accepts(catalogFileId, requestId)) {
            return;
        }
        if (catalogFilter.outcome?.code) {
            this.catalogRequests.finish(catalogFileId, false, catalogFilter.outcome.message ?? "");
            return;
        }
        this.catalogRequests.noteProgress(catalogFileId);
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        const progress = catalogFilter.progress;
        if (!profileStore) {
            if (progress === 1) {
                this.catalogRequests.finish(catalogFileId, false, "The catalog was closed before restoration completed");
            }
            return;
        }

        const displayStore = this.getCatalogDisplayStore(catalogFileId);
        const isViewUpdate = profileStore.rows.isLoadingForOverlay;
        const overlayColumns = getPlottedOverlayColumns(displayStore);
        const getEligibilityStatus = (columnName: string) => profileStore.getCoordinateEligibility(columnName).status;
        const didHaveUnknownCoordinateFormat = isViewUpdate && Boolean(overlayColumns?.some(columnName => getEligibilityStatus(columnName) === CatalogAxisEligibility.Unknown));
        const catalogData = profileStore.rows.accept(catalogFilter);

        if (isViewUpdate && overlayColumns) {
            const [xColumn, yColumn] = overlayColumns;
            // The overlay already drawn may hold fewer rows than the catalog now has.
            const maxRows = (displayStore?.hasPlottedImageOverlay ? displayStore.plottedImageOverlayMaxRows : undefined) ?? profileStore.rows.rowLimit;
            const frame = this.frameOf(catalogFileId);
            if (frame) {
                // The drawn overlay, not the current widget controls, determines the coordinate
                // system used for incoming rows and for a restored drawing.
                const coordinateSystem =
                    displayStore?.hasPlottedImageOverlay && displayStore.plottedImageOverlaySystem !== undefined
                        ? {...profileStore.catalogCoordinateSystem, system: displayStore.plottedImageOverlaySystem}
                        : profileStore.catalogCoordinateSystem;
                let coords = profileStore.get2DCoordinateData(xColumn, yColumn, catalogData, coordinateSystem.system);
                const isCoordinateFormatSettled = didHaveUnknownCoordinateFormat && overlayColumns.every(columnName => getEligibilityStatus(columnName) === CatalogAxisEligibility.Eligible);
                if (isCoordinateFormatSettled) {
                    // Re-read the accumulated prefix now that the format of a unitless string
                    // column is known; earlier chunks were held as NaN.
                    this.clearImageCoordsData(catalogFileId);
                    coords = profileStore.get2DCoordinateData(xColumn, yColumn, profileStore.rows.data, coordinateSystem.system, catalogFilter.subsetEndIndex);
                }
                const wcs = frame.isValidWcs ? frame.wcsInfo : null;
                if (coords.wcsX && coords.wcsY) {
                    this.convertToImageCoordinate(
                        catalogFileId,
                        coords.wcsX,
                        coords.wcsY,
                        wcs,
                        coords.xHeaderInfo?.units ?? "",
                        coords.yHeaderInfo?.units ?? "",
                        coordinateSystem,
                        isCoordinateFormatSettled ? 0 : catalogFilter.subsetEndIndex,
                        isCoordinateFormatSettled ? 0 : catalogFilter.subsetDataSize,
                        maxRows
                    );
                    displayStore?.setPlottedImageOverlayState(xColumn, yColumn, coordinateSystem.system);
                }
            }
        }
        if (progress === 1) {
            this.catalogRequests.complete(catalogFileId, requestId);
        }
    };

    /** A request failure also ends non-Restore loading, which has no pending wait. */
    failRequest(catalogFileId: number, message: string): void {
        this.catalogRequests.finish(catalogFileId, false, message);
    }

    /** Give up on every catalog request in flight, waited for or not, when a new workspace takes over. */
    interruptRequests(message: string): void {
        this.catalogRequests.failAll(message);
    }

    /** The catalogs whose rows were on their way when the connection was lost. */
    private readonly interruptedCatalogs = new WeakSet<CatalogProfileStore | CatalogOnlineQueryProfileStore>();

    /** A new connection can reuse request IDs from the old one. */
    resetRequests(message: string): void {
        this.catalogProfileStores.forEach(profileStore => {
            const {isFileBasedCatalog, rows, extraRows} = profileStore;
            extraRows?.interrupt();
            if (isFileBasedCatalog && (rows.isLoading || rows.isStreaming || rows.isFetchingColumns)) {
                this.interruptedCatalogs.add(profileStore);
            }
        });
        this.catalogRequests.reset(message);
    }

    /**
     * Asks again for the rows that a lost connection interrupted, after the backend has the catalog again. Each request
     * has the filters, the sorting and the columns, so a catalog that has its rows needs none.
     */
    @action requestInterruptedRows(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        profileStore?.extraRows?.resume();
        if (!profileStore || !this.interruptedCatalogs.delete(profileStore)) {
            return;
        }
        const {rows, columnIndices} = profileStore;
        let request: CARTA.CatalogFilterRequest | undefined | void;
        if (rows.isFetchingColumns) {
            request = rows.fetchColumns(rows.activeQuery.filters, columnIndices);
        } else if (rows.isLoadingForOverlay) {
            request = rows.loadForOverlay();
        } else {
            request = rows.loadMore(columnIndices);
        }
        if (request) {
            this.sendFilterRequest(catalogFileId, request);
        }
    }

    /** Asks for all rows again that a catalog has, and draws its overlay with them, because they are of an earlier file. */
    @action reloadRows(catalogFileId: number): void {
        const profileStore = this.catalogProfileStores.get(catalogFileId);
        if (!profileStore?.isFileBasedCatalog) {
            return;
        }
        this.interruptedCatalogs.delete(profileStore);
        profileStore.setSelectedPointIndices([], false);
        profileStore.extraRows?.clear();
        profileStore.extraRows?.resume();
        const overlay = this.getCatalogDisplayStore(catalogFileId)?.toConfig().imageOverlay;
        void this.restoreCatalogFromWorkspace(catalogFileId, {overlay, loadedRows: profileStore.rows.visibleRowCount});
    }

    /**
     * Open a catalog over an image.
     *
     * The catalog's file ID is held while `load` runs, so a catalog asked for meanwhile is not given
     * the same one, and is let go however loading ends. `load` builds the catalog's rows for that ID,
     * or returns undefined when there is no catalog to open; an error it throws is passed on.
     *
     * @param options - `isShownInWidgets` says whether the catalog widgets show the new catalog, and whether a widget opens when
     * none can show it. The default is true. Scripts open catalogs without widgets.
     * @returns the catalog's file ID, or undefined when there was nothing to open or the image was
     * closed while the catalog loaded.
     */
    async open(frame: FrameStore, load: (fileId: number) => Promise<CatalogProfileStore | CatalogOnlineQueryProfileStore | undefined>, options: {isShownInWidgets?: boolean} = {}): Promise<number | undefined> {
        const fileId = this.reserveFileId();
        try {
            const profileStore = await load(fileId);
            if (!profileStore) {
                return undefined;
            }
            if (AppStore.Instance.getFrame(frame.frameInfo.fileId) !== frame) {
                // The backend holds a file catalog it was asked to load; nothing will show it now.
                if (profileStore.isFileBasedCatalog) {
                    AppStore.Instance.backendService.closeCatalogFile(fileId);
                }
                return undefined;
            }
            this.addLoadedCatalog(fileId, frame, profileStore, options.isShownInWidgets !== false);
            return fileId;
        } finally {
            this.releaseFileId(fileId);
        }
    }

    /**
     * Opens a table that a script made, or that a workspace holds, as a catalog. No file or server is needed.
     *
     * @returns the file ID of the catalog, or undefined when the image was closed.
     * @throws A `CatalogTableError` when the table is not valid.
     */
    openTable(frame: FrameStore, name: string, columns: readonly WorkspaceCatalogTableColumn[], options: {system?: CatalogSystemType; isShownInWidgets?: boolean} = {}): Promise<number | undefined> {
        const {headers, data, size} = readCatalogTable(columns);
        return this.open(
            frame,
            async fileId => {
                const fileInfo = {name, type: CARTA.CatalogFileType.VOTable, description: "Table from a script"};
                const profileStore = new CatalogOnlineQueryProfileStore({fileId, fileInfo, dataSize: size, directory: ""}, headers, data, CatalogType.TABLE);
                if (options.system) {
                    profileStore.setCatalogCoordinateSystem(options.system);
                }
                return profileStore;
            },
            {isShownInWidgets: options.isShownInWidgets}
        );
    }

    /** Everything that has to hold once a catalog exists, in the order it has to be set up. */
    @action private addLoadedCatalog(fileId: number, frame: FrameStore, profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore, isShownInWidgets: boolean): void {
        const imageFileId = frame.frameInfo.fileId;
        const isFirstOnImage = !this.catalogsOn(imageFileId).length;
        this.lastFileId = Math.max(this.lastFileId, fileId);
        this.catalogImageIds.set(fileId, imageFileId);
        this.addCatalog(fileId, profileStore.catalogInfo.dataSize);
        this.getOrCreateCatalogDisplayStore(fileId);
        this.catalogProfileStores.set(fileId, profileStore);
        this.widgetBindings.validateColumns(fileId);
        if (isShownInWidgets) {
            this.widgetBindings.catalogOpened(fileId, isFirstOnImage);
        }
    }

    /** Each catalog has its own file ID as long as the page is open, so that a script never finds another catalog with an ID that it knows. */
    @action private reserveFileId(): number {
        let fileId = this.lastFileId + 1;
        while (this.pendingFileIds.has(fileId) || this.catalogProfileStores.has(fileId)) {
            fileId += 1;
        }
        this.pendingFileIds.add(fileId);
        return fileId;
    }

    @action private releaseFileId(fileId: number): void {
        this.pendingFileIds.delete(fileId);
    }

    /** Releases the file IDs of the catalogs being opened, for requests that will get no answer. */
    @action forgetPendingOpens(): void {
        this.pendingFileIds.clear();
    }

    /** Whether a catalog is being opened: its file ID is held, but it is not in the session yet. */
    @computed get isOpeningCatalog(): boolean {
        return this.pendingFileIds.size > 0;
    }

    @action addCatalog(fileId: number, size: number) {
        // A catalog is given the ID a workspace will know it by as soon as it is opened, so that
        // saving only has to read it back.
        WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, fileId);
        this.catalogGLData.set(fileId, {
            x: new Float32Array(size),
            y: new Float32Array(size)
        });
        this.catalogCounts.set(fileId, 0);
    }

    @action convertToImageCoordinate(
        fileId: number,
        xData: Array<number>,
        yData: Array<number>,
        wcsInfo: AST.FrameSet | null,
        xUnit: string,
        yUnit: string,
        catalogCoordinateSystem: CatalogCoordinateSystem,
        subsetEndIndex: number,
        subsetDataSize: number,
        maxRows?: number
    ) {
        const catalog = this.catalogGLData.get(fileId);
        if (catalog && xData && yData) {
            const startIndex = Math.max(0, subsetEndIndex - subsetDataSize);
            const rowLimit = maxRows === undefined ? xData.length : Math.max(0, maxRows - startIndex);
            const plottedXData = xData.slice(0, rowLimit);
            const plottedYData = yData.slice(0, rowLimit);
            if (!plottedXData.length) {
                return;
            }
            const position = new Float32Array(plottedXData.length * 2);
            let xImageCoords: ArrayLike<number> = plottedXData;
            let yImageCoords: ArrayLike<number> = plottedYData;
            let pixelOffset = 0;
            switch (catalogCoordinateSystem.system) {
                case CatalogSystemType.Pixel0:
                    break;
                case CatalogSystemType.Pixel1:
                    pixelOffset = -1;
                    break;
                default:
                    const pixelData = CatalogStore.transformCatalogData(plottedXData, plottedYData, wcsInfo, xUnit, yUnit, catalogCoordinateSystem);
                    xImageCoords = pixelData.xImageCoords;
                    yImageCoords = pixelData.yImageCoords;
                    break;
            }
            for (let i = 0; i < xImageCoords.length; i++) {
                const x = xImageCoords[i] + pixelOffset;
                const y = yImageCoords[i] + pixelOffset;
                catalog.x[startIndex + i] = x;
                catalog.y[startIndex + i] = y;
                position[i * 2] = x;
                position[i * 2 + 1] = y;
            }
            // The highest row written, not a running total: a batch that arrives twice, or a
            // re-request that starts again from a row already drawn, must not inflate the count
            // into vertices the GL layer was never given.
            this.catalogCounts.set(fileId, Math.max(this.catalogCounts.get(fileId) ?? 0, startIndex + plottedXData.length));
            CatalogWebGLService.Instance.updatePositionArray(fileId, position, startIndex * 2);
        }
    }

    /**
     * Take a catalog's overlay off its image until it is plotted again. Unlike clearing its positions
     * to redraw them, this also stops it being recorded as drawn, which a Workspace would otherwise
     * save and a restore draw again.
     */
    @action private removeImageOverlay(catalogFileId: number): void {
        this.clearImageCoordsData(catalogFileId);
        this.getCatalogDisplayStore(catalogFileId)?.clearPlottedImageOverlayState();
    }

    @action clearImageCoordsData(fileId: number) {
        const catalog = this.catalogGLData.get(fileId);
        if (catalog) {
            catalog.x = new Float32Array(catalog.x.length);
            catalog.y = new Float32Array(catalog.y.length);
            const position = new Float32Array(catalog.x.length * 2);
            this.catalogCounts.set(fileId, 0);
            CatalogWebGLService.Instance.updatePositionArray(fileId, position, 0);
        }
    }

    /**
     * Close a catalog. Each widget that shows it moves to another catalog of the same image. If there
     * is none, the widget moves to a catalog of the image in front, or shows none. Nothing is closed
     * when the backend cannot be told.
     *
     * @returns whether the catalog was closed.
     */
    @action close(fileId: number): boolean {
        if (fileId < 0 || !AppStore.Instance.backendService.closeCatalogFile(fileId)) {
            return false;
        }
        // Widgets move while the catalog still names its image.
        this.widgetBindings.catalogClosed(fileId);
        // End the request of the catalog. This also forgets its ID. A response that arrives after this
        // file ID goes to the next catalog is then ignored.
        this.catalogRequests.finish(fileId, false, "The catalog was closed before restoration completed");
        this.removeCatalogDisplayStore(fileId);
        WorkspaceIdRegistry.Instance.release(WorkspaceItemKind.Catalog, fileId);
        this.catalogGLData.delete(fileId);
        CatalogWebGLService.Instance.clearTexture(fileId);
        this.catalogImageIds.delete(fileId);
        this.catalogProfileStores.get(fileId)?.extraRows?.clear();
        this.catalogProfileStores.delete(fileId);
        return true;
    }

    @action resetActiveCatalogFile(imageFileId: number) {
        this.widgetBindings.activeImageChanged(imageFileId);
    }

    /** The file ID of the image a catalog is overlaid on. */
    imageIdOf(catalogFileId: number): number | undefined {
        return this.catalogImageIds.get(catalogFileId);
    }

    /** The image a catalog is overlaid on, while that image is open. */
    frameOf(catalogFileId: number): FrameStore | undefined {
        const imageFileId = this.imageIdOf(catalogFileId);
        return imageFileId === undefined ? undefined : (AppStore.Instance.getFrame(imageFileId) ?? undefined);
    }

    /** The catalogs overlaid on one image, in the order they were opened. */
    catalogsOn(imageFileId: number): number[] {
        const catalogFileIds: number[] = [];
        this.catalogImageIds.forEach((catalogImageFileId, catalogFileId) => {
            if (catalogImageFileId === imageFileId) {
                catalogFileIds.push(catalogFileId);
            }
        });
        return catalogFileIds;
    }

    /** Close every catalog overlaid on an image that is being closed. */
    @action closeCatalogsOn(imageFileId: number) {
        this.catalogsOn(imageFileId).forEach(catalogFileId => this.close(catalogFileId));
        // A catalog the backend could not close must not be taken for one on the next image given this file ID.
        this.catalogsOn(imageFileId).forEach(catalogFileId => this.catalogImageIds.delete(catalogFileId));
    }

    @computed get activeCatalogFiles() {
        const activeFrame = AppStore.Instance.activeFrame;
        if (activeFrame) {
            return this.visibleCatalogFiles.get(activeFrame) ?? [];
        } else {
            return [];
        }
    }

    @computed get visibleCatalogFiles(): Map<FrameStore, number[]> {
        const appStore = AppStore.Instance;
        const visibleCatalogMap = new Map<FrameStore, number[]>();

        /// TODO: this should be cleaned up a bit
        for (const frame of appStore.imageViewConfigStore.visibleFrames) {
            const imageId = frame.frameInfo.fileId;
            let associatedCatalogIds = this.catalogsOn(imageId);
            frame.spatialSiblings?.forEach(frame => {
                const catalogs = this.catalogsOn(frame.frameInfo.fileId);
                associatedCatalogIds = [...new Set(([] as number[]).concat(...[associatedCatalogIds, catalogs]))].filter(catalogFileId => {
                    return this.catalogGLData.has(catalogFileId);
                });
            });
            visibleCatalogMap.set(
                frame,
                associatedCatalogIds.sort((a, b) => a - b)
            );
        }
        return visibleCatalogMap;
    }

    /** Whether a catalog that a shown image draws still loads rows. All the rows that it holds are drawn. */
    @computed get isLoadingShownCatalog(): boolean {
        return Array.from(this.visibleCatalogFiles.values()).some(fileIds => fileIds.some(fileId => this.catalogProfileStores.get(fileId)?.isLoadingOntoImage));
    }

    /**
     * The catalogs whose rows are still arriving, named as the user sees them.
     *
     * A catalog holds only part of its rows while a request is in flight, and each column is
     * allocated to the full requested size with the rows that have not arrived left empty, so what
     * is read off it in that state describes neither what was asked for nor what is there.
     */
    @computed get streamingCatalogNames(): string[] {
        const names: string[] = [];
        this.catalogProfileStores.forEach(profileStore => {
            if (profileStore.isLoadingOntoImage) {
                names.push(profileStore.catalogInfo.fileInfo.name || `catalog ${profileStore.catalogInfo.fileId}`);
            }
        });
        return names;
    }

    getCatalogFileNames(fileIds: Array<number>) {
        const fileList = new Map<number, string>();
        fileIds.forEach(catalogFileId => {
            const catalogProfileStore = this.catalogProfileStores.get(catalogFileId);
            if (catalogProfileStore) {
                const catalogFile = catalogProfileStore.catalogInfo;
                if (catalogFile.fileInfo.name) {
                    fileList.set(catalogFile.fileId, catalogFile.fileInfo.name);
                }
            }
        });
        return fileList;
    }

    /**
     * Draw a catalog over the image it is associated with, from the columns its display config
     * names as the position axes. When a saved overlay is given, use its columns and coordinate
     * system instead.
     *
     * @returns whether the overlay could be drawn.
     */
    @action plotImageOverlay(catalogFileId: number, overlay?: WorkspaceCatalogImageOverlay): boolean {
        const profileStore = this.catalogProfileStores.get(catalogFileId);

        if (!profileStore) {
            return false;
        }
        const displayStore = this.getOrCreateCatalogDisplayStore(catalogFileId);
        const {xAxis, yAxis} = overlay ?? displayStore;
        if (!overlay && displayStore.catalogPlotType !== CatalogPlotType.ImageOverlay) {
            return false;
        }
        if (xAxis === CatalogOverlay.NONE || yAxis === CatalogOverlay.NONE) {
            return false;
        }
        // A restored overlay names the system it was drawn in, which the coordinate control may
        // since have been moved on from. The equinox and epoch stay the catalog's own.
        const coordinateSystem = overlay?.system === undefined ? profileStore.catalogCoordinateSystem : {...profileStore.catalogCoordinateSystem, system: overlay.system};
        const system = coordinateSystem.system;
        const maxRows = this.getOverlayMaxRows(profileStore, overlay?.maxRows);

        // A saved config can map columns that this catalog does not display by default, and the
        // rows still to be streamed would arrive without them. A column the rows already held were
        // read without would start at the next row asked for, against the wrong sources, so those
        // rows are asked for again from the first.
        const shouldReloadRows =
            profileStore.rows.canLoadMore &&
            profileStore.ensureColumnsRequested([xAxis, yAxis, displayStore.sizeMapColumn, displayStore.sizeMinorMapColumn, displayStore.colorMapColumn, displayStore.orientationMapColumn]) &&
            profileStore.rows.visibleRowCount > 0;
        const frame = this.frameOf(catalogFileId);
        let isPlotted = !!frame;
        if (frame) {
            displayStore.setPlottedImageOverlayState(xAxis, yAxis, system, maxRows);
            this.clearImageCoordsData(catalogFileId);
            // Rows asked for again are drawn as they arrive.
            const imageCoords = shouldReloadRows ? undefined : profileStore.get2DCoordinateData(xAxis, yAxis, profileStore.rows.data, system);
            const wcs = frame.isValidWcs ? frame.wcsInfo : null;
            if (imageCoords?.wcsX && imageCoords.wcsY) {
                this.convertToImageCoordinate(catalogFileId, imageCoords.wcsX, imageCoords.wcsY, wcs, imageCoords.xHeaderInfo?.units ?? "", imageCoords.yHeaderInfo?.units ?? "", coordinateSystem, 0, 0, maxRows);
            } else if (!profileStore.rows.canLoadMore) {
                // The rows this catalog holds are all the rows there are, and the columns the
                // overlay maps hold no coordinates among them -- a saved overlay whose columns a
                // re-run query no longer returns, for instance. Nothing later will change that, so
                // the catalog is not left marked as carrying an overlay with no points in it.
                displayStore.clearPlottedImageOverlayState();
                isPlotted = false;
            }
            profileStore.setSelectedPointIndices(profileStore.selectedPointIndices, false);
        }
        const request = profileStore.rows.loadForOverlay(shouldReloadRows);
        if (request) {
            this.sendFilterRequest(catalogFileId, request);
        }
        // An overlay with no image left to draw on, or nothing to draw on it, has not been drawn,
        // however far the rest got.
        return isPlotted;
    }

    /**
     * Bring a catalog back to the rows a workspace saved, once its display config has been applied,
     * and draw the overlay it was saved with.
     *
     * A file-based catalog opens with a preview of its first rows, read before the saved filters,
     * sorting and columns existed. The preview is dropped and the catalog is asked for again from
     * its first row, so that neither the table nor the overlay is left holding preview rows the
     * saved query would not have selected. The overlay is set up before the request goes out,
     * because each batch of rows is drawn as it arrives.
     *
     * Starts the request before returning, so Restore can start every catalog before awaiting any
     * result. An already-loaded online catalog completes without another backend request.
     */
    @action restoreCatalogFromWorkspace(catalogFileId: number, options: WorkspaceCatalogRestoreOptions = {}): Promise<CatalogRestoreOutcome> {
        const completion = this.catalogRequests.start(catalogFileId);
        let didStart = false;
        try {
            didStart = this.startCatalogRestoreRows(catalogFileId, options);
        } catch (error) {
            console.error(error);
            if (this.catalogRequests.isPending(catalogFileId)) {
                this.catalogRequests.finish(catalogFileId, false, "The catalog restoration failed");
            }
        }
        return completion.then(outcome => ({...outcome, didStart}));
    }

    private startCatalogRestoreRows(catalogFileId: number, options: WorkspaceCatalogRestoreOptions): boolean {
        const {overlay, selection, loadedRows} = options;

        const profileStore = this.catalogProfileStores.get(catalogFileId);
        if (!profileStore) {
            this.catalogRequests.finish(catalogFileId, false, "The catalog is not loaded");
            return false;
        }

        // An online catalog holds all of its rows already, and applying its display config has just
        // filtered and sorted them in place, so there is nothing to ask the backend for.
        if (!profileStore.isFileBasedCatalog) {
            const isSuccess = overlay ? this.plotImageOverlay(catalogFileId, overlay) : true;
            this.catalogRequests.finish(catalogFileId, isSuccess, isSuccess ? undefined : "The online catalog overlay could not be drawn");
            return isSuccess;
        }

        const displayStore = this.getOrCreateCatalogDisplayStore(catalogFileId);
        const frame = this.frameOf(catalogFileId);
        if (overlay && (overlay.xAxis === CatalogOverlay.NONE || overlay.yAxis === CatalogOverlay.NONE || !frame)) {
            this.catalogRequests.finish(catalogFileId, false, "The saved overlay has no usable image or position axes");
            return false;
        }

        // Rows that stream in only carry the columns that were asked for, so a column the overlay is
        // drawn from, or the display config maps, has to be requested even when the table does not
        // show it. Mapped columns are asked for without a saved overlay too, since the rows restored
        // here would otherwise lack them when an overlay is drawn later.
        const overlayAxes = overlay ? [overlay.xAxis, overlay.yAxis] : [];
        profileStore.ensureColumnsRequested([...overlayAxes, displayStore.sizeMapColumn, displayStore.sizeMinorMapColumn, displayStore.colorMapColumn, displayStore.orientationMapColumn]);
        if (overlay) {
            displayStore.setPlottedImageOverlayState(overlay.xAxis, overlay.yAxis, overlay.system, this.getOverlayMaxRows(profileStore, overlay.maxRows));
            this.clearImageCoordsData(catalogFileId);
        }

        // The columns that the fingerprint of the selection is taken over, which the table may not show.
        const selectionColumnIndices = (selection?.columns ?? []).map(columnName => profileStore.catalogControlHeader.get(columnName)?.columnIndex).filter((columnIndex): columnIndex is number => columnIndex !== undefined);
        const rowLimit = profileStore.rows.rowLimit;
        let minRows = 0;
        if (selection) {
            // Load the rows up to the last selected row, so that the selection can be restored.
            const selectedRows = selection.rowRanges.reduce((most, range) => (Number.isInteger(range?.[1]) ? Math.max(most, range[1] + 1) : most), 0);
            // A plot can select rows that the table had not read. The table does not need them now either.
            if (loadedRows === undefined || selectedRows <= loadedRows) {
                minRows = Math.max(minRows, Math.min(profileStore.catalogInfo.dataSize, selectedRows));
            }
        }
        if (typeof loadedRows === "number" && Number.isFinite(loadedRows)) {
            // The rows it was scrolled to, not only the table's first chunk. The table limit still bounds them.
            minRows = Math.max(minRows, Math.min(rowLimit, profileStore.catalogInfo.dataSize, Math.max(0, Math.floor(loadedRows))));
        }
        if (overlay) {
            // The table limit controls the number of visible rows, but the overlay may need more
            // rows from the same filtered/sorted result.
            minRows = Math.max(minRows, this.getOverlayMaxRows(profileStore, overlay.maxRows));
        }
        // Only a file catalog gets this far, and only its streaming rows are restored this way.
        const request = (profileStore as CatalogProfileStore).rows.restore({
            columnIndices: [...new Set([...profileStore.columnIndices, ...selectionColumnIndices])],
            minRows,
            isForOverlay: !!overlay
        });
        const requestId = this.sendFilterRequest(catalogFileId, request);
        if (requestId === false) {
            return false;
        }
        return true;
    }

    private getOverlayMaxRows(profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore, maxRows: number | undefined): number {
        const requestedRows = maxRows ?? profileStore.rows.rowLimit;
        return Number.isFinite(requestedRows) ? Math.max(0, Math.min(profileStore.catalogInfo.dataSize, requestedRows)) : 0;
    }

    /** The display store of a catalog, or undefined when the catalog has none. */
    getCatalogDisplayStore(fileId: number): CatalogDisplayStore | undefined {
        return this.catalogDisplayStores.get(fileId);
    }

    /** Releases the display store of a catalog that is being closed. */
    @action removeCatalogDisplayStore(fileId: number) {
        this.catalogDisplayStores.get(fileId)?.dispose();
        this.catalogDisplayStores.delete(fileId);
    }

    /** As {@link getCatalogDisplayStore}, but creates the display store when the catalog has none. */
    @action getOrCreateCatalogDisplayStore(fileId: number): CatalogDisplayStore {
        let displayStore = this.catalogDisplayStores.get(fileId);
        if (!displayStore) {
            displayStore = new CatalogDisplayStore(fileId);
            this.catalogDisplayStores.set(fileId, displayStore);
        }
        return displayStore;
    }

    /** Radians per unit of the column's declared units, for AST. Unknown units are degrees. */
    private static getFractionFromUnit(unit: string): number {
        return (getDegreesPerCatalogUnit(unit) * Math.PI) / 180.0;
    }

    private static transformCatalogData(
        xWcsData: Array<number>,
        yWcsData: Array<number>,
        wcsInfo: AST.FrameSet | null,
        xUnit: string,
        yUnit: string,
        catalogCoordinateSystem: CatalogCoordinateSystem
    ): {xImageCoords: Float64Array; yImageCoords: Float64Array} {
        if (xWcsData?.length === yWcsData?.length && xWcsData?.length > 0) {
            const overlay = AppStore.Instance.overlaySettings;
            const N = xWcsData.length;

            const xFraction = CatalogStore.getFractionFromUnit(xUnit);
            const yFraction = CatalogStore.getFractionFromUnit(yUnit);

            if (!wcsInfo) {
                return {xImageCoords: new Float64Array(N).fill(NaN), yImageCoords: new Float64Array(N).fill(NaN)};
            }

            const wcsCopy = AST.copy(wcsInfo);
            if (overlay.isImgCoordinates) {
                AST.setI(wcsCopy, "Current", 2);
            }

            setAstCatalogSystem(wcsCopy, catalogCoordinateSystem);

            const xWCSValues = new Float64Array(N);
            const yWCSValues = new Float64Array(N);

            for (let i = 0; i < N; i++) {
                xWCSValues[i] = xWcsData[i] * xFraction;
                yWCSValues[i] = yWcsData[i] * yFraction;
            }

            const results = AST.transformPointArrays(wcsCopy, xWCSValues, yWCSValues, false);
            AST.deleteObject(wcsCopy);
            return {xImageCoords: results.x, yImageCoords: results.y};
        }
        return {xImageCoords: new Float64Array(0), yImageCoords: new Float64Array(0)};
    }

    getFrameMinMaxPoints(frameId: number): {minX: number; maxX: number; minY: number; maxY: number} {
        const minMax = {minX: Number.MAX_VALUE, maxX: -Number.MAX_VALUE, minY: Number.MAX_VALUE, maxY: -Number.MAX_VALUE};
        this.catalogsOn(frameId).forEach(catalogId => {
            const coords = this.catalogGLData.get(catalogId);
            const count = this.catalogCounts.get(catalogId);
            if (coords?.x && coords?.y) {
                const minMaxX = minMaxArray(coords.x.slice(0, count));
                const minMaxY = minMaxArray(coords.y.slice(0, count));
                if (minMaxX.minVal < minMax.minX) {
                    minMax.minX = minMaxX.minVal;
                }

                if (minMaxX.maxVal > minMax.maxX) {
                    minMax.maxX = minMaxX.maxVal;
                }

                if (minMaxY.minVal < minMax.minY) {
                    minMax.minY = minMaxY.minVal;
                }

                if (minMaxY.maxVal > minMax.maxY) {
                    minMax.maxY = minMaxY.maxVal;
                }
            }
        });
        return minMax;
    }
}
