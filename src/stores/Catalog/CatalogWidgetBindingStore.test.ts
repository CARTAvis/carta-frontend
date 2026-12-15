import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {CatalogOverlay, CatalogPlotType, CatalogSettingsTabs, PreferenceKeys, WorkspaceIssueEffect, WorkspaceItemKind} from "enums";
import {AppStore, CatalogStore, PreferenceStore, WidgetsStore, WorkspaceIdRegistry} from "stores";

// Opening a catalog with no table widget gives it one, and with it the display state that chooses
// its overlay axes, which these tests' catalogs carry nothing to choose from. Choosing is covered by
// CatalogDisplayStoreAxes.test.ts.
let shouldAutoSelectOriginally: boolean;
beforeAll(() => {
    shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
});
afterAll(() => {
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
});

describe("CatalogWidgetBindingStore", () => {
    const catalogs = CatalogStore.Instance;
    const bindings = catalogs.widgetBindings;
    const widgets = WidgetsStore.Instance;
    const plot = {xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter};

    beforeEach(() => {
        bindings.componentIds().forEach(componentId => bindings.closeComponent(componentId));
        Array.from(widgets.catalogPlotWidgets.keys()).forEach(widgetId => bindings.deletePlot(widgetId));
        catalogs.catalogProfileStores.clear();
        catalogs.catalogImageIds.clear();
        widgets.catalogWidgets.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        rs.restoreAllMocks();
    });

    test("takes the fallback as the plot's catalog when Restore cannot bring back the saved one", () => {
        const widgetId = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
        bindings.register("catalog-plot-component-0", 5, widgetId);
        catalogs.catalogProfileStores.set(5, {catalogInfo: {fileInfo: {name: "fallback.vot"}}, catalogHeader: []} as any);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);

        const issues = bindings.restore({"catalog-plot-0": {type: "catalog-plot", catalogId: 1}}, [{id: 1, source: {type: "file", filename: "missing.vot"}}], new Map());

        expect(bindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(5);
        expect(bindings.savedCatalogWidgets(new Set([2]))["catalog-plot-0"]?.catalogId).toBe(2);
        expect(issues).toContainEqual({
            kind: WorkspaceItemKind.CatalogPlot,
            subject: widgetId,
            message: "Could not restore catalog plot catalog-plot-0: the catalog missing.vot is unavailable; it is showing catalog file 5 instead",
            reason: "the catalog missing.vot is unavailable; it is showing catalog file 5 instead",
            causeCatalogId: 1,
            effect: WorkspaceIssueEffect.CatalogNotRestored,
            effectDetail: "catalog file 5"
        });
        // The unavailable catalog's ID is not held back from the next catalog opened.
        expect(WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, 55)).toBe(1);
    });

    test("names no catalog the workspace is not saving, though it is still loaded", () => {
        catalogs.catalogProfileStores.set(5, {getColumnHeader: () => ({dataType: CARTA.ColumnType.Double})} as any);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);
        widgets.getCatalogWidgetStore("catalog-overlay-0", 5).setWidgetId("table-a");
        bindings.register("catalog-plot-component-0", 5, widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string);

        expect(Object.keys(bindings.savedCatalogWidgets(new Set([2])))).toEqual(["table-a", "catalog-plot-0"]);
        // A catalog left out of the save, such as one on a generated image, is not named by a widget.
        expect(bindings.savedCatalogWidgets(new Set())).toEqual({});
    });

    test("gives each new plot tab a stable ID no other catalog widget has", () => {
        // A table widget already has the ID the first plot would take.
        widgets.getCatalogWidgetStore("catalog-overlay-0").setWidgetId("catalog-plot-0");
        ["catalog-plot-0", "catalog-plot-1", "catalog-plot-2"].forEach(id => widgets.addCatalogPlotWidget(plot, id));

        bindings.register("catalog-plot-component-0", undefined, "catalog-plot-0");
        // A layout names the ID a plot was saved with, twice when it was edited by hand.
        bindings.registerRestored("catalog-plot-component-1", "catalog-plot-1", "plot-b");
        bindings.registerRestored("catalog-plot-component-2", "catalog-plot-2", "plot-b");

        expect(bindings.layoutSettingsFor("catalog-plot-0")?.widgetId).toBe("catalog-plot-0-1");
        expect(bindings.layoutSettingsFor("catalog-plot-1")?.widgetId).toBe("plot-b");
        expect(bindings.layoutSettingsFor("catalog-plot-2")?.widgetId).toBe("plot-b-1");
    });

    test("rebinds to the restored Catalog and releases the plot it replaces", () => {
        const restored = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
        const replaced = widgets.addCatalogPlotWidget(plot, "catalog-plot-1") as string;
        bindings.register("catalog-plot-component-0", 1, restored);
        bindings.register("catalog-plot-component-0", 5, replaced);
        catalogs.catalogProfileStores.set(5, {getColumnHeader: () => ({dataType: CARTA.ColumnType.Double})} as any);

        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 20);

        const issues = bindings.restore({"catalog-plot-0": {type: "catalog-plot", catalogId: 20}}, [{id: 20, source: {type: "file", filename: "sources.vot"}}], new Map([[20, 5]]));

        expect(issues).toEqual([]);
        expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 5, widgetId: restored});
        expect(widgets.catalogPlotWidgets.has(replaced)).toBe(false);
        expect(bindings.savedCatalogWidgets(new Set([20]))["catalog-plot-0"]?.catalogId).toBe(20);
    });

    test("opens a floating plot tab on the catalog, drawn from the given columns", () => {
        catalogs.catalogProfileStores.set(5, {getColumnHeader: () => ({dataType: CARTA.ColumnType.Double})} as any);

        bindings.openPlot(5, {xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter});

        const componentId = bindings.componentIds()[0];
        const shown = bindings.displayedForComponent(componentId);
        expect(shown?.catalogFileId).toBe(5);
        expect(widgets.catalogPlotWidgets.get(shown?.widgetId ?? "")).toMatchObject({xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter});
        widgets.removeFloatingWidgets();
    });

    test("gives a plot tab a plot of its own type for a catalog it has not shown before", () => {
        const widgetId = widgets.addCatalogPlotWidget({xColumnName: "RA", plotType: CatalogPlotType.Histogram}, "catalog-plot-0") as string;
        bindings.register("catalog-plot-component-0", 5, widgetId);
        catalogs.catalogProfileStores.set(6, {getColumnHeader: () => undefined} as any);

        bindings.show("catalog-plot-component-0", 6);

        const shown = bindings.displayedForComponent("catalog-plot-component-0");
        expect(shown?.catalogFileId).toBe(6);
        expect(shown?.widgetId).not.toBe(widgetId);
        expect(widgets.catalogPlotWidgets.get(shown?.widgetId ?? "")).toMatchObject({xColumnName: CatalogOverlay.NONE, plotType: CatalogPlotType.Histogram});
        // The plot kept for the catalog it showed before is still there to go back to.
        expect(widgets.catalogPlotWidgets.get(widgetId)?.xColumnName).toBe("RA");
    });

    test("validates numeric columns when their Catalog arrives", () => {
        const addWarning = rs.spyOn(AppStore.Instance.logStore, "addWarning").mockImplementation(rs.fn());
        const widgetId = widgets.addCatalogPlotWidget({...plot, yColumnName: "Text"}, "catalog-plot-0") as string;
        bindings.register("catalog-plot-component-0", 5, widgetId);
        catalogs.catalogProfileStores.set(5, {
            catalogInfo: {fileInfo: {name: "sources.vot"}},
            getColumnHeader: (name: string) => ({dataType: name === "Text" ? CARTA.ColumnType.String : CARTA.ColumnType.Double})
        } as any);

        bindings.validateColumns(5);

        expect(widgets.catalogPlotWidgets.get(widgetId)?.xColumnName).toBe("RA");
        expect(widgets.catalogPlotWidgets.get(widgetId)?.yColumnName).toBe(CatalogOverlay.NONE);
        expect(addWarning).toHaveBeenCalledWith(expect.stringContaining('"Text" is not a valid numeric column'), ["catalog"]);
    });

    test("reports missing column names after a restored binding is resolved", () => {
        const widgetId = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
        bindings.register("catalog-plot-component-0", 1, widgetId);
        catalogs.catalogProfileStores.set(5, {getColumnHeader: (name: string) => (name === "RA" ? {dataType: CARTA.ColumnType.Double} : undefined)} as any);

        const issues = bindings.restore({"catalog-plot-0": {type: "catalog-plot", catalogId: 8, xColumnName: "RA", yColumnName: "Gone"}}, [{id: 8, source: {type: "file", filename: "sources.vot"}}], new Map([[8, 5]]));

        expect(issues).toContainEqual({
            kind: WorkspaceItemKind.CatalogPlot,
            subject: widgetId,
            message: "Could not fully restore catalog plot catalog-plot-0 for the catalog sources.vot: column Gone is unavailable",
            reason: "column Gone of the catalog sources.vot is unavailable"
        });
    });

    describe("the plots that a tab keeps for the catalogs it does not show", () => {
        const numeric = {getColumnHeader: (name: string) => (name === "Gone" ? undefined : {dataType: CARTA.ColumnType.Double})} as any;

        test("saves the plot of each other saved catalog with the tab", () => {
            catalogs.catalogProfileStores.set(5, numeric);
            catalogs.catalogProfileStores.set(6, numeric);
            catalogs.catalogProfileStores.set(7, numeric);
            WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 1);
            WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 6, 2);
            WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 7, 3);
            // The tab shows catalog 1, the first catalog it was registered on.
            bindings.register("catalog-plot-component-0", 5, widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string);
            bindings.register("catalog-plot-component-0", 6, widgets.addCatalogPlotWidget({xColumnName: "FLUX", yColumnName: "SIZE", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-1") as string);
            bindings.register("catalog-plot-component-0", 7, widgets.addCatalogPlotWidget(plot, "catalog-plot-2") as string);

            // Catalog 3 is not saved, so its plot is left out.
            const saved = bindings.savedCatalogWidgets(new Set([1, 2]));

            expect(saved["catalog-plot-0"]).toMatchObject({type: "catalog-plot", catalogId: 1, xColumnName: "RA"});
            expect(Object.keys((saved["catalog-plot-0"] as any).otherPlots)).toEqual(["2"]);
            expect((saved["catalog-plot-0"] as any).otherPlots["2"]).toMatchObject({xColumnName: "FLUX", yColumnName: "SIZE"});
        });

        test("gives the tab back a plot for each other restored catalog, and reports a column that is gone", () => {
            const shownId = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
            bindings.register("catalog-plot-component-0", 5, shownId);
            catalogs.catalogProfileStores.set(5, numeric);
            catalogs.catalogProfileStores.set(6, numeric);
            catalogs.catalogProfileStores.set(7, numeric);

            const issues = bindings.restore(
                {
                    "catalog-plot-0": {
                        type: "catalog-plot",
                        catalogId: 1,
                        xColumnName: "RA",
                        yColumnName: "DEC",
                        // Catalog 9 is not restored.
                        otherPlots: {"2": {xColumnName: "FLUX", yColumnName: "Gone", isLogScaleY: false}, "9": {xColumnName: "RA"}}
                    }
                },
                [
                    {id: 1, source: {type: "file", filename: "a.vot"}},
                    {id: 2, source: {type: "file", filename: "b.vot"}}
                ],
                new Map([
                    [1, 5],
                    [2, 6]
                ])
            );

            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 5, widgetId: shownId});
            bindings.show("catalog-plot-component-0", 6);
            const other = bindings.displayedForComponent("catalog-plot-component-0");
            expect(other?.catalogFileId).toBe(6);
            expect(widgets.catalogPlotWidgets.get(other?.widgetId ?? "")).toMatchObject({xColumnName: "FLUX", yColumnName: CatalogOverlay.NONE, isLogScaleY: false, plotType: CatalogPlotType.D2Scatter});
            expect(issues).toEqual([
                {
                    kind: WorkspaceItemKind.CatalogPlot,
                    subject: "catalog-plot-0",
                    message: "Could not fully restore catalog plot catalog-plot-0 for the catalog b.vot: column Gone is unavailable",
                    reason: "column Gone of the catalog b.vot is unavailable"
                }
            ]);
            // Closing the tab drops the plot it got back too.
            bindings.closeComponent("catalog-plot-component-0");
            expect(widgets.catalogPlotWidgets.has(other?.widgetId ?? "")).toBe(false);
        });

        test("rebinds the plot that a layout brought back on another catalog, then gives that catalog its own saved plot", () => {
            // The layout put the tab on file 6 before the restore knew which catalog it showed.
            const layoutPlotId = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
            bindings.register("catalog-plot-component-0", 6, layoutPlotId);
            catalogs.catalogProfileStores.set(5, numeric);
            catalogs.catalogProfileStores.set(6, numeric);

            bindings.restore(
                {"catalog-plot-0": {type: "catalog-plot", catalogId: 1, xColumnName: "RA", yColumnName: "DEC", otherPlots: {"2": {xColumnName: "FLUX", yColumnName: "SIZE"}}}},
                [
                    {id: 1, source: {type: "file", filename: "a.vot"}},
                    {id: 2, source: {type: "file", filename: "b.vot"}}
                ],
                new Map([
                    [1, 5],
                    [2, 6]
                ])
            );

            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 5, widgetId: layoutPlotId});
            bindings.show("catalog-plot-component-0", 6);
            const other = bindings.displayedForComponent("catalog-plot-component-0")?.widgetId ?? "";
            expect(other).not.toBe(layoutPlotId);
            expect(widgets.catalogPlotWidgets.get(other)).toMatchObject({xColumnName: "FLUX", yColumnName: "SIZE"});
        });

        test("gives a histogram tab histograms, makes no second plot when it is restored again, and ignores a plot saved for the catalog it shows", () => {
            bindings.register("catalog-plot-component-0", 5, widgets.addCatalogPlotWidget({xColumnName: "RA", plotType: CatalogPlotType.Histogram}, "catalog-plot-0") as string);
            catalogs.catalogProfileStores.set(5, numeric);
            catalogs.catalogProfileStores.set(6, numeric);
            const restore = () =>
                bindings.restore(
                    // Only an edited workspace saves the catalog that the tab shows in `otherPlots`.
                    {"catalog-plot-0": {type: "catalog-plot", catalogId: 1, xColumnName: "RA", otherPlots: {"1": {xColumnName: "SIZE"}, "2": {xColumnName: "FLUX", nBinX: 7}}}},
                    [
                        {id: 1, source: {type: "file", filename: "a.vot"}},
                        {id: 2, source: {type: "file", filename: "b.vot"}}
                    ],
                    new Map([
                        [1, 5],
                        [2, 6]
                    ])
                );

            restore();
            const plotCount = widgets.catalogPlotWidgets.size;
            restore();

            expect(widgets.catalogPlotWidgets.size).toBe(plotCount);
            expect(widgets.catalogPlotWidgets.get(bindings.displayedForComponent("catalog-plot-component-0")?.widgetId ?? "")?.xColumnName).toBe("RA");
            bindings.show("catalog-plot-component-0", 6);
            expect(widgets.catalogPlotWidgets.get(bindings.displayedForComponent("catalog-plot-component-0")?.widgetId ?? "")).toMatchObject({xColumnName: "FLUX", yColumnName: undefined, nBinX: 7, plotType: CatalogPlotType.Histogram});
        });

        test("gives a tab whose own catalog is gone the saved plot of the catalog that it shows instead", () => {
            const shownId = widgets.addCatalogPlotWidget(plot, "catalog-plot-0") as string;
            bindings.register("catalog-plot-component-0", 6, shownId);
            catalogs.catalogProfileStores.set(6, {...numeric, catalogInfo: {fileInfo: {name: "b.vot"}}});

            bindings.restore(
                {"catalog-plot-0": {type: "catalog-plot", catalogId: 1, otherPlots: {"2": {xColumnName: "FLUX", yColumnName: "SIZE"}}}},
                [
                    {id: 1, source: {type: "file", filename: "missing.vot"}},
                    {id: 2, source: {type: "file", filename: "b.vot"}}
                ],
                new Map([[2, 6]])
            );

            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 6, widgetId: shownId});
            expect(widgets.catalogPlotWidgets.get(shownId)).toMatchObject({xColumnName: "FLUX", yColumnName: "SIZE"});
        });
    });

    describe("falling back when a widget's catalog is gone", () => {
        const loaded = {catalogInfo: {fileInfo: {name: "loaded.vot"}}, catalogHeader: [], getColumnHeader: () => ({dataType: CARTA.ColumnType.Double})} as any;

        /** Catalogs by image, all loaded, with image 7 in front. */
        function openCatalogs(catalogsByImage: Record<number, number[]>, activeImageFileId?: number) {
            Object.entries(catalogsByImage).forEach(([imageFileId, catalogFileIds]) =>
                catalogFileIds.forEach(catalogFileId => {
                    catalogs.catalogProfileStores.set(catalogFileId, loaded);
                    catalogs.catalogImageIds.set(catalogFileId, Number(imageFileId));
                })
            );
            const frame = activeImageFileId === undefined ? null : {frameInfo: {fileId: activeImageFileId}, spatialSiblings: []};
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, imageViewConfigStore: {visibleFrames: frame ? [frame] : []}, zIndexManager: {assignIndex: rs.fn()}} as any);
        }

        afterEach(() => {
            widgets.catalogWidgets.clear();
        });

        test("moves a plot onto a catalog on the same image it already has settings for", () => {
            openCatalogs({7: [1, 2, 3]}, 7);
            ["catalog-plot-0", "catalog-plot-1"].forEach(id => widgets.addCatalogPlotWidget(plot, id));
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 3, "catalog-plot-1");
            bindings.show("catalog-plot-component-0", 1);

            bindings.catalogClosed(1);

            expect(bindings.catalogOf("catalog-plot-component-0")).toBe(3);
        });

        test("gives a plot a plot of its own type on the catalog it moves to when the closed one had its only plot", () => {
            openCatalogs({7: [1, 2]}, 7);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            bindings.catalogClosed(1);

            const shown = bindings.displayedForComponent("catalog-plot-component-0");
            expect(shown?.catalogFileId).toBe(2);
            expect(widgets.catalogPlotWidgets.get(shown?.widgetId ?? "")?.plotType).toBe(CatalogPlotType.D2Scatter);
        });

        test("keeps a plot tab's type when its last catalog closes, for the next catalog it shows", () => {
            openCatalogs({7: [1]}, 7);
            widgets.addCatalogPlotWidget({xColumnName: "RA", plotType: CatalogPlotType.Histogram}, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            bindings.catalogClosed(1);
            catalogs.catalogProfileStores.delete(1);
            const unbound = bindings.displayedForComponent("catalog-plot-component-0");
            expect(unbound?.catalogFileId).toBeUndefined();
            expect(widgets.catalogPlotWidgets.get(unbound?.widgetId ?? "")?.plotType).toBe(CatalogPlotType.Histogram);

            openCatalogs({7: [3]}, 7);
            bindings.show("catalog-plot-component-0", 3);

            // The plot kept for no catalog becomes the new catalog's, rather than a second one.
            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 3, widgetId: unbound?.widgetId});
        });

        test("shows a catalog opened on the image in front on a plot tab a layout brought back before any catalog was open", () => {
            openCatalogs({}, 7);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.registerRestored("catalog-plot-component-0", "catalog-plot-0");
            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: undefined, widgetId: "catalog-plot-0"});

            openCatalogs({7: [1]}, 7);
            bindings.catalogOpened(1, true);

            expect(bindings.displayedForComponent("catalog-plot-component-0")).toEqual({catalogFileId: 1, widgetId: "catalog-plot-0"});
        });

        test("moves a plot tab off another image's catalog onto one opened on the image in front", () => {
            openCatalogs({7: [1]}, 8);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            openCatalogs({8: [2]}, 8);
            bindings.catalogOpened(2, true);

            const shown = bindings.displayedForComponent("catalog-plot-component-0");
            expect(shown?.catalogFileId).toBe(2);
            expect(widgets.catalogPlotWidgets.get(shown?.widgetId ?? "")?.plotType).toBe(CatalogPlotType.D2Scatter);
            // What it was drawing from catalog 1 is kept for when it goes back to it.
            expect(widgets.catalogPlotWidgets.has("catalog-plot-0")).toBe(true);
        });

        test("leaves a plot tab alone for a catalog opened on an image not in front", () => {
            openCatalogs({7: [1]}, 7);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            openCatalogs({8: [2]}, 7);
            bindings.catalogOpened(2, true);

            expect(bindings.catalogOf("catalog-plot-component-0")).toBe(1);
        });

        test("leaves every table alone for a catalog opened on an image not in front, even its first", () => {
            openCatalogs({7: [1]}, 7);
            widgets.getCatalogWidgetStore("catalog-overlay-0", 1);
            widgets.getCatalogWidgetStore("catalog-overlay-1", 1);

            // An online query sent before the image in front changed lands on the image it was sent for.
            openCatalogs({8: [2]}, 7);
            bindings.catalogOpened(2, true);

            expect(bindings.catalogOf("catalog-overlay-0")).toBe(1);
            expect(bindings.catalogOf("catalog-overlay-1")).toBe(1);
            expect(widgets.catalogWidgets.size).toBe(2);
        });

        test("does not hand the settings section of a closed catalog to the next one given its file ID", () => {
            openCatalogs({7: [1, 2]}, 7);
            const widgetStore = widgets.getCatalogWidgetStore("catalog-overlay-0", 1);
            widgetStore.setSettingsTab(2, CatalogSettingsTabs.ORIENTATION);

            bindings.catalogClosed(2);

            expect(widgetStore.settingsTabFor(2)).toBe(CatalogSettingsTabs.SIZE);
        });

        test("moves a table onto the first catalog left on the same image", () => {
            openCatalogs({7: [1, 2, 3], 8: [4]}, 8);
            widgets.getCatalogWidgetStore("catalog-overlay-0", 1);

            bindings.catalogClosed(1);

            expect(bindings.catalogOf("catalog-overlay-0")).toBe(2);
        });

        test("moves a table and a plot onto the active image when their own image has nothing left", () => {
            openCatalogs({7: [1], 8: [4, 5]}, 8);
            widgets.getCatalogWidgetStore("catalog-overlay-0", 1);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            bindings.catalogClosed(1);

            expect(bindings.catalogOf("catalog-overlay-0")).toBe(4);
            expect(bindings.catalogOf("catalog-plot-component-0")).toBe(4);
        });

        test("leaves a table and a plot showing no catalog rather than one on an image not in front", () => {
            openCatalogs({7: [1], 8: [4]});
            widgets.getCatalogWidgetStore("catalog-overlay-0", 1);
            widgets.addCatalogPlotWidget(plot, "catalog-plot-0");
            bindings.register("catalog-plot-component-0", 1, "catalog-plot-0");

            bindings.catalogClosed(1);

            expect(bindings.catalogOf("catalog-overlay-0")).toBeUndefined();
            expect(bindings.catalogOf("catalog-plot-component-0")).toBeUndefined();
        });

        test("restores a table whose catalog is unavailable onto the active image, not onto any loaded catalog", () => {
            openCatalogs({8: [4], 7: [6]}, 7);
            widgets.getCatalogWidgetStore("catalog-overlay-0", 99).setWidgetId("widget-a");
            catalogs.catalogImageIds.set(6, 7);

            const issues = bindings.restore({"widget-a": {type: "catalog-overlay", catalogId: 20}}, [{id: 30, source: {type: "file", filename: "shown.vot"}}], new Map([[30, 6]]));

            expect(bindings.catalogOf("catalog-overlay-0")).toBe(6);
            expect(issues).toContainEqual({
                kind: WorkspaceItemKind.CatalogWidget,
                subject: "widget-a",
                message: "Could not restore catalog widget widget-a: workspace catalog 20 is unavailable; it is showing the catalog shown.vot instead",
                reason: "workspace catalog 20 is unavailable; it is showing the catalog shown.vot instead",
                causeCatalogId: 20,
                effect: WorkspaceIssueEffect.CatalogNotRestored,
                effectDetail: "the catalog shown.vot"
            });
        });

        test("restores a table whose catalog is unavailable onto no catalog when none can be shown", () => {
            openCatalogs({8: [4]});
            widgets.getCatalogWidgetStore("catalog-overlay-0", 99).setWidgetId("widget-a");

            const issues = bindings.restore({"widget-a": {type: "catalog-overlay", catalogId: 20}}, [], new Map());

            expect(bindings.catalogOf("catalog-overlay-0")).toBeUndefined();
            expect(issues.map(issue => issue.message)).toEqual(["Could not restore catalog widget widget-a: workspace catalog 20 is unavailable"]);
        });
    });
});
