import type React from "react";
import {type Mock, rs} from "@rstest/core";
import Ajv from "ajv";
import {Actions, DockLocation, Model} from "flexlayout-react";
import {runInAction} from "mobx";

import {CatalogPlotType, CatalogSettingsTabs, DragMode, HelpType, IsoTimePrecision, RelativeTimeReference, RelativeTimeUnit, TimeLabelFormat, TimeScale, TimeZoneMode, WorkspaceIssueEffect, WorkspaceItemKind} from "enums";
import {getWidgetMap} from "models/Widget/Widget";
import {FloatingObjzIndexManager} from "models/zindex/zindex";
import {AppStore} from "stores/AppStore/AppStore";
import {CatalogStore} from "stores/Catalog/CatalogStore";
import {LayoutStore} from "stores/LayoutStore/LayoutStore";
import {closedSchema} from "utilities/schema/closedSchema";

import {WidgetConfig, WidgetsStore} from "./WidgetsStore";

// Closed, so that a field the schema does not declare fails the test.
const WORKSPACE_SCHEMA = closedSchema(require("carta-schemas/workspace_schema_2.json"));

describe("WidgetsStore PV preview test ids", () => {
    const originalSelectTab = Actions.selectTab;
    const appStoreMock = {
        activeImage: null,
        isDarkTheme: false,
        imageViewConfigStore: {visibleImages: [], applyConfig: rs.fn()},
        overlaySettings: {applyConfig: rs.fn(() => [])}
    };
    const layoutModelMock = {
        doAction: rs.fn(),
        getNodeById: rs.fn(),
        visitNodes: rs.fn()
    };

    beforeEach(() => {
        (Actions as any).selectTab = rs.fn(tabNodeId => ({type: "FlexLayout_SelectTab", data: {tabNode: tabNodeId}}));
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStoreMock as any);
        rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: layoutModelMock} as any);
        layoutModelMock.getNodeById.mockReset();
        layoutModelMock.doAction.mockReset();
        layoutModelMock.visitNodes.mockReset();
        CatalogStore.Instance.catalogProfileStores.clear();
        CatalogStore.Instance.catalogDisplayStores.clear();
        CatalogStore.Instance.widgetBindings.componentIds().forEach(componentId => CatalogStore.Instance.widgetBindings.closeComponent(componentId));
    });

    afterEach(() => {
        (Actions as any).selectTab = originalSelectTab;
        rs.restoreAllMocks();
    });

    test("uses the docked tab id for PV preview test ids while preserving the parent widget id for rendering", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const node = {
            getComponent: () => "pv-preview",
            getConfig: () => ({id: "pv-generator-2"}),
            getId: () => "pv-preview-2",
            getName: () => "PV Preview"
        };
        const componentId = (widgetsStore as any).getWidgetComponentId(node as any);
        const testId = (widgetsStore as any).getWidgetTestId(node as any);

        const renderValues: {content?: React.ReactElement<any>} = {};
        widgetsStore.onRenderTab(node as any, renderValues as any);

        expect(componentId).toBe("pv-generator-2");
        expect(testId).toBe("pv-preview-2");
        expect(renderValues.content?.props.nodeId).toBe("pv-preview-2");
    });

    test("uses the docked tab id for PV preview toolbar buttons", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const selectedNode = {
            getComponent: () => "pv-preview",
            getId: () => "pv-preview-3",
            isPoppedOut: () => false
        };
        const tabSetNode = {
            canMaximize: () => false,
            getSelectedNode: () => selectedNode
        };
        const renderValues: {buttons?: React.ReactNode[]} = {};

        widgetsStore.onRenderTabSet(tabSetNode as any, renderValues as any);

        const buttons = (renderValues.buttons || []) as React.ReactElement<any>[];

        expect(buttons).toHaveLength(1);
        expect(buttons[0].props["data-testid"]).toBe("pv-preview-3-header-dock-button");
    });

    test("passes the placeholder label through the docked widget factory", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const node = {
            getComponent: () => "placeholder",
            getConfig: () => ({id: "placeholder-2", label: "Missing widget"}),
            getId: () => "placeholder-2",
            getName: () => "Placeholder"
        };

        const element = widgetsStore.renderWidgetFactory(node as any) as React.ReactElement<any>;
        const children = element.props.children as React.ReactElement<any>[];

        expect(children).toHaveLength(2);
        expect(children[0].props.nodeId).toBe("placeholder-2");
        expect(children[1].props.id).toBe("placeholder-2");
        expect(children[1].props.label).toBe("Missing widget");
        expect(children[1].props.isDocked).toBe(true);
    });

    test("blocks popout actions for a placeholder and a tabset that holds one", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        layoutModelMock.getNodeById.mockReturnValue({getType: () => "tab", getComponent: () => "placeholder"});
        expect(widgetsStore.onAction({type: Actions.POPOUT_TAB, data: {node: "placeholder-0"}})).toBeUndefined();

        layoutModelMock.getNodeById.mockReturnValue({
            getType: () => "tabset",
            getChildren: () => [{getComponent: () => "image-view"}, {getComponent: () => "placeholder"}]
        });
        expect(widgetsStore.onAction({type: Actions.POPOUT_TABSET, data: {node: "tabset-1"}})).toBeUndefined();
    });

    describe("in a real layout", () => {
        const createModel = () => {
            const tabset = (id: string, component: string, weight: number) => ({type: "tabset", id: `${id}-tabset`, weight, children: [{type: "tab", id, component, name: id, enablePopout: true}]});
            return Model.fromJson({
                global: {},
                layout: {type: "row", children: [tabset("image-view", "image-view", 50), tabset("stats-0", "stats", 20), tabset("histogram-0", "histogram", 30)]}
            } as any);
        };
        const weights = (model: Model) =>
            model
                .getRootRow()
                .getChildren()
                .map(node => [(node.getChildren()[0] as any).getId(), Math.round((node as any).getWeight())]);
        /** Runs an action as the FlexLayout component does: the store can replace or refuse it. */
        const run = (widgetsStore: WidgetsStore, model: Model, action: any) => {
            const allowed = widgetsStore.onAction(action);
            if (allowed) {
                model.doAction(allowed);
            }
        };
        const closePopout = (widgetsStore: WidgetsStore, model: Model) => {
            const layoutId = [...model.getLayouts().keys()].find(id => !model.getLayouts().get(id)?.isMainLayout());
            run(widgetsStore, model, Actions.closePopout(layoutId as string));
        };

        test("docks a popped-out widget back in its place with the sizes of its row", () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);

            run(widgetsStore, model, Actions.popoutTab("stats-0"));
            expect(model.getLayouts().size).toBe(2);
            closePopout(widgetsStore, model);

            expect(model.getLayouts().size).toBe(1);
            expect(weights(model)).toEqual([
                ["image-view", 50],
                ["stats-0", 20],
                ["histogram-0", 30]
            ]);
        });

        test("pops out a docked or a floating widget by a command, by its ID or its type", () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, zIndexManager: new FloatingObjzIndexManager()} as any);

            expect(widgetsStore.popOutWidget("stats")).toBe(true);
            expect((model.getNodeById("stats-0") as any).isPoppedOut()).toBe(true);
            expect(widgetsStore.popOutWidget("stats-0")).toBe(true);
            expect(model.getLayouts().size).toBe(2);
            closePopout(widgetsStore, model);
            expect(weights(model).map(([id]) => id)).toEqual(["image-view", "stats-0", "histogram-0"]);

            expect(widgetsStore.popOutWidget("log")).toBe(false);
            widgetsStore.addFloatingWidget(new WidgetConfig("log-0", getWidgetMap().get("log")!.config));
            expect(widgetsStore.popOutWidget("log")).toBe(true);
            expect((model.getNodeById("log-0") as any).isEnablePopoutIcon()).toBe(false);
            closePopout(widgetsStore, model);
            expect(widgetsStore.floatingWidgets.map(widget => widget.id)).toEqual(["log-0"]);
        });

        test("opens the window of a widget at the size of the floating widget", () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, zIndexManager: new FloatingObjzIndexManager()} as any);
            rs.spyOn(window, "screen", "get").mockReturnValue({availWidth: 1920, availHeight: 1080} as Screen);
            const windowSize = (id: string) => {
                const {width, height} = (model.getNodeById(id) as any).getLayout().getRect();
                return [width, height];
            };

            widgetsStore.popOutWidget("stats-0");
            const {defaultWidth, defaultHeight} = getWidgetMap().get("stats")!.config;
            expect(windowSize("stats-0")).toEqual([defaultWidth, defaultHeight]);

            const config = new WidgetConfig("log-0", getWidgetMap().get("log")!.config);
            config.setDefaultSize(730, 410);
            widgetsStore.addFloatingWidget(config);
            widgetsStore.popOutWidget("log-0");
            expect(windowSize("log-0")).toEqual([730, 410]);
        });

        test("pops out the settings of a widget by a command, and closes their window with the widget", async () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: createModel()} as any);
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, zIndexManager: new FloatingObjzIndexManager()} as any);
            const panel = document.createElement("div");
            panel.className = "floating-widget";
            panel.innerHTML = '<div data-testid="histogram-0-floating-settings-0-content"></div>';
            Object.defineProperty(panel, "offsetWidth", {value: 300});
            document.body.append(panel);
            /** Runs the command, with a window that loads at once. */
            const popOutSettings = async (idOrType: string) => {
                const popoutWindow = Object.assign(new EventTarget(), {document: document.implementation.createHTMLDocument(), closed: false, focus: rs.fn(), close: rs.fn()});
                const open = rs.spyOn(window, "open").mockReturnValue(popoutWindow as unknown as Window);
                open.mockClear();
                const result = widgetsStore.popOutSettings(idOrType);
                await new Promise(resolve => setTimeout(resolve));
                popoutWindow.dispatchEvent(new Event("load"));
                return {result: await result, popoutWindow, open};
            };

            // A widget without settings, and one that is not open
            expect((await popOutSettings("stats")).result).toBe(false);
            expect((await popOutSettings("stokes")).result).toBe(false);
            expect(widgetsStore.floatingWidgets).toHaveLength(0);

            const first = await popOutSettings("histogram");
            const [{id}] = widgetsStore.floatingWidgets;
            expect(first.result).toBe(true);
            expect(widgetsStore.settingsPopoutWindows.get(id)).toBe(first.popoutWindow);

            const again = await popOutSettings("histogram-0");
            expect(again.result).toBe(true);
            expect(again.open).not.toHaveBeenCalled();
            expect(first.popoutWindow.focus).toHaveBeenCalledTimes(1);

            first.popoutWindow.dispatchEvent(new Event("pagehide"));
            expect(widgetsStore.settingsPopoutWindows.size).toBe(0);
            expect(widgetsStore.floatingWidgets.map(widget => widget.id)).toEqual([id]);

            const second = await popOutSettings("histogram");
            widgetsStore.removeFloatingWidget(id);
            expect(second.popoutWindow.close).toHaveBeenCalledTimes(1);
            expect(widgetsStore.settingsPopoutWindows.size).toBe(0);

            // A replacement panel can reuse the ID before the first window loads.
            const pending = popOutSettings("histogram");
            widgetsStore.removeFloatingWidget(id);
            widgetsStore.createFloatingSettingsWidget("Histogram", "histogram-0", "histogram");
            expect(widgetsStore.floatingWidgets.map(widget => widget.id)).toEqual([id]);
            const stale = await pending;
            expect(stale.result).toBe(false);
            expect(stale.popoutWindow.close).toHaveBeenCalledTimes(1);
            expect(widgetsStore.settingsPopoutWindows.size).toBe(0);
            panel.remove();
        });

        test("shows the settings beside a widget that is on another screen, and brings them back with it", async () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, zIndexManager: new FloatingObjzIndexManager()} as any);
            const mainOpen = rs.spyOn(window, "open");
            mainOpen.mockClear();
            const screenAt = (availLeft: number) => ({availLeft, availTop: 0, availWidth: 1600, availHeight: 900});
            rs.spyOn(window, "screen", "get").mockReturnValue(screenAt(0) as unknown as Screen);
            const createWindow = (availLeft: number) =>
                Object.assign(new EventTarget(), {
                    document: document.implementation.createHTMLDocument(),
                    closed: false,
                    focus: rs.fn(),
                    close: rs.fn(),
                    screen: screenAt(availLeft),
                    screenX: availLeft + 100,
                    screenY: 50,
                    outerWidth: 600,
                    outerHeight: 400,
                    open: rs.fn()
                });
            const ownerWindow = createWindow(0);
            const openSettings = () => widgetsStore.createFloatingSettingsWidget("Histogram", "histogram-0", "histogram");
            /** Opens the settings of the widget in a window on the second screen, which loads at once. */
            const openSettingsBeside = async () => {
                const settingsWindow = createWindow(1600);
                ownerWindow.open.mockReturnValueOnce(settingsWindow);
                openSettings();
                settingsWindow.dispatchEvent(new Event("load"));
                await new Promise(resolve => setTimeout(resolve));
                return settingsWindow;
            };
            run(widgetsStore, model, Actions.popoutTab("histogram-0"));
            rs.spyOn((model.getNodeById("histogram-0") as any).getLayout(), "getWindow").mockReturnValue(ownerWindow);

            // On the screen of the main window, the panel floats there.
            openSettings();
            const [{id}] = widgetsStore.floatingWidgets;
            expect(ownerWindow.open).not.toHaveBeenCalled();

            // The user drags the window of the widget to the second screen, and opens the settings again.
            Object.assign(ownerWindow, {screen: screenAt(1600), screenX: 1700});
            const first = await openSettingsBeside();
            expect(ownerWindow.open.mock.calls[0][2]).toContain("left=2300,top=50,");
            expect(widgetsStore.settingsPopoutWindows.get(id)).toBe(first);

            // The window closes the panel.
            first.dispatchEvent(new Event("pagehide"));
            expect(widgetsStore.floatingWidgets).toHaveLength(0);

            // The panel goes back to the main window with the widget.
            const second = await openSettingsBeside();
            closePopout(widgetsStore, model);
            widgetsStore.onModelChange(model, Actions.closePopout("any"));
            expect(second.close).toHaveBeenCalledTimes(1);
            second.dispatchEvent(new Event("pagehide"));
            expect(widgetsStore.settingsPopoutWindows.size).toBe(0);
            expect(widgetsStore.floatingWidgets.map(widget => widget.parentId)).toEqual(["histogram-0"]);
            expect(mainOpen).not.toHaveBeenCalled();
        });

        const setUpImageViewer = () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);
            const sizes = () =>
                model
                    .getRootRow()
                    .getChildren()
                    .map(node => [node.getId(), Math.round((node as any).getWeight())]);
            return {widgetsStore, model, sizes, before: sizes(), json: JSON.stringify(model.toJson())};
        };

        test("keeps the space of a popped-out image viewer, and docks the viewer back in it", () => {
            const {widgetsStore, model, sizes, before, json} = setUpImageViewer();
            const tabset = model.getNodeById("image-view-tabset") as any;

            run(widgetsStore, model, Actions.popoutTab("image-view"));
            expect(sizes()).toEqual(before);
            expect(widgetsStore.onTabSetPlaceHolder(tabset)).not.toBeNull();
            expect(widgetsStore.onTabSetPlaceHolder(model.getNodeById("stats-0-tabset") as any)).toBeNull();

            closePopout(widgetsStore, model);
            expect(sizes()).toEqual(before);
            expect(model.getNodeById("image-view")?.getParent()?.getId()).toBe("image-view-tabset");
            // Nothing of it stays in a saved layout, apart from the tabset that was used last.
            expect(JSON.parse(JSON.stringify(model.toJson()).replace(/,"active":true/g, ""))).toEqual(JSON.parse(json.replace(/,"active":true/g, "")));
        });

        test("shows the other widgets when a maximized image viewer pops out", () => {
            const {widgetsStore, model, sizes, before} = setUpImageViewer();
            model.doAction(Actions.maximizeToggle("image-view-tabset"));

            run(widgetsStore, model, Actions.popoutTab("image-view"));
            expect(model.getMaximizedTabset(model.getRootRow().getLayoutId())).toBeUndefined();
            expect(sizes()).toEqual(before);
        });

        test("removes the kept space when the image viewer is dragged from its window to another place", () => {
            const {widgetsStore, model} = setUpImageViewer();
            run(widgetsStore, model, Actions.popoutTab("image-view"));

            run(widgetsStore, model, Actions.moveNode("histogram-0", "stats-0-tabset", DockLocation.CENTER, -1));
            expect(model.getNodeById("image-view-tabset")).toBeDefined();
            run(widgetsStore, model, Actions.moveNode("image-view", "stats-0-tabset", DockLocation.CENTER, -1));
            expect(model.getNodeById("image-view-tabset")).toBeUndefined();
            expect(model.getNodeById("image-view")?.getParent()?.getId()).toBe("stats-0-tabset");
        });

        test("floats a widget that popped out from floating again, with its last title, and docks it once it was docked", () => {
            const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
            const model = createModel();
            rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel: model} as any);
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, zIndexManager: new FloatingObjzIndexManager()} as any);
            const config = new WidgetConfig("log-0", getWidgetMap().get("log")!.config);
            widgetsStore.addFloatingWidget(config);

            widgetsStore.popoutFloatingWidget(config);
            expect(widgetsStore.floatingWidgets).toHaveLength(0);
            model.doAction(Actions.renameTab("log-0", "New title"));
            closePopout(widgetsStore, model);
            expect(widgetsStore.floatingWidgets.map(widget => [widget.id, widget.title])).toEqual([["log-0", "New title"]]);

            widgetsStore.popoutFloatingWidget(widgetsStore.floatingWidgets[0]);
            // The user drags the tab from the pop-out window into the layout, and pops it out from there.
            model.doAction(Actions.moveNode("log-0", "stats-0-tabset", DockLocation.CENTER, -1));
            run(widgetsStore, model, Actions.popoutTab("log-0"));
            closePopout(widgetsStore, model);
            expect(widgetsStore.floatingWidgets).toHaveLength(0);
            expect(model.getNodeById("log-0")?.getParent()?.getId()).toBe("stats-0-tabset");
        });
    });

    test("shows a settings button for a docked Animator", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const selectedNode = {
            getComponent: () => "animator",
            getId: () => "animator-0",
            isPoppedOut: () => false
        };
        const tabSetNode = {
            canMaximize: () => false,
            getSelectedNode: () => selectedNode
        };
        const renderValues: {buttons?: React.ReactNode[]} = {};

        widgetsStore.onRenderTabSet(tabSetNode as any, renderValues as any);

        const buttons = (renderValues.buttons || []) as React.ReactElement[];
        expect(buttons.some(button => button.props["data-testid"] === "animator-0-header-settings-button")).toBe(true);
    });

    test.each(["image-view", "stats"])("shows a button that closes the window of a popped-out %s", component => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const close = rs.fn();
        const buttonsOf = (isPoppedOut: boolean) => {
            const selectedNode = {getComponent: () => component, getId: () => component, isPoppedOut: () => isPoppedOut, getLayout: () => ({getWindow: () => ({close})})};
            const renderValues: {buttons?: React.ReactElement<any>[]} = {};
            widgetsStore.onRenderTabSet({canMaximize: () => false, getSelectedNode: () => selectedNode} as any, renderValues as any);
            return (renderValues.buttons ?? []).filter(button => button.props["data-testid"] === `${component}-header-close-popout-button`);
        };

        expect(buttonsOf(false)).toHaveLength(0);
        const [button] = buttonsOf(true);
        button.props.onClick({stopPropagation: rs.fn()});
        expect(close).toHaveBeenCalledTimes(1);
    });

    test("selects the canonical docked widget tab", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const createTab = (id: string, isPoppedOut: boolean = false) => ({
            getComponent: () => "animator",
            getId: () => id,
            getType: () => "tab",
            isPoppedOut: () => isPoppedOut
        });
        const nodes = [createTab("animator-2"), createTab("animator-1", true), createTab("animator")];
        layoutModelMock.visitNodes.mockImplementation(callback => nodes.forEach(callback));

        expect(widgetsStore.selectDockedWidgetTab("animator")).toBe(true);
        expect(Actions.selectTab).toHaveBeenCalledWith("animator");
        expect(layoutModelMock.doAction).toHaveBeenCalledWith({type: "FlexLayout_SelectTab", data: {tabNode: "animator"}});
    });

    test("does not select a widget when only popped-out instances exist", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const poppedOutTab = {
            getComponent: () => "animator",
            getId: () => "animator-1",
            getType: () => "tab",
            isPoppedOut: () => true
        };
        layoutModelMock.visitNodes.mockImplementation(callback => callback(poppedOutTab));

        expect(widgetsStore.selectDockedWidgetTab("animator")).toBe(false);
        expect(layoutModelMock.doAction).not.toHaveBeenCalled();
    });

    test("persists Animator time label settings in widget config", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("animator", "animator-7", {
            timeLabelFormat: TimeLabelFormat.RELATIVE,
            timeZoneMode: TimeZoneMode.IANA,
            ianaTimeZone: "Pacific/Honolulu",
            timeScale: TimeScale.TT,
            isoTimePrecision: IsoTimePrecision.MILLISECOND,
            numericTimePrecision: 5,
            relativeTimeReference: RelativeTimeReference.CUSTOM,
            relativeReferenceMjdUtc: 58000,
            relativeTimeUnit: RelativeTimeUnit.DAY
        });

        expect(widgetsStore.toWidgetSettingsConfig("animator", "animator-7", "regular")).toEqual({
            timeLabelFormat: TimeLabelFormat.RELATIVE,
            timeZoneMode: TimeZoneMode.IANA,
            ianaTimeZone: "Pacific/Honolulu",
            timeScale: TimeScale.TT,
            isoTimePrecision: IsoTimePrecision.MILLISECOND,
            numericTimePrecision: 5,
            relativeTimeReference: RelativeTimeReference.CUSTOM,
            relativeReferenceMjdUtc: 58000,
            relativeTimeUnit: RelativeTimeUnit.DAY
        });
    });

    test.each(["animator", "layer-list"])("finds the %s widget of a settings panel by the own ID that the layout copy of a workspace saved, though its layout ID changed", widgetType => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget(widgetType, `${widgetType}-0`, {widgetId: `${widgetType}-1`}, "workspace");
        widgetsStore.addWidget(widgetType, `${widgetType}-1`, {widgetId: `${widgetType}-0`}, "workspace");

        expect(widgetsStore.workspaceIdOf(widgetType, `${widgetType}-0`)).toBe(`${widgetType}-1`);
        expect(widgetsStore.layoutIdOf(widgetType, `${widgetType}-1`)).toBe(`${widgetType}-0`);
        expect(widgetsStore.toWidgetSettingsConfig(widgetType, `${widgetType}-1`, "workspace")).toEqual(expect.objectContaining({widgetId: `${widgetType}-0`}));
        expect((widgetsStore.toWidgetSettingsConfig(widgetType, `${widgetType}-1`, "regular") as {widgetId?: string} | undefined)?.widgetId).toBeUndefined();
    });

    test.each(Array.from(getWidgetMap()).filter(([, registration]) => registration.createStore))("creates a store for a %s widget from its registration", widgetType => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, widgetsStore} as any);

        const firstId = widgetsStore.addWidget(widgetType);
        const secondId = widgetsStore.addWidget(widgetType);

        expect(firstId).toEqual(expect.stringContaining(widgetType));
        expect(secondId).not.toBe(firstId);
    });

    test.each([
        ["createFloatingSpatialProfilerWidget", "spatial-profiler"],
        ["createFloatingSpectralProfilerWidget", "spectral-profiler"],
        ["createFloatingStokesWidget", "stokes"],
        ["createFloatingSpectralLineQueryWidget", "spectral-line-query"],
        ["createFloatingStatsWidget", "stats"],
        ["createFloatingHistogramWidget", "histogram"],
        ["createFloatingRenderWidget", "render-config"],
        ["createFloatingLogWidget", "log"],
        ["createFloatingAnimatorWidget", "animator"],
        ["createFloatingChannelMapControlWidget", "channel-map-control"],
        ["createFloatingRegionListWidget", "region-list"],
        ["createFloatingLayerListWidget", "layer-list"],
        ["createFloatingCursorInfoWidget", "cursor-info"],
        ["createFloatingPvGeneratorWidget", "pv-generator"]
    ] as const)("%s opens a floating %s widget", (method, widgetType) => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const createFloatingWidgetOfType = rs.spyOn(widgetsStore, "createFloatingWidgetOfType").mockImplementation(rs.fn());

        widgetsStore[method]();

        expect(createFloatingWidgetOfType).toHaveBeenCalledWith(widgetType);
        expect(getWidgetMap().has(widgetType)).toBe(true);
    });

    test("creates no store for a widget whose registration has none", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        expect(widgetsStore.addWidget("image-view")).toBeNull();
        expect(widgetsStore.addWidget("catalog-overlay")).toBeNull();
    });

    test("saves no settings for a widget whose store has none", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const id = widgetsStore.addWidget("layer-list")!;

        expect(widgetsStore.toWidgetSettingsConfig("layer-list", id, "regular")).toBeUndefined();
    });

    test("gives a profile widget an ID of its own, kept in the settings that the layout copy of a workspace saves", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({...appStoreMock, widgetsStore} as any);

        const id = widgetsStore.addWidget("spatial-profiler")!;

        expect(widgetsStore.toWidgetSettingsConfig("spatial-profiler", id, "workspace")).toEqual(expect.objectContaining({widgetId: id}));
    });

    test("keeps the widget ID that the layout copy of a workspace saved, though the layout gives the widget another component ID", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        const id = widgetsStore.addWidget("stats", "stats-5", {widgetId: "stats-0"}, "workspace")!;

        expect(widgetsStore.toWidgetSettingsConfig("stats", id, "workspace")).toEqual({widgetId: "stats-0"});
    });

    test("gives a widget another ID when the one that the layout copy of a workspace saved is already some other widget's", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("stats", "stats-0", {widgetId: "stats-0"}, "workspace");

        const id = widgetsStore.addWidget("stats", "stats-1", {widgetId: "stats-0"}, "workspace")!;

        expect(widgetsStore.toWidgetSettingsConfig("stats", id, "workspace")).toEqual({widgetId: "stats-0-1"});
    });

    test("neither saves nor applies the widget ID in a regular layout", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        const statsId = widgetsStore.addWidget("stats", "stats-5", {widgetId: "stats-0"})!;
        const spatialId = widgetsStore.addWidget("spatial-profiler", "spatial-profiler-5", {widgetId: "spatial-profiler-0", markerTextVisible: true})!;

        expect(widgetsStore.statsWidgets.get(statsId)!.widgetId).toBe("stats-5");
        expect(widgetsStore.toWidgetSettingsConfig("stats", statsId, "regular")).toBeUndefined();
        expect(widgetsStore.spatialProfileWidgets.get(spatialId)!.isMarkerTextVisible).toBe(false);
        expect(widgetsStore.toWidgetSettingsConfig("spatial-profiler", spatialId, "regular")).not.toHaveProperty("widgetId");
    });

    test("saves what each statistics widget shows under its widget ID, and restores it to the widget with that ID", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("stats", "stats-3", {widgetId: "stats-0"}, "workspace");
        widgetsStore.addWidget("stats", "stats-4", {widgetId: "stats-1"}, "workspace");
        widgetsStore.statsWidgets.get("stats-3")!.setCoordinate("Qz");

        const saved = widgetsStore.savedPlotWidgets({imageIdOf: () => undefined});
        expect(saved).toEqual({"stats-0": {type: "stats", coordinate: "Qz"}, "stats-1": {type: "stats", coordinate: "z"}});

        const issues = widgetsStore.restorePlotWidgets(
            {"stats-1": {type: "stats", coordinate: "Uz"}, "stats-9": {type: "stats", coordinate: "Vz"}},
            {fileIdOf: () => undefined, regionIdOf: () => undefined, wasActiveImageRestored: () => true}
        );
        expect(issues).toEqual([]);
        expect(widgetsStore.statsWidgets.get("stats-4")!.coordinate).toBe("Uz");
        expect(widgetsStore.statsWidgets.get("stats-3")!.coordinate).toBe("Qz");
    });

    test("names a widget by the title that it shows, docked or floating, or by the default title of its type", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("stats", "stats-3", {widgetId: "stats-0"}, "workspace");
        widgetsStore.addWidget("spatial-profiler", "spatial-profiler-2", {widgetId: "spatial-profiler-0"}, "workspace");
        layoutModelMock.getNodeById.mockImplementation(id => (id === "stats-3" ? {getName: () => "Statistics: Region 1"} : undefined));
        runInAction(() => widgetsStore.floatingWidgets.push({id: "spatial-profiler-2", title: "Y Profile: Cursor"} as any));

        expect(widgetsStore.titleOfWidget("stats-0")).toBe("Statistics: Region 1");
        expect(widgetsStore.titleOfWidget("spatial-profiler-0")).toBe("Y Profile: Cursor");
        // A catalog plot keeps its stable ID with the catalog binding.
        rs.spyOn(CatalogStore.Instance.widgetBindings, "shownPlotOf").mockImplementation(widgetId => (widgetId === "plot-a" ? "catalog-plot-4" : undefined));
        layoutModelMock.getNodeById.mockImplementation(id => (id === "stats-3" ? {getName: () => "Statistics: Region 1"} : id === "catalog-plot-4" ? {getName: () => "Catalog Histogram : sources.vot"} : undefined));
        expect(widgetsStore.titleOfWidget("plot-a")).toBe("Catalog Histogram : sources.vot");
        // A widget that is not open is named by the default title of the type that its ID starts with.
        expect(widgetsStore.titleOfWidget("stokes-0")).toBe("Stokes Analysis");
        expect(widgetsStore.titleOfWidget("unknown-0")).toBe("unknown-0");
    });

    test("reports what a widget could not be pointed at, naming the widget", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("stats", "stats-3", {widgetId: "stats-0"}, "workspace");

        const issues = widgetsStore.restorePlotWidgetBindings({"stats-0": {type: "stats", imageId: 4}}, {fileIdOf: () => undefined, regionIdOf: () => undefined, wasActiveImageRestored: () => true});

        expect(issues).toEqual([
            {
                kind: WorkspaceItemKind.PlotWidget,
                subject: "stats-0",
                message: "Could not fully restore the widget stats-0: the image it showed was not restored, so it shows the active image",
                reason: "the image it showed was not restored, so it shows the active image",
                effect: WorkspaceIssueEffect.ActiveImage
            }
        ]);
    });

    test("keeps the tab of each restored widget named after what it shows, until the widget is removed", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("spatial-profiler", "spatial-profiler-2", {widgetId: "spatial-profiler-0"}, "workspace");
        widgetsStore.addWidget("stats", "stats-3", {widgetId: "stats-1"}, "workspace");
        widgetsStore.addWidget("stokes", "stokes-4", {widgetId: "stokes-0"}, "workspace");
        widgetsStore.addWidget("histogram", "histogram-5", {widgetId: "histogram-0"}, "workspace");
        const setWidgetTitle = rs.spyOn(widgetsStore, "setWidgetTitle").mockImplementation(() => {});

        // The histogram is not in the workspace, so its tab keeps its name. With no image open, the Stokes analysis widget has no title to set.
        widgetsStore.nameRestoredWidgetTabs({"spatial-profiler-0": {type: "spatial-profiler"}, "stats-1": {type: "stats"}, "stokes-0": {type: "stokes"}, "histogram-9": {type: "histogram"}});
        expect(setWidgetTitle.mock.calls).toEqual([
            ["spatial-profiler-2", "X Profile: Cursor"],
            ["stats-3", "Statistics"]
        ]);

        setWidgetTitle.mockClear();
        widgetsStore.spatialProfileWidgets.get("spatial-profiler-2")!.setCoordinate("y");
        expect(setWidgetTitle.mock.calls).toEqual([["spatial-profiler-2", "Y Profile: Cursor"]]);

        setWidgetTitle.mockClear();
        const store = widgetsStore.spatialProfileWidgets.get("spatial-profiler-2")!;
        widgetsStore.removeWidget("spatial-profiler-2", "spatial-profiler");
        store.setCoordinate("x");
        expect(setWidgetTitle).not.toHaveBeenCalled();
    });

    test("does not reuse a catalog plot ID retained by an existing layout tab", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        rs.spyOn(WidgetsStore, "Instance", "get").mockReturnValue(widgetsStore);
        const props = {xColumnName: "None", yColumnName: "None", plotType: CatalogPlotType.D2Scatter};
        const oldWidgetId = widgetsStore.addCatalogPlotWidget(props)!;
        const componentId = "catalog-plot-component-retained";

        CatalogStore.Instance.widgetBindings.register(componentId, 7, oldWidgetId);
        CatalogStore.Instance.widgetBindings.catalogClosed(7);

        // The tab keeps a plot of its own type, bound to no catalog, in place of the closed one's.
        expect(CatalogStore.Instance.widgetBindings.displayedForComponent(componentId)?.widgetId).toBe("catalog-plot-1");
        expect(widgetsStore.addCatalogPlotWidget(props)).toBe("catalog-plot-2");

        CatalogStore.Instance.widgetBindings.closeComponent(componentId);
        widgetsStore.catalogPlotWidgets.clear();
    });

    test("restores the settings section of a layout copy of a workspace that names a catalog this session does not have", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        rs.spyOn(WidgetsStore, "Instance", "get").mockReturnValue(widgetsStore);

        // Layout V2 named the catalog by the file ID of the session that saved it. Nothing is open
        // here, so the widget shows no catalog, and the section it was left on waits for whichever
        // catalog it shows next rather than stay filed under the ID being replaced.
        (widgetsStore as any).addWidgetByType("catalog-overlay", {catalogFileId: 3, settingsTabId: CatalogSettingsTabs.ORIENTATION}, "catalog-overlay-0", "workspace");

        const widgetStore = widgetsStore.catalogWidgets.get("catalog-overlay-0")!;
        expect(CatalogStore.Instance.widgetBindings.catalogOf("catalog-overlay-0")).toBeUndefined();
        expect(widgetStore.settingsTabFor(5)).toBe(CatalogSettingsTabs.ORIENTATION);
    });

    test("clears the catalog widget store when a docked catalog tab is closed", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.getCatalogWidgetStore("catalog-overlay-7", 7);

        layoutModelMock.getNodeById.mockReturnValue({
            getType: () => "tab",
            getComponent: () => "catalog-overlay",
            getId: () => "catalog-overlay-7"
        });

        widgetsStore.onAction({type: Actions.DELETE_TAB, data: {node: "catalog-overlay-7"}});

        expect(widgetsStore.catalogWidgets.has("catalog-overlay-7")).toBe(false);
    });
});

