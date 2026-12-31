import axios, {AxiosError, type AxiosInstance, type AxiosResponse, type CancelTokenSource} from "axios";
import {CARTA} from "carta-protobuf";

import {AppToaster, ErrorToast, WarningToast} from "components/Shared";
import {CatalogDatabase, type CatalogSystemType, CatalogType, DialogId, RadiusUnits, SystemType, TelemetryAction} from "enums";
import {type CatalogInfo, type WCSPoint2D, type WorkspaceCatalogQuerySource} from "models";
import {AppStore, CatalogOnlineQueryConfigStore, CatalogOnlineQueryProfileStore, CatalogStore, MirrorSiteStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {CatalogApiProcessing, convertRadius, type VizierResource} from "utilities";
import {CATALOG_MIRROR_URLS, CATALOG_MIRRORS_BY_DATABASE} from "utilities/catalog/constants";

import {TelemetryService} from "./TelemetryService";

/** A mirror that did not answer an online catalog query in time. */
export class MirrorTimeoutError extends Error {
    /**
     * @param mirrorUrl - the mirror that did not answer.
     * @param didTimeOutEarlier - true when the query did not wait for the mirror. This happens when the mirror timed out on an earlier query.
     */
    constructor(
        message: string,
        readonly mirrorUrl: string,
        readonly didTimeOutEarlier: boolean
    ) {
        super(message);
    }
}

/** A mirror that could not be reached, or that answered with an error. */
class MirrorRequestError extends Error {
    /** @param status - of HTTP. Undefined without an answer. */
    constructor(
        message: string,
        readonly status: number | undefined
    ) {
        super(message);
    }
}

/** How an online catalog is loaded. */
export interface OnlineCatalogLoadOptions {
    /** A script loads it: no catalog widget opens or shows it, and the online query dialog stays as it is. */
    isFromScript?: boolean;
    /** Aborts the HTTP request of the query. */
    signal?: AbortSignal;
}

export class CatalogApiService {
    public static readonly ADS_ABSTRACT_URL = "https://ui.adsabs.harvard.edu/abs/";

    /** Returns the SIMBAD page of an object, from a base URL given by `getSimbadObjectBaseUrl`. */
    public static getSimbadObjectUrl(baseUrl: string, mainId: string): string {
        return `${baseUrl}${encodeURIComponent(mainId)}`;
    }

    /** How long a SIMBAD or VizieR request waits for the mirror to send something, in milliseconds. A download that goes on has no limit. */
    public static readonly QUERY_TIMEOUT_MS = 60000;
    /** The same while there is another mirror to try. It is long enough for a slow mirror with a large catalog to begin its answer. */
    public static readonly FIRST_TIMEOUT_MS = 30000;
    /** How many mirrors one query tries */
    private static readonly MaxMirrors = 3;

    private static staticInstance: CatalogApiService;
    private axiosInstanceSimbad: AxiosInstance;
    private axiosInstanceVizier: AxiosInstance;
    private cancelTokenSourceSimbad: CancelTokenSource;
    private cancelTokenSourceVizier: CancelTokenSource;
    /** The mirrors that timed out since `rememberTimedOutMirrors` was called, by URL. */
    private timedOutMirrors: Set<string> | undefined;

    public static get Instance() {
        if (!CatalogApiService.staticInstance) {
            CatalogApiService.staticInstance = new CatalogApiService();
        }
        return CatalogApiService.staticInstance;
    }

    constructor() {
        this.cancelTokenSourceSimbad = axios.CancelToken.source();
        this.cancelTokenSourceVizier = axios.CancelToken.source();
        this.axiosInstanceSimbad = axios.create({
            cancelToken: this.cancelTokenSourceSimbad.token
        });
        this.axiosInstanceVizier = axios.create({
            cancelToken: this.cancelTokenSourceVizier.token
        });
    }

    /**
     * The query the dialog currently describes. Capture this before sending a request: the dialog
     * can be closed and the image changed while one is in flight, and the parameters read afterwards
     * would then describe a different query than the one that returned the data.
     *
     * @returns undefined when the center cannot be worked out, so that a query is left undescribed
     * rather than described with a number that is not one.
     */
    public static captureQuery(type: "simbad" | "vizier"): WorkspaceCatalogQuerySource | undefined {
        const configStore = CatalogOnlineQueryConfigStore.Instance;
        const centerCoord = configStore.convertToDeg(configStore.centerPixelCoordAsPoint2D, type === "simbad" ? SystemType.ICRS : SystemType.FK5, CatalogOnlineQueryConfigStore.QUERY_DEG_PRECISION);
        const center = {x: Number(centerCoord.x), y: Number(centerCoord.y)};
        if (!Number.isFinite(center.x) || !Number.isFinite(center.y)) {
            return undefined;
        }

        return {
            type,
            center,
            system: configStore.coordsType,
            radius: configStore.searchRadius,
            radiusUnits: configStore.radiusUnits,
            maxObjects: configStore.maxObject,
            keywords: type === "vizier" ? configStore.vizierKeyWords : undefined
        };
    }

    /** A saved source contains degree coordinates; no dialog or current image is needed to build the query. */
    private static hasValidSource(source: WorkspaceCatalogQuerySource, type: WorkspaceCatalogQuerySource["type"]): boolean {
        return (
            source?.type === type &&
            Number.isFinite(source.center?.x) &&
            Number.isFinite(source.center?.y) &&
            Number.isFinite(source.radius) &&
            source.radius >= 0 &&
            Object.values(RadiusUnits).includes(source.radiusUnits) &&
            Number.isInteger(source.maxObjects) &&
            source.maxObjects > 0
        );
    }

    private static simbadQuery(source: WorkspaceCatalogQuerySource): string {
        const {center, maxObjects} = source;
        const radius = convertRadius(source.radius, source.radiusUnits, RadiusUnits.DEGREES);
        return `SELECT Top ${maxObjects} *, DISTANCE(POINT('ICRS', ${center.x},${center.y}), POINT('ICRS', ra, dec)) as dist FROM basic WHERE CONTAINS(POINT('ICRS',ra,dec),CIRCLE('ICRS',${center.x},${center.y},${radius}))=1 AND ra IS NOT NULL AND dec IS NOT NULL order by dist`;
    }

    /** Load a SIMBAD catalog from the parameters captured when the request was made. */
    public loadSimbadCatalog = async (source: WorkspaceCatalogQuerySource, targetFrameId?: number, options: OnlineCatalogLoadOptions = {}): Promise<{dataSize: number; fileId?: number}> => {
        if (!CatalogApiService.hasValidSource(source, "simbad")) {
            return {dataSize: 0};
        }
        const frameId = targetFrameId ?? AppStore.Instance.activeFrame?.frameInfo.fileId;
        if (frameId === undefined) {
            AppToaster.show(ErrorToast("Please load an image file"));
            throw new Error("No image file");
        }
        return this.appendSimbadCatalog(CatalogApiService.simbadQuery(source), source, frameId, options);
    };

    /** Load selected VizieR tables without reading mutable query-dialog state after dispatch. */
    public loadVizierCatalogs = async (source: WorkspaceCatalogQuerySource, tableNames: string[], targetFrameId?: number, options: OnlineCatalogLoadOptions = {}): Promise<number[]> => {
        if (!CatalogApiService.hasValidSource(source, "vizier") || !tableNames?.length || tableNames.some(name => !name?.trim())) {
            return [];
        }
        const frameId = targetFrameId ?? AppStore.Instance.activeFrame?.frameInfo.fileId;
        if (frameId === undefined) {
            AppToaster.show(ErrorToast("Please load an image file"));
            throw new Error("No image file");
        }
        const point: WCSPoint2D = {x: String(source.center.x), y: String(source.center.y)};
        const resources = await this.queryVizierSource(point, source.radius, source.radiusUnits, source.maxObjects, tableNames, options.signal);
        return this.appendVizierCatalog(resources, source, frameId, options);
    };

    public getSimbadCatalog = (query: string, signal?: AbortSignal): Promise<AxiosResponse<any>> => {
        const encoded = encodeURIComponent(query);
        return this.getFromActiveMirror(this.axiosInstanceSimbad, CatalogDatabase.SIMBAD, `sync?request=doQuery&lang=adql&format=json&query=${encoded}`, signal);
    };

    /**
     * Returns the start of a SIMBAD object page link on the active SIMBAD mirror, or on the first
     * SIMBAD mirror when no mirror is available. Pass it to `getSimbadObjectUrl` with the object
     * identifier.
     */
    public getSimbadObjectBaseUrl = (): string => {
        const defaultMirrorUrl = CATALOG_MIRROR_URLS[CATALOG_MIRRORS_BY_DATABASE[CatalogDatabase.SIMBAD][0]];
        const mirrorUrl = this.normalizeMirrorUrl(CatalogDatabase.SIMBAD, MirrorSiteStore.Instance.getActiveMirror(CatalogDatabase.SIMBAD)) ?? defaultMirrorUrl;
        return `${new URL("../sim-id", mirrorUrl).toString()}?Ident=`;
    };

    /**
     * Tell the user why an online catalog query failed. A cancelled query shows its reason as a
     * warning.
     *
     * `loadSimbadCatalog` and `loadVizierCatalogs` do not show the error themselves. A workspace
     * restore lists the error in its report instead.
     */
    public static showQueryError(error: unknown) {
        if (axios.isCancel(error)) {
            if (error.message) {
                AppToaster.show(WarningToast(error.message));
            }
        } else if (error instanceof Error && error.message) {
            AppToaster.show(ErrorToast(error.message));
        } else {
            console.log("Online catalog query error: " + error);
        }
    }

    public cancelQuery(type: CatalogDatabase, reason?: string) {
        if (type === CatalogDatabase.SIMBAD) {
            this.cancelTokenSourceSimbad.cancel(reason ?? "Simbad query canceled by the user.");
        } else if (type === CatalogDatabase.VIZIER) {
            this.cancelTokenSourceVizier.cancel(reason ?? "VizieR query canceled by the user.");
        }
    }

    /**
     * Give up on every online query in flight, for a session that is not the one that asked.
     *
     * An online catalog arrives over HTTP rather than from the backend, so nothing about opening a
     * workspace stops one that is already on its way: it would be loaded onto whichever image is
     * active by the time it lands, which by then belongs to the workspace being restored.
     *
     * Each database is given a fresh token as it is canceled, so that the queries the restore runs
     * for its own catalogs are not issued against a token that has already been canceled.
     */
    public cancelPendingQueries(reason: string) {
        for (const database of [CatalogDatabase.SIMBAD, CatalogDatabase.VIZIER]) {
            this.cancelQuery(database, reason);
            this.resetCancelTokenSource(database);
        }
    }

    public benchmarkMirror = async (database: CatalogDatabase, mirrorUrl: string, timeoutMs: number = 10000, signal?: AbortSignal): Promise<number | null> => {
        if (MirrorSiteStore.Instance.isMirrorUnavailable(database, mirrorUrl)) {
            return null;
        }
        const normalized = this.normalizeMirrorUrl(database, mirrorUrl);
        if (!normalized) {
            return null;
        }
        const path = this.getBenchmarkPath(database);
        const requestUrl = this.joinUrl(normalized, this.appendCacheBuster(path));
        const startTime = performance.now();
        try {
            await axios.get(requestUrl, {timeout: timeoutMs, signal});
            return performance.now() - startTime;
        } catch {
            return null;
        }
    };

    /**
     * Remember the mirrors that time out, until the returned function is called. While a mirror is
     * remembered, a request to it fails at once with the timeout error, and does not wait again.
     *
     * A workspace restore uses this while it opens its catalogs. Then a mirror that does not answer
     * makes the restore wait once, not once for each catalog on it. The mirror is not marked
     * unavailable: the next restore or query tries it again.
     */
    public rememberTimedOutMirrors = (): (() => void) => {
        const mirrors = new Set<string>();
        this.timedOutMirrors = mirrors;
        return () => {
            // A later call replaces the set. Then this call does not own it any more.
            if (this.timedOutMirrors === mirrors) {
                this.timedOutMirrors = undefined;
            }
        };
    };

    /**
     * Sends a query to the active mirror. If that one does not work, the next mirrors that the user allows are tried. The one that answers
     * becomes the active mirror of this session, and the user is told.
     *
     * A workspace restore asks only the active mirror, because it has its own way to change mirrors: the user chooses one in Recovery.
     */
    private getFromActiveMirror = async (instance: AxiosInstance, database: CatalogDatabase, path: string, signal?: AbortSignal): Promise<AxiosResponse<any>> => {
        const activeMirrorUrl = this.getActiveMirrorUrl(database);
        const mirrors = this.timedOutMirrors ? [activeMirrorUrl] : this.mirrorsToTry(database, activeMirrorUrl);
        const failed: string[] = [];
        for (const mirrorUrl of mirrors) {
            const isLast = failed.length === mirrors.length - 1;
            try {
                const response = await this.getFromMirror(instance, mirrorUrl, path, isLast ? CatalogApiService.QUERY_TIMEOUT_MS : CatalogApiService.FIRST_TIMEOUT_MS, signal);
                if (failed.length) {
                    this.useOtherMirror(database, mirrorUrl, failed);
                }
                return response;
            } catch (error) {
                failed.push(this.mirrorLabel(mirrorUrl));
                if (isLast || !CatalogApiService.canOtherMirrorHelp(error)) {
                    if (failed.length > 1 && CatalogApiService.canOtherMirrorHelp(error)) {
                        throw new Error(`None of the mirrors ${failed.join(", ")} worked. Try again later, or select another mirror site.`);
                    }
                    throw error;
                }
            }
        }
        throw new Error("There is no mirror to try");
    };

    private mirrorsToTry = (database: CatalogDatabase, activeMirrorUrl: string): string[] => {
        const mirrorSiteStore = MirrorSiteStore.Instance;
        const others = mirrorSiteStore
            .getMirrorSites(database)
            .filter(mirror => !mirrorSiteStore.isMirrorUnavailable(database, mirror))
            .map(mirror => this.normalizeMirrorUrl(database, mirror))
            .filter((mirror): mirror is string => !!mirror && mirror !== activeMirrorUrl);
        return [activeMirrorUrl, ...others].slice(0, CatalogApiService.MaxMirrors);
    };

    /** Whether the mirror is the problem. A query that is wrong is refused by every mirror, and a cancelled one must stop. */
    private static canOtherMirrorHelp(error: unknown): boolean {
        if (error instanceof MirrorTimeoutError) {
            return true;
        }
        if (!(error instanceof MirrorRequestError)) {
            return false;
        }
        const {status} = error;
        return status === undefined || status >= 500 || [401, 403, 404, 408, 410, 429].includes(status);
    }

    private useOtherMirror = (database: CatalogDatabase, mirrorUrl: string, failed: string[]) => {
        // Of several queries at the same time, only the first one tells the user.
        if (this.getActiveMirrorUrl(database) === mirrorUrl) {
            return;
        }
        MirrorSiteStore.Instance.setActiveMirror(database, mirrorUrl);
        AppToaster.show(WarningToast(`The ${database} mirror ${failed.join(" and ")} did not work, so CARTA uses ${this.mirrorLabel(mirrorUrl)} until it is closed.`));
    };

    /**
     * Sends a request that times out when the mirror sends nothing for `silence` milliseconds. The timeout of axios is for the whole answer, so
     * it also ends the download of a large catalog.
     */
    private static async getUntilSilent(instance: AxiosInstance, url: string, silence: number, signal?: AbortSignal): Promise<AxiosResponse<any>> {
        const controller = new AbortController();
        const abort = () => controller.abort();
        let isSilent = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const wait = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                isSilent = true;
                abort();
            }, silence);
        };
        if (signal?.aborted) {
            abort();
        }
        signal?.addEventListener("abort", abort);
        wait();
        try {
            return await instance.get(url, {signal: controller.signal, onDownloadProgress: wait});
        } catch (error) {
            throw isSilent ? new AxiosError(`no data for ${silence}ms`, AxiosError.ETIMEDOUT) : error;
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener("abort", abort);
        }
    }

    private getFromMirror = (instance: AxiosInstance, mirrorUrl: string, path: string, timeout: number, signal?: AbortSignal): Promise<AxiosResponse<any>> => {
        // Take the set now. If the request times out after a later call replaced the set, the
        // mirror is not added to the later set.
        const timedOutMirrors = this.timedOutMirrors;
        if (timedOutMirrors?.has(mirrorUrl)) {
            return Promise.reject(this.createMirrorTimeoutError(mirrorUrl, timeout, true));
        }
        return CatalogApiService.getUntilSilent(instance, this.joinUrl(mirrorUrl, path), timeout, signal).catch(error => {
            if (axios.isCancel(error)) {
                throw error;
            }
            if (axios.isAxiosError(error) && error.code === AxiosError.ETIMEDOUT) {
                timedOutMirrors?.add(mirrorUrl);
                throw this.createMirrorTimeoutError(mirrorUrl, timeout);
            }
            throw this.createMirrorRequestError(mirrorUrl, error);
        });
    };

    /** Returns the host of a mirror URL, such as simbad.example, or the whole URL when it cannot be parsed. */
    private mirrorLabel = (mirrorUrl: string): string => {
        try {
            return new URL(mirrorUrl).host;
        } catch {
            return mirrorUrl;
        }
    };

    /**
     * Returns the error for a mirror that did not respond in time.
     *
     * @param didTimeOutEarlier - true when this request did not wait, because the mirror timed out
     * on an earlier request. Then the user can see that the restore waited only once.
     */
    private createMirrorTimeoutError = (mirrorUrl: string, timeout: number, didTimeOutEarlier = false): Error => {
        const seconds = timeout / 1000;
        const query = didTimeOutEarlier ? " to an earlier query" : "";
        return new MirrorTimeoutError(`Mirror ${this.mirrorLabel(mirrorUrl)} did not respond within ${seconds} seconds${query}. The mirror may be unavailable. Select another mirror site and retry.`, mirrorUrl, didTimeOutEarlier);
    };

    private createMirrorRequestError = (mirrorUrl: string, error: any): Error => {
        const details = error?.message ? ` Details: ${error.message}` : "";
        return new MirrorRequestError(`Request to mirror ${this.mirrorLabel(mirrorUrl)} failed. The mirror may be unavailable. Select another mirror site and retry.${details}`, error?.response?.status);
    };

    private getActiveMirrorUrl = (database: CatalogDatabase): string => {
        const activeMirrorUrl = MirrorSiteStore.Instance.getActiveMirror(database);
        const normalizedMirrorUrl = this.normalizeMirrorUrl(database, activeMirrorUrl);
        if (!normalizedMirrorUrl) {
            throw new Error("All mirror sites are unavailable. Enable at least one mirror site and retry.");
        }
        return normalizedMirrorUrl;
    };

    private getBenchmarkPath = (database: CatalogDatabase): string => {
        if (database === CatalogDatabase.SIMBAD) {
            const query = encodeURIComponent("select top 1 * from basic");
            return `sync?request=doQuery&lang=adql&format=json&maxrec=1&query=${query}`;
        }
        return "votable?-source=I/239/hip_main&-out.max=1";
    };

    private appendCacheBuster = (path: string): string => {
        const cacheBuster = `_=${Date.now()}`;
        return path.includes("?") ? `${path}&${cacheBuster}` : `${path}?${cacheBuster}`;
    };

    private normalizeMirrorUrl = (database: CatalogDatabase, url?: string): string | null => {
        if (!url || typeof url !== "string") {
            return null;
        }
        try {
            const parsed = new URL(url.trim());
            if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
                return null;
            }

            const path = parsed.pathname.replace(/\/+$/, "");
            if (database === CatalogDatabase.VIZIER) {
                const vizierBase = path.replace(/\/(?:vizier|viz-bin)$/i, "");
                parsed.pathname = `${vizierBase}/viz-bin/`;
            } else if (/sim-tap$/i.test(path)) {
                parsed.pathname = `${path}/`;
            } else {
                const simbadBase = /\/simbad(\/|$)/i.test(path) ? path : `${path}/simbad`;
                parsed.pathname = `${simbadBase}/sim-tap/`;
            }
            return parsed.toString();
        } catch {
            return null;
        }
    };

    private joinUrl = (baseUrl: string, path: string): string => {
        if (!baseUrl) {
            return path;
        }
        const base = new URL(baseUrl);
        const request = new URL(path, base);
        const baseQuery = new URLSearchParams(base.search);
        const requestQuery = new URLSearchParams(request.search);
        baseQuery.forEach((value, key) => {
            if (!requestQuery.has(key)) {
                requestQuery.append(key, value);
            }
        });
        request.search = requestQuery.toString();
        request.hash = "";
        return request.toString();
    };

    public queryVizierTableName = async (point: WCSPoint2D, radius: number, unit: RadiusUnits, keyWords: string): Promise<Map<string, VizierResource>> => {
        let resources: Map<string, VizierResource> = new Map();
        try {
            resources = await this.searchVizierTables(point, radius, unit, keyWords);
        } catch (error) {
            if (axios.isCancel(error)) {
                if (error?.message) {
                    AppToaster.show(WarningToast(error?.message));
                }
            } else if (error?.message) {
                AppToaster.show(ErrorToast(error.message));
            } else {
                console.log("Vizier Resource Error: " + error);
            }
        }
        return resources;
    };

    /**
     * Returns the VizieR tables that have sources in a circle, and that match the keywords. Unlike
     * `queryVizierTableName`, it throws the error of a failed query, and shows nothing.
     */
    public searchVizierTables = async (point: WCSPoint2D, radius: number, unit: RadiusUnits, keyWords: string, signal?: AbortSignal): Promise<Map<string, VizierResource>> => {
        let resources: Map<string, VizierResource> = new Map();
        const radiusUnits = this.getRadiusUnits(unit);
        // http://cdsarc.u-strasbg.fr/doc/asu-summary.htx
        // _RA, _DE are a shorthand for _RA(J2000,J2000), _DE(J2000,J2000)
        // -meta.max = 100000, use a large number to get all tables(same number as vizier use for their websit). default is 500.
        // when use -meta.max to limit the return data size, the API will not return the correct result.
        let query = `votable?-c=${point.x} ${point.y}&-c.eq=J2000&-c.${radiusUnits}=${radius}&-corr=pos&-out.meta=hud&-meta.all=1&-meta.max=100000`;
        if (keyWords) {
            query = `${query}&-words=${keyWords}`;
        }

        try {
            const response = await this.getFromActiveMirror(this.axiosInstanceVizier, CatalogDatabase.VIZIER, query, signal);
            if (response?.status === 200 && response?.data) {
                resources = CatalogApiProcessing.processVizierData(response.data);
            }
        } catch (error) {
            // A signal of the caller aborts only its own request. The shared token is still good.
            if (axios.isCancel(error) && !signal?.aborted) {
                CatalogApiService.Instance.resetCancelTokenSource(CatalogDatabase.VIZIER);
            }
            throw error;
        }
        return resources;
    };

    /**
     * Returns the ICRS position, in degrees, of an object that SIMBAD knows by the name `name`, as
     * the object search of the online query dialog finds it, or undefined when SIMBAD does not know it.
     */
    public resolveSimbadObject = async (name: string, signal?: AbortSignal): Promise<{ra: number; dec: number} | undefined> => {
        const query = `SELECT basic.* FROM ident JOIN basic ON ident.oidref = basic.oid WHERE id = '${name.replace(/'/g, "''")}'`;
        const response = await this.getSimbadCatalog(query, signal);
        const metadata: {name?: string}[] = response?.data?.metadata ?? [];
        const row = response?.status === 200 ? response.data?.data?.[0] : undefined;
        const raIndex = metadata.findIndex(column => column?.name === "ra");
        const decIndex = metadata.findIndex(column => column?.name === "dec");
        const ra = row && raIndex >= 0 ? Number(row[raIndex]) : NaN;
        const dec = row && decIndex >= 0 ? Number(row[decIndex]) : NaN;
        return Number.isFinite(ra) && Number.isFinite(dec) ? {ra, dec} : undefined;
    };

    public queryVizierSource = async (point: WCSPoint2D, radius: number, unit: RadiusUnits, max: number, tableNames: string[], signal?: AbortSignal): Promise<Map<string, VizierResource>> => {
        let resources: Map<string, VizierResource> = new Map();
        const radiusUnits = this.getRadiusUnits(unit);
        let sourceString = "-source=";
        tableNames.forEach(name => {
            sourceString += `${name},`;
        });

        // _RA, _DE are a shorthand for _RA(J2000,J2000), _DE(J2000,J2000)
        const query = `votable?${sourceString}&-c=${point.x} ${point.y}&-c.eq=J2000&-c.${radiusUnits}=${radius}&-out.max=${max}&-sort=_r&-corr=pos&-out.all&-out.add=_r,_RA,_DE&-oc.form=d&-out.meta=hud`;

        try {
            const response = await this.getFromActiveMirror(this.axiosInstanceVizier, CatalogDatabase.VIZIER, query, signal);
            if (response?.status === 200 && response?.data) {
                resources = CatalogApiProcessing.processVizierData(response.data);
            }
        } catch (error) {
            // A signal of the caller aborts only its own request. The shared token is still good.
            if (axios.isCancel(error) && !signal?.aborted) {
                CatalogApiService.Instance.resetCancelTokenSource(CatalogDatabase.VIZIER);
            }
            throw error;
        }
        return resources;
    };

    /** @returns the file id of every catalog that was loaded. */
    private appendVizierCatalog = async (resources: Map<string, VizierResource>, source: WorkspaceCatalogQuerySource, targetFrameId: number, options: OnlineCatalogLoadOptions): Promise<number[]> => {
        const frame = AppStore.Instance.getFrame(targetFrameId);
        if (!frame) {
            AppToaster.show(ErrorToast("Please load an image file"));
            return [];
        }
        const fileIds: number[] = [];
        try {
            await this.openVizierCatalogs(resources, source, frame, options, fileIds);
        } catch (error) {
            // A script gets either all the catalogs or none. Close the catalogs that opened.
            if (options.isFromScript) {
                fileIds.forEach(fileId => CatalogStore.Instance.close(fileId));
            }
            throw error;
        }
        return fileIds;
    };

    /** Opens each VizieR table as a catalog, and adds its file id to `fileIds`. */
    private openVizierCatalogs = async (resources: Map<string, VizierResource>, source: WorkspaceCatalogQuerySource, frame: FrameStore, options: OnlineCatalogLoadOptions, fileIds: number[]): Promise<void> => {
        for (const element of resources.values()) {
            const fileId = await CatalogStore.Instance.open(
                frame,
                async catalogFileId => {
                    const {headers, dataMap, size} = CatalogApiProcessing.processVizierTableData(element.table.tableElement);
                    const coosy: CARTA.Coosys.$Properties = {system: element.coosys.system};
                    const fileName = `${CatalogDatabase.VIZIER}_${element.coosys.system}_${element.table.name}_${source.radius}${source.radiusUnits}`;
                    const catalogFileInfo: CARTA.CatalogFileInfo.$Properties = {
                        name: fileName,
                        type: CARTA.CatalogFileType.VOTable,
                        description: "Online VizieR Catalog",
                        coosys: [coosy]
                    };
                    const catalogInfo: CatalogInfo = {
                        fileId: catalogFileId,
                        fileInfo: catalogFileInfo,
                        dataSize: size,
                        directory: "",
                        query: {...source, system: element.coosys.system as CatalogSystemType, table: element.table.name ?? undefined}
                    };
                    return new CatalogOnlineQueryProfileStore(catalogInfo, headers, dataMap, CatalogType.VIZIER);
                },
                {isShownInWidgets: !options.isFromScript}
            );
            if (fileId !== undefined) {
                if (!options.isFromScript) {
                    this.onCatalogLoaded(fileId);
                }
                fileIds.push(fileId);
            }
        }
    };

    /** What the online query dialog does once one of its catalogs has been opened. */
    private onCatalogLoaded(fileId: number): void {
        const profileStore = CatalogStore.Instance.catalogProfileStores.get(fileId);
        TelemetryService.Instance.addTelemetryEntry(TelemetryAction.CatalogLoading, {column: profileStore?.catalogHeader.length, row: profileStore?.catalogInfo.dataSize, remote: true});
        AppStore.Instance.dialogStore.hideDialog(DialogId.OnlineDataQuery);
    }

    public resetCancelTokenSource(type: CatalogDatabase) {
        if (type === CatalogDatabase.SIMBAD) {
            this.cancelTokenSourceSimbad = axios.CancelToken.source();
            this.axiosInstanceSimbad.defaults.cancelToken = this.cancelTokenSourceSimbad.token;
        } else if (type === CatalogDatabase.VIZIER) {
            this.cancelTokenSourceVizier = axios.CancelToken.source();
            this.axiosInstanceVizier.defaults.cancelToken = this.cancelTokenSourceVizier.token;
        }
    }

    /** @returns how many rows the query returned, and the file id of the catalog it was loaded as. */
    private appendSimbadCatalog = async (query: string, source: WorkspaceCatalogQuerySource, targetFrameId: number, options: OnlineCatalogLoadOptions): Promise<{dataSize: number; fileId?: number}> => {
        const frame = AppStore.Instance.getFrame(targetFrameId);
        if (!frame) {
            AppToaster.show(ErrorToast("Please load an image file"));
            throw new Error("No image file");
        }

        let loadedFileId: number | undefined;
        let dataSize = 0;
        try {
            loadedFileId = await CatalogStore.Instance.open(
                frame,
                async catalogFileId => {
                    const response = await this.getSimbadCatalog(query, options.signal);
                    dataSize = response?.data?.data?.length;
                    if (response?.status !== 200 || !response?.data?.data?.length) {
                        return undefined;
                    }
                    const headers = CatalogApiProcessing.processSimbadMetaData(response.data?.metadata);
                    const columnData = CatalogApiProcessing.processSimbadData(response.data?.data, headers);
                    const coosys: CARTA.Coosys.$Properties = {system: source.system};
                    const fileName = `${CatalogDatabase.SIMBAD}_${source.system}_${source.center.x}_${source.center.y}_${source.radius}${source.radiusUnits}`;
                    const catalogFileInfo: CARTA.CatalogFileInfo.$Properties = {
                        name: fileName,
                        type: CARTA.CatalogFileType.VOTable,
                        description: "Online Simbad Catalog",
                        coosys: [coosys]
                    };
                    const catalogInfo: CatalogInfo = {
                        fileId: catalogFileId,
                        fileInfo: catalogFileInfo,
                        dataSize: response.data?.data?.length ?? 0,
                        directory: "",
                        query: source
                    };
                    return new CatalogOnlineQueryProfileStore(catalogInfo, headers, columnData, CatalogType.SIMBAD);
                },
                {isShownInWidgets: !options.isFromScript}
            );
            if (loadedFileId !== undefined && !options.isFromScript) {
                this.onCatalogLoaded(loadedFileId);
            }
        } catch (error) {
            if (axios.isCancel(error) && !options.signal?.aborted) {
                CatalogApiService.Instance.resetCancelTokenSource(CatalogDatabase.SIMBAD);
            }
            throw error;
        }
        return {dataSize, fileId: loadedFileId};
    };

    private getRadiusUnits(unit: RadiusUnits): string {
        let radiusUnits: string;
        switch (unit) {
            case RadiusUnits.ARCMINUTES:
                radiusUnits = "rm";
                break;
            case RadiusUnits.ARCSECONDS:
                radiusUnits = "rs";
                break;
            default:
                radiusUnits = "rd";
                break;
        }
        return radiusUnits;
    }
}
