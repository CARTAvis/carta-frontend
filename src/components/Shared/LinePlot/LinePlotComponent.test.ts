import type * as React from "react";
import {Colors} from "@blueprintjs/core";

import {genMeanRmsMarkers, type LineMarker, LinePlotComponent, type LinePlotComponentProps} from "./LinePlotComponent";

describe("genMeanRmsMarkers", () => {
    test("generates a dashed mean line and a box of one standard deviation on each side", () => {
        const markers = genMeanRmsMarkers({mean: 0.5, stdDev: 0.2}, true);
        expect(markers).toEqual([
            {value: 0.5, id: "marker-mean", draggable: false, horizontal: false, color: Colors.GREEN4, dash: [5]},
            {value: 0.5, id: "marker-rms", draggable: false, horizontal: false, width: 0.2, opacity: 0.2, color: Colors.GREEN4}
        ]);
    });

    test("uses the light theme color", () => {
        expect(genMeanRmsMarkers({mean: 1, stdDev: 1}, false).map(marker => marker.color)).toEqual([Colors.GREEN2, Colors.GREEN2]);
    });

    test.each([
        ["no histogram", null],
        ["missing mean", {stdDev: 0.2}],
        ["missing standard deviation", {mean: 0.5}],
        ["zero standard deviation", {mean: 0.5, stdDev: 0}],
        ["negative standard deviation", {mean: 0.5, stdDev: -1}],
        ["NaN mean", {mean: NaN, stdDev: 0.2}]
    ])("generates no markers with %s", (_, histogram) => {
        expect(genMeanRmsMarkers(histogram, true)).toEqual([]);
    });
});

describe("LinePlotComponent PNG export of the mean/RMS markers", () => {
    // a 200 x 100 chart area showing x in [0, 10] and y in [0, 10]
    const makeComponent = (markers: LineMarker[]) => {
        const component = new LinePlotComponent({data: [], xMin: 0, xMax: 10, yMin: 0, yMax: 10, markers} as unknown as LinePlotComponentProps) as unknown as {
            chartArea: {left: number; right: number; top: number; bottom: number};
            genMeanRMSForPngPlot: (devicePixelRatio: number) => {mean?: {x1: number; y1: number; x2: number; y2: number}; RMS?: {x: number; y: number; width: number; height: number}};
            genVerticalLine: (
                marker: LineMarker,
                isHovering: boolean,
                markerColor: string,
                markerOpacity: number,
                valueCanvasSpace: number
            ) => React.ReactElement<{x: number; children: React.ReactElement<{x: number; width: number}>[]}> | undefined;
            getCanvasSpaceX: (value: number) => number;
        };
        component.chartArea = {left: 0, right: 200, top: 0, bottom: 100};
        return component;
    };

    test.each(["marker", "marker-smoothed"])("draws the horizontal markers of a profile across the chart width at the mean (%s)", prefix => {
        const {mean, RMS: rms} = makeComponent([
            {value: 5, id: `${prefix}-mean`, horizontal: true},
            {value: 5, id: `${prefix}-rms`, horizontal: true, width: 2}
        ]).genMeanRMSForPngPlot(1);
        expect(mean).toEqual(expect.objectContaining({x1: 0, x2: 200}));
        expect(mean?.y1).toBe(mean?.y2);
        expect(mean?.y1).toBeCloseTo(50.5);
        expect(rms).toEqual(expect.objectContaining({x: 0, width: 200}));
        expect(rms?.y).toBeCloseTo(30.5);
        expect(rms?.height).toBeCloseTo(40);
    });

    test("draws the vertical markers of a histogram across the chart height at the mean", () => {
        const {mean, RMS: rms} = makeComponent(genMeanRmsMarkers({mean: 5, stdDev: 1}, true)).genMeanRMSForPngPlot(1);
        expect(mean).toEqual(expect.objectContaining({y1: 0, y2: 100}));
        expect(mean?.x1).toBe(mean?.x2);
        expect(mean?.x1).toBeCloseTo(100.5);
        expect(rms).toEqual(expect.objectContaining({y: 0, height: 100}));
        expect(rms?.x).toBeCloseTo(80.5);
        expect(rms?.width).toBeCloseTo(40);
    });

    test("omits a mean outside the zoomed chart but keeps the clipped box, as on screen", () => {
        const vertical = makeComponent(genMeanRmsMarkers({mean: 11, stdDev: 2}, true)).genMeanRMSForPngPlot(1);
        expect(vertical.mean).toBeUndefined();
        expect(vertical.RMS).toEqual(expect.objectContaining({y: 0, height: 100}));
        expect((vertical.RMS?.x ?? 0) + (vertical.RMS?.width ?? 0)).toBeCloseTo(200);

        const horizontal = makeComponent([{value: -1, id: "marker-mean", horizontal: true}]).genMeanRMSForPngPlot(1);
        expect(horizontal.mean).toBeUndefined();

        const atEdge = makeComponent([{value: 10, id: "marker-mean", horizontal: false}]).genMeanRMSForPngPlot(1);
        expect(atEdge.mean?.x1).toBeCloseTo(200.5);
    });

    test("draws the same vertical box on screen as in the PNG export", () => {
        for (const mean of [5, 9.5, 0.2]) {
            const markers = genMeanRmsMarkers({mean, stdDev: 2}, true);
            const component = makeComponent(markers);
            const rmsMarker = markers.find(marker => marker.id === "marker-rms")!;
            const group = component.genVerticalLine(rmsMarker, false, "green", 0.2, component.getCanvasSpaceX(rmsMarker.value));
            const rect = group?.props.children[0];
            const {RMS: rms} = component.genMeanRMSForPngPlot(1);
            expect((group?.props.x ?? NaN) + (rect?.props.x ?? NaN)).toBeCloseTo(rms?.x ?? NaN);
            expect(rect?.props.width).toBeCloseTo(rms?.width ?? NaN);
        }
    });

    test("scales the geometry by the device pixel ratio and clips the box to the chart", () => {
        const {mean, RMS: rms} = makeComponent(genMeanRmsMarkers({mean: 9.5, stdDev: 2}, true)).genMeanRMSForPngPlot(2);
        expect(mean?.x1).toBeCloseTo(381);
        expect(mean?.y2).toBe(200);
        expect((rms?.x ?? 0) + (rms?.width ?? 0)).toBeCloseTo(400);
    });
});

