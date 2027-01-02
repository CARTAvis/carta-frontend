import {CARTA} from "carta-protobuf";
import {LRUCache} from "mnemonist";
import {action, computed, makeObservable, observable} from "mobx";
import {firstValueFrom, Subject, throwError, timeout} from "rxjs";

import {type Point2D, TileCoordinate} from "models";
import {BackendService, TileWebGLService} from "services";
import {AppStore, type FrameStore, PREVIEW_PV_FILEID} from "stores";
import {clamp, copyToFP32Texture, createFP32Texture, GL2} from "utilities";

import ZFPWorker from "!worker-loader!zfp_wrapper";

export interface RasterTile {
    data?: Float32Array;
    width: number | null | undefined;
    height: number | null | undefined;
    textureCoordinate: number | undefined;
}

export interface CompressedTile {
    tile: CARTA.TileData.$Properties;
    channel: number | null | undefined;
    compressionQuality: number | null | undefined;
}

/** The decompressed pixels of a tile. */
export interface TilePixels {
    coordinate: TileCoordinate;
    width: number;
    height: number;
    data: Float32Array;
}

export interface TileStreamDetails {
    tileCount: number | undefined;
    fileId: number | null | undefined;
    channel: number | null | undefined;
    stokes: number | null | undefined;
    flush: boolean;
}

export const TEXTURE_SIZE = 4096;
export const TILE_SIZE = 256;
export const MAX_TEXTURES = 8;
const SINGLE_TILE_DECOMPRESION_SYNC_ID = -1;
/** How long to wait for the next tile */
const READ_TIMEOUT_MS = 60_000;

const MAX_TILE_WORKERS = 8;
const MIN_TILE_WORKERS = 1;
const MAX_TILE_WORKERS_PER_CORE = 0.75;

interface TileMessageArgs {
    width: number | null | undefined;
    subsetHeight: number | null | undefined;
    subsetLength: number;
    requestId: number;
    tileCoordinate: number;
    layer: number | null | undefined;
    fileId: number;
    channel: number | null | undefined;
    stokes: number | null | undefined;
    compression?: number | null;
    nanEncodings?: Int32Array;
    syncId?: number | null;
}

function isTileKeyForFile(key: string | undefined, fileId: number) {
    return key?.startsWith(`${fileId}_`) ?? false;
}

export class TileService {
    private static staticInstance: TileService;

    public static get Instance() {
        if (!TileService.staticInstance) {
            TileService.staticInstance = new TileService();
        }
        return TileService.staticInstance;
    }

    private readonly backendService: BackendService;
    private readonly cacheMapCompressedTiles: Map<number, LRUCache<bigint | undefined, CompressedTile>>;
    private readonly pendingRequests: Map<string | undefined, Map<number, boolean>>;
    private readonly pendingDecompressions: Map<string, Map<number, Map<number, boolean>>>;
    private readonly channelMap: Map<number, {channel: number | null | undefined; stokes: number | null | undefined}>;
    private readonly completedChannels: Map<string, boolean>;
    readonly tileStream: Subject<TileStreamDetails>;
    private cachedTiles: LRUCache<bigint, RasterTile>;
    private lruCapacitySystem: number;
    private textureArray: Array<WebGLTexture | null>;
    private textureCoordinateQueue: Array<number | undefined>;
    private readonly workers: Worker[];
    /** What to do with the pixels of each tile that is decompressed for {@link readTiles}, by the ID of the read. */
    private readonly pendingReads = new Map<number, (data: Float32Array) => void>();
    /** Emits when a tile arrives, and when requests are added or dropped. */
    private readonly requestsChanged = new Subject<void>();
    /**
     * The files whose channel has changed, with the channels from before, until a tile shows that the backend has made
     * the change. A tile of one of the earlier channels does not show that, because it can be from before the change.
     */
    private readonly changingFiles = new Map<number, Set<string>>();
    private compressionRequestCounter: number;
    private pendingSynchronisedTiles: Map<string, Set<number>>;
    private receivedSynchronisedTiles: Map<string, Map<number, Map<number, RasterTile>>>;
    private isAnimationEnabled: boolean;
    private readonly gl: WebGL2RenderingContext | null;
    private syncIdMap: Map<number, boolean>;
    private syncIdTileCountMap: Map<number, number>;
    private currentlyStreamingChannelRange: {min: number; max: number};
    private currentlyStreamingTileRange: number[];

    @observable remainingTiles: number = 0;
    @observable workersReady: boolean[] | undefined;

    @computed get isZfpReady() {
        return this.workersReady && this.workersReady.every(isReady => isReady);
    }

    @action setWorkerReady(index: number) {
        if (this.workersReady && index >= 0 && index < this.workersReady.length) {
            this.workersReady[index] = true;
            this.workers[index].postMessage(["setid", index]);
        }
    }

