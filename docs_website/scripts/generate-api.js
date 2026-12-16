#!/usr/bin/env node
/**
 * Generates TypeDoc Markdown API documentation for Rspress using
 * typedoc + typedoc-plugin-markdown, plus Rspress `_meta.json` sidebars.
 *
 * Usage:
 *   node scripts/generate-api.js                       # generates docs/next/api from working tree
 *   node scripts/generate-api.js --version 6.0.0       # generates docs/6.0.0/api from git tag v6.0.0
 *   node scripts/generate-api.js --version 6.0.0 --git-ref <ref>
 *   node scripts/generate-api.js --version 6.0.0 --working-tree   # untagged local testing only
 *   node scripts/generate-api.js --all                 # generates next + every version in versions.json
 *   node scripts/generate-api.js --all --if-missing    # generates missing api/ directories, and next when src/ changed
 */

import {execFileSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {Application, TSConfigReader, TypeDocReader} from "typedoc";
import {getDocsWebsiteDir, readVersions} from "./version-utils.js";

const DOCS_WEBSITE_DIR = getDocsWebsiteDir(path.resolve(import.meta.dirname, ".."));
const REPO_ROOT = path.resolve(import.meta.dirname, "../..");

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

const ENTRY_LABEL_MAP = new Map(ENTRY_POINTS.map(ep => [ep.slug, ep.label]));

function parseArgs(argv) {
    const args = {version: "next", gitRef: null, workingTree: false, all: false, ifMissing: false};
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
        } else if (arg === "--working-tree") {
            args.workingTree = true;
        }
    }
    if (args.gitRef && args.workingTree) {
        throw new Error("--git-ref and --working-tree cannot be used together");
    }
    // A released version documents its tag, not the working tree, unless asked otherwise.
    if (args.version !== "next" && !args.gitRef && !args.workingTree) {
        args.gitRef = `v${args.version}`;
    }
    return args;
}

/**
 * Extracts a git ref (e.g. tag `v6.0.0`) into a temporary directory via `git archive`
 * so TypeDoc can run cleanly against that version without mutating the worktree.
 */
function extractGitRef(gitRef) {
    let topEntries;
    try {
        topEntries = new Set(
            execFileSync("git", ["-C", REPO_ROOT, "ls-tree", "--name-only", gitRef], {encoding: "utf8", stdio: ["ignore", "pipe", "pipe"]})
                .split(/\r?\n/)
                .filter(Boolean)
        );
    } catch {
        throw new Error(`Git ref "${gitRef}" not found. Fetch the tag (git fetch --tags), pass --git-ref <ref>, or pass --working-tree for local testing.`);
    }
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `carta-api-${gitRef.replace(/[^\w.-]/g, "_")}-`));
    const tarPath = path.join(tmpDir, "src.tar");
    const wanted = ["src", "tsconfig.json", "declarations.d.ts", "CHANGELOG.md", "package.json"].filter(p => topEntries.has(p));
    try {
        if (!wanted.includes("src") || !wanted.includes("tsconfig.json")) {
            throw new Error(`Git ref "${gitRef}" is missing required "src" or "tsconfig.json"`);
        }
        execFileSync("git", ["-C", REPO_ROOT, "archive", "--format=tar", "-o", tarPath, gitRef, ...wanted], {
            stdio: "pipe"
        });
        execFileSync("tar", ["-xf", tarPath, "-C", tmpDir], {stdio: "pipe"});
        fs.rmSync(tarPath, {force: true});
        return tmpDir;
    } catch (err) {
        fs.rmSync(tmpDir, {recursive: true, force: true});
        throw err;
    }
}

function normalizeNavPath(filePath) {
    const parts = filePath
        .replace(/\\/g, "/")
        .replace(/\.(md|mdx)$/i, "")
        .split("/");
    return {
        parts,
        dirRel: parts.slice(0, -1).join("/"),
        fileName: parts[parts.length - 1]
    };
}

