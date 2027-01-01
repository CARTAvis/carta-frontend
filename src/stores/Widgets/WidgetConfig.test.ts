import Ajv from "ajv";

import {HistogramSettingsTabs, ImageViewSettingsPanelTabs, PlotType, SmoothingType, SpatialProfilerSettingsTabs, SpectralProfilerSettingsTabs, StokesAnalysisSettingsTabs} from "enums";
import {type ConfigurableStore, type Persisted, type WorkspaceLayoutConfigurable} from "models";
import {REGULAR_WIDGET_SETTINGS} from "models/Layout/RegularLayout.fixture";
// Import the stores before the widget stores. If a widget store is imported alone, a circular import reaches ColormapComponent before "utilities" is initialized.
import {AppStore, PreferenceStore, WidgetsStore} from "stores";
import {ImageViewConfigStore} from "stores/ImageViewConfig/ImageViewConfigStore";
import {undeclaredFields} from "utilities/schema/pendingSchemaFields";

import {AnimatorWidgetStore} from "./AnimatorWidgetStore/AnimatorWidgetStore";
import {HistogramWidgetStore} from "./HistogramWidgetStore/HistogramWidgetStore";
import {PvGeneratorWidgetStore} from "./PvGeneratorWidgetStore/PvGeneratorWidgetStore";
import {RenderConfigWidgetStore} from "./RenderConfigWidgetStore/RenderConfigWidgetStore";
import {SpatialProfileWidgetStore} from "./SpatialProfileWidgetStore/SpatialProfileWidgetStore";
import {SpectralLineQueryWidgetStore} from "./SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore";
import {SpectralProfileWidgetStore} from "./SpectralProfileWidget/SpectralProfileWidgetStore";
import {StatsWidgetStore} from "./StatsWidgetStore/StatsWidgetStore";
import {StokesAnalysisWidgetStore} from "./StokesAnalysisWidgetStore/StokesAnalysisWidgetStore";

// Loaded after the stores, because loading the models first runs into an import cycle.
/* eslint-disable @typescript-eslint/naming-convention */
const {LayoutConfig} = require("models");
const {getWidgetMap} = require("models/Widget/Widget");
/* eslint-enable @typescript-eslint/naming-convention */

const LAYOUT_SCHEMA = require("carta-schemas/layout_schema_2.json");
const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

const SMOOTHING = {
    type: SmoothingType.GAUSSIAN,
    lineColor: "#123123",
    lineType: PlotType.LINES,
    lineWidth: 2,
    pointRadius: 2,
    isOverlayOn: true,
    boxcarSize: 4,
    gaussianSigma: 2.5,
    hanningSize: 5,
    decimationWidth: 4,
    binWidth: 3,
    savitzkyGolaySize: 7,
    savitzkyGolayOrder: 2,
    selectedLine: "q",
    lineColors: {q: "#ff0000"}
};

/** The settings that only a regular layout keeps: the range of the data, and the rest frame switches and redshift of a spectral profiler. */
const REGULAR_ONLY_SETTINGS = ["minXVal", "maxXVal", "minYVal", "maxYVal", "xAxisRestFrameEnabled", "restFrameRedshift", "yAxisRestFrameEnabled"];

type LayoutWidget = WorkspaceLayoutConfigurable<object> & Partial<ConfigurableStore<object, Persisted<object>>>;

/** The widget stores whose settings a regular layout keeps, by the type of the widget. */
const REGULAR_WIDGETS: [keyof typeof REGULAR_WIDGET_SETTINGS, () => ConfigurableStore<object, Persisted<object>>][] = [
    ["render-config", () => new RenderConfigWidgetStore()],
    ["histogram", () => new HistogramWidgetStore()],
    ["spatial-profiler", () => new SpatialProfileWidgetStore()],
    ["spectral-profiler", () => new SpectralProfileWidgetStore()],
    ["stokes", () => new StokesAnalysisWidgetStore()],
    ["animator", () => new AnimatorWidgetStore()]
];

