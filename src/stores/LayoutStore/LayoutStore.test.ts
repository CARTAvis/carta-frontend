import {type Mock, rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({
    widgetsStore: {
        removeFloatingWidgets: rs.fn(),
        clearDockedWidgets: rs.fn(),
        clearPopoutPositions: rs.fn(),
        initWidgets: rs.fn(),
        updateImageWidgetTitle: rs.fn(),
        floatingWidgets: [] as any[],
        toWidgetSettingsConfig: rs.fn(),
        catalogPlotWidgets: new Map()
    },
    catalogStore: {widgetBindings: {displayedForWidget: () => ({widgetId: ""})}},
    alertStore: {showAlert: rs.fn()}
}));

rs.mock("stores", () => ({
    AppStore: {Instance: MOCK_APP_STORE},
    AlertStore: {Instance: MOCK_APP_STORE.alertStore}
}));
rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}, SuccessToast: rs.fn()}));
rs.mock("services", () => ({ApiService: {Instance: {}}}));
rs.mock("flexlayout-react", () => require("../../__mocks__/flexlayout-react"));

import {Model} from "flexlayout-react";
import {runInAction} from "mobx";

import {LayoutConfig, PresetLayout} from "models";
import {findDeep} from "utilities";

import {LayoutStore} from "./LayoutStore";

/** The widget types a layout config docks, in the order they appear. */
const DockedComponentIds = (node: any): string[] => {
    if (node?.type === "component") {
        return [node.id];
    }
    return (node?.content ?? []).flatMap(DockedComponentIds);
};

describe("LayoutStore layout configs", () => {
    const layoutStore = LayoutStore.Instance;
    const defaultConfig = () => LayoutConfig.getPresetConfig(PresetLayout.DEFAULT);

    beforeEach(() => {
        rs.clearAllMocks();
        // flexlayout-react is mocked for every test; a model here gives back the JSON it was built from.
        (Model.fromJson as Mock).mockImplementation(json => ({setOnAllowDrop: rs.fn(), toJson: () => json}));
        runInAction(() => {
            layoutStore.layoutModel = null;
            layoutStore.currentLayoutName = PresetLayout.DEFAULT;
        });
    });

    test("puts a layout config's widgets in place, naming no saved layout", () => {
        expect(layoutStore.applyLayoutConfig(defaultConfig())).toBe(true);

        expect(MOCK_APP_STORE.widgetsStore.clearDockedWidgets).toHaveBeenCalledTimes(1);
        expect(MOCK_APP_STORE.widgetsStore.initWidgets).toHaveBeenCalledTimes(1);
        const [dockedConfigs, floatingConfigs] = MOCK_APP_STORE.widgetsStore.initWidgets.mock.calls[0];
        expect(dockedConfigs.map((config: any) => config.id)).toEqual(DockedComponentIds(defaultConfig()!.docked));
        expect(floatingConfigs).toEqual([]);
        expect(layoutStore.layoutModel).not.toBeNull();
        expect(layoutStore.currentLayoutName).toBe("");
    });

    test("names the saved layout it applies", () => {
        expect(layoutStore.applyLayout(PresetLayout.CUBEVIEW)).toBe(true);

        expect(layoutStore.currentLayoutName).toBe(PresetLayout.CUBEVIEW);
    });

    test("leaves the current layout in place when the config is not a valid layout", () => {
        layoutStore.applyLayoutConfig(defaultConfig());
        const layoutModel = layoutStore.layoutModel;
        MOCK_APP_STORE.widgetsStore.clearDockedWidgets.mockClear();
        MOCK_APP_STORE.widgetsStore.initWidgets.mockClear();
        rs.spyOn(console, "error").mockImplementation(rs.fn());

        expect(layoutStore.applyLayoutConfig({docked: {type: "not-a-layout"}})).toBe(false);
        expect(layoutStore.applyLayoutConfig(undefined)).toBe(false);

        expect(layoutStore.layoutModel).toBe(layoutModel);
        expect(MOCK_APP_STORE.widgetsStore.clearDockedWidgets).not.toHaveBeenCalled();
        expect(MOCK_APP_STORE.widgetsStore.initWidgets).not.toHaveBeenCalled();
        expect(layoutStore.currentLayoutName).toBe("");
    });

    test("reports no layout config before a layout is shown", () => {
        expect(layoutStore.currentLayoutConfig()).toBeUndefined();
    });

    test("gives back the layout it shows in the form it was applied from", () => {
        layoutStore.applyLayoutConfig(defaultConfig());

        const config = layoutStore.currentLayoutConfig();

        expect(config).toMatchObject({layoutVersion: LayoutConfig.currentSchemaVersion, floating: []});
        expect(DockedComponentIds(config?.docked)).toEqual(DockedComponentIds(defaultConfig()!.docked));
        expect(LayoutConfig.prepareLayout(config)).toBeDefined();
    });

    test("records a widget's plot type only in its settings", () => {
        layoutStore.applyLayoutConfig(defaultConfig());
        MOCK_APP_STORE.widgetsStore.toWidgetSettingsConfig.mockImplementation((type: string) => (type === "spatial-profiler" ? {coordinate: "y", plotType: "Steps"} : undefined));

        const profilers = findDeep(layoutStore.currentLayoutConfig()?.docked, (item: any) => item.id === "spatial-profiler");

        expect(profilers.length).toBeGreaterThan(0);
        profilers.forEach((profiler: any) => {
            expect(profiler.widgetSettings).toEqual({coordinate: "y", plotType: "Steps"});
            expect(profiler.plotType).toBeUndefined();
        });
        MOCK_APP_STORE.widgetsStore.toWidgetSettingsConfig.mockReset();
    });
});
