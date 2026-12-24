import {findNewReleases, type GithubRelease} from "./release";

function createRelease(tag: string, fields: Partial<GithubRelease> = {}): GithubRelease {
    return {tag_name: tag, prerelease: tag.includes("beta"), ...fields};
}

// The order of the GitHub list on 2026-12-24.
const RELEASES = ["v6.1.0-beta.1", "v6.0.1", "v6.0.0", "v6.0.0-beta.1", "v5.1.0"].map(tag => createRelease(tag));

describe("findNewReleases", () => {
    test("finds only the stable release for a stable version, also behind a newer beta", () => {
        expect(findNewReleases(RELEASES, "6.0.0")).toEqual({stable: "v6.0.1", beta: undefined});
        expect(findNewReleases(RELEASES, "6.0.1")).toEqual({stable: undefined, beta: undefined});
    });

    test("finds both releases for a pre-release version", () => {
        expect(findNewReleases(RELEASES, "6.0.0-beta.1")).toEqual({stable: "v6.0.1", beta: "v6.1.0-beta.1"});
        expect(findNewReleases(RELEASES, "6.0.0-dev")).toEqual({stable: "v6.0.1", beta: "v6.1.0-beta.1"});
        expect(findNewReleases(RELEASES, "6.1.0-beta.1")).toEqual({stable: undefined, beta: undefined});
    });

    test("leaves out a beta that is older than the newest stable release", () => {
        const releases = [createRelease("v6.1.0-beta.2"), createRelease("v6.1.0")];
        expect(findNewReleases(releases, "6.1.0-beta.1")).toEqual({stable: "v6.1.0", beta: undefined});
    });

    test("compares versions, not the order of the list", () => {
        const releases = [createRelease("v5.1.1"), createRelease("v6.0.1"), createRelease("v6.1.0-beta.1"), createRelease("v6.1.0-beta.2")];
        expect(findNewReleases(releases, "6.0.0-beta.1")).toEqual({stable: "v6.0.1", beta: "v6.1.0-beta.2"});
    });

    test("does not hide a stable release behind a dismissed beta", () => {
        expect(findNewReleases(RELEASES, "6.0.0-beta.1", {beta: "v6.1.0-beta.1"})).toEqual({stable: "v6.0.1", beta: undefined});
        // An older CARTA version saved any dismissed release as the stable one.
        expect(findNewReleases(RELEASES, "6.0.0-beta.1", {stable: "v6.1.0-beta.1"})).toEqual({stable: "v6.0.1", beta: undefined});
        expect(findNewReleases(RELEASES, "6.0.0", {stable: "v6.1.0-beta.1"})).toEqual({stable: "v6.0.1", beta: undefined});
    });

    test("does not hide a newer beta behind a dismissed stable release", () => {
        expect(findNewReleases(RELEASES, "6.0.0-beta.1", {stable: "v6.0.1"})).toEqual({stable: undefined, beta: "v6.1.0-beta.1"});
    });

    test("does not announce the running version after an older release was dismissed", () => {
        expect(findNewReleases([createRelease("v6.0.1")], "6.0.1", {stable: "v6.0.0"})).toEqual({stable: undefined, beta: undefined});
    });

    test("uses the pre-release flag of GitHub, and leaves out drafts and tags that are not versions", () => {
        const releases = [createRelease("nightly"), createRelease("v7.0.0", {draft: true}), createRelease("v6.2.0", {prerelease: true}), createRelease("v6.0.1")];
        expect(findNewReleases(releases, "6.0.0-beta.1", {stable: "not a version", beta: "not a version"})).toEqual({stable: "v6.0.1", beta: "v6.2.0"});
    });
});
