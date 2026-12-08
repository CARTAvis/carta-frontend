import type {PropsWithChildren} from "react";
import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

rs.mock("components/Dialogs", () => ({
    DraggableDialogComponent: ({children}: PropsWithChildren) => children
}));

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            isDarkTheme: false,
            dialogStore: {
                dialogVisible: new Map([["external-page-dialog", true]]),
                externalPageDialogUrl: "https://example.test/",
                externalPageDialogTitle: "External page"
            }
        }
    }
}));

import {ExternalPageDialogComponent} from "./ExternalPageDialogComponent";

test("renders a titled iframe with the legacy fullscreen permission", () => {
    const {container} = render(<ExternalPageDialogComponent />);
    const frame = container.querySelector("iframe");

    expect(frame).toHaveAttribute("src", "https://example.test/");
    expect(frame).toHaveAttribute("allowfullscreen");
    expect(frame).not.toHaveAttribute("allow");
    expect(frame).toHaveAttribute("title", "External page");
});
