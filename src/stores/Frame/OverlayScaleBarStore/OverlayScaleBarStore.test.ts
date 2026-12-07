import {runInAction} from "mobx";

import {DistanceUnit, PreferenceKeys, ScaleBarCorner, ScaleBarLengthMode, ScaleBarUnit} from "enums";
import {PreferenceStore} from "stores";

import {OverlayScaleBarStore} from "./OverlayScaleBarStore";

describe("OverlayScaleBarStore", () => {
    test("takes its style from the preferences and is hidden by default", () => {
        const store = new OverlayScaleBarStore();
        expect(store.isVisible).toBe(false);
        expect(store.corner).toBe(ScaleBarCorner.BottomRight);
        expect(store.lengthMode).toBe(ScaleBarLengthMode.Auto);

        const preferences = PreferenceStore.Instance.preferences;
        const keys = [PreferenceKeys.WCS_OVERLAY_SCALE_BAR_VISIBLE, PreferenceKeys.WCS_OVERLAY_SCALE_BAR_CORNER, PreferenceKeys.WCS_OVERLAY_SCALE_BAR_FONT_SIZE];
        runInAction(() => {
            preferences.set(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_VISIBLE, true);
            preferences.set(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_CORNER, ScaleBarCorner.TopLeft);
            preferences.set(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_FONT_SIZE, 20);
        });
        const styledStore = new OverlayScaleBarStore();
        runInAction(() => keys.forEach(key => preferences.delete(key)));
        expect(styledStore.isVisible).toBe(true);
        expect(styledStore.corner).toBe(ScaleBarCorner.TopLeft);
        expect(styledStore.fontSize).toBe(20);
    });

    test("picks a round automatic length within the given angle", () => {
        const store = new OverlayScaleBarStore();
        expect(store.getLength(3.7)).toEqual({length: 2, unit: ScaleBarUnit.Arcsec, arcsec: 2});
        expect(store.getLabel(store.getLength(3.7)!)).toBe('2"');
    });

    test("uses the fixed length in its unit", () => {
        const store = new OverlayScaleBarStore();
        store.setLengthMode(ScaleBarLengthMode.Fixed);
        store.setLength(30);
        store.setUnit(ScaleBarUnit.Arcmin);
        expect(store.getLength(1)).toEqual({length: 30, unit: ScaleBarUnit.Arcmin, arcsec: 1800});
    });

    test("needs a distance for a physical unit", () => {
        const store = new OverlayScaleBarStore();
        store.setUnit(ScaleBarUnit.AU);
        expect(store.isDistanceMissing).toBe(true);
        expect(store.getLength(1)).toBeUndefined();

        store.setDistance(0.14);
        store.setDistanceUnit(DistanceUnit.Kiloparsec);
        expect(store.isDistanceMissing).toBe(false);
        // 1 arcsec at 140 pc is 140 au, so the automatic length is 100 au
        expect(store.getLength(1)).toMatchObject({length: 100, unit: ScaleBarUnit.AU});
        expect(store.getLength(1)!.arcsec).toBeCloseTo(100 / 140);
    });

    test("ignores a length or distance that is not positive", () => {
        const store = new OverlayScaleBarStore();
        store.setLength(5);
        store.setLength(0);
        store.setLength(NaN);
        expect(store.length).toBe(5);

        store.setDistance(140);
        store.setDistance(-1);
        expect(store.distance).toBeUndefined();
    });

    test("uses a custom label when one is set", () => {
        const store = new OverlayScaleBarStore();
        const length = store.getLength(3.7)!;
        store.setCustomLabel("  100 au at 140 pc ");
        expect(store.getLabel(length)).toBe("100 au at 140 pc");
        store.setCustomLabel(" ");
        expect(store.getLabel(length)).toBe('2"');
    });
});