/** The extra settings that the layout copy of a workspace keeps, by the type of the widget. */
const WORKSPACE_EXTRAS: [string, () => LayoutWidget, object][] = [
    ["render-config", () => new RenderConfigWidgetStore(), {widgetId: "render-a"}],
    ["histogram", () => new HistogramWidgetStore(), {widgetId: "histogram-a", settingsTabId: HistogramSettingsTabs.STYLING, autoBins: false, numBins: 40}],
    ["spatial-profiler", () => new SpatialProfileWidgetStore(), {widgetId: "spatial-a", markerTextVisible: true, settingsTabId: SpatialProfilerSettingsTabs.SMOOTHING, smoothing: SMOOTHING}],
    ["spectral-profiler", () => new SpectralProfileWidgetStore(), {widgetId: "spectral-a", markerTextVisible: true, secondaryAxisCursorInfoVisible: true, settingsTabId: SpectralProfilerSettingsTabs.SMOOTHING, smoothing: SMOOTHING}],
    ["stokes", () => new StokesAnalysisWidgetStore(), {widgetId: "stokes-a", invertedColorMap: true, fractionalPolVisible: true, referenceAxesVisible: false, settingsTabId: StokesAnalysisSettingsTabs.SMOOTHING, smoothing: SMOOTHING}],
    ["stats", () => new StatsWidgetStore(), {widgetId: "stats-a"}],
    ["pv-generator", () => new PvGeneratorWidgetStore(), {widgetId: "pv-a"}],
    ["spectral-line-query", () => new SpectralLineQueryWidgetStore(), {widgetId: "query-a"}]
];

/** Returns the settings that a regular layout keeps for a widget type, with the values that the tests apply. */
function regularSettingsOf(type: string): object {
    return (REGULAR_WIDGET_SETTINGS as Record<string, object>)[type] ?? {};
}

/** Returns a copy of the settings without the settings that only a regular layout keeps. */
function withoutRegularOnlySettings(settings: object): object {
    return Object.fromEntries(Object.entries(settings).filter(([key]) => !REGULAR_ONLY_SETTINGS.includes(key)));
}

/** Returns the settings that only a regular layout keeps. */
function regularOnlySettingsOf(settings: object): object {
    return Object.fromEntries(Object.entries(settings).filter(([key]) => REGULAR_ONLY_SETTINGS.includes(key)));
}

describe("widget config in a regular layout", () => {
    test.each(REGULAR_WIDGETS)("a %s widget saves the fields of a regular layout, and nothing else", (type, createStore) => {
        expect(Object.keys(createStore().toConfig()).sort()).toEqual(Object.keys(REGULAR_WIDGET_SETTINGS[type]).sort());
    });

    test.each(REGULAR_WIDGETS)("a %s widget applies the settings of a regular layout and returns them", (type, createStore) => {
        const store = createStore();

        store.applyConfig(regularSettingsOf(type));

        expect(store.toConfig()).toEqual(regularSettingsOf(type));
    });

    test.each(WORKSPACE_EXTRAS.filter(([type]) => type in REGULAR_WIDGET_SETTINGS))("a %s widget applies none of the settings that only the layout copy of a workspace keeps", (_, createStore, extras) => {
        const store = createStore();
        const before = store.toWorkspaceLayoutConfig();

        store.applyConfig?.(extras);

        expect(store.toWorkspaceLayoutConfig()).toEqual(before);
    });

    test.each(REGULAR_WIDGETS.filter(([type]) => "primaryLineColor" in regularSettingsOf(type)))("a %s widget keeps its line color when the saved one is not a string", (_, createStore) => {
        const store = createStore();
        const color = (store.toConfig() as {primaryLineColor: string}).primaryLineColor;

        store.applyConfig({primaryLineColor: {r: 255, g: 0, b: 0}});

        expect(store.toConfig()).toEqual(expect.objectContaining({primaryLineColor: color}));
    });
});

describe("widget config in the layout copy of a workspace", () => {
    test.each(WORKSPACE_EXTRAS)("a %s widget returns the applied config", (type, createStore, extras) => {
        const store = createStore();
        const config = {...withoutRegularOnlySettings(regularSettingsOf(type)), ...extras};

        store.applyWorkspaceLayoutConfig(config);

        expect(store.toWorkspaceLayoutConfig()).toEqual(config);
    });

    test.each(WORKSPACE_EXTRAS.filter(([type]) => Object.keys(regularOnlySettingsOf(regularSettingsOf(type))).length))("a %s widget neither saves nor applies the settings that only a regular layout keeps", (type, createStore) => {
        const store = createStore();
        const before = regularOnlySettingsOf((store as ConfigurableStore<object>).toConfig());

        store.applyWorkspaceLayoutConfig(regularSettingsOf(type));

        expect(regularOnlySettingsOf((store as ConfigurableStore<object>).toConfig())).toEqual(before);
        expect(regularOnlySettingsOf(store.toWorkspaceLayoutConfig())).toEqual({});
    });
});

