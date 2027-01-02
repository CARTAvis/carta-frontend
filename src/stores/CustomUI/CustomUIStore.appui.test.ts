import {rs} from "@rstest/core";
import {Actions, DockLocation, Model, type TabNode} from "flexlayout-react";
import {runInAction} from "mobx";

import {DialogId} from "enums";
import {AppStore, CustomUIStore} from "stores";

describe("app.ui facade", () => {
    beforeEach(() => CustomUIStore.Instance.clear());

    test("app.ui resolves and registerWidget reaches the store", () => {
        AppStore.Instance.ui.registerWidget("w", {schema: {type: "object"}});
        expect(CustomUIStore.Instance.definitions.has("w")).toBe(true);
    });

    test("app.ui.plot registers a widget that draws the plot", () => {
        AppStore.Instance.ui.plot("p", {type: "scatter", data: {datasets: [{data: [{x: 1, y: 2}]}]}});
        const def = CustomUIStore.Instance.definitions.get("p");
        expect(def?.isPlot).toBe(true);
        expect(def?.formData).toEqual({plot: {type: "scatter", data: {datasets: [{data: [{x: 1, y: 2}]}]}}});
    });

    test("open returns a handle whose onClose fires when the dialog is closed", () => {
        const appStore = AppStore.Instance;
        appStore.ui.registerDialog("d", {schema: {type: "object"}});
        const handle = appStore.ui.open("d");
        expect(handle?.id).toBe("d");

        const onClose = rs.fn();
        handle?.onClose(onClose);
        expect(onClose).not.toHaveBeenCalled();

        // Closing flips DialogStore visibility; the AppStore close-detection reaction
        // then calls customUIStore.notifyClosed -> the onClose callback.
        appStore.ui.close("d");
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test.each(["widget", "dialog"])("onClose can open a %s again that the snippet closed, but not one that it unregistered", surface => {
        const {ui, widgetsStore, dialogStore} = AppStore.Instance;
        const isShown = () => widgetsStore.floatingWidgets.some(widget => widget.id === "custom-ui-w") || !!dialogStore.dialogVisible.get("custom-ui-w");
        const register = surface === "widget" ? ui.registerWidget : ui.registerDialog;
        register("w", {schema: {type: "object"}});
        const onClose = rs.fn(() => ui.open("w")?.onClose(onClose));
        ui.open("w")?.onClose(onClose);

        ui.close("w");
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(isShown()).toBe(true);

        ui.unregister("w");
        expect(onClose).toHaveBeenCalledTimes(2);
        expect(isShown()).toBe(false);
    });

    test("onClose can open the dialog that replaces a widget", () => {
        const {ui, widgetsStore, dialogStore} = AppStore.Instance;
        ui.registerWidget("w", {schema: {type: "object"}});
        ui.open("w")?.onClose(() => ui.open("w"));
        ui.registerDialog("w", {schema: {type: "object"}});
        expect(widgetsStore.floatingWidgets).toHaveLength(0);
        expect(dialogStore.dialogVisible.get("custom-ui-w")).toBe(true);
    });

    const dockWidget = (onClose: () => void) => {
        const {ui, widgetsStore, layoutStore} = AppStore.Instance;
        const model = Model.fromJson({global: {}, layout: {type: "row", children: [{type: "tabset", id: "set", children: [{type: "tab", id: "image-view", component: "image-view"}]}]}});
        model.addChangeListener((layoutStore as any).countLayoutModelChange);
        runInAction(() => (layoutStore.layoutModel = model));
        ui.registerWidget("w", {schema: {type: "object"}});
        ui.open("w")?.onClose(onClose);
        // Dragging the pin adds the tab first, and then takes the widget off the floating list
        model.doAction(Actions.addTab({type: "tab", id: "custom-ui-w", component: "custom"}, "set", DockLocation.CENTER, -1));
        widgetsStore.removeFloatingWidget("custom-ui-w", true);
        return model;
    };

    test("a docked widget stays open, and close removes its tab", () => {
        const {ui, widgetsStore} = AppStore.Instance;
        const onClose = rs.fn();
        const model = dockWidget(onClose);
        expect(onClose).not.toHaveBeenCalled();

        ui.open("w");
        expect(widgetsStore.floatingWidgets).toHaveLength(0);

        ui.close("w");
        expect(model.getNodeById("custom-ui-w")).toBeUndefined();
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test("registering an open widget again changes the title of its window or tab", () => {
        const {ui, widgetsStore} = AppStore.Instance;
        ui.registerWidget("w", {title: "Region 1", schema: {type: "object"}});
        ui.open("w");
        ui.registerWidget("w", {title: "Region 2", schema: {type: "object"}});
        expect(widgetsStore.floatingWidgets.map(widget => widget.title)).toEqual(["Region 2"]);
        ui.close("w");

        const model = dockWidget(rs.fn());
        ui.registerWidget("w", {title: "Region 3", schema: {type: "object"}});
        expect((model.getNodeById("custom-ui-w") as TabNode).getName()).toBe("Region 3");
    });

    test("a snippet that picks the ID of a CARTA widget or dialog leaves that one alone", () => {
        const {ui, dialogStore, layoutStore} = AppStore.Instance;
        const model = dockWidget(rs.fn());
        ui.registerWidget("image-view", {schema: {type: "object"}});
        ui.unregister("image-view");
        expect(layoutStore.layoutModel).toBe(model);
        expect(model.getNodeById("image-view")).toBeDefined();

        ui.registerDialog(DialogId.Preference, {schema: {type: "object"}});
        ui.open(DialogId.Preference);
        expect(dialogStore.dialogVisible.get(DialogId.Preference)).toBeFalsy();
    });

    test("closing the tab of a docked widget calls onClose", () => {
        const onClose = rs.fn();
        dockWidget(onClose).doAction(Actions.deleteTab("custom-ui-w"));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    test("a widget opens in each run of a snippet that first clears the floating widgets", async () => {
        const {snippetStore, widgetsStore} = AppStore.Instance;
        const code = 'app.ui.registerWidget("w", {render: () => {}}); app.widgetsStore.removeFloatingWidgets(); app.ui.open("w");';
        (window as any).app = AppStore.Instance;
        for (let run = 0; run < 3; run++) {
            expect(await snippetStore.executeSnippet({code, frontendVersion: "", snippetVersion: 1})).toBe(true);
            expect(widgetsStore.floatingWidgets.map(widget => widget.id)).toEqual(["custom-ui-w"]);
        }
        delete (window as any).app;
    });
});
