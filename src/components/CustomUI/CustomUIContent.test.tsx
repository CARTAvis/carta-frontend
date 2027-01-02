import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";

import {CustomUIStore} from "stores/CustomUI/CustomUIStore";

import {CustomUIContent} from "./CustomUIContent";

describe("CustomUIContent", () => {
    beforeEach(() => CustomUIStore.Instance.clear());

    test("renders the declarative form for a schema definition", () => {
        CustomUIStore.Instance.registerWidget("w", {schema: {type: "object", properties: {name: {type: "string", title: "Name"}}}});
        render(<CustomUIContent id="w" />);
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    });

    test("invokes the imperative render on mount and cleanup on unmount", () => {
        const cleanup = rs.fn();
        const renderFn = rs.fn(() => cleanup);
        CustomUIStore.Instance.registerWidget("i", {render: renderFn});
        const {unmount} = render(<CustomUIContent id="i" />);
        expect(renderFn).toHaveBeenCalledTimes(1);

        expect((renderFn.mock.calls as any)[0][0]).toBeInstanceOf(HTMLElement);
        unmount();
        expect(cleanup).toHaveBeenCalledTimes(1);
    });

    test("rendering a widget again cleans up once and starts with an empty container", () => {
        const cleanup = rs.fn();
        const def = {
            render: (container: HTMLElement) => {
                container.appendChild(document.createElement("canvas"));
                return cleanup;
            }
        };
        CustomUIStore.Instance.registerWidget("i", def);
        const {container, unmount} = render(<CustomUIContent id="i" />);
        act(() => CustomUIStore.Instance.registerWidget("i", def));
        expect(cleanup).toHaveBeenCalledTimes(1);
        expect(container.querySelectorAll("canvas")).toHaveLength(1);

        unmount();
        CustomUIStore.Instance.unregister("i");
        expect(cleanup).toHaveBeenCalledTimes(2);
    });

    test("unregistering a widget that is on screen cleans up once", () => {
        const cleanup = rs.fn();
        CustomUIStore.Instance.registerWidget("i", {render: () => cleanup});
        const {unmount} = render(<CustomUIContent id="i" />);
        act(() => CustomUIStore.Instance.unregister("i"));
        unmount();
        expect(cleanup).toHaveBeenCalledTimes(1);
    });

    const nameSchema = {type: "object" as const, properties: {name: {type: "string" as const, title: "Name"}}};

    test("shows a widget again once the snippet has fixed its definition", () => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        CustomUIStore.Instance.registerWidget("w", {schema: nameSchema, uiSchema: {name: {"ui:widget": "missing"}}});
        render(<CustomUIContent id="w" />);
        expect(screen.getByText(/failed to render/)).toBeInTheDocument();
        act(() => CustomUIStore.Instance.registerWidget("w", {schema: nameSchema}));
        expect(screen.getByRole("textbox")).toBeInTheDocument();
        rs.restoreAllMocks();
    });

    test("an error in a handler of the snippet leaves the form on screen", () => {
        const logged = rs.spyOn(console, "error").mockImplementation(() => {});
        const fail = () => {
            throw new Error("snippet mistake");
        };
        CustomUIStore.Instance.registerWidget("w", {schema: nameSchema, formData: {name: ""}, onChange: fail, onSubmit: fail});
        const {container} = render(<CustomUIContent id="w" />);
        fireEvent.change(screen.getByRole("textbox"), {target: {value: "abc"}});
        fireEvent.submit(container.querySelector("form")!);
        expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("abc");
        expect(logged.mock.calls.map(([message]) => message)).toEqual(['Custom UI "w" onChange failed: snippet mistake', 'Custom UI "w" onSubmit failed: snippet mistake']);
        rs.restoreAllMocks();
    });

    test("calls onChange for a change by the user, and not for defaults that the form fills in", () => {
        const onChange = rs.fn();
        const schema = {type: "object" as const, properties: {a: {type: "number" as const, default: 1}, b: {type: "number" as const}}};
        CustomUIStore.Instance.registerWidget("w", {schema, formData: {b: 1}, onChange});
        render(<CustomUIContent id="w" />);
        act(() => CustomUIStore.Instance.update("w", {b: 2}));
        expect(CustomUIStore.Instance.getData("w")).toEqual({a: 1, b: 2});
        expect(onChange).not.toHaveBeenCalled();

        fireEvent.change(screen.getAllByRole("spinbutton")[1], {target: {value: "3"}});
        expect(onChange.mock.calls).toEqual([[{a: 1, b: 3}]]);
    });

    test("new limits and data leave an empty number field empty, without a call of onChange", () => {
        const onChange = rs.fn();
        const register = (maximum: number, formData: object) => CustomUIStore.Instance.registerWidget("w", {schema: {type: "object", properties: {x: {type: "number", maximum}, y: {type: "number", maximum}}}, formData, onChange});
        register(10, {x: 5, y: 1});
        render(<CustomUIContent id="w" />);
        act(() => register(20, {y: 2}));
        expect((screen.getAllByRole("spinbutton") as HTMLInputElement[]).map(input => input.value)).toEqual(["", "2"]);
        expect(CustomUIStore.Instance.getData("w")).toEqual({y: 2});
        expect(onChange).not.toHaveBeenCalled();
    });

    test.each([
        [
            "one choice",
            {
                enum: [
                    {id: 1, x: 0},
                    {id: 2, x: 0}
                ]
            },
            {x: 0, id: 1},
            {id: 2, x: 0}
        ],
        [
            "several choices",
            {
                type: "array",
                uniqueItems: true,
                items: {
                    enum: [
                        {id: 1, x: 0},
                        {id: 2, x: 0}
                    ]
                }
            },
            [{x: 0, id: 1}],
            [{id: 2, x: 0}]
        ]
    ])("a list of objects shows what the form holds, for %s", (_, field, start, expected) => {
        CustomUIStore.Instance.registerWidget("w", {schema: {type: "object", properties: {field}} as any, uiSchema: {field: {"ui:enumNames": ["one", "two"]}}, formData: {field: start}});
        const {container} = render(<CustomUIContent id="w" />);
        const select = container.querySelector("select")!;
        const shown = () => Array.from(select.selectedOptions, option => option.text);
        expect(shown()).toEqual(["one"]);

        const [one, two] = Array.from(select.options).slice(-2);
        one.selected = false;
        two.selected = true;
        fireEvent.change(select);
        expect(CustomUIStore.Instance.getData("w").field).toEqual(expected);
        expect(shown()).toEqual(["two"]);
    });

    test("shows data that the snippet changed in its own object", () => {
        const formData = {name: "a"};
        CustomUIStore.Instance.registerWidget("w", {schema: nameSchema, formData});
        render(<CustomUIContent id="w" />);
        formData.name = "b";
        act(() => CustomUIStore.Instance.update("w", formData));
        expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("b");
    });

    test("renders an empty fallback when no definition exists", () => {
        render(<CustomUIContent id="missing" />);
        expect(screen.getByText(/no definition/i)).toBeInTheDocument();
    });
});
