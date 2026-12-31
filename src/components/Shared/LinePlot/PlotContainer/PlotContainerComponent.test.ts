import {rs} from "@rstest/core";
import {Chart, LineElement, ScatterController} from "chart.js";

import {PlotType, PointShape} from "enums";
import {type Point2D} from "models";

rs.mock("utilities", () => ({
    clamp: (value: number) => value,
    toExponential: (value: number) => `${value}`,
    toFixed: (value: number) => `${value}`
}));

import {type MultiPlotProps, PlotContainerComponent, type PlotContainerProps, UPPER_LIMIT_LENGTH} from "./PlotContainerComponent";

test("[unit] PlotContainerComponent shouldComponentUpdate handles sparse spatial profile arrays", () => {
    const sparseSpatialProfile = new Array<Point2D | undefined>(3);
    sparseSpatialProfile[1] = {x: 1, y: 2};

    const currentProps: PlotContainerProps = {
        width: 120,
        height: 80,
        data: sparseSpatialProfile as Point2D[],
        multiColorSingleLineColors: []
    };
    const nextProps: PlotContainerProps = {
        ...currentProps,
        data: [
            {x: 0, y: 0},
            {x: 1, y: 2},
            {x: 2, y: 4}
        ]
    };

    const component = new PlotContainerComponent(currentProps);
    let shouldUpdate = false;

    expect(() => {
        shouldUpdate = component.shouldComponentUpdate(nextProps);
    }).not.toThrow();
    expect(shouldUpdate).toBe(true);
});

test("[unit] PlotContainerComponent treats two absent multicolor arrays as unchanged", () => {
    const currentProps: PlotContainerProps = {data: []};
    const nextProps: PlotContainerProps = {data: []};
    const component = new PlotContainerComponent(currentProps);

    expect(component.shouldComponentUpdate(nextProps)).toBe(false);
});

function profileMap(y: number): Map<string, MultiPlotProps> {
    const profile: MultiPlotProps = {imageName: "image", plotName: "profile", data: [{x: 0, y}], type: PlotType.STEPS};
    return new Map([["profile0", profile]]);
}

test("[unit] PlotContainerComponent skips an update when only absent data and an equal profile map are passed", () => {
    const component = new PlotContainerComponent({multiPlotPropsMap: profileMap(1)});

    expect(component.shouldComponentUpdate({multiPlotPropsMap: profileMap(1)})).toBe(false);
});

test("[unit] PlotContainerComponent updates when absent data comes with a changed profile map", () => {
    const component = new PlotContainerComponent({multiPlotPropsMap: profileMap(1)});

    expect(component.shouldComponentUpdate({multiPlotPropsMap: profileMap(2)})).toBe(true);
});

test("[unit] PlotContainerComponent updates when only the colours of a line in a profile map change", () => {
    const component = new PlotContainerComponent({multiPlotPropsMap: profileMap(1), multiColorMultiLinesColors: new Map([["profile0", ["#000000"]]])});

    expect(component.shouldComponentUpdate({multiPlotPropsMap: profileMap(1), multiColorMultiLinesColors: new Map([["profile0", ["#000000"]]])})).toBe(false);
    expect(component.shouldComponentUpdate({multiPlotPropsMap: profileMap(1), multiColorMultiLinesColors: new Map([["profile0", ["#808080"]]])})).toBe(true);
});

test("[unit] PlotContainerComponent removes overlapping WCS labels after the axes are fitted", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "17:56:21.405"});
    const [layoutPlugin] = component.render().props.plugins;
    const ctx = document.createElement("canvas").getContext("2d");
    rs.spyOn(ctx, "measureText").mockReturnValue({width: 70} as TextMetrics);
    const topScale = {
        ticks: [10, 70, 130].map(value => ({value, label: "17:56:21.405"})),
        getPixelForValue: (value: number) => value
    };
    const chart = {ctx, options: {font: {}}, scales: {"x-secondary": topScale}} as unknown as Chart;

    layoutPlugin.afterLayout(chart);

    expect(topScale.ticks.map(tick => tick.value)).toEqual([10, 130]);
});

