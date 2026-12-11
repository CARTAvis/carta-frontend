import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {test} from "node:test";
import {runInNewContext} from "node:vm";
import {getApiNotFoundHref} from "../components/notFoundHref.js";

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

test("legacy docs and version root links redirect to the corresponding pages", () => {
    const examples = [
        ["docs/category/code-snippet-tutorial", "docs/code-snippet-tutorial/"],
        ["docs/category/contributing", "docs/contributing/"],
        ["docs/5.1.0/", "5.1.0/docs/"],
        ["docs/5.1.0/category/code-snippet-tutorial", "5.1.0/docs/code-snippet-tutorial/"],
        ["docs/5.1.0/code-snippet-tutorial/quick-start", "5.1.0/docs/code-snippet-tutorial/quick-start"],
        ["docs/next/", "next/docs/"],
        ["docs/next/contributing/developer-tips", "next/docs/contributing/developer-tips"],
        ["api/5.1.0", "5.1.0/api/"],
        ["api/next", "next/api/"]
    ];
    for (const [legacy, destination] of examples) {
        const redirect = readPage(legacy).match(refresh)?.[1];
        assert.equal(redirect, `/carta-frontend/${destination}`);
        const target = new URL(redirect, site).href;
        assert.ok(target.startsWith(site), `Redirect leaves the documentation site: ${legacy}`);
        const targetHtml = readPage(target.slice(site.length));
        assert.doesNotMatch(targetHtml, refresh, `Unexpected redirect chain for ${legacy}`);
    }

    const redirectHtml = readPage("docs/category/code-snippet-tutorial");
    assert.match(redirectHtml, /<link rel="canonical" href="https:\/\/cartavis\.org\/carta-frontend\/docs\/code-snippet-tutorial\/">/);
    const script = redirectHtml.match(/<script>(.*?)<\/script>/)[1];
    let replaced;
    const location = {
        search: "?from=bookmark",
        hash: "#quick-start",
        replace(url) {
            replaced = url;
        }
    };
    runInNewContext(script, {location});
    assert.equal(replaced, "/carta-frontend/docs/code-snippet-tutorial/?from=bookmark#quick-start");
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

test("API 404 Take me home target resolves to the active version API Overview", () => {
    const versions = ["6.0.0", "5.1.0", "next"];
    const baseOpts = {defaultVersion: "6.0.0", versions, lang: "", defaultLang: ""};

    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/api/stores/classes/Missing", version: "6.0.0"}), "/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/6.0.0/api/stores/classes/Missing", version: "6.0.0"}), "/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/5.1.0/api/stores/classes/Missing", version: "5.1.0"}), "/5.1.0/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/next/api/stores/classes/Missing", version: "next"}), "/next/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/api/5.1.0/stores/class/AppStore", version: "5.1.0"}), "/5.1.0/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/api/next/stores/class/AppStore", version: "next"}), "/next/api/");

    for (const pathname of ["/docs/nonexistent", "/docs/api/something", "/5.1.0/docs/nonexistent", "/404"]) {
        assert.equal(getApiNotFoundHref({...baseOpts, pathname, version: "6.0.0"}), null);
    }

    const cssDir = path.join(buildDir, "static/css");
    const css = fs
        .readdirSync(cssDir)
        .filter(f => f.endsWith(".css"))
        .map(f => fs.readFileSync(path.join(cssDir, f), "utf8"))
        .join("\n");
    assert.ok(css.includes(".rp-not-found"), "Built CSS must include .rp-not-found styles");

    const jsDir = path.join(buildDir, "static/js");
    const js = fs
        .readdirSync(jsDir)
        .filter(f => f.endsWith(".js"))
        .map(f => fs.readFileSync(path.join(jsDir, f), "utf8"))
        .join("\n");
    assert.ok(js.includes("go to API overview"), "Built JS must include the API 404 NotFoundLayout override");
});
