import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {ImageType} from "enums";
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
