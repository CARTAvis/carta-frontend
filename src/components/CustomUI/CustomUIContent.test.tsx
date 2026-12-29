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
