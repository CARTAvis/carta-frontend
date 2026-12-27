import {afterEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {MultiProfileCategory} from "enums/spectral";
import {GetIntensityConversion} from "models/Spectral/SpectralDefinition";
// Load the stores in dependency order before importing one of them directly
import {AppStore} from "stores";

import {getProfilesPlotName, SpectralProfileSelectionStore} from "./SpectralProfileSelectionStore";

describe("getProfilesPlotName", () => {
    test("names a single profile like its per-profile TSV export", () => {
        expect(getProfilesPlotName([{imageName: "HH211_IQU.fits", regionName: "Cursor", statsType: CARTA.StatsType.Sum, coordinate: "z"}])).toEqual({
            image: "HH211_IQU.fits",
            plot: "Z-profile-Cursor-Statistic_Sum-Coordinate_Current"
        });
    });

    test("uses the region name and replaces spaces with underscores", () => {
        expect(getProfilesPlotName([{imageName: "cube.fits", regionName: "my core", statsType: CARTA.StatsType.Mean, coordinate: "Iz"}]).plot).toBe("Z-profile-my_core-Statistic_Mean-Coordinate_Stokes_I");
    });

    test("lists each varying value once, separated by commas", () => {
        const profiles = [
            {imageName: "cube.fits", regionName: "Region 1", statsType: CARTA.StatsType.Mean, coordinate: "Qz"},
            {imageName: "cube.fits", regionName: "Region 1", statsType: CARTA.StatsType.Mean, coordinate: "Uz"}
        ];
        expect(getProfilesPlotName(profiles)).toEqual({image: "cube.fits", plot: "Z-profile-Region_1-Statistic_Mean-Coordinate_Stokes_Q,Stokes_U"});
    });

    test("has no stray characters", () => {
        expect(getProfilesPlotName([{imageName: "cube.fits", regionName: "Cursor", statsType: CARTA.StatsType.Sum, coordinate: "z"}]).plot).not.toMatch(/[{}]/);
    });
});

describe("SpectralProfileSelectionStore.profiles", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("converts a Sum profile to FluxDensity in Jy/pixel when pixelUnitSizeArcsec is null", () => {
        const intensityConfig = {nativeIntensityUnit: "1E-17 erg/s/cm^2/Angstrom/spaxel", freqGHz: [460000, 600000]};
        const frame = {
            filename: "manga.fits",
            intensityConfig,
            intensityUnit: "Jy/pixel",
            pixelUnitSizeArcsec: null,
            channelValues: [0, 1],
            channelSecondaryValues: [0, 1]
        };
        const sumProfile = {statsType: CARTA.StatsType.Sum, values: new Float64Array([10, 10])};
        const regionProfileStoreMap = new Map([[1, {getProfile: (coord: string, stats: CARTA.StatsType) => (coord === "z" && stats === CARTA.StatsType.Sum ? sumProfile : undefined)}]]);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            getFrame: (fileId: number) => (fileId === 0 ? frame : undefined),
            getFrameName: () => "manga.fits",
            spectralProfiles: new Map([[0, regionProfileStoreMap]])
        } as unknown as AppStore);

        const store = Object.create(SpectralProfileSelectionStore.prototype) as any;
        Object.defineProperty(store, "profileConfigs", {
            get: () => [{fileId: 0, regionId: 1, regionName: "Region 1", statsType: CARTA.StatsType.FluxDensity, coordinate: "z", colorKey: "z", label: {image: "manga.fits", plot: "Region 1"}}]
        });
        store.activeProfileCategory = MultiProfileCategory.NONE;
        store.widgetStore = {effectiveRegion: {isClosedRegion: true, nameString: "Region 1"}, intensityUnit: "Jy/pixel"};
        store.getTargetIntensityUnit = (f: any) => f.intensityUnit;
        store.getRequiredStatsType = () => CARTA.StatsType.Sum;
        store.genProfileLabel = () => ({image: "manga.fits", plot: "Region 1"});
        store.getPlotNameProfile = () => ({imageName: "manga.fits", regionName: "Region 1", statsType: CARTA.StatsType.FluxDensity, coordinate: "z"});

        const expected = GetIntensityConversion(intensityConfig, "Jy/pixel")?.(sumProfile.values);
        const profiles = store.profiles;
        expect(profiles).toHaveLength(1);
        expect(profiles[0].data?.statsType).toBe(CARTA.StatsType.FluxDensity);
        expect(profiles[0].data?.values).toEqual(expected);
        expect(profiles[0].data?.values).not.toBeNull();
    });
});
