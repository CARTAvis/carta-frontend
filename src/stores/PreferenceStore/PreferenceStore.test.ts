import {afterEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums/preference";
import {DEFAULT_STATS_DISPLAY_TYPES, EXTRA_STATISTICS_GROUPS, EXTRA_STATISTICS_TYPES, NUM_BEAMS_STATS_TYPE, QUANTILE_STATISTICS_TYPES} from "models/StatisticsDefinition/StatisticsDefinition";
import {ApiService} from "services";
import {PreferenceStore} from "stores";

describe("PreferenceStore statistics", () => {
    const preferenceStore = PreferenceStore.Instance;

    afterEach(() => {
        runInAction(() => preferenceStore.preferences.delete(PreferenceKeys.STATISTICS));
        rs.restoreAllMocks();
    });

    test("keeps known saved quantities and removes unknown entries and duplicates", () => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.MedAbsDevMed, "bad", 999, CARTA.StatsType.MedAbsDevMed]));
        expect(preferenceStore.extraStatistics).toEqual([CARTA.StatsType.MedAbsDevMed]);
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, CARTA.StatsType.MedAbsDevMed]);
    });

    test.each([CARTA.StatsType.Median, CARTA.StatsType.Q1, CARTA.StatsType.Q3, CARTA.StatsType.Quartile])("selects every quantile when %s alone is saved", type => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [type]));
        expect(preferenceStore.extraStatistics).toEqual(QUANTILE_STATISTICS_TYPES);
        expect(preferenceStore.isExtraStatisticsGroupSelected(QUANTILE_STATISTICS_TYPES)).toBe(true);
        expect(preferenceStore.isExtraStatisticsGroupSelected([CARTA.StatsType.MedAbsDevMed])).toBe(false);
    });

    test("toggles each group and saves only the selected extra quantities", () => {
        const save = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        const [quantiles, medAbsDevMed] = EXTRA_STATISTICS_GROUPS.map(group => group.types);
        expect(quantiles).toEqual(QUANTILE_STATISTICS_TYPES);
        expect(medAbsDevMed).toEqual([CARTA.StatsType.MedAbsDevMed]);

        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, [CARTA.StatsType.MedAbsDevMed]);
        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, ...EXTRA_STATISTICS_TYPES]);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, EXTRA_STATISTICS_TYPES);

        preferenceStore.toggleExtraStatisticsGroup(medAbsDevMed);
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, ...QUANTILE_STATISTICS_TYPES]);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, QUANTILE_STATISTICS_TYPES);
        preferenceStore.toggleExtraStatisticsGroup(quantiles);
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, []);
    });

    test("resets extra statistics and clears the saved preference", () => {
        const clear = rs.spyOn(ApiService.Instance, "clearPreferences").mockResolvedValue(true);
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.Q1]));
        preferenceStore.resetStatisticsSettings();
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
        expect(clear).toHaveBeenCalledWith([PreferenceKeys.STATISTICS]);
    });

    test.each([undefined, null, 17, "Mean", {}, [999], ["bad", 999], [CARTA.StatsType.Mean, "bad"]].map(selection => ({selection})))("uses defaults for invalid stored selection $selection", ({selection}) => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, selection));
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
    });

    test.each([[], [CARTA.StatsType.MedAbsDevMed], [CARTA.StatsType.Mean, NUM_BEAMS_STATS_TYPE]].map(selection => ({selection})))("keeps standard quantities visible with stored selection $selection", ({selection}) => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, selection));
        expect(preferenceStore.statistics).toEqual(Array.from(new Set([...DEFAULT_STATS_DISPLAY_TYPES, ...selection])));
    });

    test("orders saved extra statistics consistently", () => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.MedAbsDevMed, CARTA.StatsType.Q3, CARTA.StatsType.Median]));
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, ...EXTRA_STATISTICS_TYPES]);
    });
});
