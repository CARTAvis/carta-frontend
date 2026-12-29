import * as Semver from "semver";

/** A release in the answer of the GitHub API */
export interface GithubRelease {
    tag_name: string;
    published_at: string;
}

export interface NewReleases {
    stable?: string;
    /** Only a beta version that is newer than `stable` */
    beta?: string;
    /** The tag to remember when the user has seen the notification */
    lastPublished: string;
}

/**
 * Finds the newest stable version and the newest beta version that the user does not know yet.
 *
 * @param seenTag - the release that the user saw last, or the running version. A release that was published later is new, also when its number is
 * lower. For example, 5.1.0 can come after 6.0.0-beta.1.
 */
export function findNewReleases(releases: GithubRelease[], currentVersion: string, seenTag: string): NewReleases | undefined {
    const seenAt = releases.find(release => release.tag_name === seenTag)?.published_at;
    const newReleases = releases
        .filter(({tag_name: tag, published_at: publishedAt}) => Semver.valid(tag) && Semver.gt(tag, currentVersion) && (seenAt === undefined ? Semver.gt(tag, seenTag) : publishedAt > seenAt))
        .sort((a, b) => Semver.rcompare(a.tag_name, b.tag_name));
    if (!newReleases.length) {
        return undefined;
    }
    const stable = newReleases.find(({tag_name: tag}) => !Semver.prerelease(tag))?.tag_name;
    const newest = newReleases[0].tag_name;
    const lastPublished = newReleases.reduce((last, release) => (release.published_at > last.published_at ? release : last)).tag_name;
    return {stable, beta: newest === stable ? undefined : newest, lastPublished};
}
