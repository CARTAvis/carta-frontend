import {rs} from "@rstest/core";
import {type Chart} from "chart.js";

import {POPOUT_RESIZE_PLUGIN} from "./popoutResizePlugin";

function install(chart: unknown) {
    POPOUT_RESIZE_PLUGIN.install?.(chart as Chart, {}, {});
}

function uninstall(chart: unknown) {
    POPOUT_RESIZE_PLUGIN.uninstall?.(chart as Chart, {}, {});
}

describe("popoutResizePlugin", () => {
    test("resizes a chart in a pop-out window with the observer of that window, until the chart is removed", () => {
        const observer = {observe: rs.fn(), disconnect: rs.fn()};
        let onResize = () => {};
        const popoutWindow = {
            ResizeObserver: function (callback: () => void) {
                onResize = callback;
                return observer;
            }
        };
        const container = {ownerDocument: {defaultView: popoutWindow}};
        const chart = {canvas: {parentElement: container}, resize: rs.fn()};

        install(chart);
        expect(observer.observe).toHaveBeenCalledWith(container);
        onResize();
        expect(chart.resize).toHaveBeenCalledTimes(1);

        uninstall(chart);
        expect(observer.disconnect).toHaveBeenCalledTimes(1);
    });

    test("leaves a chart in the main window to Chart.js", () => {
        const container = document.createElement("div");
        const chart = {canvas: {parentElement: container}, resize: rs.fn()};
        const observe = rs.fn();
        rs.stubGlobal("ResizeObserver", function () {
            return {observe};
        });
        install(chart);
        expect(observe).not.toHaveBeenCalled();
        rs.unstubAllGlobals();
    });
});
