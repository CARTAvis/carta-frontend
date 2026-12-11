export function getApiNotFoundHref({pathname, version, defaultVersion, versions = [], lang, defaultLang}) {
    const segments = pathname.replace(/^\/+/, "").split("/");
    const isApiPath = segments[0] === "api" || (versions.includes(segments[0]) && segments[1] === "api");
    if (!isApiPath) {
        return null;
    }

    let apiRoot = "/";
    if (defaultVersion && version && version !== defaultVersion) {
        apiRoot += `${version}/`;
    }
    if (defaultLang && lang && lang !== defaultLang) {
        apiRoot += `${lang}/`;
    }
    return `${apiRoot}api/`;
}
