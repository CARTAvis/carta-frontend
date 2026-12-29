import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {test} from "node:test";
import {runInNewContext} from "node:vm";
import {getApiNotFoundHref, getLegacyApiHref} from "../theme/notFoundHref.js";

const buildDir = path.resolve(import.meta.dirname, "../doc_build");
const site = "https://cartavis.org/carta-frontend/";
const refresh = /<meta http-equiv="refresh" content="0; url=([^"]+)">/;
const versions = JSON.parse(fs.readFileSync(new URL("../versions.json", import.meta.url), "utf8"));
const defaultVersion = versions[0];
const nonDefaultVersions = [...versions.slice(1), "next"];

function readPage(route) {
    const pathname = path.join(buildDir, route);
    const candidates = route.endsWith("/") ? [path.join(pathname, "index.html")] : [`${pathname}.html`, path.join(pathname, "index.html")];
    const file = candidates.find(candidate => fs.existsSync(candidate));
    assert.ok(file, `Missing documentation page: ${route}`);
    return fs.readFileSync(file, "utf8");
}

function createVersionFixture(t, prefix, initialVersions) {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
    t.after(() => fs.rmSync(fixture, {recursive: true, force: true}));
    fs.mkdirSync(path.join(fixture, "docs/next"), {recursive: true});
    fs.writeFileSync(path.join(fixture, "versions.json"), JSON.stringify(initialVersions));
    return fixture;
}

test("legacy docs and version root links redirect to the corresponding pages", () => {
    const examples = [
        ["docs/category/code-snippet-tutorial", "docs/code-snippet-tutorial/"],
        ["docs/category/contributing", "docs/contributing/"]
    ];
    for (const version of nonDefaultVersions) {
        examples.push(
            [`docs/${version}/`, `${version}/docs/`],
            [`docs/${version}/category/code-snippet-tutorial`, `${version}/docs/code-snippet-tutorial/`],
            [`docs/${version}/code-snippet-tutorial/quick-start`, `${version}/docs/code-snippet-tutorial/quick-start`],
            [`docs/${version}/contributing/developer-tips`, `${version}/docs/contributing/developer-tips`],
            [`api/${version}`, `${version}/api/`]
        );
    }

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
    const fixture = createVersionFixture(t, "carta-docs-unversion-", [defaultVersion, "5.1.0-beta.1"]);
    const script = path.resolve(import.meta.dirname, "docs-unversion.js");
    const versionsFile = path.join(fixture, "versions.json");

    const unversion = version =>
        spawnSync(process.execPath, [script, version], {
            encoding: "utf8",
            env: {...process.env, CARTA_DOCS_DIR: fixture}
        });
    for (const version of ["next", "public", "4.0.0"]) {
        const asset = path.join(fixture, "docs", version, "asset.txt");
        fs.mkdirSync(path.dirname(asset), {recursive: true});
        fs.writeFileSync(asset, "keep");
        assert.notEqual(unversion(version).status, 0, `Rejected version: ${version}`);
        assert.ok(fs.existsSync(asset), `Shared or unregistered directory was removed: ${version}`);
        assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), [defaultVersion, "5.1.0-beta.1"]);
    }

    const releaseDir = path.join(fixture, "docs", "5.1.0-beta.1");
    fs.mkdirSync(releaseDir);
    const result = unversion("5.1.0-beta.1");
    assert.equal(result.status, 0, result.stderr);
    assert.ok(!fs.existsSync(releaseDir));
    assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), [defaultVersion]);
});

test("versioning rejects reserved or path-traversal version names", t => {
    const fixture = createVersionFixture(t, "carta-docs-version-", [defaultVersion]);
    const script = path.resolve(import.meta.dirname, "docs-version.js");
    const versionsFile = path.join(fixture, "versions.json");

    for (const version of ["next", "public", ".", "..", "../escape"]) {
        const result = spawnSync(process.execPath, [script, version, "--allow-untagged"], {
            encoding: "utf8",
            env: {...process.env, CARTA_DOCS_DIR: fixture}
        });
        assert.notEqual(result.status, 0, `Rejected version: ${version}`);
        assert.deepEqual(JSON.parse(fs.readFileSync(versionsFile, "utf8")), [defaultVersion]);
        assert.ok(!fs.existsSync(path.join(fixture, "docs", "public")));
        assert.ok(!fs.existsSync(path.join(fixture, "escape")));
    }
});

