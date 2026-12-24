import * as Semver from "semver";

/** The fields of a release in the GitHub API that the release check uses. */
export interface GithubRelease {
    /* eslint-disable-next-line @typescript-eslint/naming-convention */
    tag_name: string;
    prerelease?: boolean;
    draft?: boolean;
}

/** The tags of the releases to announce. A kind with nothing to announce is undefined. */
export interface NewReleases {
    stable?: string;
    beta?: string;
}

/** Whether a version is a pre-release, such as `v6.1.0-beta.1`. */
export function isBetaVersion(version: string): boolean {
    return Semver.prerelease(version) !== null;
}

/**
 * Finds the newest stable release and the newest beta release that the user has not seen. A beta is
 * announced only when the running app is a pre-release itself.
 *
 * @param releases - the releases from the GitHub API, in any order. A release whose tag is not a semantic version is left out.
 * @param currentVersion - the version of the running app.
 * @param dismissedVersions - the versions that the user dismissed. A dismissed beta does not hide a stable release.
 * @returns the releases to announce. The beta is left out when a stable release is newer than it.
 */
export function findNewReleases(releases: GithubRelease[], currentVersion: string, dismissedVersions: string[] = []): NewReleases {
    const newest: NewReleases = {};
    for (const release of releases) {
        const tag = release.tag_name;
        if (release.draft || !Semver.valid(tag)) {
            continue;
        }
        const kind = release.prerelease || isBetaVersion(tag) ? "beta" : "stable";
        const newestTag = newest[kind];
        if (!newestTag || Semver.gt(tag, newestTag)) {
            newest[kind] = tag;
        }
    }

    const dismissed = dismissedVersions.filter(version => Semver.valid(version));
    const isNewerThanAll = (tag: string, versions: string[]) => versions.every(version => Semver.gt(tag, version));

    const {stable, beta} = newest;
    const dismissedStable = dismissed.filter(version => !isBetaVersion(version));
    return {
        stable: stable && isNewerThanAll(stable, [currentVersion, ...dismissedStable]) ? stable : undefined,
        beta: beta && isBetaVersion(currentVersion) && isNewerThanAll(beta, [currentVersion, ...dismissed, ...(stable ? [stable] : [])]) ? beta : undefined
    };
}
