// The stores come first, because of circular imports.
// eslint-disable-next-line simple-import-sort/imports
import "stores";
import {CARTA} from "carta-protobuf";
import type {ChildProcess} from "node:child_process";

import {TileCoordinate} from "models";

import {randomNumbers, SimulatedServer, SimulatedSocket, SimulatedValues} from "./SimulatedBackend.fixture";

/**
 * The simulated backend of the other tests has to answer as the real one does: the same kinds of messages, for the same planes, in the same order.
 * Each conversation below has the answers of carta-engine. The simulated backend always has to give them. The real one gives them too with
 * `CARTA_ENGINE=<path of carta_backend> CARTA_ENGINE_PORT=3180 npm test -- src/services/SimulatedBackend.contract.test.ts`.
 *
 * Tiles, histograms and contours of one frame come in any order, so they are sorted. Answers to different requests are only compared where the
 * order is fixed: the frames of an image, and everything after an answer that says that the pixels have changed.
 */
const {CARTA_ENGINE: ENGINE, CARTA_ENGINE_PORT: PORT = "3180"} = process.env;
const SHAPE = {width: 512, height: 512, depth: 4, stokes: 2, times: 3};
const TIME_AXIS = 4;
/** So long without a message means that the real backend has nothing to do any more. */
const QUIET_MS = 400;

const EVENTS = CARTA.EventType;
const TILES = [TileCoordinate.encode(0, 0, 1), TileCoordinate.encode(1, 1, 1)];
const COMPRESSION = {type: CARTA.CompressionType.ZFP, quality: 11};

/** A connection to one of the two backends */
interface Peer {
    send(type: CARTA.EventType, requestId: number, payload: Uint8Array): void;
    waitUntilQuiet(): Promise<void>;
    close(): void;
}

interface Received {
    type: CARTA.EventType;
    requestId: number;
    payload: Uint8Array;
}

const Wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function messageOf(type: CARTA.EventType, requestId: number, payload: Uint8Array): Uint8Array {
    const data = new Uint8Array(8 + payload.length);
    new Uint16Array(data.buffer, 0, 2).set([type, 100]);
    new Uint32Array(data.buffer, 4, 1).set([requestId]);
    data.set(payload, 8);
    return data;
}

function receivedOf(data: ArrayBuffer): Received {
    // The arrays of the browser of the tests are of another realm.
    const bytes = new Uint8Array(new Uint8Array(data));
    return {type: new Uint16Array(bytes.buffer, 0, 1)[0], requestId: new Uint32Array(bytes.buffer, 4, 1)[0], payload: bytes.slice(8)};
}

async function connectToSimulation(seed: number, onMessage: (message: Received) => void): Promise<Peer & {server: SimulatedServer}> {
    const server = new SimulatedServer({random: randomNumbers(seed), values: new SimulatedValues(), shape: SHAPE, failureRate: 0, fileVersion: 1});
    SimulatedSocket.server = server;
    const socket = new SimulatedSocket();
    socket.onmessage = ({data}) => onMessage(receivedOf(data));
    await new Promise<void>(resolve => (socket.onopen = resolve));
    return {
        server,
        send: (type, requestId, payload) => socket.send(messageOf(type, requestId, payload)),
        waitUntilQuiet: async () => {
            do {
                await Wait(30);
            } while (!server.isQuiet);
        },
        close: () => server.stop()
    };
}

/** The `WebSocket` of Node does not work with the events of jsdom, so it runs in a thread of its own. */
const SOCKET_THREAD = `
    const {parentPort, workerData} = require("node:worker_threads");
    const socket = new WebSocket(workerData);
    socket.binaryType = "arraybuffer";
    socket.onopen = () => parentPort.postMessage("open");
    socket.onmessage = ({data}) => parentPort.postMessage(data);
    parentPort.on("message", data => socket.send(data));
`;

