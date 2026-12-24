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

/** Whether a version is newer than another one. Every version is newer than one that is not a semantic version. */
export function isNewerVersion(version: string, other: string | undefined): boolean {
    return !Semver.valid(other) || Semver.gt(version, other as string);
}

/**
 * Finds the newest stable release and the newest beta release that the user has not seen. A beta is
 * announced only when the running app is a pre-release itself.
 *
 * @param releases - the releases from the GitHub API, in any order. A release whose tag is not a semantic version is left out.
 * @param currentVersion - the version of the running app.
 * @param dismissed - the newest release of each kind that the user dismissed. A dismissed beta does not hide a stable release, also when it is
 * in `stable`, where an older CARTA version saved it.
 * @returns the releases to announce. The beta is left out when a stable release is newer than it.
 */
export function findNewReleases(releases: GithubRelease[], currentVersion: string, dismissed: NewReleases = {}): NewReleases {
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

    const isNewerThanAll = (tag: string, versions: (string | undefined)[]) => versions.every(version => isNewerVersion(tag, version));

    const {stable, beta} = newest;
    const dismissedStable = dismissed.stable && !isBetaVersion(dismissed.stable) ? dismissed.stable : undefined;
    return {
        stable: stable && isNewerThanAll(stable, [currentVersion, dismissedStable]) ? stable : undefined,
        beta: beta && isBetaVersion(currentVersion) && isNewerThanAll(beta, [currentVersion, stable, dismissed.stable, dismissed.beta]) ? beta : undefined
    };
}