test("LinePlotComponent stops dragging a marker at a custom boundary of zero", () => {
    const component = new LinePlotComponent({data: [], xMin: -10, xMax: 10, yMin: -10, yMax: 10} as unknown as LinePlotComponentProps);
    component.chartArea = {left: 0, right: 200, top: 0, bottom: 100};
    const marker: LineMarker = {value: 0, id: "marker", horizontal: false};

    expect(component.dragBoundsFuncVertical({x: 150, y: 0}, {...marker, dragCustomBoundary: {xMax: 0}}).x).toBeCloseTo(100, -1);
    expect(component.dragBoundsFuncVertical({x: 50, y: 0}, {...marker, dragCustomBoundary: {xMin: 0}}).x).toBeCloseTo(100, -1);
    expect(component.dragBoundsFuncHorizontal({x: 0, y: 20}, {...marker, dragCustomBoundary: {yMin: 0}}).y).toBeCloseTo(50, -1);
    expect(component.dragBoundsFuncHorizontal({x: 0, y: 80}, {...marker, dragCustomBoundary: {yMax: 0}}).y).toBeCloseTo(50, -1);
});

describe("LinePlotComponent PNG export", () => {
    test("draws the spectral lines solid after a dashed mean", () => {
        let dash: number[] = [];
        const strokes: number[][] = [];
        const context = {setLineDash: (value: number[]) => (dash = [...value]), stroke: () => strokes.push([...dash])};
        const ctx = new Proxy(context, {get: (target, key) => target[key as keyof typeof target] ?? (() => {}), set: () => true});
        const composedCanvas = {getContext: () => ctx, toBlob: () => {}};
        const ownerDocument = {createElement: () => composedCanvas, defaultView: window};
        const component = new LinePlotComponent({data: []} as unknown as LinePlotComponentProps);
        Object.assign(component, {
            plotRef: {canvas: {ownerDocument, width: 10, height: 10}},
            genChartBorder: () => undefined,
            genMeanRMSForPngPlot: () => ({mean: {dash: [5], color: "green", x1: 0, x2: 10, y1: 5, y2: 5}}),
            genSpectralLinesForPngPlot: () => [{x: 1, yBottom: 0, yTop: 10, color: "red", text: "CO"}]
        });

        component.exportImage();

        expect(strokes).toEqual([[5], []]);
    });
});
