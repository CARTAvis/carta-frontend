import fs from "node:fs";
import path from "node:path";

function redirectPage(base, destination, siteOrigin = "") {
    const url = `${base.replace(/\/?$/, "/")}${destination}`;
    const canonical = siteOrigin ? new URL(url, siteOrigin).href : url;

    // GitHub Pages serves static files, so keep a refresh for clients without JavaScript.
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Documentation moved</title>
<link rel="canonical" href="${canonical}">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url=${url}"></noscript>
</head>
<body><a href="${url}">Continue to the documentation</a></body>
</html>
`;
}

export function writeLegacyRedirects(outDir, base, siteOrigin = "") {
    const redirects = new Map();

    // Default version category pages (e.g. docs/category/code-snippet-tutorial -> docs/code-snippet-tutorial/).
    const defaultDocsDir = path.join(outDir, "docs");
    if (fs.existsSync(defaultDocsDir)) {
        for (const entry of fs.readdirSync(defaultDocsDir, {withFileTypes: true})) {
            if (entry.isDirectory() && fs.existsSync(path.join(defaultDocsDir, entry.name, "index.html"))) {
                redirects.set(`docs/category/${entry.name}`, `docs/${entry.name}/`);
            }
        }
    }

    // Non-default version docs/category/api roots (e.g. docs/5.1.0/..., api/5.1.0 -> 5.1.0/api/).
    for (const entry of fs.readdirSync(outDir, {withFileTypes: true})) {
        const version = entry.name;
        if (!entry.isDirectory() || !/^(?:next|\d+\.\d+\.\d+(?:[-+].+)?)$/.test(version)) {
            continue;
        }

        const versionDocsDir = path.join(outDir, version, "docs");
        if (fs.existsSync(versionDocsDir)) {
            redirects.set(`docs/${version}`, `${version}/docs/`);
            for (const file of fs.readdirSync(versionDocsDir, {recursive: true})) {
                if (!file.endsWith(".html") || file === "index.html") {
                    continue;
                }
                const rel = file.split(path.sep).join("/");
                if (rel.endsWith("/index.html")) {
                    const dir = rel.slice(0, -"/index.html".length);
                    redirects.set(`docs/${version}/category/${dir}`, `${version}/docs/${dir}/`);
                    redirects.set(`docs/${version}/${dir}`, `${version}/docs/${dir}/`);
                } else {
                    const subpath = rel.slice(0, -".html".length);
                    redirects.set(`docs/${version}/${subpath}`, `${version}/docs/${subpath}`);
                }
            }
        }

        if (fs.existsSync(path.join(outDir, version, "api", "index.html"))) {
            redirects.set(`api/${version}`, `${version}/api/`);
        }
    }

    const writtenDirs = [];
    for (const [legacyRoute, destination] of redirects) {
        const file = path.join(outDir, legacyRoute);
        const html = redirectPage(base, destination, siteOrigin);
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.writeFileSync(`${file}.html`, html, {flag: "wx"});
        writtenDirs.push([file, html]);
    }

    // Version and category roots can be requested with a trailing slash on static hosts.
    for (const [file, html] of writtenDirs) {
        if (fs.statSync(file, {throwIfNoEntry: false})?.isDirectory()) {
            fs.writeFileSync(path.join(file, "index.html"), html, {flag: "wx"});
        }
    }
    console.log(`[legacy-redirects] Wrote ${redirects.size} legacy docs redirects.`);
}
