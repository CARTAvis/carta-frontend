#!/usr/bin/env node
/**
 * Snapshots `docs/next/` into `docs/<version>/`, generates API docs for `<version>`,
 * and prepends `<version>` to `versions.json`.
 *
 * Usage:  node scripts/docs-version.js <version> [--allow-untagged]
 *         npm run versioning -- <version>
 */

import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {assertValidVersion, getDocsWebsiteDir, readVersions, writeVersions} from "./version-utils.js";

const DOCS_WEBSITE_DIR = getDocsWebsiteDir(path.resolve(import.meta.dirname, ".."));
const REPO_ROOT = path.resolve(import.meta.dirname, "../..");

const args = process.argv.slice(2);
const allowUntagged = args.includes("--allow-untagged");
const version = args.find(a => !a.startsWith("-"));

assertValidVersion(version, "Usage: node scripts/docs-version.js <version> [--allow-untagged]", 'Error: "next" is reserved for the development version.');

const versions = readVersions(DOCS_WEBSITE_DIR);
if (versions.includes(version)) {
    console.error(`Error: Version "${version}" already exists in versions.json.`);
    process.exit(1);
}

const nextRoot = path.join(DOCS_WEBSITE_DIR, "docs", "next");
const targetRoot = path.join(DOCS_WEBSITE_DIR, "docs", version);
if (fs.existsSync(targetRoot)) {
    console.error(`Error: Directory already exists: ${path.relative(DOCS_WEBSITE_DIR, targetRoot)}`);
    process.exit(1);
}

const tagName = `v${version}`;
let hasTag = false;
try {
    execFileSync("git", ["-C", REPO_ROOT, "rev-parse", "--verify", "--quiet", `refs/tags/${tagName}`], {stdio: "ignore"});
    hasTag = true;
} catch {
    hasTag = false;
}

if (!hasTag && !allowUntagged) {
    console.error(`Error: Git tag "${tagName}" does not exist locally.`);
    console.error(`CI runs "npm run generate-all-api", which requires "${tagName}" to exist on origin.`);
    console.error(`Create the tag first, or pass --allow-untagged for local testing.`);
    process.exit(1);
}

try {
    fs.mkdirSync(targetRoot, {recursive: true});
    fs.cpSync(path.join(nextRoot, "docs"), path.join(targetRoot, "docs"), {recursive: true});
    fs.copyFileSync(path.join(nextRoot, "index.mdx"), path.join(targetRoot, "index.mdx"));
    fs.copyFileSync(path.join(nextRoot, "_nav.json"), path.join(targetRoot, "_nav.json"));

    const genArgs = [path.join(import.meta.dirname, "generate-api.js"), "--version", version];
    if (hasTag) {
        genArgs.push("--git-ref", tagName);
    } else {
        console.warn(`[versioning] Warning: Tag "${tagName}" not found; generating API docs from working tree. CI will fail until "${tagName}" is pushed.`);
        genArgs.push("--working-tree");
    }
    execFileSync(process.execPath, genArgs, {stdio: "inherit"});

    writeVersions(DOCS_WEBSITE_DIR, [version, ...versions]);
    console.log(`[versioning] Created docs/${version}/ and updated versions.json`);
} catch (err) {
    fs.rmSync(targetRoot, {recursive: true, force: true});
    throw err;
}
