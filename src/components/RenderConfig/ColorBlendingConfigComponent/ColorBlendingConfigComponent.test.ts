import {rs} from "@rstest/core";

rs.mock("components/Shared", () => ({ColormapBlock: rs.fn(), ColormapComponent: rs.fn(), SafeNumericInput: rs.fn()}));
rs.mock("stores", () => ({AppStore: {Instance: {}}, ColorBlendingStore: class {}}));

import {ColormapSet} from "enums";
import {type ColorBlendingStore, type RenderConfigStore} from "stores";
import {type CustomColormap} from "utilities";

import {ColorBlendingColormapPreviewController} from "./ColorBlendingConfigComponent";

function createRenderConfig(colorMap: string = "inferno", customColormapHexEnd: string = "#ffffff"): RenderConfigStore {
    const renderConfig = {
        colorMap,
        customColormap: {start: "#000000", end: customColormapHexEnd},
        setColorMap: rs.fn((newColormap: string) => (renderConfig.colorMap = newColormap)),
        setCustomColormap: rs.fn((custom: CustomColormap) => (renderConfig.customColormap = custom))
    };
    return renderConfig as unknown as RenderConfigStore;
}

function createColorBlendingStore(renderConfigs: RenderConfigStore[]): ColorBlendingStore {
    const store = {
        frames: renderConfigs.map(renderConfig => ({renderConfig, rasterScalingReference: null})),
        applyColormapSet: rs.fn((set: ColormapSet) => {
            renderConfigs.forEach(renderConfig => {
                renderConfig.setCustomColormap({start: "#000000", end: `#${set}`});
                renderConfig.setColorMap(set);
            });
        })
    };
    return store as unknown as ColorBlendingStore;
}

describe("ColorBlendingColormapPreviewController layer preview", () => {
    test("reverts a layer preview when the dropdown closes", () => {
        const renderConfig = createRenderConfig();
        const controller = new ColorBlendingColormapPreviewController();

        controller.previewLayer(renderConfig, "viridis");
        expect(renderConfig.colorMap).toBe("viridis");

        controller.closeLayer(renderConfig, false);
        expect(renderConfig.colorMap).toBe("inferno");
    });

    test("a colormap after a custom one leaves the custom colors of the layer", () => {
        const renderConfig = createRenderConfig("inferno", "#123456");
        const controller = new ColorBlendingColormapPreviewController();

        controller.previewLayer(renderConfig, "custom", {start: "#ffffff", end: "#ff0000"});
        expect(renderConfig.customColormap.end).toBe("#ff0000");
        controller.commitLayer(renderConfig, "magma");
        expect([renderConfig.colorMap, renderConfig.customColormap.end]).toEqual(["magma", "#123456"]);
    });

    test("keeps a committed layer selection", () => {
        const renderConfig = createRenderConfig();
        const controller = new ColorBlendingColormapPreviewController();

        controller.previewLayer(renderConfig, "viridis");
        controller.commitLayer(renderConfig, "magma");
        controller.closeLayer(renderConfig, false);

        expect(renderConfig.colorMap).toBe("magma");
    });
});

describe("ColorBlendingColormapPreviewController colormap set preview", () => {
    test("restores every layer including its custom color", () => {
        const firstConfig = createRenderConfig("Custom color", "#123456");
        const secondConfig = createRenderConfig("plasma", "#abcdef");
        const store = createColorBlendingStore([firstConfig, secondConfig]);
        const controller = new ColorBlendingColormapPreviewController();

        controller.previewColormapSet(store, ColormapSet.RGB);
        controller.closeColormapSet(false);

        expect(firstConfig.colorMap).toBe("Custom color");
        expect(firstConfig.customColormap.end).toBe("#123456");
        expect(secondConfig.colorMap).toBe("plasma");
        expect(secondConfig.customColormap.end).toBe("#abcdef");
    });

    test("keeps a committed colormap set", () => {
        const renderConfig = createRenderConfig();
        const store = createColorBlendingStore([renderConfig]);
        const controller = new ColorBlendingColormapPreviewController();

        controller.previewColormapSet(store, ColormapSet.RGB);
        controller.commitColormapSet(store, ColormapSet.CMY);
        controller.closeColormapSet(false);

        expect(renderConfig.colorMap).toBe(ColormapSet.CMY);
        expect(renderConfig.customColormap.end).toBe(`#${ColormapSet.CMY}`);
    });
});
