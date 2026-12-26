import {PreferenceKeys, SpectralType} from "../../enums";
import {PreferenceStore} from "../../stores";

import {SPECTRAL_DEFAULT_UNIT, SPECTRAL_MATCHING_TYPES} from "./SpectralDefinition";

describe("spectral matching types", () => {
    test("are only the types that can convert a channel between two images", () => {
        expect([...SPECTRAL_MATCHING_TYPES].sort()).toEqual([...SPECTRAL_DEFAULT_UNIT.keys(), SpectralType.CHANNEL].sort());
    });

    test("replace a saved preference that is not one of them", () => {
        const preferences = PreferenceStore.Instance.preferences;
        preferences.set(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE, SpectralType.NATIVE);
        expect(PreferenceStore.Instance.spectralMatchingType).toBe(SpectralType.VRAD);

        preferences.set(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE, SpectralType.FREQ);
        expect(PreferenceStore.Instance.spectralMatchingType).toBe(SpectralType.FREQ);
        preferences.delete(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE);
    });
});
