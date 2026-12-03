import {LRUCache} from "mnemonist";

const AddRequiredTiles = rs.fn();

rs.mock("services", () => ({
    BackendService: {Instance: {addRequiredTiles: (...args: unknown[]) => AddRequiredTiles(...args), rasterTileStream: {subscribe: () => {}}, rasterSyncStream: {subscribe: () => {}}}},
    TileWebGLService: {Instance: {gl: null}}
}));
rs.mock("stores", () => ({AppStore: {Instance: {}}, PREVIEW_PV_FILEID: -2}));

import {TileCoordinate} from "models";

import {type RasterTile, TileService} from "./TileService";

type TileServiceInternals = {
    cachedTiles: LRUCache<bigint, RasterTile>;
    channelMap: Map<number, {channel: number; stokes: number}>;
    completedChannels: Map<string, boolean>;
    lruCapacitySystem: number;
    pendingDecompressions: Map<string, Map<number, Map<number, boolean>>>;
    pendingRequests: Map<string, Map<number, boolean>>;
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

describe("channel-map color blending", () => {
    const makeService = () =>
        Object.assign(Object.create(TileService.prototype), {
            backendService: {setChannels: rs.fn(() => true)},
            channelMapRequestedChannels: new Map(),
            streamingTileRanges: new Map(),
            pendingRequests: new Map(),
            channelMap: new Map(),
            getRequiredRequestTiles: rs.fn(tiles => tiles),
            updateRemainingTileCount: rs.fn()
        });

    test("drops late decompression from an obsolete Stokes before writing to the cache", () => {
        const service = makeService();
        service.channelMap.set(1, {channel: 4, stokes: 1});
        service.pendingDecompressions = new Map([["1_0_4", new Map([[7, new Map([[42, true]])]])]]);
        service.cachedTiles = {setpop: rs.fn()};

        service.updateStream(1, 4, 0, new Float32Array([1]), 1, 1, 0, 42, 7);

        expect(service.cachedTiles.setpop).not.toHaveBeenCalled();
    });

    test("requests each layer's channels with the existing range protocol", () => {
        const service = makeService();
        const tiles = [{encode: () => 42}];
        service.requestChannelMapTiles(tiles, {frameInfo: {fileId: 1}, channel: 0, stokes: 0}, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.requestChannelMapTiles(tiles, {frameInfo: {fileId: 2}, channel: 7, stokes: 0}, {x: 0, y: 0}, 11, [7]);
        expect(service.backendService.setChannels.mock.calls.map(call => [call[0], call[5]])).toEqual([
            [1, {min: 0, max: 2}],
            [2, {min: 7, max: 7}]
        ]);
        expect(service.channelMapRequestedChannels.get(2)).toEqual(new Set([7]));
    });

    test("changing one layer's viewport preserves another layer's pending tiles", () => {
        const service = makeService();
        service.pendingRequests.set("1_0_0", new Map([[10, true]]));
        service.pendingRequests.set("2_0_7", new Map([[10, true]]));
        service.clearQueueForChannelMap(service.pendingRequests, 1, new Set([0, 1, 2, 3]), [20], [10]);
        expect(service.pendingRequests.has("1_0_0")).toBe(false);
        expect(service.pendingRequests.has("2_0_7")).toBe(true);
    });

    test("removes obsolete sparse-channel requests so the channel can be requested again", () => {
        const service = makeService();
        const tile = {encode: () => 42, layer: 0};
        const frame = {frameInfo: {fileId: 2}, channel: 3, stokes: 0};
        service.getRequiredRequestTiles = TileService.prototype["getRequiredRequestTiles"];
        service.pendingDecompressions = new Map();
        service.getCompressedCache = () => ({get: () => undefined});
        service.cachedTiles = {has: () => false};
        service.streamingTileRanges.set(2, [42]);
        service.pendingRequests.set("2_0_3", new Map([[42, true]]));
        service.pendingRequests.set("20_0_3", new Map([[42, true]]));

        service.requestChannelMapTiles([tile], frame, {x: 0, y: 0}, 11, [0, 2, 4, 6]);

        expect(service.pendingRequests.has("2_0_3")).toBe(false);
        expect(service.pendingRequests.get("2_0_2").has(42)).toBe(true);
        expect(service.pendingRequests.get("20_0_3").has(42)).toBe(true);
        service.backendService.setChannels.mockClear();

        service.requestChannelMapTiles([tile], frame, {x: 0, y: 0}, 11, [3]);

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.backendService.setChannels.mock.calls[0][3].tiles).toEqual([42]);
        expect(service.backendService.setChannels.mock.calls[0][5]).toEqual({min: 3, max: 3});
    });

    test("retries a failed channel-map send for the same viewport", () => {
        const service = makeService();
        service.getRequiredRequestTiles = TileService.prototype["getRequiredRequestTiles"];
        service.pendingDecompressions = new Map();
        service.getCompressedCache = () => ({get: () => undefined});
        service.cachedTiles = {has: () => false};
        service.backendService.setChannels.mockReturnValueOnce(false);
        const tile = {encode: () => 42, layer: 0};
        const frame = {frameInfo: {fileId: 1}, channel: 0, stokes: 0};

        service.requestChannelMapTiles([tile], frame, {x: 0, y: 0}, 11, [0]);
        expect(service.pendingRequests.get("1_0_0").has(42)).toBe(false);

        service.requestChannelMapTiles([tile], frame, {x: 0, y: 0}, 11, [0]);
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(service.pendingRequests.get("1_0_0").has(42)).toBe(true);
    });

    test("cancelling a layer preserves other file requests", () => {
        const service = makeService();
        service.pendingRequests.set("1_0_0", new Map([[10, true]]));
        service.pendingRequests.set("10_0_7", new Map([[10, true]]));
        service.cancelChannelMapRequests(1);
        expect(service.pendingRequests.has("1_0_0")).toBe(false);
        expect(service.pendingRequests.get("10_0_7").size).toBe(1);
    });

    test("cancelling a layer tells the backend to stop its channel-map stream once", () => {
        const service = makeService();
        service.requestChannelMapTiles([{encode: () => 42}], {frameInfo: {fileId: 2}, channel: 7, stokes: 0}, {x: 0, y: 0}, 11, [7, 8]);
        service.backendService.setChannels.mockClear();
        service.cancelChannelMapRequests(2);
        service.cancelChannelMapRequests(2);
        expect(service.backendService.setChannels.mock.calls).toEqual([[2, 7, 0, {}, false]]);
    });
});
