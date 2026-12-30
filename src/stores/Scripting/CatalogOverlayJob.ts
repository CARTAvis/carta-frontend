import {comparer, makeObservable, observable, reaction, runInAction} from "mobx";
import tinycolor from "tinycolor2";

import {CatalogOverlay, CatalogOverlayShape, CatalogPlotType} from "enums";
import {type AppStore, type CatalogDisplayStore, type CatalogOnlineQueryProfileStore, type CatalogProfileStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {CatalogAxisEligibility} from "utilities";

import {watchJobImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The settings of a job that draws a catalog. A setting that is left out keeps the value that the catalog has. */
export interface CatalogOverlaySettings {
    /** The column of the x coordinate, such as "RA". CARTA chooses the columns when the catalog opens, if it can. */
    xColumn?: string;
    /** The column of the y coordinate, such as "DEC". */
    yColumn?: string;
    /** A CSS color, such as "yellow" or "#ff0000". */
    color?: string;
    /** The size of the markers, in screen pixels unless the size unit of the catalog was changed. */
    size?: number;
    shape?: CatalogOverlayShape;
}

/** The settings that a catalog job used, after the defaults are filled in. */
export interface CatalogOverlayRequest {
    catalogId: number;
    /** The file ID of the image that the catalog is drawn on. */
    fileId: number;
    xColumn: string;
    yColumn: string;
}

/** What a catalog job drew. */
export interface CatalogOverlayResult extends CatalogOverlayRequest {
    /** How many rows of the catalog were read. */
    rows: number;
    /** How many of the rows have a position in the image coordinates. It can be outside the image. */
    sources: number;
}

export type ProfileStore = CatalogProfileStore | CatalogOnlineQueryProfileStore;

/** Returns the open catalog with the ID `catalogId` and its image, or throws a `ScriptingError`. */
export function openCatalogOf(appStore: AppStore, catalogId: number): {profileStore: ProfileStore; frame: FrameStore} {
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    const profileStore = appStore.catalogStore.catalogProfileStores.get(catalogId);
    const frame = appStore.catalogStore.frameOf(catalogId);
    if (!profileStore || !frame) {
        throw new ScriptingError("catalog_not_open", `No catalog with the ID ${catalogId} is open`);
    }
    return {profileStore, frame};
}

/** Throws a `ScriptingError` when the rows of a catalog are still loading. */
export function checkRowsLoaded(profileStore: ProfileStore) {
    if (profileStore.isLoadingOntoImage) {
        throw new ScriptingError("catalog_busy", `The rows of catalog ${profileStore.catalogFileId} are still loading. Try again when they have arrived`);
    }
}

/** Returns the coordinate columns of a catalog, or throws a `ScriptingError` when one cannot be used. */
function columnsOf(profileStore: ProfileStore, displayStore: CatalogDisplayStore, settings: CatalogOverlaySettings): {xColumn: string; yColumn: string} {
    // The axes of another plot type are not coordinates.
    const isOverlay = displayStore.catalogPlotType === CatalogPlotType.ImageOverlay;
    const xColumn = settings.xColumn ?? (isOverlay ? displayStore.xAxis : CatalogOverlay.NONE);
    const yColumn = settings.yColumn ?? (isOverlay ? displayStore.yAxis : CatalogOverlay.NONE);
    const columns = Array.from(profileStore.catalogControlHeader.keys());
    if (xColumn === CatalogOverlay.NONE || yColumn === CatalogOverlay.NONE) {
        throw new ScriptingError("invalid_settings", `CARTA could not choose the coordinate columns. Give xColumn and yColumn, from: ${columns.join(", ")}`);
    }
    for (const column of [xColumn, yColumn]) {
        if (!columns.includes(column)) {
            throw new ScriptingError("invalid_settings", `The catalog has no column "${column}". Its columns are: ${columns.join(", ")}`);
        }
        if (profileStore.getCoordinateEligibility(column).status === CatalogAxisEligibility.Ineligible) {
            throw new ScriptingError("invalid_settings", `The column "${column}" does not hold coordinates`);
        }
    }
    return {xColumn, yColumn};
}

function checkStyle(displayStore: CatalogDisplayStore, {color, size, shape}: CatalogOverlaySettings) {
    if (color !== undefined && !tinycolor(color).isValid()) {
        throw new ScriptingError("invalid_settings", `"${color}" is not a color`);
    }
    const {minOverlaySize, maxOverlaySize} = displayStore;
    if (size !== undefined && !(Number.isFinite(size) && size >= minOverlaySize && size <= maxOverlaySize)) {
        throw new ScriptingError("invalid_settings", `The size must be from ${minOverlaySize} to ${maxOverlaySize}`);
    }
    if (shape !== undefined && CatalogOverlayShape[shape] === undefined) {
        throw new ScriptingError("invalid_settings", `There is no marker shape ${shape}`);
    }
}

/** A job that draws an open catalog on its image. It ends when all rows have arrived. It needs no catalog widget. */
export class CatalogOverlayJob extends ScriptingJob {
    @observable.ref private resultValue: CatalogOverlayResult | null = null;
    @observable private rowsProgress = 0;
    private readonly disposers: (() => void)[] = [];

    private constructor(
        id: number,
        private readonly request: CatalogOverlayRequest
    ) {
        super(id, "catalogOverlay");
        makeObservable(this);
    }

    /**
     * Starts a job that draws a catalog.
     *
     * @throws A `ScriptingError` when the catalog is not open, when its rows are still loading, or
     *         when the settings are not valid. Then the display of the catalog has not changed.
     */
    static start(id: number, appStore: AppStore, catalogId: number, settings: CatalogOverlaySettings = {}): CatalogOverlayJob {
        const catalogStore = appStore.catalogStore;
        const {profileStore, frame} = openCatalogOf(appStore, catalogId);
        checkRowsLoaded(profileStore);
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(catalogId);
        const columns = columnsOf(profileStore, displayStore, settings ?? {});
        checkStyle(displayStore, settings ?? {});

        const job = new CatalogOverlayJob(id, {catalogId, fileId: frame.frameInfo.fileId, ...columns});
        const isDrawn = runInAction(() => {
            displayStore.setCatalogPlotType(CatalogPlotType.ImageOverlay);
            displayStore.setxAxis(columns.xColumn);
            displayStore.setyAxis(columns.yColumn);
            if (settings?.color !== undefined) {
                displayStore.setCatalogColor(tinycolor(settings.color).toHexString());
            }
            if (settings?.size !== undefined) {
                displayStore.setCatalogSize(settings.size);
            }
            if (settings?.shape !== undefined) {
                displayStore.setCatalogShape(settings.shape);
            }
            return catalogStore.plotImageOverlay(catalogId);
        });
        if (!isDrawn) {
            job.end("failed", `the columns "${columns.xColumn}" and "${columns.yColumn}" hold no coordinates`, "invalid_settings");
            return job;
        }
        job.disposers.push(watchJobImage(job, appStore, frame));
        job.disposers.push(
            reaction(
                () => ({
                    isOpen: catalogStore.catalogProfileStores.get(catalogId) === profileStore,
                    isLoading: profileStore.isLoadingOntoImage,
                    progress: profileStore.rows.progress ?? 0,
                    isDrawn: displayStore.hasPlottedImageOverlay
                }),
                state => job.handleRows(appStore, profileStore, state),
                {equals: comparer.structural, fireImmediately: true}
            )
        );
        if (!job.isRunning) {
            // The job ended while the watches were made, so the clean-up did not see them all.
            job.onEnd();
        }
        return job;
    }

    private handleRows(appStore: AppStore, profileStore: ProfileStore, {isOpen, isLoading, progress, isDrawn}: {isOpen: boolean; isLoading: boolean; progress: number; isDrawn: boolean}) {
        if (!this.isRunning) {
            return;
        }
        if (!isOpen) {
            this.end("failed", "the catalog was closed", "catalog_closed");
        } else if (!isDrawn) {
            this.end("failed", "the catalog was taken off the image, such as by a new filter or sort order", "catalog_changed");
        } else if (isLoading) {
            runInAction(() => (this.rowsProgress = progress));
        } else if (profileStore.rows.canLoadMore) {
            this.end("failed", "not all rows of the catalog arrived");
        } else {
            const {catalogId} = this.request;
            const rows = appStore.catalogStore.catalogCounts.get(catalogId) ?? 0;
            const {x, y} = appStore.catalogStore.catalogGLData.get(catalogId) ?? {x: [], y: []};
            let sources = 0;
            for (let i = 0; i < rows; i++) {
                if (Number.isFinite(x[i]) && Number.isFinite(y[i])) {
                    sources++;
                }
            }
            runInAction(() => (this.resultValue = {...this.request, rows, sources}));
            this.end("done");
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.rowsProgress : 0;
    }

    get result(): CatalogOverlayResult | null {
        return this.resultValue;
    }

    get settings(): CatalogOverlayRequest {
        return {...this.request};
    }

    /** Ends the job. The rows that still arrive are drawn. */
    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.disposers.splice(0).forEach(dispose => dispose());
    }
}
