import {rs} from "@rstest/core";

import {RegionId, RegionsType} from "enums";
import {AppStore, type FrameStore} from "stores";

import {ACTIVE_FILE_ID, RegionWidgetStore} from "./RegionWidgetStore";

describe("RegionWidgetStore.effectiveRegionId", () => {
    const createWidgetOn = (activeFileId: number): RegionWidgetStore => {
        const frames = [0, 1].map(fileId => ({frameInfo: {fileId}, regionSet: {regions: [], focusedRegion: null}})) as unknown as FrameStore[];
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames, activeFrame: frames[activeFileId], getFrame: (fileId: number) => frames[fileId]} as unknown as AppStore);
        const widget = new RegionWidgetStore(RegionsType.LINE);
        widget.setRegionId(ACTIVE_FILE_ID, RegionId.NONE);
        widget.setRegionId(0, 1);
        return widget;
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("is the region of the image that the widget is set to", () => {
        const widget = createWidgetOn(1);
        widget.setFileId(0);
        expect(widget.effectiveRegionId).toBe(1);
    });

    test("is the selected region of the active image when the widget follows it", () => {
        expect(createWidgetOn(0).effectiveRegionId).toBe(1);
    });

    test("is no region when none was selected on the active image", () => {
        expect(createWidgetOn(1).effectiveRegionId).toBeNull();
    });

    test.each([
        [RegionsType.CLOSED, RegionId.IMAGE],
        [RegionsType.CLOSED_AND_POINT, RegionId.CURSOR],
        [RegionsType.POINT_AND_LINES, RegionId.CURSOR],
        [RegionsType.LINE, null]
    ])("is not a selected annotation in a widget for %s", (type, expected) => {
        const frame = {frameInfo: {fileId: 0}, regionSet: {regions: [], focusedRegion: {regionId: 5, isAnnotation: true, isClosedRegion: false}}} as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, getFrame: () => frame} as unknown as AppStore);
        expect(new RegionWidgetStore(type).effectiveRegionId).toBe(expected);
    });
});