async function connectToEngine(onMessage: (message: Received) => void): Promise<Peer> {
    const threads = await import("node:worker_threads");
    const thread = new threads.Worker(SOCKET_THREAD, {eval: true, workerData: `ws://127.0.0.1:${PORT}`});
    let last = performance.now();
    await new Promise<void>((resolve, reject) => {
        thread.on("error", reject);
        thread.on("message", data => {
            last = performance.now();
            if (data === "open") {
                resolve();
            } else {
                onMessage(receivedOf(data));
            }
        });
    });
    return {
        send: (type, requestId, payload) => {
            last = performance.now();
            thread.postMessage(messageOf(type, requestId, payload));
        },
        waitUntilQuiet: async () => {
            while (performance.now() - last < QUIET_MS) {
                await Wait(20);
            }
        },
        close: () => void thread.terminate()
    };
}

/** Writes a cube with the axes RA, DEC, FREQ, STOKES and TIME. Its values depend on all of them, and have contours. */
async function writeCube(path: string, offsetOfValues = 0) {
    const fs = await import("node:fs");
    const {width, height, depth, stokes, times} = SHAPE;
    const axes = [
        ["RA---SIN", "deg", width, 40, -1 / 3600, width / 2],
        ["DEC--SIN", "deg", height, 30, 1 / 3600, height / 2],
        ["FREQ", "Hz", depth, 1e9, 1e6, 1],
        ["STOKES", "", stokes, 1, 1, 1],
        ["TIME", "s", times, 0, 10, 1]
    ] as const;
    const cards = [
        "SIMPLE  =                    T",
        "BITPIX  =                  -32",
        `NAXIS   = ${String(axes.length).padStart(20)}`,
        ...axes.map(([, , length], i) => `NAXIS${i + 1}  = ${String(length).padStart(20)}`),
        ...axes.flatMap(([type, unit, , value, step, pixel], i) => [`CTYPE${i + 1}  = '${type.padEnd(8)}'`, `CUNIT${i + 1}  = '${unit.padEnd(8)}'`, `CRVAL${i + 1}  = ${value}`, `CDELT${i + 1}  = ${step}`, `CRPIX${i + 1}  = ${pixel}`]),
        "BUNIT   = 'Jy/beam '",
        "BMAJ    = 0.001",
        "BMIN    = 0.001",
        "BPA     = 0.0",
        "END"
    ];
    const header = cards.map(card => card.padEnd(80)).join("");
    const planeCount = depth * stokes * times;
    const data = Buffer.alloc(Math.ceil((width * height * planeCount * 4) / 2880) * 2880);
    for (let plane = 0, offset = 0; plane < planeCount; plane++) {
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++, offset += 4) {
                data.writeFloatBE(10 * Math.exp(-((x - 256) ** 2 + (y - 256) ** 2) / 5000) + 0.1 * plane + 0.01 * ((x * 7 + y * 13) % 5) + offsetOfValues, offset);
            }
        }
    }
    fs.writeFileSync(path, Buffer.concat([Buffer.from(header.padEnd(Math.ceil(header.length / 2880) * 2880)), data]));
}

const PlaneText = (plane: CARTA.ImagePlane.$Properties | null | undefined) => `${plane?.fileId ?? 0}:${plane?.channel ?? 0}/${plane?.stokes?.index ?? 0}`;
const OutcomeText = (outcome: CARTA.Outcome.$Properties | null | undefined) => (outcome?.code ? ` ${CARTA.ErrorCode[outcome.code]}` : "");