test("API 404 Take me home target resolves to the active version API Overview", () => {
    const allVersions = [...versions, "next"];
    const baseOpts = {defaultVersion, versions: allVersions, lang: "", defaultLang: ""};

    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/api/stores/classes/Missing", version: defaultVersion}), "/api/");
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: `/${defaultVersion}/api/stores/classes/Missing`, version: defaultVersion}), "/api/");
    for (const version of nonDefaultVersions) {
        assert.equal(getApiNotFoundHref({...baseOpts, pathname: `/${version}/api/stores/classes/Missing`, version}), `/${version}/api/`);
        assert.equal(getApiNotFoundHref({...baseOpts, pathname: `/api/${version}/stores/class/AppStore`, version}), `/${version}/api/`);
    }

    for (const pathname of ["/docs/nonexistent", "/docs/api/something", `/${nonDefaultVersions[0]}/docs/nonexistent`, "/404"]) {
        assert.equal(getApiNotFoundHref({...baseOpts, pathname, version: defaultVersion}), null);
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

test("API 404 helpers read the version from the path and ignore the site base", () => {
    const allVersions = [...versions, "next"];
    const baseOpts = {defaultVersion, versions: allVersions, lang: "", defaultLang: ""};
    const other = nonDefaultVersions[0];

    // The 404 route may not know its version; the path does.
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: `/${other}/api/stores/classes/Missing`, version: undefined}), `/${other}/api/`);
    assert.equal(getApiNotFoundHref({...baseOpts, pathname: "/api/stores/classes/Missing", version: undefined}), "/api/");
    // A path that still carries the base is handled the same way.
    assert.equal(getApiNotFoundHref({...baseOpts, base: "/carta-frontend/", pathname: `/carta-frontend/${other}/api/nope`}), `/${other}/api/`);
    assert.equal(getApiNotFoundHref({...baseOpts, base: "/carta-frontend/", pathname: "/carta-frontend/docs/nope"}), null);
});

test("Old Docusaurus API deep links map to the pages that replaced them", () => {
    const allVersions = [...versions, "next"];
    const baseOpts = {defaultVersion, versions: allVersions, lang: "", defaultLang: ""};
    const legacy = pathname => getLegacyApiHref({...baseOpts, pathname});

    assert.equal(legacy("/api/stores/class/AppStore"), "/api/stores/classes/AppStore");
    assert.equal(legacy("/api/stores/interface/AppStoreProps/"), "/api/stores/interfaces/AppStoreProps");
    assert.equal(legacy("/api/enums/enum/RegionType"), "/api/enums/enumerations/RegionType");
    assert.equal(legacy("/api/components/Dialogs/class/AboutDialogComponent"), "/api/components/Dialogs/classes/AboutDialogComponent");
    assert.equal(legacy("/api/utilities/variable/COLOR_MAPS_ALL"), "/api/utilities/#color_maps_all");
    assert.equal(legacy(`/api/${defaultVersion}/stores/class/AppStore`), "/api/stores/classes/AppStore");
    for (const version of nonDefaultVersions) {
        assert.equal(legacy(`/api/${version}/stores/class/AppStore`), `/${version}/api/stores/classes/AppStore`);
    }

    // Old anchors kept the member's case; Rspress heading ids are lowercase.
    const legacyWithHash = (pathname, hash) => getLegacyApiHref({...baseOpts, pathname, hash});
    assert.equal(legacyWithHash("/api/stores/class/AppStore", "#openFile"), "/api/stores/classes/AppStore#openfile");
    assert.equal(legacyWithHash(`/api/${nonDefaultVersions[0]}/stores/class/AppStore`, "#openFile"), `/${nonDefaultVersions[0]}/api/stores/classes/AppStore#openfile`);
    assert.equal(legacyWithHash("/api/stores/class/AppStore", "#%E2%80%8Bbad%"), "/api/stores/classes/AppStore#%e2%80%8bbad%");
    assert.equal(legacyWithHash("/api/stores/class/AppStore", ""), "/api/stores/classes/AppStore");

    // Other pages of a version other than the default moved from /api/<version>/ to /<version>/api/.
    for (const version of nonDefaultVersions) {
        assert.equal(legacy(`/api/${version}/stores`), `/${version}/api/stores/`);
        assert.equal(legacy(`/api/${version}/components/Dialogs/`), `/${version}/api/components/Dialogs/`);
        assert.equal(legacy(`/api/${version}/changelog`), `/${version}/api/changelog`);
        assert.equal(legacyWithHash(`/api/${version}/changelog`, "#Fixed"), `/${version}/api/changelog#fixed`);
    }

    // New-layout paths, API roots, prototype keys and non-API paths are not old deep links.
    for (const pathname of [
        "/api/stores/classes/Missing",
        `/${nonDefaultVersions[0]}/api/stores/class/AppStore`,
        "/api/",
        "/api/stores",
        "/api/stores/toString/x",
        "/api/class/AppStore",
        "/api/stores/class/AppStore/extra",
        "/docs/stores/class/AppStore"
    ]) {
        assert.equal(legacy(pathname), null, pathname);
    }
});

test("generate-api builds a released version from its tag unless told otherwise", () => {
    const script = path.join(import.meta.dirname, "generate-api.js");
    const run = (...args) => spawnSync(process.execPath, [script, ...args], {encoding: "utf8"});

    const missingTag = run("--version", "0.0.0-no-such-version");
    assert.notEqual(missingTag.status, 0);
    assert.match(missingTag.stderr, /Git ref "v0\.0\.0-no-such-version" not found/);
    assert.ok(!fs.existsSync(path.join(import.meta.dirname, "../docs/0.0.0-no-such-version")));

    const conflicting = run("--version", "0.0.0-no-such-version", "--git-ref", "v1", "--working-tree");
    assert.notEqual(conflicting.status, 0);
    assert.match(conflicting.stderr, /cannot be used together/);
});
