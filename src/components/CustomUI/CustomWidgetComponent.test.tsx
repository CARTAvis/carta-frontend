import {render, screen} from "@testing-library/react";

import {CustomUIStore} from "stores/CustomUI/CustomUIStore";

import {CustomWidgetComponent} from "./CustomWidgetComponent";

describe("CustomWidgetComponent", () => {
    beforeEach(() => CustomUIStore.Instance.clear());

    test("exposes a 'custom' WidgetConfig type", () => {
        expect(CustomWidgetComponent.WidgetConfig.type).toBe("custom");
    });

    test("renders the content engine for its id", () => {
        CustomUIStore.Instance.registerWidget("w", {schema: {type: "object", properties: {name: {type: "string"}}}});
        render(<CustomWidgetComponent {...({id: "custom-ui-w", docked: true} as any)} />);
        expect(screen.getByRole("textbox")).toBeInTheDocument();
    });
});
