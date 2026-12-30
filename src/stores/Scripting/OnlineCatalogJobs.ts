import {makeObservable, observable, runInAction} from "mobx";

import {CatalogSystemType, RadiusUnits} from "enums";
import {type Point2D, type WorkspaceCatalogQuerySource} from "models";
import {CatalogApiService} from "services";
import {type AppStore, CatalogOnlineQueryConfigStore} from "stores";
import {convertRadius, simbadObjectPosition, simbadObjectQuery} from "utilities";

import {openFrameOf} from "./AnalysisJobs";
import {type CatalogDescription, descriptionOf} from "./CatalogDataJobs";
import {watchJobImage} from "./JobWatch";
import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The largest radius of a search, in degrees, as in the Online Data Query dialog. */
const MAX_RADIUS_DEG = 90;

/** The part of the sky that a query searches. Give a center or the name of an object. */
export interface ConeSearch {
    /** The center in ICRS degrees. */
    center?: {ra: number; dec: number};
    /** The name of an object. SIMBAD gives its position. */
    object?: string;
    radius: number;
    /** The unit of the radius: "deg", "arcmin" or "arcsec". The default is "deg". */
    radiusUnit?: RadiusUnits;
}

export interface SimbadQuery extends ConeSearch {
    /** The most objects to load, those closest to the center first. The default is 1000. */
    maxObjects?: number;
}

export interface VizierSearch extends ConeSearch {
    /** Words in the title of the catalogs. */
    keywords?: string;
}

export interface VizierQuery extends ConeSearch {
    /** The names of the tables, as `startVizierSearch` gives them. */
    tables: string[];
    /** The most objects to load from each table, those closest to the center first. The default is 1000. */
    maxObjects?: number;
}

/** A table of VizieR with sources in the searched part of the sky. */
export interface VizierTableInfo {
    name: string;
    description: string;
    /** The name of the catalog that the table is part of. */
    catalog: string;
    catalogDescription: string;
}

/** A catalog that a query loaded. */
export type LoadedCatalog = Pick<CatalogDescription, "catalogId" | "name" | "rows" | "columns"> & {
    /** The VizieR table, or null for SIMBAD. */
    table: string | null;
};

export interface OnlineCatalogResult {
    center: {ra: number; dec: number};
    /** The catalogs that the query loaded. The list is empty when it found nothing. */
    catalogs: LoadedCatalog[];
}

export interface VizierSearchResult {
    center: {ra: number; dec: number};
    tables: VizierTableInfo[];
}

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns the search with its defaults, or throws a `ScriptingError`. */
function coneSearchOf(query: ConeSearch) {
    const {center, object, radius, radiusUnit = RadiusUnits.DEGREES} = query ?? {};
    const name = typeof object === "string" ? object.trim() : "";
    if (!center === !name) {
        throw invalid("Give either a center or the name of an object");
    }
    if (center && (!Number.isFinite(center.ra) || !Number.isFinite(center.dec) || Math.abs(center.dec) > 90)) {
        throw invalid("The center must have a right ascension and a declination in degrees");
    }
    if (!Object.values(RadiusUnits).includes(radiusUnit)) {
        throw invalid(`The unit of the radius must be one of ${Object.values(RadiusUnits).join(", ")}`);
    }
    if (!Number.isFinite(radius) || radius <= 0 || convertRadius(radius, radiusUnit, RadiusUnits.DEGREES) > MAX_RADIUS_DEG) {
        throw invalid(`The radius must be more than 0 and at most ${MAX_RADIUS_DEG} degrees`);
    }
    // SIMBAD and VizieR take a right ascension from 0 to 360.
    return {center: center ? {ra: ((center.ra % 360) + 360) % 360, dec: center.dec} : null, object: name || null, radius, radiusUnit};
}

function maxObjectsOf(maxObjects: number = CatalogOnlineQueryConfigStore.OBJECT_SIZE): number {
    const {MIN_OBJECTS: min, MAX_OBJECTS: max} = CatalogOnlineQueryConfigStore;
    if (!Number.isInteger(maxObjects) || maxObjects < min || maxObjects > max) {
        throw invalid(`The maximum number of objects must be a whole number from ${min} to ${max}`);
    }
    return maxObjects;
}

type Cone = ReturnType<typeof coneSearchOf>;

/** A job that asks SIMBAD or VizieR. It leaves the Online Data Query dialog and its queries alone. */
abstract class OnlineQueryJob<Settings extends Cone, Result> extends ScriptingJob {
    @observable.ref private resultValue: Result | null = null;
    private readonly abort = new AbortController();
    private endWatch: () => void = () => {};

    protected constructor(
        id: number,
        kind: "simbadQuery" | "vizierSearch" | "vizierQuery",
        private readonly query: Settings
    ) {
        super(id, kind);
        makeObservable<OnlineQueryJob<Settings, Result>, "resultValue">(this);
    }

    /** Runs the query around `center`. */
    protected abstract request(center: {ra: number; dec: number}, query: Settings, signal: AbortSignal): Promise<Result>;

    protected start(watch?: () => () => void): this {
        this.endWatch = watch?.() ?? this.endWatch;
        if (this.isRunning) {
            void this.run();
        } else {
            // The job ended while the watch was made.
            this.endWatch();
        }
        return this;
    }

    private async run() {
        const {signal} = this.abort;
        try {
            const center = this.query.center ?? (await this.findObject(this.query.object ?? "", signal));
            if (!center) {
                this.end("failed", `SIMBAD does not know the position of an object with the name "${this.query.object}"`, "object_not_found");
                return;
            }
            const result = await this.request(center, this.query, signal);
            if (this.isRunning) {
                runInAction(() => (this.resultValue = result));
                this.end("done");
            }
        } catch (err) {
            this.end("failed", reasonOf(err));
        }
    }

