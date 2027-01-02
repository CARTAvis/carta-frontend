import {render, screen} from "@testing-library/react";

import {CustomUIStore} from "stores/CustomUI/CustomUIStore";
import {DialogStore} from "stores/DialogStore/DialogStore";

import {CustomDialogComponent} from "./CustomDialogComponent";

describe("CustomDialogComponent", () => {
    beforeEach(() => {
        CustomUIStore.Instance.clear();
        DialogStore.Instance.dialogVisible.clear();
    });

    test("renders a dialog only for open dialog-surface definitions", () => {
        CustomUIStore.Instance.registerDialog("d", {title: "D", schema: {type: "object", properties: {name: {type: "string"}}}});
        const {container, rerender} = render(<CustomDialogComponent />);
        expect(container.querySelector("[data-dialog-id='custom-ui-d']")).toBeNull();

        DialogStore.Instance.dialogVisible.set("custom-ui-d", true);
        rerender(<CustomDialogComponent />);
        expect(container.querySelector("[data-dialog-id='custom-ui-d']")).toBeInTheDocument();
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    });
});
