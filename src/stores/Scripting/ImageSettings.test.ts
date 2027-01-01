import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ClipRule, ConnectionStatus, FrameScaling, ImageType, SpectralSystem, SpectralType, SpectralUnit} from "enums";
import {SPECTRAL_COORDS_SUPPORTED} from "models/Spectral/SpectralDefinition";
import {AppStore, ChannelMapStore, ScriptingStore} from "stores";

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("setChannelMap", () => {
    function createSession(depth?: number) {
        const visibleImages = depth === undefined ? [] : [{type: ImageType.FRAME, store: {frameInfo: {fileInfoExtended: {depth}}}}];
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({imageViewConfigStore: {visibleImages}} as unknown as AppStore);
        const map = new ChannelMapStore();
        runInAction(() => map.setStartChannel(0));
        return {map, store: new ScriptingStore({channelMapStore: map} as unknown as AppStore)};
    }

    afterEach(() => rs.restoreAllMocks());

    test("sets all values at once, and keeps those that are left out", () => {
        const {map, store} = createSession(20);
        store.setChannelMap({startChannel: 19, step: 19, columns: 10, rows: 1});
        expect([map.startChannel, map.channelStep, map.numColumns, map.numRows]).toEqual([19, 19, 10, 1]);
        store.setChannelMap({columns: 3});
        expect([map.startChannel, map.channelStep, map.numColumns, map.numRows]).toEqual([19, 19, 3, 1]);
    });

    test("names the value that is not valid, and changes nothing then", () => {
        const {map, store} = createSession(20);
        const before = [map.startChannel, map.channelStep, map.numColumns, map.numRows];
        const parameterOf = (settings: object) => (errorOf(() => store.setChannelMap(settings)) as {parameter?: string})?.parameter;
        expect(parameterOf({columns: 4, startChannel: 20})).toBe("settings.startChannel");
        expect(parameterOf({startChannel: 1.5})).toBe("settings.startChannel");
        expect(parameterOf({columns: 4, step: 20})).toBe("settings.step");
        expect(parameterOf({startChannel: 3, columns: 11})).toBe("settings.columns");
        expect(parameterOf({step: 2, rows: 0})).toBe("settings.rows");
        expect([map.startChannel, map.channelStep, map.numColumns, map.numRows]).toEqual(before);
    });

    test("without an image there is no start channel, and the only step is 1", () => {
        const {store} = createSession();
        expect(errorOf(() => store.setChannelMap({startChannel: 0}))).toMatchObject({reason: "image_not_open", parameter: "settings.startChannel"});
        expect(errorOf(() => store.setChannelMap({step: 2}))).toMatchObject({message: "The step must be a whole number from 1 to 1, because no image is open"});
        expect(errorOf(() => store.setChannelMap({step: 1, rows: 3}))).toBeUndefined();
    });
});

describe("setRasterScaling", () => {
    function createSession() {
        const renderConfig = {scaling: FrameScaling.LOG, setScaling: rs.fn(), setAlpha: rs.fn(), setGamma: rs.fn()};
        const store = new ScriptingStore({frames: [{frameInfo: {fileId: 3}, renderConfig}]} as unknown as AppStore);
        const calls = () => [renderConfig.setScaling, renderConfig.setAlpha, renderConfig.setGamma].map(setter => setter.mock.calls.flat());
        return {store, renderConfig, calls};
    }

    test("sets what is given, with the alpha of the scaling that will be used", () => {
        const {store, calls} = createSession();
        store.setRasterScaling(3, {scaling: FrameScaling.SINH, alpha: 3, gamma: 0.01});
        store.setRasterScaling(3, {alpha: 1000000});
        expect(calls()).toEqual([[FrameScaling.SINH], [3, 1000000], [0.01]]);
    });

    test("names the value that is not valid, and changes nothing then", () => {
        const {store, renderConfig, calls} = createSession();
        const check = (settings: object, parameter: string, message: string) => expect(errorOf(() => store.setRasterScaling(3, settings))).toMatchObject({parameter, message: expect.stringContaining(message)});
        check({alpha: 0.05}, "settings.alpha", "The alpha of the LOG scaling must be a number from 0.1 to 1000000");
        check({scaling: FrameScaling.SINH, alpha: 5}, "settings.alpha", "from 0.05 to 3");
        check({scaling: FrameScaling.GAMMA, alpha: 1}, "settings.alpha", "The GAMMA scaling does not use an alpha value");
        check({scaling: FrameScaling.SQRT, gamma: 20}, "settings.gamma", "from 0.01 to 10");
        check({scaling: FrameScaling.CUSTOM}, "settings.scaling", "no scaling");
        check({gamma: null}, "settings.gamma", "must be a number");
        renderConfig.scaling = FrameScaling.LINEAR;
        check({alpha: 5}, "settings.alpha", "The LINEAR scaling does not use an alpha value");
        expect(calls()).toEqual([[], [], []]);
        expect(errorOf(() => store.setRasterScaling(4, {gamma: 1}))).toMatchObject({reason: "image_not_open", parameter: undefined});
    });
});

