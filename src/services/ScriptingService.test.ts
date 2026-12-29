import {rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => {
    const undefinedTarget = Object.create({value: undefined});
    return {
        acceptUndefined: (value: unknown) => value === undefined,
        failPlainly: () => {
            throw new Error("It broke");
        },
        failRequest: () => Promise.reject(Object.assign(new Error("Not allowed"), {code: 3})),
        refuseArgument: () => {
            throw Object.assign(new Error("The channel must be from 0 to 3"), {code: 1, reason: "invalid_settings", parameter: "settings.channel"});
        },
        fetchParameter: (value: unknown) => value,
        getObject: () => ({nested: {id: 7}}),
        getResponse: (): any => [],
        getScalar: () => 5,
        noResponse: () => undefined,
        nullResponse: () => null,
        objectResponse: () => ({nested: {value: 42, undefinedValue: undefined}}),
        undefinedTargets: [undefinedTarget]
    };
});

rs.mock("stores", () => ({
    AppStore: {Instance: MOCK_APP_STORE}
}));

import {CARTA} from "carta-protobuf";
import {observable} from "mobx";

import {markAsScriptingMap} from "utilities/scripting/returnPath";

import {APP_STORE_MACRO, ExecutionEntry, ScriptingService} from "./ScriptingService";

const MakeRequest = (action: string, parameters: unknown[] = [], returnPath = ""): CARTA.ScriptingRequest.$Properties => ({
    scriptingRequestId: 1,
    target: "",
    action,
    parameters: JSON.stringify(parameters),
    async: false,
    returnPath
});

