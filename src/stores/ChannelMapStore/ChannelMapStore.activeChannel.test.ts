import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ImageType} from "enums";
import {NO_CHANNEL, TileService} from "services";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {getTransformedChannels} from "utilities";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("stores", () => ({AppStore: {Instance: {animatorStore: {stopAnimation: rs.fn()}, frames: [], isImageAvailable: rs.fn(() => true), contourFrames: new Map(), vectorOverlayFrames: new Map()}}}));
rs.mock("utilities", () => ({getTransformedChannels: rs.fn()}));
rs.mock("services", () => ({NO_CHANNEL: -1, TileService: {Instance: {hideChannelMap: rs.fn(), requestChannelMapTiles: rs.fn(), isChannelMapShown: rs.fn(() => true)}}}));

const NO_LINES = {contours: [], vectors: []};

/** A store with one panel of the first image, and the channels that the images are set to */
function createPagedMap() {
    const channelsSet: number[][] = [[], []];
    const createFrame = (index: number) => {
        const frame = observable({
            requested: {channel: 0, stokes: 0},
            chosen: {channel: 0, stokes: 0},
            frameInfo: {fileInfoExtended: {depth: 12}},
            shown: {channel: 0},
            renderConfig: {isRangeOfChannel: true, isClipRulePending: false},
            get isRangeKnown() {
                return frame.shown.channel === frame.chosen.channel && !frame.renderConfig.isClipRulePending;
            },
            setChannel: (channel: number) => {
                channelsSet[index].push(channel);
                runInAction(() => (frame.chosen = {...frame.chosen, channel: channel}));
            }
        });
        return frame;
    };
    const frames = [0, 1].map(createFrame);
    const imageViewConfigStore = observable({visibleImages: [{type: ImageType.FRAME, store: frames[0]}]}, {}, {deep: false});
    Object.assign(AppStore.Instance, {imageViewConfigStore});
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);
    store.setNumColumns(1);
    store.setNumRows(1);
    return {frames, imageViewConfigStore, store, channelsSet};
}

test("a new page sets the channel at once, and quick pages only the last one", () => {
    rs.useFakeTimers();
    const {store, channelsSet} = createPagedMap();
    store.setStartChannel(3);
    expect(channelsSet).toEqual([[3], []]);
    store.setStartChannel(4);
    store.setStartChannel(5);
    expect(channelsSet).toEqual([[3], []]);
    rs.advanceTimersByTime(200);
    expect(channelsSet).toEqual([[3, 5], []]);
    rs.useRealTimers();
});

test("a delayed channel change does not reach a closed map or the image that the user switches to", () => {
    rs.useFakeTimers();
    const {frames, imageViewConfigStore, store, channelsSet} = createPagedMap();
    store.setStartChannel(3);
    store.setStartChannel(4);
    store.setChannelMapEnabled(false);
    rs.advanceTimersByTime(400);
    expect(channelsSet).toEqual([[3], []]);

    store.setChannelMapEnabled(true);
    store.setStartChannel(6);
    store.setStartChannel(7);
    runInAction(() => (imageViewConfigStore.visibleImages = [{type: ImageType.FRAME, store: frames[1]}]));
    rs.advanceTimersByTime(400);
    expect(channelsSet[0]).not.toContain(7);
    expect(channelsSet[1]).not.toContain(7);
    rs.useRealTimers();
});

test("a delayed channel change does not overwrite a channel chosen on the new page", () => {
    rs.useFakeTimers();
    const {frames, store, channelsSet} = createPagedMap();
    store.setNumColumns(2);
    store.setNumRows(2);
    store.setStartChannel(4);
    store.setStartChannel(8);
    frames[0].setChannel(9);
    rs.advanceTimersByTime(400);
    expect(channelsSet[0]).toEqual([4, 9]);
    rs.useRealTimers();
});

