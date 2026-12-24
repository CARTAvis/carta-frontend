import {rs} from "@rstest/core";
import axios from "axios";

import {PreferenceKeys} from "enums";
import {CARTA_INFO} from "models/CARTAInfo/CARTAInfo";
import {AppStore} from "stores";

rs.mock("axios", {mock: false, spy: true});

describe("AppStore release notice", () => {
    const appStore = AppStore.Instance;
    const {preferenceStore} = appStore;
    const releaseKeys = [PreferenceKeys.LATEST_RELEASE, PreferenceKeys.LATEST_BETA_RELEASE];

    const check = async (...tags: string[]) => {
        rs.mocked(axios).mockResolvedValue({data: tags.map(tag => ({tag_name: tag, prerelease: tag.includes("beta")}))});
        await (appStore as any).checkNewRelease();
        return [appStore.shouldShowNewRelease, appStore.newRelease, appStore.newBetaRelease];
    };

    const version = CARTA_INFO.version;

    beforeEach(async () => {
        CARTA_INFO.version = "98.0.0-beta.1";
        await preferenceStore.clearPreferences(releaseKeys);
        appStore.setShowNewRelease(false);
    });

    afterEach(() => {
        CARTA_INFO.version = version;
        rs.restoreAllMocks();
    });

    test("announces the new stable release and the new beta release to a beta version, each until it is dismissed", async () => {
        expect(await check("v99.1.0-beta.1", "v99.0.0")).toEqual([true, "v99.0.0", "v99.1.0-beta.1"]);

        appStore.dismissNewReleases();
        expect(appStore.shouldShowNewRelease).toBe(false);
        expect(await check("v99.1.0-beta.1", "v99.0.0")).toEqual([false, "", ""]);

        // Lower than the dismissed beta, but newer than the dismissed stable release.
        expect(await check("v99.0.1", "v99.1.0-beta.1", "v99.0.0")).toEqual([true, "v99.0.1", ""]);
    });

    test("announces only stable releases to a stable version", async () => {
        CARTA_INFO.version = "98.0.0";

        expect(await check("v99.1.0-beta.1")).toEqual([false, "", ""]);
        expect(await check("v99.1.0-beta.1", "v99.0.0")).toEqual([true, "v99.0.0", ""]);
    });

    test("keeps a beta that an older version saved as dismissed when a stable release is dismissed", async () => {
        await preferenceStore.setPreference(PreferenceKeys.LATEST_RELEASE, "v99.1.0-beta.1");
        expect(await check("v99.1.0-beta.1", "v99.0.0")).toEqual([true, "v99.0.0", ""]);

        appStore.dismissNewReleases();

        expect([preferenceStore.latestRelease, preferenceStore.latestBetaRelease]).toEqual(["v99.0.0", "v99.1.0-beta.1"]);
        expect(await check("v99.1.0-beta.1", "v99.0.0")).toEqual([false, "", ""]);
    });

    test("does not replace a newer dismissed beta with one that an older version saved", async () => {
        await preferenceStore.setPreference(PreferenceKeys.LATEST_RELEASE, "v99.1.0-beta.1");
        await preferenceStore.setPreference(PreferenceKeys.LATEST_BETA_RELEASE, "v99.1.0-beta.2");
        expect(await check("v99.1.0-beta.2", "v99.0.0")).toEqual([true, "v99.0.0", ""]);

        appStore.dismissNewReleases();

        expect(preferenceStore.latestBetaRelease).toBe("v99.1.0-beta.2");
        expect(await check("v99.1.0-beta.2", "v99.0.0")).toEqual([false, "", ""]);
    });

    test("announces stable releases after a pre-release without a suffix is dismissed", async () => {
        await preferenceStore.setPreference(PreferenceKeys.LATEST_BETA_RELEASE, "v99.2.0");

        expect(await check("v99.1.1")).toEqual([true, "v99.1.1", ""]);
        // The same version, now a stable release.
        expect(await check("v99.2.0")).toEqual([true, "v99.2.0", ""]);
    });
});