/** What matters of a message, as a text. Undefined for one that only says how far something is. */
function textOf({type, payload}: Received): string | undefined {
    switch (type) {
        case EVENTS.REGISTER_VIEWER_ACK:
        case EVENTS.PROGRESS:
            return undefined;
        case EVENTS.OPEN_FILE_ACK: {
            const {fileId, outcome} = CARTA.OpenFileAck.decode(payload);
            return `opened ${fileId}${OutcomeText(outcome)}`;
        }
        case EVENTS.SET_IMAGE_MASK_ACK:
            return `mask${OutcomeText(CARTA.SetImageMaskAck.decode(payload).outcome)}`;
        case EVENTS.SET_AXIS_POSITIONS_ACK:
            return `place${OutcomeText(CARTA.SetAxisPositionsAck.decode(payload).outcome)}`;
        case EVENTS.START_ANIMATION_ACK:
            return "animation";
        case EVENTS.FRAME_SYNC: {
            const {planes, isEnd} = CARTA.FrameSync.decode(payload);
            return `${isEnd ? "end" : "start"} ${planes.map(({plane, tileCount, outcome}) => `${PlaneText(plane)} with ${tileCount ?? 0}${OutcomeText(outcome)}`).join(" and ")}`;
        }
        case EVENTS.RASTER_TILE_DATA: {
            const {plane, tiles} = CARTA.RasterTileData.decode(payload);
            return `tile ${PlaneText(plane)}${tiles.length === 1 ? "" : ` times ${tiles.length}`}`;
        }
        case EVENTS.PLANE_HISTOGRAM:
            return `histogram ${PlaneText(CARTA.PlaneHistogram.decode(payload).plane)}`;
        case EVENTS.REGION_ANALYSIS_DATA: {
            const {plane, outcome, progress, statistics, histogram} = CARTA.RegionAnalysisData.decode(payload);
            return progress < 1 ? undefined : `${statistics ? "statistics" : histogram ? "region histogram" : "analysis"} ${PlaneText(plane)}${OutcomeText(outcome)}`;
        }
        case EVENTS.CONTOUR_IMAGE_DATA: {
            const {contourSets} = CARTA.ContourImageData.decode(payload);
            const lasts = contourSets.filter(({part}) => part?.isLast);
            return lasts.map(({level, part}) => `contours ${level} ${PlaneText(part?.plane)}${part?.frameId ? " of its frame" : ""}${OutcomeText(part?.outcome)}`).join(" and ");
        }
        case EVENTS.ERROR_DATA:
            return `error ${CARTA.ErrorData.decode(payload).tags.join()}`;
        default:
            return CARTA.EventType[type];
    }
}

/**
 * Brings the messages of each request together, in the order of their first messages. Between the start and the end of a frame, and between two other
 * messages with a fixed order, the rest is sorted.
 */
function summaryOf(received: Received[]): string[] {
    const isFixed = (text: string) => /^(start|end|opened|mask|place|animation|error)/.test(text);
    const byRequest = new Map<number, string[]>();
    for (const message of received) {
        const text = textOf(message);
        if (text) {
            byRequest.set(message.requestId, [...(byRequest.get(message.requestId) ?? []), text]);
        }
    }
    return Array.from(byRequest, ([requestId, texts]) => {
        const parts: string[] = [];
        let loose: string[] = [];
        const flush = () => {
            parts.push(...loose.sort());
            loose = [];
        };
        for (const text of texts) {
            if (isFixed(text)) {
                flush();
                parts.push(text);
            } else {
                loose.push(text);
            }
        }
        flush();
        return `${requestId}: ${parts.join(", ")}`;
    });
}

/** The messages of a client. Each returns the ID of its request. */
class Client {
    private lastId = 1;
    received: Received[] = [];
    peer: Peer;

    readonly note = (message: Received) => this.received.push(message);

    private send(type: CARTA.EventType, payload: {finish: () => Uint8Array}): number {
        const id = this.lastId++;
        this.peer.send(type, id, payload.finish());
        return id;
    }

