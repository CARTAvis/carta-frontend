import {CARTA} from "carta-protobuf";
import {LRUCache} from "mnemonist";
import {action, computed, makeObservable, observable} from "mobx";
import {Subject} from "rxjs";
import ZFPWorker from "zfp_wrapper";

import {type Point2D, TileCoordinate} from "models";
import {BackendService, TileWebGLService} from "services";
import {type FrameStore, PREVIEW_NO_VALUE} from "stores";
import {stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import {clamp, copyToFP32Texture, createFP32Texture, GL2} from "utilities";

import {type CompleteFrame, PlaneFrames, planeKeyOf, planeOf, type PlaneOfImage} from "./PlaneFrames";

export interface RasterTile {
    data?: Float32Array;
    width: number | null | undefined;
    height: number | null | undefined;
    textureCoordinate: number | undefined;
    /** The precision of the compression, or infinity without compression. */
    quality?: number;
}

export interface CompressedTile {
    tile: CARTA.TileData.$Properties;
    quality: number;
}

/** What the view of an image needs. */
interface ImageView {
    channel: number;
    stokes: number;
    /** Whether the backend was told the plane in this connection. */
    isPlaneSent: boolean;
    /** The request that asked for the plane. A later request only adds tiles, and its frame can come first. */
    planeRequestId?: number;
    /** The plane whose frame is complete. Tiles of a later plane are not drawn before their frame is complete. */
    shownPlane?: string;
    visibleTiles: number[];
    compression: CARTA.TileCompression.$Properties;
    /** The planes that the backend could not read. Their tiles are not asked for until the user chooses a plane again. */
    failedPlanes: Set<string>;
}

interface ChannelMapView {
    stokes: number;
    /** The channel of each panel, or `NO_CHANNEL`. */
    channels: number[];
    visibleTiles: number[];
    compression: CARTA.TileCompression.$Properties;
}

/** A tile that the backend still sends */
interface OwedTile {
    /** The request that asked for it */
    requestId: number;
    quality: number;
}

/** A tile that a worker has */
interface DecompressingTile {
    /** The newest message to a worker for this tile */
    requestId: number;
    quality: number;
}

interface TilesOfView {
    tiles: TileCoordinate[];
    /** In tiles. The nearest tiles come first. */
    focusPoint: Point2D;
    quality: number;
}

export const TEXTURE_SIZE = 4096;
export const TILE_SIZE = 256;
export const MAX_TEXTURES = 8;
/** The channel of a panel of the channel map for which an image has none. */
export const NO_CHANNEL = -1;
/** So often a tile that cannot be decompressed is asked for again. */
const MAX_TILE_RETRIES = 2;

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
    channel: number;
    stokes: number;
    compression: number;
    nanEncodings?: Int32Array;
    connectionNumber: number;
}

function hasSameItems(a: number[], b: number[]): boolean {
    return a.length === b.length && a.every((item, index) => item === b[index]);
}

