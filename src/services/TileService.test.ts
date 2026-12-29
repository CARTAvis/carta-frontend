import {CARTA} from "carta-protobuf";
import {LRUCache} from "mnemonist";

const AddRequiredTiles = rs.fn();
const SetChannels = rs.fn();

rs.mock("services", () => ({
    BackendService: {
        Instance: {
            addRequiredTiles: (...args: unknown[]) => AddRequiredTiles(...args),
            animationId: 3,
            sendChannelMapFlowControl: () => {},
            setChannels: (...args: unknown[]) => SetChannels(...args),
            rasterTileStream: {subscribe: () => {}},
            rasterSyncStream: {subscribe: () => {}}
        }
    },
    TileWebGLService: {Instance: {gl: null}}
}));
rs.mock("stores", () => ({AppStore: {Instance: {channelMapStore: {isChannelMapEnabled: false}}}, PREVIEW_PV_FILEID: -2}));

import {TileCoordinate} from "models";

import {type RasterTile, TileService} from "./TileService";

type TileServiceInternals = {
    cachedTiles: LRUCache<bigint, RasterTile>;
    channelMap: Map<number, {channel: number; stokes: number}>;
    completedChannels: Map<string, boolean>;
    lruCapacitySystem: number;
    pendingDecompressions: Map<string, Map<number, Map<number, boolean>>>;
    pendingRequests: Map<string, Map<number, boolean>>;
    textureCoordinateQueue: number[];
    handleStreamSync: (message: CARTA.RasterTileSync.$Properties) => void;
    handleStreamedTiles: (message: CARTA.RasterTileData.$Properties) => void;
};

describe("TileService pending requests of a file", () => {
    let service: TileService;
    let internals: TileServiceInternals;

    beforeEach(() => {
        service = TileService.Instance;
        internals = service as unknown as TileServiceInternals;
        internals.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, 4);
        internals.lruCapacitySystem = 4;
        internals.channelMap.clear();
        internals.pendingRequests.clear();
        internals.completedChannels.clear();
        internals.pendingDecompressions.clear();

        // File 1 waits for two tiles, file 10 for one tile.
        internals.pendingRequests.set(
            "1_0_0",
            new Map([
                [5, true],
                [6, true]
            ])
        );
        internals.pendingRequests.set("10_0_0", new Map([[7, true]]));
        internals.completedChannels.set("1_0_0", true);
        internals.completedChannels.set("10_0_0", true);
        internals.pendingDecompressions.set("1_0_0", new Map());
        internals.pendingDecompressions.set("10_0_0", new Map());
        service.updateRemainingTileCount();
    });

    test("closing a file removes its pending tiles from the remaining count", () => {
        expect(service.remainingTiles).toBe(3);

        service.handleFileClosed(1);

        expect(service.remainingTiles).toBe(1);
        expect(internals.pendingRequests.has("1_0_0")).toBe(false);
    });

    test("sends a changed channel to the backend when the image is out of view", () => {
        service.requestTiles([], 2, 5, 1, {x: 0, y: 0}, 11, true);
        expect(SetChannels).toHaveBeenCalledWith(2, 5, 1, expect.objectContaining({fileId: 2, tiles: []}));

        SetChannels.mockClear();
        service.requestTiles([], 2, 5, 1, {x: 0, y: 0}, 11);
        expect(SetChannels).not.toHaveBeenCalled();
    });

    test("closing a file removes the tiles that it requested", () => {
        service.requestTiles([new TileCoordinate(0, 0, 0)], 2, 0, 0, {x: 0, y: 0}, 11);
        expect(AddRequiredTiles).toHaveBeenCalledWith(2, [TileCoordinate.encode(0, 0, 0)], 11);
        expect(service.remainingTiles).toBe(4);

        service.handleFileClosed(2);

        expect(service.remainingTiles).toBe(3);
    });

    test("closing file 1 keeps the entries of file 10", () => {
        service.handleFileClosed(1);

        expect(internals.pendingRequests.get("10_0_0")?.size).toBe(1);
        expect(internals.completedChannels.has("1_0_0")).toBe(false);
        expect(internals.completedChannels.has("10_0_0")).toBe(true);
        expect(internals.pendingDecompressions.has("1_0_0")).toBe(false);
        expect(internals.pendingDecompressions.has("10_0_0")).toBe(true);
    });

    test("clearing the request queue of file 1 keeps the requests of file 10", () => {
        service.clearRequestQueue(1);

        expect(service.remainingTiles).toBe(1);
        expect(internals.pendingRequests.get("10_0_0")?.size).toBe(1);
    });
});