describe("setClip", () => {
    function createSession(histogram: object = {bins: [1]}) {
        const renderConfig = observable({clipRule: null as ClipRule | null, clipRegionId: null as number | null, isClipRulePending: false, histogram: {} as object | undefined});
        const setClipRegion = rs.fn((id: number | null) => runInAction(() => (renderConfig.clipRegionId = id)));
        const setClipRule = rs.fn((rule: ClipRule) => runInAction(() => Object.assign(renderConfig, {clipRule: rule, isClipRulePending: true})));
        const setters = {setClipRegion, setClipRule, setPercentileRank: rs.fn(), setClipRegionHistogram: rs.fn()};
        Object.assign(renderConfig, setters);
        const animatorStore = observable({isAnimationActive: false});
        const region = {regionId: 5, isClosedRegion: true, regionType: 3, controlPoints: [], rotation: 0};
        const getRegion = (id: number) => [region, {...region, regionId: 6, isClosedRegion: false}].find(({regionId}) => regionId === id);
        const frame = observable(
            {
                frameInfo: {fileId: 3},
                renderConfig,
                getRegion,
                regionSet: {regions: [region]},
                shownChannel: 0,
                shownStokes: 0,
                chosen: {},
                requested: {},
                isChosenPlaneShown: true,
                get isRangeKnown(): boolean {
                    return frame.isChosenPlaneShown && !renderConfig.isClipRulePending;
                }
            },
            {},
            {deep: false}
        );
        const cancel = rs.fn();
        const calculate = rs.fn(() => ({result: Promise.resolve({result: histogram}) as Promise<unknown>, cancel}));
        const frames = observable.array([frame], {deep: false});
        const store = new ScriptingStore({
            frames,
            isLoadingWorkspace: false,
            imageViewConfigStore: {
                get visibleFrames() {
                    return frames;
                }
            },
            animatorStore,
            backendService: {connectionStatus: ConnectionStatus.ACTIVE},
            regionAnalyses: {calculate}
        } as unknown as AppStore);
        return {frame, frames, renderConfig, setters, animatorStore, calculate, cancel, store};
    }

    test("ends after the rule is applied", async () => {
        const {frame, renderConfig, store} = createSession();
        runInAction(() => (frame.isChosenPlaneShown = false));
        let isDone = false;
        const done = store.setClip(3, {rule: ClipRule.AUTO}).then(() => (isDone = true));
        await Promise.resolve();
        expect([renderConfig.clipRule, isDone]).toEqual([ClipRule.AUTO, false]);
        // The rule was applied to the channel before the one that the script has just set.
        runInAction(() => (renderConfig.isClipRulePending = false));
        await Promise.resolve();
        expect(isDone).toBe(false);
        runInAction(() => (frame.isChosenPlaneShown = true));
        await done;
    });

    test("uses the region as it is now, and the image without one", async () => {
        const {setters, calculate, store} = createSession();
        await store.setClip(3, {percentile: 99, regionId: 5});
        expect(calculate).toHaveBeenCalledWith(expect.objectContaining({kind: "histogram", plane: expect.objectContaining({channel: 0})}));
        expect(setters.setClipRegionHistogram).toHaveBeenCalledWith({bins: [1]});
        expect(setters.setPercentileRank.mock.calls).toEqual([[99]]);
        // The GUI has no button for this one.
        await store.setClip(3, {percentile: 97});
        expect(setters.setClipRegion.mock.calls).toEqual([[5], [null]]);
        expect(setters.setPercentileRank.mock.calls).toEqual([[99], [97], [-1]]);
    });

    test("refuses a region without pixels", async () => {
        const {store, setters} = createSession({bins: [0]});
        await expect(store.setClip(3, {percentile: 99, regionId: 5})).rejects.toMatchObject({reason: "unsupported_region", parameter: "settings.regionId"});
        Object.values(setters).forEach(setter => expect(setter).not.toHaveBeenCalled());
    });

    test("ends when the image closes while the region is read, and changes nothing", async () => {
        const {store, setters, frames, calculate, cancel} = createSession();
        calculate.mockReturnValue({result: new Promise(() => {}), cancel});
        const done = store.setClip(3, {percentile: 99, regionId: 5});
        await new Promise(resolve => setTimeout(resolve, 0));
        runInAction(() => frames.clear());
        await expect(done).rejects.toMatchObject({reason: "image_closed"});
        expect(cancel).toHaveBeenCalled();
        Object.values(setters).forEach(setter => expect(setter).not.toHaveBeenCalled());
    });

    test("does not wait for an image that is not shown, or for an animation", async () => {
        const hidden = createSession();
        runInAction(() => (hidden.renderConfig.histogram = undefined));
        await hidden.store.setClip(3, {rule: ClipRule.AUTO});
        const animated = createSession();
        runInAction(() => (animated.animatorStore.isAnimationActive = true));
        await animated.store.setClip(3, {rule: ClipRule.ZSCALE, regionId: 5});
        expect([animated.renderConfig.clipRule, animated.renderConfig.clipRegionId]).toEqual([ClipRule.ZSCALE, 5]);
    });

    test("names what is not valid, and changes nothing then", async () => {
        const {setters, store} = createSession();
        await expect(store.setClip(3, {rule: "percentile" as ClipRule})).rejects.toMatchObject({parameter: "settings.rule", message: "CARTA has no clip rule percentile. It has: auto, zscale"});
        await expect(store.setClip(3, {percentile: 101})).rejects.toMatchObject({parameter: "settings.percentile"});
        await expect(store.setClip(3, {percentile: 99, regionId: 6})).rejects.toMatchObject({reason: "unsupported_region", parameter: "settings.regionId"});
        await expect(store.setClip(3, {percentile: 99, rule: ClipRule.AUTO})).rejects.toMatchObject({reason: "invalid_settings"});
        await expect(store.setClip(3, {regionId: 5})).rejects.toMatchObject({reason: "invalid_settings"});
        await expect(store.setClip(4, {rule: ClipRule.AUTO})).rejects.toMatchObject({reason: "image_not_open"});
        Object.values(setters).forEach(setter => expect(setter).not.toHaveBeenCalled());
    });
});

