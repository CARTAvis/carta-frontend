import Ajv from "ajv";

import {closedSchema} from "./closedSchema";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_2.json");

describe("closedSchema", () => {
    const compile = (schema: object) => new Ajv({strictTypes: false, allErrors: true}).compile(schema);
    const workspace = (fields: object) => ({workspaceVersion: 2, frontendVersion: "6.1.0-dev", files: [{id: 0, source: {type: "file", filename: "image.fits"}}], ...fields});

    test("rejects a misspelled field", () => {
        const misspelled = workspace({plotWidgets: {"pv-generator-0": {type: "pv-generator", previw: {}}}});

        expect(compile(closedSchema(WORKSPACE_SCHEMA))(misspelled)).toBe(false);
        expect(compile(closedSchema(WORKSPACE_SCHEMA))(workspace({filez: []}))).toBe(false);
    });

    test("accepts the declared fields", () => {
        expect(compile(closedSchema(WORKSPACE_SCHEMA))(workspace({plotWidgets: {"pv-generator-0": {type: "pv-generator", width: 3}}}))).toBe(true);
    });

    test("keeps the parts of an allOf open, so that a floating widget keeps its position", () => {
        const layout = {
            layoutVersion: 2,
            docked: {type: "row", content: [{type: "component", id: "image-view"}]},
            floating: [{type: "component", id: "log", defaultX: 10, defaultY: 20}]
        };
        const validate = compile({$ref: "#/definitions/layout", definitions: closedSchema(WORKSPACE_SCHEMA).definitions});

        expect(validate(layout)).toBe(true);
    });

    test("accepts a field listed as pending for its definition", () => {
        const definitions = closedSchema(WORKSPACE_SCHEMA).definitions;

        expect(definitions["catalog-display-config"].properties).toHaveProperty("sourceRadiusType");
        expect(definitions["catalog-display-config"].additionalProperties).toBe(false);
    });

    test("leaves the schema it is given unchanged", () => {
        const before = JSON.stringify(WORKSPACE_SCHEMA);
        closedSchema(WORKSPACE_SCHEMA);

        expect(JSON.stringify(WORKSPACE_SCHEMA)).toBe(before);
    });
});
