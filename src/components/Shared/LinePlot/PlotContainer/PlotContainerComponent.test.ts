import {rs} from "@rstest/core";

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

test("[unit] Points + Lines renders markers and connecting lines", () => {
    const component = new PlotContainerComponent({
        width: 120,
        height: 80,
        data: [{x: 1, y: 2}],
        plotType: PlotType.POINTS_AND_LINES,
        pointRadius: 3,
        borderWidth: 2
    });

    const chart = component.render() as any;
    expect(chart.props.data.datasets[0]).toMatchObject({
        pointRadius: 3,
        pointStyle: "circle",
        showLine: true,
        borderWidth: 2
    });
});

test("[unit] Points + Steps renders stepped lines with markers", () => {
    const steppedComponent = new PlotContainerComponent({
        width: 120,
        height: 80,
        data: [{x: 1, y: 2}],
        plotType: PlotType.POINTS_AND_STEPS,
        pointRadius: 3,
        borderWidth: 2
    });
    const steppedChart = steppedComponent.render() as any;
    expect(steppedChart.props.data.datasets[0]).toMatchObject({
        pointRadius: 3,
        pointStyle: "circle",
        showLine: true,
        stepped: "middle",
        borderWidth: 2
    });
});
