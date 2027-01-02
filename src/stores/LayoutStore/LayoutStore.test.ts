import {type Mock, rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({
    widgetsStore: {
        removeFloatingWidgets: rs.fn(),
        clearDockedWidgets: rs.fn(),
        clearPopoutPositions: rs.fn(),
        initWidgets: rs.fn((_docked: any[], _floating: any[], _persistence: string): string[] => []),
        attachDockedPvPreviews: rs.fn(() => []),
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
    AlertStore: {Instance: MOCK_APP_STORE.alertStore},
    CatalogStore: {Instance: {widgetBindings: {layoutSettingsFor: () => undefined}}}
}));
rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}, SuccessToast: rs.fn()}));
rs.mock("services", () => ({ApiService: {Instance: {}}}));
rs.mock("flexlayout-react", () => require("../../__mocks__/flexlayout-react"));

import {Model} from "flexlayout-react";
import {autorun, runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {LayoutConfig, PresetLayout, UserDataWriteError} from "models";
import {REGULAR_LAYOUT} from "models/Layout/RegularLayout.fixture";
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
        (Model.fromJson as Mock).mockImplementation(json => ({setOnAllowDrop: rs.fn(), addChangeListener: rs.fn(), removeChangeListener: rs.fn(), getLayouts: () => new Map([["main", {}]]), toJson: () => json}));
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

    test("sees a widget pop out and dock in the same model while the value is observed", () => {
        // A model that keeps its change listeners and adds a popout window, as FlexLayout does.
        let subLayouts: any = {};
        const listeners: Array<() => void> = [];
        const model = {
            setOnAllowDrop: rs.fn(),
            addChangeListener: (listener: () => void) => listeners.push(listener),
            removeChangeListener: rs.fn(),
            getLayouts: () => new Map([["main", {}], ...Object.entries(subLayouts)]),
            toJson: () => ({layout: {}, subLayouts})
        };
        (Model.fromJson as Mock).mockImplementation(() => model);
        const changeModel = (nextSubLayouts: any) => {
            subLayouts = nextSubLayouts;
            listeners.forEach(listener => listener());
        };
        layoutStore.applyLayoutConfig(defaultConfig());
        const values: boolean[] = [];
        const dispose = autorun(() => values.push(layoutStore.hasPopoutWidget));

        changeModel({popout: {type: "window"}});
        layoutStore.setLayoutToBeSaved("My layout");
        layoutStore.saveLayout();
        expect(MOCK_APP_STORE.alertStore.showAlert).toHaveBeenCalledWith("Cannot save layout while an image view is popped out. Please dock it first.");
        changeModel({});

        dispose();
        expect(values).toEqual([false, true, false]);
    });

    test("stops counting the changes of a model that a new layout replaces", () => {
        layoutStore.applyLayoutConfig(defaultConfig());
        // Take the model from the mock. MobX wraps the plain object that `layoutModel` holds.
        const oldModel = (Model.fromJson as Mock).mock.results[0].value;

        layoutStore.applyLayoutConfig(defaultConfig());

        expect(oldModel.removeChangeListener).toHaveBeenCalledWith(oldModel.addChangeListener.mock.calls[0][0]);
    });

    test("names the saved layout it applies", () => {
        expect(layoutStore.applyLayout(PresetLayout.CUBEVIEW)).toBe(true);

        expect(layoutStore.currentLayoutName).toBe(PresetLayout.CUBEVIEW);
    });

    test("applies a preset, a saved layout and a dynamic layout as regular layouts, which leave the image view grid alone", () => {
        // A dynamic layout and the layout of the preferences are applied by name, as a preset is.
        layoutStore.applyLayout(PresetLayout.CUBEVIEW);
        layoutStore.applyLayoutConfig(REGULAR_LAYOUT, "saved");

        expect(MOCK_APP_STORE.widgetsStore.initWidgets.mock.calls.map(call => call[2])).toEqual(["regular", "regular"]);
    });

    test("applies the layout copy of a workspace in the workspace form, keeping a maximized stack and a PV preview tab", () => {
        const layout = {
            layoutVersion: 2,
            docked: {
                type: "row",
                content: [
                    {type: "stack", content: [{type: "component", id: "image-view"}]},
                    {type: "stack", maximized: true, content: [{type: "component", id: "pv-preview"}]}
                ]
            },
            floating: []
        };

        expect(layoutStore.applyLayoutConfig(layout, "", "workspace")).toBe(true);

        expect(MOCK_APP_STORE.widgetsStore.initWidgets.mock.calls[0][2]).toBe("workspace");
        expect(findDeep(layoutStore.currentLayoutConfig("workspace")?.docked, (item: any) => item.maximized === true)).toHaveLength(1);
        // A regular layout of the same arrangement keeps no maximized stack.
        expect(findDeep(layoutStore.currentLayoutConfig()?.docked, (item: any) => item.maximized === true)).toHaveLength(0);
    });

    test("leaves the current layout in place when the layout copy of a workspace is not valid, or there is no layout", () => {
        layoutStore.applyLayoutConfig(defaultConfig());
        const layoutModel = layoutStore.layoutModel;
        MOCK_APP_STORE.widgetsStore.clearDockedWidgets.mockClear();
        MOCK_APP_STORE.widgetsStore.initWidgets.mockClear();
        rs.spyOn(console, "error").mockImplementation(rs.fn());

        expect(layoutStore.applyLayoutConfig({docked: {type: "not-a-layout"}}, "", "workspace")).toBe(false);
        expect(layoutStore.applyLayoutConfig(undefined)).toBe(false);

        expect(layoutStore.layoutModel).toBe(layoutModel);
        expect(MOCK_APP_STORE.widgetsStore.clearDockedWidgets).not.toHaveBeenCalled();
        expect(MOCK_APP_STORE.widgetsStore.initWidgets).not.toHaveBeenCalled();
        expect(layoutStore.currentLayoutName).toBe("");
    });

    test("applies a regular layout that it saved, with a floating widget at the edge and a PV generator and a channel map docked", () => {
        const layout = {
            layoutVersion: 2,
            docked: {
                type: "row",
                content: [
                    {
                        type: "stack",
                        content: [
                            {type: "component", id: "image-view"},
                            {type: "component", id: "pv-generator"},
                            {type: "component", id: "channel-map-control"}
                        ]
                    }
                ]
            },
            floating: []
        };
        expect(layoutStore.applyLayoutConfig(layout, "first")).toBe(true);
        MOCK_APP_STORE.widgetsStore.floatingWidgets = [{id: "log", type: "log", defaultWidth: 300, defaultHeight: 200, defaultX: 0, defaultY: 0}];
        MOCK_APP_STORE.widgetsStore.initWidgets.mockClear();

        const saved = layoutStore.currentLayoutConfig();
        MOCK_APP_STORE.widgetsStore.floatingWidgets = [];

        // A regular layout is not validated when it is applied, only when it is loaded from the server.
        expect(saved?.floating).toEqual([{type: "component", id: "log", defaultWidth: 300, defaultHeight: 200, defaultX: "", defaultY: ""}]);
        expect(layoutStore.applyLayoutConfig(saved, "second")).toBe(true);
        const [dockedConfigs, floatingConfigs] = MOCK_APP_STORE.widgetsStore.initWidgets.mock.calls[0];
        expect(dockedConfigs.map((config: any) => config.id)).toEqual(["image-view", "pv-generator", "channel-map-control"]);
        expect(floatingConfigs).toEqual(saved?.floating);
    });

    test("passes on what the WCS overlay of the layout copy of a workspace could not apply", () => {
        MOCK_APP_STORE.widgetsStore.initWidgets.mockReturnValueOnce(["The overlay problem"]);
        const problems: string[] = [];

        expect(layoutStore.applyLayoutConfig(defaultConfig(), "", "workspace", problems)).toBe(true);

        expect(problems).toEqual(["The overlay problem"]);
        expect(MOCK_APP_STORE.alertStore.showAlert).not.toHaveBeenCalled();
    });

    test("reports no layout config before a layout is shown", () => {
        expect(layoutStore.currentLayoutConfig()).toBeUndefined();
    });

    test("gives back the layout it shows in the form it was applied from", () => {
        layoutStore.applyLayoutConfig(defaultConfig());

        const config = layoutStore.currentLayoutConfig();

        expect(config).toMatchObject({layoutVersion: LayoutConfig.currentSchemaVersion, floating: []});
        expect(DockedComponentIds(config?.docked)).toEqual(DockedComponentIds(defaultConfig()!.docked));
        expect(LayoutConfig.prepareLayout(config, "regular")).toBeDefined();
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

describe("LayoutStore.isComponentHidden", () => {
    const layoutStore = LayoutStore.Instance;

    /**
     * Sets a layout whose selected tabs are `shown` and whose other tabs are `hidden`. The tabs are in
     * the tab set `tabSet`, and the layout maximizes the tab set `maximized`.
     */
    function setTabs(shown: string[], hidden: string[], tabSet: unknown = {getType: () => "tabset"}, maximized?: unknown) {
        const tabs = [...shown.map(component => ({component, isVisible: true})), ...hidden.map(component => ({component, isVisible: false}))];
        const model = {
            getMaximizedTabset: () => maximized,
            visitNodes: (visit: (node: unknown) => void) => {
                visit({getType: () => "row"});
                tabs.forEach(tab => visit({getType: () => "tab", getComponent: () => tab.component, isVisible: () => tab.isVisible, getParent: () => tabSet, getLayoutId: () => "main"}));
            }
        };
        runInAction(() => {
            layoutStore.layoutModel = model as unknown as Model;
        });
    }

    afterEach(() => {
        runInAction(() => {
            layoutStore.layoutModel = null;
        });
    });

    test("says a widget is hidden when it is behind another tab or not in the layout", () => {
        setTabs(["histogram"], ["image-view"]);
        expect(layoutStore.isComponentHidden("image-view")).toBe(true);
        expect(layoutStore.isComponentHidden("animator")).toBe(true);
        expect(layoutStore.isComponentHidden("histogram")).toBe(false);
    });

    test("says a widget is hidden when another tab set is maximized, or when its border is closed", () => {
        const tabSet = {getType: () => "tabset"};
        setTabs(["image-view"], [], tabSet, {getType: () => "tabset"});
        expect(layoutStore.isComponentHidden("image-view")).toBe(true);

        setTabs(["image-view"], [], tabSet, tabSet);
        expect(layoutStore.isComponentHidden("image-view")).toBe(false);

        setTabs(["image-view"], [], {getType: () => "border", isShowing: () => false});
        expect(layoutStore.isComponentHidden("image-view")).toBe(true);

        setTabs(["image-view"], [], {getType: () => "border", isShowing: () => true});
        expect(layoutStore.isComponentHidden("image-view")).toBe(false);
    });

    test("says a widget is shown when one of its tabs is shown, and when there is no layout yet", () => {
        setTabs(["image-view"], ["image-view"]);
        expect(layoutStore.isComponentHidden("image-view")).toBe(false);

        runInAction(() => {
            layoutStore.layoutModel = null;
        });
        expect(layoutStore.isComponentHidden("image-view")).toBe(false);
    });
});

describe("LayoutStore.saveLayout", () => {
    const layoutStore = LayoutStore.Instance;
    const savedLayouts = () => (layoutStore as any).layouts;

    beforeEach(() => {
        rs.clearAllMocks();
        (Model.fromJson as Mock).mockImplementation(json => ({setOnAllowDrop: rs.fn(), addChangeListener: rs.fn(), removeChangeListener: rs.fn(), getLayouts: () => new Map([["main", {}]]), toJson: () => json}));
        layoutStore.applyLayoutConfig(LayoutConfig.getPresetConfig(PresetLayout.DEFAULT));
        runInAction(() => {
            (layoutStore as any).layouts = {mine: {old: true}};
        });
    });

    test.each([
        ["mine", {mine: {old: true}}],
        ["new", {mine: {old: true}}]
    ])("shows why the server refused to save layout %p, and keeps the layouts as before", async (name, expectedLayouts) => {
        (MOCK_APP_STORE as any).apiService = {setLayout: rs.fn().mockRejectedValue(new UserDataWriteError("The server refused it: You can store at most 10 layouts."))};
        layoutStore.setLayoutToBeSaved(name);

        expect(await layoutStore.saveLayout()).toBe(false);

        expect(MOCK_APP_STORE.alertStore.showAlert).toHaveBeenCalledWith("Saving user-defined layout failed! The server refused it: You can store at most 10 layouts.");
        expect(savedLayouts()).toEqual(expectedLayouts);
    });

    test.each(["mine", "new"])("keeps the saved layouts unchanged while saving %s", async name => {
        (MOCK_APP_STORE as any).apiService = {setLayout: rs.fn().mockResolvedValue(true)};
        layoutStore.setLayoutToBeSaved(name);
        const pending = layoutStore.saveLayout();
        const before = {...savedLayouts()};
        await pending;

        expect(before).toEqual({mine: {old: true}});
        expect(layoutStore.layoutExists(name)).toBe(true);
        expect(savedLayouts()[name]).not.toEqual({old: true});
    });

    test.each([true, false])("uses the submitted name when a save finishes after a different name is selected (success: %s)", async isSaved => {
        (MOCK_APP_STORE as any).apiService = {setLayout: rs.fn().mockResolvedValue(isSaved)};
        layoutStore.setLayoutToBeSaved("new");
        const pending = layoutStore.saveLayout();
        layoutStore.setLayoutToBeSaved("mine");
        await pending;

        expect(savedLayouts().mine).toEqual({old: true});
        expect(layoutStore.layoutExists("new")).toBe(isSaved);
        if (isSaved) {
            expect(layoutStore.currentLayoutName).toBe("new");
        }
    });

    test("says that the save failed when the server does not report success", async () => {
        (MOCK_APP_STORE as any).apiService = {setLayout: rs.fn().mockResolvedValue(false)};
        layoutStore.setLayoutToBeSaved("new");

        expect(await layoutStore.saveLayout()).toBe(false);

        expect(MOCK_APP_STORE.alertStore.showAlert).toHaveBeenCalledWith("Saving user-defined layout failed!");
        expect(savedLayouts()).toEqual({mine: {old: true}});
    });

    test("says why a layout with only widgets of snippets docked is not saved", async () => {
        const setLayout = rs.fn();
        (MOCK_APP_STORE as any).apiService = {setLayout};
        const modelJson = {layout: {type: "row", children: [{type: "tabset", children: [{type: "tab", id: "plot", component: "custom"}]}]}};
        runInAction(() => {
            layoutStore.layoutModel = {toJson: () => modelJson, removeChangeListener: rs.fn(), getLayouts: () => new Map([["main", {}]])} as any;
        });
        layoutStore.setLayoutToBeSaved("new");

        expect(await layoutStore.saveLayout()).toBe(false);

        expect(MOCK_APP_STORE.alertStore.showAlert).toHaveBeenCalledWith(expect.stringContaining("dock at least one other widget"));
        expect(setLayout).not.toHaveBeenCalled();
    });

    test("reports a layout that is saved", async () => {
        (MOCK_APP_STORE as any).apiService = {setLayout: rs.fn().mockResolvedValue(true)};
        layoutStore.setLayoutToBeSaved("new");

        expect(await layoutStore.saveLayout()).toBe(true);
    });

    test("reports a layout over the limit as not saved", async () => {
        const setLayout = rs.fn();
        (MOCK_APP_STORE as any).apiService = {setLayout};
        runInAction(() => {
            (layoutStore as any).layouts = Object.fromEntries(Array.from({length: 10}, (_, i) => [`layout ${i}`, {}]));
        });
        layoutStore.setLayoutToBeSaved("new");

        expect(await layoutStore.saveLayout()).toBe(false);
        expect(setLayout).not.toHaveBeenCalled();
    });
});

describe("LayoutStore startup layout", () => {
    const layoutStore = LayoutStore.Instance;
    const setPreference = rs.fn();

    beforeEach(() => {
        rs.clearAllMocks();
        rs.spyOn(console, "error").mockImplementation(() => {});
        runInAction(() => {
            (layoutStore as any).layouts = {Named: {}, Other: {}};
        });
        Object.assign(MOCK_APP_STORE, {
            preferenceStore: {layout: "Named", setPreference},
            dynamicLayoutStore: {deleteLayoutMappingByLayoutName: rs.fn(), modifyLayoutMapping: rs.fn()}
        });
    });

    test.each([
        {name: "Named", isConfirmed: true, clearLayout: () => Promise.resolve(true), calls: [[PreferenceKeys.LAYOUT, PresetLayout.DEFAULT]]},
        {name: "Other", isConfirmed: true, clearLayout: () => Promise.resolve(true), calls: []},
        {name: "Named", isConfirmed: false, clearLayout: () => Promise.resolve(true), calls: []},
        {name: "Named", isConfirmed: true, clearLayout: () => Promise.reject(new Error("503")), calls: []}
    ])("changes only when it is deleted ($name, confirmed: $isConfirmed)", async ({name, isConfirmed, clearLayout, calls}) => {
        Object.assign(MOCK_APP_STORE, {apiService: {clearLayout}});
        Object.assign(MOCK_APP_STORE.alertStore, {showInteractiveAlert: () => Promise.resolve(isConfirmed)});

        await layoutStore.deleteLayout(name);

        expect(setPreference.mock.calls).toEqual(calls);
    });

    test.each([false, true])("keeps the layout and its dynamic layout mapping when deletion fails (throws: %s)", async shouldThrow => {
        const deleteLayoutMappingByLayoutName = rs.fn();
        const clearLayout = () => (shouldThrow ? Promise.reject(new Error("503")) : Promise.resolve(false));
        Object.assign(MOCK_APP_STORE, {apiService: {clearLayout}, dynamicLayoutStore: {deleteLayoutMappingByLayoutName}});
        Object.assign(MOCK_APP_STORE.alertStore, {showInteractiveAlert: () => Promise.resolve(true)});

        await layoutStore.deleteLayout("Named");

        expect(layoutStore.layoutExists("Named")).toBe(true);
        expect(deleteLayoutMappingByLayoutName).not.toHaveBeenCalled();
        expect(setPreference).not.toHaveBeenCalled();
    });

    test.each([
        {name: "Named", isSaved: true, calls: [[PreferenceKeys.LAYOUT, "Renamed"]]},
        {name: "Other", isSaved: true, calls: []},
        {name: "Named", isSaved: false, calls: []}
    ])("follows the new name of its layout ($name, saved: $isSaved)", async ({name, isSaved, calls}) => {
        const setLayout = rs.fn().mockResolvedValue(isSaved);
        Object.assign(MOCK_APP_STORE, {apiService: {setLayout, clearLayout: () => Promise.resolve(true)}});
        layoutStore.applyLayoutConfig(LayoutConfig.getPresetConfig(PresetLayout.DEFAULT));
        // The name of an earlier save does not matter.
        layoutStore.setLayoutToBeSaved(PresetLayout.DEFAULT);

        await layoutStore.renameLayout(name, "Renamed");

        expect(setLayout).toHaveBeenCalledWith("Renamed", {});
        expect(setPreference.mock.calls).toEqual(calls);
    });

    test.each([false, true])("keeps both saved layouts and the old mapping when removal fails (throws: %s)", async shouldThrow => {
        const modifyLayoutMapping = rs.fn();
        const clearLayout = () => (shouldThrow ? Promise.reject(new Error("503")) : Promise.resolve(false));
        Object.assign(MOCK_APP_STORE, {apiService: {setLayout: () => Promise.resolve(true), clearLayout}, dynamicLayoutStore: {modifyLayoutMapping}});
        layoutStore.applyLayoutConfig(LayoutConfig.getPresetConfig(PresetLayout.DEFAULT));

        await layoutStore.renameLayout("Named", "Renamed");

        expect(layoutStore.layoutExists("Named")).toBe(true);
        expect(layoutStore.layoutExists("Renamed")).toBe(true);
        expect(modifyLayoutMapping).not.toHaveBeenCalled();
        expect(setPreference).not.toHaveBeenCalled();
    });
});
