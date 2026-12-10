#!/usr/bin/env node
/**
 * Removes a docs/API version, undoing `npm run versioning -- <version>`.
 * Deletes `docs/<version>/` and removes the entry from `versions.json`.
 *
 * Usage:  node scripts/docs-unversion.js <version>
 *         npm run unversioning -- <version>
 */

import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DOCS_WEBSITE_DIR = path.resolve(import.meta.dirname, "..");

const version = process.argv[2];
if (!version) {
    console.error("Usage: node scripts/docs-unversion.js <version>");
    process.exit(1);
}
if (version === "next") {
    console.error('Error: Cannot remove the "next" development version.');
    process.exit(1);
}
if (version === "public" || version === "." || version === ".." || path.basename(version) !== version) {
    console.error(`Error: Invalid docs version "${version}".`);
    process.exit(1);
}

const versionsFile = path.join(DOCS_WEBSITE_DIR, "versions.json");
const versions = JSON.parse(fs.readFileSync(versionsFile, "utf8"));
if (!versions.includes(version)) {
    console.error(`Error: Version "${version}" not found in versions.json.`);
    process.exit(1);
}

const versionDir = path.join(DOCS_WEBSITE_DIR, "docs", version);
if (fs.existsSync(versionDir)) {
    fs.rmSync(versionDir, {recursive: true, force: true});
    console.log(`[unversioning] Removed ${path.relative(DOCS_WEBSITE_DIR, versionDir)}`);
} else {
    console.warn(`[unversioning] Not found: ${path.relative(DOCS_WEBSITE_DIR, versionDir)}`);
}

const filtered = versions.filter(v => v !== version);
fs.writeFileSync(versionsFile, JSON.stringify(filtered, null, 2) + "\n", "utf8");
const prettierBin = path.join(DOCS_WEBSITE_DIR, "node_modules", ".bin", "prettier");
if (fs.existsSync(prettierBin)) {
    execFileSync(prettierBin, ["--write", versionsFile], {stdio: "ignore"});
}
console.log(`[unversioning] Removed "${version}" from versions.json`);

console.log("[unversioning] Done.");
