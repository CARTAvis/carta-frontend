import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {flowResult} from "mobx";

import {AppToaster} from "components/Shared";
import {ClipRule, ConnectionStatus, RegionId} from "enums";
import {randomNumbers, SimulatedServer, SimulatedSocket, SimulatedValues} from "services/SimulatedBackend.fixture";
import {AppStore, StatsWidgetStore} from "stores";
import {FrameStore, type ImageMask, type Pixels} from "stores/Frame";
import {ClipRegionFollower} from "stores/RegionAnalysis/ClipRegionFollower";
import {ClipRuleApplier} from "stores/RegionAnalysis/ClipRuleApplier";

/** How the workers of this test behave. It changes with each run. */
const WORKERS = rs.hoisted(() => {
    // The constants are read when the services load. Nothing is drawn here.
    Object.assign(globalThis, {WebGL2RenderingContext: {}});
    return {random: () => 0, failureRate: 0, messageCount: 0};
});

// A worker needs some time, and can fail. The simulated backend does not compress its numbers.
rs.mock("zfp_wrapper", () => ({
    default: class {
        onmessage: (event: unknown) => void = () => {};
        postMessage([kind, buffer, args]: [string, ArrayBuffer, object]) {
            WORKERS.messageCount++;
            setTimeout(
                () => {
                    WORKERS.messageCount--;
                    this.onmessage({data: [kind, buffer, args, WORKERS.random() < WORKERS.failureRate]});
                },
                Math.round(WORKERS.random() * 20)
            );
        }
    }
}));

const SHAPE = {width: 1024, height: 1024, depth: 6, stokes: 2, times: 3};
const VIEW_SIZE = 500;
const TIME_AXIS = 4;
const ROUND_COUNT = 8;
const MAX_STEPS = 6;
const REFRESH_INTERVAL = 200;
/** `SIMULATION_SEEDS=1-500` tries others. The last ones have each found a problem that the first ones do not find. */
const SEEDS = (process.env.SIMULATION_SEEDS ?? "1-12,22,23,24,32,35,36,59,128,130,167,606,867,1233").split(",").flatMap(range => {
    const [first, last = first] = range.split("-").map(Number);
    return Array.from({length: last - first + 1}, (_, i) => first + i);
});

/** What the user has chosen, without anything about how the session came to it */
interface FinalState {
    channel: number;
    stokes: number;
    time: number;
    masks: readonly ImageMask[];
    center: {x: number; y: number};
    zoomLevel: number;
    cursor: {x: number; y: number};
    clipRule: ClipRule | null;
    percentile: number;
    hasClipRegion: boolean;
    startChannel: number;
    isChannelMapEnabled: boolean;
}

const INITIAL_STATE: FinalState = {
    channel: 0,
    stokes: 0,
    time: 0,
    masks: [],
    center: {x: 511.5, y: 511.5},
    zoomLevel: 1,
    cursor: {x: 1, y: 1},
    clipRule: null,
    percentile: 99.9,
    hasClipRegion: false,
    startChannel: 0,
    isChannelMapEnabled: false
};