describe("WidgetsStore reloadFloatingCatalogWidget", () => {
    const catalogStore = CatalogStore.Instance;

    beforeEach(() => {
        // A new WidgetsStore titles the image view from the images on screen, of which there are none.
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: null,
            imageViewConfigStore: {visibleImages: [], applyConfig: rs.fn()},
            overlaySettings: {applyConfig: rs.fn(() => [])},
            zIndexManager: {assignIndex: rs.fn()}
        } as any);
        catalogStore.catalogProfileStores.clear();
    });

    afterEach(() => {
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogImageIds.clear();
        rs.restoreAllMocks();
    });

    test("shows a catalog that is still loaded after one in the middle is closed", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        // Catalogs 1, 2 and 3 were opened and catalog 2 was closed, so two catalogs remain.
        catalogStore.catalogProfileStores.set(1, {} as any);
        catalogStore.catalogProfileStores.set(3, {} as any);

        widgetsStore.reloadFloatingCatalogWidget();

        const [componentId] = Array.from(widgetsStore.catalogWidgets.keys());
        expect(catalogStore.widgetBindings.catalogOf(componentId)).toBe(1);
    });

    test("prefers a loaded catalog of the active image", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        catalogStore.catalogProfileStores.set(1, {} as any);
        catalogStore.catalogProfileStores.set(3, {} as any);
        // The active image still lists catalog 2, which has no profile store.
        const frame = {frameInfo: {fileId: 7}, spatialSiblings: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: frame,
            imageViewConfigStore: {visibleFrames: [frame], applyConfig: rs.fn()},
            overlaySettings: {applyConfig: rs.fn(() => [])},
            zIndexManager: {assignIndex: rs.fn()}
        } as any);
        [2, 3].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));

        widgetsStore.reloadFloatingCatalogWidget();

        const [componentId] = Array.from(widgetsStore.catalogWidgets.keys());
        expect(catalogStore.widgetBindings.catalogOf(componentId)).toBe(3);
    });

    test("leaves the widget without a catalog when none is loaded", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.reloadFloatingCatalogWidget();

        expect(widgetsStore.catalogWidgets.size).toBe(0);
        expect(widgetsStore.floatingWidgets).toHaveLength(1);
    });
});

