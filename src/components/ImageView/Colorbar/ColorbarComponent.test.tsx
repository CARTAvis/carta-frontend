import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

rs.mock("react-konva", () => {
    const stub = () => null;
    return {Layer: stub, Line: stub, Rect: stub, Stage: stub, Text: stub};
});

import {AppStore} from "stores";

import {ColorbarComponent} from "./ColorbarComponent";

describe("ColorbarComponent hover text", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        ["Jy/beam", "Colorscale: 1.20000e+0 Jy/beam"],
        ["", "Colorscale: 1.20000e+0"],
        [undefined, "Colorscale: 1.20000e+0"]
    ])("shows the value with the unit '%s'", (requiredUnit, expected) => {
        const {overlaySettings} = AppStore.Instance;
        overlaySettings.colorbar.setInteractive(true);
        const frame = {
            requiredUnit,
            shownUnit: requiredUnit,
            overlayStore: {viewHeight: 100, viewWidth: 100, padding: {left: 0, top: 0}, renderWidth: 80},
            colorbarStore: {height: 80, yOffset: 0, texts: [], positions: []},
            renderConfig: {colorscaleArray: []}
        };
        let component: any;
        const {container, rerender} = render(<ColorbarComponent ref={ref => (component = ref)} frame={frame as any} onCursorHoverValueChanged={rs.fn()} />);
        component.isHovering = true;
        component.setHoverInfoText("1.20000e+0");
        rerender(<ColorbarComponent ref={ref => (component = ref)} frame={{...frame} as any} onCursorHoverValueChanged={rs.fn()} />);

        expect(container.querySelector(".colorbar-info")?.textContent).toBe(expected);
    });
});