    public decompressPreviewRasterData(previewData: CARTA.PvPreviewData) {
        const compressedArray = previewData.imageData;
        const nanEncodings32 = new Int32Array(previewData.nanEncodings.slice(0).buffer);
        const compressedView = new Uint8Array(Math.max(compressedArray.byteLength, previewData.width * previewData.height * 4));
        compressedView.set(compressedArray);

        const eventArgs = {
            fileId: PREVIEW_PV_FILEID,
            channel: 0,
            stokes: 0,
            width: previewData.width,
            subsetHeight: previewData.height,
            subsetLength: compressedArray.byteLength,
            compression: previewData.compressionQuality,
            nanEncodings: nanEncodings32,
            tileCoordinate: 0,
            layer: 0,
            requestId: 0,
            previewId: previewData.previewId
        };

        this.workers[0].postMessage(["preview decompress", compressedView.buffer, eventArgs, previewData], [compressedView.buffer, nanEncodings32.buffer]);
    }

    public setAnimationEnabled = (isEnabled: boolean) => {
        this.isAnimationEnabled = isEnabled;
    };

    public setCache = (lruCapacityGPU: number, lruCapacitySystem: number) => {
        // L1 cache: on GPU
        const numTilesPerTexture = (TEXTURE_SIZE * TEXTURE_SIZE) / (TILE_SIZE * TILE_SIZE);
        const numTextures = Math.min(Math.ceil(lruCapacityGPU / numTilesPerTexture), MAX_TEXTURES);
        lruCapacityGPU = numTextures * numTilesPerTexture;
        console.log(`lruGPU capacity rounded to : ${lruCapacityGPU}`);

        this.textureArray = new Array<WebGLTexture>(numTextures);
        this.initTextures();
        this.resetCoordinateQueue();
        this.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, lruCapacityGPU);