describe("WidgetConfig", () => {
    test("gives a widget a layout replaces under the same ID a new render key", () => {
        const first = new WidgetConfig("stats-0", getWidgetMap().get("stats")!.config);
        const replacement = new WidgetConfig("stats-0", getWidgetMap().get("stats")!.config);

        expect(replacement.renderKey).not.toBe(first.renderKey);
    });
});

describe("WidgetsStore initWidgets", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: null,
            imageViewConfigStore: {visibleImages: [], applyConfig: rs.fn()},
            overlaySettings: {applyConfig: rs.fn(() => [])},
            zIndexManager: {assignIndex: rs.fn()}
        } as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("applies the image view settings and the WCS overlay that the layout copy of a workspace saved, and saves the session's settings and overlay in it", () => {
        const imageViewSettings = {settingsTab: "Beam", panAndZoomCoordinate: "Image"};
        const wcsOverlay = {isVisible: true, grid: {isVisible: false}};
        const imageViewConfigStore = {visibleImages: [], applyConfig: rs.fn(), toConfig: rs.fn(() => imageViewSettings)};
        const overlaySettings = {applyConfig: rs.fn((_config: unknown): string[] => ["The overlay problem"]), toConfig: rs.fn(() => wcsOverlay)};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore, overlaySettings, zIndexManager: {assignIndex: rs.fn()}} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        const problems = widgetsStore.initWidgets([{id: "image-view", props: {id: "image-view", docked: true}, widgetSettings: {...imageViewSettings, wcsOverlay}}], [], "workspace");

        expect(imageViewConfigStore.applyConfig.mock.calls).toEqual([[{...imageViewSettings, wcsOverlay}]]);
        expect(overlaySettings.applyConfig.mock.calls).toEqual([[wcsOverlay]]);
        expect(problems).toEqual(["The overlay problem"]);
        expect(widgetsStore.toWidgetSettingsConfig("image-view", "image-view", "workspace")).toEqual({...imageViewSettings, wcsOverlay});
    });

    test("sets the image view settings and the WCS overlay back to the defaults when the layout copy of a workspace has no image view", () => {
        const imageViewConfigStore = {visibleImages: [], applyConfig: rs.fn()};
        const overlaySettings = {applyConfig: rs.fn((_config: unknown): string[] => [])};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore, overlaySettings, zIndexManager: {assignIndex: rs.fn()}} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "log", props: {id: "log-0", docked: true}}], [], "workspace");

        expect(imageViewConfigStore.applyConfig.mock.calls).toEqual([[null]]);
        expect(overlaySettings.applyConfig.mock.calls).toEqual([[null]]);
    });

    test.each([
        ["saved image view settings", {settingsTab: "Beam", panAndZoomCoordinate: "Image"}],
        ["saved none", undefined]
    ])("leaves the image view settings and the WCS overlay alone when a regular layout %s, and saves neither in it", (_, imageViewSettings) => {
        const imageViewConfigStore = {visibleImages: [], applyConfig: rs.fn(), toConfig: rs.fn(() => ({settingsTab: "Beam"}))};
        const overlaySettings = {applyConfig: rs.fn((_config: unknown): string[] => []), toConfig: rs.fn(() => ({isVisible: true}))};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore, overlaySettings, zIndexManager: {assignIndex: rs.fn()}} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const widgetSettings = imageViewSettings ? {...imageViewSettings, wcsOverlay: {grid: {isVisible: false}}} : undefined;

        const problems = widgetsStore.initWidgets([{id: "image-view", props: {id: "image-view", docked: true}, ...(widgetSettings ? {widgetSettings} : {})}], [{type: "component", id: "image-view", widgetSettings}], "regular");

        expect(problems).toEqual([]);
        expect(imageViewConfigStore.applyConfig).not.toHaveBeenCalled();
        expect(overlaySettings.applyConfig).not.toHaveBeenCalled();
        expect(widgetsStore.toWidgetSettingsConfig("image-view", "image-view", "regular")).toBeUndefined();
    });

    test("keeps the image view settings and the WCS overlay that the layout copy of a workspace saved when another image view in it saved none", () => {
        const imageViewSettings = {settingsTab: "Beam", panAndZoomCoordinate: "Image"};
        const wcsOverlay = {grid: {isVisible: false}};
        const imageViewConfigStore = {visibleImages: [], applyConfig: rs.fn()};
        const overlaySettings = {applyConfig: rs.fn((_config: unknown): string[] => [])};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore, overlaySettings, zIndexManager: {assignIndex: rs.fn()}} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "image-view", props: {id: "image-view", docked: true}, widgetSettings: {...imageViewSettings, wcsOverlay}}], [{type: "component", id: "image-view"}], "workspace");

        expect(imageViewConfigStore.applyConfig.mock.calls).toEqual([[{...imageViewSettings, wcsOverlay}]]);
        expect(overlaySettings.applyConfig.mock.calls).toEqual([[wcsOverlay]]);
    });

    test("returns the image view settings to their defaults, and leaves the WCS overlay as it is, when the layout copy of a workspace saved none", () => {
        const imageViewConfigStore = {visibleImages: [], applyConfig: rs.fn()};
        const overlaySettings = {applyConfig: rs.fn((_config: unknown): string[] => [])};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore, overlaySettings, zIndexManager: {assignIndex: rs.fn()}} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "image-view", props: {id: "image-view", docked: true}}], [], "workspace");

        expect(imageViewConfigStore.applyConfig).toHaveBeenCalledWith(null);
        expect(overlaySettings.applyConfig).toHaveBeenCalledWith(null);
    });

    test("brings a floating histogram that the layout copy of a workspace restored to the front when selected", () => {
        const zIndexManager = new FloatingObjzIndexManager();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: null, imageViewConfigStore: {visibleImages: [], applyConfig: rs.fn()}, overlaySettings: {applyConfig: rs.fn(() => [])}, zIndexManager} as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([], [{id: "catalog-plot", widgetSettings: {plotType: CatalogPlotType.Histogram}, defaultX: 40, defaultY: 60}], "workspace");

        expect(widgetsStore.floatingWidgets).toHaveLength(1);
        const widget = widgetsStore.floatingWidgets[0];
        const id = widget.componentId || widget.id;
        expect(zIndexManager.findIndex(id)).toBe(1);

        zIndexManager.assignIndex("workspace-dialog");
        zIndexManager.updateIndexOnSelect(id);

        expect(zIndexManager.findIndex(id)).toBe(2);
        expect(zIndexManager.findIndex("workspace-dialog")).toBe(1);
    });

    test("places a floating widget at the left or top edge only in the layout copy of a workspace", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const floating = [{type: "component", id: "log", defaultWidth: 300, defaultHeight: 200, defaultX: 0, defaultY: 0}];

        widgetsStore.initWidgets([], floating, "regular");
        widgetsStore.initWidgets([], floating, "workspace");

        // A regular layout places a widget at a position of 0 by the default offset.
        expect(widgetsStore.floatingWidgets.map(widget => [widget.defaultX, widget.defaultY])).toEqual([
            [125, 125],
            [0, 0]
        ]);
        // Only the workspace copy gives the widget a stacking order.
        expect((AppStore.Instance.zIndexManager.assignIndex as Mock).mock.calls).toEqual([[widgetsStore.floatingWidgets[1].id]]);
    });

    test("gives a catalog plot of a regular layout no settings, and the plot type that the layout keeps beside them", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-0", docked: true}, plotType: CatalogPlotType.Histogram, widgetSettings: {plotType: CatalogPlotType.Histogram, dragMode: false}}], [], "regular");

        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-0")?.plotType).toBe(CatalogPlotType.Histogram);
        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-0")?.dragMode).toBe(DragMode.Select);
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", "catalog-plot-0", "regular")).toBeUndefined();
    });

    test("creates a line plot by its widget type, even when a layout records its line style as a plot type", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        // An earlier build saved a line plot's plotType setting beside its widget type.
        const componentConfig = {
            id: "spatial-profiler",
            props: {id: "spatial-profiler-1", docked: true},
            widgetSettings: {coordinate: "y", plotType: "Steps"},
            plotType: "Steps"
        };

        widgetsStore.initWidgets([componentConfig], [{type: "component", id: "spatial-profiler", widgetSettings: {coordinate: "y"}, plotType: "Steps"}], "regular");

        expect(widgetsStore.spatialProfileWidgets.get("spatial-profiler-1")?.coordinate).toBe("y");
        expect(Array.from(widgetsStore.spatialProfileWidgets.values()).map(store => store.coordinate)).toEqual(["y", "y"]);
    });

    test("creates a catalog plot of the layout copy of a workspace by the plot type in its settings", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-0", docked: true}, widgetSettings: {plotType: CatalogPlotType.Histogram}}], [], "workspace");

        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-0")?.plotType).toBe(CatalogPlotType.Histogram);
    });

    test("gives a floating catalog plot of a workspace the component ID that its binding was registered with", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([], [{type: "component", id: "catalog-plot", widgetSettings: {plotType: CatalogPlotType.D2Scatter}}], "workspace");

        const [plot] = widgetsStore.floatingWidgets;
        expect(plot.componentId).toMatch(/^catalog-plot-component-\d+$/);
        expect(CatalogStore.Instance.widgetBindings.componentIds()).toContain(plot.componentId);
    });

    test("ignores the plot type in the settings of a catalog plot of a regular layout", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-0", docked: true}, widgetSettings: {plotType: CatalogPlotType.Histogram}}], [], "regular");

        expect(widgetsStore.catalogPlotWidgets.size).toBe(0);
    });

    test.each([
        ["histogram", CatalogPlotType.Histogram, HelpType.CATALOG_HISTOGRAM_PLOT],
        ["scatter", CatalogPlotType.D2Scatter, HelpType.CATALOG_SCATTER_PLOT]
    ])("restores the floating %s plot help button from a regular layout and the layout copy of a workspace", (_label, plotType, expectedHelpType) => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([], [{type: "component", id: "catalog-plot", widgetSettings: {plotType}}], "workspace");
        widgetsStore.initWidgets([], [{type: "component", id: "catalog-plot", plotType}], "regular");

        expect(widgetsStore.floatingWidgets).toHaveLength(2);
        widgetsStore.floatingWidgets.forEach(config => {
            expect(widgetsStore.catalogPlotWidgets.get(config.id)?.plotType).toBe(plotType);
            expect(config.helpType).toBe(expectedHelpType);
        });
    });

    test("creates a catalog plot of a regular layout by the plot type beside its settings, and one of the layout copy of a workspace by the type in them", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const docked = (id: string) => ({id: "catalog-plot", props: {id, docked: true}, plotType: CatalogPlotType.Histogram, widgetSettings: {plotType: CatalogPlotType.D2Scatter}});
        const floating = {type: "component", id: "catalog-plot", plotType: CatalogPlotType.Histogram, widgetSettings: {plotType: CatalogPlotType.D2Scatter}};

        widgetsStore.initWidgets([docked("catalog-plot-0")], [floating], "regular");
        expect(Array.from(widgetsStore.catalogPlotWidgets.values()).map(store => store.plotType)).toEqual([CatalogPlotType.Histogram, CatalogPlotType.Histogram]);

        widgetsStore.catalogPlotWidgets.clear();
        widgetsStore.initWidgets([docked("catalog-plot-5")], [floating], "workspace");
        expect(Array.from(widgetsStore.catalogPlotWidgets.values()).map(store => store.plotType)).toEqual([CatalogPlotType.D2Scatter, CatalogPlotType.D2Scatter]);
    });

    test("creates a catalog plot by the plot type beside its settings in a layout saved before they held it", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;

        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-0", docked: true}, plotType: CatalogPlotType.Histogram}], [], "regular");

        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-0")?.plotType).toBe(CatalogPlotType.Histogram);
    });
});

