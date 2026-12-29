import Ajv from "ajv";

import {describeSchemaError, leaveOutInvalid} from "./leaveOutInvalid";

const Validate = new Ajv({strictTypes: false, allErrors: true}).compile({
    type: "object",
    required: ["files"],
    properties: {
        files: {
            type: "array",
            items: {
                type: "object",
                required: ["name"],
                properties: {name: {type: "string"}, levels: {type: "array", items: {type: "number"}}, beam: {type: "object", required: ["width"], properties: {width: {type: "number", maximum: 10}}}}
            }
        },
        grid: {type: "object", properties: {width: {type: "number", maximum: 30}, color: {type: "string"}}},
        widget: {
            anyOf: [
                {type: "object", required: ["type"], properties: {type: {const: "a"}, size: {type: "number"}}, additionalProperties: false},
                {type: "object", required: ["type"], properties: {type: {const: "b"}, title: {type: "string"}}, additionalProperties: false}
            ]
        }
    }
});

test("leaves out only the values that are not valid", () => {
    const workspace = {files: [{name: "a.fits", levels: [1, null]}], grid: {width: 40, color: "red"}, widget: {type: "a", size: "large"}};
    expect(leaveOutInvalid(workspace, Validate).sort((a, b) => a.path.localeCompare(b.path))).toEqual([
        {path: "files[0].levels", value: [1, null], reason: "must be number"},
        {path: "grid.width", value: 40, reason: "must be <= 30"},
        {path: "widget.size", value: "large", reason: "must be number"}
    ]);
    expect(workspace).toEqual({files: [{name: "a.fits"}], grid: {color: "red"}, widget: {type: "a"}});
});

test("leaves out what holds a value that it needs", () => {
    const workspace = {files: [{name: "a.fits", beam: {width: 11}}]};
    expect(leaveOutInvalid(workspace, Validate)).toEqual([{path: "files[0].beam", value: {width: 11}, reason: "must be <= 10"}]);
    expect(workspace).toEqual({files: [{name: "a.fits"}]});
});

test.each([
    ["an item of a list", {files: [{name: 1}, {name: "b.fits"}]}, "files[0].name must be string"],
    ["something that is needed", {files: "a.fits"}, "files must be array"],
    ["something that is missing", {grid: {width: 1}}, "it must have required property 'files'"]
])("keeps %s, and says what is wrong", (_name, workspace, message) => {
    const before = JSON.stringify(workspace);
    expect(leaveOutInvalid(workspace, Validate)).toEqual([]);
    expect(JSON.stringify(workspace)).toBe(before);
    expect(Validate(workspace)).toBe(false);
    expect(describeSchemaError(workspace, Validate.errors)).toBe(message);
});

test("changes nothing in a valid value", () => {
    const workspace = {files: [], grid: {width: 30}};
    expect(leaveOutInvalid(workspace, Validate)).toEqual([]);
    expect(workspace).toEqual({files: [], grid: {width: 30}});
});
