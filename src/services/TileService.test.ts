import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {LRUCache} from "mnemonist";

const {BACKEND} = rs.hoisted(() => {
    const rxjs = require("rxjs");
    return {
        BACKEND: {
            animationRequestId: undefined as number | undefined,
            connectionNumber: 2,
            rasterTileStream: new rxjs.Subject(),
            frameSyncStream: new rxjs.Subject(),
            planeHistogramStream: new rxjs.Subject(),
            sendFrameReceived: rs.fn(),
            setImageView: rs.fn(),
            setChannelMapView: rs.fn()
        }
    };
});

rs.mock("services", () => ({BackendService: {Instance: BACKEND}, TileWebGLService: {Instance: {gl: null}}}));
rs.mock("stores", () => ({PREVIEW_NO_VALUE: -3}));

import {TileCoordinate} from "models";
import {type FrameStore} from "stores/Frame";
import {type Pixels, PixelsOfImage} from "stores/Frame/ImagePixels/imagePixels";

import {type CompleteFrame} from "./PlaneFrames";
import {NO_CHANNEL, type RasterTile, TileService} from "./TileService";

/** The worker returns only these fields of a message (src/carta_wasm/zfpWorker.ts). */
function returnedArgsOf({width, subsetHeight, subsetLength, requestId, tileCoordinate, layer, fileId, channel, stokes, compression, connectionNumber}: any) {
    return {width, subsetHeight, subsetLength, requestId, tileCoordinate, layer, fileId, channel, stokes, compression, connectionNumber};
}

