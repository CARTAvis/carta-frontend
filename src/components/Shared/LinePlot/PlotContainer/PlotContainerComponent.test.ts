import {rs} from "@rstest/core";
import {type Chart} from "chart.js";

import {PlotType} from "enums";
import {type Point2D} from "models";

rs.mock("utilities", () => ({
    clamp: (value: number) => value,
    toExponential: (value: number) => `${value}`,
    toFixed: (value: number) => `${value}`
}));

import {type MultiPlotProps, PlotContainerComponent, type PlotContainerProps} from "./PlotContainerComponent";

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

// A top axis from 0 to 90 with ten ticks and labels of 12 characters, which need 12 * 6 + 5 = 77 px each.
// Chart.js runs afterTickToLabelConversion before it maps values to pixels for the current layout pass, so
// getPixelForValue still uses the width of the previous pass (staleWidth).
function topAxis(width: number, staleWidth: number) {
    const ticks = Array.from({length: 10}, (_, i) => ({value: i * 10, label: `17:56:21.${String(441 - i * 36).padStart(3, "0")}`}));
    return {min: 0, max: 90, width, ticks, getPixelForValue: (value: number) => (value / 90) * staleWidth};
}

function skipLinearLongTicks(axis: ReturnType<typeof topAxis>) {
    const component = new PlotContainerComponent({data: []});
    (component as unknown as {skipLinearLongTicks: (axis: unknown) => void}).skipLinearLongTicks(axis);
    return axis.ticks.map(tick => tick.value);
}

test("[unit] PlotContainerComponent skips every other top axis label when the current axis width is too narrow for them", () => {
    // 64 px between ticks now, though the previous layout pass had 100 px
    expect(skipLinearLongTicks(topAxis(640, 900))).toEqual([10, 30, 50, 70, 90]);
});

test("[unit] PlotContainerComponent keeps every top axis label when the current axis width has room for them", () => {
    // 100 px between ticks now, though the previous layout pass had 64 px
    expect(skipLinearLongTicks(topAxis(900, 640))).toEqual([0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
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

test("[unit] PlotContainerComponent handles missing top scale, nullish labels, multiline labels, and zero-range axes", () => {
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

    const zeroRangeAxis = {min: 50, max: 50, width: 400, ticks: [0, 10, 20, 30].map(value => ({value, label: "17:56:21.405"})), getPixelForValue: (value: number) => value};
    expect(skipLinearLongTicks(zeroRangeAxis)).toEqual([0, 10, 20, 30]);
});