test("[unit] PlotContainerComponent keeps WCS labels a fifth of their width apart", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "-21:57:56.95"});
    const [layoutPlugin] = component.render().props.plugins;
    const ctx = document.createElement("canvas").getContext("2d");
    rs.spyOn(ctx, "measureText").mockReturnValue({width: 70} as TextMetrics);

    // 7 px between 70 px labels: they no longer overlap, but they read as one string.
    const closeTicks = {
        ticks: [0, 77, 154, 231, 308].map(value => ({value, label: "-21:57:56.95"})),
        getPixelForValue: (value: number) => value
    };
    layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {"x-secondary": closeTicks}} as unknown as Chart);
    expect(closeTicks.ticks.map(tick => tick.value)).toEqual([0, 154, 308]);

    // 14 px, a fifth of the label width, is enough.
    const spacedTicks = {
        ticks: [0, 84, 168].map(value => ({value, label: "-21:57:56.95"})),
        getPixelForValue: (value: number) => value
    };
    layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {"x-secondary": spacedTicks}} as unknown as Chart);
    expect(spacedTicks.ticks.map(tick => tick.value)).toEqual([0, 84, 168]);
});

test("[unit] PlotContainerComponent uses a uniform stride when only some WCS labels vary in width", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "10:00:00.0"});
    const [layoutPlugin] = component.render().props.plugins;
    const ctx = document.createElement("canvas").getContext("2d");
    const widths = new Map([
        ["9:59:58.0", 70],
        ["9:59:59.0", 70],
        ["10:00:00.0", 64],
        ["10:00:01.0", 64],
        ["10:00:02.0", 64]
    ]);
    rs.spyOn(ctx, "measureText").mockImplementation(text => ({width: widths.get(text) ?? 64}) as TextMetrics);
    const topScale = {
        ticks: [
            {value: 0, label: "9:59:58.0"},
            {value: 70, label: "9:59:59.0"},
            {value: 140, label: "10:00:00.0"},
            {value: 210, label: "10:00:01.0"},
            {value: 280, label: "10:00:02.0"}
        ],
        getPixelForValue: (value: number) => value
    };
    const chart = {ctx, options: {font: {}}, scales: {"x-secondary": topScale}} as unknown as Chart;

    layoutPlugin.afterLayout(chart);

    expect(topScale.ticks.map(tick => tick.value)).toEqual([0, 140, 280]);
});

test("[unit] PlotContainerComponent increases the uniform stride on very narrow top axes", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "17:56:21.405"});
    const [layoutPlugin] = component.render().props.plugins;
    const ctx = document.createElement("canvas").getContext("2d");
    rs.spyOn(ctx, "measureText").mockReturnValue({width: 70} as TextMetrics);

    const threeTicks = {
        ticks: [10, 40, 70].map(value => ({value, label: "17:56:21.405"})),
        getPixelForValue: (value: number) => value
    };
    layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {"x-secondary": threeTicks}} as unknown as Chart);
    expect(threeTicks.ticks.map(tick => tick.value)).toEqual([70]);

    const fiveTicks = {
        ticks: [0, 30, 60, 90, 120].map(value => ({value, label: "17:56:21.405"})),
        getPixelForValue: (value: number) => value
    };
    layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {"x-secondary": fiveTicks}} as unknown as Chart);
    expect(fiveTicks.ticks.map(tick => tick.value)).toEqual([30, 120]);
});

test("[unit] PlotContainerComponent measures top axis labels with the tick font", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "17:56:21.405"});
    const [layoutPlugin] = component.render().props.plugins;
    const fontsSeen: string[] = [];
    const ctx = {
        font: "",
        save: rs.fn(),
        restore: rs.fn(),
        measureText: () => {
            fontsSeen.push(ctx.font);
            return {width: 50} as TextMetrics;
        }
    } as unknown as CanvasRenderingContext2D;
    const topScale = {
        options: {ticks: {font: {size: 16}}},
        ticks: [0, 80].map(value => ({value, label: "17:56:21.405"})),
        getPixelForValue: (value: number) => value
    };
    const chart = {ctx, options: {font: {}}, scales: {"x-secondary": topScale}} as unknown as Chart;

    layoutPlugin.afterLayout(chart);

    expect(fontsSeen.length).toBe(2);
    expect(fontsSeen.every(font => font.includes("16px"))).toBe(true);
});

