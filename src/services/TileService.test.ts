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

describe("TileService.readTiles", () => {
    const fileId = 30;
    const tiles = [new TileCoordinate(0, 0, 1), new TileCoordinate(1, 0, 1)];
    let service: TileService;
    let internals: TileServiceInternals;
    let workers: Pick<Worker, "postMessage" | "onmessage">[];

    const read = () => service.readTiles(tiles, fileId, 0, 0, 11);
    /** Sends a tile whose only pixel has the X coordinate of the tile as its value */
    const receive = ({x, y, layer}: TileCoordinate) =>
        internals.handleStreamedTiles({
            fileId,
            channel: 0,
            stokes: 0,
            syncId: 1,
            animationId: 0,
            compressionType: CARTA.CompressionType.ZFP,
            compressionQuality: 11,
            tiles: [{x, y, layer, width: 1, height: 1, imageData: new Uint8Array(new Float32Array([x]).buffer)}]
        });
    const nextTask = () => new Promise(resolve => setTimeout(resolve));
    const requestedTiles = () => AddRequiredTiles.mock.calls.flatMap(([, encodedTiles]) => encodedTiles as number[]);
    const encode = (coordinates: TileCoordinate[]) => coordinates.map(tile => tile.encode());

    beforeEach(() => {
        service = TileService.Instance;
        internals = service as unknown as TileServiceInternals;
        internals.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, 16);
        internals.lruCapacitySystem = 16;
        internals.textureCoordinateQueue = Array.from({length: 16}, (_, i) => i);
        workers = (service as unknown as {workers: typeof workers}).workers;
        workers.forEach(worker => {
            worker.postMessage = (message: unknown) => worker.onmessage?.call(worker as Worker, {data: message} as MessageEvent);
        });
        service.requestTiles([], fileId, 0, 0, {x: 0, y: 0}, 11, true);
        internals.handleStreamSync({fileId, channel: 0, stokes: 0, syncId: 1, animationId: 0, tileCount: 2, endSync: false});
        AddRequiredTiles.mockClear();
    });

    afterEach(() => {
        service.setAnimationEnabled(false);
        service.handleFileClosed(fileId);
    });

    test("requests only the tiles that have not arrived, and gives them in the order they were asked for", async () => {
        service.requestTiles([tiles[1]], fileId, 0, 0, {x: 0, y: 0}, 11);
        receive(tiles[1]);
        AddRequiredTiles.mockClear();

        const pixels = read();
        expect(requestedTiles()).toEqual(encode([tiles[0]]));
        receive(tiles[0]);

        expect((await pixels).map(({coordinate, data}) => [coordinate.x, ...data])).toEqual([
            [0, 0],
            [1, 1]
        ]);
    });

    test("does not request a tile again that is on its way to the screen", async () => {
        service.requestTiles(tiles, fileId, 0, 0, {x: 0, y: 0}, 11);
        AddRequiredTiles.mockClear();

        const pixels = read();
        receive(tiles[0]);
        await nextTask();
        receive(tiles[1]);

        await expect(pixels).resolves.toHaveLength(2);
        expect(requestedTiles()).toEqual([]);
    });

    test("does not put the tiles that it reads on screen again", async () => {
        service.requestTiles(tiles, fileId, 0, 0, {x: 0, y: 0}, 11);
        tiles.forEach(receive);
        const shown = rs.fn();
        const subscription = service.tileStream.subscribe(shown);

        await read();

        subscription.unsubscribe();
        expect(shown).not.toHaveBeenCalled();
    });

    test("asks for tiles together with a change of the channel until the backend has made it", async () => {
        service.updateHiddenFileChannels(fileId, 1, 0);
        SetChannels.mockClear();
        const readChannel = (tile: TileCoordinate) => service.readTiles([tile], fileId, 1, 0, 11).catch(() => {});

        readChannel(tiles[0]);
        readChannel(tiles[1]);
        expect(requestedTiles()).toEqual([]);
        // The backend only keeps the last change, so that has the tiles of both
        expect(SetChannels.mock.calls.map(([, channel, , {tiles: encodedTiles}]) => [channel, encodedTiles])).toEqual([
            [1, encode([tiles[0]])],
            [1, encode(tiles)]
        ]);

        internals.handleStreamSync({fileId, channel: 1, stokes: 0, syncId: 2, animationId: 0, tileCount: 2, endSync: false});
        internals.handleStreamedTiles({fileId, channel: 1, stokes: 0, syncId: 2, animationId: 0, compressionType: CARTA.CompressionType.ZFP, tiles: [{x: 0, y: 0, layer: 1, width: 1, height: 1, imageData: new Uint8Array(4)}]});
        const nextTile = new TileCoordinate(0, 1, 1);
        readChannel(nextTile);
        expect(requestedTiles()).toEqual(encode([nextTile]));
    });

    test("a late tile from before the channel changed and changed back does not count as the change", () => {
        service.requestTiles([tiles[0]], fileId, 0, 0, {x: 0, y: 0}, 11);
        service.updateHiddenFileChannels(fileId, 1, 0);
        service.updateHiddenFileChannels(fileId, 0, 0);
        AddRequiredTiles.mockClear();
        SetChannels.mockClear();
        receive(tiles[0]);

        read().catch(() => {});
        expect(requestedTiles()).toEqual([]);
        expect(SetChannels.mock.calls.map(([, channel, , {tiles: encodedTiles}]) => [channel, encodedTiles])).toEqual([[0, encode(tiles)]]);
    });

    test("a cancelled read of an image that is not shown leaves no tiles pending", async () => {
        const pixels = read();
        service.updateHiddenFileChannels(fileId, 1, 0);
        await expect(pixels).rejects.toThrow();
        expect(service.remainingTiles).toBe(0);
    });

    test.each([
        ["the image changes to another channel", () => service.requestTiles(tiles, fileId, 1, 0, {x: 0, y: 0}, 11, true)],
        ["an image that is not shown changes to another channel", () => service.updateHiddenFileChannels(fileId, 1, 0)],
        ["the image is closed", () => service.handleFileClosed(fileId)]
    ])("fails when %s before all tiles have arrived", {timeout: 2000}, async (_, change) => {
        const pixels = read();
        receive(tiles[0]);
        await nextTask();
        change();
        await expect(pixels).rejects.toThrow();
    });
});
