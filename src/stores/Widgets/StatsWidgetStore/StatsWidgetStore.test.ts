import {afterEach, beforeEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums/preference";
import {DEFAULT_STATS_DISPLAY_TYPES, EXTRA_STATISTICS_GROUPS} from "models/StatisticsDefinition/StatisticsDefinition";
import {ApiService} from "services";
import {AppStore, PreferenceStore} from "stores";

import {StatsWidgetStore} from "./StatsWidgetStore";

describe("StatsWidgetStore requirements", () => {
    const preferenceStore = PreferenceStore.Instance;
    const standardTypes = DEFAULT_STATS_DISPLAY_TYPES.filter(type => typeof type === "number");
    const frame = {frameInfo: {fileId: 0}, regionSet: {regions: []}};
    const widget = {effectiveFrame: frame, effectiveRegionId: -1, coordinate: "z"} as StatsWidgetStore;

    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({preferenceStore} as AppStore);
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
    });

    afterEach(() => {
        runInAction(() => preferenceStore.preferences.delete(PreferenceKeys.STATISTICS));
        rs.restoreAllMocks();
    });

    test("adds and drops only the enabled extra statistics groups", () => {
        const widgets = new Map([["a", widget]]);
        const [quantiles, medAbsDevMed] = EXTRA_STATISTICS_GROUPS.map(group => group.types);
        const original = StatsWidgetStore.calculateRequirementsMap(widgets);
        expect(original.get(0)?.get(-1)?.statsConfigs?.[0].statsTypes).toEqual(standardTypes);

        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        const enabled = StatsWidgetStore.calculateRequirementsMap(widgets);
        expect(StatsWidgetStore.diffStatsRequirements(original, enabled).map(req => req.statsConfigs?.[0].statsTypes)).toEqual([[...standardTypes, ...quantiles]]);

        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        const switched = StatsWidgetStore.calculateRequirementsMap(widgets);
        expect(StatsWidgetStore.diffStatsRequirements(enabled, switched).map(req => req.statsConfigs?.[0].statsTypes)).toEqual([[...standardTypes, ...medAbsDevMed]]);

        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        const disabled = StatsWidgetStore.calculateRequirementsMap(widgets);
        expect(StatsWidgetStore.diffStatsRequirements(switched, disabled).map(req => req.statsConfigs?.[0].statsTypes)).toEqual([standardTypes]);
    });

    test("requests pixel counts and gives each coordinate its own list", () => {
        const widgets = new Map([
            ["a", widget],
            ["b", {...widget, coordinate: "Iz"} as StatsWidgetStore]
        ]);
        const requirements = StatsWidgetStore.calculateRequirementsMap(widgets).get(0)?.get(-1)?.statsConfigs ?? [];
        expect(requirements).toHaveLength(2);
        expect(requirements[0].statsTypes).toContain(CARTA.StatsType.NumPixels);
        expect(requirements[1].statsTypes).toEqual(requirements[0].statsTypes);
        expect(requirements[1].statsTypes).not.toBe(requirements[0].statsTypes);
    });

    test("compares statistic enums numerically without mutating either requirement", () => {
        const original = new CARTA.SetStatsRequirements({
            fileId: 0,
            regionId: -1,
            statsConfigs: [{coordinate: "z", statsTypes: [CARTA.StatsType.Median, CARTA.StatsType.Mean]}]
        });
        const updated = new CARTA.SetStatsRequirements({
            fileId: 0,
            regionId: -1,
            statsConfigs: [{coordinate: "z", statsTypes: [CARTA.StatsType.Mean, CARTA.StatsType.Median]}]
        });
        const originalStats = [...original.statsConfigs[0].statsTypes];
        const updatedStats = [...updated.statsConfigs[0].statsTypes];

        const diff = StatsWidgetStore.diffStatsRequirements(new Map([[0, new Map([[-1, original]])]]), new Map([[0, new Map([[-1, updated]])]]));

        expect(diff).toEqual([]);
        expect(original.statsConfigs[0].statsTypes).toEqual(originalStats);
        expect(updated.statsConfigs[0].statsTypes).toEqual(updatedStats);
    });
});
