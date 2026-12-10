#!/usr/bin/env node
/**
 * Snapshots `docs/next/` into `docs/<version>/`, prepends `<version>` to
 * `versions.json`, and generates API docs for `<version>`.
 *
 * Usage:  node scripts/docs-version.js <version>
 *         npm run versioning -- <version>
 */

import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DOCS_WEBSITE_DIR = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(DOCS_WEBSITE_DIR, "..");

const version = process.argv[2];
if (!version) {
    console.error("Usage: node scripts/docs-version.js <version>");
    process.exit(1);
}
if (version === "next") {
    console.error('Error: "next" is reserved for the development version.');
    process.exit(1);
}

const versionsFile = path.join(DOCS_WEBSITE_DIR, "versions.json");
const versions = JSON.parse(fs.readFileSync(versionsFile, "utf8"));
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

fs.mkdirSync(targetRoot, {recursive: true});
fs.cpSync(path.join(nextRoot, "docs"), path.join(targetRoot, "docs"), {recursive: true});
fs.copyFileSync(path.join(nextRoot, "index.mdx"), path.join(targetRoot, "index.mdx"));
fs.copyFileSync(path.join(nextRoot, "_nav.json"), path.join(targetRoot, "_nav.json"));

const updatedVersions = [version, ...versions];
fs.writeFileSync(versionsFile, JSON.stringify(updatedVersions, null, 2) + "\n", "utf8");
const prettierBin = path.join(DOCS_WEBSITE_DIR, "node_modules", ".bin", "prettier");
if (fs.existsSync(prettierBin)) {
    execFileSync(prettierBin, ["--write", versionsFile], {stdio: "ignore"});
}
console.log(`[versioning] Created docs/${version}/ and updated versions.json`);

const tagName = `v${version}`;
let hasTag = false;
try {
    execFileSync("git", ["-C", REPO_ROOT, "rev-parse", "--verify", "--quiet", `refs/tags/${tagName}`], {stdio: "ignore"});
    hasTag = true;
} catch {
    hasTag = false;
}

const genArgs = [path.join(DOCS_WEBSITE_DIR, "scripts", "generate-api.js"), "--version", version];
if (hasTag) {
    genArgs.push("--git-ref", tagName);
} else {
    console.log(`[versioning] Tag "${tagName}" not found locally; generating API docs from working tree.`);
}
execFileSync(process.execPath, genArgs, {stdio: "inherit"});