describe("WidgetsStore layout copy of a workspace", () => {
    test("saves a docked PV Preview Viewer with the own ID of its PV generator while it shows a preview", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("pv-generator", "pv-generator-0", {widgetId: "pv-generator-3"}, "workspace");

        expect(widgetsStore.toWidgetSettingsConfig("pv-preview", "pv-generator-0", "workspace")).toBeUndefined();
        runInAction(() => widgetsStore.pvGeneratorWidgets.get("pv-generator-0")?.setPreviewFrame({} as never));
        expect(widgetsStore.toWidgetSettingsConfig("pv-preview", "pv-generator-0", "workspace")).toEqual({pvGeneratorId: "pv-generator-3"});
        expect(widgetsStore.toWidgetSettingsConfig("pv-preview", "pv-generator-0", "regular")).toBeUndefined();
    });

    test("opens a new PV Preview Viewer at the default size, and fits a preview to the size of a viewer that is open already", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        const createViewer = rs.spyOn(widgetsStore, "createFloatingSettingsWidget").mockReturnValue(undefined as never);
        const generator = {previewFullViewWidth: 300, previewFullViewHeight: 200, onResizePreviewWidget: rs.fn()};

        widgetsStore.openPvPreviewViewer("pv-generator-0", generator as never);
        expect(createViewer).toHaveBeenCalledWith("PV Preview Viewer", "pv-generator-0", "pv-generator");
        expect(generator.onResizePreviewWidget).toHaveBeenLastCalledWith(550, 620);

        // A docked viewer that a workspace restored is open before its first preview.
        runInAction(() => widgetsStore.floatingSettingsWidgets.set("pv-generator-0-pv-preview-0", "pv-generator-0"));
        widgetsStore.openPvPreviewViewer("pv-generator-0", generator as never);
        expect(generator.onResizePreviewWidget).toHaveBeenLastCalledWith(300, 200);
    });

    test("shows a docked PV Preview Viewer in its PV generator again, and returns a viewer whose PV generator was not restored", () => {
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        widgetsStore.addWidget("pv-generator", "pv-generator-1", {widgetId: "pv-generator-3"}, "workspace");
        const viewer = (id: string, pvGeneratorId: string) => ({type: "tab", id, component: "pv-preview", config: {id, widgetSettings: {pvGeneratorId}}});
        const modelJson = {layout: {type: "row", children: [{type: "tabset", children: [viewer("pv-preview-0", "pv-generator-3"), viewer("pv-preview-1", "pv-generator-9")]}]}};

        expect(widgetsStore.attachDockedPvPreviews(modelJson)).toEqual(["pv-preview-1"]);
        expect(modelJson.layout.children[0].children[0]).toEqual({type: "tab", id: "pv-generator-1-pv-preview-0", component: "pv-preview", name: "PV Preview Viewer", config: {id: "pv-generator-1"}});
        expect(widgetsStore.floatingSettingsWidgets.get("pv-generator-1-pv-preview-0")).toBe("pv-generator-1");
    });

    beforeEach(() => {
        CatalogStore.Instance.widgetBindings.componentIds().forEach(componentId => CatalogStore.Instance.widgetBindings.closeComponent(componentId));
    });

    afterEach(() => {
        CatalogStore.Instance.widgetBindings.componentIds().forEach(componentId => CatalogStore.Instance.widgetBindings.closeComponent(componentId));
        rs.restoreAllMocks();
    });

    test("writes a layout copy that the whole workspace schema and the layout definition accept, with catalog plot borders and floating widgets", () => {
        // Required here: importing the models before the stores reaches a component before its config is set.
        const layoutConfig = require("models/Layout/LayoutConfig").LayoutConfig;
        const zIndexManager = new FloatingObjzIndexManager();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: null,
            imageViewConfigStore: {visibleImages: [], toConfig: () => ({}), applyConfig: rs.fn()},
            overlaySettings: {applyConfig: rs.fn(() => [])},
            zIndexManager
        } as any);
        const widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
        rs.spyOn(WidgetsStore, "Instance", "get").mockReturnValue(widgetsStore);
        widgetsStore.initWidgets(
            [
                {id: "catalog-plot", props: {id: "catalog-plot-0", docked: true}, widgetSettings: {widgetId: "plot-a", plotType: CatalogPlotType.D2Scatter, scatterBorder: {xMin: 0, xMax: 1, yMin: 2, yMax: 3}}},
                {id: "histogram", props: {id: "histogram-0", docked: true}, widgetSettings: {widgetId: "histogram-a"}}
            ],
            [
                {type: "component", id: "log", defaultWidth: 300, defaultHeight: 200, defaultX: 0, defaultY: 0},
                // A border made before the plot had data has values that are not finite. It is not saved.
                {type: "component", id: "catalog-plot", defaultWidth: 400, defaultHeight: 300, defaultX: 10, defaultY: 20, widgetSettings: {plotType: CatalogPlotType.Histogram, histogramBorder: {xMin: NaN, xMax: NaN}}}
            ],
            "workspace"
        );
        const modelJson = {
            global: {},
            layout: {
                type: "row",
                children: [
                    {type: "tabset", maximized: true, children: [{type: "tab", id: "catalog-plot-0", component: "catalog-plot"}]},
                    {type: "tabset", children: [{type: "tab", id: "histogram-0", component: "histogram"}]}
                ]
            }
        };

        const layout = JSON.parse(JSON.stringify(layoutConfig.createConfigToSave({widgetsStore, zIndexManager} as any, modelJson, "workspace")));

        expect(layout.floating.map((widget: any) => widget.widgetSettings?.histogramBorder)).toEqual([undefined, undefined]);
        expect(layout.docked.content[0].content[0].widgetSettings).toEqual(expect.objectContaining({widgetId: "plot-a", scatterBorder: {xMin: 0, xMax: 1, yMin: 2, yMax: 3}}));
        const workspace = {workspaceVersion: 2, frontendVersion: "6.1.0", files: [], layout};
        const validateWorkspace = new Ajv({strictTypes: false, allErrors: true}).compile(WORKSPACE_SCHEMA);
        expect(validateWorkspace(workspace)).toBe(true);
        expect(layoutConfig.prepareLayout(layout, "workspace")).toEqual(layout);
    });
});

