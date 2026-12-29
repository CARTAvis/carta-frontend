#!/usr/bin/env node
/**
 * Removes a docs/API version, undoing `npm run versioning -- <version>`.
 * Deletes `docs/<version>/` and removes the entry from `versions.json`.
 *
 * Usage:  node scripts/docs-unversion.js <version>
 *         npm run unversioning -- <version>
 */

import fs from "node:fs";
import path from "node:path";
import {assertValidVersion, getDocsWebsiteDir, readVersions, writeVersions} from "./version-utils.js";

const DOCS_WEBSITE_DIR = getDocsWebsiteDir(path.resolve(import.meta.dirname, ".."));

const version = process.argv[2];
assertValidVersion(version, "Usage: node scripts/docs-unversion.js <version>", 'Error: Cannot remove the "next" development version.');

const versions = readVersions(DOCS_WEBSITE_DIR);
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

writeVersions(
    DOCS_WEBSITE_DIR,
    versions.filter(v => v !== version)
);
console.log(`[unversioning] Removed "${version}" from versions.json`);

console.log("[unversioning] Done.");
