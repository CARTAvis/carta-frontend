import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {flowResult, reaction} from "mobx";

import {AppToaster} from "components/Shared";
import {ConnectionStatus, ImagePanelMode, RegionId, SpectralType} from "enums";
import {randomNumbers, SimulatedServer, SimulatedSocket, SimulatedValues} from "services/SimulatedBackend.fixture";
import {AppStore, StatsWidgetStore} from "stores";
import {FrameStore} from "stores/Frame";
import {ClipRuleApplier} from "stores/RegionAnalysis/ClipRuleApplier";
import type {HistogramResult, RegionStatisticsResult} from "stores/Scripting/AnalysisJobs";

import {nativeFrameSetOf, useRealAst} from "../../ast_wrapper/realAst.testUtils";

/** How the workers of this test behave. It changes with each run. */
const WORKERS = rs.hoisted(() => {
    // The constants are read when the services load. Nothing is drawn here.
    Object.assign(globalThis, {WebGL2RenderingContext: {}});
    return {random: () => 0, messageCount: 0};
});

// A worker needs some time. The simulated backend does not compress its numbers.
rs.mock("zfp_wrapper", () => ({
    default: class {
        onmessage: (event: unknown) => void = () => {};
        postMessage([kind, buffer, args]: [string, ArrayBuffer, object]) {
            WORKERS.messageCount++;
            setTimeout(
                () => {
                    WORKERS.messageCount--;
                    this.onmessage({data: [kind, buffer, args, false]});
                },
                Math.round(WORKERS.random() * 20)
            );
        }
    }
}));

const SHAPE = {width: 1024, height: 1024, depth: 6, stokes: 2, times: 3};
const VIEW_SIZE = 500;
const TIME_AXIS = 4;
const ROUND_COUNT = 6;
const MAX_STEPS = 6;
const LEVELS = [[3, 5], [4]];
/** The files, and the channel of the first one that has the frequency of their first channel */
const FILES = {"a.fits": 0, "b.fits": 1, "c.fits": -2};
type FileName = keyof typeof FILES;
/** `SIMULATION_SEEDS=1-500` tries others. */
const SEEDS = (process.env.SIMULATION_SEEDS ?? "1-20").split(",").flatMap(range => {
    const [first, last = first] = range.split("-").map(Number);
    return Array.from({length: last - first + 1}, (_, i) => first + i);
});

/** What a script or an export has asked for, and what came of it */
interface Work {
    name: string;
    /** What is wrong with the result, or undefined while it is not here */
    problems?: string[];
}

/**
 * Several images that are opened, matched and closed in random orders, with contours, exports and scripts. Every value says what it was calculated
 * from, so each check compares the whole origin of what is shown or returned.
 */
