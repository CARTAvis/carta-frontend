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

/** Rspress heading ids are lowercase, while old Docusaurus anchors kept the member's case, e.g. `#openFile`. */
function toAnchorHash(hash) {
    const raw = (hash ?? "").replace(/^#/, "");
    if (!raw) {
        return "";
    }
    let decoded = raw;
    try {
        decoded = decodeURIComponent(raw);
    } catch {
        // Keep a malformed hash as it is.
    }
    return `#${decoded.toLowerCase()}`;
}

/**
 * Maps an old Docusaurus API address to the page that replaced it, keeping the anchor in the new lowercase form:
 * - a member page, such as `/api/stores/class/AppStore#openFile` -> `/api/stores/classes/AppStore#openfile`, or
 *   `/api/5.1.0/stores/class/AppStore` -> `/5.1.0/api/stores/classes/AppStore`;
 * - any other page of a version other than the default, such as `/api/5.1.0/stores` -> `/5.1.0/api/stores/` or
 *   `/api/next/changelog` -> `/next/api/changelog`.
 * Returns null when the path is not an old API address.
 */
export function getLegacyApiHref({pathname, hash, defaultVersion, versions = [], lang, defaultLang, base}) {
    const parsed = splitApiPath(pathname, versions, base);
    if (!parsed?.mayBeLegacy) {
        return null;
    }
    const apiRoot = apiRootFor({version: parsed.version ?? defaultVersion, defaultVersion, lang, defaultLang});
    const segments = parsed.segments.filter(Boolean);
    const kindIndex = segments.findIndex(s => Object.hasOwn(LEGACY_KIND_DIRS, s) || LEGACY_ANCHOR_KINDS.has(s));

    if (kindIndex === -1) {
        // Old `/api/<version>/<page>`: the same page now lives under `/<version>/api/`. The old default version had
        // no version in its addresses, and its pages kept them, so there is nothing to map.
        if (!parsed.version || !segments.length) {
            return null;
        }
        const page = segments.join("/");
        return `${apiRoot}${page === "changelog" ? page : `${page}/`}${toAnchorHash(hash)}`;
    }

    const name = segments[kindIndex + 1];
    if (kindIndex < 1 || !name || segments.length !== kindIndex + 2) {
        return null;
    }
    const kind = segments[kindIndex];
    const entry = segments.slice(0, kindIndex).join("/");
    if (Object.hasOwn(LEGACY_KIND_DIRS, kind)) {
        return `${apiRoot}${entry}/${LEGACY_KIND_DIRS[kind]}/${name}${toAnchorHash(hash)}`;
    }
    return `${apiRoot}${entry}/${toAnchorHash(name)}`;
}