    register = () => this.send(EVENTS.REGISTER_VIEWER, CARTA.RegisterViewer.encode({sessionId: 0}));
    open = (fileId: number, axes?: CARTA.ImageAxesSelection.$Properties) => this.send(EVENTS.OPEN_FILE, CARTA.OpenFile.encode({fileId, directory: "", file: "cube.fits", hdu: "", axes}));
    close = (fileId: number) => this.send(EVENTS.CLOSE_FILE, CARTA.CloseFile.encode({fileId}));
    view = (fileId: number, channel: number | undefined, newTiles = TILES, visibleTiles = newTiles, stokes = 0) =>
        this.send(EVENTS.SET_IMAGE_VIEW, CARTA.SetImageView.encode({fileId, ...(channel === undefined ? {} : {newPlane: {fileId, channel, stokes: {index: stokes}}}), newTiles, visibleTiles, compression: COMPRESSION}));
    mask = (fileId: number, min: number) => this.send(EVENTS.SET_IMAGE_MASK, CARTA.SetImageMask.encode({fileId, ranges: [{stokes: {index: 0}, min}]}));
    place = (fileId: number, index: number) => this.send(EVENTS.SET_AXIS_POSITIONS, CARTA.SetAxisPositions.encode({fileId, positions: [{axis: TIME_AXIS, index}]}));
    contours = (fileId: number, levels: number[]) =>
        this.send(
            EVENTS.SET_CONTOUR_PARAMETERS,
            CARTA.SetContourParameters.encode(
                levels.length
                    ? {fileId, referenceFileId: fileId, levels, imageBounds: {xMin: 0, xMax: SHAPE.width, yMin: 0, yMax: SHAPE.height}, smoothingFactor: 1, decimationFactor: 4, compressionLevel: 1, contourChunkSize: 100000}
                    : {fileId, referenceFileId: fileId}
            )
        );
    statistics = (fileId: number, channel: number, isLive: boolean) =>
        this.send(EVENTS.REGION_ANALYSIS, CARTA.RegionAnalysis.encode({analysisId: 1, plane: {fileId, channel, stokes: {index: 0}}, isLive, isFollowingStokes: isLive, statistics: {}}));
    cancel = (requestId: number) => this.send(EVENTS.CANCEL_REQUEST, CARTA.CancelRequest.encode({requestId}));
    map = (fileId: number, channels: number[], newChannels = channels, isShown = true) =>
        this.send(EVENTS.SET_CHANNEL_MAP_VIEW, CARTA.SetChannelMapView.encode({fileId, isShown, visibleChannels: channels, newChannels, newTiles: TILES, visibleTiles: TILES, compression: COMPRESSION}));

    /** Plays the channels again and again, and confirms each frame as the frontend does. */
    play = (fileId: number, matchedFrames: Record<number, number[]> = {}) =>
        this.send(
            EVENTS.START_ANIMATION,
            CARTA.StartAnimation.encode({
                fileId,
                firstFrame: {channel: 0, stokes: 0},
                startFrame: {channel: 1, stokes: 0},
                lastFrame: {channel: SHAPE.depth - 1, stokes: 0},
                deltaFrame: {channel: 1, stokes: 0},
                frameRate: 20,
                looping: true,
                matchedFrames: Object.fromEntries(Object.entries(matchedFrames).map(([id, frameNumbers]) => [id, {frameNumbers}])),
                visibleTiles: TILES,
                compression: COMPRESSION
            })
        );
    stop = (fileId: number) => this.send(EVENTS.STOP_ANIMATION, CARTA.StopAnimation.encode({fileId, endFrame: {channel: 0, stokes: 0}}));
    confirm = (frameId: number) => this.send(EVENTS.FRAME_RECEIVED, CARTA.FrameReceived.encode({frameId}));

    /** Takes what has arrived since the last call. */
    async answers(): Promise<string[]> {
        await this.peer.waitUntilQuiet();
        const summary = summaryOf(this.received);
        this.received = [];
        return summary;
    }
}

/** What the client sends, and the answers to each step. All messages of a step are sent at once. */
type Conversation = [step: (client: Client) => unknown, answers: string[]][];