describe("widget config in the layout schema", () => {
    const validateWidget = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/carta-widget", definitions: LAYOUT_SCHEMA.definitions});

    test.each(REGULAR_WIDGETS)("a %s widget writes only fields the layout schema declares", (type, createStore) => {
        const declared = LAYOUT_SCHEMA.definitions[type]?.properties.widgetSettings.properties;

        expect(undeclaredFields(`layout/${type}`, declared, createStore().toConfig())).toEqual([]);
    });

    test.each(REGULAR_WIDGETS)("a %s widget writes settings the layout schema accepts", (type, createStore) => {
        const widget = JSON.parse(JSON.stringify({type: "component", id: type, widgetSettings: createStore().toConfig()}));

        expect(validateWidget(widget)).toBe(true);
    });
});

describe.each(["regular", "workspace"] as const)("a %s layout with one widget", persistence => {
    afterEach(() => AppStore.Instance.widgetsStore.removeFloatingWidgets());

    test.each([...getWidgetMap().keys(), "placeholder"])("is valid with a %s widget, docked or at the edge of the window", type => {
        const {widgetsStore} = AppStore.Instance;
        const validate = persistence === "regular" ? LayoutConfig.layoutValidator : LayoutConfig.workspaceLayoutValidator;
        widgetsStore.createFloatingWidget({id: type, defaultX: 0, defaultY: 0}, persistence);
        const id = type === "pv-preview" ? "pv-generator-0-pv-preview-0" : (widgetsStore.addWidgetByType(type) ?? type);
        const model = {
            layout: {
                type: "row",
                children: [
                    {type: "tabset", children: [{type: "tab", id: "image-view", component: "image-view"}]},
                    {type: "tabset", children: [{type: "tab", id, component: type}]}
                ]
            }
        };
        const layout = JSON.parse(JSON.stringify(LayoutConfig.createConfigToSave(AppStore.Instance, model, persistence)));

        expect([validate(layout), validate.errors]).toEqual([true, null]);
        // The viewer of a preview is not in a regular layout. A workspace saves it with its PV generator.
        const isKept = type !== "pv-preview" || persistence === "workspace";
        expect(layout.floating).toEqual(isKept ? [expect.objectContaining({id: type, defaultX: 0, defaultY: 0})] : []);
        expect(layout.docked.content).toHaveLength(isKept ? 2 : 1);
        expect(widgetsStore.floatingWidgets.map(({defaultX, defaultY}) => [defaultX, defaultY])).toEqual([[0, 0]]);
    });
});

describe("widget config in the workspace schema", () => {
    const validateWidget = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/layout-carta-widget", definitions: WORKSPACE_SCHEMA.definitions});

    test.each(WORKSPACE_EXTRAS)("a %s widget writes only fields the layout definition of the workspace schema declares", (type, createStore) => {
        expect(undeclaredFieldsDeep(WORKSPACE_SCHEMA.definitions[`layout-${type}`].properties.widgetSettings, createStore().toWorkspaceLayoutConfig())).toEqual([]);
    });

    test.each(WORKSPACE_EXTRAS)("a %s widget writes settings the workspace schema accepts", (type, createStore) => {
        const widget = JSON.parse(JSON.stringify({type: "component", id: type, widgetSettings: createStore().toWorkspaceLayoutConfig()}));

        expect(validateWidget(widget)).toBe(true);
    });

    test("writes the image view grid and the WCS overlay only with fields the workspace schema declares", () => {
        const imageViewSettings = WidgetsStore.Instance.toWidgetSettingsConfig("image-view", "image-view-0", "workspace") as object;

        expect(undeclaredFieldsDeep(WORKSPACE_SCHEMA.definitions["layout-image-view"].properties.widgetSettings, imageViewSettings)).toEqual([]);
        expect(validateWidget(JSON.parse(JSON.stringify({type: "component", id: "image-view", widgetSettings: imageViewSettings})))).toBe(true);
    });
});

