import {rs} from "@rstest/core";

rs.mock("models", () => ({TileCoordinate: {addFileIdAndChannel: (coordinate: number) => coordinate, encode: (x: number, y: number, layer: number) => x * 100 + y * 10 + layer}}));
rs.mock("services", () => ({BackendService: {Instance: {}}, TileWebGLService: {Instance: {gl: null}}}));
rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            alertStore: {dismissInteractiveAlert: rs.fn(), showInteractiveAlert: rs.fn()},
            channelMapStore: {channelArray: [], isChannelMapEnabled: false}
        }
    },
    PREVIEW_PV_FILEID: -1
}));
rs.mock("utilities", () => ({clamp: rs.fn(), copyToFP32Texture: rs.fn(), createFP32Texture: rs.fn(), GL2: {}}));
rs.mock("!worker-loader!zfp_wrapper", () => rs.fn());

import {TileService} from "./TileService";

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

    test("cancelling all channel-map requests stops each file's stream once and clears every queue", () => {
        const service = makeService();
        service.requestChannelMapTiles([{encode: () => 42}], {frameInfo: {fileId: 1}, channel: 0, stokes: 0}, {x: 0, y: 0}, 11, [0, 1]);
        service.requestChannelMapTiles([{encode: () => 42}], {frameInfo: {fileId: 2}, channel: 5, stokes: 1}, {x: 0, y: 0}, 11, [5]);
        service.pendingRequests.set("3_0_0", new Map([[10, true]]));
        service.backendService.setChannels.mockClear();

        service.cancelAllChannelMapRequests();

        expect(service.backendService.setChannels.mock.calls).toEqual([
            [1, 0, 0, {}, false],
            [2, 5, 1, {}, false]
        ]);
        expect(service.channelMapRequestedChannels.size).toBe(0);
        expect(service.streamingTileRanges.size).toBe(0);
        expect(service.pendingRequests.has("3_0_0")).toBe(false);
    });

    test("a Stokes change clears the file's GPU tiles in both request paths", () => {
        const service = makeService();
        service.clearGPUCache = rs.fn();
        service.clearCompressedCache = rs.fn();
        service.pendingSynchronisedTiles = new Map();
        service.receivedSynchronisedTiles = new Map();
        service.completedChannels = new Map();
        service.tileStream = {next: rs.fn()};
        service.channelMap.set(1, {channel: 0, stokes: 0});

        service.updateChannelMapActiveChannel(1, 0, 0);
        expect(service.clearGPUCache).not.toHaveBeenCalled();
        service.updateChannelMapActiveChannel(1, 0, 1);
        expect(service.clearGPUCache).toHaveBeenCalledWith(1);

        service.clearGPUCache.mockClear();
        service.getRequiredRequestTiles = rs.fn(() => []);
        service.requestTiles([], 1, 0, 2, {x: 0, y: 0}, 11, true);
        expect(service.clearGPUCache).toHaveBeenCalledWith(1);
    });

    test("a plain tile request does not start a synchronised batch that cancelled stream tiles could block", () => {
        const service = makeService();
        service.backendService.addRequiredTiles = rs.fn();
        service.pendingSynchronisedTiles = new Map();
        service.receivedSynchronisedTiles = new Map();
        service.clearGPUCache = rs.fn();
        service.clearCompressedCache = rs.fn();
        service.channelMap.set(1, {channel: 0, stokes: 0});
        const tiles = [{encode: () => 42, x: 0, y: 0}];

        // Leaving channel map: only the missing tiles, added to the current stream.
        service.requestTiles(tiles, 1, 0, 0, {x: 0, y: 0}, 11);
        expect(service.pendingSynchronisedTiles.has("1_0_0")).toBe(false);
        expect(service.backendService.addRequiredTiles).toHaveBeenCalledWith(1, [42], 11);
        expect(service.backendService.setChannels).not.toHaveBeenCalled();

        // A channel change starts a batch that waits for all of its tiles.
        service.requestTiles(tiles, 1, 1, 0, {x: 0, y: 0}, 11, true);
        expect(service.pendingSynchronisedTiles.get("1_0_1")).toEqual(new Set([42]));
    });
});