describe("AppStore with a simulated backend", () => {
    let appStore: AppStore;
    let values: SimulatedValues;
    let server: SimulatedServer;
    let random: () => number;
    let clipRegionId: number;
    let cursor: {x: number; y: number};
    const originalWebSocket = globalThis.WebSocket;

    const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)];
    const advance = (time: number) => rs.advanceTimersByTimeAsync(Math.round(time));
    const frameOf = () => appStore.frames[0];

    beforeAll(() => {
        rs.useFakeTimers();
        rs.spyOn(console, "log").mockImplementation(() => {});
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(console, "warn").mockImplementation(() => {});
        rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        rs.spyOn(FrameStore.prototype, "renderWidth", "get").mockReturnValue(VIEW_SIZE);
        rs.spyOn(FrameStore.prototype, "renderHeight", "get").mockReturnValue(VIEW_SIZE);
        // The statistics widget shows the whole image.
        rs.spyOn(StatsWidgetStore, "calculateRequirementsMap").mockImplementation(
            () => new Map(appStore.frames.map(frame => [frame.frameInfo.fileId, new Map([[RegionId.IMAGE, [{coordinate: "z", statsTypes: [CARTA.StatsType.Mean, CARTA.StatsType.Median]}]]])]))
        );
        Object.assign(globalThis, {WebSocket: SimulatedSocket});
        appStore = AppStore.Instance;
        appStore.tileService.setCache(512, 512);
        appStore.regionAnalyses.followImages();
        new ClipRegionFollower(appStore).follow();
        new ClipRuleApplier(appStore).follow();
        setInterval(appStore.regionAnalyses.refresh, REFRESH_INTERVAL);
    });

    afterAll(() => {
        Object.assign(globalThis, {WebSocket: originalWebSocket});
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    const openImage = async (axes?: CARTA.ImageAxesSelection.$Properties) => {
        const opened = flowResult(appStore.openFile("data", "cube.fits", "", false, false, axes));
        await advance(500);
        await opened;
        clipRegionId = frameOf().frameRegionSet.addRectangularRegion({x: 100, y: 100}, 20, 20).regionId;
        moveCursor(cursor);
    };

    const lose = () => server.loseConnection();
    const reconnect = async () => {
        appStore.alertStore.handleInteractiveAlertClosed(true);
        await advance(0);
    };

    const moveCursor = (point: {x: number; y: number}) => {
        cursor = point;
        frameOf().updateCursorRegion(point);
        appStore.regionAnalyses.moveCursor(frameOf());
    };

    const setMasks = (masks: readonly ImageMask[]) => appStore.applyMasks(frameOf(), masks).catch(() => {});
    const setTime = (time: number) => appStore.setAxisPositions(frameOf(), new Map([[TIME_AXIS, time]])).catch(() => {});

    /** Waits until nothing is on its way. Fails if that does not happen. */
    const settle = async () => {
        for (let i = 0; i < 40; i++) {
            await advance(250);
            if (server.isQuiet && !WORKERS.messageCount && i > 6) {
                return;
            }
        }
        throw new Error("The backend always has something to do");
    };

    /** What waits, by its name. Nothing may wait when the backend has nothing to do any more. */
    const waiting = () => {
        const frame = frameOf();
        return Object.entries({
            tiles: appStore.tileService.remainingTiles > 0,
            plane: !frame.isChosenPlaneShown,
            "clip rule": frame.renderConfig.isClipRulePending,
            time: frame.pixelChanges.isDue("axisPositions"),
            mask: frame.pixelChanges.isDue("masks"),
            restore: appStore.sessionRestore.isRunning,
            animation: appStore.animatorStore.isAnimationActive
        }).flatMap(([name, isWaiting]) => (isWaiting ? [name] : []));
    };

    /** What the user sees: each number with the text of what it was calculated from. */
    const screen = () => {
        const frame = frameOf();
        const {fileId, beamTable} = frame.frameInfo;
        const {tileService, channelMapStore} = appStore;
        const {channel, stokes} = frame.shown ?? {channel: -1, stokes: -1};
        const channels = channelMapStore.isChannelMapEnabled ? channelMapStore.channelsOf(frame) : [channel];
        const [tiles] = frame.requiredTiles;
        const tileTexts = channels.flatMap(shown =>
            tiles.map(tile => {
                const found = tileService.getTile(tile.encode(), {fileId, channel: shown, stokes}, true);
                return found ? `${values.textOf(found.data?.[0])} with quality ${found.quality}` : `no tile ${tile.encode()} in channel ${shown}`;
            })
        );
        const statistics = appStore.regionStats.get(fileId)?.get(RegionId.IMAGE)?.get(stokes);
        const statisticOf = (type: CARTA.StatsType) => values.textOf(statistics?.statistics.find(({statsType}) => statsType === type)?.value);
        const {renderConfig, cursorValue} = frame;
        return {
            tiles: tileTexts,
            histogram: values.textOf(frame.shown?.histogram?.firstBinCenter),
            cursor: values.textOf(cursorValue?.value),
            mean: statisticOf(CARTA.StatsType.Mean),
            median: statisticOf(CARTA.StatsType.Median),
            clipHistogram: values.textOf(renderConfig.clipRegionHistogram?.firstBinCenter),
            clipRange: [renderConfig.scaleMinVal, renderConfig.scaleMaxVal],
            beam: beamTable[0].majorAxis
        };
    };

    const stateOf = (): FinalState => {
        const frame = frameOf();
        return {
            channel: frame.chosen.channel,
            stokes: frame.chosen.stokes,
            time: frame.chosen.pixels.axisPositions.get(TIME_AXIS) ?? 0,
            masks: frame.chosen.pixels.masks,
            center: frame.center,
            zoomLevel: frame.zoomLevel,
            cursor,
            clipRule: frame.renderConfig.clipRule as ClipRule | null,
            percentile: frame.renderConfig.selectedPercentileVal,
            hasClipRegion: frame.renderConfig.clipRegionId !== null,
            startChannel: appStore.channelMapStore.startChannel,
            isChannelMapEnabled: appStore.channelMapStore.isChannelMapEnabled
        };
    };

    /** Sets a session to a state in the simplest way. */
    const goTo = async (state: FinalState) => {
        const frame = frameOf();
        await Promise.all([setMasks(state.masks), advance(500)]);
        frame.setChannels(state.channel, state.stokes, true);
        // The clip range of a Stokes can be chosen once the image shows it.
        await advance(1000);
        frame.setCenter(state.center.x, state.center.y);
        frame.setZoom(state.zoomLevel);
        moveCursor(state.cursor);
        frame.renderConfig.setClipRegion(state.hasClipRegion ? clipRegionId : null);
        if (state.percentile > 0) {
            frame.renderConfig.setPercentileRank(state.percentile);
        }
        if (state.clipRule) {
            frame.renderConfig.setClipRule(state.clipRule);
        }
        appStore.channelMapStore.setStartChannel(state.startChannel);
        appStore.channelMapStore.setChannelMapEnabled(state.isChannelMapEnabled);
    };

    const start = async (seed: number, failureRate: number) => {
        // A run before this one can have failed at any point.
        appStore.sessionRestore.suspend();
        appStore.alertStore.dismissAlert();
        appStore.animatorStore.stopAnimation();
        appStore.channelMapStore.setChannelMapEnabled(false);
        appStore.removeAllFrames();
        server?.stop();
        // A backend numbers its frames from 1, as after a lost connection.
        appStore.tileService.forgetConnection();
        // Each run begins at a full second, so that it does not depend on the runs before it.
        await advance(3000 - (performance.now() % 1000));
        random = randomNumbers(seed);
        values = new SimulatedValues();
        Object.assign(WORKERS, {random, failureRate, messageCount: 0});
        server = new SimulatedServer({random, values, shape: SHAPE, failureRate, fileVersion: 1});
        SimulatedSocket.server = server;
        cursor = INITIAL_STATE.cursor;
        const connected = appStore.backendService.connect(`ws://simulation/${seed}`);
        await advance(300);
        await connected;
        appStore.regionAnalyses.reset();
        await openImage();
    };

    /** Everything that the user, the network and other programs can do in between */
    const actions: Record<string, () => void | Promise<unknown>> = {
        channel: () => frameOf().setChannels(Math.floor(random() * SHAPE.depth), frameOf().chosen.stokes, true),
        stokes: () => frameOf().setChannels(frameOf().chosen.channel, Math.floor(random() * SHAPE.stokes), true),
        time: () => void setTime(Math.floor(random() * SHAPE.times)),
        mask: () => void setMasks(random() < 0.3 ? [] : [{stokes: 0, min: Math.floor(random() * 3), isInsideHidden: false}]),
        pan: () => frameOf().setCenter(random() * SHAPE.width, random() * SHAPE.height),
        zoom: () => frameOf().setZoom(pick([0.25, 0.5, 1, 2])),
        cursor: () => moveCursor({x: Math.floor(random() * SHAPE.width), y: Math.floor(random() * SHAPE.height)}),
        // The button is off while the channel map is shown.
        play: () => (appStore.channelMapStore.isChannelMapEnabled ? undefined : void flowResult(appStore.animatorStore.startAnimation())),
        stop: () => appStore.animatorStore.stopAnimation(),
        "clip rule": () => frameOf().renderConfig.setClipRule(pick([ClipRule.AUTO, ClipRule.ZSCALE])),
        percentile: () => void frameOf().renderConfig.setPercentileRank(99),
        "clip region": () => frameOf().renderConfig.setClipRegion(random() < 0.5 ? clipRegionId : null),
        map: () => appStore.channelMapStore.setChannelMapEnabled(!appStore.channelMapStore.isChannelMapEnabled),
        page: () => appStore.channelMapStore.setStartChannel(Math.floor(random() * SHAPE.depth)),
        connection: async () => {
            if (appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE && !appStore.sessionRestore.isRunning) {
                lose();
                server.settings.fileVersion += random() < 0.3 ? 1 : 0;
                await advance(random() * 100);
                await reconnect();
                // The user can go on while the session is restored.
                await advance(random() * 100);
                await pick([actions.mask, actions.time, actions.stokes, actions.channel])();
            }
        }
    };
    const actionsWithFiles = {
        ...actions,
        // The backend tells it only once for an open image. After that, the results in the cache can be older than what it has.
        file: () => {
            if (server.versionsOf(frameOf().frameInfo.fileId).opened === server.settings.fileVersion) {
                server.changeFiles();
            }
        }
    };

    /** What is on the screen although it is not of the pixels that the image has now, or not as good as it could be */
    const wrongValues = () => {
        const {channel, stokes, time, masks, hasClipRegion, isChannelMapEnabled} = stateOf();
        const mask = masks.map(({stokes: masked, min}) => `${masked}:${min}`).join() || "none";
        const pixels = `, mask ${mask}, time ${time}, Stokes ${stokes}, channel `;
        const {tiles, histogram, cursor: cursorValue, mean, median, clipHistogram, beam} = screen();
        const values = {histogram, cursorValue, mean, median, ...(hasClipRegion ? {clipHistogram} : {})};
        // When another program has written the file, the tiles that the page has stay. No result is older than the plane that the backend has.
        const {opened, shown} = server.versionsOf(frameOf().frameInfo.fileId);
        const isOlder = (text: string | undefined, version: number) => !(Number(text?.match(/of version (\d+)/)?.[1]) >= version);
        return [
            ...tiles.filter(tile => isOlder(tile, opened)),
            ...Object.values(values).filter(value => isOlder(value, shown)),
            ...tiles.filter(tile => !(isChannelMapEnabled ? tile.includes(pixels) : tile.includes(`${pixels}${channel} `)) || !tile.endsWith(`quality ${appStore.preferenceStore.imageCompressionQuality}`)),
            ...Object.entries(values).flatMap(([name, value]) => (value?.endsWith(`${pixels}${channel}`) ? [] : [`${name}: ${value}`])),
            ...(beam === time + 1 ? [] : [`beam of time ${beam - 1}`])
        ];
    };

    /** What is wrong also while other results are still on their way */
    const contradictions = () => {
        const frame = frameOf();
        const {histogram, mean, median} = screen();
        // Without the version: the backend warns of a mixture when another program has written the file.
        const pixelsOf = (text: string | undefined) => text?.slice(text.indexOf(", mask"));
        const {channel, stokes, time, masks} = stateOf();
        const mask = masks.map(({stokes: masked, min}) => `${masked}:${min}`).join() || "none";
        const isOld = frame.isChosenPlaneShown && histogram && !histogram.endsWith(`mask ${mask}, time ${time}, Stokes ${stokes}, channel ${channel}`);
        const {fileId} = frame.frameInfo;
        const pixelsOfTiles = (appStore.tileService as unknown as {pixels: Map<number, Pixels>}).pixels.get(fileId);
        const areTilesBehind = pixelsOfTiles && appStore.isImageAvailable(frame) && pixelsOfTiles !== frame.backendPixels;
        return [
            ...(areTilesBehind ? ["the tiles are of other pixels than those of the backend"] : []),
            ...(isOld ? [`the image says that it shows its plane, but has the ${histogram}`] : []),
            ...(mean && median && pixelsOf(mean) !== pixelsOf(median) ? [`${mean} next to ${median}`] : [])
        ];
    };

    /** Does some things in a short time, and then waits until all is quiet. Does this again and again, and calls `check` each time. */
    const play = async (seed: number, failureRate: number, check: (log: string) => void, possible = actions) => {
        await start(seed, failureRate);
        const log: string[] = [];
        for (let round = 0; round < ROUND_COUNT; round++) {
            for (let steps = Math.ceil(random() * MAX_STEPS); steps > 0; steps--) {
                const name = pick(Object.keys(possible));
                log.push(name);
                await possible[name]();
                for (let time = random() < 0.4 ? 0 : random() ** 2 * 300; time > 0; time -= 20) {
                    await advance(Math.min(time, 20));
                    expect({done: log.join(", "), wrong: contradictions()}).toEqual({done: log.join(", "), wrong: []});
                }
            }
            appStore.animatorStore.stopAnimation();
            await settle();
            log.push("quiet");
            check(log.join(", "));
        }
        return log.join(", ");
    };

    const expectSameAsNewSession = async (log: string) => {
        const [shown, state] = [screen(), stateOf()];
        appStore.channelMapStore.setChannelMapEnabled(false);
        await openImage({x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: TIME_AXIS, index: state.time}]});
        await goTo(state);
        await settle();
        expect(waiting()).toEqual([]);
        expect({log, ...shown}).toEqual({log, ...screen()});
    };

    test.each(SEEDS)("shows what belongs to its settings, and the same as a new session with them (%i)", async seed => {
        const log = await play(seed, 0, done => expect({done, waiting: waiting(), wrong: wrongValues()}).toEqual({done, waiting: [], wrong: []}));
        await expectSameAsNewSession(log);
    });

    test.each(SEEDS)("shows its plane, and no result of the cache that is older than it, after another program has written the file (%i)", async seed => {
        await play(seed, 0, done => expect({done, waiting: waiting(), wrong: wrongValues()}).toEqual({done, waiting: [], wrong: []}), actionsWithFiles);
    });

    test.each(SEEDS)("waits for nothing after failures, and shows all when the user comes back later (%i)", async seed => {
        const log = await play(seed, 0.1, done => expect({done, waiting: waiting()}).toEqual({done, waiting: []}));

        server.settings.failureRate = 0;
        WORKERS.failureRate = 0;
        const frame = frameOf();
        const {channel, stokes} = frame.chosen;
        for (let i = 1; i <= SHAPE.depth; i++) {
            frame.setChannels((channel + i) % SHAPE.depth, stokes, true);
            await settle();
        }
        expect({log, waiting: waiting()}).toEqual({log, waiting: []});
        await expectSameAsNewSession(log);
    });
});
