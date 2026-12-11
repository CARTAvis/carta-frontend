import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {test} from "node:test";
import {runInNewContext} from "node:vm";

const buildDir = path.resolve(import.meta.dirname, "../doc_build");
const site = "https://cartavis.org/carta-frontend/";
const refresh = /<meta http-equiv="refresh" content="0; url=([^"]+)">/;

function readPage(route) {
    const pathname = path.join(buildDir, route);
    const candidates = route.endsWith("/") ? [path.join(pathname, "index.html")] : [`${pathname}.html`, path.join(pathname, "index.html")];
    const file = candidates.find(candidate => fs.existsSync(candidate));
    assert.ok(file, `Missing documentation page: ${route}`);
    return fs.readFileSync(file, "utf8");
}

test("legacy tutorial and API links redirect to the corresponding pages", () => {
    const examples = [
        ["docs/category/code-snippet-tutorial", "docs/code-snippet-tutorial/"],
        ["docs/5.1.0/code-snippet-tutorial/quick-start", "5.1.0/docs/code-snippet-tutorial/quick-start"],
        ["docs/next/contributing/developer-tips", "next/docs/contributing/developer-tips"],
        ["api/5.1.0/", "5.1.0/api/"],
        ["api/next/stores/class/AppStore", "next/api/stores/classes/AppStore"],
        ["api/stores/class/AppStore", "api/stores/classes/AppStore"],
        ["api/utilities/function/add2D", "api/utilities/#add2d"],
        ["api/utilities/function/histogram", "api/utilities/#histogram-1"],
        ["api/5.1.0/utilities/function/histogram", "5.1.0/api/utilities/#histogram-1"],
        ["api/next/utilities/function/histogram", "next/api/utilities/#histogram-2"]
    ];
    for (const [legacy, destination] of examples) {
        assert.equal(readPage(legacy).match(refresh)?.[1], `/carta-frontend/${destination}`);
    }

    const redirectHtml = readPage("api/stores/class/AppStore");
    assert.match(redirectHtml, /<link rel="canonical" href="https:\/\/cartavis\.org\/carta-frontend\/api\/stores\/classes\/AppStore">/);
    const script = redirectHtml.match(/<script>(.*?)<\/script>/)[1];
    let replaced;
    const location = {
        search: "?from=bookmark",
        hash: "#openfile",
        replace(url) {
            replaced = url;
        }
    };
    runInNewContext(script, {location});
    assert.equal(replaced, "/carta-frontend/api/stores/classes/AppStore?from=bookmark#openfile");
});

test("every published legacy URL resolves to a built page", () => {
    const routes = fs.readFileSync(new URL("./legacy-routes.txt", import.meta.url), "utf8").split(/\r?\n/);
    const bundleCache = new Map();
    for (const route of routes) {
        if (!route || route.startsWith("#")) {
            continue;
        }
        const redirect = readPage(route).match(refresh)?.[1];
        if (redirect) {
            const target = new URL(redirect, site).href;
            assert.ok(target.startsWith(site), `Redirect leaves the documentation site: ${route}`);
            const [targetRoute, fragment] = target.slice(site.length).split("#");
            const targetHtml = readPage(targetRoute);
            assert.doesNotMatch(targetHtml, refresh, `Unexpected redirect chain for ${route}`);
            if (fragment) {
                const escapedFragment = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const preload = targetHtml.match(/<link rel="preload" href="\/carta-frontend\/(static\/js\/async\/route-[^"]+\.js)" as="script">/);
                if (preload) {
                    const chunkPath = preload[1];
                    if (!bundleCache.has(chunkPath)) {
                        bundleCache.set(chunkPath, fs.readFileSync(path.join(buildDir, chunkPath), "utf8"));
                    }
                    assert.match(bundleCache.get(chunkPath), new RegExp(`\\.h3,\\{id:"${escapedFragment}"`), `Missing API anchor #${fragment} for ${route}`);
                } else {
                    assert.match(targetHtml, new RegExp(`id="${escapedFragment}"`), `Missing anchor #${fragment} for ${route}`);
                }
            }
        }
    }
});

test("the sitemap lists absolute URLs on the deployed documentation site", () => {
    const sitemap = fs.readFileSync(path.join(buildDir, "sitemap.xml"), "utf8");
    const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, location]) => location);
    assert.ok(locations.length > 0, "The sitemap must list pages");
    for (const location of locations) {
        assert.ok(location.startsWith(site), `Invalid sitemap URL: ${location}`);
    }
});

test("unversioning only deletes registered release directories", t => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "carta-docs-unversion-"));
    t.after(() => fs.rmSync(fixture, {recursive: true, force: true}));
    fs.writeFileSync(path.join(fixture, "package.json"), '{"type":"module"}');
    const script = path.join(fixture, "scripts/docs-unversion.js");
    fs.mkdirSync(path.dirname(script));
    fs.copyFileSync(new URL("./docs-unversion.js", import.meta.url), script);
    const versionsFile = path.join(fixture, "versions.json");
    const versions = ["6.0.0", "5.1.0-beta.1"];
    fs.writeFileSync(versionsFile, JSON.stringify(versions));

    const unversion = version => spawnSync(process.execPath, [script, version], {encoding: "utf8"});
    for (const version of ["next", "public", "4.0.0"]) {
        const asset = path.join(fixture, "docs", version, "asset.txt");
        fs.mkdirSync(path.dirname(asset), {recursive: true});
        fs.writeFileSync(asset, "keep");
        assert.notEqual(unversion(version).status, 0, `Rejected version: ${version}`);
        assert.ok(fs.existsSync(asset), `Shared or unregistered directory was removed: ${version}`);
        assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), versions);
    }

    const releaseDir = path.join(fixture, "docs", "5.1.0-beta.1");
    fs.mkdirSync(releaseDir);
    const result = unversion("5.1.0-beta.1");
    assert.equal(result.status, 0, result.stderr);
    assert.ok(!fs.existsSync(releaseDir));
    assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), ["6.0.0"]);
});

test("versioning rejects reserved or path-traversal version names", t => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "carta-docs-version-"));
    t.after(() => fs.rmSync(fixture, {recursive: true, force: true}));
    fs.writeFileSync(path.join(fixture, "package.json"), '{"type":"module"}');
    const script = path.join(fixture, "scripts/docs-version.js");
    fs.mkdirSync(path.dirname(script));
    fs.copyFileSync(new URL("./docs-version.js", import.meta.url), script);
    fs.mkdirSync(path.join(fixture, "docs/next"), {recursive: true});
    const versionsFile = path.join(fixture, "versions.json");
    const versions = ["6.0.0"];
    fs.writeFileSync(versionsFile, JSON.stringify(versions));

    for (const version of ["next", "public", ".", "..", "../escape"]) {
        const result = spawnSync(process.execPath, [script, version, "--allow-untagged"], {encoding: "utf8"});
        assert.notEqual(result.status, 0, `Rejected version: ${version}`);
        assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), versions);
        assert.ok(!fs.existsSync(path.join(fixture, "docs", "public")));
        assert.ok(!fs.existsSync(path.join(fixture, "escape")));
    }
});
