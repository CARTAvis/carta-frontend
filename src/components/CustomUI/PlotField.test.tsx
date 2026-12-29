import {rs} from "@rstest/core";
import {act, render} from "@testing-library/react";
import {Chart, type Plugin} from "chart.js";

import {AppStore, CustomUIStore} from "stores";

import {CustomUIContent} from "./CustomUIContent";
import {PlotField} from "./PlotField";

// Compare charts with ===, because a failing toBe would try to print them, without end
const chartIn = (container: HTMLElement) => Chart.getChart(container.querySelector("canvas") as HTMLCanvasElement);

describe("PlotField", () => {
    beforeEach(() => {
        rs.stubGlobal(
            "ResizeObserver",
            rs.fn(() => ({observe: rs.fn(), unobserve: rs.fn(), disconnect: rs.fn()}))
        );
    });
    afterEach(() => {
        CustomUIStore.Instance.clear();
        rs.unstubAllGlobals();
    });

    test("draws a plot that a snippet made with carta.ui.plot, and its updates", () => {
        AppStore.Instance.ui.plot("p", {type: "bar", data: {labels: ["a", "b"], datasets: [{data: [1, 2]}]}, options: {plugins: {title: {display: true, text: "Flux"}}}});
        const {container} = render(<CustomUIContent id="p" />);
        const chart = chartIn(container);
        expect(chart?.getDatasetMeta(0).data).toHaveLength(2);
        expect(chart?.isPluginEnabled("title")).toBe(true);
        expect(container.querySelector("button")).toBeNull();

        act(() => AppStore.Instance.ui.update("p", {plot: {type: "bar", data: {labels: ["a", "b", "c"], datasets: [{data: [1, 2, 3]}]}}}));
        expect(chartIn(container)?.getDatasetMeta(0).data).toHaveLength(3);
    });

    test("draws a plot again when the snippet changed the data of its own configuration", () => {
        const {ui} = AppStore.Instance;
        const plot = {type: "bar" as const, data: {labels: ["a"], datasets: [{data: [1]}]}};
        ui.plot("p", plot);
        const {container} = render(<CustomUIContent id="p" />);
        plot.data.labels.push("b");
        plot.data.datasets[0].data.push(2);
        act(() => ui.plot("p", plot));
        expect(chartIn(container)?.getDatasetMeta(0).data).toHaveLength(2);

        const shown = ui.getData("p");
        shown.plot.data.labels.push("c");
        shown.plot.data.datasets[0].data.push(3);
        act(() => ui.update("p", shown));
        expect(chartIn(container)?.getDatasetMeta(0).data).toHaveLength(3);
    });

    test("applies all of a new configuration, on the same chart", () => {
        const {ui} = AppStore.Instance;
        const makePlot = (datasetStyle: object, options: object, plugins: Plugin[] = []) => ({type: "bar" as const, data: {labels: ["a"], datasets: [{data: [1], ...datasetStyle}]}, options, plugins});
        const callback = (label: string) => ({scales: {y: {ticks: {callback: () => label}}}});
        ui.plot("p", makePlot({backgroundColor: "red"}, {plugins: {title: {display: true, text: "Flux"}}, indexAxis: "y"}));
        const {container} = render(<CustomUIContent id="p" />);
        const chart = chartIn(container);

        act(() => ui.plot("p", makePlot({}, callback("old"))));
        expect(chartIn(container) === chart).toBe(true);
        expect(chart?.data.datasets[0].backgroundColor).toBeUndefined();
        expect(chart?.options.plugins?.title?.display).toBeFalsy();
        expect(chart?.options.indexAxis).toBe("x");
        expect(chart?.scales.y.ticks[0].label).toBe("old");

        // Only a function in it is new
        act(() => ui.plot("p", makePlot({}, callback("new"))));
        expect(chartIn(container) === chart).toBe(true);
        expect(chart?.scales.y.ticks[0].label).toBe("new");
    });

    test("keeps the chart when a live plot makes its plugins again, and starts plugins that are added", () => {
        const {ui} = AppStore.Instance;
        const makePlot = (...plugins: Plugin[]) => ({type: "bar" as const, data: {labels: ["a"], datasets: [{data: [1]}]}, plugins});
        const [oldUpdate, newUpdate, afterInit] = [rs.fn(), rs.fn(), rs.fn()];
        ui.plot("p", makePlot({id: "mine", afterUpdate: () => oldUpdate()}));
        const {container} = render(<CustomUIContent id="p" />);
        const chart = chartIn(container);

        act(() => ui.plot("p", makePlot({id: "mine", afterUpdate: () => newUpdate()})));
        expect(chartIn(container) === chart).toBe(true);
        expect(newUpdate).toHaveBeenCalled();
        oldUpdate.mockClear();
        chart?.update();
        expect(oldUpdate).not.toHaveBeenCalled();

        act(() => ui.plot("p", makePlot({id: "mine"}, {id: "added", afterInit})));
        expect(afterInit).toHaveBeenCalled();
    });

    test("gives the tooltip of a plot a size, so that it is drawn", () => {
        const {container} = render(<PlotField {...({formData: {type: "bar", data: {labels: ["a"], datasets: [{data: [1]}]}}} as any)} />);
        const tooltip = chartIn(container)?.tooltip;
        tooltip?.setActiveElements([{datasetIndex: 0, index: 0}], {x: 0, y: 0});
        expect(tooltip?.width).toBeGreaterThan(0);
        expect(tooltip?.height).toBeGreaterThan(0);
    });

    test("does not switch on tooltips and titles in the plots of CARTA itself", () => {
        expect(() => Chart.registry.getPlugin("tooltip")).toThrow();
        expect(() => Chart.registry.getPlugin("title")).toThrow();
    });

    test("renders safely with empty formData", () => {
        const {container} = render(<PlotField {...({} as any)} />);
        expect(chartIn(container)?.data.datasets).toEqual([]);
    });
});