        // L2 cache: compressed tiles on system memory
        this.lruCapacitySystem = lruCapacitySystem;
    };

    private constructor() {
        this.backendService = BackendService.Instance;
        this.gl = TileWebGLService.Instance.gl;

        this.channelMap = new Map<number, {channel: number; stokes: number}>();
        this.pendingRequests = new Map<string, Map<number, boolean>>();
        this.cacheMapCompressedTiles = new Map<number, LRUCache<bigint, CompressedTile>>();
        this.pendingDecompressions = new Map<string, Map<number, Map<number, boolean>>>();
        this.completedChannels = new Map<string, boolean>();
        this.receivedSynchronisedTiles = new Map<string, Map<number, Map<number, RasterTile>>>();
        this.pendingSynchronisedTiles = new Map<string, Set<number>>();
        this.syncIdMap = new Map<number, boolean>();
        this.syncIdTileCountMap = new Map<number, number>();

        this.compressionRequestCounter = 0;
        this.isAnimationEnabled = false;

        this.tileStream = new Subject<TileStreamDetails>();
        this.backendService.rasterTileStream.subscribe(this.handleStreamedTiles);
        this.backendService.rasterSyncStream.subscribe(this.handleStreamSync);
        this.workers = new Array<Worker>(clamp(Math.ceil((navigator.hardwareConcurrency || 6) * MAX_TILE_WORKERS_PER_CORE), MIN_TILE_WORKERS, MAX_TILE_WORKERS));
        this.workersReady = new Array<boolean>(this.workers.length);

        for (let i = 0; i < this.workers.length; i++) {
            this.workers[i] = new ZFPWorker();
            this.workers[i].onmessage = (event: MessageEvent) => {
                if (event.data?.[0] === "ready") {
                    this.setWorkerReady(i);
                } else if (event.data?.[0] === "decompress" && event.data[3] !== undefined) {
                    // The worker passes the ID of a read back as it is. A read does not change the tiles on screen.
                    this.pendingReads.get(event.data[3])?.(new Float32Array(event.data[1], 0, event.data[2].width * event.data[2].subsetHeight));
                    this.pendingReads.delete(event.data[3]);
                } else if (event.data?.[0] === "decompress") {
                    const buffer = event.data[1];
                    const eventArgs = event.data[2] as TileMessageArgs;
                    const length = (eventArgs.width ?? NaN) * (eventArgs.subsetHeight ?? NaN);
                    const resultArray = new Float32Array(buffer, 0, length);
                    this.updateStream(eventArgs.fileId, eventArgs.channel, eventArgs.stokes, resultArray, eventArgs.width, eventArgs.subsetHeight, eventArgs.layer, eventArgs.tileCoordinate, eventArgs.syncId);
                } else if (event.data?.[0] === "preview decompress") {
                    const buffer = event.data[1];
                    const eventArgs = event.data[2];
                    const frame = AppStore.Instance.previewFrames.get(eventArgs.previewId);
                    const length = eventArgs.width * eventArgs.subsetHeight;
                    const resultArray = new Float32Array(buffer, 0, length);
                    frame?.setPreviewPVRasterData(resultArray);
                }
            };
        }
        makeObservable(this);
    }

    private resetCoordinateQueue() {
        const numTilesPerTexture = (TEXTURE_SIZE * TEXTURE_SIZE) / (TILE_SIZE * TILE_SIZE);
        const numTextures = this.textureArray.length;
        const totalTiles = numTextures * numTilesPerTexture;
        this.textureCoordinateQueue = new Array<number>(totalTiles);

        for (let i = 0; i < totalTiles; i++) {
            this.textureCoordinateQueue[i] = totalTiles - 1 - i;
        }
    }

    private getCompressedCache(fileId: number) {
        const cache = this.cacheMapCompressedTiles.get(fileId);
        if (cache) {
            return cache;
        } else {
            const newCache = new LRUCache<bigint, CompressedTile>(BigInt64Array, ArrayBuffer, this.lruCapacitySystem);
            this.cacheMapCompressedTiles.set(fileId, newCache);
            return newCache;
        }
    }

    getTile(tileCoordinateEncoded: number, fileId: number, channel: number, shouldPeek: boolean = false) {
        const gpuCacheCoordinate = TileCoordinate.addFileIdAndChannel(tileCoordinateEncoded, fileId, channel);
        if (shouldPeek) {
            return this.cachedTiles.peek(gpuCacheCoordinate);
        }
        return this.cachedTiles.get(gpuCacheCoordinate);
    }

    private getRequiredRequestTiles(tiles: TileCoordinate[], fileId: number, channel: number, stokes: number) {
        const newRequests = new Array<TileCoordinate>();
        const key = `${fileId}_${stokes}_${channel}`;
        for (const tile of tiles) {
            if (tile.layer < 0) {
                continue;
            }
            const encodedCoordinate = tile.encode();
            const gpuCacheCoordinate = TileCoordinate.addFileIdAndChannel(encodedCoordinate, fileId, channel);
            const compressedTile = this.getCompressedCache(fileId).get(gpuCacheCoordinate);
            const pendingCompressionMap = this.pendingDecompressions.get(key);
            const isTileQueuedForDecompression = pendingCompressionMap && Array.from(pendingCompressionMap.values()).some(map => map.has(encodedCoordinate));
            const isTileCached = this.cachedTiles?.has(gpuCacheCoordinate);
            if (this.pendingRequests.has(key) && this.pendingRequests.get(key)?.has(encodedCoordinate)) {
                continue;
            }

            if (!isTileCached && compressedTile && !isTileQueuedForDecompression) {
                if (!pendingCompressionMap) {
                    this.pendingDecompressions.set(key, new Map<number, Map<number, boolean>>().set(SINGLE_TILE_DECOMPRESION_SYNC_ID, new Map<number, boolean>()));
                } else if (!pendingCompressionMap.has(SINGLE_TILE_DECOMPRESION_SYNC_ID)) {
                    pendingCompressionMap.set(SINGLE_TILE_DECOMPRESION_SYNC_ID, new Map<number, boolean>());
                }
                // Load from L2 cache instead
                this.asyncDecompressTile(fileId, channel, stokes, compressedTile.tile, compressedTile.compressionQuality, encodedCoordinate, SINGLE_TILE_DECOMPRESION_SYNC_ID);
            } else if (!compressedTile) {
                newRequests.push(tile);
            }
        }

        const pendingRequestsMap = this.pendingRequests?.get(key);

        if (!pendingRequestsMap) {
            this.pendingRequests.set(key, new Map<number, boolean>());
        }
        for (const tile of newRequests) {
            const encodedCoordinate = tile.encode();
            this.pendingRequests.get(key)?.set(encodedCoordinate, true);
        }
        this.updateRemainingTileCount();

        return newRequests;
    }

    requestTiles(tiles: TileCoordinate[], fileId: number, channel: number, stokes: number, focusPoint: Point2D, compressionQuality: number, areChannelsChanged: boolean = false) {
        const key = `${fileId}_${stokes}_${channel}`;

        if (areChannelsChanged || !this.channelMap.has(fileId)) {
            this.pendingSynchronisedTiles.set(key, new Set(tiles.map(tile => tile.encode())));
            this.receivedSynchronisedTiles.delete(key);
            this.clearRequestQueue(fileId);
            if (areChannelsChanged) {
                this.noteChannelChange(fileId);
            }
            this.channelMap.set(fileId, {channel, stokes});
            this.clearCompressedCache(fileId);
        }

        const newRequests = this.getRequiredRequestTiles(tiles, fileId, channel, stokes);

        if (newRequests.length) {
            // sort by distance to midpoint and encode
            const sortedRequests = newRequests
                .sort((a, b) => {
                    const aX = focusPoint.x - a.x;
                    const aY = focusPoint.y - a.y;
                    const bX = focusPoint.x - b.x;
                    const bY = focusPoint.y - b.y;
                    return aX * aX + aY * aY - (bX * bX + bY * bY);
                })
                .map(tile => tile.encode());
            if (areChannelsChanged) {
                this.backendService.setChannels(fileId, channel, stokes, {fileId, compressionQuality, compressionType: CARTA.CompressionType.ZFP, tiles: sortedRequests});
            } else {
                this.backendService.addRequiredTiles(fileId, sortedRequests, compressionQuality);
            }
        } else {
            // The backend has to follow the channel also when no tile is missing, such as when the image is out of view.
            if (areChannelsChanged) {
                this.backendService.setChannels(fileId, channel, stokes, {fileId, compressionQuality, compressionType: CARTA.CompressionType.ZFP, tiles: []});
            }
            this.completedChannels.set(key, true);
            this.tileStream.next({tileCount: 0, fileId, channel, stokes, flush: false});
        }
    }

    groupChannels(channelToTilesArray: {channel: number; tiles: number[]}[]): {range: {min: number; max: number}; tiles: number[]}[] {
        const result: {range: {min: number; max: number}; tiles: number[]}[] = [];
        let previousTileString = "";
        let currentRange: {min: number; max: number} | null = null;

        for (const {channel, tiles} of channelToTilesArray) {
            const tileString = JSON.stringify(tiles); // Convert TileCoordinate to a string

            if (tileString === previousTileString && currentRange && channel === currentRange.max + 1) {
                currentRange.max = channel;
            } else {
                currentRange = {min: channel, max: channel};
                result.push({range: currentRange, tiles});
            }

            previousTileString = tileString;
        }

        return result;
    }

    requestChannelMapTiles(tiles: TileCoordinate[], frame: FrameStore, focusPoint: Point2D, compressionQuality: number, fullChannelRange: {min: number; max: number}, isPolarizationChanged: boolean = false) {
        if (!frame) {
            return;
        }
        const fileId = frame.frameInfo.fileId;
        const stokes = frame.stokes;
        const requiredChannel = frame.channel;
        const currentTiles = tiles.map(tile => tile.encode());

        if (isPolarizationChanged) {
            for (let i = fullChannelRange.min; i <= fullChannelRange.max; i++) {
                const key = `${fileId}_${stokes}_${i}`;
                this.pendingSynchronisedTiles.set(key, new Set(tiles.map(tile => tile.encode())));
                this.receivedSynchronisedTiles.delete(key);
            }
            this.clearRequestQueue(fileId);
            this.clearCompressedCache(fileId);
        }

        if (this.currentlyStreamingChannelRange && this.currentlyStreamingTileRange) {
            this.clearQueueForChannelMap(this.pendingRequests, fileId, fullChannelRange, currentTiles, this.currentlyStreamingTileRange);
        }

        const channelToTilesArray: {channel: number; tiles: TileCoordinate[]}[] = [];

        if (fullChannelRange) {
            // Loop through range of channel
            for (let i = fullChannelRange.min; i <= fullChannelRange.max; i++) {
                const newRequests = this.getRequiredRequestTiles(tiles, fileId, i, stokes);
                channelToTilesArray.push({channel: i, tiles: newRequests});
            }
        }

        const sortedChannelToTilesArray = channelToTilesArray.map(({channel, tiles}) => {
            const sortedTiles = tiles
                .sort((a, b) => {
                    const aX = focusPoint.x - a.x;
                    const aY = focusPoint.y - a.y;
                    const bX = focusPoint.x - b.x;
                    const bY = focusPoint.y - b.y;
                    return aX * aX + aY * aY - (bX * bX + bY * bY);
                })
                .map(tile => tile.encode());
            return {channel, tiles: sortedTiles};
        });

        // Groups channels that require the same tiles
        const channelsToTilesArray = this.groupChannels(sortedChannelToTilesArray);

        for (const {range, tiles} of channelsToTilesArray) {
            if (tiles.length) {
                const isRequestSentSuccessfully = this.backendService.setChannels(
                    fileId,
                    requiredChannel,
                    stokes,
                    {fileId, compressionQuality, compressionType: CARTA.CompressionType.ZFP, tiles, currentTiles},
                    true,
                    range,
                    fullChannelRange
                );
                if (isRequestSentSuccessfully) {
                    this.currentlyStreamingChannelRange = fullChannelRange;
                    this.currentlyStreamingTileRange = currentTiles;
                }
            }
        }
    }

    updateChannelMapActiveChannel(fileId: number, channel: number, stokes: number) {
        this.channelMap.set(fileId, {channel, stokes});
        this.backendService.setChannels(fileId, channel, stokes, {}, true);
    }

    updateHiddenFileChannels(fileId: number, channel: number, stokes: number) {
        this.clearCompressedCache(fileId);
        this.clearGPUCache(fileId);

        this.noteChannelChange(fileId);
        this.channelMap.set(fileId, {channel, stokes});
        this.clearRequestQueue(fileId);
        this.backendService.setChannels(fileId, channel, stokes, {});
    }

    /** Call it before the new channel is set. */
    private noteChannelChange(fileId: number) {
        const earlierChannels = this.changingFiles.get(fileId) ?? new Set();
        const current = this.channelMap.get(fileId);
        if (current) {
            earlierChannels.add(`${fileId}_${current.stokes}_${current.channel}`);
        }
        this.changingFiles.set(fileId, earlierChannels);
    }

    clearGPUCache(fileId: number | null | undefined) {
        const cacheCapacity = this.cachedTiles.capacity;
        const keys: bigint[] = [];
        const tiles: RasterTile[] = [];

        for (const [key, tile] of this.cachedTiles) {
            // Clear tile if it matches the fileId, otherwise add it to the collection of tiles to add to the new cache
            if (TileCoordinate.getFileId(key) === fileId) {
                this.clearTile(tile, key);
            } else {
                keys.push(key);
                tiles.push(tile);
            }
        }

        // populate new cache with old entries, from oldest to newest, in order to preserve LRU ordering
        this.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, cacheCapacity);
        for (let i = keys.length - 1; i >= 0; i--) {
            this.cachedTiles.set(keys[i], tiles[i]);
        }
    }

    clearCompressedCache(fileId: number) {
        if (fileId === -1) {
            this.cacheMapCompressedTiles.clear();
        } else {
            this.cacheMapCompressedTiles.delete(fileId);
        }
    }

    clearRequestQueue(fileId?: number) {
        if (fileId !== undefined) {
            // Clear all requests with the given file ID
            this.pendingRequests.forEach((_pendingTiles, key) => {
                if (isTileKeyForFile(key, fileId)) {
                    this.pendingRequests.delete(key);
                }
            });
        } else {
            // Clear all requests
            this.pendingRequests.clear();
        }

        this.updateRemainingTileCount();
    }

    clearQueueForChannelMap(pendingRequests: Map<string | undefined, Map<number, boolean>>, fileId: number, currentChannelRange: {min: number; max: number}, currentTileRange: number[], previousTileRange: number[]) {
        pendingRequests.forEach((value, key) => {
            if (!key) {
                return;
            }
            for (const tile of currentTileRange) {
                if (!previousTileRange.includes(tile)) {
                    pendingRequests.delete(key);
                    return;
                }
            }
            const splitKey = key?.split("_");
            if (splitKey.length <= 0) {
                return;
            }
            const keyFileId = parseInt(splitKey[0]);
            const channel = parseInt(splitKey[splitKey.length - 1]);
            if (keyFileId === fileId && isFinite(channel) && channel >= 0) {
                if (channel < currentChannelRange.min || channel > currentChannelRange.max) {
                    pendingRequests.delete(key);
                }
            }
        });

        this.updateRemainingTileCount();
    }

    handleFileClosed(fileId: number) {
        this.clearRequestQueue(fileId);
        this.clearCompressedCache(fileId);
        this.clearGPUCache(fileId);
        this.channelMap.delete(fileId);
        this.changingFiles.delete(fileId);
        // remove all entries from the map with fileId in the key
        this.completedChannels.forEach((isCompleted, key) => {
            if (isTileKeyForFile(key, fileId)) {
                this.completedChannels.delete(key);
            }
        });

        this.pendingDecompressions.forEach((value, key) => {
            if (isTileKeyForFile(key, fileId)) {
                this.pendingDecompressions.delete(key);
            }
        });
    }

    private initTextures() {
        const textureSizeMb = (TEXTURE_SIZE * TEXTURE_SIZE * 4) / 1024 / 1024;
        console.log(`Creating ${this.textureArray.length} tile textures of size ${textureSizeMb} MB each (${textureSizeMb * this.textureArray.length} MB total)`);
        for (let i = 0; i < this.textureArray.length; i++) {
            this.textureArray[i] = createFP32Texture(this.gl, TEXTURE_SIZE, TEXTURE_SIZE, GL2.TEXTURE0);
        }
    }

    uploadTileToGPU(tile: RasterTile) {
        const textureParameters = this.getTileTextureParameters(tile);
        if (textureParameters.texture && tile.width && tile.height && tile.data) {
            copyToFP32Texture(this.gl, textureParameters.texture, tile.data, GL2.TEXTURE0, tile.width, tile.height, textureParameters.offset.x, textureParameters.offset.y);
        }
    }

    getTileTextureParameters(tile: RasterTile) {
        const numTilesPerTexture = (TEXTURE_SIZE * TEXTURE_SIZE) / (TILE_SIZE * TILE_SIZE);
        const localOffset = (tile.textureCoordinate ?? NaN) % numTilesPerTexture;
        const textureIndex = Math.floor(((tile.textureCoordinate ?? NaN) - localOffset) / numTilesPerTexture);
        const tilesPerRow = TEXTURE_SIZE / TILE_SIZE;
        const xOffset = (localOffset % tilesPerRow) * TILE_SIZE;
        const yOffset = Math.floor(localOffset / tilesPerRow) * TILE_SIZE;
        return {
            texture: this.textureArray[textureIndex],
            offset: {x: xOffset, y: yOffset}
        };
    }

    @action updateRemainingTileCount = () => {
        let remainingTiles = 0;
        this.pendingRequests.forEach(value => (remainingTiles += value.size));
        this.remainingTiles = remainingTiles;
        this.requestsChanged.next();
    };

    private clearTile = (tile: RasterTile, _key: any) => {
        if (tile.data) {
            delete tile.data;
        }
        this.textureCoordinateQueue.push(tile.textureCoordinate);
    };

    private handleStreamSync = (syncMessage: CARTA.RasterTileSync.$Properties) => {
        const key = `${syncMessage.fileId}_${syncMessage.stokes}_${syncMessage.channel}`;
        if (this.isAnimationEnabled && syncMessage.animationId !== this.backendService.animationId) {
            return;
        } else if (!this.isAnimationEnabled && syncMessage.animationId !== 0) {
            return;
        }

        if (syncMessage.syncId === null || syncMessage.syncId === undefined) {
            return;
        }

        // At the start of the stream, create a new pending decompression map for the channel about to be streamed
        if (!syncMessage.endSync) {
            // This endSync message might arrive later than the streamed tiles? Oh, but it's ok, it just means that backend has finished sending but we can still wait for more.
            this.completedChannels.delete(key);
            if (syncMessage.tileCount !== null && syncMessage.tileCount !== undefined) {
                this.syncIdTileCountMap.set(syncMessage.syncId, syncMessage.tileCount);
            }
            this.syncIdMap.set(syncMessage.syncId, false);
            if (this.pendingDecompressions.has(key)) {
                this.pendingDecompressions.get(key)?.set(syncMessage.syncId, new Map<number, boolean>());
            } else {
                this.pendingDecompressions.set(key, new Map<number, Map<number, boolean>>().set(syncMessage.syncId, new Map<number, boolean>()));
            }
        } else {
            // mark the channel as complete
            this.completedChannels.set(key, true);
            this.syncIdMap.set(syncMessage.syncId, true);

            // Flow control
            const flowControlMessage: CARTA.ChannelMapFlowControl.$Properties = {
                fileId: syncMessage.fileId,
                receivedChannel: syncMessage.channel
            };

            this.backendService.sendChannelMapFlowControl(flowControlMessage);
        }
    };

    private handleStreamedTiles = (tileMessage: CARTA.RasterTileData.$Properties) => {
        const key = `${tileMessage.fileId}_${tileMessage.stokes}_${tileMessage.channel}`;

        if (tileMessage.compressionType !== CARTA.CompressionType.NONE && tileMessage.compressionType !== CARTA.CompressionType.ZFP) {
            console.error("Unsupported compression type");
        }

        const appStore = AppStore.Instance;
        const currentChannels = this.channelMap.get(tileMessage.fileId ?? NaN);
        // Ignore stale tiles that don't match the currently required tiles. During animation, ignore changes to channel
        if (!appStore.channelMapStore.isChannelMapEnabled && !this.isAnimationEnabled && (!currentChannels || currentChannels.channel !== tileMessage.channel || currentChannels.stokes !== tileMessage.stokes)) {
            console.log(`Ignoring stale tile for channel=${tileMessage.channel} (Current channel=${currentChannels ? currentChannels.channel : undefined})`);
            return;
        }

        if (appStore.channelMapStore.isChannelMapEnabled && !appStore.channelMapStore.channelArray.includes(tileMessage?.channel ?? NaN)) {
            console.log(`Skipping stale tile during channel map for key=${key}`);
            return;
        }

        if (this.isAnimationEnabled && tileMessage.animationId !== this.backendService.animationId && !this.syncIdMap.has(tileMessage.syncId ?? NaN)) {
            console.log(`Skipping stale tile during animation Message animation_id: ${tileMessage.animationId}. Service animation_id: ${this.backendService.animationId}`);
            return;
        } else if (!this.isAnimationEnabled && tileMessage.animationId !== 0) {
            console.log(`Skipping stale animation tile outside of animation. Message animation_id: ${tileMessage.animationId}. Service animation_id: ${this.backendService.animationId}`);
            return;
        }

        const hasPendingCompressionMap = this.pendingDecompressions.get(key)?.has(tileMessage.syncId || 0);
        // When we stop animation playback, the code might have already deleted the compression map for the key, causing a missing compression map
        if (!hasPendingCompressionMap) {
            console.warn(`Missing compression map for key=${key}`);
            return;
        }
        if (this.isAnimationEnabled && tileMessage.fileId !== null && tileMessage.fileId !== undefined) {
            this.channelMap.set(tileMessage.fileId, {channel: tileMessage.channel, stokes: tileMessage.stokes});
        }

        if (tileMessage.tiles?.length && !this.changingFiles.get(tileMessage.fileId ?? NaN)?.has(key)) {
            this.changingFiles.delete(tileMessage.fileId ?? NaN);
        }

        for (const tile of tileMessage.tiles ?? []) {
            const encodedCoordinate = TileCoordinate.encode(tile.x ?? NaN, tile.y ?? NaN, tile.layer ?? NaN);
            const gpuCacheCoordinate = TileCoordinate.addFileIdAndChannel(encodedCoordinate, tileMessage?.fileId ?? NaN, tileMessage?.channel ?? NaN);
            // Remove from the requested tile map. If in animation mode, don't check if we're still requesting tiles
            const pendingRequestsMap = this.pendingRequests.get(key);

            if (pendingRequestsMap?.has(encodedCoordinate) || this.isAnimationEnabled) {
                if (pendingRequestsMap) {
                    pendingRequestsMap.delete(encodedCoordinate);
                }
                this.updateRemainingTileCount();

                if (tileMessage.compressionType === CARTA.CompressionType.NONE) {
                    const decompressedData = tile.imageData ? new Float32Array(tile.imageData.buffer.slice(tile.imageData.byteOffset, tile.imageData.byteOffset + tile.imageData.byteLength)) : new Float32Array();
                    this.updateStream(tileMessage.fileId, tileMessage.channel, tileMessage.stokes, decompressedData, tile.width, tile.height, tile.layer, encodedCoordinate, tileMessage.syncId);
                } else {
                    if (tileMessage.fileId !== null && tileMessage.fileId !== undefined) {
                        this.getCompressedCache(tileMessage.fileId).set(gpuCacheCoordinate, {tile, channel: tileMessage.channel ?? NaN, compressionQuality: tileMessage.compressionQuality});
                        this.asyncDecompressTile(tileMessage.fileId, tileMessage.channel, tileMessage.stokes, tile, tileMessage.compressionQuality, encodedCoordinate, tileMessage.syncId);
                    }
                }
            } else {
                console.warn(`No pending request for tile (${tile.x}, ${tile.y}, ${tile.layer}) and key=${key}`);
            }
        }
    };

    private asyncDecompressTile(
        fileId: number,
        channel: number | null | undefined,
        stokes: number | null | undefined,
        tile: CARTA.TileData.$Properties,
        precision: number | null | undefined,
        tileCoordinate: number,
        syncId?: number | null | undefined
    ) {
        const key = `${fileId}_${stokes}_${channel}`;
        const pendingCompressionMap = this.pendingDecompressions.get(key);
        if (!pendingCompressionMap) {
            console.warn("Problem decompressing tile!");
            return;
        }

        if (syncId) {
            pendingCompressionMap.get(syncId as number)?.set(tileCoordinate, true);
        }

        this.postToWorker(tile, precision, {fileId, channel, stokes, tileCoordinate, syncId});
    }

    /** Sends a tile to a worker. The reply has `readId` when it is given, and otherwise puts the tile on screen. */
    private postToWorker(tile: CARTA.TileData.$Properties, precision: number | null | undefined, plane: Pick<TileMessageArgs, "fileId" | "channel" | "stokes" | "tileCoordinate" | "syncId">, readId?: number) {
        const compressedArray = tile.imageData;
        const workerIndex = this.compressionRequestCounter % this.workers.length;
        const nanEncodings32 = new Int32Array((tile.nanEncodings ?? new Uint8Array()).slice(0).buffer);
        const compressedView = new Uint8Array(Math.max(compressedArray?.byteLength ?? NaN, (tile.width ?? NaN) * (tile.height ?? NaN) * 4));
        compressedView.set(compressedArray ?? new Uint8Array());

        const eventArgs: TileMessageArgs = {
            ...plane,
            width: tile.width,
            subsetHeight: tile.height,
            subsetLength: compressedArray?.byteLength ?? NaN,
            compression: precision,
            nanEncodings: nanEncodings32,
            layer: tile.layer,
            requestId: this.compressionRequestCounter
        };

        this.workers[workerIndex].postMessage(["decompress", compressedView.buffer, eventArgs, readId], [compressedView.buffer, nanEncodings32.buffer]);
        this.compressionRequestCounter++;
    }

    /**
     * Reads the pixels of tiles, without changing what is on screen. Requests the tiles that are not in the cache of
     * compressed tiles, and waits for them. Blank pixels are -FLT_MAX.
     *
     * @param channel - the channel that the image shows. The backend only sends tiles of that channel.
     * @throws an error when the image changes to another channel or polarization, an animation starts, or the image is
     *         closed before all tiles have arrived.
     */
    async readTiles(tiles: TileCoordinate[], fileId: number, channel: number, stokes: number, compressionQuality: number): Promise<TilePixels[]> {
        const compressedTiles = await this.loadCompressedTiles(tiles, fileId, channel, stokes, compressionQuality);
        return Promise.all(
            compressedTiles.map(async ({tile, compressionQuality: precision}, i) => {
                const readId = this.compressionRequestCounter;
                const data = await new Promise<Float32Array>(resolve => {
                    this.pendingReads.set(readId, resolve);
                    this.postToWorker(tile, precision, {fileId, channel, stokes, tileCoordinate: tiles[i].encode()}, readId);
                });
                return {coordinate: tiles[i], width: tile.width ?? 0, height: tile.height ?? 0, data};
            })
        );
    }

    private async loadCompressedTiles(tiles: TileCoordinate[], fileId: number, channel: number, stokes: number, compressionQuality: number): Promise<CompressedTile[]> {
        const key = `${fileId}_${stokes}_${channel}`;
        // Keep the tiles here, because the cache can drop them while others are on their way
        const loadedTiles = new Map<number, CompressedTile>();
        for (let isFirst = true; ; isFirst = false) {
            const current = this.channelMap.get(fileId);
            if (this.isAnimationEnabled || (current && (current.channel !== channel || current.stokes !== stokes))) {
                throw new Error("The image changed to another channel or polarization, or an animation started, before its pixels were loaded");
            }
            for (const tile of tiles) {
                const compressedTile = this.getCompressedCache(fileId).peek(TileCoordinate.addFileIdAndChannel(tile.encode(), fileId, channel));
                if (compressedTile) {
                    loadedTiles.set(tile.encode(), compressedTile);
                }
            }
            const missingTiles = tiles.filter(tile => !loadedTiles.has(tile.encode()));
            if (!missingTiles.length) {
                return tiles.map(tile => loadedTiles.get(tile.encode()) as CompressedTile);
            }
            const droppedTiles = missingTiles.filter(tile => !this.pendingRequests.get(key)?.has(tile.encode()));
            if (droppedTiles.length && !isFirst) {
                throw new Error("The request for the pixels was cancelled");
            } else if (droppedTiles.length && this.changingFiles.has(fileId)) {
                // The backend can answer a request for tiles before an earlier change of the channel. So send them with the
                // channel, together with those still on their way, because it only keeps the last change.
                this.getRequiredRequestTiles(droppedTiles, fileId, channel, stokes);
                this.backendService.setChannels(fileId, channel, stokes, {fileId, compressionQuality, compressionType: CARTA.CompressionType.ZFP, tiles: [...(this.pendingRequests.get(key)?.keys() ?? [])]});
            } else if (droppedTiles.length) {
                this.requestTiles(droppedTiles, fileId, channel, stokes, droppedTiles[0], compressionQuality);
            }
            await firstValueFrom(this.requestsChanged.pipe(timeout({first: READ_TIMEOUT_MS, with: () => throwError(() => new Error("The pixels did not arrive in time"))})));
        }
    }

    private updateStream(
        fileId: number | null | undefined,
        channel: number | null | undefined,
        stokes: number | null | undefined,
        decompressedData: Float32Array,
        width: number | null | undefined,
        height: number | null | undefined,
        _layer: number | null | undefined,
        encodedCoordinate: number,
        syncId: number | null | undefined
    ) {
        const key = `${fileId}_${stokes}_${channel}`;
        const pendingCompressionMap = this.pendingDecompressions.get(key)?.get(syncId || SINGLE_TILE_DECOMPRESION_SYNC_ID);
        if (!pendingCompressionMap) {
            console.warn(`Problem decompressing tile. Missing pending decompression map ${key}!`);
            return;
        }

        // If there are pending tiles to be synchronized, don't send tiles one-by-one
        const pendingTiles = this.pendingSynchronisedTiles.get(key);
        if (syncId && syncId > 0 && (this.isAnimationEnabled || pendingTiles?.size)) {
            const nextTile: RasterTile = {
                width,
                height,
                textureCoordinate: -1,
                data: decompressedData
            };

            let receivedTiles: Map<number, RasterTile> | undefined = this.receivedSynchronisedTiles.get(key)?.get(syncId);
            if (this.receivedSynchronisedTiles.has(key)) {
                if (!this.receivedSynchronisedTiles.get(key)?.has(syncId)) {
                    this.receivedSynchronisedTiles.get(key)?.set(syncId, new Map<number, RasterTile>());
                    receivedTiles = this.receivedSynchronisedTiles.get(key)?.get(syncId);
                }
            } else {
                this.receivedSynchronisedTiles.set(key, new Map<number, Map<number, RasterTile>>());
                this.receivedSynchronisedTiles.get(key)?.set(syncId, new Map<number, RasterTile>());
                receivedTiles = this.receivedSynchronisedTiles.get(key)?.get(syncId);
            }
            receivedTiles?.set(encodedCoordinate, nextTile);

            if (receivedTiles && this.syncIdMap.has(syncId) && this.syncIdTileCountMap.get(syncId) === receivedTiles.size) {
                this.completedChannels.delete(key);
                this.pendingDecompressions.get(key)?.delete(syncId);
                this.syncIdMap.delete(syncId);
                this.syncIdTileCountMap.delete(syncId);
                if (this.isAnimationEnabled) {
                    this.clearCompressedCache(fileId ?? NaN);
                }
                // Another group of this channel can still be arriving. Its next tiles are shown one by one, so show the received ones now.
                const shownGroups = (!this.isAnimationEnabled && this.receivedSynchronisedTiles.get(key)) || new Map([[syncId, receivedTiles]]);
                let tileCount = 0;
                for (const [groupSyncId, tiles] of shownGroups) {
                    tileCount += tiles.size;
                    tiles.forEach((tile, coordinate) => {
                        const gpuCacheCoordinate = TileCoordinate.addFileIdAndChannel(coordinate, fileId ?? NaN, channel ?? NaN);
                        const oldValue = this.cachedTiles.setpop(gpuCacheCoordinate, tile);
                        if (oldValue) {
                            this.clearTile(oldValue.value, oldValue.key);
                        }
                        // This needs to be after clearTile to avoid empty textureCoordinateQueue
                        tile.textureCoordinate = this.textureCoordinateQueue.pop();
                        this.pendingDecompressions.get(key)?.get(groupSyncId)?.delete(coordinate);
                    });
                }
                this.pendingSynchronisedTiles.delete(key);
                this.receivedSynchronisedTiles.delete(key);
                this.tileStream.next({tileCount, fileId, channel, stokes, flush: true});
            }
        } else {
            // Handle single tile, no sync required
            const rasterTile: RasterTile = {
                width,
                height,
                textureCoordinate: 0,
                data: decompressedData
            };
            const gpuCacheCoordinate = TileCoordinate.addFileIdAndChannel(encodedCoordinate, fileId ?? NaN, channel ?? NaN);
            const oldValue = this.cachedTiles.setpop(gpuCacheCoordinate, rasterTile);
            if (oldValue) {
                this.clearTile(oldValue.value, oldValue.key);
            }
            rasterTile.textureCoordinate = this.textureCoordinateQueue.pop();

            pendingCompressionMap.delete(encodedCoordinate);
            this.tileStream.next({tileCount: 1, fileId, channel, stokes, flush: false});
        }
    }
}