describe("AppStore with several images and a simulated backend", () => {
    useRealAst();

    let appStore: AppStore;
    let values: SimulatedValues;
    let server: SimulatedServer;
    let random: () => number;
    let work: Work[];
    let isLineOn: Map<FrameStore, number[]>;
    const originalWebSocket = globalThis.WebSocket;

    const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)];
    const advance = (time: number) => rs.advanceTimersByTimeAsync(Math.round(time));
    const nameOf = (frame: FrameStore) => frame.frameInfo.fileInfo.name as FileName;

    beforeAll(() => {
        rs.useFakeTimers();
        rs.spyOn(console, "log").mockImplementation(() => {});
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(console, "warn").mockImplementation(() => {});
        rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        rs.spyOn(FrameStore.prototype, "renderWidth", "get").mockReturnValue(VIEW_SIZE);
        rs.spyOn(FrameStore.prototype, "renderHeight", "get").mockReturnValue(VIEW_SIZE);
        // The statistics widget shows all images.
        rs.spyOn(StatsWidgetStore, "calculateRequirementsMap").mockImplementation(() => new Map(appStore.frames.map(frame => [frame.frameInfo.fileId, new Map([[RegionId.IMAGE, [{coordinate: "z", statsTypes: [CARTA.StatsType.Mean]}]]])])));
        Object.assign(globalThis, {WebSocket: SimulatedSocket});
        appStore = AppStore.Instance;
        // A picture is what the active image shows at that moment.
        rs.spyOn(appStore, "getImageDataUrl").mockImplementation(() => JSON.stringify({name: nameOf(appStore.activeFrame!), texts: shownTexts(appStore.activeFrame!)}));
        appStore.tileService.setCache(512, 512);
        appStore.setSpectralMatchingType(SpectralType.FREQ);
        appStore.imageViewConfigStore.setSessionPanels({isEnabled: true, mode: ImagePanelMode.Fixed, columns: 2, rows: 2});
        appStore.regionAnalyses.followImages();
        new ClipRuleApplier(appStore).follow();
        // The components draw again after a move and after new tiles.
        reaction(() => appStore.frames.map(frame => frame.requiredTiles[0].map(tile => tile.encode()).join()).join("|"), appStore.setCanvasUpdated);
        appStore.tileService.tileStream.subscribe(appStore.setCanvasUpdated);
        setInterval(appStore.regionAnalyses.refresh, 200);
    });

    afterAll(() => {
        Object.assign(globalThis, {WebSocket: originalWebSocket});
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    const frameSetOf = (file: string) => {
        const axes = [
            ["RA---SIN", "deg", SHAPE.width / 2, 40, -1 / 3600],
            ["DEC--SIN", "deg", SHAPE.height / 2, 30, 1 / 3600],
            ["FREQ", "Hz", 1, 1e9 + FILES[file as FileName] * 1e6, 1e6],
            ["STOKES", "", 1, 1, 1],
            ["TIME", "s", 1, 0, 10]
        ];
        return nativeFrameSetOf([
            `NAXIS   = ${axes.length}`,
            ...axes.flatMap(([type, unit, pixel, value, step], i) => [`CTYPE${i + 1}  = '${type}'`, `CUNIT${i + 1}  = '${unit}'`, `CRPIX${i + 1}  = ${pixel}`, `CRVAL${i + 1}  = ${value}`, `CDELT${i + 1}  = ${step}`])
        ]);
    };

    const open = async () => {
        const closed = (Object.keys(FILES) as FileName[]).filter(name => !appStore.frames.some(frame => nameOf(frame) === name));
        if (closed.length) {
            await flowResult(appStore.appendFile("data", closed[0], "", false, random() < 0.5)).catch(() => {});
        }
    };

    const setContours = (frame: FrameStore, levels: number[] | undefined) => {
        if (levels) {
            frame.contourConfig.setContourConfiguration(levels, CARTA.SmoothingMode.NoSmoothing, 1);
            frame.applyContours();
            isLineOn.set(frame, levels);
        } else {
            frame.clearContours();
            isLineOn.delete(frame);
        }
    };

    /** The part of a text that says which pixels a value is of */
    const pixelsOf = (frame: FrameStore, channel: number, stokes: number = frame.chosen.stokes) => {
        const mask = frame.chosen.pixels.masks.map(({stokes: masked, min}) => `${masked}:${min}`).join() || "none";
        return ` in ${nameOf(frame)} of version ${server.settings.fileVersion}, mask ${mask}, time ${frame.chosen.pixels.axisPositions.get(TIME_AXIS) ?? 0}, Stokes ${stokes}, channel ${channel}`;
    };

    /** Every value that an image shows, as the text of what it was calculated from */
    const shownTexts = (frame: FrameStore): string[] => {
        const {fileId} = frame.frameInfo;
        const {channel, stokes} = frame.shown ?? {channel: -1, stokes: -1};
        const [tiles] = frame.requiredTiles;
        const tileTexts = appStore.imageViewConfigStore.visibleFrames.includes(frame) ? tiles.map(tile => values.textOf(appStore.tileService.getTile(tile.encode(), {fileId, channel, stokes}, true)?.data?.[0]) ?? "a missing tile") : [];
        const contourTexts = (isLineOn.get(frame) ?? []).flatMap(level => {
            const store = frame.contourStores.get(level);
            const chunks = store?.getExportChunks() ?? [];
            return chunks.length && store?.progress === 1 ? chunks.map(({vertices}) => values.textOf(vertices[0]) ?? "unknown contours") : [`contours ${level} that are not complete`];
        });
        const statistics = appStore.regionStats
            .get(fileId)
            ?.get(RegionId.IMAGE)
            ?.get(stokes)
            ?.statistics.find(({statsType}) => statsType === CARTA.StatsType.Mean);
        return [...tileTexts, ...contourTexts, values.textOf(frame.shown?.histogram?.firstBinCenter) ?? "no histogram", values.textOf(statistics?.value) ?? "no statistics"];
    };

    /** What the images show that is not of the pixels that they are set to */
    const wrongValues = () => {
        const wrong = appStore.frames.flatMap(frame => shownTexts(frame).filter(text => !text.endsWith(pixelsOf(frame, frame.chosen.channel))));
        for (const frame of appStore.frames.filter(({spectralReference}) => spectralReference)) {
            const reference = frame.spectralReference!;
            // The channel of one of the two follows that of the other, as far as it has that channel.
            const followsFrom = (from: FrameStore, to: FrameStore) => to.chosen.channel === Math.min(Math.max(from.chosen.channel + FILES[nameOf(from)] - FILES[nameOf(to)], 0), SHAPE.depth - 1);
            if (!followsFrom(reference, frame) && !followsFrom(frame, reference)) {
                wrong.push(`${nameOf(frame)} at channel ${frame.chosen.channel}, but ${nameOf(reference)} at ${reference.chosen.channel}`);
            }
        }
        return wrong;
    };

    const waiting = () => [
        ...appStore.frames.flatMap(frame =>
            Object.entries({
                plane: !frame.isChosenPlaneShown,
                time: frame.pixelChanges.isDue("axisPositions"),
                mask: frame.pixelChanges.isDue("masks"),
                "clip rule": frame.renderConfig.isClipRulePending,
                contours: frame.isWaitingForContours
            }).flatMap(([name, isWaiting]) => (isWaiting ? [`${name} of ${nameOf(frame)}`] : []))
        ),
        ...appStore.pendingDrawing,
        ...work.filter(({problems}) => !problems).map(({name}) => name)
    ];

    /** Waits until nothing is on its way, or until that takes too long. */
    const settle = async () => {
        for (let i = 0; i < 60; i++) {
            await advance(250);
            if (server.isQuiet && !WORKERS.messageCount && i > 6 && !waiting().length) {
                return;
            }
        }
    };

    const start = async (seed: number) => {
        appStore.sessionRestore.suspend();
        appStore.alertStore.dismissAlert();
        appStore.animatorStore.stopAnimation();
        appStore.removeAllFrames();
        server?.stop();
        // A backend numbers its frames from 1, as after a lost connection.
        appStore.tileService.forgetConnection();
        await advance(3000 - (performance.now() % 1000));
        random = randomNumbers(seed);
        values = new SimulatedValues();
        work = [];
        isLineOn = new Map();
        Object.assign(WORKERS, {random, messageCount: 0});
        server = new SimulatedServer({random, values, shape: SHAPE, failureRate: 0, fileVersion: 1, frameSetOf});
        SimulatedSocket.server = server;
        const connected = appStore.backendService.connect(`ws://images/${seed}`);
        await advance(300);
        await connected;
        appStore.regionAnalyses.reset();
        for (let i = 0; i < 2; i++) {
            void open();
            await advance(500);
        }
    };

    /** Follows work until it ends. An error is fine, because the user can change or close the image meanwhile, but it has to come. */
    const follow = (name: string, run: () => Promise<string[]>) => {
        const item: Work = {name};
        work.push(item);
        // A request can also fail at once.
        (async () => run())().then(
            problems => (item.problems = problems),
            () => (item.problems = [])
        );
    };

    const exportView = (frame: FrameStore) => {
        const {fileId} = frame.frameInfo;
        const channel = Math.floor(random() * SHAPE.depth);
        const name = nameOf(frame);
        follow(`export of ${name}`, () =>
            appStore.scripting.exportView({fileId, channel}).then(({data, pending}) => {
                const exported = JSON.parse(data) as {name: string; texts: string[]};
                // The statistics are not in the picture.
                return pending.length
                    ? []
                    : exported.texts
                          .slice(0, -1)
                          .filter(text => !text.includes(` in ${name} `) || !text.endsWith(`channel ${channel}`))
                          .map(text => `an export of ${name}, channel ${channel} with ${text}`);
            })
        );
    };

    const calculate = (frame: FrameStore) => {
        const {scripting} = appStore;
        const {fileId} = frame.frameInfo;
        const name = nameOf(frame);
        const isHistogram = random() < 0.5;
        const settings = random() < 0.5 ? {channel: Math.floor(random() * SHAPE.depth)} : {};
        follow(`script for ${name}`, () =>
            (isHistogram ? scripting.startHistogram(fileId, RegionId.IMAGE, settings, {waitMs: 10000}) : scripting.startRegionStatistics(fileId, RegionId.IMAGE, settings, {waitMs: 10000})).then(({result, status}) => {
                if (status !== "done") {
                    return [];
                }
                const {channel, stokes, masks, axisIndices} = result as HistogramResult | RegionStatisticsResult;
                const number = isHistogram ? (result as HistogramResult).firstBinCenter : (result as RegionStatisticsResult).values.Mean;
                const mask = masks.map(({polarization, min}) => `${(polarization ?? 1) - 1}:${min}`).join() || "none";
                const text = values.textOf(number) ?? "nothing";
                const claimed = `mask ${mask}, time ${axisIndices.time}, Stokes ${["I", "Q"].indexOf((stokes ?? "").replace("Stokes ", ""))}, channel ${channel}`;
                return text.includes(` in ${name} `) && text.endsWith(claimed) ? [] : [`a result of ${name} that says ${claimed}, with ${text}`];
            })
        );
    };

    const actions: Record<string, (frame: FrameStore) => unknown> = {
        open,
        close: frame => appStore.frames.length > 1 && flowResult(appStore.closeFile(frame, false)),
        channel: frame => frame.setChannels(Math.floor(random() * SHAPE.depth), frame.chosen.stokes, true),
        stokes: frame => frame.setChannels(frame.chosen.channel, Math.floor(random() * SHAPE.stokes), true),
        time: frame => void appStore.setAxisPositions(frame, new Map([[TIME_AXIS, Math.floor(random() * SHAPE.times)]])).catch(() => {}),
        mask: frame => void appStore.applyMasks(frame, random() < 0.3 ? [] : [{stokes: 0, min: Math.floor(random() * 3), isInsideHidden: false}]).catch(() => {}),
        pan: frame => frame.setCenter(random() * SHAPE.width, random() * SHAPE.height),
        zoom: frame => frame.setZoom(pick([0.25, 0.5, 1])),
        active: frame => appStore.updateActiveImageByFrame(frame),
        play: () => void flowResult(appStore.animatorStore.startAnimation()),
        stop: () => appStore.animatorStore.stopAnimation(),
        "match on the sky": frame => void flowResult(appStore.setSpatialMatchingEnabled(frame, !frame.spatialReference)),
        "match the channels": frame => appStore.setSpectralMatchingEnabled(frame, !frame.spectralReference),
        "new reference": frame => appStore.setSpectralReference(frame),
        contours: frame => setContours(frame, pick(LEVELS)),
        "no contours": frame => setContours(frame, undefined),
        export: exportView,
        script: calculate,
        connection: async () => {
            if (appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE && !appStore.sessionRestore.isRunning) {
                server.loseConnection();
                server.settings.fileVersion += random() < 0.3 ? 1 : 0;
                await advance(random() * 100);
                appStore.alertStore.handleInteractiveAlertClosed(true);
                await advance(random() * 100);
            }
        }
    };

    test.each(SEEDS)("each image shows its own pixels, and every export and script ends with what it says (%i)", async seed => {
        await start(seed);
        const log: string[] = [];
        for (let round = 0; round < ROUND_COUNT; round++) {
            for (let steps = Math.ceil(random() * MAX_STEPS); steps > 0; steps--) {
                const name = pick(Object.keys(actions));
                const frame = pick(appStore.frames);
                log.push(`${name} ${nameOf(frame)}`);
                // An opened image comes while the user goes on.
                void actions[name](frame);
                await advance(random() < 0.4 ? 0 : random() ** 2 * 300);
            }
            appStore.animatorStore.stopAnimation();
            await settle();
            const done = log.join(", ");
            expect({done, waiting: waiting(), wrong: [...wrongValues(), ...work.flatMap(({problems}) => problems ?? [])]}).toEqual({done, waiting: [], wrong: []});
            work = [];
            log.push("quiet");
        }
    });

    // "Set as all references" does this when the image is already one of them.
    test("the matched images still follow a reference that is set again", async () => {
        await start(1);
        const [reference, other] = appStore.frames;
        appStore.setSpectralReference(reference);
        appStore.setSpectralMatchingEnabled(other, true);
        appStore.setRasterScalingReference(reference);
        appStore.setRasterScalingMatchingEnabled(other, true);
        const spatialReference = appStore.spatialReference!;
        const spatialOther = appStore.frames.find(frame => frame !== spatialReference)!;
        await flowResult(appStore.setSpatialMatchingEnabled(spatialOther, true));

        await flowResult(appStore.setSpatialReference(spatialReference));
        appStore.setSpectralReference(reference);
        appStore.setRasterScalingReference(reference);

        expect(spatialReference.secondarySpatialImages).toEqual([spatialOther]);
        reference.setChannel(4);
        expect(other.spectralReference).toBe(reference);
        expect(other.chosen.channel).toBe(3);
        reference.renderConfig.setCustomScale(2, 9);
        expect([other.renderConfig.scaleMinVal, other.renderConfig.scaleMaxVal]).toEqual([2, 9]);
    });

    /** Starts an export, and moves the image while the export waits for the canvas and the backend is slow. */
    const exportWithMove = async (timeoutMs?: number) => {
        await start(1);
        const [frame] = appStore.frames;
        frame.setZoom(1);
        frame.setCenter(200, 200);
        await settle();
        const exported = appStore.scripting.exportView({fileId: frame.frameInfo.fileId, timeoutMs});
        exported.catch(() => {});
        await advance(600);
        server.settings.extraLatency = 1000;
        frame.setCenter(800, 800);
        return {frame, exported};
    };

    test("an export waits for the tiles of an image that the user has moved during it", async () => {
        const {exported} = await exportWithMove();
        await advance(10000);
        const {data, pending} = await exported;
        expect(pending).toEqual([]);
        expect((JSON.parse(data) as {texts: string[]}).texts).not.toContain("a missing tile");
    });

    test("an export ends with an error when the image keeps moving, when it is closed and when the connection is lost", async () => {
        const moving = await exportWithMove(3000);
        for (let time = 0; time < 5000; time += 100) {
            await advance(100);
            moving.frame.setCenter(200 + (time % 700), 300);
        }
        await expect(moving.exported).rejects.toMatchObject({reason: "view_changed"});

        const closed = await exportWithMove();
        await advance(300);
        void flowResult(appStore.closeFile(closed.frame, false));
        await advance(10);
        await expect(closed.exported).rejects.toMatchObject({reason: "image_closed"});

        const lost = await exportWithMove();
        await advance(300);
        server.loseConnection();
        await advance(10);
        await expect(lost.exported).rejects.toMatchObject({reason: "connection_lost"});
        // Neither can an export that starts now get its tiles.
        await expect(appStore.scripting.exportView({fileId: lost.frame.frameInfo.fileId})).rejects.toMatchObject({reason: "connection_lost"});
        expect(appStore.isExportingImage).toBe(false);
    });
});
