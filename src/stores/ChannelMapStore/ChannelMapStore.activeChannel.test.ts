import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ImageType} from "enums";
import {TileService} from "services";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("stores", () => ({AppStore: {Instance: {animatorStore: {stopAnimation: rs.fn()}}}}));
rs.mock("services", () => ({TileService: {Instance: {hideChannelMap: rs.fn(), requestChannelMapTiles: rs.fn()}}}));

test("a delayed channel change does not reach the image that the user switches to", () => {
    rs.useFakeTimers();
    const createFrame = () => {
        const frame = {
            channel: 0,
            requiredChannel: 0,
            frameInfo: {fileInfoExtended: {depth: 12}},
            setChannel: rs.fn((channel: number) => {
                frame.requiredChannel = channel;
            })
        };
        return frame;
    };
    const frames = [createFrame(), createFrame()];
    const imageViewConfigStore = observable({visibleImages: [{type: ImageType.FRAME, store: frames[0]}]}, {}, {deep: false});
    Object.assign(AppStore.Instance, {imageViewConfigStore});
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);
    store.setNumColumns(1);
    store.setNumRows(1);

    store.setStartChannel(3);
    rs.advanceTimersByTime(200);
    expect(frames[0].setChannel).toHaveBeenCalledWith(3);

    frames[0].setChannel.mockClear();
    frames[0].requiredChannel = 0;
    store.setStartChannel(5);
    store.setStartChannel(0);
    rs.advanceTimersByTime(200);
    expect(frames[0].setChannel).not.toHaveBeenCalled();

    store.setStartChannel(6);
    store.setChannelMapEnabled(false);
    rs.advanceTimersByTime(200);
    expect(frames[0].setChannel).not.toHaveBeenCalled();

    store.setChannelMapEnabled(true);
    store.setStartChannel(4);
    runInAction(() => (imageViewConfigStore.visibleImages = [{type: ImageType.FRAME, store: frames[1]}]));
    rs.advanceTimersByTime(200);
    frames.forEach(frame => expect(frame.setChannel).not.toHaveBeenCalledWith(4));
    rs.useRealTimers();
});

test("a delayed channel change does not overwrite a channel chosen on the new page", () => {
    rs.useFakeTimers();
    const frame = {
        channel: 0,
        requiredChannel: 0,
        frameInfo: {fileInfoExtended: {depth: 12}},
        setChannel: rs.fn((channel: number) => {
            frame.requiredChannel = channel;
        })
    };
    const imageViewConfigStore = observable({visibleImages: [{type: ImageType.FRAME, store: frame}]}, {}, {deep: false});
    Object.assign(AppStore.Instance, {imageViewConfigStore});
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);
    store.setNumColumns(2);
    store.setNumRows(2);

    store.setStartChannel(4);
    frame.requiredChannel = 5;
    rs.advanceTimersByTime(200);

    expect(frame.setChannel).not.toHaveBeenCalledWith(4);
    rs.useRealTimers();
});

test("an earlier channel that is shown late does not move the map, and the channel that the user asks for does", () => {
    rs.useFakeTimers();
    const frame = observable({channel: 0, requiredChannel: 0, frameInfo: {fileInfoExtended: {depth: 12}}, setChannel: (channel: number) => runInAction(() => (frame.requiredChannel = channel))});
    const imageViewConfigStore = observable({visibleImages: [{type: ImageType.FRAME, store: frame}]}, {}, {deep: false});
    Object.assign(AppStore.Instance, {imageViewConfigStore});
    const store = new ChannelMapStore();
    store.setChannelMapEnabled(true);

    frame.setChannel(3);
    store.setStartChannel(6);
    rs.advanceTimersByTime(200);
    expect(frame.requiredChannel).toBe(6);
    runInAction(() => (frame.channel = 3));
    expect(store.startChannel).toBe(6);

    frame.setChannel(1);
    expect(store.startChannel).toBe(1);
    rs.useRealTimers();
});

test("asks for the channel of each panel, and ends the map of any other image first", () => {
    const frame = {frameInfo: {fileId: 7, fileInfoExtended: {depth: 12}}, channel: 0, requiredChannel: 0, requiredTiles: [[], {x: 0, y: 0}]};
    Object.assign(AppStore.Instance, {imageViewConfigStore: {visibleImages: [{type: ImageType.FRAME, store: frame}]}, preferenceStore: {imageCompressionQuality: 11}});
    const store = new ChannelMapStore();
    const {hideChannelMap, requestChannelMapTiles} = TileService.Instance;
    [hideChannelMap, requestChannelMapTiles].forEach(mock => rs.mocked(mock).mockClear());
    store.requestChannels(frame as unknown as FrameStore);
    expect(requestChannelMapTiles).not.toHaveBeenCalled();

    store.setChannelMapEnabled(true);
    store.setNumColumns(3);
    store.setNumRows(1);
    store.setChannelStep(4);
    store.requestChannels(frame as unknown as FrameStore);
    expect(hideChannelMap).toHaveBeenCalledWith([7]);
    expect(requestChannelMapTiles).toHaveBeenCalledWith(frame, {tiles: [], focusPoint: {x: 0, y: 0}, quality: 11}, [0, 4, 8]);
    expect(rs.mocked(hideChannelMap).mock.invocationCallOrder[0]).toBeLessThan(rs.mocked(requestChannelMapTiles).mock.invocationCallOrder[0]);
});
