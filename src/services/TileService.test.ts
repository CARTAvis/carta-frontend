import {LRUCache} from "mnemonist";

const AddRequiredTiles = rs.fn();

rs.mock("services", () => ({
    BackendService: {Instance: {addRequiredTiles: (...args: unknown[]) => AddRequiredTiles(...args), rasterTileStream: {subscribe: () => {}}, rasterSyncStream: {subscribe: () => {}}}},
    TileWebGLService: {Instance: {gl: null}}
}));
rs.mock("stores", () => ({AppStore: {Instance: {}}, PREVIEW_PV_FILEID: -2}));

import {TileCoordinate} from "models";
import {AppStore} from "stores";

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

    test("a tile dropped as stale during channel map no longer counts as pending", () => {
        const appStore = AppStore.Instance as {channelMapStore?: {isChannelMapEnabled: boolean}};
        // File 10 is shown beside the channel map; its tile arrives but is not part of the channel map.
        internals.channelMap.set(10, {channel: 0, stokes: 0});
        appStore.channelMapStore = {isChannelMapEnabled: true};
        try {
            (service as unknown as {handleStreamedTiles: (message: object) => void}).handleStreamedTiles({fileId: 10, channel: 0, stokes: 0, tiles: [{x: 0, y: 0, layer: 0}]});
            // Tile 7 of file 10 stays pending; the arriving tile was not one of its requests.
            expect(service.remainingTiles).toBe(3);
            internals.pendingRequests.set("10_0_0", new Map([[TileCoordinate.encode(0, 0, 0), true]]));
            service.updateRemainingTileCount();
            (service as unknown as {handleStreamedTiles: (message: object) => void}).handleStreamedTiles({fileId: 10, channel: 0, stokes: 0, tiles: [{x: 0, y: 0, layer: 0}]});
            expect(internals.pendingRequests.get("10_0_0")?.size).toBe(0);
            expect(service.remainingTiles).toBe(2);
        } finally {
            delete appStore.channelMapStore;
        }
    });
});
