import {afterEach, beforeEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums/preference";
import {EXTRA_STATISTICS_TYPES} from "models/StatisticsDefinition/StatisticsDefinition";
import {ApiService} from "services";
import {AppStore} from "stores";

describe("ApiService.getPreferences", () => {
    beforeEach(() => {
        rs.spyOn(ApiService.Instance, "clearPreferences").mockResolvedValue(true);
        // Store construction can leave unrelated alerts behind. A new alert waits in the queue until they are dismissed.
        const alertStore = AppStore.Instance.alertStore;
        while (alertStore.isAlertVisible) {
            alertStore.dismissAlert();
        }
        runInAction(() => (alertStore.alertText = ""));
    });

    afterEach(() => {
        localStorage.removeItem("preferences");
        rs.restoreAllMocks();
    });

    const loadPreferences = async (preferences: Record<string, unknown>) => {
        localStorage.setItem("preferences", JSON.stringify({version: 2, ...preferences}));
        return ApiService.Instance.getPreferences();
    };

    test("keeps a statistics selection of extra statistics", async () => {
        const preferences = await loadPreferences({[PreferenceKeys.STATISTICS]: EXTRA_STATISTICS_TYPES});
        expect(preferences[PreferenceKeys.STATISTICS]).toEqual(EXTRA_STATISTICS_TYPES);
        expect(ApiService.Instance.clearPreferences).not.toHaveBeenCalled();
        expect(AppStore.Instance.alertStore.alertText).toBe("");
    });

    test.each([{statistics: [CARTA.StatsType.Mean, CARTA.StatsType.Median]}, {statistics: [CARTA.StatsType.Median, "NumBeams", 999]}, {statistics: [CARTA.StatsType.Median, CARTA.StatsType.Median]}])(
        "removes the whole statistics preference when an entry is invalid: $statistics",
        async ({statistics}) => {
            const preferences = await loadPreferences({[PreferenceKeys.STATISTICS]: statistics, [PreferenceKeys.STATS_PANEL_ENABLED]: true});
            expect(preferences).not.toHaveProperty(PreferenceKeys.STATISTICS);
            expect(preferences[PreferenceKeys.STATS_PANEL_ENABLED]).toBe(true);
            expect(ApiService.Instance.clearPreferences).toHaveBeenCalledTimes(1);
            expect(ApiService.Instance.clearPreferences).toHaveBeenCalledWith([PreferenceKeys.STATISTICS]);
            expect(AppStore.Instance.alertStore.alertText).toBe(`Invalid preferences reset to defaults: ${PreferenceKeys.STATISTICS}`);
        }
    );
});
