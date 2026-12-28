import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ImageType} from "enums";
import {AppStore} from "stores";

import {ChannelMapStore} from "./ChannelMapStore";

rs.mock("stores", () => ({AppStore: {Instance: {}}}));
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
