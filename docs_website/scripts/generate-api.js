#!/usr/bin/env node
/**
 * Generates TypeDoc Markdown API documentation for Rspress using
 * typedoc + typedoc-plugin-markdown, plus Rspress `_meta.json` sidebars.
 *
 * Usage:
 *   node scripts/generate-api.js                       # generates docs/next/api from working tree
 *   node scripts/generate-api.js --version 6.0.0 --git-ref v6.0.0
 *   node scripts/generate-api.js --all                 # generates next + every version in versions.json
 *   node scripts/generate-api.js --all --if-missing    # generates only missing api/ directories
 */

import {execFileSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {Application, TSConfigReader, TypeDocReader} from "typedoc";

const DOCS_WEBSITE_DIR = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(DOCS_WEBSITE_DIR, "..");

const ENTRY_POINTS = [
    {path: "src/components/index.ts", slug: "components", label: "Components"},
    {path: "src/components/Dialogs/index.ts", slug: "components/Dialogs", label: "Components - Dialogs"},
    {path: "src/components/Shared/index.ts", slug: "components/Shared", label: "Components - Shared"},
    {path: "src/enums/index.ts", slug: "enums", label: "Enums"},
    {path: "src/models/index.ts", slug: "models", label: "Models"},
    {path: "src/services/index.ts", slug: "services", label: "Services"},
    {path: "src/stores/index.ts", slug: "stores", label: "Stores"},
    {path: "src/utilities/index.ts", slug: "utilities", label: "Utilities"}
];

const ENTRY_LABEL_MAP = new Map([
    ["components", "Components"],
    ["components/Dialogs", "Components - Dialogs"],
    ["components/Shared", "Components - Shared"],
    ["enums", "Enums"],
    ["models", "Models"],
    ["services", "Services"],
    ["stores", "Stores"],
    ["utilities", "Utilities"]
]);

function parseArgs(argv) {
    const args = {version: "next", gitRef: null, fromJson: null, all: false, ifMissing: false};
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === "--all") {
            args.all = true;
        } else if (arg === "--if-missing") {
            args.ifMissing = true;
        } else if (arg === "--version" && argv[i + 1]) {
            args.version = argv[++i];
        } else if (arg === "--git-ref" && argv[i + 1]) {
            args.gitRef = argv[++i];
        } else if (arg === "--from-json" && argv[i + 1]) {
            args.fromJson = path.resolve(DOCS_WEBSITE_DIR, argv[++i]);
        }
    }
    return args;
}

/**
 * Extracts a git ref (e.g. tag `v6.0.0`) into a temporary directory via `git archive`
 * so TypeDoc can run cleanly against that version without mutating the worktree.
 */
function extractGitRef(gitRef) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `carta-api-${gitRef}-`));
    const tarPath = path.join(tmpDir, "src.tar");
    const topEntries = new Set(execFileSync("git", ["-C", REPO_ROOT, "ls-tree", "--name-only", gitRef], {encoding: "utf8"}).split(/\r?\n/).filter(Boolean));
    const wanted = ["src", "tsconfig.json", "declarations.d.ts", "CHANGELOG.md", "package.json"].filter(p => topEntries.has(p));
    if (!wanted.includes("src") || !wanted.includes("tsconfig.json")) {
        throw new Error(`Git ref "${gitRef}" is missing required "src" or "tsconfig.json"`);
    }
    execFileSync("git", ["-C", REPO_ROOT, "archive", "--format=tar", "-o", tarPath, gitRef, ...wanted], {
        stdio: "pipe"
    });
    execFileSync("tar", ["-xf", tarPath, "-C", tmpDir], {stdio: "pipe"});
    fs.rmSync(tarPath, {force: true});
    return tmpDir;
}

/**
 * Normalizes a navigation path from typedoc-plugin-markdown into a relative
 * segment name inside `dirRel` and tracks nested entries per directory.
 */