    private async findObject(name: string, signal: AbortSignal): Promise<{ra: number; dec: number} | undefined> {
        const response = await CatalogApiService.Instance.getSimbadCatalog(simbadObjectQuery(name), signal);
        const position = simbadObjectPosition(response.data);
        return position && Number.isFinite(position.x) && Number.isFinite(position.y) ? {ra: position.x, dec: position.y} : undefined;
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): Result | null {
        return this.resultValue;
    }

    get settings(): Settings {
        return this.query;
    }

    /** Cancels the request. */
    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.abort.abort();
        this.endWatch();
    }
}

function pointOf({ra, dec}: {ra: number; dec: number}): Point2D {
    return {x: ra, y: dec};
}

/** Returns what a script reads about the catalogs that a query loaded. */
function loadedCatalogsOf(appStore: AppStore, catalogIds: number[]): LoadedCatalog[] {
    return catalogIds.map(id => {
        const {catalogId, name, rows, columns} = descriptionOf(appStore, id);
        const source = appStore.catalogStore.catalogProfileStores.get(id)?.catalogInfo.query;
        return {catalogId, name, rows, columns, table: source?.table ?? null};
    });
}

type SimbadSettings = Cone & {fileId: number; maxObjects: number};

/** A job that loads the objects of SIMBAD in a part of the sky as a catalog. */
export class SimbadQueryJob extends OnlineQueryJob<SimbadSettings, OnlineCatalogResult> {
    private constructor(
        id: number,
        private readonly appStore: AppStore,
        settings: SimbadSettings
    ) {
        super(id, "simbadQuery", settings);
    }

    static start(id: number, appStore: AppStore, fileId: number, query: SimbadQuery): SimbadQueryJob {
        const frame = openFrameOf(appStore, fileId);
        const job = new SimbadQueryJob(id, appStore, {fileId, ...coneSearchOf(query), maxObjects: maxObjectsOf(query.maxObjects)});
        return job.start(() => watchJobImage(job, appStore, frame));
    }

    protected async request(center: {ra: number; dec: number}, {fileId, radius, radiusUnit, maxObjects}: SimbadSettings, signal: AbortSignal): Promise<OnlineCatalogResult> {
        const source: WorkspaceCatalogQuerySource = {type: "simbad", center: pointOf(center), system: CatalogSystemType.ICRS, radius, radiusUnits: radiusUnit, maxObjects};
        const {fileId: catalogId} = await CatalogApiService.Instance.loadSimbadCatalog(source, fileId, signal);
        return {center, catalogs: loadedCatalogsOf(this.appStore, catalogId === undefined ? [] : [catalogId])};
    }
}

type VizierSettings = Cone & {fileId: number; tables: string[]; maxObjects: number};

/** A job that loads the sources of VizieR tables in a part of the sky, as a catalog for each table. */
export class VizierQueryJob extends OnlineQueryJob<VizierSettings, OnlineCatalogResult> {
    private constructor(
        id: number,
        private readonly appStore: AppStore,
        settings: VizierSettings
    ) {
        super(id, "vizierQuery", settings);
    }

    static start(id: number, appStore: AppStore, fileId: number, query: VizierQuery): VizierQueryJob {
        const frame = openFrameOf(appStore, fileId);
        const tables = query?.tables;
        // The names go into the address of the request, with a comma between them.
        if (!Array.isArray(tables) || !tables.length || tables.some(name => typeof name !== "string" || !/^[^\s,&#]+$/.test(name))) {
            throw invalid("Give the names of the VizieR tables to load as a list");
        }
        const job = new VizierQueryJob(id, appStore, {fileId, ...coneSearchOf(query), tables: [...new Set(tables)], maxObjects: maxObjectsOf(query.maxObjects)});
        return job.start(() => watchJobImage(job, appStore, frame));
    }

    protected async request(center: {ra: number; dec: number}, {fileId, radius, radiusUnit, maxObjects, tables}: VizierSettings, signal: AbortSignal): Promise<OnlineCatalogResult> {
        const source: WorkspaceCatalogQuerySource = {type: "vizier", center: pointOf(center), system: CatalogSystemType.FK5, radius, radiusUnits: radiusUnit, maxObjects};
        const catalogIds = await CatalogApiService.Instance.loadVizierCatalogs(source, tables, fileId, signal);
        return {center, catalogs: loadedCatalogsOf(this.appStore, catalogIds)};
    }
}

type SearchSettings = Cone & {keywords: string};

/** A job that lists the VizieR tables with sources in a part of the sky. It needs no image. */
export class VizierSearchJob extends OnlineQueryJob<SearchSettings, VizierSearchResult> {
    static start(id: number, search: VizierSearch): VizierSearchJob {
        const cone = coneSearchOf(search);
        const {keywords = ""} = search;
        if (typeof keywords !== "string") {
            throw invalid("The keywords must be a text");
        }
        return new VizierSearchJob(id, "vizierSearch", {...cone, keywords}).start();
    }

    protected async request(center: {ra: number; dec: number}, {radius, radiusUnit, keywords}: SearchSettings, signal: AbortSignal): Promise<VizierSearchResult> {
        const resources = await CatalogApiService.Instance.searchVizierTables({x: String(center.ra), y: String(center.dec)}, radius, radiusUnit, keywords, signal);
        const textOf = (text: string | null | undefined) => text?.trim() ?? "";
        const tables = Array.from(resources, ([name, {name: catalog, description, table}]) => ({name, description: textOf(table.description), catalog: textOf(catalog), catalogDescription: textOf(description)}));
        return {center, tables};
    }
}
