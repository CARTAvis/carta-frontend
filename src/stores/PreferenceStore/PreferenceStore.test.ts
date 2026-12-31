import {rs} from "@rstest/core";

import {ExportBackgroundColor, PreferenceKeys} from "enums";
import {COLORMAP_PREFERENCES, PreferenceStore, SESSION_PREFERENCE_KEYS, SESSION_PREFERENCES} from "stores";

rs.mock("services", () => ({
    ApiService: {Instance: {setPreference: rs.fn().mockResolvedValue(true), clearPreferences: rs.fn().mockResolvedValue(true)}}
}));

describe("PreferenceStore", () => {
    it("turns code snippets on for this session only, and turns them off again when the preference changes", async () => {
        const store = PreferenceStore.Instance;
        await store.setPreference(PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED, false);

        store.setCodeSnippetsEnabledForSession(true);
        expect([store.isCodeSnippetsEnabled, store.areCodeSnippetsShown]).toEqual([false, true]);

        // Another preference keeps them on.
        await store.setPreference(PreferenceKeys.PIXEL_GRID_VISIBLE, true);
        expect(store.areCodeSnippetsShown).toBe(true);

        await store.setPreference(PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED, false);
        expect(store.areCodeSnippetsShown).toBe(false);

        store.setCodeSnippetsEnabledForSession(true);
        await store.clearPreferences([PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED]);
        expect(store.isCodeSnippetsEnabledForSession).toBe(false);
    });

    describe("values of a workspace for the session", () => {
        const store = PreferenceStore.Instance;

        beforeEach(async () => {
            store.clearSessionPreferences();
            await store.clearPreferences([PreferenceKeys.REGION_COLOR, PreferenceKeys.REGION_LINE_WIDTH, PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING, PreferenceKeys.RENDER_CONFIG_SCALING_ALPHA_LOG]);
        });

        it("uses the saved values in place of the stored preferences, and keeps only the ones that differ from the user's own", async () => {
            await store.setPreference(PreferenceKeys.REGION_COLOR, "#ff0000");

            const {rejectedKeys} = store.applySessionPreferences({regionColor: "#00ff00", regionLineWidth: 2});

            expect([store.regionColor, store.regionLineWidth]).toEqual(["#00ff00", 2]);
            expect(store.preferences.get(PreferenceKeys.REGION_COLOR)).toBe("#ff0000");
            expect([...store.sessionPreferences.keys()]).toEqual([PreferenceKeys.REGION_COLOR]);
            expect(rejectedKeys).toEqual([]);
        });

        it("keeps no session value for a color that differs from the user's own only in case", async () => {
            await store.setPreference(PreferenceKeys.REGION_COLOR, "#FF0000");

            store.applySessionPreferences({regionColor: "#ff0000"});

            expect(store.hasSessionPreferences).toBe(false);
        });

        it("accepts the custom colormap of one color as the default colormap", () => {
            const {rejectedKeys} = store.applySessionPreferences({colormap: "custom", colormapHex: "#00ff00"});

            expect(rejectedKeys).toEqual([]);
            expect([store.colormap, store.colormapHex]).toEqual(["custom", "#00ff00"]);
        });

        it("leaves out a key that a workspace does not save, and a value that the preference does not accept", () => {
            const {rejectedKeys} = store.applySessionPreferences({theme: "dark", regionColor: "not a color", regionLineWidth: 100, unknownKey: 1, colorbarPosition: "top"});

            expect(rejectedKeys).toEqual(["theme", "regionColor", "regionLineWidth", "unknownKey"]);
            expect([...store.sessionPreferences.keys()]).toEqual([PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION]);
        });

        it("keeps a scaling alpha within the range that the preference allows", () => {
            store.applySessionPreferences({scalingAlphaLog: 1e12});

            expect(store.scalingAlphaLog).toBeLessThan(1e12);
        });

        it("replaces the values of a previous workspace, and clears them for a workspace that saved none", () => {
            store.applySessionPreferences({regionColor: "#00ff00"});
            store.applySessionPreferences({regionLineWidth: 3});
            expect([...store.sessionPreferences.keys()]).toEqual([PreferenceKeys.REGION_LINE_WIDTH]);

            store.applySessionPreferences(undefined);
            expect(store.hasSessionPreferences).toBe(false);
        });

        it("uses the user's value again for a preference that the user sets or resets", async () => {
            store.applySessionPreferences({regionColor: "#00ff00", regionLineWidth: 3});

            await store.setPreference(PreferenceKeys.REGION_COLOR, "#0000ff");
            expect([store.regionColor, store.sessionPreferences.has(PreferenceKeys.REGION_COLOR)]).toEqual(["#0000ff", false]);

            await store.clearPreferences([PreferenceKeys.REGION_LINE_WIDTH]);
            expect([store.regionLineWidth, store.hasSessionPreferences]).toEqual([2, false]);
        });

        it("toggles a WCS matching type from the value in effect", async () => {
            store.applySessionPreferences({autoWCSMatching: 3});

            await store.setPreference(PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING, 1);

            expect(store.autoWCSMatching).toBe(2);
            expect(store.sessionPreferences.has(PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING)).toBe(false);
        });

        it("uses every stored preference again when the session values are cleared", () => {
            store.applySessionPreferences({regionColor: "#00ff00"});

            store.clearSessionPreferences();

            expect(store.regionColor).toBe("#2ee6d6");
        });

        it("uses the stored preference again for one key and keeps the other session values", () => {
            store.applySessionPreferences({regionColor: "#00ff00", regionLineWidth: 5});

            store.clearSessionValues([PreferenceKeys.REGION_COLOR]);

            expect(store.regionColor).toBe("#2ee6d6");
            expect(store.regionLineWidth).toBe(5);
        });
    });
});

