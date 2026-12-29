import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {ImageType} from "enums";
import {AppStore} from "stores";

import {LayerListComponent} from "./LayerListComponent";

describe("LayerListComponent rest frequency shortcut", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("selects the image of the row when a color-blended image is above it", () => {
        const frames = [0, 1].map(id => ({id, filename: `image${id}.fits`, isRestFreqEditable: true, frameInfo: {fileInfoExtended: {depth: 2}}}));
        const images = [{type: ImageType.COLOR_BLENDING, store: {id: 0}}, ...frames.map(store => ({type: ImageType.FRAME, store}))];
        const setSelectedFrameIndex = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            frames,
            axesDialog: {canShowImage: () => false},
            imageViewConfigStore: {imageNum: images.length, getImage: (index: number) => images[index]},
            widgetsStore: {
                layerListWidgets: new Map([["layer-list-0", {setSettingsTabId: rs.fn(), setSelectedFrameIndex}]]),
                createFloatingSettingsWidget: rs.fn()
            }
        } as unknown as AppStore);
        const component = new LayerListComponent({id: "layer-list-0", docked: false}) as any;

        render(component.contextMenuRenderer({getTarget: () => ({rows: [1, 1]})}));
        fireEvent.click(screen.getByText("Set rest frequency"));

        expect(setSelectedFrameIndex).toHaveBeenCalledWith(0);
    });
});