test("[unit] PlotContainerComponent handles missing top scale, nullish labels, and multiline labels", () => {
    const component = new PlotContainerComponent({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => ""});
    const [layoutPlugin] = component.render().props.plugins;
    const ctx = document.createElement("canvas").getContext("2d");
    const measured: string[] = [];
    rs.spyOn(ctx, "measureText").mockImplementation(text => {
        measured.push(text);
        return {width: text === "wider line" ? 70 : 10} as TextMetrics;
    });

    expect(() => layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {}} as unknown as Chart)).not.toThrow();

    const topScale = {
        ticks: [
            {value: 0, label: undefined},
            {value: 20, label: null},
            {value: 40, label: ["short", "wider line"]},
            {value: 80, label: "short"}
        ],
        getPixelForValue: (value: number) => value
    };
    layoutPlugin.afterLayout({ctx, options: {font: {}}, scales: {"x-secondary": topScale}} as unknown as Chart);
    expect(measured).not.toContain("undefined");
    expect(measured).not.toContain("null");
    expect(topScale.ticks.map(tick => tick.value)).toEqual([20, 80]);
});

test("[unit] PlotContainerComponent leaves WCS top axis labels to its own skipping, not Chart.js autoSkip", () => {
    // Chart.js autoSkip runs before the axes are fitted and keeps ticks from the left, so it would decide which WCS
    // labels show before skipOverlappingTopAxisTicks sees them.
    const topAxisTicks = (props: ConstructorParameters<typeof PlotContainerComponent>[0]) => new PlotContainerComponent(props).render().props.options.scales["x-secondary"].ticks;

    expect(topAxisTicks({data: [], shouldShowTopAxis: true, topAxisTickFormatter: () => "17:56:21.405"}).autoSkip).toBe(false);
    expect(topAxisTicks({data: [], shouldShowTopAxis: true}).autoSkip).toBe(true);
});

test("[unit] PlotContainerComponent draws empty bins of a histogram on a log scale without changing the data", () => {
    const data = [
        {x: 0, y: 0},
        {x: 1, y: 3}
    ];
    const multiPlotPropsMap = new Map<string, MultiPlotProps>([["line", {data: [{x: 0, y: 0}], type: PlotType.STEPS} as MultiPlotProps]]);

    const {datasets} = new PlotContainerComponent({data, multiPlotPropsMap, isLogY: true, isHistogram: true}).render().props.data;

    expect(datasets.map(dataset => dataset.data)).toEqual([
        [
            {x: 0, y: 0.5},
            {x: 1, y: 3}
        ],
        [{x: 0, y: 0.5}]
    ]);
    expect(data[0].y).toBe(0);
    expect(multiPlotPropsMap.get("line")?.data[0].y).toBe(0);
});

test.each([
    ["between round values", [0.51, 0.55, 0.59], [0.51, 0.59]],
    ["below 1", [0.05, 0.06, 0.07, 0.15, 0.2, 0.3, 0.7], [0.05, 0.06, 0.07, 0.2, 0.3, 0.7]],
    ["below 1, with many ticks", [0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.2, 0.3], [0.01, 0.02, 0.1, 0.2]],
    ["from 0.5, which stands for a count of zero", [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.5, 2, 3], [1, 2, 3]],
    ["from 1", [1, 2, 5, 10, 15, 20], [1, 2, 5, 10, 20]],
    ["above 10, excluding non-multiples of 10", [10, 12.5, 15, 15.1, 20, 30], [10, 20, 30]],
    ["above 100, excluding fractional values", [100, 100.01, 150, 200], [100, 200]],
    ["below and above 1, with many ticks", [0.1, 0.2, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20], [1, 2, 10, 20]]
])("[unit] PlotContainerComponent keeps the round ticks of the log axis of a histogram %s", (_name, values, expected) => {
    const component = new PlotContainerComponent({
        data: [
            {x: 0, y: 1},
            {x: 1, y: 2}
        ],
        isHistogram: true
    }) as any;
    const axis = {ticks: values.map(value => ({value}))};

    component.filterLogTicks(axis);

    expect(axis.ticks.map(tick => tick.value)).toEqual(expected);
});