function pushUnique(arr, entry) {
    if (!arr.some(e => typeof e === "object" && e.name === entry.name)) {
        arr.push(entry);
    }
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

    const targetArr = dirRel => (dirRel === "" ? topMeta : ensureDir(dirRel));

    function addNavItem(item, parentDirRel = "") {
        if (item.path) {
            const {parts, dirRel: ownDirRel, fileName} = normalizeNavPath(item.path);
            if (item.children?.length > 0 && fileName === "index") {
                const dirName = parts[parts.length - 2];
                const grandParent = parts.slice(0, -2).join("/");
                const label = ENTRY_LABEL_MAP.get(ownDirRel) ?? item.title;
                pushUnique(targetArr(grandParent), {
                    type: "dir",
                    name: dirName,
                    label,
                    collapsible: true,
                    collapsed: true
                });
                ensureDir(ownDirRel).push({type: "file", name: "index", label: "Overview"});
                for (const child of item.children) {
                    addNavItem(child, ownDirRel);
                }
            } else {
                pushUnique(targetArr(ownDirRel), {
                    type: "file",
                    name: fileName,
                    label: item.title
                });
            }
            return;
        }

        if (item.children?.length > 0) {
            // Group header without its own page (e.g. "Classes", "Interfaces", "Enumerations")
            // Check if all children live under a shared folder like `stores/classes/...`
            const firstChildPath = findFirstPath(item);
            if (firstChildPath) {
                const {dirRel: childDir} = normalizeNavPath(firstChildPath);
                if (childDir && childDir !== parentDirRel && childDir.startsWith(parentDirRel ? `${parentDirRel}/` : "")) {
                    const relSub = parentDirRel ? childDir.slice(parentDirRel.length + 1) : childDir;
                    if (!relSub.includes("/")) {
                        pushUnique(targetArr(parentDirRel), {
                            type: "dir",
                            name: relSub,
                            label: item.title,
                            collapsible: true,
                            collapsed: true
                        });
                        for (const child of item.children) {
                            addNavItem(child, childDir);
                        }
                        return;
                    }
                }
            }
            targetArr(parentDirRel).push({type: "section-header", label: item.title});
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

    for (const ep of ENTRY_POINTS) {
        if (has(ep.slug)) {
            const indent = "  ".repeat(ep.slug.split("/").length - 1);
            lines.push(`${indent}- [${ep.label}](./${ep.slug}/index.md)`);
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

/** Latest modification time (ms) of any file under the given paths. */
function latestMtimeMs(paths) {
    let latest = 0;
    const visit = p => {
        let stat;
        try {
            stat = fs.statSync(p);
        } catch {
            return;
        }
        if (stat.isDirectory()) {
            for (const entry of fs.readdirSync(p)) {
                visit(path.join(p, entry));
            }
        } else {
            latest = Math.max(latest, stat.mtimeMs);
        }
    };
    paths.forEach(visit);
    return latest;
}

/**
 * With --if-missing, a tagged version is generated only when its api/ is missing, since its source never changes.
 * `next` follows the working tree, so it is also regenerated when its sources are newer than the generated output.
 */
function isUpToDate(outDir, gitRef) {
    const indexPath = path.join(outDir, "index.md");
    if (!fs.existsSync(indexPath)) {
        return false;
    }
    if (gitRef) {
        return true;
    }
    const sources = ["src", "tsconfig.json", "declarations.d.ts", "CHANGELOG.md"].map(p => path.join(REPO_ROOT, p));
    return latestMtimeMs(sources) <= fs.statSync(indexPath).mtimeMs;
}

async function generateVersion({version, gitRef = null, ifMissing = false}) {
    const outDir = path.join(DOCS_WEBSITE_DIR, "docs", version, "api");
    if (ifMissing && isUpToDate(outDir, gitRef)) {
        return;
    }

    const startMs = Date.now();
    const navJsonPath = path.join(os.tmpdir(), `rspress-typedoc-nav-${version}-${process.pid}.json`);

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

        const project = await app.convert();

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
        const versions = readVersions(DOCS_WEBSITE_DIR);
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
