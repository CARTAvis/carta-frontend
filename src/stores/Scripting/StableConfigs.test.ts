import {CARTA} from "carta-protobuf";
import {readFileSync} from "fs";
import {join} from "path";

import {FrameScaling} from "enums";
import {OverlaySettings, type PreferenceStore} from "stores";
import {ContourConfigStore, type FrameStore, RenderConfigStore, VectorOverlayConfigStore} from "stores/Frame";

/** The page that tells scripts which settings they can rely on. */
const PAGE = readFileSync(join(process.cwd(), "docs_website/docs/next/docs/code-snippet-tutorial/configurations.md"), "utf8");

/** What `toConfig` also returns, and the page tells scripts to leave alone. */
const STATE_KEYS = ["isHidden", "defaultSystem", "defaultEquinox", "defaultEpoch"];

/** Returns the names in backticks in a text. */
function namesIn(text: string): string[] {
    return Array.from(text.matchAll(/`(\w+)`/g), match => match[1]).sort();
}

/** Returns the settings that the page lists under a heading. */
function listedSettings(heading: string): string[] {
    const section = PAGE.split(/^## /m).find(text => text.startsWith(heading)) ?? "";
    return namesIn(section.match(/^The settings are (.*)$/m)?.[1] ?? "");
}

describe("the configurations that scripts can rely on", () => {
    const preference = {
        scaling: FrameScaling.LINEAR,
        colormap: "inferno",
        contourSmoothingMode: CARTA.SmoothingMode.NoSmoothing,
        contourColor: "#00ff00",
        contourColormap: "viridis",
        vectorOverlayColor: "#00ff00",
        vectorOverlayColormap: "viridis"
    } as PreferenceStore;
    const frame = {polarizations: [], hasLinearStokes: false} as unknown as FrameStore;

    test("are the settings of the rendering, the contours and the vector overlay that the page lists", () => {
        expect(Object.keys(new RenderConfigStore(preference, frame).toConfig()).sort()).toEqual(listedSettings("Rendering"));
        expect(Object.keys(new ContourConfigStore(preference).toUnappliedConfig() ?? {}).sort()).toEqual(listedSettings("Contours"));
        expect(Object.keys(new VectorOverlayConfigStore(preference, frame).toUnappliedConfig() ?? {}).sort()).toEqual(listedSettings("Vector overlay"));
    });

    test("are the settings of the WCS overlay that the page lists", () => {
        const {isVisible, ...sections} = OverlaySettings.Instance.toConfig();
        expect(isVisible).toBe(true);
        const listed = Object.fromEntries(Array.from(PAGE.matchAll(/^\| `(\w+)` +\| (`\w+`.*) \|$/gm), ([, section, settings]) => [section, namesIn(settings)]));
        const settings = Object.fromEntries(
            Object.entries(sections).map(([section, config]) => [
                section,
                Object.keys(config)
                    .filter(key => !STATE_KEYS.includes(key))
                    .sort()
            ])
        );
        expect(settings).toEqual(listed);
    });

    test("keep a setting that a script leaves out, except the ones that the page names", () => {
        const render = new RenderConfigStore(preference, frame);
        render.applyConfig({colorMap: "viridis", bias: 0.5, useCubeHistogramContours: true});
        render.applyConfig({contrast: 1.5});
        expect(render.toConfig()).toEqual(expect.objectContaining({colorMap: "viridis", bias: 0.5, contrast: 1.5, useCubeHistogramContours: false}));

        const contours = new ContourConfigStore(preference);
        contours.applyConfig({levels: [1, 2], colormapInverted: true} as never);
        contours.applyConfig({thickness: 3} as never);
        expect(contours.toUnappliedConfig()).toEqual(expect.objectContaining({levels: [1, 2], thickness: 3, colormapInverted: false}));

        const vectors = new VectorOverlayConfigStore(preference, frame);
        vectors.applyConfig({pixelAveraging: 8, intensityMin: 1, colormapInverted: true} as never);
        vectors.applyConfig({thickness: 3} as never);
        expect(vectors.toUnappliedConfig()).toEqual(expect.objectContaining({pixelAveraging: 8, thickness: 3, intensityMin: undefined, colormapInverted: false}));
    });
});