test("waits for the clip range of a new page, but not for a range that stays", () => {
    const {frames, store} = createPagedMap();
    const {renderConfig} = frames[0];
    const change = (changes: Partial<typeof renderConfig>) => {
        runInAction(() => Object.assign(renderConfig, changes));
        return store.isWaitingForRange;
    };
    expect(store.isWaitingForRange).toBe(false);
    store.setStartChannel(3);
    expect(store.isWaitingForRange).toBe(true);
    expect(change({isRangeOfChannel: false})).toBe(false);
    expect(change({isRangeOfChannel: true})).toBe(true);
    // The quantiles of a clip rule come after the histogram.
    runInAction(() => (frames[0].shown = {channel: 3}));
    expect(change({isClipRulePending: true})).toBe(true);
    expect(change({isClipRulePending: false})).toBe(false);
    runInAction(() => (frames[0].shown = {channel: 2}));
    expect(store.isWaitingForRange).toBe(true);
    store.setChannelMapEnabled(false);
    expect(store.isWaitingForRange).toBe(false);
});

test("an earlier channel that is shown late does not move the map, and the channel that the user asks for does", () => {
    rs.useFakeTimers();
    const frame = observable({
        requested: {channel: 0, stokes: 0},
        chosen: {channel: 0, stokes: 0},
        frameInfo: {fileInfoExtended: {depth: 12}},
        setChannel: (channel: number) => runInAction(() => (frame.chosen = {...frame.chosen, channel: channel}))
    });
    const imageViewConfigStore = observable({visibleImages: [{type: ImageType.FRAME, store: frame}]}, {}, {deep: false});
    Object.assign(AppStore.Instance, {imageViewConfigStore});
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);

    frame.setChannel(3);
    store.setStartChannel(6);
    rs.advanceTimersByTime(200);
    expect(frame.chosen.channel).toBe(6);
    runInAction(() => (frame.requested = {channel: 3, stokes: 0}));
    expect(store.startChannel).toBe(6);

    frame.setChannel(1);
    expect(store.startChannel).toBe(1);
    rs.useRealTimers();
});

test("asks for the channel of each panel, and ends the map of any other image first", () => {
    const frame = {frameInfo: {fileId: 7, fileInfoExtended: {depth: 12}}, requested: {channel: 0, stokes: 0}, chosen: {channel: 0, stokes: 0}, requiredTiles: [[], {x: 0, y: 0}], mapLines: {show: () => NO_LINES}};
    Object.assign(AppStore.Instance, {imageViewConfigStore: {visibleImages: [{type: ImageType.FRAME, store: frame}]}, preferenceStore: {imageCompressionQuality: 11}});
    const store = new ChannelMapStore();
    const {hideChannelMap, requestChannelMapTiles} = TileService.Instance;
    [hideChannelMap, requestChannelMapTiles].forEach(mock => rs.mocked(mock).mockClear());
    store.requestChannels();
    expect(requestChannelMapTiles).not.toHaveBeenCalled();

    store.setChannelMapEnabled(true);
    store.setNumColumns(3);
    store.setNumRows(1);
    store.setChannelStep(4);
    store.requestChannels();
    expect(hideChannelMap).toHaveBeenCalledWith([7]);
    expect(requestChannelMapTiles).toHaveBeenCalledWith(frame, {tiles: [], focusPoint: {x: 0, y: 0}, quality: 11}, [0, 4, 8], NO_LINES);
    expect(rs.mocked(hideChannelMap).mock.invocationCallOrder[0]).toBeLessThan(rs.mocked(requestChannelMapTiles).mock.invocationCallOrder[0]);
});

