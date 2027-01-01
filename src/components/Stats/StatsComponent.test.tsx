import type {ReactNode} from "react";
import {afterEach, expect, rs, test} from "@rstest/core";
import {cleanup, fireEvent, render, screen, within} from "@testing-library/react";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums/preference";
import {AppStore, PreferenceStore} from "stores";
import {exportTsvFile} from "utilities/export/export";
import * as actualExport from "utilities/export/export" with {rstest: "importActual"};

import {StatsComponent} from "./StatsComponent";

rs.mock("components/Shared", () => ({
    RegionSelectorComponent: () => null,
    ScrollingRow: () => null,
    ResizeDetector: ({children}: {children: ReactNode}) => children
}));
rs.mock("components/Shared/LinePlot/Toolbar/ToolbarComponent", () => ({
    ToolbarComponent: ({exportData}: {exportData: () => void}) => <button onClick={exportData}>Export data</button>
}));
rs.mock("utilities/export/export", () => ({
    ...actualExport,
    exportTsvFile: rs.fn()
}));

afterEach(() => {
    cleanup();
    runInAction(() => PreferenceStore.Instance.preferences.delete(PreferenceKeys.STATISTICS));
    rs.restoreAllMocks();
});

test("displays and exports only enabled statistics with the image intensity unit", () => {
    const frame = {
        frameInfo: {fileId: 0, fileInfoExtended: {stokes: 1}},
        filename: "cube.fits",
        headerUnit: "Jy/beam",
        beamOf: () => null,
        unitOf: () => "Jy/beam",
        getRegionProperties: () => [],
        requested: {pixels: {masks: [], axisPositions: new Map()}},
        polarizationInfo: [],
        chosen: {channel: 0, stokes: 0},
        chosenStokes: 0,
        coordinateOptionsZ: [],
        regionSet: {regions: []}
    };
    const widget = {effectiveFrame: frame, effectiveRegionId: -1, coordinate: "z", setCoordinate: rs.fn()};
    const statistics = [
        {statsType: CARTA.StatsType.Mean, value: 1},
        {statsType: CARTA.StatsType.Median, value: 2},
        {statsType: CARTA.StatsType.Q1, value: 3},
        {statsType: CARTA.StatsType.Q3, value: 4},
        {statsType: CARTA.StatsType.Quartile, value: 1},
        {statsType: CARTA.StatsType.MedAbsDevMed, value: 5}
    ];
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        preferenceStore: PreferenceStore.Instance,
        regionStats: new Map([[0, new Map([[-1, new Map([[0, {channel: 0, stokes: 0, statistics}]])]])]]),
        widgetsStore: {statsWidgets: new Map([["stats", widget]]), setWidgetTitle: rs.fn()}
    } as unknown as AppStore);
    runInAction(() => PreferenceStore.Instance.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.Median, CARTA.StatsType.Q1, CARTA.StatsType.Q3, CARTA.StatsType.Quartile]));

    render(<StatsComponent id="stats" docked />);
    const table = within(screen.getByTestId("statistics-table"));
    const enabledNames = ["Median", "Q1", "Q3", "Quartile (Q3-Q1)"];
    for (const name of enabledNames) {
        expect(table.getByRole("cell", {name}).closest("tr")).toHaveTextContent("Jy/beam");
    }
    expect(table.queryByRole("cell", {name: "MedAbsDevMed"})).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", {name: "Export data"}));
    expect(exportTsvFile).toHaveBeenCalledWith("cube.fits", "statistics", expect.any(String));
    const tsv = rs.mocked(exportTsvFile).mock.calls[0][2];
    const rows = tsv.split("\n").map(line => line.split("\t"));
    for (const name of enabledNames) {
        expect(rows.find(([label]) => label.trim() === name)?.[2]).toBe("Jy/beam");
    }
    expect(rows.some(([label]) => label.trim() === "MedAbsDevMed")).toBe(false);
});

test.each([
    [4, false],
    [3, true]
])("names channel %s of the statistics only if the image shows another one", (channel, isNamed) => {
    const frame = {
        frameInfo: {fileId: 0, fileInfoExtended: {stokes: 1}},
        beamOf: () => null,
        unitOf: () => "Jy/beam",
        getRegionProperties: () => [],
        requested: {pixels: {masks: [], axisPositions: new Map()}},
        filename: "cube.fits",
        chosen: {channel: 4, stokes: 0},
        chosenStokes: 0,
        polarizations: [],
        polarizationInfo: [],
        coordinateOptionsZ: [],
        regionSet: {regions: []}
    };
    const widget = {effectiveFrame: frame, effectiveRegionId: -1, coordinate: "z", setCoordinate: rs.fn()};
    const statistics = [{statsType: CARTA.StatsType.Mean, value: 1}];
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        preferenceStore: PreferenceStore.Instance,
        regionStats: new Map([[0, new Map([[-1, new Map([[0, {channel, stokes: 0, statistics}]])]])]]),
        widgetsStore: {statsWidgets: new Map([["stats", widget]]), setWidgetTitle: rs.fn()}
    } as unknown as AppStore);

    render(<StatsComponent id="stats" docked />);
    expect(screen.queryByText("Channel 3") !== null).toBe(isNamed);
});

test.each([
    ["z", "Stokes I"],
    ["Qz", "Stokes Q"]
])("exports the polarization of the %s statistics", (coordinate, polarization) => {
    const frame = {
        frameInfo: {fileId: 0, fileInfoExtended: {stokes: 2}},
        filename: "iquv.fits",
        hasStokes: true,
        beamOf: () => null,
        unitOf: () => "Jy/beam",
        getRegionProperties: () => [],
        requested: {pixels: {masks: [], axisPositions: new Map()}},
        polarizationInfo: ["Stokes I", "Stokes Q"],
        polarizations: [1, 2],
        requiredPolarizationInfo: "Stokes I",
        chosen: {channel: 0, stokes: 0},
        chosenStokes: 0,
        coordinateOptionsZ: [
            {value: "Iz", label: "Stokes I"},
            {value: "Qz", label: "Stokes Q"}
        ],
        regionSet: {regions: []}
    };
    const widget = {effectiveFrame: frame, effectiveRegionId: -1, coordinate, setCoordinate: rs.fn()};
    const statistics = [{statsType: CARTA.StatsType.Mean, value: 1}];
    const stokesStats = new Map([0, 1].map(stokes => [stokes, {channel: 0, stokes, statistics}]));
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        preferenceStore: PreferenceStore.Instance,
        regionStats: new Map([[0, new Map([[-1, stokesStats]])]]),
        widgetsStore: {statsWidgets: new Map([["stats", widget]]), setWidgetTitle: rs.fn()}
    } as unknown as AppStore);

    render(<StatsComponent id="stats" docked />);
    fireEvent.click(screen.getByRole("button", {name: "Export data"}));

    expect(rs.mocked(exportTsvFile).mock.lastCall?.[2]).toContain(`# stokes: ${polarization}\n`);
});