test.each([
    {plotType: PlotType.STEPS, x: [100, 80, 60, 40, 10], start: 50, end: 25},
    {plotType: PlotType.STEPS, x: [1, 2, 39.95, 40, 40.05], start: 39.5, end: 40.5},
    {plotType: PlotType.LINES, x: [100, 80, 60, 40, 10]}
])("[unit] $plotType draws only the isolated sample for x=$x", ({plotType, x, start, end}) => {
    // Cover uneven descending bins and a bin narrower than one pixel.
    const data = [2, 3, NaN, 5, NaN].map((y, i) => ({x: x[i], y}));
    const {plugins, data: plot} = new PlotContainerComponent({data, plotType, lineColor: "blue", borderWidth: 2}).render().props;
    const line = new LineElement({
        points: data.map(point => ({...point, skip: Number.isNaN(point.y)})),
        options: plot.datasets[0]
    });
    const ctx = document.createElement("canvas").getContext("2d")!;
    const move = rs.spyOn(ctx, "moveTo");
    const to = rs.spyOn(ctx, "lineTo");
    const arc = rs.spyOn(ctx, "arc");
    const plugin = plugins.find(({id}) => id === "isolatedSamples");
    plugin?.afterDatasetDraw({ctx, data: plot, chartArea: {left: 0, top: 0, right: 100, bottom: 10}}, {meta: {dataset: line, _parsed: data, xScale: {getPixelForValue: (value: number) => value}}, index: 0});
    if (plotType === PlotType.STEPS) {
        expect(move).toHaveBeenCalledExactlyOnceWith(start, 5);
        expect(to).toHaveBeenCalledExactlyOnceWith(end, 5);
        expect(arc).not.toHaveBeenCalled();
    } else {
        expect(arc).toHaveBeenCalledExactlyOnceWith(40, 5, expect.any(Number), 0, 2 * Math.PI);
        expect(move).not.toHaveBeenCalled();
    }
});

test("[unit] draws isolated samples in a multicolor line using their individual colors", () => {
    const data = [5, NaN, 3, NaN, 1].map((y, x) => ({x, y}));
    const colors = ["red", "black", "green", "black", "blue"];
    const {plugins, data: plot} = new PlotContainerComponent({data, plotType: PlotType.LINES, multiColorSingleLineColors: colors}).render().props;
    const ctx = document.createElement("canvas").getContext("2d")!;
    Chart.register(ScatterController);
    const chart = new Chart(ctx, {type: "scatter", data: plot, options: {responsive: false, animation: false}});
    try {
        const fills: string[] = [];
        rs.spyOn(ctx, "fill").mockImplementation(() => fills.push(String(ctx.fillStyle)));
        const plugin = plugins.find(({id}) => id === "isolatedSamples");
        plugin?.afterDatasetDraw(chart, {meta: chart.getDatasetMeta(0), index: 0});
        expect(fills).toEqual(["#ff0000", "#008000", "#0000ff"]);
    } finally {
        chart.destroy();
    }
});

test.each([PlotType.STEPS, PlotType.LINES])("[unit] %s keeps isolated samples at their positions after a zoomed chart is resized", plotType => {
    // Zoomed to x = 0-10. The bin at x = 10.5 spans 9.75-10.875, so Steps shows part of it.
    const isolated = [2, 10.5, 12, 14];
    const data = [0, 2, 4, 9, 10.5, 11.25, 12, 13, 14, 16].map(x => ({x, y: isolated.includes(x) ? 5 : NaN}));
    const {plugins, data: plot} = new PlotContainerComponent({data, plotType, lineColor: "blue", borderWidth: 2}).render().props;
    const ctx = document.createElement("canvas").getContext("2d")!;
    Chart.register(ScatterController);
    const scales = {x: {min: 0, max: 10}, y: {min: 0, max: 10}};
    const chart = new Chart(ctx, {type: "scatter", data: plot, options: {responsive: false, maintainAspectRatio: false, animation: false, scales}});
    try {
        chart.resize(300, 150);
        chart.resize(700, 150);
        expect(chart.width).toBe(700);

        const spans: number[][] = [];
        let start = 0;
        rs.spyOn(ctx, "moveTo").mockImplementation(x => (start = x));
        rs.spyOn(ctx, "lineTo").mockImplementation(x => spans.push([start, x]));
        rs.spyOn(ctx, "arc").mockImplementation(x => spans.push([x, x]));
        const plugin = plugins.find(({id}) => id === "isolatedSamples");
        plugin?.afterDatasetDraw(chart, {meta: chart.getDatasetMeta(0), index: 0});

        const {left, right} = chart.chartArea;
        const visible = spans.filter(span => span[1] > left && span[0] < right).map(span => span.map(x => chart.scales.x.getValueForPixel(x)));
        const expected =
            plotType === PlotType.STEPS
                ? [
                      [1, 3],
                      [9.75, 10.875]
                  ]
                : [[2, 2]];
        expect(visible).toHaveLength(expected.length);
        expected.flat().forEach((x, i) => expect(visible.flat()[i]).toBeCloseTo(x, 1));
    } finally {
        chart.destroy();
    }
});