describe("WidgetsStore settings button of a widget that has its settings open", () => {
    const parentId = "spectral-profiler-0";
    const parentType = "spectral-profiler";
    let zIndexManager: FloatingObjzIndexManager;
    let widgetsStore: WidgetsStore;

    beforeEach(() => {
        zIndexManager = new FloatingObjzIndexManager();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({zIndexManager, imageViewConfigStore: {visibleImages: []}} as any);
        widgetsStore = new (WidgetsStore as any)() as WidgetsStore;
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([720, 800])("keeps new spectral settings inside a %i px viewport", height => {
        const originalHeight = window.innerHeight;
        try {
            window.innerHeight = height;
            widgetsStore.createFloatingSettingsWidget("Z Profile", parentId, parentType);
            const settings = widgetsStore.floatingWidgets[0];
            expect(settings.defaultY).toBeGreaterThanOrEqual(40);
            expect((settings.defaultY ?? NaN) + 25 + settings.defaultHeight).toBeLessThanOrEqual(height);
            expect(settings.defaultHeight).toBe(Math.min(690, height - 40 - 25));
        } finally {
            window.innerHeight = originalHeight;
        }
    });

    const openSettingsBehindAnotherWidget = () => {
        widgetsStore.createFloatingSettingsWidget("Z Profile", parentId, parentType);
        const settings = widgetsStore.floatingWidgets[0];
        widgetsStore.addFloatingWidget(new WidgetConfig("log-0", {id: "log", type: "log", minWidth: 1, minHeight: 1, defaultWidth: 1, defaultHeight: 1, isCloseable: true}));
        expect(zIndexManager.findIndex(settings.id)).toBe(1);
        return settings;
    };

    test("brings the floating settings to the front from the button of the widget", () => {
        const settings = openSettingsBehindAnotherWidget();

        widgetsStore.createFloatingSettingsWidget("Z Profile", parentId, parentType);

        expect(widgetsStore.floatingWidgets.filter(w => w.parentId === parentId)).toEqual([settings]);
        expect(zIndexManager.findIndex(settings.id)).toBe(2);
        expect(zIndexManager.findIndex("log-0")).toBe(1);
    });

    test("brings the floating settings to the front from the cog of a docked widget", () => {
        const settings = openSettingsBehindAnotherWidget();
        const node = {getId: () => parentId, getComponent: () => parentType, getName: () => "Z Profile"};

        widgetsStore.onCogPinedClick(node as any);

        expect(widgetsStore.floatingWidgets.filter(w => w.parentId === parentId)).toEqual([settings]);
        expect(zIndexManager.findIndex(settings.id)).toBe(2);
        expect(zIndexManager.findIndex("log-0")).toBe(1);
    });

    test("keeps the saved tab selected when a workspace restores a background PV preview", () => {
        const generatorId = "pv-generator-0";
        const viewerId = generatorId + "-pv-preview-0";
        widgetsStore.addFloatingSettingsWidget(viewerId, generatorId, "pv-preview");
        const layoutModel = {
            doAction: rs.fn(),
            getNodeById: (id: string) => (id === viewerId ? {getType: () => "tab", isSelected: () => false} : undefined)
        };
        rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel} as any);

        widgetsStore.openPvPreviewViewer(generatorId, {onResizePreviewWidget: rs.fn()} as never);

        expect(layoutModel.doAction).not.toHaveBeenCalled();
        expect(widgetsStore.floatingWidgets).toHaveLength(0);
    });

    test("selects the tab of docked settings, and leaves a selected tab as it is", () => {
        const settingsId = `${parentId}-floating-settings-0`;
        widgetsStore.addFloatingSettingsWidget(settingsId, parentId, "floating-settings");
        let isSelected = false;
        const layoutModel = {
            doAction: rs.fn(),
            getNodeById: rs.fn((id: string) => (id === settingsId ? {getType: () => "tab", isSelected: () => isSelected} : undefined))
        };
        rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue({layoutModel} as any);

        widgetsStore.createFloatingSettingsWidget("Z Profile", parentId, parentType);
        isSelected = true;
        widgetsStore.createFloatingSettingsWidget("Z Profile", parentId, parentType);

        expect(widgetsStore.floatingWidgets).toHaveLength(0);
        expect(layoutModel.doAction.mock.calls).toEqual([[Actions.selectTab(settingsId)]]);
    });
});
