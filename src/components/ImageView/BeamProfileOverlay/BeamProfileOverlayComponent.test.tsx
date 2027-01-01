import * as React from "react";
import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

import {BeamType, OverlayCorner} from "enums/overlay";

import {BeamProfileOverlayComponent, getBeamPlotProps} from "./BeamProfileOverlayComponent";

rs.mock("react-konva", () => {
    const reactApi = React;
    return {
        Ellipse: (props: {radiusX: number; radiusY: number}) => reactApi.createElement("beam-ellipse", {"data-radius-x": props.radiusX, "data-radius-y": props.radiusY}),
        Group: ({children}: {children?: React.ReactNode}) => reactApi.createElement("beam-group", null, children),
        Layer: reactApi.forwardRef(({children}: {children?: React.ReactNode}, ref: React.Ref<HTMLDivElement>) => reactApi.createElement("div", {ref}, children)),
        Line: () => null,
        Stage: ({children}: {children?: React.ReactNode}) => reactApi.createElement("beam-stage", null, children)
    };
});
rs.mock("stores", () => ({
    AppStore: Object.defineProperty({}, "Instance", {
        configurable: true,
        get: () => ({contourFrames: new Map(), imageRatio: 1, updateLayerPixelRatio: rs.fn()})
    })
}));
rs.mock("utilities", () => ({getColorForTheme: (color: string) => color}));

describe("BeamProfileOverlayComponent", () => {
    test("renders the beam from each channel's beam metadata", () => {
        const frame = {
            frameInfo: {fileId: 1},
            chosen: {channel: 0, stokes: 0},
            effectiveZoomLevel: {x: 1, y: 1},
            spatialReference: null,
            spatialTransform: null,
            getDirectionOfPositionAngle: () => Math.PI / 2,
            overlayBeamSettings: {color: "#ffffff", type: BeamType.Open, width: 1, shiftX: 0, shiftY: 0},
            renderWidth: 100,
            renderHeight: 100,
            beamOf: rs.fn(({channel}: {stokes?: number; channel?: number}) => ({
                x: channel === 3 ? 4 : 10,
                y: 2,
                angle: 0,
                overlayBeamSettings: {isVisible: true}
            }))
        };
        const renderBeam = (channel: number) => render(<BeamProfileOverlayComponent frame={frame as any} channel={channel} top={0} left={0} docked={false} />);
        const firstPanel = renderBeam(3);
        const secondPanel = renderBeam(7);
        expect(frame.beamOf.mock.calls.map(([options]) => options.channel)).toEqual([3, 7]);
        expect(firstPanel.container.querySelector("beam-ellipse")?.getAttribute("data-radius-x")).toBe("2");
        expect(secondPanel.container.querySelector("beam-ellipse")?.getAttribute("data-radius-x")).toBe("5");
    });

    test("does not render a beam when its overlay is hidden", () => {
        const frame = {
            frameInfo: {fileId: 1},
            chosen: {channel: 0, stokes: 0},
            effectiveZoomLevel: {x: 1, y: 1},
            spatialReference: null,
            spatialTransform: null,
            getDirectionOfPositionAngle: () => Math.PI / 2,
            overlayBeamSettings: {color: "#ffffff", type: BeamType.Open, width: 1, shiftX: 0, shiftY: 0},
            renderWidth: 100,
            renderHeight: 100,
            beamOf: rs.fn(() => ({x: 4, y: 2, angle: 0, overlayBeamSettings: {isVisible: false}}))
        };

        const rendered = render(<BeamProfileOverlayComponent frame={frame as any} channel={3} top={0} left={0} docked={false} />);

        expect(rendered.container).toBeEmptyDOMElement();
    });

    test("places the beam box at its corner", () => {
        const frame = {
            frameInfo: {fileId: 1},
            chosen: {channel: 0, stokes: 0},
            effectiveZoomLevel: {x: 2, y: 2},
            spatialReference: null,
            spatialTransform: null,
            getDirectionOfPositionAngle: () => Math.PI / 2,
            overlayBeamSettings: {color: "#ffffff", type: BeamType.Open, width: 1, corner: OverlayCorner.TopRight, shiftX: 5, shiftY: 0},
            renderWidth: 100,
            renderHeight: 100,
            // A round beam of 10 image pixels spans 20 screen pixels at zoom 2
            beamOf: () => ({x: 10, y: 10, angle: 0, overlayBeamSettings: {isVisible: true}})
        };
        const box = getBeamPlotProps(frame as any, 10 / devicePixelRatio)?.box;
        expect(box?.left).toBeCloseTo(65);
        expect(box?.top).toBeCloseTo(10);
        expect(box?.width).toBeCloseTo(20);
    });
});
