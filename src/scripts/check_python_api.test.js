const FS = require("fs");
const OS = require("os");
const PATH = require("path");
const {spawnSync: SpawnSync} = require("child_process");

// @ts-expect-error The CLI checker is intentionally outside the frontend rootDir.
const CHECKER = require("../../scripts/check_python_api");

const SCRIPT = PATH.resolve(__dirname, "../../scripts/check_python_api.js");

function manifest(apis) {
    return {apis};
}

function runChecker(value) {
    const directory = FS.mkdtempSync(PATH.join(OS.tmpdir(), "carta-python-api-check-"));
    const manifestPath = PATH.join(directory, "manifest.json");
    FS.writeFileSync(manifestPath, JSON.stringify(value));
    try {
        return SpawnSync(process.execPath, [SCRIPT, "--manifest", manifestPath], {encoding: "utf8"});
    } finally {
        FS.rmSync(directory, {recursive: true, force: true});
    }
}

describe("check_python_api", () => {
    let typeInfo;

    beforeAll(() => {
        typeInfo = CHECKER.createTypeChecker();
    });

    test("expands scalar, list, and map return paths", () => {
        const results = CHECKER.checkManifest(
            manifest([
                {
                    kind: "action",
                    path: "appendFile",
                    return_path: "frameInfo.fileId",
                    runtime_types: ["AppStore"]
                },
                {
                    kind: "action",
                    path: "backendService.getFileList",
                    return_path: ["files[*].name", "directory"],
                    runtime_types: ["BackendService"]
                },
                {
                    kind: "action",
                    path: "apiService.getSnippets",
                    return_path: {snippetCode: "code"},
                    runtime_types: ["ApiService"]
                }
            ]),
            typeInfo
        );

        expect(results).toHaveLength(3);
        expect(results.every(result => result.found)).toBe(true);
    });

    test("rejects a missing response path", () => {
        const [result] = CHECKER.checkManifest(
            manifest([
                {
                    kind: "action",
                    path: "appendFile",
                    return_path: "frameInfo.missing",
                    runtime_types: ["AppStore"]
                }
            ]),
            typeInfo
        );

        expect(result).toMatchObject({found: false, missing: "appendFile -> frameInfo.missing"});
        expect(result.reason).toContain("missing response path");
    });

    test("rejects an unknown runtime type instead of accepting the unfiltered path", () => {
        const [result] = CHECKER.checkManifest(
            manifest([
                {
                    kind: "action",
                    path: "backendService.getFileList",
                    runtime_types: ["TypoRuntimeType"]
                }
            ]),
            typeInfo
        );

        expect(result).toMatchObject({found: false, reason: "runtime type not found: TypoRuntimeType"});
    });

    test("skips legacy compatibility entries", () => {
        const [result] = CHECKER.checkManifest(manifest([{compatibility: "legacy", kind: "action", path: "removedApi"}]), typeInfo);

        expect(result).toMatchObject({skipped: true, skip_reason: "legacy compatibility entry"});
    });

    test("lists the paths of a list or dict with stable labels", () => {
        expect(CHECKER.returnPathEntries(["value", "other.value?"])).toEqual([
            {path: "value", label: "return_path[0]", isOptional: false},
            {path: "other.value", label: "return_path[1]", isOptional: true}
        ]);
        expect(CHECKER.returnPathEntries({first: "nested.value"})).toEqual([{path: "nested.value", label: "return_path.first", isOptional: false}]);
    });

    test.each([
        [["value", {first: ["nested.value"]}], "return_path[1] must be a string path"],
        [{id: ["frameInfo.fileId?"]}, "return_path.id must be a string path"]
    ])("rejects a nested return path %j, as the frontend does", (returnPath, message) => {
        expect(() => CHECKER.returnPathEntries(returnPath)).toThrow(message);
    });

    test("checks a list or dict path without its optional marker, and keeps a plain string path literal", () => {
        const results = CHECKER.checkManifest(
            manifest([
                {kind: "action", path: "appendFile", return_path: ["frameInfo.fileId?"], runtime_types: ["AppStore"]},
                {kind: "action", path: "appendFile", return_path: {id: "frameInfo.missing?"}, runtime_types: ["AppStore"]},
                {kind: "action", path: "appendFile", return_path: "frameInfo.fileId?", runtime_types: ["AppStore"]}
            ]),
            typeInfo
        );

        expect(results.map(result => result.found)).toEqual([true, false, false]);
        expect(results[1]).toMatchObject({missing: "appendFile -> frameInfo.missing"});
        expect(results[2]).toMatchObject({missing: "appendFile -> frameInfo.fileId?"});
    });

    test.each([
        [[""], "return_path[0] must not contain an empty path"],
        [{id: ""}, "return_path.id must not contain an empty path"],
        [["?"], "return_path[0] must not contain an empty path"],
        [{id: "frameInfo.fileId??"}, 'return_path.id may have "?" only once, at the end'],
        [{id: "frameInfo?.fileId?"}, 'return_path.id may have "?" only once, at the end']
    ])("rejects the optional marker in %j", (returnPath, message) => {
        expect(() => CHECKER.returnPathEntries(returnPath)).toThrow(message);
    });

    test("accepts an optional path that exists on one type of the response, and refuses a required one", () => {
        const results = CHECKER.checkManifest(
            manifest([
                {kind: "action", path: "imageViewConfigStore.getImage", return_path: {id: "store.frameInfo.fileId?"}, runtime_types: ["ImageViewConfigStore"]},
                {kind: "action", path: "imageViewConfigStore.getImage", return_path: {id: "store.frameInfo.fileId"}, runtime_types: ["ImageViewConfigStore"]},
                {kind: "action", path: "imageViewConfigStore.getImage", return_path: {id: "store.missing?"}, runtime_types: ["ImageViewConfigStore"]}
            ]),
            typeInfo
        );

        expect(results.map(result => result.found)).toEqual([true, false, false]);
        expect(results[2]).toMatchObject({missing: "imageViewConfigStore.getImage -> store.missing"});
    });

    test("checks the paths of the AppStore macro against the AppStore type", () => {
        const results = CHECKER.checkManifest(
            manifest([
                {kind: "parameter", path: "@app", return_path: {fileId: "activeFrame.frameInfo.fileId?", missing: "activeFrame.missing?"}},
                {kind: "parameter", path: "@app", return_path: "activeFrame"},
                {kind: "parameter", path: "@app"}
            ]),
            typeInfo
        );

        expect(results[0]).toMatchObject({found: false, missing: "@app -> activeFrame.missing"});
        expect(results[1]).toMatchObject({found: false, reason: "the AppStore macro needs a list or dict return_path"});
        expect(results[2]).toMatchObject({found: false, reason: "the AppStore macro needs a list or dict return_path"});

        const [valid] = CHECKER.checkManifest(manifest([{kind: "parameter", path: "@app", return_path: {fileId: "activeFrame.frameInfo.fileId?"}}]), typeInfo);
        expect(valid.found).toBe(true);
    });

    test("runs successfully as a CLI", () => {
        const result = runChecker(
            manifest([
                {
                    kind: "action",
                    path: "appendFile",
                    return_path: "frameInfo.fileId",
                    runtime_types: ["AppStore"]
                }
            ])
        );

        expect(result.status).toBe(0);
        expect(result.stdout).toContain("1 present, 0 missing");
    });
});