test("shows the visible layers of a color blending, each with its own channels", () => {
    const createLayer = (fileId: number, depth: number, channel = 0) =>
        ({
            frameInfo: {fileId, fileInfoExtended: {depth}},
            requested: {channel, stokes: 0},
            chosen: {channel, stokes: 0},
            requiredTiles: [[], {x: 0, y: 0}],
            renderConfig: {isVisible: true},
            wcsInfo3D: fileId,
            mapLines: {show: () => NO_LINES}
        }) as unknown as FrameStore & {
            renderConfig: {isVisible: boolean};
        };
    const [base, matched, other] = [createLayer(1, 12), createLayer(2, 3), createLayer(3, 9, 5)];
    Object.assign(base, {spectralSiblings: [matched]});
    const blending = {baseFrame: base, frames: [base, matched, other], isRasterVisible: true};
    Object.assign(AppStore.Instance, {imageViewConfigStore: {visibleImages: [{type: ImageType.COLOR_BLENDING, store: blending}]}, spectralMatchingType: "VRAD", preferenceStore: {imageCompressionQuality: 11}});
    rs.mocked(getTransformedChannels).mockReturnValue([-0.6, -0.4, 1.2, 1.4, 2.4, 2.6, NaN]);
    const store = new ChannelMapStore();
    store.setNumColumns(7);
    store.setNumRows(1);

    expect([base, matched, other].map(frame => store.channelsOf(frame))).toEqual([
        [0, 1, 2, 3, 4, 5, 6],
        [NO_CHANNEL, 0, 1, 1, 2, NO_CHANNEL, NO_CHANNEL],
        [5, 5, 5, 5, 5, 5, 5]
    ]);
    expect(getTransformedChannels).toHaveBeenCalledWith(1, 2, "VRAD", [0, 1, 2, 3, 4, 5, 6]);

    matched.renderConfig.isVisible = false;
    store.setChannelMapEnabled(true);
    const {hideChannelMap, requestChannelMapTiles} = TileService.Instance;
    [hideChannelMap, requestChannelMapTiles].forEach(mock => rs.mocked(mock).mockClear());
    store.requestChannels();
    expect(hideChannelMap).toHaveBeenCalledWith([1, 3]);
    expect(rs.mocked(requestChannelMapTiles).mock.calls.map(([frame, , channels]) => [frame.frameInfo.fileId, channels[0]])).toEqual([
        [1, 0],
        [3, 5]
    ]);

    blending.isRasterVisible = false;
    expect(new ChannelMapStore().streamedFrames).toEqual([]);
});

test("matches layers by the number of the channel, with every nth channel", () => {
    const matched = {frameInfo: {fileInfoExtended: {depth: 5}}} as FrameStore;
    const base = {frameInfo: {fileInfoExtended: {depth: 12}}, spectralSiblings: [matched]};
    Object.assign(AppStore.Instance, {imageViewConfigStore: {visibleImages: [{type: ImageType.FRAME, store: base}]}, spectralMatchingType: "CHANNEL"});
    rs.mocked(getTransformedChannels).mockImplementation((_from, _to, _type, list) => list);
    const store = new ChannelMapStore();
    store.setNumColumns(3);
    store.setNumRows(1);
    store.setChannelStep(4);
    expect(store.channelsOf(matched)).toEqual([0, 4, NO_CHANNEL]);

    // Only the channels in the panels are converted.
    rs.mocked(getTransformedChannels).mockImplementation((_from, _to, _type, list) => list.map(channel => channel / 2));
    Object.assign(AppStore.Instance, {spectralMatchingType: "VRAD"});
    expect(new ChannelMapStore().channelsOf(matched)).toEqual([0, 1, 1, 2]);
    const stepped = new ChannelMapStore();
    stepped.setNumColumns(3);
    stepped.setNumRows(1);
    stepped.setChannelStep(4);
    expect(stepped.channelsOf(matched)).toEqual([0, 2, 4]);
});

