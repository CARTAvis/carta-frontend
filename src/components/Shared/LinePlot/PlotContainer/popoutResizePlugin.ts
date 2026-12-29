import {type Chart, type Plugin} from "chart.js";

const OBSERVERS = new WeakMap<Chart, ResizeObserver>();

/**
 * Makes a chart in a pop-out window follow the size of its container. Chart.js watches the container with the
 * `ResizeObserver` of the main window, which does not report the elements of another window.
 */
export const POPOUT_RESIZE_PLUGIN: Plugin = {
    id: "popoutResize",
    install: chart => {
        const container = chart.canvas?.parentElement;
        const popoutWindow = container?.ownerDocument.defaultView;
        if (!container || !popoutWindow || popoutWindow === window) {
            return;
        }
        const observer = new popoutWindow.ResizeObserver(() => chart.resize());
        observer.observe(container);
        OBSERVERS.set(chart, observer);
    },
    uninstall: chart => {
        OBSERVERS.get(chart)?.disconnect();
        OBSERVERS.delete(chart);
    }
};
