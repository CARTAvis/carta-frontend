import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";

import {WholePixelText} from "./WholePixelText";

describe("WholePixelText", () => {
    afterEach(() => rs.restoreAllMocks());

    test("is a whole number of pixels wide, also after the text changes", () => {
        rs.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            return {width: this.textContent === "WCS" ? 28.64 : 31} as DOMRect;
        });
        const {rerender} = render(<WholePixelText text="WCS" />);
        expect(screen.getByText("WCS").style.width).toBe("29px");
        rerender(<WholePixelText text="ICRS" />);
        expect(screen.getByText("ICRS").style.width).toBe("31px");
    });
});
