import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable, runInAction} from "mobx";
import * as protobuf from "protobufjs/minimal";
import {Subject} from "rxjs";

import {ConnectionStatus, TelemetryAction} from "enums";
import {CARTA_INFO, NONLINEAR_SPECTRAL_AXIS_MESSAGE, NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS} from "models";
import {ApiService, TelemetryService} from "services";
import {AppStore, PreferenceStore} from "stores";

// protobufjs >= 8.7 rejects a whole message if any string field contains invalid UTF-8.
// Backend strings may contain such bytes (e.g. Latin-1 characters in a FITS header or non-UTF-8 file names),
// so read them loosely as protobufjs 8.5 did, replacing invalid bytes instead of throwing.
protobuf.Reader.prototype.stringVerify = function (this: protobuf.Reader) {
    return this.string();
};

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
    requestId: number;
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
    /** Names the files that the server shows. Empty if the server does not tell. */
    filesId: string = "";
    /** Why this frontend cannot work with the server. Empty if it can. */
    @observable incompatibility: string = "";

    /** Counts the calls of `connect`. Work that started with another number belongs to an earlier connection. */
    public connectionNumber: number = 0;
    /** The request of the animation that plays. Its frames move the images. */
    public animationRequestId: number | undefined;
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
    readonly frameSyncStream: Subject<StreamedMessage<CARTA.FrameSync>>;
    readonly planeHistogramStream: Subject<CARTA.PlaneHistogram>;
    readonly errorStream: Subject<CARTA.ErrorData>;
    readonly contourStream: Subject<CARTA.ContourImageData>;
    readonly regionAnalysisStream: Subject<StreamedMessage<CARTA.RegionAnalysisData>>;
    readonly catalogStream: Subject<StreamedMessage<CARTA.CatalogFilterResponse>>;
    /** What the user should know about requests that worked. */
    readonly noteStream: Subject<string[]>;
    readonly progressStream: Subject<ProgressOfRequest>;
    readonly lightCurvePositionStream: Subject<StreamedMessage<CARTA.LightCurvePosition>>;
    readonly lightCurveInfoStream: Subject<StreamedMessage<CARTA.LightCurveImageInfo>>;
    readonly lightCurvePointsStream: Subject<StreamedMessage<CARTA.LightCurvePoints>>;
    readonly scriptingStream: Subject<CARTA.ScriptingRequest>;
    readonly vectorTileStream: Subject<CARTA.VectorOverlayTileData>;
    private readonly decoderMap: Map<CARTA.EventType, {messageClass: any; handler: HandlerFunction}>;

    private constructor() {
        makeObservable(this);

        this.isLoggingEnabled = true;
        this.pendingRequests = new Map<number, PendingRequest>();

        this.eventCounter = 1;
        this.sessionId = 0;
        this.rasterTileStream = new Subject<CARTA.RasterTileData>();
        this.frameSyncStream = new Subject<StreamedMessage<CARTA.FrameSync>>();
        this.planeHistogramStream = new Subject<CARTA.PlaneHistogram>();
        this.errorStream = new Subject<CARTA.ErrorData>();
        this.contourStream = new Subject<CARTA.ContourImageData>();
        this.noteStream = new Subject<string[]>();
        this.progressStream = new Subject<ProgressOfRequest>();
        this.lightCurvePositionStream = new Subject<StreamedMessage<CARTA.LightCurvePosition>>();
        this.lightCurveInfoStream = new Subject<StreamedMessage<CARTA.LightCurveImageInfo>>();
        this.lightCurvePointsStream = new Subject<StreamedMessage<CARTA.LightCurvePoints>>();
        this.scriptingStream = new Subject<CARTA.ScriptingRequest>();
        this.regionAnalysisStream = new Subject<StreamedMessage<CARTA.RegionAnalysisData>>();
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
            [CARTA.EventType.SAVE_CATALOG_FILE_ACK, {messageClass: CARTA.SaveCatalogFileAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SET_IMAGE_MASK_ACK, {messageClass: CARTA.SetImageMaskAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SET_AXIS_POSITIONS_ACK, {messageClass: CARTA.SetAxisPositionsAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.EXPORT_REGION_ACK, {messageClass: CARTA.ExportRegionAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.START_ANIMATION_ACK, {messageClass: CARTA.StartAnimationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.RASTER_TILE_DATA, {messageClass: CARTA.RasterTileData, handler: this.onStreamedRasterTileData}],
            [CARTA.EventType.PLANE_HISTOGRAM, {messageClass: CARTA.PlaneHistogram, handler: this.onPlaneHistogram}],
            [CARTA.EventType.ERROR_DATA, {messageClass: CARTA.ErrorData, handler: this.onStreamedErrorData}],
            [CARTA.EventType.CONTOUR_IMAGE_DATA, {messageClass: CARTA.ContourImageData, handler: this.onStreamedContourData}],
            [CARTA.EventType.REGION_ANALYSIS_DATA, {messageClass: CARTA.RegionAnalysisData, handler: this.onStreamedRegionAnalysisData}],
            [CARTA.EventType.CATALOG_FILTER_RESPONSE, {messageClass: CARTA.CatalogFilterResponse, handler: this.onStreamedCatalogData}],
            [CARTA.EventType.FRAME_SYNC, {messageClass: CARTA.FrameSync, handler: this.onFrameSync}],
            [CARTA.EventType.REQUEST_PROGRESS, {messageClass: CARTA.RequestProgress, handler: this.onRequestProgress}],
            [CARTA.EventType.MOMENT_CALCULATION_ACK, {messageClass: CARTA.MomentCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.SCRIPTING_REQUEST, {messageClass: CARTA.ScriptingRequest, handler: this.onScriptingRequest}],
            [CARTA.EventType.CONCAT_STOKES_FILES_ACK, {messageClass: CARTA.ConcatStokesFilesAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.PV_CALCULATION_ACK, {messageClass: CARTA.PvCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.FITTING_CALCULATION_ACK, {messageClass: CARTA.FittingCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.LIGHT_CURVE_CALCULATION_ACK, {messageClass: CARTA.LightCurveCalculationAck, handler: this.onDeferredResponse}],
            [CARTA.EventType.LIGHT_CURVE_POSITION, {messageClass: CARTA.LightCurvePosition, handler: this.onStreamedLightCurvePosition}],
            [CARTA.EventType.LIGHT_CURVE_IMAGE_INFO, {messageClass: CARTA.LightCurveImageInfo, handler: this.onStreamedLightCurveInfo}],
            [CARTA.EventType.LIGHT_CURVE_POINTS, {messageClass: CARTA.LightCurvePoints, handler: this.onStreamedLightCurvePoints}],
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

    /** @param ready - What has to be there before the session starts, such as the preferences. The socket opens meanwhile. */
    @action("connect")
    async connect(url: string, ready?: Promise<unknown>): Promise<CARTA.RegisterViewerAck.$Properties> {
        if (this.connection) {
            this.connection.onclose = null;
            this.connection.onmessage = null;
            this.connection.close();
        }
        this.connectionNumber++;
        this.failPendingRequests(CONNECTION_LOST_MESSAGE);
        this.animationRequestId = undefined;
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

        const register = action(() => {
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
        this.connection.onopen = () => {
            if (!ready) {
                register();
                return;
            }
            const {connection} = this;
            ready.then(
                () => this.connection === connection && connection.readyState === WebSocket.OPEN && register(),
                () => {}
            );
        };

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
        styledRegions: CARTA.StyledRegion.$Properties[],
        shouldOverwrite: boolean = false
    ): Promise<CARTA.ExportRegionAck.$Properties> {
        const message = CARTA.ExportRegion.create({directory, file, type, fileId, styledRegions, coordType, overwrite: shouldOverwrite});
        return this.request<CARTA.ExportRegionAck.$Properties>(CARTA.EventType.EXPORT_REGION, CARTA.ExportRegion, message);
    }

    async saveCatalogFile(directory: string, name: string, type: CARTA.CatalogFileType, contents: Uint8Array, shouldOverwrite: boolean): Promise<CARTA.SaveCatalogFileAck.$Properties> {
        const message = CARTA.SaveCatalogFile.create({directory, name, type, contents, overwrite: shouldOverwrite});
        return this.request<CARTA.SaveCatalogFileAck.$Properties>(CARTA.EventType.SAVE_CATALOG_FILE, CARTA.SaveCatalogFile, message);
    }

    /** Replaces all masks of an image. Everything of the image that comes after the answer has the new ones. */
    async setImageMask(fileId: number, ranges: CARTA.MaskRange.$Properties[]): Promise<CARTA.SetImageMaskAck.$Properties> {
        const message = CARTA.SetImageMask.create({fileId, ranges});
        return this.request<CARTA.SetImageMaskAck.$Properties>(CARTA.EventType.SET_IMAGE_MASK, CARTA.SetImageMask, message);
    }

    /** Goes to other places on the axes that an image neither shows nor steps through, such as another time. */
    async setAxisPositions(fileId: number, positions: CARTA.AxisPosition.$Properties[]): Promise<CARTA.SetAxisPositionsAck.$Properties> {
        const message = CARTA.SetAxisPositions.create({fileId, positions});
        return this.request<CARTA.SetAxisPositionsAck.$Properties>(CARTA.EventType.SET_AXIS_POSITIONS, CARTA.SetAxisPositions, message);
    }

    async loadFile(
        directory: string,
        file: string,
        hdu: string,
        fileId: number,
        isImageArithmetic: boolean,
        hasAipsBeamSupport: boolean = AppStore.Instance.preferenceStore.hasAipsBeamSupport,
        axes?: CARTA.ImageAxesSelection.$Properties
    ): Promise<CARTA.OpenFileAck.$Properties> {
        const message = CARTA.OpenFile.create({
            directory,
            file,
            hdu,
            fileId,
            lelExpr: isImageArithmetic,
            renderMode: CARTA.RenderMode.RASTER,
            supportAipsBeam: hasAipsBeamSupport,
            axes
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
        region?: CARTA.RegionShape.$Properties,
        channels?: number[],
        stokes?: number[],
        shouldKeepDegenerate?: boolean,
        restFreq?: number,
        shouldOverwrite: boolean = false,
        /** Whether the pixels that a mask of the image hides are saved, too. Otherwise they are NaN. */
        isMaskIgnored: boolean = false,
        /** The places to save on the axes that the image neither shows nor steps through. All of an axis that is left out are saved. */
        axisRanges: CARTA.AxisRange.$Properties[] = [],
        /** Called with the message before it is sent. `cancelMessages` can find the request by it. */
        onSend?: (message: object) => void
    ): Promise<CARTA.SaveFileAck.$Properties> {
        if (AppStore.Instance.getFrame(fileId)?.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        const message = CARTA.SaveFile.create({fileId, outputFileDirectory, outputFileName, outputFileType, region, channels, stokes, keepDegenerate: shouldKeepDegenerate, restFreq, overwrite: shouldOverwrite, isMaskIgnored, axisRanges});
        onSend?.(message);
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

    /** Sends a request whose results come in streams. Returns its ID, or false if it could not be sent. */
    private sendStreamRequest(eventType: CARTA.EventType, messageClass: {encode: (message: any) => protobuf.Writer}, message: object): number | false {
        if (this.connectionStatus !== ConnectionStatus.ACTIVE) {
            return false;
        }
        const requestId = this.eventCounter;
        this.logEvent(eventType, requestId, message, false);
        return this.sendEvent(eventType, messageClass.encode(message).finish()) && requestId;
    }

    /** Sets the plane of an image and the tiles in view, or only the tiles. Returns the ID of the request, or false. */
    setImageView(message: CARTA.SetImageView.$Properties): number | false {
        return this.sendStreamRequest(CARTA.EventType.SET_IMAGE_VIEW, CARTA.SetImageView, message);
    }

    /** Sets the channels and the tiles that a channel map shows. Returns the ID of the request, or false. */
    setChannelMapView(message: CARTA.SetChannelMapView.$Properties): number | false {
        return this.sendStreamRequest(CARTA.EventType.SET_CHANNEL_MAP_VIEW, CARTA.SetChannelMapView, message);
    }

    /** Tells the backend that the frontend is done with a frame. */
    sendFrameReceived(frameId: number) {
        this.sendStreamRequest(CARTA.EventType.FRAME_RECEIVED, CARTA.FrameReceived, {frameId});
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

    /** Returns the ID of the request, or false if it could not be sent. The results come in `regionAnalysisStream`. */
    sendRegionAnalysis(message: CARTA.RegionAnalysis.$Properties): number | false {
        return this.sendStreamRequest(CARTA.EventType.REGION_ANALYSIS, CARTA.RegionAnalysis, message);
    }

    async startAnimation(animationMessage: CARTA.StartAnimation.$Properties): Promise<CARTA.StartAnimationAck.$Properties> {
        // Frames can come before the answer.
        const requestId = this.eventCounter;
        this.animationRequestId = requestId;
        try {
            return await this.request<CARTA.StartAnimationAck.$Properties>(CARTA.EventType.START_ANIMATION, CARTA.StartAnimation, animationMessage);
        } catch (err) {
            if (this.animationRequestId === requestId) {
                this.animationRequestId = undefined;
            }
            throw err;
        }
    }

    @action("stop animation")
    stopAnimation(animationMessage: CARTA.StopAnimation.$Properties) {
        this.animationRequestId = undefined;
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            this.logEvent(CARTA.EventType.STOP_ANIMATION, this.eventCounter, animationMessage, false);
            if (this.sendEvent(CARTA.EventType.STOP_ANIMATION, CARTA.StopAnimation.encode(animationMessage).finish())) {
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

    /** Asks for the points of a light curve. They come in `lightCurvePositionStream`, `lightCurveInfoStream` and `lightCurvePointsStream`, and the answer comes after the last one. */
    requestLightCurve(message: CARTA.LightCurveCalculation.$Properties): {requestId: number; answer: Promise<CARTA.LightCurveCalculationAck.$Properties>} {
        const requestId = this.eventCounter;
        return {requestId, answer: this.request<CARTA.LightCurveCalculationAck.$Properties>(CARTA.EventType.LIGHT_CURVE_CALCULATION, CARTA.LightCurveCalculation, message)};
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

    /** The ID of the last message that was sent. Later messages have higher ones. */
    get newestRequestId(): number {
        return this.eventCounter - 1;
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
                this.cancelRequest(requestId);
            }
        }
    }

    /** Asks the backend to stop the requests whose message is meant, as `cancelRequests` does. */
    cancelMessages(isMeant: (message: object) => boolean) {
        for (const [requestId, {message}] of Array.from(this.pendingRequests)) {
            if (message && isMeant(message)) {
                this.cancelRequest(requestId);
            }
        }
    }

    /** Asks the backend to stop a request. One that has ended is left alone. */
    cancelRequest(requestId: number) {
        if (this.connectionStatus === ConnectionStatus.ACTIVE) {
            const message = CARTA.CancelRequest.create({requestId});
            this.logEvent(CARTA.EventType.CANCEL_REQUEST, this.eventCounter, message, false);
            this.sendEvent(CARTA.EventType.CANCEL_REQUEST, CARTA.CancelRequest.encode(message).finish());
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
            this.progressStream.next({requestId: eventId, eventType: pending.eventType, request: pending.message, progress});
        }
    }

    private onRegisterViewerAck(eventId: number, ack: CARTA.RegisterViewerAck) {
        this.sessionId = ack.sessionId;
        this.filesId = ack.filesId;
        runInAction(() => {
            this.serverFeatureFlags = ack.serverFeatureFlags;
            this.serverName = ack.serverName;
            this.serverVersion = ack.serverVersion;
        });

        TelemetryService.Instance.addTelemetryEntry(TelemetryAction.Connection, {serverFeatureFlags: ack.serverFeatureFlags, platformInfo: ack.platformStrings});
        this.onDeferredResponse(eventId, ack);
    }

    private onStreamedRasterTileData(_eventId: number, rasterTileData: CARTA.RasterTileData) {
        this.rasterTileStream.next(rasterTileData);
    }

    private onFrameSync(requestId: number, message: CARTA.FrameSync) {
        this.frameSyncStream.next({requestId, message});
    }

    private onPlaneHistogram(_eventId: number, histogram: CARTA.PlaneHistogram) {
        this.planeHistogramStream.next(histogram);
    }

    private onStreamedErrorData(_eventId: number, errorData: CARTA.ErrorData) {
        this.errorStream.next(errorData);
    }

    private onStreamedRegionAnalysisData(requestId: number, message: CARTA.RegionAnalysisData) {
        this.regionAnalysisStream.next({requestId, message});
    }

    private onStreamedLightCurvePosition(requestId: number, message: CARTA.LightCurvePosition) {
        this.lightCurvePositionStream.next({requestId, message});
    }

    private onStreamedLightCurveInfo(requestId: number, message: CARTA.LightCurveImageInfo) {
        this.lightCurveInfoStream.next({requestId, message});
    }

    private onStreamedLightCurvePoints(requestId: number, message: CARTA.LightCurvePoints) {
        this.lightCurvePointsStream.next({requestId, message});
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
