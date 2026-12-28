import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable, runInAction} from "mobx";
import * as protobuf from "protobufjs/minimal";
import {Subject} from "rxjs";

import {ConnectionStatus, TelemetryAction} from "enums";
import {CARTA_INFO, NONLINEAR_SPECTRAL_AXIS_MESSAGE, NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS} from "models";
import {ApiService, TelemetryService} from "services";
import {AppStore, PreferenceStore} from "stores";
import {type RegionStore} from "stores/Frame";
import {mapToObject} from "utilities";

// protobufjs >= 8.7 rejects a whole message if any string field contains invalid UTF-8.
// Backend strings may contain such bytes (e.g. Latin-1 characters in a FITS header or non-UTF-8 file names),
// so read them loosely as protobufjs 8.5 did, replacing invalid bytes instead of throwing.
protobuf.Reader.prototype.stringVerify = function (this: protobuf.Reader) {
    return this.string();
};

export const INVALID_ANIMATION_ID = -1;

type HandlerFunction = (eventId: number, parsedMessage: any) => void;

interface IBackendResponse {
    success?: boolean | null;
    message?: string | null;
    outcome?: CARTA.Outcome.$Properties | null;
}

/** Why the backend did not do what a request asks for. As a text, it is only the message for the user. */
export class RequestError extends Error {
    constructor(
        message: string,
        readonly code: CARTA.ErrorCode = CARTA.ErrorCode.ERROR_INTERNAL
    ) {
        super(message);
    }

    toString() {
        return this.message;
    }
}

/** Whether a request failed only because it was cancelled. */
export const IsCancelledRequest = (error: unknown): boolean => error instanceof RequestError && error.code === CARTA.ErrorCode.ERROR_CANCELLED;

/** The progress of a request, with the message that was sent. */
export interface ProgressOfRequest {
    eventType: CARTA.EventType;
    request: any;
    progress: CARTA.RequestProgress;
}

interface PendingRequest {
    eventType: CARTA.EventType;
    message: any;
    deferred: Deferred<any>;
}

/**
 * A streamed message together with the ID of the request it answers.
 *
 * A request answered by a run of messages needs each of them tied back to it, so that a response
 * left over from a request that has been superseded can be told apart from one that is still
 * wanted. The ID travels beside the message rather than on it, since the message is a decoded
 * protobuf that knows nothing about it.
 */
export interface StreamedMessage<T> {
    requestId: number;
    message: T;
}

// Deferred class adapted from https://stackoverflow.com/a/58610922/1727322
export class Deferred<T> {
    private _resolve: (value: T) => void = () => {};
    private _reject: (reason: any) => void = () => {};

    private _promise: Promise<T> = new Promise<T>((resolve, reject) => {
        this._reject = reject;
        this._resolve = resolve;
    });

    public get promise(): Promise<T> {
        return this._promise;
    }

    public resolve(value: T) {
        this._resolve(value);
    }

    public reject(reason: any) {
        this._reject(reason);
    }
}

const CONNECTION_LOST_MESSAGE = "The connection to the server was lost";

export class BackendService {
    private static staticInstance: BackendService;

    public static get Instance() {
        if (!BackendService.staticInstance) {
            BackendService.staticInstance = new BackendService();
        }
        return BackendService.staticInstance;
    }

    private static readonly IcdVersion = 100;
    private static readonly DefaultFeatureFlags = CARTA.ClientFeatureFlags.WEB_ASSEMBLY | CARTA.ClientFeatureFlags.WEB_GL;
    private static readonly MaxConnectionAttempts = 15;
    private static readonly ConnectionAttemptDelay = 1000;

    @observable connectionStatus: ConnectionStatus = ConnectionStatus.CLOSED;
    readonly isLoggingEnabled: boolean;
    @observable hasConnectionDropped: boolean = false;
    @observable endToEndPing: number = NaN;
    @observable serverName: string = "";
    @observable serverVersion: string = "";
    /** Why this frontend cannot work with the server. Empty if it can. */
    @observable incompatibility: string = "";

    /** Counts the calls of `connect`. Work that started with another number belongs to an earlier connection. */
    public connectionNumber: number = 0;
    public animationId: number;
    public sessionId: number;
    @observable serverFeatureFlags: number = CARTA.ServerFeatureFlags.SERVER_FEATURE_NONE;
    public serverUrl: string;

    private connection: WebSocket;
    private lastPingTime: number;
    private lastPongTime: number;
    private pendingRequests: Map<number, PendingRequest>;
    private eventCounter: number;
    private pingIntervalHandle: ReturnType<typeof setInterval> | undefined;

    readonly rasterTileStream: Subject<CARTA.RasterTileData>;
    readonly rasterSyncStream: Subject<CARTA.RasterTileSync>;
    readonly histogramStream: Subject<CARTA.RegionHistogramData>;
    readonly errorStream: Subject<CARTA.ErrorData>;
    readonly spatialProfileStream: Subject<CARTA.SpatialProfileData>;
    readonly spectralProfileStream: Subject<CARTA.SpectralProfileData>;
    readonly statsStream: Subject<CARTA.RegionStatsData>;
    readonly contourStream: Subject<CARTA.ContourImageData>;
    readonly catalogStream: Subject<StreamedMessage<CARTA.CatalogFilterResponse>>;
    /** What the user should know about requests that worked. */
    readonly noteStream: Subject<string[]>;
    readonly progressStream: Subject<ProgressOfRequest>;
    readonly scriptingStream: Subject<CARTA.ScriptingRequest>;
    readonly vectorTileStream: Subject<CARTA.VectorOverlayTileData>;
    private readonly decoderMap: Map<CARTA.EventType, {messageClass: any; handler: HandlerFunction}>;