function buildMetaFiles(apiDir, navItems) {
    const topMeta = [
        {type: "file", name: "index", label: "Overview"},
        {type: "file", name: "changelog", label: "Changelog"}
    ];

    /** @type {Map<string, any[]>} */
    const dirMetaMap = new Map();

    function ensureDir(dirRel) {
        if (!dirMetaMap.has(dirRel)) {
            dirMetaMap.set(dirRel, []);
        }
        return dirMetaMap.get(dirRel);
    }

    function addNavItem(item, parentDirRel = "") {
        if (item.path) {
            const posixPath = item.path.replace(/\\/g, "/");
            const noExt = posixPath.replace(/\.(md|mdx)$/i, "");
            const parts = noExt.split("/");
            const isIndex = parts[parts.length - 1] === "index";
            const ownDirRel = parts.slice(0, -1).join("/");
            const fileName = parts[parts.length - 1];

            if (item.children && item.children.length > 0 && isIndex) {
                const parentParts = ownDirRel.split("/");
                const dirName = parentParts[parentParts.length - 1];
                const grandParent = parentParts.slice(0, -1).join("/");
                const label = ENTRY_LABEL_MAP.get(ownDirRel) ?? item.title;
                const parentArr = grandParent === "" ? topMeta : ensureDir(grandParent);
                if (!parentArr.some(e => typeof e === "object" && e.name === dirName)) {
                    parentArr.push({
                        type: "dir",
                        name: dirName,
                        label,
                        collapsible: true,
                        collapsed: true
                    });
                }
                const ownArr = ensureDir(ownDirRel);
                ownArr.push({type: "file", name: "index", label: "Overview"});
                for (const child of item.children) {
                    addNavItem(child, ownDirRel);
                }
            } else {
                const arr = ownDirRel === "" ? topMeta : ensureDir(ownDirRel);
                if (!arr.some(e => typeof e === "object" && e.name === fileName)) {
                    arr.push({
                        type: "file",
                        name: fileName,
                        label: item.title
                    });
                }
            }
            return;
        }

        if (item.children && item.children.length > 0) {
            // Group header without its own page (e.g. "Classes", "Interfaces", "Enumerations")
            // Check if all children live under a shared folder like `stores/classes/...`
            const firstChildPath = findFirstPath(item);
            if (firstChildPath) {
                const childParts = firstChildPath
                    .replace(/\\/g, "/")
                    .replace(/\.(md|mdx)$/i, "")
                    .split("/");
                const childDir = childParts.slice(0, -1).join("/");
                if (childDir && childDir !== parentDirRel && childDir.startsWith(parentDirRel ? parentDirRel + "/" : "")) {
                    const relSub = parentDirRel ? childDir.slice(parentDirRel.length + 1) : childDir;
                    if (!relSub.includes("/")) {
                        const parentArr = parentDirRel === "" ? topMeta : ensureDir(parentDirRel);
                        if (!parentArr.some(e => typeof e === "object" && e.name === relSub)) {
                            parentArr.push({
                                type: "dir",
                                name: relSub,
                                label: item.title,
                                collapsible: true,
                                collapsed: true
                            });
                        }
                        for (const child of item.children) {
                            addNavItem(child, childDir);
                        }
                        return;
                    }
                }
            }
            const targetArr = parentDirRel === "" ? topMeta : ensureDir(parentDirRel);
            targetArr.push({type: "section-header", label: item.title});
            for (const child of item.children) {
                addNavItem(child, parentDirRel);
            }
        }
    }

    function findFirstPath(item) {
        if (item.path) return item.path;
        if (item.children) {
            for (const c of item.children) {
                const p = findFirstPath(c);
                if (p) return p;
            }
        }
        return null;
    }

    for (const item of navItems) {
        addNavItem(item, "");
    }

    // Write the top-level and collected subdirectory `_meta.json` sidebar files.
    fs.writeFileSync(path.join(apiDir, "_meta.json"), JSON.stringify(topMeta, null, 2) + "\n", "utf8");
    for (const [dirRel, items] of dirMetaMap.entries()) {
        const fullDir = path.join(apiDir, dirRel);
        if (fs.existsSync(fullDir)) {
            fs.writeFileSync(path.join(fullDir, "_meta.json"), JSON.stringify(items, null, 2) + "\n", "utf8");
        }
    }
}