describe("the spectral axis", () => {
    function createSession(types: SpectralType[] = [SpectralType.VRAD, SpectralType.FREQ, SpectralType.CHANNEL], systems = [SpectralSystem.LSRK, SpectralSystem.BARY]) {
        const frame = {
            frameInfo: {fileId: 3},
            spectralSystemsSupported: systems,
            spectralCoordsSupported: new Map([...SPECTRAL_COORDS_SUPPORTED].filter(([, {type}]) => types.includes(type))),
            setSpectralSystem: rs.fn(),
            setSpectralCoordinate: rs.fn()
        };
        return {frame, store: new ScriptingStore({frames: [frame]} as unknown as AppStore)};
    }

    test("sets a system and a coordinate, with the default unit of the type", () => {
        const {frame, store} = createSession();
        store.setSpectralSystem(3, SpectralSystem.BARY);
        store.setSpectralCoordinate(3, SpectralType.VRAD, SpectralUnit.MS);
        store.setSpectralCoordinate(3, SpectralType.FREQ);
        expect(frame.setSpectralSystem.mock.calls).toEqual([[SpectralSystem.BARY]]);
        expect(frame.setSpectralCoordinate.mock.calls).toEqual([["Radio velocity (m/s)"], ["Frequency (GHz)"]]);
    });

    test("names what the image cannot use, with what it can", () => {
        const {frame, store} = createSession();
        expect(errorOf(() => store.setSpectralSystem(3, SpectralSystem.TOPO))).toMatchObject({parameter: "system", message: "The image cannot use the spectral system TOPOCENT. It can use: LSRK, BARYCENT"});
        expect(errorOf(() => store.setSpectralCoordinate(3, SpectralType.VOPT))).toMatchObject({parameter: "type", message: "The image cannot use the spectral type VOPT. It can use: VRAD, FREQ"});
        expect(errorOf(() => store.setSpectralCoordinate(3, SpectralType.VRAD, SpectralUnit.HZ))).toMatchObject({parameter: "unit", message: "The spectral type VRAD cannot have the unit Hz. It can have: km/s, m/s"});
        expect(errorOf(() => store.setSpectralSystem(4, SpectralSystem.LSRK))).toMatchObject({reason: "image_not_open"});
        const plain = createSession([SpectralType.CHANNEL], []);
        expect(errorOf(() => plain.store.setSpectralSystem(3, SpectralSystem.LSRK))).toMatchObject({parameter: "system", message: expect.stringContaining("no spectral system")});
        expect(errorOf(() => plain.store.setSpectralCoordinate(3, SpectralType.VRAD))).toMatchObject({parameter: "type", message: expect.stringContaining("no spectral axis")});
        [frame, plain.frame].forEach(({setSpectralSystem, setSpectralCoordinate}) => expect([setSpectralSystem, setSpectralCoordinate].flatMap(setter => setter.mock.calls)).toEqual([]));
    });
});