    private constructor() {
        makeObservable(this);

        this.isLoggingEnabled = true;
        this.pendingRequests = new Map<number, PendingRequest>();

        this.eventCounter = 1;
        this.sessionId = 0;
        this.animationId = INVALID_ANIMATION_ID;
        this.rasterTileStream = new Subject<CARTA.RasterTileData>();
        this.rasterSyncStream = new Subject<CARTA.RasterTileSync>();
        this.histogramStream = new Subject<CARTA.RegionHistogramData>();
        this.errorStream = new Subject<CARTA.ErrorData>();
        this.spatialProfileStream = new Subject<CARTA.SpatialProfileData>();
        this.spectralProfileStream = new Subject<CARTA.SpectralProfileData>();
        this.statsStream = new Subject<CARTA.RegionStatsData>();
        this.contourStream = new Subject<CARTA.ContourImageData>();
        this.noteStream = new Subject<string[]>();
        this.progressStream = new Subject<ProgressOfRequest>();
        this.scriptingStream = new Subject<CARTA.ScriptingRequest>();
        this.catalogStream = new Subject<StreamedMessage<CARTA.CatalogFilterResponse>>();
        this.vectorTileStream = new Subject<CARTA.VectorOverlayTileData>();

        // Construct handler and decoder maps
        this.decoderMap = new Map<CARTA.EventType, {messageClass: any; handler: HandlerFunction}>([
            [CARTA.EventType.REGISTER_VIEWER_ACK, {messageClass: CARTA.RegisterViewerAck, handler: this.onRegisterViewerAck}],
            [CARTA.EventType.FILE_LIST_RESPONSE, {messageClass: CARTA.FileListResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.REGION_LIST_RESPONSE, {messageClass: CARTA.RegionListResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.CATALOG_LIST_RESPONSE, {messageClass: CARTA.CatalogListResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.FILE_INFO_RESPONSE, {messageClass: CARTA.FileInfoResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.REGION_FILE_INFO_RESPONSE, {messageClass: CARTA.RegionFileInfoResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.CATALOG_FILE_INFO_RESPONSE, {messageClass: CARTA.CatalogFileInfoResponse, handler: this.onDeferredResponse}],
            [CARTA.EventType.OPEN_FILE_ACK, {messageClass: CARTA.OpenFileAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SAVE_FILE_ACK, {messageClass: CARTA.SaveFileAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.OPEN_CATALOG_FILE_ACK, {messageClass: CARTA.OpenCatalogFileAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.IMPORT_REGION_ACK, {messageClass: CARTA.ImportRegionAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.EXPORT_REGION_ACK, {messageClass: CARTA.ExportRegionAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SET_REGION_ACK, {messageClass: CARTA.SetRegionAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.RESUME_SESSION_ACK, {messageClass: CARTA.ResumeSessionAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.START_ANIMATION_ACK, {messageClass: CARTA.StartAnimationAck, handler: this.onStartAnimationAck}],
            [CARTA.EventType.RASTER_TILE_DATA, {messageClass: CARTA.RasterTileData, handler: this.onStreamedRasterTileData}],
            [CARTA.EventType.REGION_HISTOGRAM_DATA, {messageClass: CARTA.RegionHistogramData, handler: this.onStreamedRegionHistogramData}],
            [CARTA.EventType.ERROR_DATA, {messageClass: CARTA.ErrorData, handler: this.onStreamedErrorData}],
            [CARTA.EventType.SPATIAL_PROFILE_DATA, {messageClass: CARTA.SpatialProfileData, handler: this.onStreamedSpatialProfileData}],
            [CARTA.EventType.SPECTRAL_PROFILE_DATA, {messageClass: CARTA.SpectralProfileData, handler: this.onStreamedSpectralProfileData}],
            [CARTA.EventType.REGION_STATS_DATA, {messageClass: CARTA.RegionStatsData, handler: this.onStreamedRegionStatsData}],
            [CARTA.EventType.CONTOUR_IMAGE_DATA, {messageClass: CARTA.ContourImageData, handler: this.onStreamedContourData}],
            [CARTA.EventType.CATALOG_FILTER_RESPONSE, {messageClass: CARTA.CatalogFilterResponse, handler: this.onStreamedCatalogData}],
            [CARTA.EventType.RASTER_TILE_SYNC, {messageClass: CARTA.RasterTileSync, handler: this.onStreamedRasterSync}],
            [CARTA.EventType.REQUEST_PROGRESS, {messageClass: CARTA.RequestProgress, handler: this.onRequestProgress}],
            [CARTA.EventType.MOMENT_CALCULATION_ACK, {messageClass: CARTA.MomentCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SCRIPTING_REQUEST, {messageClass: CARTA.ScriptingRequest, handler: this.onScriptingRequest}],
            [CARTA.EventType.CONCAT_STOKES_FILES_ACK, {messageClass: CARTA.ConcatStokesFilesAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.PV_CALCULATION_ACK, {messageClass: CARTA.PvCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.FITTING_CALCULATION_ACK, {messageClass: CARTA.FittingCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.VECTOR_OVERLAY_TILE_DATA, {messageClass: CARTA.VectorOverlayTileData, handler: this.onStreamedVectorOverlayData}],
            [CARTA.EventType.PV_PREVIEW_IMAGE, {messageClass: CARTA.PvPreviewImage, handler: this.onPvPreviewImage}],
            [CARTA.EventType.REMOTE_FILE_RESPONSE, {messageClass: CARTA.RemoteFileResponse, handler: this.onDeferredResponse}]
        ]);

        // check ping every 5 seconds
        if (process.env.NODE_ENV !== "test") {
            this.pingIntervalHandle = setInterval(this.sendPing, 5000);
        }
    }

    public dispose = () => {
        clearInterval(this.pingIntervalHandle);
        this.pingIntervalHandle = undefined;
    };

    @action("connect")
    async connect(url: string): Promise<CARTA.RegisterViewerAck.$Properties> {
        if (this.connection) {
            this.connection.onclose = null;
            this.connection.onmessage = null;
            this.connection.close();
        }
        this.connectionNumber++;
        this.failPendingRequests(CONNECTION_LOST_MESSAGE);
        this.animationId = INVALID_ANIMATION_ID;
        this.incompatibility = "";

        const isReconnection: boolean = url === this.serverUrl;
        let connectionAttempts = 0;
        const apiService = ApiService.Instance;
        this.hasConnectionDropped = false;
        this.connectionStatus = ConnectionStatus.PENDING;
        this.serverUrl = url;
        this.connection = new WebSocket(apiService.accessToken ? url + `?token=${apiService.accessToken}` : url);
        this.connection.binaryType = "arraybuffer";
        this.connection.onmessage = this.messageHandler.bind(this);
        this.connection.onclose = (ev: CloseEvent) =>
            runInAction(() => {
                // Only change to closed connection if the connection was originally active or this is a reconnection
                if (this.connectionStatus === ConnectionStatus.ACTIVE || isReconnection || connectionAttempts >= BackendService.MaxConnectionAttempts) {
                    this.connectionStatus = ConnectionStatus.CLOSED;
                    this.failPendingRequests(CONNECTION_LOST_MESSAGE);
                } else {
                    connectionAttempts++;
                    setTimeout(() => {
                        const newConnection = new WebSocket(apiService.accessToken ? url + `?token=${apiService.accessToken}` : url);
                        newConnection.binaryType = "arraybuffer";
                        newConnection.onopen = this.connection.onopen;
                        newConnection.onerror = this.connection.onerror;
                        newConnection.onclose = this.connection.onclose;
                        newConnection.onmessage = this.connection.onmessage;
                        this.connection = newConnection;
                    }, BackendService.ConnectionAttemptDelay);
                }
            });

        this.eventCounter = 1;
        const requestId = this.eventCounter;

        const deferredResponse = new Deferred<CARTA.RegisterViewerAck.$Properties>();
        const pendingRequest: PendingRequest = {eventType: CARTA.EventType.REGISTER_VIEWER, message: undefined, deferred: deferredResponse};
        this.pendingRequests.set(requestId, pendingRequest);

        this.connection.onopen = action(() => {
            if (this.connectionStatus === ConnectionStatus.CLOSED) {
                this.hasConnectionDropped = true;
            }
            this.connectionStatus = ConnectionStatus.ACTIVE;
            const message = CARTA.RegisterViewer.create({sessionId: this.sessionId, clientFeatureFlags: BackendService.DefaultFeatureFlags});
            // observer map is cleared, so that old subscriptions don't get incorrectly fired

            this.logEvent(CARTA.EventType.REGISTER_VIEWER, requestId, message, false);
            if (this.sendEvent(CARTA.EventType.REGISTER_VIEWER, CARTA.RegisterViewer.encode(message).finish())) {
                this.pendingRequests.set(requestId, pendingRequest);
            } else {
                throw new Error("Could not send event");
            }
        });

        this.connection.onerror = ev => {
            AppStore.Instance.logStore.addInfo(`Connecting to server ${url} failed.`, ["network"]);
            console.log(ev);
            return deferredResponse.reject(ev);
        };

        return await deferredResponse.promise;
    }

    sendPing = () => {
        if (this.connection && this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.lastPingTime = performance.now();
            this.connection.send("PING");
        }
    };

    @action updateEndToEndPing = () => {
        this.endToEndPing = this.lastPongTime - this.lastPingTime;
    };

    async getFileList(directory: string | null, filterMode: CARTA.FileListFilterMode): Promise<CARTA.FileListResponse.$Properties> {
        const message = CARTA.FileListRequest.create({directory, filterMode});
        return this.request<CARTA.FileListResponse.$Properties>(CARTA.EventType.FILE_LIST_REQUEST, CARTA.FileListRequest, message);
    }

    async getRegionList(directory: string | null, filterMode: CARTA.FileListFilterMode): Promise<CARTA.RegionListResponse.$Properties> {
        const message = CARTA.RegionListRequest.create({directory, filterMode});
        return this.request<CARTA.RegionListResponse.$Properties>(CARTA.EventType.REGION_LIST_REQUEST, CARTA.RegionListRequest, message);
    }

    async getCatalogList(directory: string | null, filterMode: CARTA.FileListFilterMode): Promise<CARTA.CatalogListResponse.$Properties> {
        const message = CARTA.CatalogListRequest.create({directory, filterMode});
        return this.request<CARTA.CatalogListResponse.$Properties>(CARTA.EventType.CATALOG_LIST_REQUEST, CARTA.CatalogListRequest, message);
    }

    async getFileInfo(directory: string | null | undefined, file: string | null | undefined, hdu: string | undefined): Promise<CARTA.FileInfoResponse.$Properties> {
        const hasAipsBeamSupport = AppStore.Instance.preferenceStore.hasAipsBeamSupport;
        const message = CARTA.FileInfoRequest.create({directory, file, hdu, supportAipsBeam: hasAipsBeamSupport});
        return this.request<CARTA.FileInfoResponse.$Properties>(CARTA.EventType.FILE_INFO_REQUEST, CARTA.FileInfoRequest, message);
    }

    async getRegionFileInfo(directory: string | null | undefined, file: string | null | undefined): Promise<CARTA.RegionFileInfoResponse.$Properties> {
        const message = CARTA.RegionFileInfoRequest.create({directory, file});
        return this.request<CARTA.RegionFileInfoResponse.$Properties>(CARTA.EventType.REGION_FILE_INFO_REQUEST, CARTA.RegionFileInfoRequest, message);
    }

    async getCatalogFileInfo(directory: string | null | undefined, name: string | null | undefined): Promise<CARTA.CatalogFileInfoResponse.$Properties> {
        const message = CARTA.CatalogFileInfoRequest.create({directory, name});
        return this.request<CARTA.CatalogFileInfoResponse.$Properties>(CARTA.EventType.CATALOG_FILE_INFO_REQUEST, CARTA.CatalogFileInfoRequest, message);
    }

    async importRegion(directory: string, file: string, type: CARTA.FileType, fileId: number): Promise<CARTA.ImportRegionAck.$Properties> {
        const message = CARTA.ImportRegion.create({directory, file, type, groupId: fileId});
        return this.request<CARTA.ImportRegionAck.$Properties>(CARTA.EventType.IMPORT_REGION, CARTA.ImportRegion, message);
    }

    async exportRegion(
        directory: string,
        file: string,
        type: CARTA.FileType,
        coordType: CARTA.CoordinateType,
        fileId: number,
        regionStyles: Map<number, CARTA.RegionStyle.$Properties>,
        shouldOverwrite: boolean = false
    ): Promise<CARTA.ExportRegionAck.$Properties> {
        const message = CARTA.ExportRegion.create({directory, file, type, fileId, regionStyles: mapToObject(regionStyles), coordType, overwrite: shouldOverwrite});
        return this.request<CARTA.ExportRegionAck.$Properties>(CARTA.EventType.EXPORT_REGION, CARTA.ExportRegion, message);
    }

    async loadFile(directory: string, file: string, hdu: string, fileId: number, isImageArithmetic: boolean, hasAipsBeamSupport: boolean = AppStore.Instance.preferenceStore.hasAipsBeamSupport): Promise<CARTA.OpenFileAck.$Properties> {
        const message = CARTA.OpenFile.create({
            directory,
            file,
            hdu,
            fileId,
            lelExpr: isImageArithmetic,
            renderMode: CARTA.RenderMode.RASTER,
            supportAipsBeam: hasAipsBeamSupport
        });
        return this.request<CARTA.OpenFileAck.$Properties>(CARTA.EventType.OPEN_FILE, CARTA.OpenFile, message);
    }

    async loadStokeFiles(stokesFiles: CARTA.StokesFile.$Properties[], fileId: number, renderMode: CARTA.RenderMode): Promise<CARTA.ConcatStokesFilesAck.$Properties> {
        const concatStokes: CARTA.ConcatStokesFiles.$Properties = {
            stokesFiles: stokesFiles,
            fileId: fileId,
            renderMode: renderMode
        };
        const message = CARTA.ConcatStokesFiles.create(concatStokes);
        return this.request<CARTA.ConcatStokesFilesAck.$Properties>(CARTA.EventType.CONCAT_STOKES_FILES, CARTA.ConcatStokesFiles, message);
    }

    async loadCatalogFile(directory: string, name: string, fileId: number, previewDataSize: number): Promise<CARTA.OpenCatalogFileAck.$Properties> {
        const message = CARTA.OpenCatalogFile.create({directory, name, fileId, previewDataSize});
        return this.request<CARTA.OpenCatalogFileAck.$Properties>(CARTA.EventType.OPEN_CATALOG_FILE, CARTA.OpenCatalogFile, message);
    }

    @action("close catalog file")
    closeCatalogFile(fileId: number): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.CloseCatalogFile.create({fileId});
            this.logEvent(CARTA.EventType.CLOSE_CATALOG_FILE, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.CLOSE_CATALOG_FILE, CARTA.CloseCatalogFile.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    async saveFile(
        fileId: number,
        outputFileDirectory: string,
        outputFileName: string,
        outputFileType: CARTA.FileType,
        regionId?: number,
        channels?: number[],
        stokes?: number[],
        shouldKeepDegenerate?: boolean,
        restFreq?: number,
        shouldOverwrite: boolean = false
    ): Promise<CARTA.SaveFileAck.$Properties> {
        if (AppStore.Instance.getFrame(fileId)?.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        const message = CARTA.SaveFile.create({fileId, outputFileDirectory, outputFileName, outputFileType, regionId, channels, stokes, keepDegenerate: shouldKeepDegenerate, restFreq, overwrite: shouldOverwrite});
        return this.request<CARTA.SaveFileAck.$Properties>(CARTA.EventType.SAVE_FILE, CARTA.SaveFile, message);
    }

    closeFile(fileId: number): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.CloseFile.create({fileId});
            this.logEvent(CARTA.EventType.CLOSE_FILE, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.CLOSE_FILE, CARTA.CloseFile.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set channels")
    setChannels(
        fileId: number,
        channel: number | undefined,
        stokes: number,
        requiredTiles: CARTA.AddRequiredTiles.$Properties,
        isChannelMapEnabled?: boolean,
        _channelRange?: CARTA.IntBounds.$Properties | undefined,
        currentRange?: CARTA.IntBounds.$Properties
    ): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const channelRange: CARTA.IntBounds.$Properties | null = _channelRange || null;
            const message = CARTA.SetImageChannels.create({fileId, channel, stokes, requiredTiles, channelMapEnabled: isChannelMapEnabled, channelRange, currentRange});
            this.logEvent(CARTA.EventType.SET_IMAGE_CHANNELS, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.SET_IMAGE_CHANNELS, CARTA.SetImageChannels.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set cursor")
    setCursor(fileId: number, x: number, y: number): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.SetCursor.create({fileId, point: {x, y}});
            this.logEvent(CARTA.EventType.SET_CURSOR, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.SET_CURSOR, CARTA.SetCursor.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    async setRegion(fileId: number, regionId: number, region: RegionStore): Promise<CARTA.SetRegionAck.$Properties> {
        const message = CARTA.SetRegion.create({
            fileId,
            regionId,
            regionInfo: {
                regionType: region.regionType,
                rotation: region.rotation,
                controlPoints: region.controlPoints.slice()
            }
        });
        return this.request<CARTA.SetRegionAck.$Properties>(CARTA.EventType.SET_REGION, CARTA.SetRegion, message);
    }

    @action("remove region")
    removeRegion(regionId: number) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.RemoveRegion.create({regionId});
            this.logEvent(CARTA.EventType.REMOVE_REGION, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.REMOVE_REGION, CARTA.RemoveRegion.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set catalog filter")
    setCatalogFilterRequest(filterRequest: CARTA.CatalogFilterRequest.$Properties): number | false {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const requestId = this.eventCounter;
            this.logEvent(CARTA.EventType.CATALOG_FILTER_REQUEST, requestId, filterRequest, false);
            if (this.sendEvent(CARTA.EventType.CATALOG_FILTER_REQUEST, CARTA.CatalogFilterRequest.encode(filterRequest).finish())) {
                return requestId;
            }
        }
        return false;
    }

    @action("set spatial requirements")
    setSpatialRequirements(requirementsMessage: CARTA.SetSpatialRequirements.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_SPATIAL_REQUIREMENTS, this.eventCounter, requirementsMessage, false);
            if (this.sendEvent(CARTA.EventType.SET_SPATIAL_REQUIREMENTS, CARTA.SetSpatialRequirements.encode(requirementsMessage).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set spectral requirements")
    setSpectralRequirements(requirementsMessage: CARTA.SetSpectralRequirements.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_SPECTRAL_REQUIREMENTS, this.eventCounter, requirementsMessage, false);
            if (this.sendEvent(CARTA.EventType.SET_SPECTRAL_REQUIREMENTS, CARTA.SetSpectralRequirements.encode(requirementsMessage).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set stats requirements")
    setStatsRequirements(requirementsMessage: CARTA.SetStatsRequirements.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_STATS_REQUIREMENTS, this.eventCounter, requirementsMessage, false);
            if (this.sendEvent(CARTA.EventType.SET_STATS_REQUIREMENTS, CARTA.SetStatsRequirements.encode(requirementsMessage).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set histogram requirements")
    setHistogramRequirements(requirementsMessage: CARTA.SetHistogramRequirements.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_HISTOGRAM_REQUIREMENTS, this.eventCounter, requirementsMessage, false);
            if (this.sendEvent(CARTA.EventType.SET_HISTOGRAM_REQUIREMENTS, CARTA.SetHistogramRequirements.encode(requirementsMessage).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("add required tiles")
    addRequiredTiles(fileId: number, tiles: Array<number>, quality: number, currentTiles?: number[]): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.AddRequiredTiles.create({fileId, tiles, compressionQuality: quality, compressionType: CARTA.CompressionType.ZFP, currentTiles});
            this.logEvent(CARTA.EventType.ADD_REQUIRED_TILES, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.ADD_REQUIRED_TILES, CARTA.AddRequiredTiles.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("remove required tiles")
    removeRequiredTiles(fileId: number, tiles: Array<number>): boolean {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.RemoveRequiredTiles.create({fileId, tiles});
            this.logEvent(CARTA.EventType.REMOVE_REQUIRED_TILES, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.REMOVE_REQUIRED_TILES, CARTA.RemoveRequiredTiles.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    async startAnimation(animationMessage: CARTA.StartAnimation.$Properties): Promise<CARTA.StartAnimationAck.$Properties> {
        return this.request<CARTA.StartAnimationAck.$Properties>(CARTA.EventType.START_ANIMATION, CARTA.StartAnimation, animationMessage);
    }

    @action("stop animation")
    stopAnimation(animationMessage: CARTA.StopAnimation.$Properties) {
        this.animationId = INVALID_ANIMATION_ID;
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.STOP_ANIMATION, this.eventCounter, animationMessage, false);
            if (this.sendEvent(CARTA.EventType.STOP_ANIMATION, CARTA.StopAnimation.encode(animationMessage).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("animation flow control")
    sendAnimationFlowControl(message: CARTA.AnimationFlowControl.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.ANIMATION_FLOW_CONTROL, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.ANIMATION_FLOW_CONTROL, CARTA.AnimationFlowControl.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("channel map flow control")
    sendChannelMapFlowControl(message: CARTA.ChannelMapFlowControl.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.CHANNEL_MAP_FLOW_CONTROL, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.CHANNEL_MAP_FLOW_CONTROL, CARTA.ChannelMapFlowControl.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set contour parameters")
    setContourParameters(message: CARTA.SetContourParameters.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_CONTOUR_PARAMETERS, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.SET_CONTOUR_PARAMETERS, CARTA.SetContourParameters.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    @action("set vector overlay parameters")
    setVectorOverlayParameters(message: CARTA.SetVectorOverlayParameters.$Properties) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SET_VECTOR_OVERLAY_PARAMETERS, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.SET_VECTOR_OVERLAY_PARAMETERS, CARTA.SetVectorOverlayParameters.encode(message).finish())) {
                return true;
            }
        }
        return false;
    }

    async resumeSession(message: CARTA.ResumeSession.$Properties): Promise<CARTA.ResumeSessionAck.$Properties> {
        return this.request<CARTA.ResumeSessionAck.$Properties>(CARTA.EventType.RESUME_SESSION, CARTA.ResumeSession, message);
    }

    @action("set auth token")
    setAuthToken = (token: string) => {
        document.cookie = `CARTA-Authorization=${token}; path=/`;
    };

    async requestMoment(message: CARTA.MomentCalculation.$Properties): Promise<CARTA.MomentCalculationAck.$Properties> {
        if (AppStore.Instance.getFrame(message.selection?.fileId ?? NaN)?.isSpectralAxisNonlinear && message.outputs?.some(({moment}) => NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS.includes(moment!))) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        return this.request<CARTA.MomentCalculationAck.$Properties>(CARTA.EventType.MOMENT_CALCULATION, CARTA.MomentCalculation, message);
    }

    cancelRequestingMoment(fileId: number) {
        this.cancelRequests(CARTA.EventType.MOMENT_CALCULATION, ({selection}: CARTA.MomentCalculation.$Properties) => selection?.fileId === fileId);
    }

    /** Cancels the lists of images and regions, or those of catalogs. */
    cancelRequestingFileList(fileListType: CARTA.FileListType) {
        if (fileListType === CARTA.FileListType.Catalog) {
            this.cancelRequests(CARTA.EventType.CATALOG_LIST_REQUEST);
        } else {
            this.cancelRequests(CARTA.EventType.FILE_LIST_REQUEST);
            this.cancelRequests(CARTA.EventType.REGION_LIST_REQUEST);
        }
    }

    async requestPV(message: CARTA.PvCalculation.$Properties): Promise<CARTA.PvCalculationAck.$Properties> {
        if (AppStore.Instance.getFrame(message.selection?.fileId ?? NaN)?.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        return this.request<CARTA.PvCalculationAck.$Properties>(CARTA.EventType.PV_CALCULATION, CARTA.PvCalculation, message);
    }

    /**
     * Asks for the image of a PV preview. While the user moves the line, the backend leaves out requests that a newer one replaced.
     * Such a request is rejected as cancelled when the image of a newer one comes.
     */
    async requestPvPreview(message: CARTA.PvPreviewRequest.$Properties): Promise<CARTA.PvPreviewImage.$Properties> {
        if (AppStore.Instance.getFrame(message.cube?.fileId ?? NaN)?.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        return this.request<CARTA.PvPreviewImage.$Properties>(CARTA.EventType.PV_PREVIEW_REQUEST, CARTA.PvPreviewRequest, message);
    }

    async requestRemoteFile(message: CARTA.RemoteFileRequest.$Properties): Promise<CARTA.RemoteFileResponse.$Properties> {
        return this.request<CARTA.RemoteFileResponse.$Properties>(CARTA.EventType.REMOTE_FILE_REQUEST, CARTA.RemoteFileRequest, message);
    }

    /** Cancels the PV image of an image. With `previewId`, also the request for that preview. */
    cancelRequestingPV(fileId: number, previewId?: number) {
        this.cancelRequests(CARTA.EventType.PV_CALCULATION, ({selection}: CARTA.PvCalculation.$Properties) => selection?.fileId === fileId);
        if (previewId !== undefined) {
            this.cancelRequests(CARTA.EventType.PV_PREVIEW_REQUEST, (message: CARTA.PvPreviewRequest.$Properties) => message.previewId === previewId);
        }
    }

    closePvPreview(previewId: number) {
        if (this.connectionStatus !== ConnectionStatus.ACTIVE) {
            throw new Error("Not connected");
        } else {
            const message = CARTA.ClosePvPreview.create({previewId});
            this.logEvent(CARTA.EventType.CLOSE_PV_PREVIEW, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.CLOSE_PV_PREVIEW, CARTA.ClosePvPreview.encode(message).finish())) {
                return true;
            }
            throw new Error("Could not send event");
        }
    }

    async requestFitting(message: CARTA.FittingCalculation.$Properties): Promise<CARTA.FittingCalculationAck.$Properties> {
        return this.request<CARTA.FittingCalculationAck.$Properties>(CARTA.EventType.FITTING_CALCULATION, CARTA.FittingCalculation, message);
    }

    cancelRequestingFitting(fileId: number) {
        this.cancelRequests(CARTA.EventType.FITTING_CALCULATION, ({plane}: CARTA.FittingCalculation.$Properties) => plane?.fileId === fileId);
    }

    @action("send scripting response")
    sendScriptingResponse = (message: CARTA.ScriptingResponse.$Properties) => {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.SCRIPTING_RESPONSE, this.eventCounter, message, false);
            if (this.sendEvent(CARTA.EventType.SCRIPTING_RESPONSE, CARTA.ScriptingResponse.encode(message).finish())) {
                return true;
            }
        }
        return false;
    };

    public serverHasFeature(feature: CARTA.ServerFeatureFlags): boolean {
        return (this.serverFeatureFlags & feature) !== 0;
    }

    private messageHandler(event: MessageEvent) {
        if (event.data === "PONG") {
            this.lastPongTime = performance.now();
            this.updateEndToEndPing();
            return;
        } else if (!event.data || event.data.byteLength < 8) {
            console.log("Unknown event format");
            return;
        }

        const eventHeader16 = new Uint16Array(event.data, 0, 2);
        const eventHeader32 = new Uint32Array(event.data, 4, 1);
        const eventData = new Uint8Array(event.data, 8);

        const eventType: CARTA.EventType = eventHeader16[0];
        const eventIcdVersion = eventHeader16[1];
        const eventId = eventHeader32[0];

        if (eventIcdVersion !== BackendService.IcdVersion) {
            this.refuseServer(eventIcdVersion);
            return;
        }
        try {
            const decoderEntry = this.decoderMap.get(eventType);
            if (decoderEntry) {
                const parsedMessage = decoderEntry.messageClass.decode(eventData);
                if (parsedMessage) {
                    this.logEvent(eventType, eventId, parsedMessage);
                    decoderEntry.handler.call(this, eventId, parsedMessage);
                } else {
                    console.log(`Unsupported event response ${eventType}`);
                }
            } else {
                throw Error("no decoder");
            }
        } catch (e) {
            console.log(e);
        }
    }

    /** Ends the connection to a server whose messages this frontend cannot read. */
    @action private refuseServer(serverIcdVersion: number) {
        this.connection.onclose = null;
        this.connection.onmessage = null;
        this.connection.close();
        this.incompatibility =
            `This CARTA frontend (${CARTA_INFO.version}) cannot work with this server. ` +
            `The frontend uses version ${BackendService.IcdVersion} of the interface, and the server uses version ${serverIcdVersion}. ` +
            "Please install a frontend and a server that belong together.";
        this.connectionStatus = ConnectionStatus.CLOSED;
        this.failPendingRequests(this.incompatibility);
    }

    /** Sends a request and waits for its answer. */
    private async request<T>(eventType: CARTA.EventType, messageClass: {encode: (message: any) => protobuf.Writer}, message: object): Promise<T> {
        if (this.connectionStatus !== ConnectionStatus.ACTIVE) {
            throw new Error("Not connected");
        }
        const requestId = this.eventCounter;
        this.logEvent(eventType, requestId, message, false);
        if (!this.sendEvent(eventType, messageClass.encode(message).finish())) {
            throw new Error("Could not send event");
        }
        const deferred = new Deferred<T>();
        this.pendingRequests.set(requestId, {eventType, message, deferred});
        return deferred.promise;
    }

    /**
     * Asks the backend to stop the requests of a type that still wait for an answer. Each of them still gets one: a success if it
     * was already done, and else the error that it was cancelled.
     */
    private cancelRequests(eventType: CARTA.EventType, isMeant: (message: any) => boolean = () => true) {
        for (const [requestId, pending] of Array.from(this.pendingRequests)) {
            if (pending.eventType === eventType && isMeant(pending.message)) {
                const message = CARTA.CancelRequest.create({requestId});
                this.logEvent(CARTA.EventType.CANCEL_REQUEST, this.eventCounter, message, false);
                this.sendEvent(CARTA.EventType.CANCEL_REQUEST, CARTA.CancelRequest.encode(message).finish());
            }
        }
    }

    /** Rejects all requests that wait for an answer. None of them gets one after the connection ends. */
    private failPendingRequests(reason: string) {
        const pending = Array.from(this.pendingRequests.values());
        this.pendingRequests.clear();
        pending.forEach(({deferred}) => deferred.reject(new RequestError(reason)));
    }

    private onDeferredResponse(eventId: number, response: IBackendResponse) {
        const deferred = this.pendingRequests.get(eventId)?.deferred;
        if (!deferred) {
            console.log(`Can't find deferred for request ${eventId}`);
            return;
        }
        this.pendingRequests.delete(eventId);
        // Messages of an older kind have no outcome.
        if (!("outcome" in response)) {
            if (response.success) {
                deferred.resolve(response);
            } else {
                deferred.reject(new RequestError(response.message ?? ""));
            }
            return;
        }
        const {outcome} = response;
        if (!outcome) {
            deferred.reject(new RequestError("The answer of the server is not complete"));
        } else if (outcome.code) {
            deferred.reject(new RequestError(outcome.message ?? "", outcome.code));
        } else {
            if (outcome.notes?.length) {
                this.noteStream.next(outcome.notes);
            }
            deferred.resolve(response);
        }
    }

    private onRequestProgress(eventId: number, progress: CARTA.RequestProgress) {
        const pending = this.pendingRequests.get(eventId);
        if (pending) {
            this.progressStream.next({eventType: pending.eventType, request: pending.message, progress});
        }
    }

    private onRegisterViewerAck(eventId: number, ack: CARTA.RegisterViewerAck) {
        this.sessionId = ack.sessionId;
        runInAction(() => {
            this.serverFeatureFlags = ack.serverFeatureFlags;
            this.serverName = ack.serverName;
            this.serverVersion = ack.serverVersion;
        });

        TelemetryService.Instance.addTelemetryEntry(TelemetryAction.Connection, {serverFeatureFlags: ack.serverFeatureFlags, platformInfo: ack.platformStrings});
        this.onDeferredResponse(eventId, ack);
    }

    private onStartAnimationAck(eventId: number, ack: CARTA.StartAnimationAck) {
        this.animationId = ack.outcome?.code === CARTA.ErrorCode.ERROR_NONE ? ack.animationId : INVALID_ANIMATION_ID;
        this.onDeferredResponse(eventId, ack);
    }

    private onStreamedRasterTileData(_eventId: number, rasterTileData: CARTA.RasterTileData) {
        this.rasterTileStream.next(rasterTileData);
    }

    private onStreamedRasterSync(_eventId: number, rasterTileSync: CARTA.RasterTileSync) {
        this.rasterSyncStream.next(rasterTileSync);
    }

    private onStreamedRegionHistogramData(_eventId: number, regionHistogramData: CARTA.RegionHistogramData) {
        this.histogramStream.next(regionHistogramData);
    }

    private onStreamedErrorData(_eventId: number, errorData: CARTA.ErrorData) {
        this.errorStream.next(errorData);
    }

    private onStreamedSpatialProfileData(_eventId: number, spatialProfileData: CARTA.SpatialProfileData) {
        this.spatialProfileStream.next(spatialProfileData);
    }

    private onStreamedSpectralProfileData(_eventId: number, spectralProfileData: CARTA.SpectralProfileData) {
        this.spectralProfileStream.next(spectralProfileData);
    }

    private onStreamedRegionStatsData(_eventId: number, regionStatsData: CARTA.RegionStatsData) {
        this.statsStream.next(regionStatsData);
    }

    private onStreamedContourData(_eventId: number, contourData: CARTA.ContourImageData) {
        this.contourStream.next(contourData);
    }

    private onStreamedVectorOverlayData(_eventId: number, overlayData: CARTA.VectorOverlayTileData) {
        this.vectorTileStream.next(overlayData);
    }

    private onScriptingRequest(_eventId: number, scriptingRequest: CARTA.ScriptingRequest) {
        this.scriptingStream.next(scriptingRequest);
    }

    private onStreamedCatalogData(eventId: number, catalogFilter: CARTA.CatalogFilterResponse) {
        this.catalogStream.next({requestId: eventId, message: catalogFilter});
    }

    private onPvPreviewImage(eventId: number, image: CARTA.PvPreviewImage) {
        this.onDeferredResponse(eventId, image);
        for (const [requestId, {eventType, message, deferred}] of Array.from(this.pendingRequests)) {
            if (requestId < eventId && eventType === CARTA.EventType.PV_PREVIEW_REQUEST && message.previewId === image.previewId) {
                this.pendingRequests.delete(requestId);
                deferred.reject(new RequestError("A newer request replaced it", CARTA.ErrorCode.ERROR_CANCELLED));
            }
        }
    }

    private sendEvent(eventType: CARTA.EventType, payload: Uint8Array): boolean {
        if (this.connection.readyState === WebSocket.OPEN) {
            const eventData = new Uint8Array(8 + payload.byteLength);
            const eventHeader16 = new Uint16Array(eventData.buffer, 0, 2);
            const eventHeader32 = new Uint32Array(eventData.buffer, 4, 1);
            eventHeader16[0] = eventType;
            eventHeader16[1] = BackendService.IcdVersion;
            eventHeader32[0] = this.eventCounter;

            eventData.set(payload, 8);
            this.connection.send(eventData);
            this.eventCounter++;
            return true;
        } else {
            console.log("Error sending event");
            this.eventCounter++;
            return false;
        }
    }

    private logEvent(eventType: CARTA.EventType, eventId: number, message: any, isIncoming: boolean = true) {
        const eventName = CARTA.EventType[eventType];
        if (this.isLoggingEnabled && PreferenceStore.Instance.isEventLoggingEnabled(eventType)) {
            if (isIncoming) {
                if (eventId === 0) {
                    console.log(`<== ${eventName} [Stream]`);
                } else {
                    console.log(`<== ${eventName} [${eventId}]`);
                }
            } else {
                console.log(`${eventName} [${eventId}] ==>`);
            }
            console.log(message);
            console.log("\n");
        }
    }
}