test("[unit] a plot with errors gives them and the colors of the points to the chart", () => {
    const plots = new Map([
        [
            "1",
            {
                imageName: "",
                plotName: "curve",
                data: [
                    {x: 1, y: 2},
                    {x: 2, y: 3}
                ],
                type: PlotType.POINTS,
                borderColor: "red",
                errorRanges: [[1.5, 2.5], undefined],
                pointColors: ["red", "pink"]
            }
        ]
    ]);
    const chart = new PlotContainerComponent({width: 120, height: 80, multiPlotPropsMap: plots}).render() as any;
    expect(chart.props.data.datasets.at(-1)).toMatchObject({errorRanges: [[1.5, 2.5], undefined], pointBackgroundColor: ["red", "pink"]});
});

test("[unit] a log scale that is not of a histogram leaves out values of 0 and below, and does not change the data", () => {
    const data = [0, -2, 0.3].map((y, x) => ({x, y}));
    const {datasets} = new PlotContainerComponent({data, isLogY: true}).render().props.data;
    expect(datasets[0].data.map(({y}) => y)).toEqual([NaN, NaN, 0.3]);
    expect(data.map(({y}) => y)).toEqual([0, -2, 0.3]);
});

test("[unit] only the log scale of a histogram has no ticks below 1", () => {
    const ticksOf = (isHistogram: boolean) => {
        const axis = {ticks: [0.01, 0.1, 0.5, 1, 10, 100].map(value => ({value}))};
        new PlotContainerComponent({data: [], isLogY: true, isHistogram}).render().props.options.scales.y.afterBuildTicks(axis);
        return axis.ticks.map(({value}) => value);
    };
    expect(ticksOf(true)).toEqual([1, 10, 100]);
    expect(ticksOf(false)).toEqual([0.01, 0.1, 0.5, 1, 10, 100]);
});

test("[unit] the zero line has its own color for each axis, and is only drawn if asked for", () => {
    const gridOf = (props: PlotContainerProps, axis: "x" | "y", value: number) => {
        const {grid} = new PlotContainerComponent({data: [], zeroLineWidth: 3, ...props}).render().props.options.scales[axis];
        return [grid.color({tick: {value}}), grid.lineWidth({tick: {value}})];
    };
    const [gridColor] = gridOf({}, "y", 0);
    expect(gridOf({yZeroLineColor: "red"}, "y", 0)).toEqual([gridColor, 1]);
    expect(gridOf({yZeroLineColor: "red", shouldShowZeroLine: true}, "y", 0)).toEqual(["red", 3]);
    expect(gridOf({yZeroLineColor: "red", shouldShowZeroLine: true}, "y", 1)).toEqual([gridColor, 1]);
    // A plot with a zero line for y only has none for x. One with a color for x has it on both axes.
    expect(gridOf({yZeroLineColor: "red", shouldShowZeroLine: true}, "x", 0)).toEqual([gridColor, 1]);
    expect(gridOf({xZeroLineColor: "blue", shouldShowZeroLine: true}, "x", 0)).toEqual(["blue", 3]);
    expect(gridOf({xZeroLineColor: "blue", shouldShowZeroLine: true}, "y", 0)).toEqual(["blue", 3]);
});

/** Runs a plugin on a curve, with axes that have one pixel for each unit. The y axis is 100 pixels high. */
function drawWith(pluginId: string, curve: Partial<MultiPlotProps>, isLogY = false) {
    const plots = new Map([["1", {imageName: "", plotName: "curve", data: [], type: PlotType.POINTS, borderColor: "red", pointRadius: 2, ...curve}]]);
    const {data, plugins} = new PlotContainerComponent({multiPlotPropsMap: plots, isLogY}).render().props;
    const ctx = document.createElement("canvas").getContext("2d")!;
    const spies = {moveTo: rs.spyOn(ctx, "moveTo"), lineTo: rs.spyOn(ctx, "lineTo"), rect: rs.spyOn(ctx, "rect")};
    const meta = {
        xScale: {getPixelForValue: (value: number) => value},
        // As in Chart.js, 0 and below have no position on a logarithmic axis.
        yScale: {type: isLogY ? "logarithmic" : "linear", getPixelForValue: (value: number) => (isLogY && value <= 0 ? NaN : 100 - value)}
    };
    const plugin = plugins.find(({id}) => id === pluginId)!;
    (plugin.beforeDatasetDraw ?? plugin.afterDatasetDraw)!({ctx, data, chartArea: {left: 0, top: 0, right: 200, bottom: 100}} as unknown as Chart, {meta, index: 0} as any, {}, false as never);
    return {...spies, dataset: data.datasets[0]};
}

