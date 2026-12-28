import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";

import {LayerListSettingsTabs} from "enums";
import {AppStore, WidgetsStore} from "stores";

import {LayerListSettingsPanelComponent} from "./LayerListSettingsPanelComponent";

test("renders without crashing when Active is selected and activeFrameIndex is -1 with more than 10 frames", () => {
    const widgetStore = {
        settingsTabId: LayerListSettingsTabs.REST_FREQ,
        setSettingsTabId: rs.fn(),
        selectedFrameIndex: -1,
        setSelectedFrameIndex: rs.fn(),
        resetSelectedFrameIndex: rs.fn(),
        restFreqFrameOptions: [
            {label: "Active", frameIndex: -1, active: false, disable: false},
            {label: "0: image.fits", frameIndex: 0, active: false, disable: false}
        ]
    };
    rs.spyOn(WidgetsStore, "Instance", "get").mockReturnValue({
        layerListWidgets: new Map([["layer-list", widgetStore]])
    } as unknown as WidgetsStore);
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        frameNum: 11,
        activeFrameIndex: -1,
        frames: [],
        spectralMatchingType: 0,
        isDarkTheme: false
    } as unknown as AppStore);

    try {
        render(<LayerListSettingsPanelComponent id="layer-list" docked={true} />);
        expect(screen.queryByPlaceholderText("Rest frequency")).toBeNull();
    } finally {
        rs.restoreAllMocks();
    }
});
