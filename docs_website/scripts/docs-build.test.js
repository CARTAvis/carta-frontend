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
        ["api/utilities/function/add2D", "api/utilities/#add2d"]
    ];
    for (const [legacy, destination] of examples) {
        assert.equal(readPage(legacy).match(refresh)?.[1], `/carta-frontend/${destination}`);
    }

    const script = readPage("api/stores/class/AppStore").match(/<script>(.*?)<\/script>/)[1];
    const location = {
        search: "?from=bookmark",
        hash: "#openfile",
        replace(url) {
            assert.equal(url, "/carta-frontend/api/stores/classes/AppStore?from=bookmark#openfile");
        }
    };
    runInNewContext(script, {location});
});

test("every published legacy URL resolves to a built page", () => {
    const routes = fs.readFileSync(new URL("./legacy-routes.txt", import.meta.url), "utf8").split(/\r?\n/);
    for (const route of routes) {
        if (!route || route.startsWith("#")) {
            continue;
        }
        const redirect = readPage(route).match(refresh)?.[1];
        if (redirect) {
            const target = new URL(redirect, site).href;
            assert.ok(target.startsWith(site), `Redirect leaves the documentation site: ${route}`);
            const targetRoute = target.slice(site.length).split("#")[0];
            assert.doesNotMatch(readPage(targetRoute), refresh, `Unexpected redirect chain for ${route}`);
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
