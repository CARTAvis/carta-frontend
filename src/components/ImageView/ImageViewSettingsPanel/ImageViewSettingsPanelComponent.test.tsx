import * as React from "react";
import {Intent} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {fireEvent, render, screen, within} from "@testing-library/react";
import axios from "axios";
import {observable, runInAction} from "mobx";

import {SystemType} from "enums";
import {BeamOverlayMode} from "enums/overlay";
import {AppStore} from "stores";
import {OverlayBeamStore} from "stores/Frame";

import {ImageViewSettingsPanelComponent} from "./ImageViewSettingsPanelComponent";

interface TestFrame {
    id: number;
    isPVImage: boolean;
}

interface TestableImageViewSettingsPanelComponent {
    restFrameShiftInputIntent: Intent;
    componentWillUnmount: () => void;
}

describe("ImageViewSettingsPanelComponent beam placement", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([false, true])("uses the selected image's per-plane beam status (%s) instead of the displayed image's", hasSelectedPerPlaneBeams => {
        rs.spyOn(axios, "get").mockResolvedValue({data: []});
        const realApp = AppStore.Instance;
        const beamSettings = new OverlayBeamStore();
        const getFrame = rs.fn().mockReturnValue({shouldShowBeamForAllChannels: hasSelectedPerPlaneBeams});
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: undefined,
            overlaySettings: {...realApp.overlaySettings, beam: {selectedFileId: 23, isSelectedFrameValid: true, settingsForDisplay: beamSettings}},
            preferenceStore: realApp.preferenceStore,
            imageViewConfigStore: realApp.imageViewConfigStore,
            channelMapStore: {isChannelMapEnabled: true, displayedFrame: {shouldShowBeamForAllChannels: !hasSelectedPerPlaneBeams}},
            getFrame,
            frameNames: [],
            frameNum: 2,
            widgetsStore: {},
            isDarkTheme: false
        } as unknown as AppStore);

        render(React.createElement(ImageViewSettingsPanelComponent, {} as any));
        fireEvent.click(screen.getByRole("tab", {name: "Beam"}));

        expect(getFrame).toHaveBeenCalledWith(23);
        expect(screen.getByRole("option", {name: "Bottom-left panel only"})).toHaveProperty("disabled", hasSelectedPerPlaneBeams);
        const placement = screen.getByDisplayValue(hasSelectedPerPlaneBeams ? "All panels" : "Bottom-left panel only");
        expect(placement).toHaveValue(hasSelectedPerPlaneBeams ? BeamOverlayMode.AllPanels : BeamOverlayMode.BottomLeft);
        expect(beamSettings.channelMapMode).toBe(BeamOverlayMode.BottomLeft);
    });
});

describe("ImageViewSettingsPanelComponent rest-frame validation", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("clears validation intent when the active frame changes", () => {
        const activeFrame = observable.box<TestFrame | null>({id: 1, isPVImage: true});
        const appStore = {
            get activeFrame() {
                return activeFrame.get();
            },
            isLoadingWorkspace: true
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);

        const component = new ImageViewSettingsPanelComponent({} as any) as unknown as TestableImageViewSettingsPanelComponent;
        component.restFrameShiftInputIntent = Intent.DANGER;

        runInAction(() => {
            activeFrame.set({id: 2, isPVImage: true});
        });

        expect(component.restFrameShiftInputIntent).toBe(Intent.NONE);
        component.componentWillUnmount();
    });
});

describe("ImageViewSettingsPanelComponent tab", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        [false, [["Pan and Zoom"], ["World"]]],
        [true, [[], []]]
    ])("goes back to its first tab in world coordinates when it closes, except during a workspace restore (%s)", (isLoadingWorkspace, [tabs, coordinates]) => {
        const imageViewConfigStore = {setSettingsTab: rs.fn(), setPanAndZoomCoordinate: rs.fn()};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, isLoadingWorkspace, imageViewConfigStore} as unknown as AppStore);

        (new ImageViewSettingsPanelComponent({} as any) as unknown as TestableImageViewSettingsPanelComponent).componentWillUnmount();

        expect(imageViewConfigStore.setSettingsTab.mock.calls).toEqual(tabs.map(tab => [tab]));
        expect(imageViewConfigStore.setPanAndZoomCoordinate.mock.calls).toEqual(coordinates.map(coordinate => [coordinate]));
    });
});

describe("ImageViewSettingsPanelComponent coordinate system", () => {
    afterEach(() => {
        AppStore.Instance.overlaySettings.clearDefaults();
        rs.restoreAllMocks();
    });

    test.each([
        ["is enabled for an image with world coordinates", {isNormalImage: true, isValidWcs: true}, false],
        ["is disabled for an image without world coordinates, while another image has them", {isNormalImage: true, isValidWcs: false}, true],
        ["is enabled for a PV image", {isNormalImage: false, isPVImage: true, isValidWcs: false}, false]
    ])("%s", (_name, activeFrame, isDisabled) => {
        rs.spyOn(axios, "get").mockResolvedValue({data: []});
        const realApp = AppStore.Instance;
        realApp.overlaySettings.setDefaultsFromFrame({isValidWcs: true, defaultWcsSystem: SystemType.FK5} as any);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame,
            frames: [],
            overlaySettings: realApp.overlaySettings,
            preferenceStore: realApp.preferenceStore,
            imageViewConfigStore: realApp.imageViewConfigStore,
            channelMapStore: realApp.channelMapStore,
            getFrame: rs.fn(),
            frameNames: [],
            frameNum: 2,
            widgetsStore: {},
            isDarkTheme: false
        } as unknown as AppStore);

        render(React.createElement(ImageViewSettingsPanelComponent, {} as any));
        fireEvent.click(screen.getByRole("tab", {name: "Global"}));

        const globalPanel = within(screen.getByRole("tabpanel", {name: "Global"}));
        expect(globalPanel.getByDisplayValue("Auto")).toHaveProperty("disabled", isDisabled);
        expect(globalPanel.queryByText("This image has no valid WCS data.") !== null).toBe(isDisabled);
    });
});