describe("TileService", () => {
    const fileId = 20;
    const [coarse, right, fine] = [new TileCoordinate(0, 0, 1), new TileCoordinate(1, 0, 1), new TileCoordinate(0, 0, 2)];
    const service = TileService.Instance;
    const internals = service as unknown as {cachedTiles: LRUCache<bigint, RasterTile>; lruCapacitySystem: number; textureCoordinateQueue: number[]; workers: Worker[]};
    const focusPoint = {x: 0, y: 0};
    const quality = 11;
    const codes = CARTA.ErrorCode;

    let nextRequest = 1;
    let nextFrame = 1;
    let shown: CompleteFrame[];
    let subscription: {unsubscribe: () => void};
    let decompressions: {coordinate: number; finish: (isFailed?: boolean) => void}[];

    /** The same content gives the same object. */
    let pixelsOfFile: PixelsOfImage;
    const pixelsAt = (time: number, min = 0) => pixelsOfFile.of({axisPositions: new Map([[4, time]]), masks: min ? [{stokes: 0, min, max: undefined, isInsideHidden: false}] : []});
    let pixels: Pixels;
    let shouldAskForQuartiles = false;
    const imageAt = (channel: number, stokes = 0, id = fileId) =>
        ({requested: {channel, stokes}, backendPixels: pixels, renderConfig: {shouldAskForQuartiles}, frameInfo: {fileId: id, fileInfoExtended: {stokes: 2}}}) as unknown as FrameStore;
    const view = (channel: number, tiles: TileCoordinate[], isNewPlane = false, stokes = 0) => {
        service.requestTiles(imageAt(channel, stokes), {tiles, focusPoint, quality}, isNewPlane);
        return nextRequest - 1;
    };
    /** The backend has confirmed a mask with this lower limit, or none for 0. */
    const mask = (min: number, requestId = nextRequest++) => {
        pixels = pixelsAt(0, min);
        service.changeMask(imageAt(0), requestId);
    };
    const planeMessage = (channel: number, stokes = 0, id = fileId): CARTA.ImagePlane.$Properties => ({fileId: id, channel, stokes: stokes > 12 ? {computed: stokes} : {index: stokes}});
    const start = (requestId: number, planes: CARTA.ImagePlane.$Properties[]) => {
        const frameId = nextFrame++;
        BACKEND.frameSyncStream.next({requestId, message: {frameId, planes: planes.map(plane => ({plane}))}});
        return (outcome?: CARTA.Outcome.$Properties) => {
            planes.forEach(plane => !outcome?.code && BACKEND.planeHistogramStream.next({frameId, plane, histogram: {bins: [plane.channel ?? 0]}}));
            BACKEND.frameSyncStream.next({requestId, message: {frameId, isEnd: true, planes: planes.map(plane => ({plane, outcome: outcome ?? {}}))}});
            return frameId;
        };
    };
    const receive = (channel: number, tile: TileCoordinate, {stokes = 0, isCompressed = false, precision = quality} = {}) =>
        BACKEND.rasterTileStream.next({
            plane: planeMessage(channel, stokes),
            compressionType: isCompressed ? CARTA.CompressionType.ZFP : CARTA.CompressionType.NONE,
            compressionQuality: precision,
            tiles: [{x: tile.x, y: tile.y, layer: tile.layer, width: 1, height: 1, imageData: new Uint8Array(4)}]
        });
    /** What the image view draws. */
    const drawn = (channel: number, tiles = [coarse, right, fine], stokes = 0) => tiles.filter(tile => service.getTile(tile.encode(), {fileId, channel, stokes}, true));
    const shownChannels = () => shown.map(({planes}) => planes.map(({channel}) => channel));
    const lastView = () => BACKEND.setImageView.mock.lastCall?.[0] as CARTA.SetImageView.$Properties;
    const codesOf = (...tiles: TileCoordinate[]) => tiles.map(tile => tile.encode());

    beforeEach(() => {
        internals.cachedTiles = new LRUCache<bigint, RasterTile>(BigInt64Array, ArrayBuffer, 16);
        internals.lruCapacitySystem = 16;
        internals.textureCoordinateQueue = Array.from({length: 16}, (_, i) => i);
        BACKEND.animationRequestId = undefined;
        BACKEND.connectionNumber = 2;
        BACKEND.sendFrameReceived.mockClear();
        for (const send of [BACKEND.setImageView, BACKEND.setChannelMapView]) {
            send.mockReset();
            send.mockImplementation(() => nextRequest++);
        }
        pixelsOfFile = new PixelsOfImage({} as FrameStore);
        pixels = pixelsAt(0);
        shouldAskForQuartiles = false;
        shown = [];
        subscription = service.frameStream.subscribe(({frame, showHeld}) => {
            shown.push(frame);
            showHeld();
        });
        decompressions = [];
        internals.workers.forEach(worker =>
            rs.spyOn(worker, "postMessage").mockImplementation((message: any) => {
                const [name, buffer, eventArgs] = message;
                decompressions.push({
                    coordinate: eventArgs.tileCoordinate,
                    finish: (isFailed = false) => worker.onmessage?.({data: [name, buffer, returnedArgsOf(eventArgs), isFailed]} as MessageEvent)
                });
            })
        );
    });

    afterEach(() => {
        subscription.unsubscribe();
        service.handleFileClosed(fileId);
        service.handleFileClosed(fileId + 1);
        service.forgetConnection();
        rs.restoreAllMocks();
    });

    describe("views of an image", () => {
        test("names the plane at first and for a new channel, and asks for the nearest tiles first", () => {
            view(0, [right, coarse]);
            expect(lastView()).toEqual({fileId, newPlane: planeMessage(0), newTiles: codesOf(coarse, right), visibleTiles: codesOf(right, coarse), compression: {type: CARTA.CompressionType.ZFP, quality}, needsQuartiles: false});
            expect(service.remainingTiles).toBe(2);

            view(0, [right, fine]);
            expect(lastView().newPlane).toBeUndefined();
            expect(lastView().newTiles).toEqual(codesOf(fine));

            view(1, [fine], true, 17);
            expect(lastView().newPlane).toEqual({fileId, channel: 1, stokes: {computed: 17}});
        });

        test("tiles that the user moved to do not show a new channel before its histogram is there", () => {
            start(view(0, [coarse]), [planeMessage(0)])();
            const end = start(view(1, [coarse], true), [planeMessage(1)]);
            receive(1, coarse);
            const contour = rs.fn();
            expect(service.holdUntilShown({fileId, channel: 1, stokes: 0}, contour)).toBe(true);
            // The frame of the view has the new tile, but not the histogram.
            const endOfView = start(view(1, [coarse, right]), [planeMessage(1)]);
            receive(1, right);
            endOfView();
            expect(drawn(1)).toEqual([]);
            expect([shownChannels(), contour.mock.calls.length]).toEqual([[[0], []], 0]);
            end();
            expect(shownChannels()).toEqual([[0], [], [1]]);
            expect(drawn(1)).toEqual([coarse, right]);
            expect(contour).toHaveBeenCalledTimes(1);
            expect(service.holdUntilShown({fileId, channel: 1, stokes: 0}, contour)).toBe(false);
        });

        test("asks for the quartiles of a new plane if the clip rule needs them, and not with more of its tiles", () => {
            view(0, [coarse]);
            expect(lastView().needsQuartiles).toBe(false);
            shouldAskForQuartiles = true;
            view(1, [coarse], true);
            expect(lastView().needsQuartiles).toBe(true);
            view(1, [coarse, right]);
            expect(lastView().needsQuartiles).toBe(false);
        });

        test("drops the contours of a channel that the image leaves before it is shown", () => {
            start(view(0, [coarse]), [planeMessage(0)])();
            view(1, [coarse], true);
            const contour = rs.fn();
            service.holdUntilShown({fileId, channel: 1, stokes: 0}, contour);
            start(view(2, [], true), [planeMessage(2)])();
            start(view(1, [], true), [planeMessage(1)])();
            expect(contour).not.toHaveBeenCalled();
        });

        test("asks for all pixels again after the file has changed", () => {
            start(view(0, [coarse]), [planeMessage(0)])();
            receive(0, coarse);
            expect(drawn(0)).toEqual([coarse]);
            pixelsOfFile = new PixelsOfImage({} as FrameStore);
            pixels = pixelsAt(0);
            const end = start(view(0, [coarse], true), [planeMessage(0)]);
            expect(lastView().newTiles).toEqual(codesOf(coarse));
            expect(drawn(0)).toEqual([]);
            receive(0, coarse);
            end();
            expect(drawn(0)).toEqual([coarse]);
        });

        test("asks for the same tiles after another mask, still shows its plane, and ignores the old pixels in a worker", () => {
            start(view(0, [coarse, right]), [planeMessage(0)])();
            receive(0, coarse);
            receive(0, right, {isCompressed: true});
            mask(0.5);
            decompressions[0].finish();
            expect(drawn(0)).toEqual([]);
            expect(service.isPlaneShown(fileId)).toBe(true);

            view(0, [coarse, right]);
            expect(lastView()).toMatchObject({newPlane: undefined, newTiles: codesOf(coarse, right)});
            // The histogram with the mask comes for another request, without tiles.
            const count = shown.length;
            start(999, [planeMessage(0)])();
            expect(shownChannels().slice(count)).toEqual([[0]]);
        });

        test.each([false, true])("shows the tiles of an earlier mask again without asking for them. They are compressed: %s", isCompressed => {
            start(view(0, [coarse]), [planeMessage(0)])();
            receive(0, coarse, {isCompressed});
            decompressions.at(-1)?.finish();
            mask(0.5);
            view(0, [coarse]);
            expect([drawn(0), lastView().newTiles]).toEqual([[], codesOf(coarse)]);
            receive(0, coarse, {isCompressed});
            decompressions.at(-1)?.finish();

            const calls = BACKEND.setImageView.mock.calls.length;
            mask(0);
            view(0, [coarse]);
            expect([drawn(0), BACKEND.setImageView.mock.calls.length]).toEqual([[coarse], calls]);
        });

        test("drops the tiles of old masks when the caches are full, in the memory and on the GPU", () => {
            const compressed = () => (service as unknown as {cacheMapCompressedTiles: Map<number, LRUCache<bigint, unknown>>}).cacheMapCompressedTiles.get(fileId)?.size ?? 0;
            start(view(0, [coarse]), [planeMessage(0)])();
            // Each cache has room for 16 tiles.
            for (let i = 1; i <= 40; i++) {
                mask(i);
                view(0, [coarse]);
                receive(0, coarse, {isCompressed: true});
                decompressions.at(-1)?.finish();
                expect(drawn(0)).toEqual([coarse]);
                expect([internals.cachedTiles.size, compressed()]).toEqual([Math.min(i, 16), Math.min(i, 16)]);
                // Each tile has its own place in the textures, and no place is lost.
                const places = [...internals.textureCoordinateQueue, ...Array.from(internals.cachedTiles.values(), tile => tile.textureCoordinate)];
                expect(places.toSorted((a = NaN, b = NaN) => a - b)).toEqual(Array.from({length: 16}, (_, place) => place));
            }
            // The newest ones are still here, and the first one is not.
            for (const [min, tiles] of [
                [30, []],
                [1, codesOf(coarse)]
            ] as const) {
                BACKEND.setImageView.mockClear();
                mask(min);
                view(0, [coarse]);
                expect(BACKEND.setImageView.mock.calls.flatMap(([{newTiles}]) => newTiles)).toEqual(tiles);
            }
        });

        test("keeps the tiles of each place on another axis, and shows a new place only when all of it is there", () => {
            const answer = (request: number, tiles: TileCoordinate[]) => {
                const end = start(request, [planeMessage(0)]);
                tiles.forEach(tile => receive(0, tile));
                return end();
            };
            pixels = pixelsAt(0);
            answer(view(0, [coarse, right]), [coarse, right]);
            expect(drawn(0)).toEqual([coarse, right]);

            // Also without being told that the plane is new
            pixels = pixelsAt(1);
            const request = view(0, [coarse, right]);
            expect(lastView()).toMatchObject({newPlane: planeMessage(0), newTiles: codesOf(coarse, right)});
            const end = start(request, [planeMessage(0)]);
            receive(0, coarse);
            expect(drawn(0)).toEqual([]);
            receive(0, right);
            expect(drawn(0)).toEqual([]);
            end();
            expect(drawn(0)).toEqual([coarse, right]);

            pixels = pixelsAt(0);
            const back = view(0, [coarse, right], true);
            expect(lastView()).toMatchObject({newPlane: planeMessage(0), newTiles: []});
            expect(service.remainingTiles).toBe(0);
            expect(drawn(0)).toEqual([]);
            answer(back, []);
            expect(drawn(0)).toEqual([coarse, right]);
        });

        test("ignores what is left of the old place: its frame, its contours and the tiles in a worker", () => {
            pixels = pixelsAt(0);
            const end = start(view(0, [coarse]), [planeMessage(0)]);
            receive(0, coarse, {isCompressed: true});
            const [old] = decompressions;
            const show = rs.fn();
            expect(service.holdUntilShown({fileId, channel: 0, stokes: 0}, show)).toBe(true);

            pixels = pixelsAt(1);
            const request = view(0, [coarse], true);
            old.finish();
            end();
            expect(drawn(0)).toEqual([]);
            start(request, [planeMessage(0)])();
            expect(service.remainingTiles).toBe(1);
            expect([drawn(0), show.mock.calls.length]).toEqual([[], 0]);
            expect(service.isPlaneShown(fileId)).toBe(true);
        });

        test("does not take a frame of another place for one of its own, when the image is back at the first place", () => {
            pixels = pixelsAt(0);
            start(view(0, []), [planeMessage(0)])();
            pixels = pixelsAt(1);
            const end = start(view(0, [coarse]), [planeMessage(0)]);
            receive(0, coarse, {isCompressed: true});
            // The histogram is that of the other place.
            const frameId = end();
            expect(shown).toHaveLength(1);

            pixels = pixelsAt(0);
            const request = view(0, []);
            expect(shown.slice(1).flatMap(({planes}) => planes.map(({failure}) => failure?.code))).toEqual([CARTA.ErrorCode.ERROR_CANCELLED]);
            // The backend waits for the answer.
            expect(BACKEND.sendFrameReceived).toHaveBeenLastCalledWith(frameId);
            start(request, [planeMessage(0)])();
            expect(shown.at(-1)?.planes[0].failure).toBeUndefined();
        });

        test("forgets the tiles that left the view, and tells the backend also without a new tile", () => {
            view(0, [coarse, right]);
            view(0, [coarse]);
            expect(lastView()).toMatchObject({newTiles: [], visibleTiles: codesOf(coarse)});
            expect(service.remainingTiles).toBe(1);

            const calls = BACKEND.setImageView.mock.calls.length;
            view(0, [coarse]);
            expect(BACKEND.setImageView).toHaveBeenCalledTimes(calls);

            view(0, [coarse, right]);
            expect(lastView().newTiles).toEqual(codesOf(right));
        });

        test("asks for the same tiles again when a request could not be sent", () => {
            BACKEND.setImageView.mockReturnValueOnce(false);
            view(0, [coarse]);
            expect(service.remainingTiles).toBe(0);
            view(0, [coarse]);
            expect(lastView()).toMatchObject({newPlane: planeMessage(0), newTiles: codesOf(coarse)});
        });

        test("draws a new channel only when its frame has ended and all of its tiles are decompressed", () => {
            const end = start(view(0, [coarse, right]), [planeMessage(0)]);
            receive(0, coarse);
            receive(0, right, {isCompressed: true});
            expect(drawn(0)).toEqual([]);
            end();
            expect([shown, drawn(0)]).toEqual([[], []]);

            decompressions[0].finish();
            expect(drawn(0)).toEqual([coarse, right]);
            expect(shown).toEqual([expect.objectContaining({planes: [{fileId, channel: 0, stokes: 0, pixels, histogram: {bins: [0]}}]})]);

            // More tiles of the same channel appear one by one.
            view(0, [coarse, right, fine]);
            receive(0, fine);
            expect(drawn(0)).toEqual([coarse, right, fine]);
        });

        test("keeps the tiles of the last channel that are on their way, and does not ask for them again", () => {
            const endOfFirst = start(view(0, [coarse, right]), [planeMessage(0)]);
            const second = view(1, [coarse], true);
            expect(service.remainingTiles).toBe(1);
            receive(0, coarse);
            endOfFirst({code: codes.ERROR_CANCELLED});
            expect(service.remainingTiles).toBe(1);
            receive(1, coarse);
            start(second, [planeMessage(1)])();
            expect(drawn(1)).toEqual([coarse]);

            view(0, [coarse, right], true);
            expect(lastView().newTiles).toEqual(codesOf(right));
        });

        test("the end of a dropped frame does not touch the tiles that a later request asks for", () => {
            const endOfFirst = start(view(0, [coarse]), [planeMessage(0)]);
            view(1, [], true);
            view(0, [coarse], true);
            endOfFirst({code: codes.ERROR_CANCELLED});
            expect(service.remainingTiles).toBe(1);
        });

        test("keeps the two Stokes of a channel apart", () => {
            const first = view(0, [coarse]);
            receive(0, coarse);
            start(first, [planeMessage(0)])();
            const second = view(0, [coarse], true, 1);
            expect(lastView().newTiles).toEqual(codesOf(coarse));
            receive(0, coarse, {stokes: 1});
            expect([drawn(0), drawn(0, undefined, 1)]).toEqual([[coarse], []]);
            start(second, [planeMessage(0, 1)])();
            expect(drawn(0, undefined, 1)).toEqual([coarse]);
        });

        test("shows a plane without pixels, says why, and does not ask for its tiles again", () => {
            const end = start(view(0, [coarse]), [planeMessage(0)]);
            const failure = {code: codes.ERROR_READ_FAILED, message: "The file is cut off"};
            end(failure);
            expect(shown[0].planes[0].failure).toMatchObject(failure);
            expect(service.remainingTiles).toBe(0);
            view(0, [coarse, right]);
            expect(lastView().newTiles).toEqual([]);

            view(0, [coarse], true);
            expect(lastView().newTiles).toEqual(codesOf(coarse));
        });

        test("ignores the tiles and frames of a closed image", () => {
            const end = start(view(0, [coarse]), [planeMessage(0)]);
            receive(0, coarse, {isCompressed: true});
            service.handleFileClosed(fileId);
            decompressions[0].finish();
            receive(0, coarse);
            end();
            expect([drawn(0), service.remainingTiles]).toEqual([[], 0]);
        });
    });

    describe("tiles that do not come", () => {
        test("are asked for again after another mask, because the backend has forgotten them", () => {
            start(view(0, [coarse, right]), [planeMessage(0)]);
            receive(0, coarse);
            mask(0.5);
            expect(service.remainingTiles).toBe(0);
            view(0, [coarse, right]);
            expect(lastView().newTiles).toEqual(codesOf(coarse, right));

            service.requestChannelMapTiles(imageAt(0), {tiles: [coarse], focusPoint, quality}, [4, 5]);
            mask(0.25);
            BACKEND.setChannelMapView.mockClear();
            service.requestChannelMapTiles(imageAt(0), {tiles: [coarse], focusPoint, quality}, [4, 5]);
            expect(BACKEND.setChannelMapView.mock.lastCall?.[0]).toMatchObject({newChannels: [4, 5], newTiles: codesOf(coarse)});
        });

        test("are only those of the requests before the new mask", () => {
            view(0, [coarse]);
            const maskRequest = nextRequest++;
            // The backend has the new mask already, but its answer is still on its way.
            const request = view(1, [coarse, right], true);
            mask(0.5, maskRequest);
            expect(service.remainingTiles).toBe(2);
            service.requestChannelMapTiles(imageAt(1), {tiles: [coarse, right], focusPoint, quality}, [1, 2]);
            expect(BACKEND.setChannelMapView.mock.calls.map(([{newChannels}]) => newChannels)).toEqual([[2]]);

            // Those that the first request does not bring are not waited for.
            start(request, [planeMessage(1)])({code: codes.ERROR_READ_FAILED, message: "Some tiles failed"});
            service.requestChannelMapTiles(imageAt(1), {tiles: [coarse, right], focusPoint, quality}, [1]);
            expect(service.remainingTiles).toBe(0);
        });

        test("are the only ones that are given up when a part of a plane failed", () => {
            const failure = {code: codes.ERROR_READ_FAILED, message: "Some tiles failed"};
            start(view(0, [coarse]), [planeMessage(0)])();
            receive(0, coarse);
            const end = start(view(0, [coarse, right]), [planeMessage(0)]);
            end(failure);
            expect(service.remainingTiles).toBe(0);
            view(0, [coarse, right, fine]);
            expect(lastView().newTiles).toEqual(codesOf(fine));
            // The user chooses the plane again.
            view(0, [coarse, right], true);
            expect(lastView().newTiles).toEqual(codesOf(right));
        });

        test("are not asked for any more when nothing of the plane can be read", () => {
            start(view(0, [coarse]), [planeMessage(0)])({code: codes.ERROR_READ_FAILED});
            const calls = BACKEND.setImageView.mock.calls.length;
            view(0, [coarse, right]);
            expect(BACKEND.setImageView.mock.calls.slice(calls).flatMap(([{newTiles}]) => newTiles)).toEqual([]);
        });
    });

    test("contours of a plane that the image has left are dropped", () => {
        start(view(0, [coarse]), [planeMessage(0)])();
        view(2, [coarse], true);
        const contour = rs.fn();
        // Of a channel that the user went past.
        expect(service.holdUntilShown({fileId, channel: 1, stokes: 0}, contour)).toBe(true);
        start(nextRequest - 1, [planeMessage(2)])();
        expect(contour).not.toHaveBeenCalled();
        expect(service.holdUntilShown({fileId, channel: 0, stokes: 0}, contour)).toBe(true);
        expect(contour).not.toHaveBeenCalled();
        expect(service.holdUntilShown({fileId, channel: 2, stokes: 0}, contour)).toBe(false);
    });

    describe("tiles that cannot be decompressed", () => {
        test("are asked for again, but not for ever", () => {
            const end = start(view(0, [coarse, right]), [planeMessage(0)]);
            receive(0, right);
            receive(0, coarse, {isCompressed: true});
            end();
            const error = rs.spyOn(console, "error").mockImplementation(() => {});
            decompressions[0].finish(true);
            // The rest of the channel does not wait for the tile.
            expect(drawn(0)).toEqual([right]);
            expect(lastView()).toMatchObject({newTiles: codesOf(coarse), visibleTiles: codesOf(coarse, right)});
            expect(service.remainingTiles).toBe(1);

            for (let i = 1; i <= 2; i++) {
                receive(0, coarse, {isCompressed: true});
                decompressions[i].finish(true);
            }
            expect(error).toHaveBeenCalledTimes(1);
            expect(service.remainingTiles).toBe(0);
            view(0, [coarse, right, fine]);
            expect(lastView().newTiles).toEqual(codesOf(fine));
        });

        test("are not asked for again when they left the view", () => {
            view(0, [coarse]);
            receive(0, coarse, {isCompressed: true});
            view(1, [coarse], true);
            const calls = BACKEND.setImageView.mock.calls.length;
            decompressions[0].finish(true);
            expect(BACKEND.setImageView).toHaveBeenCalledTimes(calls);
        });
    });

    describe("animations", () => {
        const animationRequest = 1000;
        const playedFrame = (channel: number, others: CARTA.ImagePlane.$Properties[] = []) => start(animationRequest, [planeMessage(channel), ...others]);

        beforeEach(() => {
            const first = view(0, [coarse]);
            receive(0, coarse);
            start(first, [planeMessage(0)])();
            shown = [];
            BACKEND.sendFrameReceived.mockClear();
            BACKEND.animationRequestId = animationRequest;
        });

        test("show their frames in order, and confirm each of them", () => {
            const ends = [playedFrame(1), playedFrame(2)];
            receive(1, coarse, {isCompressed: true});
            const first = ends[0]();
            receive(2, coarse);
            const second = ends[1]();
            expect(shownChannels()).toEqual([]);

            decompressions[0].finish();
            expect(shownChannels()).toEqual([[1], [2]]);
            expect(BACKEND.sendFrameReceived.mock.calls).toEqual([[first], [second]]);
            expect(drawn(2)).toEqual([coarse]);
        });

        test("show the same channel again in a loop", () => {
            for (const channel of [1, 2, 1]) {
                const end = playedFrame(channel);
                receive(channel, coarse);
                end();
            }
            expect(shownChannels()).toEqual([[1], [2], [1]]);
            expect(drawn(1)).toEqual([coarse]);
        });

        test("change all images of a frame together, also one without tiles", () => {
            service.requestTiles(imageAt(0, 0, fileId + 1), {tiles: [], focusPoint, quality});
            const end = playedFrame(1, [planeMessage(5, 0, fileId + 1)]);
            receive(1, coarse, {isCompressed: true});
            end();
            expect(shown).toEqual([]);
            decompressions[0].finish();
            expect(shownChannels()).toEqual([[1, 5]]);
        });

        test("hold the contours of a frame until it is shown", () => {
            const order: string[] = [];
            const contour = (name: string) => () => order.push(`${name} at ${shownChannels().join()}`);
            const frameId = nextFrame;
            const end = playedFrame(1);
            expect(service.holdForFrame(frameId, contour("contour"))).toBe(true);
            expect(order).toEqual([]);
            end();
            expect(order).toEqual(["contour at 1"]);
            // Without a frame, the caller shows it at once.
            expect(service.holdForFrame(frameId, contour("late"))).toBe(false);
            expect(service.holdForFrame(0, contour("still"))).toBe(false);
        });

        test("also confirm frames that were dropped, that have failed, and that come after the stop", () => {
            const ends = [playedFrame(1), playedFrame(2), playedFrame(3)];
            const ids = [ends[0]({code: codes.ERROR_READ_FAILED}), ends[1]({code: codes.ERROR_CANCELLED})];
            BACKEND.animationRequestId = undefined;
            view(1, [coarse], true);
            ids.push(ends[2]());
            expect(BACKEND.sendFrameReceived.mock.calls.flat()).toEqual(ids);
            // The late frame does not change what the image shows.
            receive(3, coarse);
            expect(drawn(1)).toEqual([]);
        });

        test("only tell the backend the tiles in view, and get better tiles after the stop", () => {
            service.setAnimationView(fileId, [right], 5);
            expect(lastView()).toEqual({fileId, visibleTiles: codesOf(right), compression: {type: CARTA.CompressionType.ZFP, quality: 5}});
            const end = playedFrame(1);
            receive(1, right, {isCompressed: true, precision: 5});
            decompressions[0].finish();
            end();

            BACKEND.animationRequestId = undefined;
            view(1, [right], true);
            expect(lastView().newTiles).toEqual(codesOf(right));
            // The coarse tile stays until the better one is here.
            expect(drawn(1)).toEqual([right]);
        });

        test("get better tiles after the stop, also while a worker still has the coarse ones", () => {
            const end = playedFrame(1);
            receive(1, right, {isCompressed: true, precision: 5});
            end();
            BACKEND.animationRequestId = undefined;
            const request = view(1, [right], true);
            expect(lastView().newTiles).toEqual(codesOf(right));
            const endOfView = start(request, [planeMessage(1)]);
            receive(1, right, {isCompressed: true});
            endOfView();
            const qualityOf = () => service.getTile(right.encode(), {fileId, channel: 1, stokes: 0}, true)?.quality;
            // The workers do not have to end in this order.
            decompressions[1].finish();
            expect(qualityOf()).toBe(quality);
            decompressions[0].finish();
            expect(qualityOf()).toBe(quality);
            view(1, [right], true);
            expect(lastView().newTiles).toEqual([]);
        });

        test("a coarse tile that comes late does not take the place of the better one that is on its way", () => {
            BACKEND.animationRequestId = undefined;
            view(1, [right], true);
            receive(1, right, {precision: 5, isCompressed: true});
            expect(service.remainingTiles).toBe(1);
            receive(1, right, {isCompressed: true});
            expect(service.remainingTiles).toBe(0);
        });

        test("go on when one of their images is closed", () => {
            const end = playedFrame(1, [planeMessage(5, 0, fileId + 1)]);
            receive(1, coarse);
            service.handleFileClosed(fileId + 1);
            end();
            expect(shown).toHaveLength(1);
        });
    });

    describe("channel maps", () => {
        const map = (channels: number[], tiles = [coarse, right], stokes = 0) => service.requestChannelMapTiles(imageAt(0, stokes), {tiles, focusPoint, quality}, channels);
        const mapViews = () => BACKEND.setChannelMapView.mock.calls.map(([message]) => message as CARTA.SetChannelMapView.$Properties);

        test("of an image without a plane come after the plane, so that the backend knows its Stokes", () => {
            service.forgetConnection();
            BACKEND.setImageView.mockClear();
            service.requestChannelMapTiles(imageAt(0, 1), {tiles: [coarse], focusPoint, quality}, [0, 1]);
            expect(lastView()).toMatchObject({newPlane: planeMessage(0, 1), newTiles: []});
            expect(BACKEND.setImageView.mock.results[0].value).toBeLessThan(BACKEND.setChannelMapView.mock.results.at(-1)!.value);
            expect(service.remainingTiles).toBe(2);
        });

        test("ask for the tiles that each channel misses", () => {
            view(0, []);
            map([0, 1, 2], [coarse]);
            expect(mapViews()).toEqual([{fileId, isShown: true, visibleChannels: [0, 1, 2], newChannels: [0, 1, 2], newTiles: codesOf(coarse), visibleTiles: codesOf(coarse), compression: {type: CARTA.CompressionType.ZFP, quality}}]);
            receive(1, coarse);
            expect(drawn(1)).toEqual([coarse]);

            BACKEND.setChannelMapView.mockClear();
            receive(0, right);
            map([0, 1, 2, 3]);
            expect(mapViews().map(({newChannels, newTiles}) => [newChannels, newTiles])).toEqual([
                [[1, 2], codesOf(right)],
                [[3], codesOf(coarse, right)]
            ]);
            expect(service.remainingTiles).toBe(6);
        });

        test("ask only for every nth channel, and keep the tiles of the channels that another step shows too", () => {
            view(0, []);
            map([0, 3], [coarse]);
            expect(mapViews()).toEqual([expect.objectContaining({visibleChannels: [0, 3], newChannels: [0, 3], newTiles: codesOf(coarse)})]);
            expect(service.remainingTiles).toBe(2);
            receive(0, coarse);
            receive(3, coarse);

            BACKEND.setChannelMapView.mockClear();
            map([0, 2, 4], [coarse]);
            expect(mapViews()).toEqual([expect.objectContaining({visibleChannels: [0, 2, 4], newChannels: [2, 4]})]);
            expect(service.remainingTiles).toBe(2);
            // Channel 3 is between the steps.
            map([0, 4], [coarse]);
            expect(service.remainingTiles).toBe(1);
        });

        test("can have any channels, two panels with the same one, and panels without a channel", () => {
            view(0, []);
            map([5, 5, NO_CHANNEL, 8], [coarse]);
            expect(mapViews()).toEqual([expect.objectContaining({visibleChannels: [5, 5, -1, 8], newChannels: [5, 8]})]);
            expect(service.remainingTiles).toBe(2);
            receive(5, coarse);
            expect([drawn(5), drawn(8)]).toEqual([[coarse], []]);

            // The same channels in other panels are another view.
            map([5, NO_CHANNEL, 5, 8], [coarse]);
            expect(mapViews()).toHaveLength(2);
            expect(mapViews()[1]).not.toHaveProperty("newChannels");
        });

        test("of several images are apart, until one of them is hidden", () => {
            const other = imageAt(0, 0, fileId + 1);
            view(0, []);
            map([0, 1], [coarse]);
            service.requestChannelMapTiles(other, {tiles: [coarse], focusPoint, quality}, [3, NO_CHANNEL]);
            expect([fileId, fileId + 1].map(id => service.isChannelMapShown(id))).toEqual([true, true]);
            expect(service.remainingTiles).toBe(3);

            BACKEND.setChannelMapView.mockClear();
            service.hideChannelMap([fileId + 1]);
            expect(mapViews()).toEqual([{fileId, isShown: false}]);
            expect(service.remainingTiles).toBe(1);
            service.handleFileClosed(fileId + 1);
            expect(service.isChannelMapShown(fileId + 1)).toBe(false);
            expect(service.remainingTiles).toBe(0);
        });

        test("name the channels whose lines are missing, once, in a view with all tiles that are asked for", () => {
            view(0, []);
            service.requestChannelMapTiles(imageAt(0), {tiles: [coarse], focusPoint, quality}, [0, 1], {contours: [0, 1], vectors: [1]});
            expect(mapViews().map(({newTiles, newContourChannels, newVectorChannels}) => [newTiles, newContourChannels, newVectorChannels])).toEqual([
                [codesOf(coarse), undefined, undefined],
                [undefined, [0, 1], [1]]
            ]);
            map([0, 1], [coarse]);
            expect(mapViews()).toHaveLength(2);
        });

        test("confirm a frame of lines, which shows no plane and does not mark a plane as unreadable", () => {
            view(0, []);
            map([0, 1], [coarse]);
            shown = [];
            const planes = [{plane: planeMessage(1), content: CARTA.FrameContent.FRAME_CONTENT_VECTORS, outcome: {code: codes.ERROR_INVALID_REQUEST}}];
            for (const isEnd of [false, true]) {
                BACKEND.frameSyncStream.next({requestId: nextRequest - 1, message: {frameId: 900, isEnd, planes}});
            }
            expect(BACKEND.sendFrameReceived).toHaveBeenLastCalledWith(900);
            expect(shown).toEqual([]);
            // The tiles of the channel are still owed.
            expect(service.remainingTiles).toBe(2);
        });

        test("forget what is not in view, and tell the backend also without a new tile", () => {
            view(0, []);
            map([0, 1, 2, 3]);
            BACKEND.setChannelMapView.mockClear();
            map([1, 2], [coarse]);
            expect(mapViews()).toEqual([expect.objectContaining({visibleChannels: [1, 2], visibleTiles: codesOf(coarse)})]);
            expect(service.remainingTiles).toBe(2);
            map([1, 2], [coarse]);
            expect(mapViews()).toHaveLength(1);
        });

        test("keep their tiles when the image goes to another channel, and lose them with another Stokes", () => {
            view(0, []);
            map([0, 1], [coarse]);
            view(1, [], true);
            expect(service.remainingTiles).toBe(2);
            view(1, [], true, 1);
            map([0, 1], [coarse], 1);
            expect(service.remainingTiles).toBe(2);
            receive(0, coarse);
            expect(service.remainingTiles).toBe(2);
            receive(0, coarse, {stokes: 1});
            expect(service.remainingTiles).toBe(1);
        });

        test("confirm their frames also after they are closed, and wait for nothing then", () => {
            view(0, []);
            map([0, 1], [coarse]);
            const end = start(nextRequest - 1, [planeMessage(1)]);
            service.hideChannelMap();
            expect(mapViews().at(-1)).toEqual({fileId, isShown: false});
            expect(service.remainingTiles).toBe(0);
            receive(1, coarse);
            const frameId = end({code: codes.ERROR_CANCELLED});
            expect(BACKEND.sendFrameReceived).toHaveBeenLastCalledWith(frameId);
            // The tile that was on its way is used when the image goes there.
            view(1, [coarse], true);
            expect(lastView().newTiles).toEqual([]);
        });
    });

    test("a new connection waits for nothing of the old one, and names the planes again", () => {
        const end = start(view(0, [coarse, right]), [planeMessage(0)]);
        receive(0, coarse, {isCompressed: true});
        service.forgetConnection();
        BACKEND.connectionNumber = 3;
        expect(service.remainingTiles).toBe(0);
        // A worker finishes late.
        decompressions[0].finish();
        end();
        expect(drawn(0)).toEqual([]);

        expect(service.hasPlane(fileId)).toBe(false);
        view(0, [coarse, right]);
        expect(lastView().newPlane).toEqual(planeMessage(0));
        expect(lastView().newTiles).toEqual(codesOf(right));
    });
});