describe("the table of the colormap preferences", () => {
    const store = PreferenceStore.Instance;
    const examples: Record<keyof typeof COLORMAP_PREFERENCES, unknown> = {
        [PreferenceKeys.RENDER_CONFIG_COLORMAP]: "viridis",
        [PreferenceKeys.RENDER_CONFIG_COLORMAP_INVERTED]: true,
        [PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX]: "#112233",
        [PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_START]: "#445566",
        [PreferenceKeys.RENDER_CONFIG_COLORMAP_HEX_MIDDLE]: "#778899",
        [PreferenceKeys.RENDER_CONFIG_COLORMAP_GAMMA]: 2.2
    };

    beforeEach(() => {
        store.clearSessionPreferences();
        store.preferences.clear();
    });

    test.each(Object.entries(COLORMAP_PREFERENCES))("%s has a default value, a getter and a reset", (name, {defaultValue, valueOf, isValid}) => {
        const key = name as keyof typeof COLORMAP_PREFERENCES;
        expect(valueOf(store)).toBe(defaultValue);
        expect(isValid(defaultValue)).toBe(true);

        store.preferences.set(key, examples[key]);
        expect(valueOf(store)).toBe(examples[key]);

        store.resetRenderConfigSettings();
        expect(valueOf(store)).toBe(defaultValue);
    });

    test("has the names and the limits of the preferences schema", () => {
        const {properties} = require("carta-schemas/preferences_schema_2.json");
        // The schema does not have the inversion yet.
        expect(Object.keys(COLORMAP_PREFERENCES).filter(name => !(name in properties))).toEqual([PreferenceKeys.RENDER_CONFIG_COLORMAP_INVERTED]);

        const {minimum, maximum} = properties[PreferenceKeys.RENDER_CONFIG_COLORMAP_GAMMA];
        const {isValid} = COLORMAP_PREFERENCES[PreferenceKeys.RENDER_CONFIG_COLORMAP_GAMMA];
        expect([minimum - 0.01, minimum, maximum, maximum + 0.01].map(isValid)).toEqual([false, true, true, false]);
    });
});

describe("exportBackgroundColor preference migration", () => {
    const store = PreferenceStore.Instance;

    beforeEach(() => store.preferences.clear());

    afterAll(() => store.preferences.clear());

    test("uses the legacy transparent-background preference when the new preference is unset", () => {
        store.preferences.set(PreferenceKeys.GLOBAL_TRANSPARENT_IMAGE_BACKGROUND, true);

        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.TRANSPARENT);
    });

    test("prefers a valid new export background over the legacy preference", () => {
        store.preferences.set(PreferenceKeys.GLOBAL_TRANSPARENT_IMAGE_BACKGROUND, true);
        store.preferences.set(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR, ExportBackgroundColor.WHITE);

        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.WHITE);
    });
});

describe("export background of a workspace", () => {
    const store = PreferenceStore.Instance;

    beforeEach(() => {
        store.clearSessionPreferences();
        store.preferences.clear();
        // The user has saved an export background of their own.
        store.preferences.set(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR, ExportBackgroundColor.AUTO);
    });

    afterAll(() => {
        store.clearSessionPreferences();
        store.preferences.clear();
    });

    test("applies the workspace's export background for the session only", () => {
        const {rejectedKeys} = store.applySessionPreferences({exportBackgroundColor: ExportBackgroundColor.WHITE});

        expect(rejectedKeys).toEqual([]);
        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.WHITE);
        expect(store.preferences.get(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR)).toBe(ExportBackgroundColor.AUTO);
    });

    test("is saved in a workspace", () => {
        expect(SESSION_PREFERENCE_KEYS).toContain(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR);
        expect(SESSION_PREFERENCES[PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR]?.valueOf(store)).toBe(ExportBackgroundColor.AUTO);
    });

    test("exports a workspace saved with only a transparent image background as transparent", () => {
        store.applySessionPreferences({transparentImageBackground: true});

        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.TRANSPARENT);
    });

    test("keeps the workspace's own export background over its transparent image background", () => {
        store.applySessionPreferences({transparentImageBackground: true, exportBackgroundColor: ExportBackgroundColor.BLACK});

        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.BLACK);
    });

    // The backend saves exportBackgroundColor before transparentImageBackground.
    test.each([
        ["first", {exportBackgroundColor: ExportBackgroundColor.AUTO, transparentImageBackground: true}],
        ["last", {transparentImageBackground: true, exportBackgroundColor: ExportBackgroundColor.AUTO}]
    ])("keeps a workspace's automatic export background, saved %s, for a user who never set one", (_order, values) => {
        store.preferences.delete(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR);

        store.applySessionPreferences(values);

        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.AUTO);
        expect(store.hasTransparentImageBackground).toBe(true);
    });

    test("keeps no session value for an export background that is already in effect", () => {
        store.applySessionPreferences({exportBackgroundColor: ExportBackgroundColor.AUTO, transparentImageBackground: false});

        expect(store.hasSessionPreferences).toBe(false);
    });

    test("leaves out an export background that is not one of the choices", () => {
        const {rejectedKeys} = store.applySessionPreferences({exportBackgroundColor: "red"});

        expect(rejectedKeys).toEqual([PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR]);
        expect(store.exportBackgroundColor).toBe(ExportBackgroundColor.AUTO);
    });
});
