import {rs} from "@rstest/core";
import {cleanup, fireEvent, render, screen, waitFor} from "@testing-library/react";

import {ajv8Validator, BlueprintForm} from "./BlueprintTheme";

describe("BlueprintForm theme", () => {
    test("renders a text input and emits onChange", () => {
        const onChange = rs.fn();
        render(<BlueprintForm validator={ajv8Validator} schema={{type: "object", properties: {name: {type: "string", title: "Name"}}}} onChange={onChange} />);
        const input = screen.getByRole("textbox");
        fireEvent.change(input, {target: {value: "abc"}});
        expect(onChange).toHaveBeenCalled();
        const last = onChange.mock.calls[onChange.mock.calls.length - 1][0];
        expect(last.formData.name).toBe("abc");
    });

    test("renders a select for an enum and emits onChange", () => {
        const onChange = rs.fn();
        render(<BlueprintForm validator={ajv8Validator} schema={{type: "object", properties: {color: {type: "string", enum: ["red", "green"]}}}} onChange={onChange} />);
        const select = screen.getByRole("combobox");
        fireEvent.change(select, {target: {value: "green"}});
        const last = onChange.mock.calls[onChange.mock.calls.length - 1][0];
        expect(last.formData.color).toBe("green");
    });

    const renderField = (schema: object, uiSchema: object = {}) => {
        const onChange = rs.fn();
        render(<BlueprintForm validator={ajv8Validator} schema={{type: "object", properties: {field: {title: "Field", ...schema}}} as any} uiSchema={{field: uiSchema}} onChange={onChange} />);
        return () => onChange.mock.calls[onChange.mock.calls.length - 1]?.[0].formData.field;
    };

    test.each([
        ["0.05", 0.05],
        ["-3", -3],
        ["1.20", 1.2]
    ])("typing %s in a number field gives that number", (text, expected) => {
        const lastValue = renderField({type: "number"});
        const input = screen.getByRole("spinbutton") as HTMLInputElement;
        // Type on from what the field shows, as a user does
        for (const character of text) {
            fireEvent.change(input, {target: {value: input.value + character}});
            expect(lastValue()).not.toBeNaN();
        }
        expect(input.value).toBe(text);
        expect(lastValue()).toBe(expected);
    });

    test.each([
        ["steps by multipleOf", {type: "number", multipleOf: 0.05}, 0.5, "increment", 0.55],
        ["stops at the maximum", {type: "number", maximum: 1}, 0.5, "increment", 1],
        ["stops at the minimum", {type: "integer", minimum: 0, multipleOf: 200}, 100, "decrement", 0],
        ["keeps the decimals", {type: "number"}, 0.0035, "increment", 1.0035],
        ["keeps the decimals of a very small number", {type: "number", multipleOf: 1e-7}, 2.5e-7, "increment", 3.5e-7]
    ])("the arrow of a number field %s", (_, schema, start, arrow, expected) => {
        const lastValue = renderField({...schema, default: start});
        fireEvent.mouseDown(screen.getByRole("button", {name: arrow}));
        fireEvent.mouseUp(document);
        expect(lastValue()).toBe(expected);
    });

    test("a number outside the limits is shown as it is, and an arrow takes it to the limit", () => {
        const lastValue = renderField({type: "number", maximum: 1, default: 5});
        expect((screen.getByRole("spinbutton") as HTMLInputElement).value).toBe("5");
        fireEvent.mouseDown(screen.getByRole("button", {name: "decrement"}));
        fireEvent.mouseUp(document);
        expect(lastValue()).toBe(1);
    });

    test("a select without a value shows an empty option, and gives the type of the enum", () => {
        const lastValue = renderField({type: "integer", enum: [1, 2, 3]});
        const select = screen.getByRole("combobox") as HTMLSelectElement;
        expect(select.value).toBe("");
        fireEvent.change(select, {target: {value: "2"}});
        expect(lastValue()).toBe(2);
        fireEvent.change(select, {target: {value: ""}});
        expect(lastValue()).toBeUndefined();
    });

    test("a select of several choices gives a list", () => {
        const lastValue = renderField({type: "array", uniqueItems: true, items: {type: "string", enum: ["a", "b", "c"]}});
        const select = screen.getByRole("listbox") as HTMLSelectElement;
        select.options[1].selected = true;
        select.options[2].selected = true;
        fireEvent.change(select);
        expect(lastValue()).toEqual(["b", "c"]);
    });

    test("shows the description of a field, and no label for a hidden field", () => {
        renderField({type: "string", description: "Flux in Jy"});
        expect(screen.getByText("Flux in Jy")).toBeTruthy();
        renderField({type: "string", title: "Secret"}, {"ui:widget": "hidden"});
        expect(screen.queryByText("Secret")).toBeNull();
    });

    test.each([
        ["password", {type: "string"}, {"ui:widget": "password"}],
        ["date", {type: "string", format: "date"}, {}],
        ["time", {type: "string", format: "time"}, {}],
        ["datetime-local", {type: "string", format: "date-time"}, {}],
        ["color", {type: "string", format: "color"}, {}],
        ["file", {type: "string", format: "data-url"}, {}],
        ["range", {type: "integer", minimum: 2, maximum: 9}, {"ui:widget": "range"}]
    ])("draws a %s field", (type, schema, uiSchema) => {
        renderField(schema, uiSchema);
        const input = screen.getByLabelText("Field") as HTMLInputElement;
        expect(input.type).toBe(type);
        expect(input.min).toBe(type === "range" ? "2" : "");
    });

    test("a slider gives a number, and a file gives its content", async () => {
        const lastNumber = renderField({type: "integer", minimum: 2, maximum: 9}, {"ui:widget": "range"});
        fireEvent.change(screen.getByRole("slider"), {target: {value: "5"}});
        expect(lastNumber()).toBe(5);
        cleanup();

        const lastFile = renderField({type: "string", format: "data-url"});
        fireEvent.change(screen.getByLabelText("Field"), {target: {files: [new File(["abc"], "a.txt", {type: "text/plain"})]}});
        await waitFor(() => expect(lastFile()).toBe(`data:text/plain;name=a.txt;base64,${btoa("abc")}`));
    });

    test("items and properties can be added and removed", () => {
        const lastArray = renderField({type: "array", items: {type: "string", default: "x"}});
        const button = (name: string) => screen.getAllByRole("button", {name})[0];
        fireEvent.click(button("Add"));
        fireEvent.click(button("Add"));
        expect(lastArray()).toEqual(["x", "x"]);
        expect(button("Move down").querySelector("svg, .bp6-icon")).not.toBeNull();
        fireEvent.click(button("Remove"));
        expect(lastArray()).toEqual(["x"]);
        cleanup();

        const lastObject = renderField({type: "object", additionalProperties: {type: "string", default: "x"}});
        fireEvent.click(button("Add"));
        expect(lastObject()).toEqual({newKey: "x"});
        fireEvent.blur(screen.getByDisplayValue("newKey"), {target: {value: "flux"}});
        expect(lastObject()).toEqual({flux: "x"});
        fireEvent.click(button("Remove"));
        expect(lastObject()).toEqual({});
    });
});