const CONVERSATIONS: Record<string, Conversation> = {
    "a plane, more tiles, another plane and the same one again": [
        [client => client.view(0, 0), ["3: start 0:0/0 with 2, histogram 0:0/0, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2"]],
        [client => client.view(0, undefined, [TileCoordinate.encode(0, 1, 1)], [...TILES, TileCoordinate.encode(0, 1, 1)]), ["4: start 0:0/0 with 1, tile 0:0/0, end 0:0/0 with 1"]],
        [client => client.view(0, 2), ["5: start 0:2/0 with 2, histogram 0:2/0, tile 0:2/0, tile 0:2/0, end 0:2/0 with 2"]],
        [client => client.view(0, 2), ["6: start 0:2/0 with 2, histogram 0:2/0, tile 0:2/0, tile 0:2/0, end 0:2/0 with 2"]],
        [client => client.view(0, 1, []), ["7: start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0"]],
        [client => client.view(0, 1, TILES, TILES, 1), ["8: start 0:1/1 with 2, histogram 0:1/1, tile 0:1/1, tile 0:1/1, end 0:1/1 with 2"]]
    ],
    "another mask and another place": [
        [client => client.view(0, 1), ["3: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]],
        [client => client.mask(0, 2), ["4: mask, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0"]],
        [client => client.view(0, undefined), ["5: start 0:1/0 with 2, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]],
        [client => client.place(0, 2), ["6: place, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0"]],
        [client => client.view(0, 1), ["7: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]],
        [
            client => [client.place(0, 1), client.view(0, 2)],
            [expect.stringMatching(/^8: place, start 0:1\/0 with 0, (histogram 0:1\/0, end 0:1\/0 with 0|end 0:1\/0 with 0 ERROR_CANCELLED)$/), "9: start 0:2/0 with 2, histogram 0:2/0, tile 0:2/0, tile 0:2/0, end 0:2/0 with 2"]
        ]
    ],
    "statistics that follow the image, and statistics that are asked for once": [
        [client => client.view(0, 0), ["3: start 0:0/0 with 2, histogram 0:0/0, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2"]],
        [client => client.statistics(0, 0, true), ["4: statistics 0:0/0"]],
        [client => client.view(0, 1), ["5: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2", "4: statistics 0:1/0"]],
        [client => client.mask(0, 1), ["6: mask, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0", "4: statistics 0:1/0"]],
        [client => client.place(0, 1), ["7: place, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0", "4: statistics 0:1/0"]],
        [client => client.statistics(0, 3, false), ["8: statistics 0:3/0"]],
        [client => client.view(0, 1), ["9: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]]
    ],
    "a second image, and one that is closed": [
        [client => client.open(1), ["3: opened 1"]],
        [client => [client.view(0, 0), client.view(1, 3)], ["4: start 0:0/0 with 2, histogram 0:0/0, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2", "5: start 1:3/0 with 2, histogram 1:3/0, tile 1:3/0, tile 1:3/0, end 1:3/0 with 2"]],
        [client => client.statistics(1, 3, true), ["6: statistics 1:3/0"]],
        [client => client.close(1), []],
        [client => client.view(0, 1), ["8: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]],
        [client => client.mask(1, 1), ["9: mask ERROR_NOT_FOUND"]],
        [client => client.view(1, 1), ["10: error channels"]],
        [client => client.open(1), ["11: opened 1"]],
        [client => client.view(1, 0), ["12: start 1:0/0 with 2, histogram 1:0/0, tile 1:0/0, tile 1:0/0, end 1:0/0 with 2"]],
        [client => client.close(-1), []],
        [client => client.view(0, 1), ["14: error channels"]],
        [client => [client.statistics(0, 1, false), client.statistics(0, 1, true)], ["15: analysis 0:1/0 ERROR_NOT_FOUND", "16: analysis 0:1/0 ERROR_NOT_FOUND"]]
    ],
    contours: [
        [client => client.contours(0, [3, 5]), ["0: contours 3 0:0/0, contours 5 0:0/0"]],
        [client => client.view(0, 0), ["4: start 0:0/0 with 2, histogram 0:0/0, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2"]],
        [client => client.view(0, 1), ["5: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2", "0: contours 3 0:1/0, contours 5 0:1/0"]],
        [client => client.view(0, 1), ["6: start 0:1/0 with 2, histogram 0:1/0, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2"]],
        [client => client.contours(0, [4]), ["0: contours 4 0:1/0"]],
        [client => client.mask(0, 1), ["8: mask, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0", "0: contours 4 0:1/0"]],
        [client => client.place(0, 1), ["9: place, start 0:1/0 with 0, histogram 0:1/0, end 0:1/0 with 0", "0: contours 4 0:1/0"]],
        [client => client.view(0, 2, []), ["10: start 0:2/0 with 0, histogram 0:2/0, end 0:2/0 with 0", "0: contours 4 0:2/0"]],
        [client => client.contours(0, [100]), ["0: contours 100 0:2/0"]],
        [client => client.contours(0, []), []],
        [client => client.view(0, 3), ["13: start 0:3/0 with 2, histogram 0:3/0, tile 0:3/0, tile 0:3/0, end 0:3/0 with 2"]],
        [client => client.contours(1, [3]), ["14: error contours"]]
    ],
    "the channel map": [
        [client => client.view(0, 0), ["3: start 0:0/0 with 2, histogram 0:0/0, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2"]],
        [client => client.map(0, [0, 1, 2]), ["4: start 0:0/0 with 2, tile 0:0/0, tile 0:0/0, end 0:0/0 with 2, start 0:1/0 with 2, tile 0:1/0, tile 0:1/0, end 0:1/0 with 2, start 0:2/0 with 2, tile 0:2/0, tile 0:2/0, end 0:2/0 with 2"]],
        [client => client.view(0, 3, []), ["5: start 0:3/0 with 0, histogram 0:3/0, end 0:3/0 with 0"]],
        [client => client.map(0, [1, 2, 3], [3]), ["6: start 0:3/0 with 2, tile 0:3/0, tile 0:3/0, end 0:3/0 with 2"]],
        [client => client.map(0, [], [], false), []]
    ]
};

const PLAYS: Record<string, {prepare: (client: Client) => unknown; matchedFrames?: Record<number, number[]>; steps: string[]}> = {
    "an animation with contours": {
        prepare: client => client.contours(0, [3]),
        steps: [1, 2, 3, 0].map(channel => `start 0:${channel}/0 with 2, contours 3 0:${channel}/0 of its frame, end 0:${channel}/0 with 2, histogram 0:${channel}/0, tile 0:${channel}/0, tile 0:${channel}/0`)
    },
    "an animation of two images, where the second one stays in some steps": {
        prepare: client => [client.open(1), client.statistics(0, 0, true)],
        matchedFrames: {1: [0, 0, 1, 1]},
        steps: [
            "start 0:1/0 with 2 and 1:0/0 with 0, end 0:1/0 with 2 and 1:0/0 with 0, histogram 0:1/0, statistics 0:1/0, tile 0:1/0, tile 0:1/0",
            "start 0:2/0 with 2 and 1:1/0 with 0, end 0:2/0 with 2 and 1:1/0 with 0, histogram 0:2/0, histogram 1:1/0, statistics 0:2/0, tile 0:2/0, tile 0:2/0",
            "start 0:3/0 with 2 and 1:1/0 with 0, end 0:3/0 with 2 and 1:1/0 with 0, histogram 0:3/0, statistics 0:3/0, tile 0:3/0, tile 0:3/0",
            "start 0:0/0 with 2 and 1:0/0 with 0, end 0:0/0 with 2 and 1:0/0 with 0, histogram 0:0/0, histogram 1:0/0, statistics 0:0/0, tile 0:0/0, tile 0:0/0"
        ]
    }
};

describe.each([["the simulated backend"], ...(ENGINE ? [["carta-engine"]] : [])])("%s", name => {
    const isReal = name === "carta-engine";
    let engine: ChildProcess | undefined;
    let folder: string;
    const connect = (seed: number, onMessage: (message: Received) => void) => (isReal ? connectToEngine(onMessage) : connectToSimulation(seed, onMessage));

    beforeAll(async () => {
        if (isReal) {
            const [{spawn}, fs, os, path] = await Promise.all([import("node:child_process"), import("node:fs"), import("node:os"), import("node:path")]);
            folder = fs.mkdtempSync(path.join(os.tmpdir(), "carta-contract-"));
            await writeCube(path.join(folder, "cube.fits"));
            engine = spawn(ENGINE!, ["--port", PORT, "--no-browser", "--no-frontend", "--debug-no-auth", "--no-log", "--settings-folder", path.join(folder, "settings"), "--top-level-folder", folder, folder], {stdio: "ignore"});
            const {connect} = await import("node:net");
            for (let i = 0; i < 50; i++) {
                await Wait(100);
                const isListening = await new Promise<boolean>(resolve => {
                    const probe = connect(Number(PORT), "127.0.0.1");
                    probe.on("connect", () => (probe.destroy(), resolve(true))).on("error", () => resolve(false));
                });
                if (isListening) {
                    return;
                }
            }
            throw new Error("The backend does not start");
        }
    }, 30000);

    afterAll(async () => {
        if (engine) {
            engine.kill();
            (await import("node:fs")).rmSync(folder, {recursive: true});
        }
    });

    test.each(Object.entries(CONVERSATIONS))(
        "%s",
        async (_name, steps) => {
            // The simulated backend has an order of its own for each seed.
            for (const seed of isReal ? [0] : [1, 2, 3, 4, 5]) {
                const client = new Client();
                client.peer = await connect(seed, client.note);
                try {
                    client.register();
                    client.open(0);
                    expect(await client.answers()).toEqual(["2: opened 0"]);
                    const answers: string[][] = [];
                    for (const [step] of steps) {
                        step(client);
                        answers.push(await client.answers());
                    }
                    expect(answers).toEqual(steps.map(([, expected]) => expected));
                } finally {
                    client.peer.close();
                }
            }
        },
        60000
    );

    test("a file that another program writes: the shown plane stays, other planes are new, and one warning", async () => {
        const client = new Client();
        const server = isReal ? undefined : await connectToSimulation(1, client.note);
        client.peer = server ?? (await connectToEngine(client.note));
        const offset = 50;
        const write = async (version: number) => {
            if (server) {
                server.server.changeFiles();
            } else {
                await writeCube((await import("node:path")).join(folder, "cube.fits"), offset * version);
            }
        };
        /** Goes to a channel. Returns the version of the file that its histogram is of, and how often the backend warned of the file. */
        const show = async (channel: number) => {
            client.received = [];
            client.view(0, channel);
            await client.peer.waitUntilQuiet();
            const messagesOf = (wanted: CARTA.EventType) => client.received.filter(({type}) => type === wanted).map(({payload}) => payload);
            const [statistics] = messagesOf(EVENTS.PLANE_HISTOGRAM).map(payload => CARTA.PlaneHistogram.decode(payload).histogram!.statistics!);
            const warnings = messagesOf(EVENTS.ERROR_DATA).filter(payload => CARTA.ErrorData.decode(payload).tags.includes("file_changed"));
            const mean = statistics.sum! / Number(statistics.validPixelCount);
            const version = server ? Number(server.server.settings.values.textOf(mean)?.match(/of version (\d+)/)?.[1]) - 1 : Math.floor(mean / offset);
            return [version, warnings.length];
        };
        try {
            client.register();
            client.open(0);
            expect(await show(0)).toEqual([0, 0]);
            await write(1);
            expect(await show(0)).toEqual([0, 0]);
            expect(await show(3)).toEqual([1, 1]);
            await write(2);
            expect(await show(3)).toEqual([1, 0]);
            expect(await show(0)).toEqual([2, 0]);
        } finally {
            client.peer.close();
            if (isReal) {
                await write(0);
            }
        }
    }, 60000);

    test.each(Object.entries(PLAYS))("%s", async (_name, {prepare, matchedFrames, steps}) => {
        const client = new Client();
        /** The messages of each step. Its lines and the live analyses can come after its end. */
        const played: string[][] = [];
        let isPlaying = false;
        client.peer = await connect(1, message => {
            client.note(message);
            const text = textOf(message);
            const sync = message.type === EVENTS.FRAME_SYNC ? CARTA.FrameSync.decode(message.payload) : undefined;
            if (sync && !sync.isEnd && isPlaying) {
                played.push([]);
            }
            if (text) {
                played[played.length - 1]?.push(text);
            }
            if (sync?.isEnd) {
                client.confirm(sync.frameId);
            }
        });
        try {
            client.register();
            client.open(0);
            prepare(client);
            client.view(0, 0);
            await client.answers();
            isPlaying = true;
            client.play(0, matchedFrames);
            while (played.length <= steps.length) {
                await Wait(5);
            }
            client.stop(0);
            await client.answers();
            expect(played.slice(0, steps.length).map(([start, ...rest]) => [start, ...rest.sort()].join(", "))).toEqual(steps);
            isPlaying = false;
            client.view(0, 3);
            expect((await client.answers())[0]).toMatch(/start 0:3\/0 with 2, .*end 0:3\/0 with 2$/);
        } finally {
            client.peer.close();
        }
    });
});