describe("ScriptingService", () => {
    const scriptingService = new ScriptingService();

    test("refuses a request after the user has stopped the scripts, and does not run it", async () => {
        const receive = rs.fn(() => {
            throw Object.assign(new Error("The user stopped scripts in CARTA"), {code: CARTA.ErrorCode.ERROR_NO_PERMISSION, reason: "stopped_by_user"});
        });
        const ran = rs.spyOn(MOCK_APP_STORE, "getScalar");
        Object.assign(MOCK_APP_STORE, {scripting: {receive}});
        try {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("getScalar"));
            expect(response).toMatchObject({success: false, message: "The user stopped scripts in CARTA", outcome: {code: CARTA.ErrorCode.ERROR_NO_PERMISSION, reason: "stopped_by_user"}});
            expect(ran).not.toHaveBeenCalled();
        } finally {
            Object.assign(MOCK_APP_STORE, {scripting: undefined});
        }
    });

    test.each([
        ["an unknown function", MakeRequest("missingAction"), "ERROR_INVALID_REQUEST"],
        ["a missing return path", MakeRequest("getObject", [], "missing"), "ERROR_INVALID_REQUEST"],
        ["a return path that cannot be read", MakeRequest("getObject", [], '[""]'), "ERROR_INVALID_REQUEST"],
        ["parameters that are not JSON", {...MakeRequest("getObject"), parameters: "["}, "ERROR_INVALID_REQUEST"],
        ["a failed request", MakeRequest("failRequest"), "ERROR_NO_PERMISSION"],
        ["an error without a code", MakeRequest("failPlainly"), "ERROR_INTERNAL"]
    ])("gives the code of %s in the outcome, and only text in the message", async (_name, request, code) => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        const response = await scriptingService.handleScriptingRequest(request);
        expect(response.success).toBe(false);
        expect(CARTA.ErrorCode[response.outcome?.code ?? 0]).toBe(code);
        expect(response.outcome?.message).toBe(response.message);
        expect(response.message).not.toMatch(/^\[/);
    });

    test("gives the reason of a refusal, and the argument that is wrong", async () => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        expect((await scriptingService.handleScriptingRequest(MakeRequest("refuseArgument"))).outcome).toMatchObject({reason: "invalid_settings", parameter: "settings.channel"});
        expect((await scriptingService.handleScriptingRequest(MakeRequest("missingAction"))).outcome).toMatchObject({reason: "", parameter: ""});
    });

    test("gives an outcome without a code for a call that worked", async () => {
        expect((await scriptingService.handleScriptingRequest(MakeRequest("getScalar"))).outcome).toEqual({});
    });

    beforeEach(() => {
        rs.spyOn(console, "error").mockImplementation(() => undefined);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        [{macroTarget: "", macroVariable: "missingAttribute"}, "missingAttribute"],
        [{macroTarget: "missingAttribute", macroVariable: "nested"}, "missingAttribute.nested"]
    ])("rejects a missing macro target", async (macro, target) => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("fetchParameter", [macro]));

        expect(response).toMatchObject({
            scriptingRequestId: 1,
            success: false,
            message: `Missing macro target: ${target}`
        });
        expect(response.response).toBeUndefined();
    });

    test("preserves an explicit undefined macro", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("acceptUndefined", [{macroTarget: "", macroVariable: "undefined"}]));

        expect(response).toMatchObject({success: true, response: "true"});
    });

    test("expands bare macros without changing dollar signs inside JSON strings", async () => {
        const request = MakeRequest("fetchParameter");
        request.parameters = String.raw`[["escaped \" quote $name", $undefinedTargets.length]]`;

        const response = await scriptingService.handleScriptingRequest(request);

        expect(response).toMatchObject({success: true, response: JSON.stringify(['escaped " quote $name', 1])});
    });

    test("serializes an existing undefined macro target as null", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "undefinedTargets[0]", macroVariable: "value"}]));

        expect(response).toMatchObject({success: true, response: "null"});
    });

    test("rejects a missing response path", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("objectResponse", [], "nested.missing"));

        expect(response).toMatchObject({
            success: false,
            message: "Response path not found: nested.missing"
        });
        expect(response.response).toBeUndefined();
    });

    test("returns an existing response path", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("objectResponse", [], "nested.value"));

        expect(response).toMatchObject({success: true, response: "42"});
    });

    test("treats unmatched brackets as part of a literal return path", async () => {
        MOCK_APP_STORE.getResponse = () => ({profile: {id: 7}, "profile]": 8});

        const missing = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "profile["));
        const literal = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "profile]"));
        const bracketed = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], 'profile["id"]'));

        expect(missing).toMatchObject({success: false, message: "Response path not found: profile["});
        expect(literal).toMatchObject({success: true, response: "8"});
        expect(bracketed).toMatchObject({success: true, response: "7"});
    });

    test("returns null for a missing optional return path with an unmatched bracket", async () => {
        MOCK_APP_STORE.getResponse = () => ({profile: 7});

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify({selected: "profile[?"})));

        expect(response).toMatchObject({success: true, response: '{"selected":null}'});
    });

    test("serializes an existing undefined response path as null", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("objectResponse", [], "nested.undefinedValue"));

        expect(response).toMatchObject({success: true, response: "null"});
    });

    test("rejects a return path for a scalar response", async () => {
        const response = await scriptingService.handleScriptingRequest(MakeRequest("getScalar", [], "id"));

        expect(response).toMatchObject({
            success: false,
            message: "Cannot read response path from a non-object response: id"
        });
    });

    test("rejects a missing return path from an array response", async () => {
        MOCK_APP_STORE.getResponse = () => [{id: 1}, {id: 2}];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "missing"));

        expect(response).toMatchObject({
            success: false,
            message: "Response path not found: missing"
        });
    });

    test("allows an action with no response", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("noResponse"));

        expect(response).toMatchObject({success: true});
        expect(response.response).toBeUndefined();
    });

    test("serializes a null response", async () => {
        const response = await ScriptingService.Instance.handleScriptingRequest(MakeRequest("nullResponse"));

        expect(response).toMatchObject({success: true, response: "null"});
    });

    test("reports when a response cannot be serialized", async () => {
        const circularResponse: any = {};
        circularResponse.self = circularResponse;
        MOCK_APP_STORE.getResponse = () => circularResponse;

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse"));

        expect(response).toMatchObject({
            success: false,
            message: "Response cannot be serialized to JSON because it contains a circular reference or unsupported value. Use return_path to select JSON-serializable fields."
        });
    });

    test("applies return_path to every element in an array", async () => {
        MOCK_APP_STORE.getResponse = () => [{id: 1}, {id: 2}];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "id"));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual([1, 2]);
    });

    test("returns an object of selected values for every array element", async () => {
        MOCK_APP_STORE.getResponse = () => [
            {id: 1, type: "frame"},
            {id: 2, type: "colorBlending"}
        ];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["id", "type"])));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual([
            {id: 1, type: "frame"},
            {id: 2, type: "colorBlending"}
        ]);
    });

    test("rejects a structured return path with a non-string array element", async () => {
        MOCK_APP_STORE.getResponse = () => [{id: 1}];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["id", false])));

        expect(response).toMatchObject({
            success: false,
            message: "Invalid return path at index 1: expected a string, got false"
        });
    });

    test("rejects a structured return path with a missing path", async () => {
        MOCK_APP_STORE.getResponse = () => [{frameInfo: {fileId: 0}}, {frameInfo: {fileId: 1}}];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["frameInfo.fileId", "not_existing"])));

        expect(response).toMatchObject({
            success: false,
            message: "Response path not found: not_existing"
        });
    });

    test("uses aliases when selecting multiple paths", async () => {
        MOCK_APP_STORE.getResponse = () => [{frameInfo: {fileId: 7}, name: "image.fits"}];

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify({id: "frameInfo.fileId", label: "name"})));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual([{id: 7, label: "image.fits"}]);
    });

    test("applies return_path to every value in a native Map", async () => {
        MOCK_APP_STORE.getResponse = () =>
            new Map([
                ["first", {id: 1}],
                ["second", {id: 2}]
            ]);

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "id"));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual({first: 1, second: 2});
    });

    test("applies return_path to values converted from a frontend Map", async () => {
        MOCK_APP_STORE.getResponse = () =>
            markAsScriptingMap({
                first: {id: 1},
                second: {id: 2}
            });

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "id"));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual({first: 1, second: 2});
    });

    test("returns selected objects for every value in a map", async () => {
        MOCK_APP_STORE.getResponse = () =>
            markAsScriptingMap({
                first: {id: 1, type: "frame"},
                second: {id: 2, type: "colorBlending"}
            });

        const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["id", "type"])));

        expect(response.success).toBe(true);
        expect(JSON.parse(response.response ?? "null")).toEqual({
            first: {id: 1, type: "frame"},
            second: {id: 2, type: "colorBlending"}
        });
    });

    describe("optional paths in a list or dict return path", () => {
        const request = (returnPath: unknown) => scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], typeof returnPath === "string" ? returnPath : JSON.stringify(returnPath)));

        test("gives null for a missing optional path, and the value for an optional path that exists", async () => {
            MOCK_APP_STORE.getResponse = () => ({name: "image.fits", beam: {majorAxis: 2}, contour: null});

            const response = await request({name: "name", beam: "beam.majorAxis?", missing: "contourConfig.levels?", nested: "contour.levels?"});

            expect(response.success).toBe(true);
            expect(JSON.parse(response.response ?? "null")).toEqual({name: "image.fits", beam: 2, missing: null, nested: null});
        });

        test("uses a list path without the optional marker as its key", async () => {
            MOCK_APP_STORE.getResponse = () => ({id: 1});

            const response = await request(["id", "beam.majorAxis?"]);

            expect(JSON.parse(response.response ?? "null")).toEqual({id: 1, "beam.majorAxis": null});
        });

        test("still rejects a missing path without the optional marker", async () => {
            MOCK_APP_STORE.getResponse = () => ({id: 1});

            const response = await request({id: "id?", renamed: "oldName"});

            expect(response).toMatchObject({success: false, message: "Response path not found: oldName"});
        });

        test("applies optional paths to every element of an array and every value of a map", async () => {
            MOCK_APP_STORE.getResponse = () => [{id: 1, beam: {majorAxis: 2}}, {id: 2}];
            let response = await request({id: "id", beam: "beam.majorAxis?"});
            expect(JSON.parse(response.response ?? "null")).toEqual([
                {id: 1, beam: 2},
                {id: 2, beam: null}
            ]);

            MOCK_APP_STORE.getResponse = () => markAsScriptingMap({first: {id: 1}, second: {id: 2, beam: {majorAxis: 3}}});
            response = await request({id: "id", beam: "beam.majorAxis?"});
            expect(JSON.parse(response.response ?? "null")).toEqual({first: {id: 1, beam: null}, second: {id: 2, beam: 3}});
        });

        test("gives the value of an optional path that exists in a list, and applies optional paths to every value of a native Map", async () => {
            MOCK_APP_STORE.getResponse = () =>
                new Map([
                    ["first", {beam: {majorAxis: 2}}],
                    ["second", {}]
                ]);

            const response = await request(["beam.majorAxis?"]);

            expect(JSON.parse(response.response ?? "null")).toEqual({first: {"beam.majorAxis": 2}, second: {"beam.majorAxis": null}});
        });

        test.each([
            [["?"], 'Invalid return path at index 0: expected a path before "?", got "?"'],
            [{beam: "beam.majorAxis??"}, 'Invalid return path for key "beam": "?" is allowed only once, at the end, got "beam.majorAxis??"'],
            [{beam: "beam?.majorAxis?"}, 'Invalid return path for key "beam": "?" is allowed only once, at the end, got "beam?.majorAxis?"']
        ])("refuses an optional path %j that names nothing or has another marker", async (returnPath, message) => {
            MOCK_APP_STORE.getResponse = () => ({beam: {majorAxis: 2}});

            const response = await request(returnPath);

            expect(response).toMatchObject({success: false, message});
        });

        test("does not treat a question mark at the end of a plain string return path as a marker", async () => {
            MOCK_APP_STORE.getResponse = () => ({id: 1});

            const response = await request("missing?");

            expect(response).toMatchObject({success: false, message: "Response path not found: missing?"});
        });

        test.each([
            [[""], "Invalid return path at index 0: expected a path, got an empty string"],
            [{id: ""}, 'Invalid return path for key "id": expected a path, got an empty string']
        ])("refuses an empty path in %j, also for an empty response", async (returnPath, message) => {
            MOCK_APP_STORE.getResponse = () => [];

            const response = await request(returnPath);

            expect(response).toMatchObject({success: false, message});
        });

        test("refuses an invalid return path before the action runs", async () => {
            const action = rs.fn(() => ({id: 1}));
            MOCK_APP_STORE.getResponse = action;

            const response = await request(["?"]);

            expect(response.success).toBe(false);
            expect(action).not.toHaveBeenCalled();
        });

        test("treats a path with a question mark only in the middle as required", async () => {
            MOCK_APP_STORE.getResponse = () => ({id: 1});

            const response = await request(["a?.b"]);

            expect(response).toMatchObject({success: false, message: "Response path not found: a?.b"});
        });
    });

    describe("the AppStore macro", () => {
        const appStoreMacro = {macroTarget: "", macroVariable: APP_STORE_MACRO};

        test("gives fields of the AppStore to fetchParameter with a dict return path", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [appStoreMacro], JSON.stringify({scalar: "undefinedTargets.length", missing: "activeFrame.cursorInfo?"})));

            expect(response.success).toBe(true);
            expect(JSON.parse(response.response ?? "null")).toEqual({scalar: 1, missing: null});
        });

        test("gives fields of the AppStore to fetchParameter with a list return path", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [appStoreMacro], JSON.stringify(["undefinedTargets.length", "activeFrame?"])));

            expect(response.success).toBe(true);
            expect(JSON.parse(response.response ?? "null")).toEqual({"undefinedTargets.length": 1, activeFrame: null});
        });

        test("refuses the macro for fetchParameter on another target", async () => {
            const response = await scriptingService.handleScriptingRequest({...MakeRequest("fetchParameter", [appStoreMacro], JSON.stringify(["length"])), target: "undefinedTargets"});

            expect(response).toMatchObject({
                success: false,
                message: `The ${APP_STORE_MACRO} macro is allowed only as the parameter of fetchParameter with a list or dict return path`
            });
        });

        test.each([
            ["fetchParameter without a return path", "fetchParameter", ""],
            ["fetchParameter with a plain string return path", "fetchParameter", "undefinedTargets"],
            ["another action", "acceptUndefined", JSON.stringify(["value"])]
        ])("refuses the macro for %s", async (_name, action, returnPath) => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest(action, [appStoreMacro], returnPath));

            expect(response).toMatchObject({
                success: false,
                message: `The ${APP_STORE_MACRO} macro is allowed only as the parameter of fetchParameter with a list or dict return path`
            });
        });

        test("resolves a macro with a target and the same variable as a normal path", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "undefinedTargets", macroVariable: APP_STORE_MACRO}], JSON.stringify(["value"])));

            expect(response).toMatchObject({success: false, message: `Invalid target path: undefinedTargets.${APP_STORE_MACRO}`});
        });
    });

    describe("serialisation of Maps and typed arrays", () => {
        const serialise = async (value: unknown) => {
            MOCK_APP_STORE.getResponse = () => value;
            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse"));
            expect(response.success).toBe(true);
            return JSON.parse(response.response ?? "null");
        };

        test("converts a native Map inside an observable object to an object", async () => {
            const value = observable({regions: new Map<number, any>([[1, {id: 1}]])}, {regions: false});
            expect(await serialise(value)).toEqual({regions: {"1": {id: 1}}});
        });

        test("converts an observable map at the top level to an object", async () => {
            expect(
                await serialise(
                    observable.map<number, any>([
                        [-1, {id: -1}],
                        [2, {id: 2}]
                    ])
                )
            ).toEqual({"-1": {id: -1}, "2": {id: 2}});
        });

        test("converts an observable map inside a plain object to an object", async () => {
            expect(await serialise({regions: observable.map([["a", {id: 1}]])})).toEqual({regions: {a: {id: 1}}});
        });

        test("reads enumerable getters once, including getters that return observable maps", async () => {
            const getMap = rs.fn(() => observable.map([["region", 42]]));
            const getValue = rs.fn(() => 5);
            const value = Object.defineProperties({}, {map: {get: getMap, enumerable: true}, value: {get: getValue, enumerable: true}});

            expect(await serialise(value)).toEqual({map: {region: 42}, value: 5});
            expect(getMap).toHaveBeenCalledTimes(1);
            expect(getValue).toHaveBeenCalledTimes(1);
        });

        test("preserves toJSON hooks and calls getters once per occurrence of a shared object", async () => {
            let reads = 0;
            const shared = {
                get value() {
                    return ++reads;
                }
            };
            const hook = {toJSON: (key: string) => ({key, shared, date: new Date("2026-01-01Z")})};

            expect(await serialise({hook, shared})).toEqual({hook: {key: "hook", shared: {value: 1}, date: "2026-01-01T00:00:00.000Z"}, shared: {value: 2}});
            expect(reads).toBe(2);
        });

        test("reads a non-callable enumerable toJSON property once", async () => {
            let reads = 0;
            const value = {
                get toJSON() {
                    return ++reads;
                }
            };

            expect(await serialise(value)).toEqual({toJSON: 1});
            expect(reads).toBe(1);
        });

        test("serialises updated toJSON when a toJSON method mutates itself and returns this", async () => {
            const value: {a: number; toJSON: unknown} = {
                a: 1,
                toJSON() {
                    value.toJSON = 42;
                    return value;
                }
            };

            expect(await serialise(value)).toEqual({a: 1, toJSON: 42});
        });

        test("reads each property along a return path once", async () => {
            const readValue = rs.fn((): unknown => undefined);
            const readNested = rs.fn(() =>
                Object.create({
                    get value() {
                        return readValue();
                    }
                })
            );
            MOCK_APP_STORE.getResponse = () => ({
                get nested() {
                    return readNested();
                }
            });

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "nested.value"));

            expect(response).toMatchObject({success: true, response: "null"});
            expect(readNested).toHaveBeenCalledTimes(1);
            expect(readValue).toHaveBeenCalledTimes(1);
        });

        test.each([
            ["a fetched native map", markAsScriptingMap({toJSON: () => "called", keep: 1}), ""],
            [
                "a map with a return path",
                new Map([
                    ["toJSON", {value: () => "called"}],
                    ["keep", {value: 1}]
                ]),
                "value"
            ]
        ])("treats toJSON as a data key in %s", async (_label, value, returnPath) => {
            MOCK_APP_STORE.getResponse = () => value;

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], returnPath));

            expect(response).toMatchObject({success: true, response: '{"keep":1}'});
        });

        test("keeps a callable toJSON field from replacing a list projection", async () => {
            const toJSON = rs.fn(() => "called");
            MOCK_APP_STORE.getResponse = () => ({id: 7, toJSON});

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["id", "toJSON"])));

            expect(response).toMatchObject({success: true, response: '{"id":7}'});
            expect(toJSON).not.toHaveBeenCalled();
        });

        test("keeps a callable toJSON alias from replacing an observable map projection", async () => {
            const read = rs.fn(() => "called");
            MOCK_APP_STORE.getResponse = () => observable.map([["entry", {id: 7, read}]]);

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify({toJSON: "read", id: "id"})));

            expect(response).toMatchObject({success: true, response: '{"entry":{"id":7}}'});
            expect(read).not.toHaveBeenCalled();
        });

        test("reports duplicate map keys after converting them to strings", async () => {
            MOCK_APP_STORE.getResponse = () => ({
                nested: observable.map<number | string, string>([
                    [1, "number"],
                    ["1", "string"]
                ])
            });

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse"));

            expect(response).toMatchObject({success: false, message: 'Scripting response map contains duplicate JSON key "1"'});
        });

        test("reports duplicate map keys after applying return_path", async () => {
            MOCK_APP_STORE.getResponse = () =>
                new Map<number | string, {id: number}>([
                    [1, {id: 1}],
                    ["1", {id: 2}]
                ]);

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "id"));

            expect(response).toMatchObject({success: false, message: 'Scripting response map contains duplicate JSON key "1"'});
        });

        test("applies return_path to each value in an observable map", async () => {
            MOCK_APP_STORE.getResponse = () =>
                observable.map([
                    ["one", {id: 1}],
                    ["two", {id: 2}]
                ]);

            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], "id"));

            expect(response).toMatchObject({success: true, response: '{"one":1,"two":2}'});
        });

        test("converts a native Map at the top level and nested Maps to objects", async () => {
            const value = new Map<string, any>([["outer", new Map([["inner", [new Map([["leaf", 1]])]]])]]);
            expect(await serialise(value)).toEqual({outer: {inner: [{leaf: 1}]}});
        });

        test.each([
            ["Float32Array", new Float32Array([1.5, 2.5])],
            ["Float64Array", new Float64Array([1.5, 2.5])],
            ["Int32Array", new Int32Array([-1, 2])],
            ["Uint8Array", new Uint8Array([0, 255])]
        ])("converts a %s to an array, at the top level and nested", async (_name, typedArray) => {
            const expected = Array.from(typedArray as ArrayLike<number>);
            expect(await serialise(typedArray)).toEqual(expected);
            expect(await serialise({data: typedArray, list: [typedArray], map: new Map([["k", typedArray]])})).toEqual({data: expected, list: [expected], map: {k: expected}});
            expect(await serialise(observable({data: typedArray}, {data: false}))).toEqual({data: expected});
        });

        test("keeps a selected Map value through return_path", async () => {
            MOCK_APP_STORE.getResponse = () => [{values: new Float64Array([3]), lookup: observable.map([[1, "x"]])}];
            const response = await scriptingService.handleScriptingRequest(MakeRequest("getResponse", [], JSON.stringify(["values", "lookup"])));
            expect(JSON.parse(response.response ?? "null")).toEqual([{values: [3], lookup: {"1": "x"}}]);
        });

        test("rejects circular native and observable maps", async () => {
            const circularMessage = "Response cannot be serialized to JSON because it contains a circular reference or unsupported value. Use return_path to select JSON-serializable fields.";

            const circularNativeMap = new Map<string, any>();
            circularNativeMap.set("self", circularNativeMap);
            MOCK_APP_STORE.getResponse = () => circularNativeMap;
            expect(await scriptingService.handleScriptingRequest(MakeRequest("getResponse"))).toMatchObject({success: false, message: circularMessage});

            const circularObservableMap = observable.map<string, any>();
            circularObservableMap.set("self", circularObservableMap);
            MOCK_APP_STORE.getResponse = () => circularObservableMap;
            expect(await scriptingService.handleScriptingRequest(MakeRequest("getResponse"))).toMatchObject({success: false, message: circularMessage});
        });

        test("unboxes primitive wrappers, leaves DataView as an object, and rejects BigInt values", async () => {
            expect(await serialise({n: Object(7), s: Object("ok"), b: Object(false)})).toEqual({n: 7, s: "ok", b: false});
            expect(await serialise(new DataView(new ArrayBuffer(4)))).toEqual({});

            const unserializableMessage = "Response cannot be serialized to JSON because it contains a circular reference or unsupported value. Use return_path to select JSON-serializable fields.";
            for (const bigIntValue of [BigInt(1), Object(BigInt(1)), new BigInt64Array([BigInt(1)])]) {
                MOCK_APP_STORE.getResponse = () => bigIntValue;
                expect(await scriptingService.handleScriptingRequest(MakeRequest("getResponse"))).toMatchObject({success: false, message: unserializableMessage});
            }
        });
    });

    describe("target paths", () => {
        const getName = function (this: {name: string}) {
            return this.name;
        };
        const makeItem = (name: string) => ({name, getName});

        beforeAll(() => {
            Object.assign(MOCK_APP_STORE, {
                regionMap: new Map<number | string, any>([
                    [-1, makeItem("cursor")],
                    [1, makeItem("one")],
                    ["abc", makeItem("abc")],
                    ["a.b]c", makeItem("special")],
                    ["$group", makeItem("dollar")],
                    [9007199254740992, makeItem("rounded")],
                    ["1", makeItem("string one")],
                    ['a"b', makeItem("escaped quote")]
                ]),
                nested: {arr: [[makeItem("00"), makeItem("01")], [makeItem("10")]], observableMap: observable.map([[2, [makeItem("om")]]])}
            });
        });

        const callAt = (target: string) => scriptingService.handleScriptingRequest({...MakeRequest("getName"), target});

        test.each([
            ["regionMap[1]", "one"],
            ["regionMap[-1]", "cursor"],
            ['regionMap["abc"]', "abc"],
            ["regionMap['abc']", "abc"],
            ['regionMap["1"]', "string one"],
            ['regionMap["a.b]c"]', "special"],
            [String.raw`regionMap["a\"b"]`, "escaped quote"],
            ["nested.arr[1][0]", "10"],
            ["nested.arr[0][1]", "01"],
            ["nested.observableMap[2][0]", "om"]
        ])("resolves %s", async (target, name) => {
            const response = await callAt(target);
            expect(response).toMatchObject({success: true, response: JSON.stringify(name)});
        });

        test("calls the action on the first value returned by a target getter", async () => {
            const getTarget = rs.fn().mockReturnValueOnce(makeItem("first"));
            Object.defineProperty(MOCK_APP_STORE, "changingTarget", {get: getTarget});

            const response = await callAt("changingTarget");

            expect(response).toMatchObject({success: true, response: '"first"'});
            expect(getTarget).toHaveBeenCalledTimes(1);
        });

        test("resolves a macro with a negative index and multiple indices", async () => {
            let response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "regionMap[-1]", macroVariable: "name"}]));
            expect(response).toMatchObject({success: true, response: '"cursor"'});
            response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "nested.arr[1][0]", macroVariable: "name"}]));
            expect(response).toMatchObject({success: true, response: '"10"'});
        });

        test.each(["regionMap[2]", "regionMap[-2]", 'regionMap["missing"]', "nested.arr[0][5]", 'nested.arr["0"]', "nested.arr[0][0][0]"])("reports a missing target for %s", async target => {
            const response = await callAt(target);
            expect(response).toMatchObject({success: false, message: `Missing target object: ${target}`});
        });

        test.each(["regionMap[1]x", "regionMap[abc]", "regionMap[1", "regionMap[1.5]", "regionMap[]", "nested..arr", "nested.arr[0] [1]", "nested.", ".nested", "nested-arr", 'regionMap["abc]'])(
            "rejects %s, which is not parsed completely",
            async target => {
                const response = await callAt(target);
                expect(response).toMatchObject({success: false, message: `Invalid target path: ${target}`});
            }
        );

        test("explains that a negative macro index does not count from the end of an array", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "nested.arr[-1]", macroVariable: "name"}]));
            expect(response).toMatchObject({
                success: false,
                message: "Missing macro target: nested.arr[-1].name (array index -1 is negative; negative indices select map keys, not elements from the end of an array)"
            });
        });

        test("resolves a string-form macro with a negative index", async () => {
            const request = MakeRequest("fetchParameter");
            request.parameters = "[$regionMap[-1].name]";
            const response = await scriptingService.handleScriptingRequest(request);
            expect(response).toMatchObject({success: true, response: '"cursor"'});
        });

        test.each([
            ["[$regionMap['abc'].name]", "abc"],
            ["[$regionMap['$group'].name]", "dollar"],
            ["[$regionMap['a.b]c'].name]", "special"],
            [String.raw`[$regionMap["a\"b"].name]`, "escaped quote"]
        ])("resolves string-form macro with quoted key %s", async (parameters, expected) => {
            const request = MakeRequest("fetchParameter");
            request.parameters = parameters;
            const response = await scriptingService.handleScriptingRequest(request);
            expect(response).toMatchObject({success: true, response: JSON.stringify(expected)});
        });

        test.each([
            ["a backslash in a single-quoted key", String.raw`[$regionMap['a\b'].name]`, String.raw`$regionMap['a\b'].name`],
            ["an invalid escape in a double-quoted key", String.raw`[$regionMap["bad\q"].name]`, String.raw`$regionMap["bad\q"].name`],
            ["an unquoted word index", "[$regionMap[abc].name]", "$regionMap[abc].name"],
            ["a decimal index", "[$regionMap[1.5].name]", "$regionMap[1.5].name"],
            ["an index after a valid index", "[$regionMap[1][abc].name, 2]", "$regionMap[1][abc].name"],
            ["an empty property name", "[$nested.[0]]", "$nested.[0]"]
        ])("reports a string-form macro with %s, which a target path does not accept", async (_description, parameters, macro) => {
            const request = MakeRequest("fetchParameter");
            request.parameters = parameters;
            const response = await scriptingService.handleScriptingRequest(request);
            expect(response).toMatchObject({success: false, message: `Invalid macro: ${macro}`});
        });

        test("still reports other parameters that are not valid JSON as a failed parse", async () => {
            const request = MakeRequest("fetchParameter");
            request.parameters = "[$regionMap[1].name,]";
            const response = await scriptingService.handleScriptingRequest(request);
            expect(response).toMatchObject({success: false, message: "Failed to parse scripting request"});
        });

        test.each([
            ['regionMap[-1].setName("x")', "regionMap[-1]"],
            [`regionMap['a.b]c'].setName("x")`, "regionMap['a.b]c']"],
            [String.raw`nested.arr[0]["a\"b"].setName("x")`, String.raw`nested.arr[0]["a\"b"]`]
        ])("parses the target of the string-form entry %s with the same indices as a target path", (entryString, target) => {
            const entry = ExecutionEntry.fromString(entryString);
            expect(entry).toMatchObject({isValid: true, target, action: "setName", parameters: ["x"]});
            expect(() => ExecutionEntry.parseTargetPath(target)).not.toThrow();
        });

        test.each(['regionMap[abc].setName("x")', 'regionMap[1.5].setName("x")', String.raw`regionMap['a\b'].setName("x")`])("refuses the string-form entry %s, whose target index a target path does not accept", entryString => {
            expect(ExecutionEntry.fromString(entryString).isValid).toBe(false);
        });

        test("preserves macro-like text in double-quoted strings alongside string-form quoted macros", async () => {
            const request = MakeRequest("fetchParameter");
            request.parameters = `[["$regionMap['abc']", $regionMap['$group'].name]]`;
            const response = await scriptingService.handleScriptingRequest(request);
            expect(response).toMatchObject({success: true, response: JSON.stringify(["$regionMap['abc']", "dollar"])});
        });

        test("rejects a macro target that is not parsed completely", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "regionMap[1]x", macroVariable: "name"}]));
            expect(response).toMatchObject({success: false, message: "Invalid target path: regionMap[1]x.name"});
        });

        test("resolves a structured macro containing a dollar sign in a quoted key", async () => {
            const response = await scriptingService.handleScriptingRequest(MakeRequest("fetchParameter", [{macroTarget: "regionMap['$group']", macroVariable: "name"}]));

            expect(response).toMatchObject({success: true, response: '"dollar"'});
        });

        test.each([String.raw`regionMap["bad\q"]`, String.raw`regionMap['a\b']`, "regionMap[9007199254740993]"])("reports the complete invalid target path for %s", async target => {
            const response = await callAt(target);

            expect(response).toMatchObject({success: false, message: `Invalid target path: ${target}`});
        });

        test("rejects malformed async paths and acknowledges valid requests before their actions complete", async () => {
            const pending = Promise.withResolvers<string>();
            const action = rs.fn(() => pending.promise);
            MOCK_APP_STORE.getResponse = action;

            const response = await scriptingService.handleScriptingRequest({...MakeRequest("getResponse"), async: true});
            pending.resolve("finished");

            expect(action).toHaveBeenCalledTimes(1);
            expect(response).toMatchObject({success: true, response: "{}"});

            const invalidResponse = await scriptingService.handleScriptingRequest({...MakeRequest("getName"), target: "regionMap[1]x", async: true});

            expect(invalidResponse).toMatchObject({success: false, message: "Invalid target path: regionMap[1]x"});
        });

        test("logs async action rejections after acknowledging the request", async () => {
            const errorSpy = rs.spyOn(console, "error");
            const asyncError = new Error("async boom");
            MOCK_APP_STORE.getResponse = () => Promise.reject(asyncError);

            const response = await scriptingService.handleScriptingRequest({...MakeRequest("getResponse"), async: true});
            await Promise.resolve();
            await Promise.resolve();

            expect(response).toMatchObject({success: true, response: "{}"});
            expect(errorSpy).toHaveBeenCalledWith(asyncError);
        });

        test("rejects a negative array index even when there is a property with that name", async () => {
            Object.assign(MOCK_APP_STORE, {namedArray: Object.assign([], {"-1": makeItem("property")})});

            const response = await callAt("namedArray[-1]");

            expect(response).toMatchObject({
                success: false,
                message: "Missing target object: namedArray[-1] (array index -1 is negative; negative indices select map keys, not elements from the end of an array)"
            });
        });
    });
});
