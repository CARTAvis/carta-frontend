import fs from "node:fs";
import path from "node:path";

const legacyRoutesFile = new URL("./legacy-routes.txt", import.meta.url);
const legacySymbolKinds = ["class", "interface", "enum", "function"];
const apiSymbolDirectories = ["classes", "interfaces", "enumerations"];

function redirectPage(base, destination) {
    const [route, fragment] = destination.split("#");
    const url = `${base.replace(/\/?$/, "/")}${route}`;
    const hash = fragment ? `#${fragment}` : "";

    // GitHub Pages serves static files, so keep a refresh for clients without JavaScript.
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Documentation moved</title>
<link rel="canonical" href="${url}">
<script>location.replace(${JSON.stringify(url)} + location.search + (${JSON.stringify(hash)} || location.hash));</script>
<noscript><meta http-equiv="refresh" content="0; url=${url}${hash}"></noscript>
</head>
<body><a href="${url}${hash}">Continue to the documentation</a></body>
</html>
`;
}

export function writeLegacyRedirects(outDir, base) {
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
        for (const directory of apiSymbolDirectories) {
            const route = findRoute(`${moduleRoute}/${directory}/${symbol}`);
            if (route) {
                return route;
            }
        }

        // Functions and other inline exports now share the module's overview page.
        if (!headings.has(moduleRoute)) {
            const markdown = fs.readFileSync(path.join(outDir, moduleRoute, "index.md"), "utf8");
            const anchors = Array.from(markdown.matchAll(/^### ([\w$]+)(?:\(\))?$/gm), ([, name]) => name.toLowerCase());
            headings.set(moduleRoute, new Set(anchors));
        }
        const anchor = symbol.toLowerCase();
        return headings.get(moduleRoute).has(anchor) ? `${findRoute(moduleRoute)}#${anchor}` : findRoute(moduleRoute);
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
        const file = path.join(outDir, route);
        const html = redirectPage(base, findDestination(route));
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