test("asks for nothing of an image that the backend does not have yet after a reconnect, and asks when it is there", () => {
    rs.useFakeTimers();
    const createLayer = (fileId: number) => ({
        frameInfo: {fileId, fileInfoExtended: {depth: 12}},
        requested: {channel: 0, stokes: 0},
        chosen: {channel: 0, stokes: 0},
        requiredFrameView: {},
        requiredTiles: [[], {x: 0, y: 0}],
        renderConfig: {isVisible: true},
        mapLines: {show: () => NO_LINES, clear: rs.fn()}
    });
    const [cube, moment] = [createLayer(1), createLayer(2)] as unknown as FrameStore[];
    const blending = {baseFrame: cube, frames: [cube, moment], isRasterVisible: true};
    const missing = observable.set<FrameStore>([moment], {deep: false});
    rs.mocked(AppStore.Instance.isImageAvailable).mockImplementation(frame => !missing.has(frame));
    Object.assign(AppStore.Instance, {frames: [cube, moment], imageViewConfigStore: {visibleImages: [{type: ImageType.COLOR_BLENDING, store: blending}]}, preferenceStore: {imageCompressionQuality: 11}});
    const {requestChannelMapTiles} = TileService.Instance;
    rs.mocked(requestChannelMapTiles).mockClear();
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);
    const asked = () => rs.mocked(requestChannelMapTiles).mock.calls.map(([frame]) => frame.frameInfo.fileId);
    store.requestChannels();
    expect(new Set(asked())).toEqual(new Set([1]));

    runInAction(() => missing.clear());
    rs.advanceTimersByTime(200);
    expect(asked()).toContain(2);
    store.setChannelMapEnabled(false);
    rs.mocked(AppStore.Instance.isImageAvailable).mockImplementation(() => true);
    rs.useRealTimers();
});

test("asks for the lines of the image and of matched ones, which need no tiles, and forgets those of images that left the map", () => {
    const createImage = (fileId: number, channel: number) => ({
        frameInfo: {fileId, fileInfoExtended: {depth: 12}},
        chosen: {channel, stokes: 2},
        requiredTiles: [[fileId], {x: 0, y: 0}],
        requested: {channel, stokes: 2},
        mapLines: {show: rs.fn((_stokes: number, contours: number[], vectors: number[]) => ({contours, vectors})), clear: rs.fn()}
    });
    const [shown, continuum, closed] = [createImage(1, 0), createImage(2, 5), createImage(3, 0)];
    Object.assign(AppStore.Instance, {
        frames: [shown, continuum, closed],
        imageViewConfigStore: {visibleImages: [{type: ImageType.FRAME, store: shown}]},
        contourFrames: new Map([[shown, [shown, continuum]]]),
        vectorOverlayFrames: new Map([[shown, [continuum]]]),
        preferenceStore: {imageCompressionQuality: 11}
    });
    const {hideChannelMap, requestChannelMapTiles, isChannelMapShown} = TileService.Instance;
    [hideChannelMap, requestChannelMapTiles].forEach(mock => rs.mocked(mock).mockClear());
    rs.mocked(isChannelMapShown).mockImplementation(fileId => fileId !== 3);
    const store = new ChannelMapStore();
    store.setNumColumns(2);
    store.setNumRows(1);
    store.setChannelMapEnabled(true);
    store.requestChannels();

    expect(hideChannelMap).toHaveBeenCalledWith([1, 2]);
    expect(closed.mapLines.clear).toHaveBeenCalled();
    expect(shown.mapLines.clear).not.toHaveBeenCalled();
    expect(shown.mapLines.show).toHaveBeenCalledWith(2, [0, 1], []);
    // An image that is not spectrally matched has its own channel in all panels.
    expect(continuum.mapLines.show).toHaveBeenCalledWith(2, [5, 5], [5, 5]);
    expect(rs.mocked(requestChannelMapTiles).mock.calls.map(([frame, {tiles}, channels, lines]) => [frame, tiles, channels, lines])).toEqual([
        [shown, [1], [0, 1], {contours: [0, 1], vectors: []}],
        [continuum, [], [5, 5], {contours: [5, 5], vectors: [5, 5]}]
    ]);

    store.setChannelMapEnabled(false);
    expect(shown.mapLines.clear).toHaveBeenCalled();
});