test("[unit] an error bar that goes to 0 or below ends at the lower edge of a log scale", () => {
    const curve = {
        data: [
            {x: 10, y: 5},
            {x: 20, y: -5}
        ],
        errorRanges: [
            [-1, 11],
            [-8, -2]
        ] as [number, number][]
    };
    const log = drawWith("errorBars", curve, true);
    expect(log.moveTo.mock.calls[0]).toEqual([10, 100]);
    expect(log.lineTo.mock.calls[0]).toEqual([10, 89]);
    expect([...log.moveTo.mock.calls, ...log.lineTo.mock.calls].every(([x]) => x < 15)).toBe(true);
    expect(drawWith("errorBars", curve).moveTo.mock.calls[0]).toEqual([10, 101]);
});

test("[unit] the errors of many points are a band, down to the lower edge of a log scale", () => {
    const errorColumns = [
        {x: [1, 2] as [number, number], y: [-4, 30] as [number, number], color: "red"},
        {x: [2, 3] as [number, number], y: [10, 20] as [number, number], color: "red"},
        {x: [3, 4] as [number, number], y: [-4, -1] as [number, number], color: "red"}
    ];
    // The first rectangle is the clip.
    expect(drawWith("errorBars", {errorColumns}, true).rect.mock.calls.slice(1)).toEqual([
        [1, 70, 1, 30],
        [2, 80, 1, 10]
    ]);
    expect(drawWith("errorBars", {errorColumns}).rect.mock.calls.slice(1)).toHaveLength(3);
});

test("[unit] an upper limit is an arrow that points down, and has no circle", () => {
    const data = [
        {x: 10, y: 50},
        {x: 20, y: 60}
    ];
    const {moveTo, lineTo, dataset} = drawWith("symbols", {data, upperLimits: [false, true]});
    expect(dataset.pointRadius).toEqual([2, 0]);
    expect(moveTo.mock.calls).toContainEqual([20, 40]);
    expect(lineTo.mock.calls).toContainEqual([20, 40 + UPPER_LIMIT_LENGTH]);
    expect(moveTo.mock.calls.every(([x]) => x > 15)).toBe(true);
});

test.each([
    [PointShape.Square, 4],
    [PointShape.Triangle, 3],
    [PointShape.Diamond, 4],
    [PointShape.Plus, 12],
    [PointShape.Star, 10]
])("[unit] draws the shape %s in place of the circles", (pointShape, cornerCount) => {
    const {lineTo, dataset} = drawWith("symbols", {data: [{x: 10, y: 50}], pointShape});
    expect(dataset.pointRadius).toBe(0);
    expect(lineTo).toHaveBeenCalledTimes(cornerCount);
    expect(lineTo.mock.calls.every(([x, y]) => Math.hypot(x - 10, y - 50) < 4)).toBe(true);
});

test("[unit] circles without upper limits are left to the chart", () => {
    const {moveTo, lineTo, dataset} = drawWith("symbols", {data: [{x: 10, y: 50}], upperLimits: [false]});
    expect(dataset.pointRadius).toBe(2);
    expect(moveTo).not.toHaveBeenCalled();
    expect(lineTo).not.toHaveBeenCalled();
});

test("[unit] the marks of a log scale that is not of a histogram are 1, 2 and 5, or only the powers of 10 on a long axis", () => {
    const marksOf = (decades: number[]) => {
        const axis = {ticks: decades.flatMap(decade => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit => ({value: digit * 10 ** decade})))};
        new PlotContainerComponent({data: [], isLogY: true}).render().props.options.scales.y.afterBuildTicks(axis);
        return axis.ticks.map(({value}) => Number(value.toPrecision(3)));
    };
    expect(marksOf([-2, -1])).toEqual([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]);
    expect(marksOf([-3, -2, -1, 0])).toEqual([0.001, 0.01, 0.1, 1]);
});
