import {Colors} from "@blueprintjs/core";

import {ColorMap, SelectableColor} from "enums/color";

export const SWATCH_COLORS: string[] = [
    Colors.BLUE3,
    Colors.ORANGE3,
    Colors.GREEN3,
    Colors.RED3,
    Colors.VIOLET3,
    Colors.SEPIA3,
    Colors.INDIGO3,
    Colors.GRAY3,
    Colors.LIME3,
    Colors.TURQUOISE3,
    Colors.FOREST3,
    Colors.GOLD3,
    Colors.CERULEAN3,
    Colors.ROSE3,
    Colors.VERMILION3,
    Colors.LIGHT_GRAY3,
    Colors.DARK_GRAY3,
    Colors.WHITE,
    Colors.BLACK
];

export const DEFAULT_COLOR = SWATCH_COLORS[0];
export const TRANSPARENT_COLOR = "#00000000";

export const SELECTABLE_COLORS: string[] = [
    SelectableColor.Blue,
    SelectableColor.Orange,
    SelectableColor.Green,
    SelectableColor.Red,
    SelectableColor.Violet,
    SelectableColor.Sepia,
    SelectableColor.Indigo,
    SelectableColor.Gray,
    SelectableColor.Lime,
    SelectableColor.Turquoise,
    SelectableColor.Forest,
    SelectableColor.Gold,
    SelectableColor.Cerulean,
    SelectableColor.Rose,
    SelectableColor.Vermilion,
    SelectableColor.LightGray,
    SelectableColor.DarkGray
];

export const SUPPORTED_COLORS: string[] = [...SELECTABLE_COLORS, "white", "black"];

export const AUTO_COLOR_OPTIONS: string[] = SELECTABLE_COLORS.map(color => `auto-${color}`);

// Supported auto colors are in pattern "auto-blue", "auto-orange", "auto-green"...etc
// Validate with regex ^auto-(blue|orange|green...)$
export const SUPPORTED_AUTO_COLORS_REGEX = new RegExp(`^auto-(${SUPPORTED_COLORS.join("|")})$`);

/**
 * All provided colormaps.
 */
export const COLOR_MAPS_ALL: string[] = Object.values(ColorMap);

/** Colormaps that the menu shows together, under a title */
export interface ColormapGroup {
    title: string;
    colormaps: string[];
}

/** The colormaps whose two ends have the same color, for angles and phases */
export const CYCLIC_COLOR_MAPS: ColormapGroup = {title: "Cyclic", colormaps: [ColorMap.Twilight, ColorMap.TwilightShifted, ColorMap.Hsv]};

/** The colormaps of the menu, in its order */
export const COLOR_MAP_GROUPS: ColormapGroup[] = [
    {title: "Perceptually uniform", colormaps: [ColorMap.Cividis, ColorMap.Inferno, ColorMap.Magma, ColorMap.Plasma, ColorMap.Viridis]},
    {
        title: "Sequential",
        colormaps: [
            ColorMap.Afmhot,
            ColorMap.Autumn,
            ColorMap.Binary,
            ColorMap.Blues,
            ColorMap.Bone,
            ColorMap.BuGn,
            ColorMap.BuPu,
            ColorMap.Cool,
            ColorMap.Copper,
            ColorMap.Cubehelix,
            ColorMap.GistGray,
            ColorMap.GistHeat,
            ColorMap.GistYarg,
            ColorMap.GnBu,
            ColorMap.Gray,
            ColorMap.Greens,
            ColorMap.Greys,
            ColorMap.Hot,
            ColorMap.Oranges,
            ColorMap.OrRd,
            ColorMap.Pink,
            ColorMap.PuBu,
            ColorMap.PuBuGn,
            ColorMap.PuRd,
            ColorMap.Purples,
            ColorMap.RdPu,
            ColorMap.Reds,
            ColorMap.Spring,
            ColorMap.Summer,
            ColorMap.Winter,
            ColorMap.Wistia,
            ColorMap.YlGn,
            ColorMap.YlGnBu,
            ColorMap.YlOrBr,
            ColorMap.YlOrRd
        ]
    },
    {
        title: "Diverging",
        colormaps: [
            ColorMap.Berlin,
            ColorMap.BrBG,
            ColorMap.Bwr,
            ColorMap.Coolwarm,
            ColorMap.Managua,
            ColorMap.PiYG,
            ColorMap.PRGn,
            ColorMap.PuOr,
            ColorMap.RdBu,
            ColorMap.RdGy,
            ColorMap.RdYlBu,
            ColorMap.RdYlGn,
            ColorMap.Seismic,
            ColorMap.Spectral,
            ColorMap.Vanimo
        ]
    },
    {
        title: "Rainbow and others",
        colormaps: [
            ColorMap.Brg,
            ColorMap.CMRmap,
            ColorMap.Flag,
            ColorMap.GistEarth,
            ColorMap.GistNcar,
            ColorMap.GistRainbow,
            ColorMap.GistStern,
            ColorMap.Gnuplot,
            ColorMap.Gnuplot2,
            ColorMap.Jet,
            ColorMap.NipySpectral,
            ColorMap.Ocean,
            ColorMap.Prism,
            ColorMap.Rainbow,
            ColorMap.Terrain,
            ColorMap.Turbo
        ]
    },
    {
        title: "Qualitative",
        colormaps: [ColorMap.Accent, ColorMap.Dark2, ColorMap.OkabeIto, ColorMap.Paired, ColorMap.Pastel1, ColorMap.Pastel2, ColorMap.Set1, ColorMap.Set2, ColorMap.Set3, ColorMap.Tab10, ColorMap.Tab20, ColorMap.Tab20b, ColorMap.Tab20c]
    },
    CYCLIC_COLOR_MAPS
];

/** All colormaps of the menu, without the colors */
export const COLOR_MAPS_SELECTED: string[] = COLOR_MAP_GROUPS.flatMap(({colormaps}) => colormaps);

/**
 * Some commonly used single-color gradients.
 */
export const COLOR_MAPS_MONO = new Map<string, string>([
    [ColorMap.Red, "#ff0000"],
    [ColorMap.Orange, "#ffa500"],
    [ColorMap.Yellow, "#ffff00"],
    [ColorMap.Green, "#00ff00"],
    [ColorMap.Cyan, "#00ffff"],
    [ColorMap.Blue, "#0000ff"],
    [ColorMap.Violet, "#7f00ff"],
    [ColorMap.Magenta, "#ff00ff"]
]);

/** The number of colormaps in the texture. The colormaps of one color are calculated instead. */
export const NUM_TEXTURE_COLOR_MAPS = COLOR_MAPS_ALL.length - COLOR_MAPS_MONO.size;
