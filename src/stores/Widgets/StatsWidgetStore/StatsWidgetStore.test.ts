import {CARTA} from "carta-protobuf";

import {RegionGroupType} from "enums";
import {RegionGroupStore} from "stores";

import {StatsWidgetStore} from "./StatsWidgetStore";

describe("StatsWidgetStore.calculateRequirementsMap", () => {
    test.each([RegionGroupType.TIME_SERIES, RegionGroupType.REGION_SERIES])("requests every light-curve statistic for %s groups", type => {
        const group = new RegionGroupStore("group-1", "Group 1", type, [{frameId: 0, region: {regionId: 1}}]);

        const requirements = StatsWidgetStore.calculateRequirementsMap(new Map(), [group]);

        const statsTypes = requirements
            .get(0)
            ?.get(1)
            ?.statsConfigs.find(config => config.coordinate === "z")?.statsTypes;
        expect([...(statsTypes ?? [])].sort()).toEqual([CARTA.StatsType.Sum, CARTA.StatsType.FluxDensity, CARTA.StatsType.Mean, CARTA.StatsType.Max].sort());
    });
});