/** Returns the paths of the fields of a value that a schema does not declare, at any depth. */
function undeclaredFieldsDeep(schema: {$ref?: string; properties?: Record<string, object>}, value: object, path: string = ""): string[] {
    const resolved = schema.$ref ? WORKSPACE_SCHEMA.definitions[schema.$ref.replace("#/definitions/", "")] : schema;
    return Object.entries(value).flatMap(([key, child]) => {
        const declared = resolved.properties?.[key];
        if (!declared) {
            return [`${path}${key}`];
        }
        return child && typeof child === "object" && !Array.isArray(child) ? undeclaredFieldsDeep(declared, child, `${path}${key}.`) : [];
    });
}

describe("image view settings and WCS overlay in a layout", () => {
    const overlaySettings = () => AppStore.Instance.overlaySettings;

    afterEach(() => {
        overlaySettings().applyConfig({});
        overlaySettings().global.setColor(PreferenceStore.Instance.astColor);
        overlaySettings().grid.setVisible(PreferenceStore.Instance.isAstGridVisible);
        overlaySettings().labels.setVisible(PreferenceStore.Instance.isAstLabelsVisible);
        ImageViewConfigStore.Instance.applyConfig(null);
    });

    test("saves the WCS overlay with the image view settings in the layout copy of a workspace, with the settings that have a preference as they are shown", () => {
        overlaySettings().global.setColor("auto-red");
        overlaySettings().grid.setVisible(false);

        const imageViewSettings = WidgetsStore.Instance.toWidgetSettingsConfig("image-view", "image-view-0", "workspace") as {wcsOverlay: any};

        expect(imageViewSettings).toEqual({...ImageViewConfigStore.Instance.toConfig(), wcsOverlay: overlaySettings().toConfig()});
        expect(imageViewSettings.wcsOverlay.global.color).toBe("auto-red");
        expect(imageViewSettings.wcsOverlay.grid.isVisible).toBe(false);
        expect(imageViewSettings.wcsOverlay.labels).toHaveProperty("isVisible");
    });

    test("saves no image view settings in a regular layout", () => {
        expect(WidgetsStore.Instance.toWidgetSettingsConfig("image-view", "image-view-0", "regular")).toBeUndefined();
    });

    test("applies the WCS overlay that the layout copy of a workspace saved, and leaves it alone for a regular layout", () => {
        const widgetSettings = {settingsTab: ImageViewSettingsPanelTabs.BEAM, wcsOverlay: {global: {color: "auto-red"}, grid: {isVisible: false}, title: {isVisible: true}}};

        expect(WidgetsStore.Instance.initWidgets([{id: "image-view", props: {id: "image-view-0"}, widgetSettings}], [], "regular")).toEqual([]);
        expect(overlaySettings().global.color).toBe(PreferenceStore.Instance.astColor);
        expect(overlaySettings().title.isVisible).toBe(false);

        expect(WidgetsStore.Instance.initWidgets([{id: "image-view", props: {id: "image-view-0"}, widgetSettings}], [], "workspace")).toEqual([]);
        expect(ImageViewConfigStore.Instance.settingsTab).toBe(ImageViewSettingsPanelTabs.BEAM);
        expect(overlaySettings().global.color).toBe("auto-red");
        expect(overlaySettings().grid.isVisible).toBe(false);
        expect(overlaySettings().title.isVisible).toBe(true);
    });
});

describe("smoothing and Stokes settings in a layout", () => {
    test("keeps each smoothing setting that the layout copy of a workspace saved that the controls would not accept", () => {
        const store = new SpatialProfileWidgetStore();
        const defaults = store.smoothingStore.toConfig();

        store.applyWorkspaceLayoutConfig({smoothing: {type: "Median", boxcarSize: 1.5, savitzkyGolayOrder: 6, lineColors: {q: 7}}});

        expect(store.smoothingStore.toConfig()).toEqual(defaults);
    });

    test("draws a Stokes analysis scatter plot in the colormap that the layout copy of a workspace saved", () => {
        const store = new StokesAnalysisWidgetStore();
        const defaultColors = store.colorPixel;

        store.applyWorkspaceLayoutConfig({colorMap: "viridis"});

        expect(store.colorMap).toBe("viridis");
        expect(store.colorPixel).not.toBe(defaultColors);
    });

    test("sets only the colormap name of a Stokes analysis widget from a regular layout", () => {
        const store = new StokesAnalysisWidgetStore();
        const defaultColors = store.colorPixel;

        store.applyConfig({colorMap: "viridis"});

        expect(store.colorMap).toBe("viridis");
        expect(store.colorPixel).toBe(defaultColors);
    });
});