describe("setOffsetCoordinates", () => {
    function createSession(more: object = {}) {
        const frame = {
            frameInfo: {fileId: 3},
            isValidWcs: true,
            isPVImage: false,
            isSwappedZ: false,
            isUVImage: false,
            isOffsetCoord: false,
            center: {x: 50, y: 60},
            offsetCenter: undefined as {x: number; y: number} | undefined,
            setOffsetCenter: rs.fn((x: number, _y: number) => x < 100),
            toggleOffsetCoord: rs.fn(() => (frame.isOffsetCoord = !frame.isOffsetCoord)),
            ...more
        };
        return {frame, store: new ScriptingStore({frames: [frame]} as unknown as AppStore)};
    }

    test("shows them once, with the given center, and hides them again", () => {
        const {frame, store} = createSession();
        store.setOffsetCoordinates(3, {isShown: false});
        expect(frame.toggleOffsetCoord).not.toHaveBeenCalled();
        store.setOffsetCoordinates(3, {isShown: true, center: {x: 1, y: 2}});
        store.setOffsetCoordinates(3, {isShown: true, center: {x: 3, y: 4}});
        expect(frame.setOffsetCenter.mock.calls).toEqual([
            [1, 2],
            [3, 4]
        ]);
        expect(frame.isOffsetCoord).toBe(true);
        store.setOffsetCoordinates(3, {isShown: false});
        expect(frame.isOffsetCoord).toBe(false);
    });

    test("refuses an image that cannot have them, and a center that is not on the sky", () => {
        const check = (more: object, settings: object, expected: object) => {
            const {frame, store} = createSession(more);
            expect(errorOf(() => store.setOffsetCoordinates(3, settings as never))).toMatchObject(expected);
            expect(frame.toggleOffsetCoord).not.toHaveBeenCalled();
        };
        check({isValidWcs: false}, {isShown: true}, {parameter: "settings.isShown", message: expect.stringContaining("valid WCS")});
        check({isPVImage: true}, {isShown: true}, {parameter: "settings.isShown", message: expect.stringContaining("not available for PV")});
        check({}, {isShown: 1}, {parameter: "settings.isShown"});
        check({}, {isShown: false, center: {x: 1, y: 2}}, {parameter: undefined});
        check({}, {isShown: true, center: {x: null, y: 2}}, {parameter: "settings.center"});
        check({}, {isShown: true, center: {x: 200, y: 2}}, {parameter: "settings.center", message: "The offset center (200, 2) is not on the sky"});
        // Without a center, no argument is wrong.
        check({center: {x: 200, y: 2}}, {isShown: true}, {reason: "center_not_on_sky", parameter: undefined, message: expect.stringContaining("give a center")});
        check({offsetCenter: {x: 200, y: 2}}, {isShown: true}, {reason: "center_not_on_sky"});
    });

    test("hides them always, and keeps the center of those that are on", () => {
        const {frame, store} = createSession({isValidWcs: false, isOffsetCoord: true, center: {x: 200, y: 2}});
        store.setOffsetCoordinates(3, {isShown: false});
        expect(frame.isOffsetCoord).toBe(false);

        const shown = createSession({isOffsetCoord: true, center: {x: 200, y: 2}});
        shown.store.setOffsetCoordinates(3, {isShown: true});
        expect(shown.frame.setOffsetCenter).not.toHaveBeenCalled();
        shown.store.setOffsetCoordinates(3, {isShown: true, center: {x: 7, y: 8}});
        expect(shown.frame.setOffsetCenter.mock.calls).toEqual([[7, 8]]);
        expect(shown.frame.toggleOffsetCoord).not.toHaveBeenCalled();
    });
});