describe("TileService groups of tiles", () => {
    const fileId = 20;
    const coarseTiles = [new TileCoordinate(0, 0, 1), new TileCoordinate(1, 0, 1)];
    const fineTiles = [new TileCoordinate(0, 0, 2), new TileCoordinate(1, 0, 2), new TileCoordinate(2, 0, 2)];
    let service: TileService;
    let internals: TileServiceInternals;

    const request = (tiles: TileCoordinate[], areChannelsChanged: boolean) => service.requestTiles(tiles, fileId, 0, 0, {x: 0, y: 0}, 11, areChannelsChanged);
    const startGroup = (syncId: number, tileCount: number, animationId = 0) => internals.handleStreamSync({fileId, channel: 0, stokes: 0, syncId, animationId, tileCount, endSync: false});
    const receive = (syncId: number, {x, y, layer}: TileCoordinate, animationId = 0) =>
        internals.handleStreamedTiles({fileId, channel: 0, stokes: 0, syncId, animationId, compressionType: CARTA.CompressionType.NONE, tiles: [{x, y, layer, width: 1, height: 1, imageData: new Uint8Array(4)}]});
    const shownTiles = (tiles: TileCoordinate[]) => tiles.filter(tile => service.getTile(tile.encode(), fileId, 0, true));

    beforeEach(() => {
        service = TileService.Instance;
        internals = service as unknown as TileServiceInternals;
        internals.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, 16);
        internals.lruCapacitySystem = 16;
        internals.pendingRequests.clear();
        internals.textureCoordinateQueue = Array.from({length: 16}, (_, i) => i);
    });

    afterEach(() => {
        service.setAnimationEnabled(false);
        service.handleFileClosed(fileId);
    });

    test("tiles of a new channel are shown together", () => {
        request(coarseTiles, true);
        startGroup(1, 2);

        receive(1, coarseTiles[0]);
        expect(shownTiles(coarseTiles)).toEqual([]);

        receive(1, coarseTiles[1]);
        expect(shownTiles(coarseTiles)).toEqual(coarseTiles);
    });

    test("tiles of a second group that arrive before the end of the first group are kept", () => {
        request(coarseTiles, true);
        request(fineTiles, false);
        startGroup(1, 2);
        receive(1, coarseTiles[0]);
        startGroup(2, 3);
        receive(2, fineTiles[0]);
        receive(2, fineTiles[1]);

        receive(1, coarseTiles[1]);
        expect(shownTiles(coarseTiles)).toEqual(coarseTiles);
        expect(shownTiles(fineTiles)).toEqual(fineTiles.slice(0, 2));

        receive(2, fineTiles[2]);
        expect(shownTiles(fineTiles)).toEqual(fineTiles);
        expect(service.remainingTiles).toBe(0);
        // A tile that is still listed here would not be decompressed again after it leaves the GPU cache
        const waiting = Array.from(internals.pendingDecompressions.get(`${fileId}_0_0`)?.values() ?? []).flatMap(tiles => Array.from(tiles.keys()));
        expect(waiting).toEqual([]);
    });

    test("tiles of the first group are kept if the second group ends first", () => {
        request(coarseTiles, true);
        request(fineTiles, false);
        startGroup(1, 2);
        startGroup(2, 3);
        receive(1, coarseTiles[0]);
        fineTiles.forEach(tile => receive(2, tile));
        receive(1, coarseTiles[1]);

        expect(shownTiles(fineTiles)).toEqual(fineTiles);
        expect(shownTiles(coarseTiles)).toEqual(coarseTiles);
    });

    test("an animation does not show the tiles of a frame that is not complete", () => {
        service.setAnimationEnabled(true);
        startGroup(1, 2, 3);
        startGroup(2, 3, 3);
        receive(1, coarseTiles[0], 3);
        receive(2, fineTiles[0], 3);
        receive(1, coarseTiles[1], 3);

        expect(shownTiles(coarseTiles)).toEqual(coarseTiles);
        expect(shownTiles(fineTiles)).toEqual([]);
    });
});

describe("TileService pixel values", () => {
    const tile = new TileCoordinate(1, 0, 2);
    let service: TileService;
    let internals: TileServiceInternals & {workers: {postMessage: ReturnType<typeof rs.fn>; onmessage: (event: {data: unknown[]}) => void}[]};

    beforeEach(() => {
        service = TileService.Instance;
        internals = service as unknown as typeof internals;
        internals.channelMap.set(1, {channel: 3, stokes: 0});
        internals.lruCapacitySystem = 4;
        const cache = (service as unknown as {getCompressedCache: (fileId: number) => LRUCache<bigint, unknown>}).getCompressedCache(1);
        cache.clear();
        cache.set(TileCoordinate.addFileIdAndChannel(tile.encode(), 1, 3), {tile: {width: 2, height: 1, layer: 2, imageData: Uint8Array.of(1, 2, 3), nanEncodings: new Uint8Array(4)}, channel: 3, compressionQuality: 11});
    });

    test("decompresses a cached tile without showing it, and keeps the cached data", async () => {
        const updateStream = rs.spyOn(service as unknown as {updateStream: () => void}, "updateStream");
        internals.workers.forEach(worker => {
            worker.postMessage = rs.fn((message: unknown[]) => {
                expect(new Uint8Array(message[1] as ArrayBuffer).slice(0, 3)).toEqual(Uint8Array.of(1, 2, 3));
                worker.onmessage({data: [message[0], Float32Array.of(7, 8).buffer, message[2], message[3]]});
            });
        });
        for (let i = 0; i < 2; i++) {
            const tiles = await service.getTileData([tile], 1, 3, 0);
            expect(tiles).toEqual([{data: Float32Array.of(7, 8), width: 2, height: 1}]);
        }
        expect(updateStream).not.toHaveBeenCalled();
        updateStream.mockRestore();
    });

    test("returns null for a missing tile, another channel, another polarization or another file", async () => {
        expect(await service.getTileData([tile, new TileCoordinate(0, 0, 2)], 1, 3, 0)).toBeNull();
        expect(await service.getTileData([tile], 1, 4, 0)).toBeNull();
        expect(await service.getTileData([tile], 1, 3, 1)).toBeNull();
        expect(await service.getTileData([tile], 77, 3, 0)).toBeNull();
    });
});
