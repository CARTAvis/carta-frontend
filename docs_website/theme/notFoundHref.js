// Paths here are router paths, i.e. without the site base (`/carta-frontend/`): Rspress mounts its router with the
// base as basename, so `useLocation().pathname` never contains it. A leading base is still stripped when passed.

// Old Docusaurus API pages (docusaurus-plugin-typedoc-api) used `/api[/<version>]/<entry>/<kind>/<Name>`.
// typedoc-plugin-markdown writes classes, interfaces and enums to their own pages, and the rest as headings
// in the entry's index page.
const LEGACY_KIND_DIRS = {class: "classes", interface: "interfaces", enum: "enumerations"};
const LEGACY_ANCHOR_KINDS = new Set(["function", "variable", "type", "typealias", "namespace"]);

function splitApiPath(pathname, versions, base) {
    let rest = pathname;
    if (base && base !== "/" && rest.startsWith(base)) {
        rest = rest.slice(base.length - 1);
    }
    const segments = rest.replace(/^\/+/, "").replace(/\/+$/, "").split("/");
    // /api/... is either the new layout of the default version or the old layout; the kind segment tells them apart.
    if (segments[0] === "api" && !versions.includes(segments[1])) {
        return {version: null, mayBeLegacy: true, segments: segments.slice(1)};
    }
    if (versions.includes(segments[0]) && segments[1] === "api") {
        return {version: segments[0], mayBeLegacy: false, segments: segments.slice(2)};
    }
    // Legacy layout with an explicit version: /api/<version>/...
    if (segments[0] === "api" && versions.includes(segments[1])) {
        return {version: segments[1], mayBeLegacy: true, segments: segments.slice(2)};
    }
    return null;
}

function apiRootFor({version, defaultVersion, lang, defaultLang}) {
    let apiRoot = "/";
    if (defaultVersion && version && version !== defaultVersion) {
        apiRoot += `${version}/`;
    }
    if (defaultLang && lang && lang !== defaultLang) {
        apiRoot += `${lang}/`;
    }
    return `${apiRoot}api/`;
}

/**
 * Returns the API Overview of the version an API 404 belongs to, or null when the path is not an API page.
 * The version is read from the path, falling back to `version` (the page's) and then the default version.
 */
export function getApiNotFoundHref({pathname, version, defaultVersion, versions = [], lang, defaultLang, base}) {
    const parsed = splitApiPath(pathname, versions, base);
    if (!parsed) {
        return null;
    }
    return apiRootFor({version: parsed.version ?? version ?? defaultVersion, defaultVersion, lang, defaultLang});
}

/**
 * Maps an old Docusaurus API deep link, such as `/api/stores/class/AppStore` or `/api/5.1.0/stores/class/AppStore`,
 * to the page that replaced it, such as `/api/stores/classes/AppStore` or `/5.1.0/api/stores/classes/AppStore`.
 * Returns null when the path is not an old API deep link.
 */
export function getLegacyApiHref({pathname, defaultVersion, versions = [], lang, defaultLang, base}) {
    const parsed = splitApiPath(pathname, versions, base);
    if (!parsed?.mayBeLegacy) {
        return null;
    }
    const kindIndex = parsed.segments.findIndex(s => Object.hasOwn(LEGACY_KIND_DIRS, s) || LEGACY_ANCHOR_KINDS.has(s));
    const name = parsed.segments[kindIndex + 1];
    if (kindIndex < 1 || !name || parsed.segments.length !== kindIndex + 2) {
        return null;
    }
    const kind = parsed.segments[kindIndex];
    const entry = parsed.segments.slice(0, kindIndex).join("/");
    const apiRoot = apiRootFor({version: parsed.version ?? defaultVersion, defaultVersion, lang, defaultLang});
    if (Object.hasOwn(LEGACY_KIND_DIRS, kind)) {
        return `${apiRoot}${entry}/${LEGACY_KIND_DIRS[kind]}/${name}`;
    }
    return `${apiRoot}${entry}/#${name.toLowerCase()}`;
}
