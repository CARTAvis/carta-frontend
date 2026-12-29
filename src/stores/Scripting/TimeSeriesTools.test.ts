import {AppStore, TimeSeriesStore} from "stores";

import {getTimeSeries, setTimeSeries} from "./TimeSeriesTools";

describe("the time series of scripts", () => {
    const makeFrame = (fileId: number, properties: object) => ({id: fileId, filename: `image${fileId}.fits`, frameInfo: {fileId}, isPreview: false, ...properties});
    const late = makeFrame(1, {obsTimeMjdUtc: 12});
    const cube = makeFrame(2, {timeAxis: {axis: 3, times: [{mjdUtc: 11}, {mjdUtc: 13}]}});
    const early = makeFrame(3, {obsTimeMjdUtc: 10});
    const withoutTime = makeFrame(4, {});
    const withoutStart = makeFrame(5, {timeAxis: {axis: 3, times: [{value: 0}, {value: 1}]}});
    const preview = makeFrame(6, {obsTimeMjdUtc: 10, isPreview: true});
    let appStore: any;

    const refusalOf = (fileIds: unknown) => {
        try {
            setTimeSeries(appStore, fileIds as number[]);
        } catch (error) {
            return error;
        }
        return undefined;
    };

    beforeEach(() => {
        // The names are those of the store.
        expect(AppStore.Instance.timeSeriesStore).toBe(TimeSeriesStore.Instance);
        appStore = {frames: [late, cube, early, withoutTime, withoutStart, preview], isLoadingWorkspace: false, animatorStore: {isAnimationActive: false}, timeSeriesStore: TimeSeriesStore.Instance};
    });

    afterEach(() => TimeSeriesStore.Instance.clearMembers());

    test("has the times of all images in their order, whatever the order of the list is", () => {
        const expected = {
            fileIds: [3, 2, 1],
            steps: [
                {fileId: 3, timeIndex: null, mjdUtc: 10},
                {fileId: 2, timeIndex: 0, mjdUtc: 11},
                {fileId: 1, timeIndex: null, mjdUtc: 12},
                {fileId: 2, timeIndex: 1, mjdUtc: 13}
            ]
        };
        expect(setTimeSeries(appStore, [1, 2, 3])).toEqual(expected);
        expect(setTimeSeries(appStore, [3, 1, 2, 2])).toEqual(expected);
        expect(getTimeSeries(appStore)).toEqual(expected);
    });

    test("takes the place of the one before, and ends with an empty list", () => {
        setTimeSeries(appStore, [1, 2]);
        expect(setTimeSeries(appStore, [2, 3]).fileIds).toEqual([3, 2]);
        expect(setTimeSeries(appStore, [])).toEqual({fileIds: [], steps: []});
    });

    test.each([
        [4, "image4.fits cannot be in a time series. A valid DATE-OBS or MJD-OBS is required"],
        [5, "image5.fits cannot be in a time series. The file does not say on which date its times begin"],
        [6, "image6.fits cannot be in a time series. A preview"]
    ])("does not change when the image %d cannot be in it", (fileId, message) => {
        setTimeSeries(appStore, [1, 2]);
        expect(refusalOf([3, fileId])).toMatchObject({reason: "invalid_settings", parameter: "fileIds", message: expect.stringContaining(message)});
        expect(getTimeSeries(appStore).fileIds).toEqual([2, 1]);
    });

    test("does not change for an image that is not open, during an animation, or while a workspace loads", () => {
        setTimeSeries(appStore, [1, 2]);
        expect(refusalOf([1, 9])).toMatchObject({reason: "image_not_open"});
        expect(refusalOf(3)).toMatchObject({reason: "invalid_settings"});
        appStore.animatorStore.isAnimationActive = true;
        expect(refusalOf([3])).toMatchObject({reason: "animation_running"});
        appStore.isLoadingWorkspace = true;
        expect(refusalOf([3])).toMatchObject({reason: "workspace_loading"});
        expect(getTimeSeries(appStore).fileIds).toEqual([2, 1]);
    });
});
