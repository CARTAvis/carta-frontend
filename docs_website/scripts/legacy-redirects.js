import fs from "node:fs";
import path from "node:path";

const legacyRoutesFile = new URL("./legacy-routes.txt", import.meta.url);
const legacySymbolKinds = ["class", "interface", "enum", "function"];
const apiSymbolDirectories = ["classes", "interfaces", "enumerations"];

function redirectPage(base, destination, siteOrigin = "") {
    const [route, fragment] = destination.split("#");
    const url = `${base.replace(/\/?$/, "/")}${route}`;
    const canonical = siteOrigin ? new URL(url, siteOrigin).href : url;
    const hash = fragment ? `#${fragment}` : "";

    // GitHub Pages serves static files, so keep a refresh for clients without JavaScript.
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Documentation moved</title>
<link rel="canonical" href="${canonical}">
<script>location.replace(${JSON.stringify(url)} + location.search + (${JSON.stringify(hash)} || location.hash));</script>
<noscript><meta http-equiv="refresh" content="0; url=${url}${hash}"></noscript>
</head>
<body><a href="${url}${hash}">Continue to the documentation</a></body>
</html>
`;
}

function collectModuleAnchors(markdown) {
    const anchors = new Map();
    const counts = new Map();
    const used = new Set();
    let fence = null;

    for (const line of markdown.split(/\r?\n/)) {
        const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
        if (fenceMatch) {
            const marker = fenceMatch[1];
            if (!fence) {
                fence = marker;
            } else if (marker[0] === fence[0] && marker.length >= fence.length) {
                fence = null;
            }
            continue;
        }
        if (fence) {
            continue;
        }

        const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
        if (!headingMatch) {
            continue;
        }

        const level = headingMatch[1].length;
        const headingText = headingMatch[2]
            .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
            .replace(/`([^`]*)`/g, "$1")
            .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
            .trim();

        const baseSlug = headingText
            .toLowerCase()
            .replace(/[^\p{L}\p{N}_ -]/gu, "")
            .replace(/ /g, "-");

        let id = baseSlug;
        let count = counts.get(baseSlug) ?? 0;
        while (used.has(id)) {
            count += 1;
            id = `${baseSlug}-${count}`;
        }
        counts.set(baseSlug, count);
        used.add(id);

        if (level === 3) {
            const symbolMatch = headingText.match(/^([\w$]+)(?:\(\))?$/);
            if (symbolMatch) {
                const key = symbolMatch[1].toLowerCase();
                if (!anchors.has(key)) {
                    anchors.set(key, id);
                }
            }
        }
    }
    return anchors;
}

export function writeLegacyRedirects(outDir, base, siteOrigin = "") {
    const routes = new Map();
    for (const file of fs.readdirSync(outDir, {recursive: true})) {
        if (file.endsWith(".html")) {
            const route = file
                .split(path.sep)
                .join("/")
                .replace(/(^|\/)index\.html$/, "$1")
                .replace(/\.html$/, "");
            routes.set(route.replace(/\/$/, "").toLowerCase(), route);
        }
    }
    const findRoute = route => routes.get(route.toLowerCase());

    const headings = new Map();
    function findSymbol(moduleRoute, symbol) {
        const resolvedModule = findRoute(moduleRoute);
        for (const directory of apiSymbolDirectories) {
            const route = findRoute(`${resolvedModule.replace(/\/$/, "")}/${directory}/${symbol}`);
            if (route) {
                return route;
            }
        }

        // Functions and other inline exports now share the module's overview page.
        if (!headings.has(resolvedModule)) {
            const markdown = fs.readFileSync(path.join(outDir, resolvedModule, "index.md"), "utf8");
            headings.set(resolvedModule, collectModuleAnchors(markdown));
        }
        const anchor = headings.get(resolvedModule).get(symbol.toLowerCase());
        return anchor ? `${resolvedModule}#${anchor}` : resolvedModule;
    }

    function findDestination(legacyRoute) {
        const [section, ...parts] = legacyRoute.split("/");
        let root = section;
        if (/^(?:next|\d+\.\d+\.\d+(?:[-+].+)?)$/.test(parts[0] ?? "")) {
            const version = parts.shift();
            const versionedRoot = `${version}/${section}`;
            if (findRoute(versionedRoot)) {
                root = versionedRoot;
            }
        }
        if (section === "docs" && parts[0] === "category") {
            parts.shift();
        }

        if (section === "api" && legacySymbolKinds.includes(parts.at(-2))) {
            const moduleRoute = [root, ...parts.slice(0, -2)].join("/");
            if (findRoute(moduleRoute)) {
                return findSymbol(moduleRoute, parts.at(-1));
            }
        }
        return findRoute([root, ...parts].join("/")) ?? findRoute(root);
    }

    const aliases = new Map();
    const legacyRoutes = fs.readFileSync(legacyRoutesFile, "utf8").split(/\r?\n/);
    for (const route of legacyRoutes) {
        if (!route || route.startsWith("#") || findRoute(route)?.replace(/\/$/, "") === route) {
            continue;
        }
        const destination = findDestination(route);
        if (!destination) {
            throw new Error(`[legacy-redirects] Unresolved legacy route: ${route}`);
        }
        const file = path.join(outDir, route);
        const html = redirectPage(base, destination, siteOrigin);
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(`${file}.html`, html, {flag: "wx"});
        aliases.set(file, html);
    }

    // Version roots can be requested as either files or directories on static hosts.
    for (const [file, html] of aliases) {
        if (fs.statSync(file, {throwIfNoEntry: false})?.isDirectory()) {
            fs.writeFileSync(path.join(file, "index.html"), html, {flag: "wx"});
        }
    }
    console.log(`[legacy-redirects] Wrote ${aliases.size} legacy docs and API redirects.`);
}
