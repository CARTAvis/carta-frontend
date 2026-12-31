import {rs} from "@rstest/core";

import {AlertStore} from "stores";

import {initWebGL2} from "./webgl";

test("tells the user once to load the page again when the browser takes the graphics away", () => {
    const canvases: HTMLCanvasElement[] = [];
    rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
        canvases.push(this);
        return {} as never;
    });
    const showAlert = rs.fn();
    rs.spyOn(AlertStore, "Instance", "get").mockReturnValue({showAlert} as unknown as AlertStore);
    initWebGL2();
    initWebGL2();
    expect(showAlert).not.toHaveBeenCalled();
    canvases.forEach(canvas => canvas.dispatchEvent(new Event("webglcontextlost")));
    expect(showAlert).toHaveBeenCalledTimes(1);
    expect(showAlert.mock.calls[0][0]).toContain("load the page again");
});
