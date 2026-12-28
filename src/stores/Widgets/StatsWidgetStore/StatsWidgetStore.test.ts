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
        const typesNow = () =>
            StatsWidgetStore.calculateRequirementsMap(new Map([["a", widget]]))
                .get(0)
                ?.get(-1)?.[0].statsTypes;
        const [quantiles, medAbsDevMed] = EXTRA_STATISTICS_GROUPS.map(group => group.types);
        expect(typesNow()).toEqual(standardTypes);

        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        expect(typesNow()).toEqual([...standardTypes, ...quantiles]);

        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        expect(typesNow()).toEqual([...standardTypes, ...medAbsDevMed]);

        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        expect(typesNow()).toEqual(standardTypes);
    });

    test("requests pixel counts and gives each coordinate its own list", () => {
        const widgets = new Map([
            ["a", widget],
            ["b", {...widget, coordinate: "Iz"} as StatsWidgetStore]
        ]);
        const requirements = StatsWidgetStore.calculateRequirementsMap(widgets).get(0)?.get(-1) ?? [];
        expect(requirements).toHaveLength(2);
        expect(requirements[0].statsTypes).toContain(CARTA.StatsType.NumPixels);
        expect(requirements[1].statsTypes).toEqual(requirements[0].statsTypes);
        expect(requirements[1].statsTypes).not.toBe(requirements[0].statsTypes);
    });
});
