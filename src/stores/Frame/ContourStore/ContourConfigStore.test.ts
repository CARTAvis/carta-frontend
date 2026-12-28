import {CARTA} from "carta-protobuf";

import {ContourDashMode} from "enums/contour";
import {type WorkspaceContourConfig} from "models/Workspace";
import {type PreferenceStore} from "stores/PreferenceStore/PreferenceStore";

import {ContourConfigStore} from "./ContourConfigStore";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

function createStore(isDefaultInverted: boolean): ContourConfigStore {
    const preference = {
        contourSmoothingMode: CARTA.SmoothingMode.NoSmoothing,
        contourSmoothingFactor: 1,
        contourColor: "#00ff00",
        isContourColormapEnabled: true,
        isContourColormapInverted: isDefaultInverted,
        contourColormap: "viridis",
        contourThickness: 1
    } as PreferenceStore;

    return new ContourConfigStore(preference);
}

function createWorkspaceConfig(isColormapInverted?: boolean): WorkspaceContourConfig {
    return {
        levels: [1],
        smoothingMode: CARTA.SmoothingMode.NoSmoothing,
        smoothingFactor: 1,
        colormapEnabled: true,
        colormapInverted: isColormapInverted,
        colormap: "viridis",
        colormapContrast: 1,
        colormapBias: 0,
        dashMode: ContourDashMode.None,
        thickness: 1,
        visible: true
    };
}

describe("ContourConfigStore workspace colormap inversion", () => {
    test("uses the historical non-inverted behavior when a legacy workspace omits the setting", () => {
        const store = createStore(true);

        store.applyConfig(createWorkspaceConfig());

        expect(store.isColormapInverted).toBe(false);
    });

    test("restores an explicit inverted workspace setting", () => {
        const store = createStore(false);

        store.applyConfig(createWorkspaceConfig(true));

        expect(store.isColormapInverted).toBe(true);
    });
});

describe("ContourConfigStore workspace round trip", () => {
    test("writes only fields the workspace schema declares", () => {
        const store = createStore(false);
        store.setEnabled(true);
        store.applyConfig(createWorkspaceConfig(true));

        const declared = WORKSPACE_SCHEMA.definitions["contour-config"].properties;

        expect(Object.keys(store.toConfig()!).filter(key => !(key in declared))).toEqual([]);
    });

    test("returns the applied config", () => {
        const store = createStore(false);
        store.setEnabled(true);
        const config = createWorkspaceConfig(true);

        store.applyConfig(config);

        expect(store.toConfig()).toEqual({...config, color: store.color});
    });

    test("returns nothing when contours are disabled", () => {
        const store = createStore(false);

        store.applyConfig(createWorkspaceConfig(true));

        expect(store.toConfig()).toBeUndefined();
    });
});

describe("ContourConfigStore settings of contours that are off", () => {
    test("gives the settings even when they are the ones that a new image starts with", () => {
        const store = createStore(false);

        expect(store.toUnappliedConfig()).toEqual(expect.objectContaining({thickness: store.thickness, levels: store.levels}));
    });

    test("gives the settings when the contours are off and a setting changed", () => {
        const store = createStore(false);
        store.setThickness(3);

        expect(store.toUnappliedConfig()?.thickness).toBe(3);
        expect(store.toConfig()).toBeUndefined();
    });

    test("gives nothing when the contours are on, because the workspace then saves them as applied", () => {
        const store = createStore(false);
        store.setThickness(3);
        store.setEnabled(true);

        expect(store.toUnappliedConfig()).toBeUndefined();
    });
});

describe("ContourConfigStore settings that a workspace leaves out", () => {
    test("keeps the value that an image starts with for each setting that is left out or not valid", () => {
        const store = createStore(false);
        const before = {levels: store.levels, smoothingFactor: store.smoothingFactor, thickness: store.thickness, isVisible: store.isVisible, dashMode: store.dashMode};

        store.applyConfig({color: {r: 255, g: 0, b: 0, a: 1}, levels: [1, "2"], thickness: -1} as never);

        expect({levels: store.levels, smoothingFactor: store.smoothingFactor, thickness: store.thickness, isVisible: store.isVisible, dashMode: store.dashMode}).toEqual(before);
        expect(store.color).toEqual({r: 255, g: 0, b: 0, a: 1});
    });
});
