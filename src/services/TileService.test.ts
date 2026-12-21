import {type Mock, rs} from "@rstest/core";

rs.mock("models", () => rs.requireActual("models/Tile/TileCoordinate"));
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

import {CARTA} from "carta-protobuf";
import {LRUCache} from "mnemonist";

import {TileCoordinate} from "models/Tile/TileCoordinate";
import {AppStore} from "stores";

import {TileService} from "./TileService";

type TestTileService = {
    backendService: {addRequiredTiles: Mock; animationId: number; setChannels: Mock};
    cachedTiles: {get?: Mock; has: Mock; peek?: Mock; setpop?: Mock};
    channelMapPendingTileCount: number;
    channelMapPendingTiles: Set<string>;
    channelMapRemainingTiles: number;
    channelMapStates: Map<
        number,
        {
            queue: unknown[];
            activeRequest?: {channel: number; requestId: number};
            timeout?: ReturnType<typeof setTimeout>;
            desiredStokes?: number;
            confirmedStokes?: number;
        }
    >;
    fileStateMap: Map<number, {channel: number; stokes: number}>;
    clearCompressedCache: Mock;
    clearGPUCache: Mock;
    getCompressedCache: Mock;
    getTile: TileService["getTile"];
    hasPendingChannelMapRequests: TileService["hasPendingChannelMapRequests"];
    getRequiredRequestTiles: Mock;
    handleChannelMapFlowControl: (eventId: number, message: CARTA.ChannelMapFlowControl.$Properties) => void;
    getNormalViewRemainingTiles: TileService["getNormalViewRemainingTiles"];
    handleStreamSync: (message: CARTA.RasterTileSync.$Properties, requestId?: number) => void;
    handleStreamedTiles: (message: CARTA.RasterTileData.$Properties) => void;
    isAnimationEnabled: boolean;
    normalViewPendingTiles: Map<number, Set<string>>;
    getNormalViewRemainingTiles: TileService["getNormalViewRemainingTiles"];
    clearRequestQueue: TileService["clearRequestQueue"];
    pendingDecompressions: Map<string, Map<number, Map<number, number>>>;
    pendingRasterRequests: Map<number, RasterRequestState>;
    pendingRequests: Map<string, Map<number, boolean>>;
    queueChannelMapRequests: (fileId: number, requests: unknown[]) => void;
    queueRasterRequest: (requestId: number, request: RasterRequestState) => void;
    rasterSyncStates: Map<number, RasterSyncState>;
    lastPresentedAnimationSync: Map<number, number>;
    resolveChannelMapTile: (fileId: number, stokes: number, channel: number, encodedCoordinate: number) => void;
    requestChannelMapTiles: TileService["requestChannelMapTiles"];
    requestTiles: TileService["requestTiles"];
    cancelChannelMapRequests: TileService["cancelChannelMapRequests"];
    resetPendingRasterWork: TileService["resetPendingRasterWork"];
    setChannelMapTargetTiles: (tiles: Array<{layer: number; encode: () => number}>, fileId: number, stokes: number, channels: number[]) => void;
    setAnimationEnabled: TileService["setAnimationEnabled"];
    tileStream: {next: Mock};
    trackPendingRequests: (fileId: number, channel: number, stokes: number, tiles: number[]) => void;
    textureCoordinateQueue: number[];
    updateHiddenFileChannels: TileService["updateHiddenFileChannels"];
    updateStream: (result: {fileId: number; channel: number; stokes: number; data: Float32Array; width: number; height: number; encodedCoordinate: number; syncId: number; requestId?: number}) => void;
    completeSynchronisedTiles: (location: {fileId: number; channel: number; stokes: number; syncId: number}) => void;
};

type RasterRequestState = {
    key: string;
    requestedTiles: Set<number>;
    shouldSynchronize: boolean;
};

type RasterSyncState = RasterRequestState & {
    animationId: number;
    pendingRequestTiles: Set<number>;
    pendingDecompressions: Map<number, number>;
    receivedTiles: Map<number, {width: number; height: number; textureCoordinate: number; data: Float32Array}>;
    isComplete: boolean;
};

const CreateService = () => {
    const service = Object.create(TileService.prototype) as TestTileService;
    let requestId = 0;
    service.backendService = {addRequiredTiles: rs.fn(() => ++requestId), animationId: 0, setChannels: rs.fn(() => ++requestId)};
    service.channelMapStates = new Map();
    service.channelMapPendingTileCount = 0;
    service.channelMapPendingTiles = new Set();
    service.normalViewPendingTiles = new Map();
    service.cachedTiles = {has: rs.fn(() => false), setpop: rs.fn()};
    service.fileStateMap = new Map();
    service.clearCompressedCache = rs.fn();
    service.clearGPUCache = rs.fn();
    service.pendingRequests = new Map();
    service.pendingDecompressions = new Map();
    service.pendingRasterRequests = new Map();
    service.rasterSyncStates = new Map();
    service.lastPresentedAnimationSync = new Map();
    service.isAnimationEnabled = false;
    service.tileStream = {next: rs.fn()};
    return service;
};

const MakeRequest = (channel: number, tiles: number[] = []) => ({
    fileId: 1,
    channel,
    stokes: 0,
    requiredTiles: {tiles},
    channels: [channel],
    rasterRequest: tiles.length ? {key: `1_0_${channel}`, requestedTiles: new Set(tiles), shouldSynchronize: false} : undefined
});

const Complete = (channel: number) => ({
    fileId: 1,
    completedChannel: channel,
    status: CARTA.ChannelMapFlowControl.Status.COMPLETED
});

const MockShowInteractiveAlert = AppStore.Instance.alertStore.showInteractiveAlert as Mock;
const MockDismissInteractiveAlert = AppStore.Instance.alertStore.dismissInteractiveAlert as Mock;
const GetChannelMapState = (service: TestTileService, fileId: number = 1) => service.channelMapStates.get(fileId);
const MakeRasterRequest = (tiles: number[], shouldSynchronize: boolean = true): RasterRequestState => ({
    key: "1_0_1",
    requestedTiles: new Set(tiles),
    shouldSynchronize
});
const MakeRasterSync = (tiles: number[], shouldSynchronize: boolean = true): RasterSyncState => ({
    ...MakeRasterRequest(tiles, shouldSynchronize),
    animationId: 0,
    pendingRequestTiles: new Set(tiles),
    pendingDecompressions: new Map(),
    receivedTiles: new Map(),
    isComplete: false
});