function writeOverviewAndChangelog(apiDir, projectRoot) {
    const has = slug => fs.existsSync(path.join(apiDir, slug, "index.md"));
    const lines = ["# API Overview", "", "## Table of Contents", ""];

    if (has("components")) {
        lines.push("- [Components](./components/index.md)");
        if (has("components/Dialogs")) {
            lines.push("  - [Components - Dialogs](./components/Dialogs/index.md)");
        }
        if (has("components/Shared")) {
            lines.push("  - [Components - Shared](./components/Shared/index.md)");
        }
    }
    for (const ep of ENTRY_POINTS) {
        if (!ep.slug.startsWith("components") && has(ep.slug)) {
            lines.push(`- [${ep.label}](./${ep.slug}/index.md)`);
        }
    }

    const changelogSrc = path.join(projectRoot, "CHANGELOG.md");
    if (fs.existsSync(changelogSrc)) {
        const raw = fs.readFileSync(changelogSrc, "utf8");
        fs.writeFileSync(path.join(apiDir, "changelog.md"), raw, "utf8");
        lines.push("- [Changelog](./changelog.md)");
    }

    fs.writeFileSync(path.join(apiDir, "index.md"), lines.join("\n") + "\n", "utf8");
}

async function generateVersion({version, gitRef = null, fromJson = null, ifMissing = false}) {
    const outDir = path.join(DOCS_WEBSITE_DIR, "docs", version, "api");
    if (ifMissing && fs.existsSync(path.join(outDir, "index.md"))) {
        return;
    }

    const startMs = Date.now();
    const navJsonPath = path.join(os.tmpdir(), `rspress-typedoc-nav-${version}.json`);

    let tempSrcDir = null;
    const projectRoot = gitRef ? (tempSrcDir = extractGitRef(gitRef)) : REPO_ROOT;

    try {
        // Clear previous generated API output
        fs.rmSync(outDir, {recursive: true, force: true});
        fs.mkdirSync(outDir, {recursive: true});

        const entryPoints = ENTRY_POINTS.map(ep => path.join(projectRoot, ep.path)).filter(p => fs.existsSync(p));
        const tsconfigPath = path.join(projectRoot, "tsconfig.json");

        const typedocConfig = {
            plugin: ["typedoc-plugin-markdown"],
            tsconfig: tsconfigPath,
            entryPoints,
            entryPointStrategy: "resolve",
            out: outDir,
            skipErrorChecking: true,
            excludeExternals: true,
            excludeInternal: true,
            excludePrivate: true,
            excludeProtected: true,
            readme: "none",
            entryFileName: "index",
            membersWithOwnFile: ["Class", "Interface", "Enum"],
            useCodeBlocks: true,
            sanitizeComments: true,
            hideBreadcrumbs: true,
            hidePageHeader: true,
            navigationJson: navJsonPath,
            logLevel: "Warn"
        };

        const app = await Application.bootstrapWithPlugins(typedocConfig, [new TSConfigReader(), new TypeDocReader()]);

        let project;
        if (fromJson) {
            const json = JSON.parse(fs.readFileSync(fromJson, "utf8"));
            project = app.deserializer.reviveProject(json, "carta-frontend");
        } else {
            project = await app.convert();
        }

        if (!project) {
            throw new Error(`TypeDoc returned no project for version ${version}`);
        }

        await app.generateOutputs(project);

        // typedoc-plugin-markdown writes an index.md at outDir root when multiple entryPoints exist;
        // overwrite it with our clean overview TOC and copy CHANGELOG.md.
        writeOverviewAndChangelog(outDir, projectRoot);

        if (fs.existsSync(navJsonPath)) {
            const navItems = JSON.parse(fs.readFileSync(navJsonPath, "utf8"));
            buildMetaFiles(outDir, navItems);
        }

        const elapsed = ((Date.now() - startMs) / 1000).toFixed(2);
        console.log(`[generate-api] Generated ${version} in ${elapsed}s -> ${path.relative(DOCS_WEBSITE_DIR, outDir)}`);
    } finally {
        fs.rmSync(navJsonPath, {force: true});
        if (tempSrcDir) {
            fs.rmSync(tempSrcDir, {recursive: true, force: true});
        }
    }
}

async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (args.all) {
        const versionsPath = path.join(DOCS_WEBSITE_DIR, "versions.json");
        const versions = JSON.parse(fs.readFileSync(versionsPath, "utf8"));
        await generateVersion({version: "next", ifMissing: args.ifMissing});
        for (const v of versions) {
            await generateVersion({version: v, gitRef: `v${v}`, ifMissing: args.ifMissing});
        }
    } else {
        await generateVersion(args);
    }
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
