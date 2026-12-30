import {type FrameScaling, PreferenceKeys} from "enums";
// Import from the module, not from "utilities". Its color module imports the stores.
import {getScalingParameterConfig, PARAMETERIZED_SCALINGS} from "utilities/scaling/scaling";

/**
 * Returns the keys of the parameters of the scalings other than the given one. These parameters take effect
 * when the user picks their scaling, so the dialog marks their workspace values at "Default scaling".
 */
export function otherScalingParameterKeys(scaling: FrameScaling): PreferenceKeys[] {
    const currentKey = getScalingParameterConfig(scaling)?.preferenceKey;
    return PARAMETERIZED_SCALINGS.map(other => getScalingParameterConfig(other)?.preferenceKey).filter((key): key is PreferenceKeys => key !== undefined && key !== currentKey);
}

/**
 * Returns the keys that the dialog marks at "Default colormap". The colors of a custom colormap matter only when
 * the colormap is custom. Otherwise the footer lists their workspace values with the values that the dialog does not show.
 */
export function colormapSessionKeys(isCustomColormap: boolean): PreferenceKeys[] {
    return isCustomColormap
        ? [PreferenceKeys.RENDER_CONFIG_COLORMAP, PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX, PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_START, PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_MIDDLE, PreferenceKeys.RENDER_CONFIG_COLORMAP_GAMMA]
        : [PreferenceKeys.RENDER_CONFIG_COLORMAP];
}

/**
 * Splits the keys of the workspace values into the ones that the dialog does not show, and tells whether the dialog marks any.
 * @param sessionKeys - The keys of the workspace values in effect.
 * @param shownKeys - The keys that the dialog shows with a label.
 */
export function splitSessionKeys(sessionKeys: Iterable<PreferenceKeys>, shownKeys: ReadonlySet<PreferenceKeys>): {hiddenKeys: PreferenceKeys[]; hasMarkedValues: boolean} {
    const keys = [...sessionKeys];
    const hiddenKeys = keys.filter(key => !shownKeys.has(key));
    return {hiddenKeys, hasMarkedValues: hiddenKeys.length < keys.length};
}