/** Returns the encoded tiles, with the one nearest to the focus point first. */
function sortedByDistance(tiles: TileCoordinate[], focusPoint: Point2D): number[] {
    const distance = ({x, y}: TileCoordinate) => (focusPoint.x - x) ** 2 + (focusPoint.y - y) ** 2;
    return [...tiles].sort((a, b) => distance(a) - distance(b)).map(tile => tile.encode());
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
    private readonly cacheMapCompressedTiles: Map<number, LRUCache<bigint, CompressedTile>>;
    /** The tiles that the backend still owes, by plane. */
    private readonly owedTiles = new Map<string, Map<number, OwedTile>>();
    /** The tiles that a worker has, by plane. */
    private readonly decompressingTiles = new Map<string, Map<number, DecompressingTile>>();
    /** The planes that the backend could read, because some of their pixels came. */
    private readonly readablePlanes = new Set<string>();
    /** The first tile given to a worker after the pixels of an image were forgotten. The worker returns only some fields of its message. */
    private readonly firstValidDecompressions = new Map<number, number>();
    /** How often a tile could not be decompressed. */
    private readonly failedTiles = new Map<bigint, number>();
    private readonly images = new Map<number, ImageView>();
    /** The places of the images on their other axes, such as time, by file ID. Every pixel that comes from the backend is of these. */
    private readonly places = new Map<number, string>();
    /** Contours and vectors of planes that their images do not show yet, by file ID */
    private readonly heldUntilShown = new Map<number, {planeKey: string; show: () => void}[]>();
    /** The views of the channel map, by file ID. */
    private readonly channelMaps = new Map<number, ChannelMapView>();
    /** Short numbers for the planes in the keys of the caches. */
    private readonly planeNumbers = new Map<string, number>();
    private readonly fileOfPlane = new Map<number, number>();
    private planeCounter = 0;
    private readonly frames: PlaneFrames;
    /** Asks for the image views to be drawn again, because there are other tiles of a channel. */
    readonly tileStream = new Subject<PlaneOfImage>();
    /** The frames of the backend, when all of their tiles are here. */
    readonly frameStream = new Subject<{frame: CompleteFrame; showHeld: () => void}>();
    /** The PV previews that a worker decompresses, by a number that is never used again. */
    private readonly pendingPreviews = new Map<number, {resolve: (pixels: Float32Array | undefined) => void; reject: (reason: Error) => void}>();
    private previewCounter = 0;
    private cachedTiles: LRUCache<bigint, RasterTile>;
    private lruCapacitySystem: number;
    private textureArray: Array<WebGLTexture | null>;
    private textureCoordinateQueue: Array<number | undefined>;
    private readonly workers: Worker[];
    private compressionRequestCounter: number;
    private readonly gl: WebGL2RenderingContext | null;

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

    /**
     * Returns the pixels of a PV preview, with the value that the shaders take for NaN where there is none. Returns nothing if the
     * connection ends first.
     */
    public decompressPreview({pixels, compressionType, compressionQuality}: CARTA.PvPreviewImage.$Properties): Promise<Float32Array | undefined> {
        const compressedArray = pixels?.imageData ?? new Uint8Array();
        const width = pixels?.width ?? 0;
        const height = pixels?.height ?? 0;
        if (compressionType === CARTA.CompressionType.NONE) {
            const values = new Float32Array(compressedArray.slice().buffer, 0, width * height);
            return Promise.resolve(values.map(value => (isNaN(value) ? PREVIEW_NO_VALUE : value)));
        }
        const nanEncodings32 = new Int32Array((pixels?.nanEncodings ?? new Uint8Array()).slice().buffer);
        const compressedView = new Uint8Array(Math.max(compressedArray.byteLength, width * height * 4));
        compressedView.set(compressedArray);
        const requestId = this.previewCounter++;
        const eventArgs = {width, subsetHeight: height, subsetLength: compressedArray.byteLength, compression: compressionQuality, nanEncodings: nanEncodings32, requestId};

        return new Promise((resolve, reject) => {
            this.pendingPreviews.set(requestId, {resolve, reject});
            this.workers[0].postMessage(["preview decompress", compressedView.buffer, eventArgs], [compressedView.buffer, nanEncodings32.buffer]);
        });
    }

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

        this.cacheMapCompressedTiles = new Map<number, LRUCache<bigint, CompressedTile>>();
        this.frames = new PlaneFrames(plane => !this.decompressingTiles.get(this.keyOf(plane))?.size, this.showFrame);

        this.compressionRequestCounter = 0;

        this.backendService.rasterTileStream.subscribe(this.handleStreamedTiles);
        this.backendService.frameSyncStream.subscribe(({requestId, message}) => this.handleFrameSync(requestId, message));
        this.backendService.planeHistogramStream.subscribe(histogram => {
            this.readablePlanes.add(this.keyOf(planeOf(histogram.plane)));
            this.frames.addHistogram(histogram);
        });
        this.workers = new Array<Worker>(clamp(Math.ceil((navigator.hardwareConcurrency || 6) * MAX_TILE_WORKERS_PER_CORE), MIN_TILE_WORKERS, MAX_TILE_WORKERS));
        this.workersReady = new Array<boolean>(this.workers.length);

        for (let i = 0; i < this.workers.length; i++) {
            this.workers[i] = new ZFPWorker() as Worker;
            this.workers[i].onmessage = (event: MessageEvent) => {
                if (event.data?.[0] === "ready") {
                    this.setWorkerReady(i);
                } else if (event.data?.[0] === "decompress") {
                    const buffer = event.data[1];
                    const eventArgs = event.data[2] as TileMessageArgs;
                    if (eventArgs.connectionNumber !== this.backendService.connectionNumber || eventArgs.requestId < (this.firstValidDecompressions.get(eventArgs.fileId) ?? 0)) {
                        return;
                    }
                    const plane = {fileId: eventArgs.fileId, channel: eventArgs.channel, stokes: eventArgs.stokes};
                    const isNewest = this.endDecompression(plane, eventArgs);
                    if (!this.images.has(plane.fileId)) {
                        return;
                    }
                    if (event.data[3]) {
                        if (isNewest) {
                            this.handleFailedTile(plane, eventArgs.tileCoordinate);
                        }
                    } else {
                        const length = (eventArgs.width ?? NaN) * (eventArgs.subsetHeight ?? NaN);
                        this.addTile(plane, eventArgs.tileCoordinate, {data: new Float32Array(buffer, 0, length), width: eventArgs.width, height: eventArgs.subsetHeight, textureCoordinate: undefined, quality: eventArgs.compression});
                    }
                } else if (event.data?.[0] === "preview decompress") {
                    const buffer = event.data[1];
                    const eventArgs = event.data[2];
                    const pending = this.pendingPreviews.get(eventArgs.requestId);
                    if (event.data[3]) {
                        pending?.reject(new Error("its pixels could not be decompressed"));
                    } else {
                        pending?.resolve(new Float32Array(buffer, 0, eventArgs.width * eventArgs.subsetHeight));
                    }
                    this.pendingPreviews.delete(eventArgs.requestId);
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

    /** The key of a plane at the place that its image has now. The tiles of other places keep their own keys. */
    private keyOf(plane: PlaneOfImage): string {
        const place = this.places.get(plane.fileId);
        return place ? `${planeKeyOf(plane)}_${place}` : planeKeyOf(plane);
    }

    /**
     * Follows the image to another place, such as another time. The tiles that are here stay in the caches for when it comes back.
     * @returns whether the image has moved since the last request. Its plane is another one then.
     */
    private followPlace({frameInfo: {fileId}, backendPixels}: FrameStore): boolean {
        const placeKey = Array.from(backendPixels.axisPositions, ([axis, index]) => `${axis}:${index}`).join();
        const previous = this.places.get(fileId);
        this.places.set(fileId, placeKey);
        if (previous === undefined || previous === placeKey) {
            return false;
        }
        this.forgetOwedTiles(owed => owed.fileId === fileId);
        this.dropDecompressions(fileId);
        const image = this.images.get(fileId);
        if (image) {
            image.failedPlanes.clear();
            image.planeRequestId = undefined;
        }
        this.frames.cancelImage(fileId);
        this.frames.update();
        return true;
    }

    private getPlaneNumber(plane: PlaneOfImage): number {
        const key = this.keyOf(plane);
        let planeNumber = this.planeNumbers.get(key);
        if (planeNumber === undefined) {
            planeNumber = ++this.planeCounter;
            this.planeNumbers.set(key, planeNumber);
            this.fileOfPlane.set(planeNumber, plane.fileId);
        }
        return planeNumber;
    }

    /** Returns a tile to draw. Returns nothing while the plane of the image still waits for its frame. */
    getTile(tileCoordinateEncoded: number, plane: PlaneOfImage, shouldPeek: boolean = false) {
        const image = this.images.get(plane.fileId);
        const key = this.keyOf(plane);
        if (image && !this.isMapped(plane) && key === this.keyOf({...image, fileId: plane.fileId}) && key !== image.shownPlane) {
            return undefined;
        }
        const cacheKey = TileCoordinate.addPlane(tileCoordinateEncoded, this.getPlaneNumber(plane));
        return shouldPeek ? this.cachedTiles.peek(cacheKey) : this.cachedTiles.get(cacheKey);
    }

    /** Whether the channel map shows a plane. */
    isMapped({fileId, channel, stokes}: PlaneOfImage): boolean {
        const map = this.channelMaps.get(fileId);
        return !!map && map.stokes === stokes && map.channels.includes(channel);
    }

    /** Returns the tiles of a plane that have to be asked for. Tiles that are here in compressed form go to a worker. */
    private findMissingTiles(tiles: TileCoordinate[], plane: PlaneOfImage, quality: number): TileCoordinate[] {
        const key = this.keyOf(plane);
        if (this.images.get(plane.fileId)?.failedPlanes.has(key)) {
            return [];
        }
        const planeNumber = this.getPlaneNumber(plane);
        return tiles.filter(tile => {
            const coordinate = tile.encode();
            const cacheKey = TileCoordinate.addPlane(coordinate, planeNumber);
            const qualities = [this.owedTiles.get(key)?.get(coordinate), this.decompressingTiles.get(key)?.get(coordinate), this.cachedTiles?.peek(cacheKey)].map(known => known?.quality ?? -1);
            if (tile.layer < 0 || Math.max(...qualities) >= quality || (this.failedTiles.get(cacheKey) ?? 0) > MAX_TILE_RETRIES) {
                return false;
            }
            const compressedTile = this.getCompressedCache(plane.fileId).get(cacheKey);
            if (compressedTile && compressedTile.quality >= quality) {
                this.decompressTile(plane, coordinate, compressedTile);
                return false;
            }
            return true;
        });
    }

    private addOwedTiles(plane: PlaneOfImage, tiles: number[], requestId: number, quality: number) {
        const key = this.keyOf(plane);
        const owed = this.owedTiles.get(key) ?? new Map<number, OwedTile>();
        tiles.forEach(tile => owed.set(tile, {requestId, quality}));
        this.owedTiles.set(key, owed);
        this.updateRemainingTileCount();
    }

    /** Forgets tiles that are not here yet. The backend forgets the same ones. */
    private forgetOwedTiles(shouldForget: (plane: PlaneOfImage, tile: number, requestId: number) => boolean) {
        for (const [key, tiles] of Array.from(this.owedTiles)) {
            const [fileId, stokes, channel] = key.split("_").map(Number);
            for (const [tile, {requestId}] of Array.from(tiles)) {
                if (shouldForget({fileId, channel, stokes}, tile, requestId)) {
                    tiles.delete(tile);
                }
            }
            if (!tiles.size) {
                this.owedTiles.delete(key);
            }
        }
        this.updateRemainingTileCount();
    }

    /** Whether the backend knows the plane of an image in this connection. */
    hasPlane(fileId: number): boolean {
        return !!this.images.get(fileId)?.isPlaneSent;
    }

    /**
     * Tells the backend which tiles of an image are in view.
     *
     * @param isNewPlane - whether the image goes to the channel and Stokes that `frame` has now. The backend then sends a frame with
     * the histogram, also when no tile is missing. The first view of an image always has a new plane.
     */
    requestTiles(frame: FrameStore, {tiles, focusPoint, quality}: TilesOfView, isNewPlane: boolean = false) {
        const {channel, stokes} = frame.requested;
        const {fileId} = frame.frameInfo;
        const plane = {fileId, channel, stokes};
        const hasMoved = this.followPlace(frame);
        const visibleTiles = tiles.map(tile => tile.encode());
        const known = this.images.get(fileId);
        const shouldSendPlane = isNewPlane || hasMoved || !known?.isPlaneSent;
        const compression = {type: CARTA.CompressionType.ZFP, quality};
        if (shouldSendPlane) {
            this.forgetOwedTiles(owed => owed.fileId === fileId && !this.isMapped(owed));
            // The backend sends the contours again for a plane that the image comes back to, but not for the same one.
            this.heldUntilShown.set(
                fileId,
                (this.heldUntilShown.get(fileId) ?? []).filter(({planeKey}) => planeKey === this.keyOf(plane))
            );
            this.forgetFailures(this.getPlaneNumber(plane));
            this.readablePlanes.delete(this.keyOf(plane));
            this.images.set(fileId, {channel, stokes, isPlaneSent: false, shownPlane: known?.shownPlane, visibleTiles: [], compression, failedPlanes: new Set()});
        }
        const image = this.images.get(fileId)!;
        const newTiles = sortedByDistance(this.findMissingTiles(tiles, plane, quality), focusPoint);
        if (!shouldSendPlane && !newTiles.length && hasSameItems(visibleTiles, image.visibleTiles)) {
            return;
        }
        const requestId = this.backendService.setImageView({
            fileId,
            newPlane: shouldSendPlane ? {fileId, channel, stokes: stokesSelectionOf(frame, stokes)} : undefined,
            newTiles,
            visibleTiles,
            compression,
            needsQuartiles: shouldSendPlane && frame.renderConfig.shouldAskForQuartiles
        });
        if (requestId === false) {
            return;
        }
        Object.assign(image, {isPlaneSent: true, visibleTiles, compression});
        if (shouldSendPlane) {
            image.planeRequestId = requestId;
        }
        const visible = new Set(visibleTiles);
        this.forgetOwedTiles((owed, tile) => owed.fileId === fileId && !this.isMapped(owed) && !visible.has(tile));
        this.addOwedTiles(plane, newTiles, requestId, quality);
    }

    /** Tells the backend which tiles the next frames of an animation need. */
    setAnimationView(fileId: number, tiles: TileCoordinate[], quality: number) {
        const image = this.images.get(fileId);
        const visibleTiles = tiles.map(tile => tile.encode());
        const compression = {type: CARTA.CompressionType.ZFP, quality};
        if (this.backendService.setImageView({fileId, visibleTiles, compression}) !== false && image) {
            Object.assign(image, {visibleTiles, compression});
        }
    }

    /** Puts the channels together that need the same tiles, so that one request asks for them. */
    private groupChannels(tilesOfChannels: {channel: number; tiles: number[]}[]): {channels: number[]; tiles: number[]}[] {
        const groups = new Map<string, {channels: number[]; tiles: number[]}>();
        for (const {channel, tiles} of tilesOfChannels) {
            const key = tiles.join();
            const group = groups.get(key) ?? {channels: [], tiles};
            group.channels.push(channel);
            groups.set(key, group);
        }
        return Array.from(groups.values());
    }

    /** Whether the backend sends the tiles of a channel map of this image. */
    isChannelMapShown(fileId: number): boolean {
        return this.channelMaps.has(fileId);
    }

    /**
     * Tells the backend which channels and tiles of an image the channel map shows. The channel of the image itself stays as it is.
     * @param channels - The channel of each panel, or `NO_CHANNEL`. Two panels can have the same channel.
     * @param newLines - The channels whose contours or vectors are not here.
     */
    requestChannelMapTiles(frame: FrameStore, {tiles, focusPoint, quality}: TilesOfView, channels: number[], newLines: {contours: number[]; vectors: number[]} = {contours: [], vectors: []}) {
        const {fileId} = frame.frameInfo;
        const {stokes} = frame.requested;
        this.followPlace(frame);
        // The backend opens an image with its first Stokes. A map of another one has to come after the plane, or its tiles are dropped.
        if (!this.hasPlane(fileId)) {
            this.requestTiles(frame, {tiles: [], focusPoint, quality});
        }
        const previous = this.channelMaps.get(fileId);
        const visibleTiles = tiles.map(tile => tile.encode());
        const compression = {type: CARTA.CompressionType.ZFP, quality};
        this.channelMaps.set(fileId, {stokes, channels, visibleTiles, compression});

        const visible = new Set(visibleTiles);
        this.forgetOwedTiles((owed, tile) => owed.fileId === fileId && (!this.isMapped(owed) || !visible.has(tile)));
        const missingTiles: {channel: number; tiles: number[]}[] = [];
        for (const channel of new Set(channels)) {
            if (channel === NO_CHANNEL) {
                continue;
            }
            const missing = sortedByDistance(this.findMissingTiles(tiles, {fileId, channel, stokes}, quality), focusPoint);
            if (missing.length) {
                missingTiles.push({channel, tiles: missing});
            }
        }

        const view = {fileId, isShown: true, visibleChannels: channels, visibleTiles, compression};
        for (const {channels: newChannels, tiles: newTiles} of this.groupChannels(missingTiles)) {
            const requestId = this.backendService.setChannelMapView({...view, newChannels, newTiles});
            if (requestId !== false) {
                newChannels.forEach(channel => this.addOwedTiles({fileId, channel, stokes}, newTiles, requestId, quality));
            }
        }
        const isSameView = previous?.stokes === stokes && hasSameItems(previous.channels, channels) && hasSameItems(previous.visibleTiles, visibleTiles);
        const {contours: newContourChannels, vectors: newVectorChannels} = newLines;
        if (newContourChannels.length || newVectorChannels.length) {
            this.backendService.setChannelMapView({...view, newContourChannels, newVectorChannels});
        } else if (!missingTiles.length && !isSameView) {
            this.backendService.setChannelMapView(view);
        }
    }

    /** Ends the channel map of all images but these. Their tiles that are not here yet do not come any more. */
    hideChannelMap(shownFileIds: number[] = []) {
        for (const fileId of Array.from(this.channelMaps.keys())) {
            if (!shownFileIds.includes(fileId)) {
                this.channelMaps.delete(fileId);
                this.forgetOwedTiles(owed => owed.fileId === fileId);
                this.backendService.setChannelMapView({fileId, isShown: false});
            }
        }
    }

    clearGPUCache(fileId: number | null | undefined) {
        const cacheCapacity = this.cachedTiles.capacity;
        const keys: bigint[] = [];
        const tiles: RasterTile[] = [];

        for (const [key, tile] of this.cachedTiles) {
            // Clear tile if it matches the fileId, otherwise add it to the collection of tiles to add to the new cache
            if (this.fileOfPlane.get(TileCoordinate.getPlane(key)) === fileId) {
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

    /** Forgets the pixels of an image, because its file can be another one now. */
    forgetPixels(fileId: number) {
        const image = this.images.get(fileId);
        if (image) {
            image.shownPlane = undefined;
        }
        this.forgetTiles(fileId);
    }

    /** Whether an image shows the plane that it was sent to last. */
    isPlaneShown(fileId: number): boolean {
        const image = this.images.get(fileId);
        return !!image?.isPlaneSent && image.shownPlane === this.keyOf({...image, fileId});
    }

    /**
     * Forgets the tiles of an image, because it has another mask. The backend has forgotten those that it still owed. The image still shows the same plane.
     *
     * @param maskRequestId - The request with the mask. What was asked for after it still comes, and has the mask.
     */
    forgetTiles(fileId: number, maskRequestId: number = Infinity) {
        this.forgetOwedTiles((owed, _tile, requestId) => owed.fileId === fileId && requestId < maskRequestId);
        this.clearCompressedCache(fileId);
        this.clearGPUCache(fileId);
        for (const [key, planeNumber] of this.planeNumbers) {
            if (this.fileOfPlane.get(planeNumber) === fileId) {
                this.forgetFailures(planeNumber);
                this.readablePlanes.delete(key);
            }
        }
        this.images.get(fileId)?.failedPlanes.clear();
        this.dropDecompressions(fileId);
        this.frames.update();
    }

    private forgetFailures(planeNumber: number) {
        for (const cacheKey of Array.from(this.failedTiles.keys())) {
            if (TileCoordinate.getPlane(cacheKey) === planeNumber) {
                this.failedTiles.delete(cacheKey);
            }
        }
    }

    /** Drops the tiles of an image that a worker still has, because they have the old pixels. */
    private dropDecompressions(fileId: number) {
        this.firstValidDecompressions.set(fileId, this.compressionRequestCounter);
        for (const key of Array.from(this.decompressingTiles.keys())) {
            if (this.fileOfPlane.get(this.planeNumbers.get(key) ?? NaN) === fileId) {
                this.decompressingTiles.delete(key);
            }
        }
    }

    /** Forgets what an earlier connection still owed. The next view of each image tells the backend its plane again. */
    forgetConnection() {
        this.clearRequestQueue();
        this.pendingPreviews.forEach(({resolve}) => resolve(undefined));
        this.pendingPreviews.clear();
        this.decompressingTiles.clear();
        this.frames.clear();
        this.heldUntilShown.clear();
        this.channelMaps.clear();
        this.images.forEach(image => (image.isPlaneSent = false));
    }

    /** Forgets all tiles that are not here yet. */
    clearRequestQueue() {
        this.owedTiles.clear();
        this.updateRemainingTileCount();
    }

    handleFileClosed(fileId: number) {
        this.channelMaps.delete(fileId);
        this.images.delete(fileId);
        this.places.delete(fileId);
        this.heldUntilShown.delete(fileId);
        this.forgetOwedTiles(owed => owed.fileId === fileId);
        this.clearCompressedCache(fileId);
        this.clearGPUCache(fileId);
        for (const [key, planeNumber] of Array.from(this.planeNumbers)) {
            if (this.fileOfPlane.get(planeNumber) === fileId) {
                this.planeNumbers.delete(key);
                this.fileOfPlane.delete(planeNumber);
                this.decompressingTiles.delete(key);
                this.readablePlanes.delete(key);
            }
        }
        for (const cacheKey of Array.from(this.failedTiles.keys())) {
            if (!this.fileOfPlane.has(TileCoordinate.getPlane(cacheKey))) {
                this.failedTiles.delete(cacheKey);
            }
        }
        this.frames.closeImage(fileId);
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
        this.owedTiles.forEach(tiles => (remainingTiles += tiles.size));
        this.remainingTiles = remainingTiles;
    };

    private clearTile = (tile: RasterTile, _key: any) => {
        if (tile.data) {
            delete tile.data;
        }
        this.textureCoordinateQueue.push(tile.textureCoordinate);
    };

    private handleFrameSync(requestId: number, message: CARTA.FrameSync.$Properties) {
        if (message.isEnd) {
            for (const {plane: imagePlane, outcome, content} of message.planes ?? []) {
                // Contours and vectors have the outcome in their last part too.
                if (outcome?.code && !content) {
                    const plane = planeOf(imagePlane);
                    const key = this.keyOf(plane);
                    const hasFailed = outcome.code !== CARTA.ErrorCode.ERROR_CANCELLED;
                    this.forgetOwedTiles((owed, tile, askedBy) => {
                        const isLost = askedBy === requestId && this.keyOf(owed) === key;
                        if (isLost && hasFailed) {
                            this.failedTiles.set(TileCoordinate.addPlane(tile, this.getPlaneNumber(plane)), MAX_TILE_RETRIES + 1);
                        }
                        return isLost;
                    });
                    // Otherwise only some tiles are missing.
                    if (hasFailed && !this.readablePlanes.has(key)) {
                        this.images.get(plane.fileId)?.failedPlanes.add(key);
                    }
                }
            }
        }
        this.frames.sync(requestId, message);
    }

    /** Keeps a change of the screen until a frame is complete. Returns false if the frame does not exist. */
    holdForFrame(frameId: number, show: () => void): boolean {
        return this.frames.hold(frameId, show);
    }

    /**
     * Keeps a change of the screen until the image shows a plane, or drops it if the image has left the plane before it was shown.
     * Returns false if the image shows the plane now.
     */
    holdUntilShown(plane: PlaneOfImage, show: () => void): boolean {
        const image = this.images.get(plane.fileId);
        const planeKey = this.keyOf(plane);
        if (!image || image.shownPlane === planeKey) {
            return false;
        }
        if (this.keyOf({...image, fileId: plane.fileId}) !== planeKey) {
            return true;
        }
        this.heldUntilShown.set(plane.fileId, [...(this.heldUntilShown.get(plane.fileId) ?? []), {planeKey, show}]);
        return true;
    }

    private showFrame = (frame: CompleteFrame, showHeld: () => void) => {
        if (frame.hasOnlyLines) {
            showHeld();
            this.backendService.sendFrameReceived(frame.frameId);
            return;
        }
        const planes = frame.planes
            .map(plane => (plane.failure && this.readablePlanes.has(this.keyOf(plane)) ? {...plane, isPartial: true} : plane))
            .filter(plane => {
                const image = this.images.get(plane.fileId);
                if (!image || plane.failure?.code === CARTA.ErrorCode.ERROR_CANCELLED) {
                    return true;
                }
                const isAnimation = frame.requestId === this.backendService.animationRequestId;
                if (isAnimation) {
                    Object.assign(image, {channel: plane.channel, stokes: plane.stokes});
                }
                const key = this.keyOf(plane);
                if (key !== this.keyOf({...image, fileId: plane.fileId})) {
                    return true;
                }
                // Tiles that the user moved to can come before the histogram of their plane. They wait for it.
                if (!isAnimation && frame.requestId !== image.planeRequestId && image.shownPlane !== key) {
                    return false;
                }
                image.shownPlane = key;
                return true;
            });
        this.frameStream.next({frame: {...frame, planes}, showHeld});
        for (const {fileId} of planes) {
            const held = this.heldUntilShown.get(fileId);
            const shownPlane = this.images.get(fileId)?.shownPlane;
            if (held?.some(({planeKey}) => planeKey === shownPlane)) {
                this.heldUntilShown.delete(fileId);
                held.filter(({planeKey}) => planeKey === shownPlane).forEach(({show}) => show());
            }
        }
        frame.planes.forEach(plane => this.tileStream.next(plane));
        // The backend sends only some frames ahead of this answer. A frame that is not shown needs it too.
        this.backendService.sendFrameReceived(frame.frameId);
    };

    /** Keeps every tile of an open image. A tile names its plane, so it is right whatever the image shows now. */
    private handleStreamedTiles = (tileMessage: CARTA.RasterTileData.$Properties) => {
        const {compressionType} = tileMessage;
        if (compressionType !== CARTA.CompressionType.NONE && compressionType !== CARTA.CompressionType.ZFP) {
            console.error("Unsupported compression type");
            return;
        }
        const plane = planeOf(tileMessage.plane);
        if (!this.images.has(plane.fileId)) {
            return;
        }
        const key = this.keyOf(plane);
        const owed = this.owedTiles.get(key);
        const quality = compressionType === CARTA.CompressionType.NONE ? Infinity : (tileMessage.compressionQuality ?? 0);
        this.readablePlanes.add(key);
        for (const tile of tileMessage.tiles ?? []) {
            const coordinate = TileCoordinate.encode(tile.x ?? NaN, tile.y ?? NaN, tile.layer ?? NaN);
            // A coarse tile of an animation can come before the better one that the view has asked for.
            if (quality >= (owed?.get(coordinate)?.quality ?? 0)) {
                owed?.delete(coordinate);
            }
            if (compressionType === CARTA.CompressionType.NONE) {
                const data = tile.imageData ? new Float32Array(tile.imageData.slice().buffer) : new Float32Array();
                this.addTile(plane, coordinate, {data, width: tile.width, height: tile.height, textureCoordinate: undefined, quality});
            } else {
                const compressedTile = {tile, quality};
                this.getCompressedCache(plane.fileId).set(TileCoordinate.addPlane(coordinate, this.getPlaneNumber(plane)), compressedTile);
                this.decompressTile(plane, coordinate, compressedTile);
            }
        }
        this.updateRemainingTileCount();
    };

    private decompressTile(plane: PlaneOfImage, tileCoordinate: number, {tile, quality}: CompressedTile) {
        const compressedArray = tile.imageData;
        const workerIndex = this.compressionRequestCounter % this.workers.length;
        const nanEncodings32 = new Int32Array((tile.nanEncodings ?? new Uint8Array()).slice(0).buffer);
        const compressedView = new Uint8Array(Math.max(compressedArray?.byteLength ?? 0, (tile.width ?? 0) * (tile.height ?? 0) * 4));
        compressedView.set(compressedArray ?? new Uint8Array());

        const key = this.keyOf(plane);
        this.decompressingTiles.set(key, (this.decompressingTiles.get(key) ?? new Map<number, DecompressingTile>()).set(tileCoordinate, {requestId: this.compressionRequestCounter, quality}));

        const eventArgs: TileMessageArgs = {
            ...plane,
            width: tile.width,
            subsetHeight: tile.height,
            subsetLength: compressedArray?.byteLength ?? 0,
            compression: quality,
            nanEncodings: nanEncodings32,
            tileCoordinate,
            layer: tile.layer,
            requestId: this.compressionRequestCounter,
            connectionNumber: this.backendService.connectionNumber
        };

        this.workers[workerIndex].postMessage(["decompress", compressedView.buffer, eventArgs], [compressedView.buffer, nanEncodings32.buffer]);
        this.compressionRequestCounter++;
    }

    /** Marks a tile as no longer in a worker. Returns false if a worker still has a newer message for it. */
    private endDecompression(plane: PlaneOfImage, {tileCoordinate, requestId}: TileMessageArgs): boolean {
        const tiles = this.decompressingTiles.get(this.keyOf(plane));
        const isNewest = tiles?.get(tileCoordinate)?.requestId === requestId;
        if (isNewest) {
            tiles?.delete(tileCoordinate);
        }
        return isNewest;
    }

    /** Makes the pixels of a tile ready to draw. A better one that is here stays. */
    private addTile(plane: PlaneOfImage, tileCoordinate: number, tile: RasterTile) {
        const cacheKey = TileCoordinate.addPlane(tileCoordinate, this.getPlaneNumber(plane));
        if ((this.cachedTiles.peek(cacheKey)?.quality ?? -1) > (tile.quality ?? 0)) {
            this.frames.update();
            return;
        }
        this.failedTiles.delete(cacheKey);
        const oldValue = this.cachedTiles.setpop(cacheKey, tile);
        if (oldValue) {
            this.clearTile(oldValue.value, oldValue.key);
        }
        // This needs to be after clearTile to avoid empty textureCoordinateQueue
        tile.textureCoordinate = this.textureCoordinateQueue.pop();
        if (this.isMapped(plane) || this.images.get(plane.fileId)?.shownPlane === this.keyOf(plane)) {
            this.tileStream.next(plane);
        }
        this.frames.update();
    }

    /** Asks for a tile again that could not be decompressed, but not for ever. */
    private handleFailedTile(plane: PlaneOfImage, tileCoordinate: number) {
        const {fileId, channel} = plane;
        const cacheKey = TileCoordinate.addPlane(tileCoordinate, this.getPlaneNumber(plane));
        // The cache cannot remove an item.
        this.getCompressedCache(fileId).set(cacheKey, {tile: {}, quality: -1});
        const failures = (this.failedTiles.get(cacheKey) ?? 0) + 1;
        this.failedTiles.set(cacheKey, failures);
        const image = this.images.get(fileId)!;
        const map = this.isMapped(plane) ? this.channelMaps.get(fileId) : undefined;
        const isInView = map ? map.visibleTiles.includes(tileCoordinate) : this.keyOf({...image, fileId}) === this.keyOf(plane) && image.visibleTiles.includes(tileCoordinate);
        if (failures > MAX_TILE_RETRIES) {
            console.error(`A tile of channel ${channel} could not be decompressed`);
        } else if (isInView && this.backendService.animationRequestId === undefined) {
            const view = {fileId, newTiles: [tileCoordinate], visibleTiles: (map ?? image).visibleTiles, compression: (map ?? image).compression};
            const requestId = map ? this.backendService.setChannelMapView({...view, isShown: true, visibleChannels: map.channels, newChannels: [channel]}) : this.backendService.setImageView(view);
            if (requestId !== false) {
                this.addOwedTiles(plane, [tileCoordinate], requestId, view.compression.quality ?? 0);
            }
        }
        this.frames.update();
    }
}