describe("TileService channel map request queue", () => {
    beforeEach(() => {
        rs.useFakeTimers();
        MockDismissInteractiveAlert.mockReset();
        MockShowInteractiveAlert.mockReset();
    });

    test("reports whether channel-map raster requests are pending", () => {
        const service = CreateService();
        expect(service.hasPendingChannelMapRequests()).toBe(false);

        service.channelMapStates.set(1, {queue: [MakeRequest(1)]});
        expect(service.hasPendingChannelMapRequests()).toBe(true);

        service.channelMapStates.set(1, {queue: [], activeRequest: {channel: 1, requestId: 1}});
        expect(service.hasPendingChannelMapRequests()).toBe(true);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        rs.useRealTimers();
    });

    test("sends one channel at a time and ignores unrelated completion messages", () => {
        const service = CreateService();
        rs.spyOn(console, "warn").mockImplementation();
        service.queueChannelMapRequests(1, [MakeRequest(2), MakeRequest(3)]);

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 2, 0, {tiles: []}, true, [2]);

        service.handleChannelMapFlowControl(1, {...Complete(2), fileId: 9});
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);

        service.handleChannelMapFlowControl(99, Complete(2));
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);

        service.handleChannelMapFlowControl(1, Complete(2));
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 3, 0, {tiles: []}, true, [3]);
    });

    test("retires a mismatched acknowledgement for the active request and continues", () => {
        const service = CreateService();
        rs.spyOn(console, "warn").mockImplementation();
        service.queueChannelMapRequests(1, [MakeRequest(2, [4]), MakeRequest(3, [5])]);

        service.handleChannelMapFlowControl(1, Complete(9));

        expect(service.pendingRequests.has("1_0_2")).toBe(false);
        expect(GetChannelMapState(service)?.activeRequest?.channel).toBe(3);
    });

    test("replaces unsent channels while allowing the active request to finish", () => {
        const service = CreateService();
        service.queueChannelMapRequests(1, [MakeRequest(1), MakeRequest(2)]);
        service.queueChannelMapRequests(1, [MakeRequest(7), MakeRequest(8)]);

        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 7, 0, {tiles: []}, true, [7]);
    });

    test("requests the active channel histogram when all tiles are cached", () => {
        const service = CreateService();
        service.getRequiredRequestTiles = rs.fn(() => []);
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 1, 0, {}, true, [0, 1, 2]);
    });

    test("sends the new channel list even when the selected channel and its tiles stay the same", () => {
        const service = CreateService();
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};
        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1]);
        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 1, 0, {}, true, [0, 1]);
    });

    test("queues the active channel histogram when its tile request is already in flight", () => {
        const service = CreateService();
        service.getRequiredRequestTiles = rs.fn(() => []);
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};
        service.queueChannelMapRequests(1, [MakeRequest(1, [4])]);

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 1, 0, {}, true, [0, 1, 2]);
    });

    test("requests only uncached channels and restores the selected channel", () => {
        const service = CreateService();
        const tile = {x: 0, y: 0, encode: () => 4};
        service.getRequiredRequestTiles = rs.fn((_tiles, _fileId, channel) => (channel === 2 ? [tile] : []));
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.handleChannelMapFlowControl(1, Complete(1));
        service.handleChannelMapFlowControl(2, Complete(2));

        expect(service.backendService.setChannels.mock.calls.map(call => call[1])).toEqual([1, 2, 1]);
    });

    test("requests uncached active-channel tiles first and restores the selected channel", () => {
        const service = CreateService();
        const tile = {x: 0, y: 0, encode: () => 4};
        service.getRequiredRequestTiles = rs.fn(() => [tile]);
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.handleChannelMapFlowControl(1, Complete(1));
        service.handleChannelMapFlowControl(2, Complete(1));
        service.handleChannelMapFlowControl(3, Complete(0));
        service.handleChannelMapFlowControl(4, Complete(2));
        service.handleChannelMapFlowControl(5, Complete(1));

        expect(service.backendService.setChannels.mock.calls.map(call => call[1])).toEqual([1, 1, 0, 2, 1]);
    });

    test("tracks the requested channel-map Stokes", () => {
        const service = CreateService();
        service.getRequiredRequestTiles = rs.fn(() => []);
        const frame = {frameInfo: {fileId: 1}, stokes: 1, channel: 1};
        service.fileStateMap.set(1, {channel: 1, stokes: 0});

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);

        expect(service.clearCompressedCache).not.toHaveBeenCalled();
        expect(service.clearGPUCache).not.toHaveBeenCalled();
        expect(service.fileStateMap.get(1)).toEqual({channel: 1, stokes: 1});
        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 1, 1, {}, true, [0, 1, 2]);
    });

    test("does not retain synchronization state for cached Stokes channels", () => {
        const service = CreateService();
        const tile = {x: 0, y: 0, encode: () => 4};
        service.getRequiredRequestTiles = rs.fn((_tiles, _fileId, channel) => (channel === 1 ? [tile] : []));
        const frame = {frameInfo: {fileId: 1}, stokes: 1, channel: 1};
        service.fileStateMap.set(1, {channel: 1, stokes: 0});

        service.requestChannelMapTiles([tile] as never, frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);

        const queuedRasterRequests = (GetChannelMapState(service)?.queue as Array<{rasterRequest?: RasterRequestState}>).flatMap(request => (request.rasterRequest ? [request.rasterRequest.key] : []));
        expect(queuedRasterRequests).toEqual(["1_1_1"]);
    });

    test("preserves a Stokes transition when a refresh replaces the queue", () => {
        const service = CreateService();
        const tile = {x: 0, y: 0, encode: () => 4};
        service.getRequiredRequestTiles = rs.fn((_tiles, _fileId, channel) => (channel === 2 ? [tile] : []));
        const frame = {frameInfo: {fileId: 1}, stokes: 1, channel: 1};
        service.fileStateMap.set(1, {channel: 0, stokes: 0});

        service.queueChannelMapRequests(1, [MakeRequest(0, [4])]);
        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        service.handleChannelMapFlowControl(1, Complete(0));

        expect(service.backendService.setChannels).toHaveBeenNthCalledWith(2, 1, 1, 1, {}, true, [0, 1, 2]);

        service.handleChannelMapFlowControl(2, Complete(1));
        expect(service.backendService.setChannels).toHaveBeenNthCalledWith(3, 1, 2, 1, {fileId: 1, compressionQuality: 11, compressionType: CARTA.CompressionType.ZFP, tiles: [4]}, true, [0, 1, 2]);
    });

    test.each([CARTA.ChannelMapFlowControl.Status.REJECTED, CARTA.ChannelMapFlowControl.Status.CANCELLED])("continues after a tile request returns status %s", status => {
        const service = CreateService();
        const warn = rs.spyOn(console, "warn").mockImplementation();
        service.queueChannelMapRequests(1, [{...MakeRequest(1, [4]), rasterRequest: MakeRasterRequest([4])}, MakeRequest(2, [5])]);
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1, endSync: false});
        expect(service.rasterSyncStates.has(7)).toBe(true);

        service.handleChannelMapFlowControl(1, {
            fileId: 1,
            completedChannel: 1,
            status,
            message: "Tile request failed"
        });

        expect(warn).toHaveBeenCalledWith(expect.any(String), "Tile request failed");
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(GetChannelMapState(service)?.activeRequest?.channel).toBe(2);
        expect(service.pendingRequests.get("1_0_2")?.has(5)).toBe(true);
        expect(service.pendingRequests.get("1_0_1")?.size ?? 0).toBe(0);
        expect(service.pendingDecompressions.has("1_0_1")).toBe(false);
        expect(service.rasterSyncStates.has(7)).toBe(false);
    });

    test("resends the selection in normal view after an active-channel selection fails", () => {
        const service = CreateService();
        rs.spyOn(console, "warn").mockImplementation();
        service.fileStateMap.set(1, {channel: 2, stokes: 1});
        service.queueChannelMapRequests(1, [MakeRequest(2), MakeRequest(3, [5])]);

        service.handleChannelMapFlowControl(1, {...Complete(2), status: CARTA.ChannelMapFlowControl.Status.REJECTED});

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(GetChannelMapState(service)).toBeUndefined();
        expect(service.fileStateMap.get(1)).toMatchObject({isSelectionPending: true});
    });

    test("streams both requested channels and reuses evicted texture slots", () => {
        const service = CreateService();
        const cache = new LRUCache(Array, Array, 2);
        service.cachedTiles = cache as never;
        service.textureCoordinateQueue = [0, 1];
        service.getCompressedCache = rs.fn(() => new Map());
        const frame = {frameInfo: {fileId: 1}, channel: 1, stokes: 0};
        const tiles = [new TileCoordinate(0, 0, 1), new TileCoordinate(0, 1, 1)];

        service.requestChannelMapTiles(tiles, frame as never, {x: 0, y: 0}, 11, [1, 2]);
        expect(service.channelMapRemainingTiles).toBe(4);
        service.handleChannelMapFlowControl(1, Complete(1));

        for (const [requestId, channel] of [
            [2, 1],
            [3, 2]
        ]) {
            expect(service.backendService.setChannels).toHaveBeenNthCalledWith(requestId, 1, channel, 0, expect.objectContaining({tiles: tiles.map(tile => tile.encode())}), true, [1, 2]);
            const sync = {fileId: 1, channel, stokes: 0, syncId: requestId + 10, animationId: 0, tileCount: 2};
            service.handleStreamSync(sync, requestId);
            service.handleStreamedTiles({
                ...sync,
                compressionType: CARTA.CompressionType.NONE,
                tiles: tiles.map(({x, y, layer}) => ({x, y, layer, width: 1, height: 1, imageData: new Uint8Array(new Float32Array([channel]).buffer)}))
            });
            service.handleStreamSync({...sync, endSync: true}, requestId);
            service.handleChannelMapFlowControl(requestId, Complete(channel));
        }
        service.handleChannelMapFlowControl(4, Complete(1));

        expect(service.channelMapRemainingTiles).toBe(0);
        expect(service.pendingRequests.size).toBe(0);
        expect(service.rasterSyncStates.size).toBe(0);
        expect(service.tileStream.next.mock.calls.filter(([event]) => event.tileCount).map(([event]) => event.channel)).toEqual([1, 1, 2, 2]);
        expect(tiles.map(tile => service.getTile(1, 0, 2, tile.encode())?.textureCoordinate).sort()).toEqual([0, 1]);
    });

    test("waits for the matching ZFP worker reply after end-sync", () => {
        const service = CreateService();
        const postMessage = rs.fn();
        Object.assign(service, {workers: [{postMessage}], compressionRequestCounter: 42});
        service.textureCoordinateQueue = [0];
        service.getCompressedCache = rs.fn(() => new Map());
        const tile = new TileCoordinate(0, 0, 0);
        service.requestTiles([tile], 1, 1, 0, {x: 0, y: 0}, 11, true);

        const sync = {fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1};
        service.handleStreamSync(sync, 1);
        service.handleStreamedTiles({...sync, compressionType: CARTA.CompressionType.ZFP, compressionQuality: 11, tiles: [{...tile, width: 1, height: 1, imageData: new Uint8Array([1])}]});
        service.handleStreamSync({...sync, endSync: true}, 1);
        expect(postMessage).toHaveBeenCalledTimes(1);
        expect(service.tileStream.next).not.toHaveBeenCalled();

        const [, , args] = postMessage.mock.calls[0][0];
        const result = {...sync, width: 1, height: 1, encodedCoordinate: args.tileCoordinate, data: new Float32Array([1])};
        service.updateStream({...result, requestId: sync.syncId});
        expect(service.getNormalViewRemainingTiles(1)).toBe(1);
        service.updateStream({...result, syncId: args.syncId, requestId: args.requestId});

        expect(service.getNormalViewRemainingTiles(1)).toBe(0);
        expect(service.tileStream.next).toHaveBeenCalledTimes(1);
    });

    test("treats GPU-cached tiles as satisfied", () => {
        const service = CreateService();
        service.cachedTiles = {has: rs.fn(() => true)};
        service.getCompressedCache = rs.fn(() => new Map());
        const tile = {layer: 0, encode: () => 4};

        expect(service.getRequiredRequestTiles([tile], 1, 32768, 0)).toEqual([]);
        expect(service.cachedTiles.has).toHaveBeenCalledWith("1_0_32768_4");
    });

    test("uses separate GPU cache entries for each Stokes value", () => {
        const service = CreateService();
        service.cachedTiles = {get: rs.fn(), has: rs.fn(), peek: rs.fn()};

        service.getTile(1, 0, 2, 4);
        service.getTile(1, 1, 2, 4, true);

        expect(service.cachedTiles.get).toHaveBeenCalledWith("1_0_2_4");
        expect(service.cachedTiles.peek).toHaveBeenCalledWith("1_1_2_4");
    });

    test("does not reuse a compressed tile from another Stokes value", () => {
        const service = CreateService();
        service.cachedTiles = {has: rs.fn(() => false)};
        service.getCompressedCache = rs.fn(() => new Map([["1_0_2_4", {tile: {}, compressionQuality: 11}]]));
        const tile = {layer: 0, encode: () => 4};

        expect(service.getRequiredRequestTiles([tile], 1, 2, 1)).toEqual([tile]);
        const decompress = rs.fn();
        Object.assign(service, {asyncDecompressTile: decompress});
        expect(service.getRequiredRequestTiles([tile], 1, 2, 0)).toEqual([]);
        expect(decompress).toHaveBeenCalledWith(expect.objectContaining({channel: 2, stokes: 0, tileCoordinate: 4}));
    });

    test("updates the backend channel when all normal-view tiles are cached", () => {
        const service = CreateService();
        service.getRequiredRequestTiles = rs.fn(() => []);

        service.requestTiles([], 1, 2, 0, {x: 0, y: 0}, 11, true);

        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 2, 0, {fileId: 1, compressionQuality: 11, compressionType: CARTA.CompressionType.ZFP, tiles: []});
        expect(service.tileStream.next).toHaveBeenCalledWith({tileCount: 0, fileId: 1, channel: 2, stokes: 0, animationId: 0});
    });

    test("waits for L2 decompression before declaring a normal-view tile ready", () => {
        const service = CreateService();
        const tile = {layer: 0, encode: () => 4};
        service.getCompressedCache = rs.fn(() => new Map([["1_0_2_4", {tile: {}, compressionQuality: 11}]]));
        (service as any).asyncDecompressTile = rs.fn();
        service.textureCoordinateQueue = [3];

        service.requestTiles([tile] as never, 1, 2, 0, {x: 0, y: 0}, 11, true);

        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 2, 0, {fileId: 1, compressionQuality: 11, compressionType: CARTA.CompressionType.ZFP, tiles: []});
        expect(service.getNormalViewRemainingTiles(1)).toBe(1);
        expect(service.tileStream.next).not.toHaveBeenCalled();

        service.updateStream({fileId: 1, channel: 2, stokes: 0, data: new Float32Array([1]), width: 1, height: 1, encodedCoordinate: 4, syncId: -1});

        expect(service.getNormalViewRemainingTiles(1)).toBe(0);
        expect(service.tileStream.next).toHaveBeenCalledWith({tileCount: 1, fileId: 1, channel: 2, stokes: 0, animationId: 0});
    });

    test("uses SetImageChannels only for the first normal-view synchronization", () => {
        const service = CreateService();
        const tile = {x: 0, y: 0, encode: () => 4};
        service.getRequiredRequestTiles = rs.fn(() => [tile]);

        service.requestTiles([tile] as never, 1, 2, 0, {x: 0, y: 0}, 11, true);
        service.handleStreamSync({fileId: 1, channel: 2, stokes: 0, syncId: 7, animationId: 0, tileCount: 1}, 1);
        service.requestTiles([tile] as never, 1, 2, 0, {x: 0, y: 0}, 11);

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.backendService.addRequiredTiles).toHaveBeenCalledTimes(1);
    });

    test("carries pending tiles forward when a newer channel selection supersedes a queued request", () => {
        const service = CreateService();
        const tiles = [0, 1].map(x => new TileCoordinate(x, 0, 1));
        service.getCompressedCache = rs.fn(() => new Map());

        service.requestTiles([tiles[0]] as never, 1, 2, 0, {x: 0, y: 0}, 11, true);
        service.requestTiles(tiles as never, 1, 2, 0, {x: 0, y: 0}, 11, true);

        expect(service.backendService.setChannels.mock.calls.map(call => call[3].tiles)).toEqual([[tiles[0].encode()], tiles.map(tile => tile.encode())]);
        expect(service.backendService.addRequiredTiles).not.toHaveBeenCalled();
        expect(service.getNormalViewRemainingTiles(1)).toBe(2);
        expect([...service.pendingRasterRequests.keys()]).toEqual([2]);
        service.textureCoordinateQueue = [1, 2];
        const sync = {fileId: 1, stokes: 0, channel: 2, syncId: 7, animationId: 0, tileCount: 2};
        service.handleStreamSync(sync, 2);
        service.handleStreamedTiles({
            ...sync,
            compressionType: CARTA.CompressionType.NONE,
            tiles: tiles.map(({x, y, layer}) => ({x, y, layer, width: 1, height: 1, imageData: new Uint8Array(new Float32Array([x]).buffer)}))
        });
        expect(service.getNormalViewRemainingTiles(1)).toBe(2);
        service.handleStreamSync({...sync, endSync: true}, 2);
        expect(service.getNormalViewRemainingTiles(1)).toBe(0);
        expect(service.tileStream.next).toHaveBeenLastCalledWith(expect.objectContaining({tileCount: 2, channel: 2}));
    });

    test("selects the channel again if the first viewport is cached and no sync confirmed it", () => {
        const service = CreateService();
        const tile = {x: 4, y: 0, layer: 0, encode: () => 4};
        service.getCompressedCache = rs.fn(() => new Map());

        service.requestTiles([], 1, 2, 0, {x: 0, y: 0}, 11, true);
        service.requestTiles([tile] as never, 1, 2, 0, {x: 0, y: 0}, 11);

        expect(service.backendService.setChannels.mock.calls.map(call => call[3].tiles)).toEqual([[], [4]]);
        expect(service.backendService.addRequiredTiles).not.toHaveBeenCalled();
    });

    test("keeps normal-view tile caches when Stokes changes", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 2, stokes: 0});
        service.getRequiredRequestTiles = rs.fn(() => []);

        service.requestTiles([], 1, 2, 1, {x: 0, y: 0}, 11, true);

        expect(service.clearCompressedCache).not.toHaveBeenCalled();
        expect(service.clearGPUCache).not.toHaveBeenCalled();
    });

    test("keeps normal-view GPU tiles when only the channel changes", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 2, stokes: 0});
        service.getRequiredRequestTiles = rs.fn(() => []);

        service.requestTiles([], 1, 3, 0, {x: 0, y: 0}, 11, true);

        expect(service.clearGPUCache).not.toHaveBeenCalled();
    });

    test("cancels queued work and clears pending tiles", () => {
        const service = CreateService();
        service.queueChannelMapRequests(1, [MakeRequest(1, [4]), MakeRequest(2, [5])]);

        service.cancelChannelMapRequests(1);
        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.pendingRequests.get("1_0_1")?.size ?? 0).toBe(0);
    });

    test("cancels channel-map state for every file", () => {
        const service = CreateService();
        service.queueChannelMapRequests(1, [MakeRequest(1, [4])]);
        service.queueChannelMapRequests(2, [{fileId: 2, channel: 2, stokes: 0, requiredTiles: {tiles: [5]}}]);

        service.cancelChannelMapRequests();

        expect(service.channelMapStates.size).toBe(0);
    });

    test("cancels pending tiles only for the exact file ID", () => {
        const service = CreateService();
        service.pendingRequests.set("1_0_1", new Map([[4, true]]));
        service.pendingRequests.set("10_0_1", new Map([[5, true]]));

        service.cancelChannelMapRequests(1);

        expect(service.pendingRequests.get("1_0_1")?.size ?? 0).toBe(0);
        expect(service.pendingRequests.get("10_0_1")?.size).toBe(1);
    });

    test("sends the selection again after a cancelled channel-map batch never sent it", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tile = (encoded: number) => ({x: 0, y: 0, layer: 0, encode: () => encoded});
        const focus = {x: 0, y: 0};
        service.queueChannelMapRequests(1, [MakeRequest(1, [4])]);
        // The user moves to channel 2 while channel 1 is still loading, so the request for channel 2 waits in the queue.
        service.requestChannelMapTiles([tile(5)] as never, {frameInfo: {fileId: 1}, channel: 2, stokes: 0} as never, focus, 11, [2]);
        service.backendService.setChannels.mockClear();

        service.cancelChannelMapRequests(1);
        service.requestTiles([tile(6)] as never, 1, 2, 0, focus, 11);

        expect(service.backendService.addRequiredTiles).not.toHaveBeenCalled();
        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 2, 0, expect.objectContaining({tiles: [6]}));
    });

    test("closing a file clears its pending tiles and keeps those of file 10", () => {
        const service = CreateService();
        service.pendingRequests.set(
            "1_0_1",
            new Map([
                [4, true],
                [6, true]
            ])
        );
        service.pendingRequests.set("10_0_1", new Map([[5, true]]));
        service.pendingDecompressions.set("1_0_1", new Map());
        service.pendingDecompressions.set("10_0_1", new Map());

        service.normalViewPendingTiles.set(1, new Set(["4", "6"]));
        service.normalViewPendingTiles.set(10, new Set(["5"]));
        service.handleFileClosed(1);

        expect(service.getNormalViewRemainingTiles(1)).toBe(0);
        expect(service.getNormalViewRemainingTiles(10)).toBe(1);

        expect(service.pendingRequests.has("1_0_1")).toBe(false);
        expect(service.pendingRequests.get("10_0_1")?.size).toBe(1);
        expect(service.pendingDecompressions.has("1_0_1")).toBe(false);
        expect(service.pendingDecompressions.has("10_0_1")).toBe(true);
    });

    test("resets in-flight tile state for session resume", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.pendingRequests.set("1_0_1", new Map([[4, true]]));
        service.pendingDecompressions.set("1_0_1", new Map([[7, new Map([[4, 1]])]]));
        service.pendingRasterRequests.set(7, MakeRasterRequest([4]));
        service.rasterSyncStates.set(7, MakeRasterSync([4]));

        service.resetPendingRasterWork();

        expect(service.pendingRequests.size).toBe(0);
        expect(service.pendingDecompressions.size).toBe(0);
        expect(service.pendingRasterRequests.size).toBe(0);
        expect(service.rasterSyncStates.size).toBe(0);
    });

    test("accepts a reused request ID after connection loss", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tiles = [new TileCoordinate(0, 0, 0)];
        const focus = {x: 0, y: 0};
        service.requestTiles(tiles, 1, 1, 0, focus, 11, true);
        expect(service.pendingRasterRequests.has(1)).toBe(true);

        service.resetPendingRasterWork();
        service.backendService.setChannels.mockReturnValueOnce(1);
        service.requestTiles(tiles, 1, 2, 0, focus, 11, true);
        service.handleStreamSync({fileId: 1, channel: 2, stokes: 0, syncId: 7, animationId: 0, tileCount: 1}, 1);

        expect(service.rasterSyncStates.get(7)?.key).toBe("1_0_2");
        expect(service.pendingDecompressions.has("1_0_1")).toBe(false);
    });

    test("retires an in-flight animation sync on stop", () => {
        const service = CreateService();
        service.setAnimationEnabled(true);
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1});
        expect(service.rasterSyncStates.has(7)).toBe(true);

        service.setAnimationEnabled(false);

        expect(service.rasterSyncStates.size).toBe(0);
        expect(service.pendingDecompressions.size).toBe(0);
    });

    test("restarts the timeout when the user chooses to keep waiting", async () => {
        const service = CreateService();
        MockShowInteractiveAlert.mockResolvedValue(true);
        service.queueChannelMapRequests(1, [MakeRequest(1, [4]), MakeRequest(2, [5])]);

        rs.advanceTimersByTime(19_999);
        expect(MockShowInteractiveAlert).not.toHaveBeenCalled();
        rs.advanceTimersByTime(1);
        await rs.advanceTimersByTimeAsync(0);

        expect(MockShowInteractiveAlert).toHaveBeenCalledWith(expect.stringContaining("longer than 20 seconds"), "warning-sign");
        expect(GetChannelMapState(service)?.activeRequest).toBeDefined();
        expect(GetChannelMapState(service)?.queue.length).toBeGreaterThan(0);
        expect(GetChannelMapState(service)?.timeout).toBeDefined();

        rs.advanceTimersByTime(10_000);
        service.handleChannelMapFlowControl(1, Complete(1));
        rs.advanceTimersByTime(19_999);
        expect(MockShowInteractiveAlert).toHaveBeenCalledTimes(1);
        rs.advanceTimersByTime(1);
        await rs.advanceTimersByTimeAsync(0);
        expect(MockShowInteractiveAlert).toHaveBeenCalledTimes(2);
    });

    test("gives each request its own timeout even on a large page", async () => {
        const service = CreateService();
        MockShowInteractiveAlert.mockResolvedValue(false);
        service.queueChannelMapRequests(
            1,
            Array.from({length: 25}, (_, index) => MakeRequest(index + 1))
        );

        rs.advanceTimersByTime(15_000);
        service.handleChannelMapFlowControl(1, Complete(1));
        rs.advanceTimersByTime(19_999);
        expect(MockShowInteractiveAlert).not.toHaveBeenCalled();

        rs.advanceTimersByTime(1);
        await rs.advanceTimersByTimeAsync(0);

        expect(MockShowInteractiveAlert).toHaveBeenCalledWith(expect.stringContaining("longer than 20 seconds"), "warning-sign");
    });

    test("dismisses the timeout alert when its request finishes", async () => {
        const service = CreateService();
        let resolveDecision: (shouldKeepWaiting: boolean) => void;
        const timeoutAlert = new Promise<boolean>(resolve => (resolveDecision = resolve));
        MockShowInteractiveAlert.mockReturnValue(timeoutAlert);
        service.queueChannelMapRequests(1, [MakeRequest(1), MakeRequest(2)]);

        rs.advanceTimersByTime(20_000);
        service.handleChannelMapFlowControl(1, Complete(1));
        expect(MockShowInteractiveAlert).toHaveBeenCalledTimes(1);
        expect(MockDismissInteractiveAlert).toHaveBeenCalledWith(timeoutAlert);

        resolveDecision!(false);
        await rs.advanceTimersByTimeAsync(0);
    });

    test("clears the stalled request and restores the selected backend channels when the user stops waiting", async () => {
        const service = CreateService();
        MockShowInteractiveAlert.mockResolvedValue(false);
        service.fileStateMap.set(1, {channel: 7, stokes: 1});
        service.queueChannelMapRequests(1, [MakeRequest(1, [4]), MakeRequest(2, [5])]);

        rs.advanceTimersByTime(20_000);
        await Promise.resolve();

        expect(GetChannelMapState(service)?.activeRequest).toBeUndefined();
        expect(GetChannelMapState(service)).toBeUndefined();
        expect(service.pendingRequests.get("1_0_1")?.size ?? 0).toBe(0);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 7, 1, {});
    });

    test("ignores a timeout decision after the next request has started", async () => {
        const service = CreateService();
        let resolveDecision: (shouldKeepWaiting: boolean) => void;
        MockShowInteractiveAlert.mockReturnValue(new Promise(resolve => (resolveDecision = resolve)));
        service.queueChannelMapRequests(1, [MakeRequest(1), MakeRequest(2)]);

        rs.advanceTimersByTime(20_000);
        service.handleChannelMapFlowControl(1, Complete(1));
        resolveDecision!(false);
        await rs.advanceTimersByTimeAsync(0);

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        expect(GetChannelMapState(service)?.activeRequest?.channel).toBe(2);
        expect(GetChannelMapState(service)?.queue).toEqual([]);
    });

    test("retires synchronization state when cancelled", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.pendingDecompressions.set("1_0_1", new Map([[7, new Map()]]));
        service.pendingRasterRequests.set(7, MakeRasterRequest([4]));
        service.rasterSyncStates.set(7, {...MakeRasterSync([4]), isComplete: true});

        service.cancelChannelMapRequests(1);

        expect(service.pendingRasterRequests.has(7)).toBe(false);
        expect(service.pendingDecompressions.has("1_0_1")).toBe(false);
        expect(service.rasterSyncStates.has(7)).toBe(false);
    });

    test("discards decompression results that belong to a replaced request", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.pendingDecompressions.set("1_0_1", new Map([[-1, new Map([[4, 1]])]]));

        service.updateStream({fileId: 1, channel: 1, stokes: 0, data: new Float32Array([1]), width: 1, height: 1, encodedCoordinate: 4, syncId: -1, requestId: 0});

        expect(service.pendingDecompressions.get("1_0_1")?.get(-1)?.has(4)).toBe(true);
        expect(service.tileStream.next).not.toHaveBeenCalled();
    });

    test("caches a completed decompression from a previously selected Stokes value", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 1});
        service.pendingDecompressions.set("1_0_1", new Map([[-1, new Map([[4, 1]])]]));
        service.cachedTiles = {has: rs.fn(), setpop: rs.fn()};
        service.textureCoordinateQueue = [3];

        service.updateStream({fileId: 1, channel: 1, stokes: 0, data: new Float32Array([1]), width: 1, height: 1, encodedCoordinate: 4, syncId: -1, requestId: 1});

        expect(service.cachedTiles.setpop).toHaveBeenCalledWith("1_0_1_4", expect.objectContaining({data: new Float32Array([1])}));
        expect(service.tileStream.next).toHaveBeenCalledWith({tileCount: 1, fileId: 1, channel: 1, stokes: 0, animationId: 0});
    });

    test("tracks unique uncached tiles in the current channel-map viewport", () => {
        const service = CreateService();
        const tile = {layer: 0, encode: () => 4};
        service.cachedTiles.has.mockImplementation(key => key === "1_0_0_4");

        service.setChannelMapTargetTiles([tile], 1, 0, [0, 1, 2]);

        expect(service.channelMapPendingTiles).toEqual(new Set(["1_0_1_4", "1_0_2_4"]));
        expect(service.channelMapRemainingTiles).toBe(2);

        service.resolveChannelMapTile(1, 0, 1, 4);
        service.resolveChannelMapTile(1, 0, 1, 4);
        service.resolveChannelMapTile(1, 0, 3, 4);
        expect(service.channelMapPendingTileCount).toBe(1);

        service.resolveChannelMapTile(1, 0, 2, 4);
        expect(service.channelMapRemainingTiles).toBe(0);
    });

    test("retries tiles superseded on entry to channel-map mode", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tile = {x: 0, y: 0, layer: 0, encode: () => 4};
        const focus = {x: 0, y: 0};
        const frame = {frameInfo: {fileId: 1}, stokes: 0, channel: 1};

        service.requestTiles([tile] as never, 1, 1, 0, focus, 11, true);
        service.requestChannelMapTiles([tile] as never, frame as never, focus, 11, [1]);
        service.handleChannelMapFlowControl(2, Complete(1));

        expect(service.pendingRasterRequests.has(1)).toBe(false);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 1, 0, expect.objectContaining({tiles: [4]}), true, [1]);
    });

    test("cancels the previous file when switching the channel map", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tiles = [new TileCoordinate(0, 0, 0)];
        const focus = {x: 0, y: 0};
        const frame = (fileId: number) => ({frameInfo: {fileId}, stokes: 0, channel: 1}) as never;
        service.requestChannelMapTiles(tiles, frame(1), focus, 11, [1]);
        service.requestChannelMapTiles(tiles, frame(2), focus, 11, [1]);

        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.channelMapStates.has(1)).toBe(false);
        expect(service.backendService.setChannels.mock.calls.map(call => call[0])).toEqual([1, 2]);
        expect(service.channelMapRemainingTiles).toBe(1);
    });

    test("keeps channel-map progress when another file's queue is cleared", () => {
        const service = CreateService();
        service.setChannelMapTargetTiles([{layer: 0, encode: () => 4}], 1, 0, [1]);

        service.clearRequestQueue(2);

        expect(service.channelMapRemainingTiles).toBe(1);
    });

    test("closes a file without evicting tiles belonging to a file with the same ID prefix", () => {
        const service = CreateService();
        const cache = new LRUCache(Array, Array, 2);
        cache.set("1_0_1_0", {textureCoordinate: 0});
        cache.set("10_0_1_0", {textureCoordinate: 1});
        service.cachedTiles = cache as never;
        service.textureCoordinateQueue = [];
        service.clearGPUCache = TileService.prototype.clearGPUCache as never;
        service.queueChannelMapRequests(1, [MakeRequest(1, [0])]);
        const sync = {fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1};
        service.handleStreamSync(sync, 1);

        TileService.prototype.handleFileClosed.call(service as never, 1);
        service.handleStreamedTiles({...sync, compressionType: CARTA.CompressionType.NONE, tiles: [{x: 0, y: 0, layer: 0}]});
        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.getTile(1, 0, 1, 0)).toBeUndefined();
        expect(service.getTile(10, 0, 1, 0)?.textureCoordinate).toBe(1);
        expect(service.textureCoordinateQueue).toEqual([0]);
        expect(service.tileStream.next).not.toHaveBeenCalled();
        expect(service.channelMapStates.size).toBe(0);
    });

    test("drops late tiles without completing a newer normal selection", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tiles = [new TileCoordinate(0, 0, 0)];
        const focus = {x: 0, y: 0};
        service.requestTiles(tiles, 1, 2, 0, focus, 11, true);
        const sync = {fileId: 1, channel: 2, stokes: 0, syncId: 7, animationId: 0, tileCount: 1};
        service.handleStreamSync(sync, 1);
        service.requestTiles(tiles, 1, 3, 0, focus, 11, true);

        service.handleStreamedTiles({...sync, compressionType: CARTA.CompressionType.NONE, tiles: [{x: 0, y: 0, layer: 0}]});
        service.handleStreamSync({...sync, endSync: true}, 1);

        expect(service.getNormalViewRemainingTiles(1)).toBe(1);
        expect(service.cachedTiles.setpop).not.toHaveBeenCalled();
        expect(service.tileStream.next).not.toHaveBeenCalled();
    });

    test("ignores late raster sync messages for cancelled requests", () => {
        const service = CreateService();
        service.queueRasterRequest(101, MakeRasterRequest([4]));
        service.cancelChannelMapRequests(1);
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1}, 101);

        expect(service.rasterSyncStates.size).toBe(0);
        expect(service.pendingDecompressions.size).toBe(0);
    });

    test("completes a synchronized stream when no requested tiles succeed", () => {
        const service = CreateService();
        const tile = {layer: 0, encode: () => 4};
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.setChannelMapTargetTiles([tile], 1, 0, [1]);
        service.pendingRasterRequests.set(101, MakeRasterRequest([4]));

        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1, endSync: false}, 101);
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 0, endSync: true});

        expect(service.pendingDecompressions.has("1_0_1")).toBe(false);
        expect(service.rasterSyncStates.has(7)).toBe(false);
        expect(service.channelMapRemainingTiles).toBe(0);
        expect(service.tileStream.next).toHaveBeenCalledWith({tileCount: 0, fileId: 1, channel: 1, stokes: 0, animationId: 0});
    });

    test("keeps a newer overlapping request pending when an older sync completes", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.trackPendingRequests(1, 1, 0, [4]);
        service.queueRasterRequest(101, MakeRasterRequest([4]));
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1, endSync: false}, 101);

        service.trackPendingRequests(1, 1, 0, [4, 5]);
        service.queueRasterRequest(102, MakeRasterRequest([4, 5]));
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 8, animationId: 0, tileCount: 2, endSync: false}, 102);
        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 0, endSync: true});

        expect(Array.from(service.pendingRequests.get("1_0_1")?.keys() ?? [])).toEqual([4, 5]);
        expect(service.rasterSyncStates.get(8)?.pendingRequestTiles).toEqual(new Set([4, 5]));
    });

    test("binds a raster sync to the exact outbound request after pending tiles change", () => {
        const service = CreateService();
        service.trackPendingRequests(1, 1, 0, [4]);
        service.queueRasterRequest(102, MakeRasterRequest([4]));
        service.pendingRequests.set("1_0_1", new Map([[9, true]]));

        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1, endSync: false}, 102);

        expect(service.rasterSyncStates.get(7)?.requestedTiles).toEqual(new Set([4]));
        expect(service.rasterSyncStates.get(7)?.pendingRequestTiles).toEqual(new Set([4]));
    });

    test("consumes the matching pending request for a legacy sync event ID", () => {
        const service = CreateService();
        service.trackPendingRequests(1, 1, 0, [4]);
        service.queueRasterRequest(102, MakeRasterRequest([4]));

        service.handleStreamSync({fileId: 1, channel: 1, stokes: 0, syncId: 7, animationId: 0, tileCount: 1, endSync: false}, 0);

        expect(service.pendingRasterRequests.has(102)).toBe(false);
        expect(service.rasterSyncStates.get(7)?.requestedTiles).toEqual(new Set([4]));
    });

    test("completes overlapping synchronized viewports independently", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.cachedTiles = {has: rs.fn(), setpop: rs.fn()};
        service.textureCoordinateQueue = [1, 2];

        const oldSync = {...MakeRasterSync([4]), isComplete: true};
        oldSync.receivedTiles.set(4, {width: 1, height: 1, textureCoordinate: -1, data: new Float32Array([4])});
        const newSync = {...MakeRasterSync([5]), isComplete: true};
        newSync.receivedTiles.set(5, {width: 1, height: 1, textureCoordinate: -1, data: new Float32Array([5])});
        service.rasterSyncStates.set(7, oldSync);
        service.rasterSyncStates.set(8, newSync);
        service.pendingDecompressions.set(
            "1_0_1",
            new Map([
                [7, oldSync.pendingDecompressions],
                [8, newSync.pendingDecompressions]
            ])
        );

        service.completeSynchronisedTiles({fileId: 1, channel: 1, stokes: 0, syncId: 7});

        expect(service.rasterSyncStates.has(7)).toBe(false);
        expect(service.rasterSyncStates.has(8)).toBe(true);
        expect(service.tileStream.next).toHaveBeenLastCalledWith({tileCount: 1, fileId: 1, channel: 1, stokes: 0, animationId: 0});

        service.completeSynchronisedTiles({fileId: 1, channel: 1, stokes: 0, syncId: 8});

        expect(service.rasterSyncStates.has(8)).toBe(false);
        expect(service.cachedTiles.setpop).toHaveBeenCalledTimes(2);
        expect(service.tileStream.next).toHaveBeenLastCalledWith({tileCount: 1, fileId: 1, channel: 1, stokes: 0, animationId: 0});
    });

    test("keeps hidden-file caches when only the channel changes", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});

        service.updateHiddenFileChannels(1, 2, 0);

        expect(service.clearCompressedCache).not.toHaveBeenCalled();
        expect(service.clearGPUCache).not.toHaveBeenCalled();
        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 2, 0, {});
    });

    test("marks the channel change of an image whose contours the channel map shows", () => {
        const service = CreateService();
        service.fileStateMap.set(1, {channel: 1, stokes: 0});

        service.updateHiddenFileChannels(1, 2, 0, true);

        // The backend then sends no contours for the channel: the channel map requests them one channel at a time.
        expect(service.backendService.setChannels).toHaveBeenCalledWith(1, 2, 0, {}, true);
    });

    test("retries a pending tile when a hidden-file selection superseded its request", () => {
        const service = CreateService();
        service.getCompressedCache = rs.fn(() => new Map());
        const tile = {x: 0, y: 0, layer: 0, encode: () => 4};
        const focus = {x: 0, y: 0};
        service.requestTiles([tile] as never, 1, 1, 0, focus, 11, true);

        service.updateHiddenFileChannels(1, 1, 0);
        service.requestTiles([tile] as never, 1, 1, 0, focus, 11);

        expect(service.pendingRasterRequests.has(1)).toBe(false);
        expect(service.backendService.setChannels).toHaveBeenLastCalledWith(1, 1, 0, expect.objectContaining({tiles: [4]}));
    });

    test("does not duplicate the active channel when a Stokes transition occurs while another request is active", () => {
        const service = CreateService();
        service.getRequiredRequestTiles = rs.fn(() => []);
        const frame = {frameInfo: {fileId: 1}, stokes: 1, channel: 1};
        service.fileStateMap.set(1, {channel: 1, stokes: 0});
        service.queueChannelMapRequests(1, [MakeRequest(0, [4])]);

        service.requestChannelMapTiles([], frame as never, {x: 0, y: 0}, 11, [0, 1, 2]);
        expect((GetChannelMapState(service)?.queue as Array<{channel: number}>).map(request => request.channel)).toEqual([1]);

        service.handleChannelMapFlowControl(1, Complete(0));
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
        service.handleChannelMapFlowControl(2, Complete(1));
        expect(service.backendService.setChannels).toHaveBeenCalledTimes(2);
    });

    test("only publishes the latest animation frame per file when decode workers finish out of order", () => {
        const service = CreateService();
        service.backendService.animationId = 5;
        service.setAnimationEnabled(true);
        service.textureCoordinateQueue = [1, 2];

        for (const [syncId, channel] of [
            [7, 1],
            [8, 2]
        ]) {
            const sync = {fileId: 1, channel, stokes: 0, syncId, animationId: 5, tileCount: 1};
            service.handleStreamSync(sync);
            service.pendingDecompressions.get(`1_0_${channel}`)?.get(syncId)?.set(4, syncId);
            service.handleStreamSync({...sync, endSync: true});
        }

        const tile = {fileId: 1, stokes: 0, encodedCoordinate: 4, data: new Float32Array([4]), width: 1, height: 1};
        service.updateStream({...tile, channel: 2, syncId: 8, requestId: 8});
        service.updateStream({...tile, channel: 1, syncId: 7, requestId: 7});

        expect(service.rasterSyncStates.size).toBe(0);
        expect(service.tileStream.next.mock.calls).toEqual([[{tileCount: 1, fileId: 1, channel: 2, stokes: 0, animationId: 5}]]);
        expect(service.fileStateMap.get(1)).toEqual({channel: 2, stokes: 0});
    });

    test("abandons the sequence when sending fails", () => {
        const service = CreateService();
        service.backendService.setChannels.mockReturnValue(null);

        service.queueChannelMapRequests(1, [MakeRequest(1, [4]), MakeRequest(2, [5])]);
        service.handleChannelMapFlowControl(1, Complete(1));

        expect(service.backendService.setChannels).toHaveBeenCalledTimes(1);
        expect(service.pendingRequests.get("1_0_1")?.size ?? 0).toBe(0);
    });
});
