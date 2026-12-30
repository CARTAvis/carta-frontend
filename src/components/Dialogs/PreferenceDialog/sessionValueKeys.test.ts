import {FrameScaling, PreferenceKeys} from "enums";
import {getScalingParameterConfig} from "utilities/scaling/scaling";

import {colormapSessionKeys, otherScalingParameterKeys, splitSessionKeys} from "./sessionValueKeys";

describe("the keys that the Preferences dialog marks", () => {
    test("marks the parameters of the other scalings at the scaling, and not the parameter of the scaling in effect", () => {
        const powerKey = getScalingParameterConfig(FrameScaling.POWER)!.preferenceKey;

        expect(otherScalingParameterKeys(FrameScaling.POWER)).not.toContain(powerKey);
        expect(otherScalingParameterKeys(FrameScaling.LOG)).toContain(powerKey);
    });

    test("marks the colors of a custom colormap only when the colormap is custom", () => {
        expect(colormapSessionKeys(true)).toEqual([
            PreferenceKeys.RENDER_CONFIG_COLORMAP,
            PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX,
            PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_START,
            PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_MIDDLE,
            PreferenceKeys.RENDER_CONFIG_COLORMAP_GAMMA
        ]);
        expect(colormapSessionKeys(false)).toEqual([PreferenceKeys.RENDER_CONFIG_COLORMAP]);
    });

    test("lists the colors of a custom colormap with the values that the dialog does not show, when the colormap is not custom", () => {
        const shownKeys = new Set(colormapSessionKeys(false));

        expect(splitSessionKeys([PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX], shownKeys)).toEqual({hiddenKeys: [PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX], hasMarkedValues: false});
    });

    test("tells whether the dialog marks any of the workspace values", () => {
        const shownKeys = new Set([PreferenceKeys.GLOBAL_ZOOM_MODE]);

        expect(splitSessionKeys([PreferenceKeys.GLOBAL_ZOOM_MODE, PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX], shownKeys)).toEqual({hiddenKeys: [PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX], hasMarkedValues: true});
        expect(splitSessionKeys([], shownKeys)).toEqual({hiddenKeys: [], hasMarkedValues: false});
    });
});
