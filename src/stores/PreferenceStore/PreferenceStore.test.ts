import {afterEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums/preference";
import {DEFAULT_STATS_DISPLAY_TYPES, EXTRA_STATISTICS_TYPES, NUM_BEAMS_STATS_TYPE} from "models/StatisticsDefinition/StatisticsDefinition";
import {ApiService} from "services";
import {PreferenceStore} from "stores";

describe("PreferenceStore statistics", () => {
    const preferenceStore = PreferenceStore.Instance;

    afterEach(() => {
        runInAction(() => preferenceStore.preferences.delete(PreferenceKeys.STATISTICS));
        rs.restoreAllMocks();
    });

    test("keeps known saved quantities and removes unknown entries and duplicates", () => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.Median, "bad", CARTA.StatsType.Q1, 999, CARTA.StatsType.Median]));
        expect(preferenceStore.extraStatistics).toEqual([CARTA.StatsType.Median, CARTA.StatsType.Q1]);
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, CARTA.StatsType.Median, CARTA.StatsType.Q1]);
    });

    test("toggles an extra quantity and saves only the selected extra quantities", () => {
        const save = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        preferenceStore.toggleStatistic(CARTA.StatsType.Q3);
        preferenceStore.toggleStatistic(CARTA.StatsType.Median);
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, CARTA.StatsType.Median, CARTA.StatsType.Q3]);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, [CARTA.StatsType.Median, CARTA.StatsType.Q3]);
        preferenceStore.toggleStatistic(CARTA.StatsType.Median);
        preferenceStore.toggleStatistic(CARTA.StatsType.Q3);
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, []);
    });

    test.each([[], [CARTA.StatsType.Q1]].map(selection => ({selection})))("selects all from $selection and clears all on the next toggle", ({selection}) => {
        const save = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, selection));
        preferenceStore.toggleAllExtraStatistics();
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, ...EXTRA_STATISTICS_TYPES]);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, EXTRA_STATISTICS_TYPES);
        preferenceStore.toggleAllExtraStatistics();
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
        expect(save).toHaveBeenLastCalledWith(PreferenceKeys.STATISTICS, []);
    });

    test.each([
        {selection: [], isAll: false, isIndeterminate: false},
        {selection: [CARTA.StatsType.Q1], isAll: false, isIndeterminate: true},
        {selection: EXTRA_STATISTICS_TYPES, isAll: true, isIndeterminate: false}
    ])("reports the select-all state for $selection", ({selection, isAll, isIndeterminate}) => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, selection));
        expect(preferenceStore.isSelectingAllExtraStatistics).toBe(isAll);
        expect(preferenceStore.isSelectingIndeterminateExtraStatistics).toBe(isIndeterminate);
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

    test.each([[], [CARTA.StatsType.Median], [CARTA.StatsType.Mean, NUM_BEAMS_STATS_TYPE]].map(selection => ({selection})))("keeps standard quantities visible with stored selection $selection", ({selection}) => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, selection));
        expect(preferenceStore.statistics).toEqual(Array.from(new Set([...DEFAULT_STATS_DISPLAY_TYPES, ...selection])));
    });

    test("ignores toggling standard or unknown statistics", () => {
        const save = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        preferenceStore.toggleStatistic(CARTA.StatsType.Mean);
        preferenceStore.toggleStatistic(NUM_BEAMS_STATS_TYPE);
        preferenceStore.toggleStatistic(999 as CARTA.StatsType);
        expect(save).not.toHaveBeenCalled();
        expect(preferenceStore.statistics).toEqual(DEFAULT_STATS_DISPLAY_TYPES);
    });

    test("orders saved extra statistics consistently", () => {
        runInAction(() => preferenceStore.preferences.set(PreferenceKeys.STATISTICS, [CARTA.StatsType.MedAbsDevMed, CARTA.StatsType.Q3, CARTA.StatsType.Median]));
        expect(preferenceStore.statistics).toEqual([...DEFAULT_STATS_DISPLAY_TYPES, CARTA.StatsType.Median, CARTA.StatsType.Q3, CARTA.StatsType.MedAbsDevMed]);
    });
});