describe("TileService previews of PV images", () => {
    const service = TileService.Instance;
    const worker = (service as unknown as {workers: Worker[]}).workers[0];
    const finish = (requestId: number, value: number) => worker.onmessage?.({data: ["preview decompress", new Float32Array([value, 9]).buffer, {requestId, width: 1, subsetHeight: 1}]} as MessageEvent);

    test("takes pixels that are not compressed, with the value of the shaders for NaN", async () => {
        // The bytes of a message do not start at a multiple of 4.
        const bytes = new Uint8Array(1 + 8);
        bytes.set(new Uint8Array(new Float32Array([1.5, NaN]).buffer), 1);
        const pixels = await service.decompressPreview({pixels: {imageData: bytes.subarray(1), width: 2, height: 1}, compressionType: CARTA.CompressionType.NONE});
        expect(Array.from(pixels!)).toEqual([1.5, -3]);
    });

    test("fails for pixels that a worker cannot read", async () => {
        const postMessage = rs.spyOn(worker, "postMessage").mockImplementation(() => {});
        const request = service.decompressPreview({pixels: {imageData: new Uint8Array(3), width: 1, height: 1}, compressionType: CARTA.CompressionType.ZFP, compressionQuality: 11});
        const {requestId} = (postMessage.mock.calls[0][0] as unknown as [string, ArrayBuffer, {requestId: number}])[2];
        postMessage.mockRestore();
        worker.onmessage?.({data: ["preview decompress", new ArrayBuffer(4), {requestId, width: 1, subsetHeight: 1}, true]} as MessageEvent);
        await expect(request).rejects.toThrow("could not be decompressed");
    });

    test("gives each request its own pixels, and none after the connection ends", async () => {
        const postMessage = rs.spyOn(worker, "postMessage").mockImplementation(() => {});
        const preview = {pixels: {imageData: new Uint8Array(3), nanEncodings: new Uint8Array(4), width: 1, height: 1}, compressionType: CARTA.CompressionType.ZFP, compressionQuality: 11};
        const requests = [service.decompressPreview(preview), service.decompressPreview(preview), service.decompressPreview(preview)];
        const ids = postMessage.mock.calls.map(([message]) => (message as unknown as [string, ArrayBuffer, {requestId: number}])[2].requestId);
        postMessage.mockRestore();

        finish(ids[1], 2);
        finish(ids[0], 1);
        expect([await requests[0], await requests[1]].map(pixels => Array.from(pixels!))).toEqual([[1], [2]]);

        service.forgetConnection();
        await expect(requests[2]).resolves.toBeUndefined();
        // The worker finishes late.
        finish(ids[2], 3);
    });
});
