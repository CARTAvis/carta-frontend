import {findNewReleases} from "./releases";

const MakeRelease = (tag: string, date: string) => ({tag_name: tag, published_at: `${date}T00:00:00Z`});

// The releases of CARTA around 5.1.0, the newest one first
const RELEASES = [MakeRelease("v6.0.0-beta.1", "2026-03-13"), MakeRelease("v5.1.0", "2026-02-03"), MakeRelease("v5.0.3", "2025-08-01"), MakeRelease("v5.0.0", "2025-07-24"), MakeRelease("v5.0.0-beta.1", "2025-02-26")];

describe("findNewReleases", () => {
    test("finds the new stable version and the newer beta version (issue #2718)", () => {
        expect(findNewReleases(RELEASES, "5.0.3", "v5.0.3")).toEqual({stable: "v5.1.0", beta: "v6.0.0-beta.1", lastPublished: "v6.0.0-beta.1"});
    });

    test("finds only the beta version for the newest stable version, and nothing for the beta version", () => {
        expect(findNewReleases(RELEASES, "5.1.0", "v5.1.0")).toEqual({stable: undefined, beta: "v6.0.0-beta.1", lastPublished: "v6.0.0-beta.1"});
        expect(findNewReleases(RELEASES, "6.0.0-beta.1", "v6.0.0-beta.1")).toBeUndefined();
    });

    test("does not find a beta version that is older than the stable version", () => {
        const releases = [MakeRelease("v6.0.0", "2026-06-29"), ...RELEASES];
        expect(findNewReleases(releases, "5.0.3", "v5.0.3")).toEqual({stable: "v6.0.0", beta: undefined, lastPublished: "v6.0.0"});
    });

    test("finds nothing again after the user saw the notification, until another release is published", () => {
        expect(findNewReleases(RELEASES, "5.0.3", "v6.0.0-beta.1")).toBeUndefined();

        const releases = [MakeRelease("v5.1.1", "2026-04-01"), ...RELEASES];
        const found = findNewReleases(releases, "5.0.3", "v6.0.0-beta.1");
        expect(found).toEqual({stable: "v5.1.1", beta: undefined, lastPublished: "v5.1.1"});
        expect(findNewReleases(releases, "5.0.3", found!.lastPublished)).toBeUndefined();
    });

    test("compares the numbers when the known version is not a release, and skips tags without a number", () => {
        const releases = [MakeRelease("nightly", "2026-07-01"), ...RELEASES];
        expect(findNewReleases(releases, "5.2.0-dev", "v5.2.0-dev")).toEqual({stable: undefined, beta: "v6.0.0-beta.1", lastPublished: "v6.0.0-beta.1"});
        expect(findNewReleases(releases, "7.0.0-dev", "v7.0.0-dev")).toBeUndefined();
        expect(findNewReleases([], "5.0.3", "v5.0.3")).toBeUndefined();
    });
});
