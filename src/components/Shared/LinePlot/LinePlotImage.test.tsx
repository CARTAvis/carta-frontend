import * as React from "react";
import {rs} from "@rstest/core";
import {act, render} from "@testing-library/react";

import {AppStore, PlotImages} from "stores";

import {LinePlotComponent} from "./LinePlotComponent";

describe("LinePlotComponent image for scripts", () => {
    const originalResizeObserver = window.ResizeObserver;
    const originalIntersectionObserver = window.IntersectionObserver;

    beforeEach(() => {
        const mockObserver = rs.fn(() => ({observe: rs.fn(), disconnect: rs.fn()}));
        window.ResizeObserver = mockObserver as unknown as typeof ResizeObserver;
        window.IntersectionObserver = mockObserver as unknown as typeof IntersectionObserver;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({preferenceStore: {hasTransparentImageBackground: false}} as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        window.ResizeObserver = originalResizeObserver;
        window.IntersectionObserver = originalIntersectionObserver;
    });

    test("is offered while the plot is mounted, and is drawn from the chart without a download", () => {
        const ref = React.createRef<LinePlotComponent>();
        const {rerender, unmount} = render(<LinePlotComponent ref={ref} plotId="histogram-0" imageName="cube.fits" plotName="histogram" />);
        expect(PlotImages.Instance.list()).toEqual([expect.objectContaining({plotId: "histogram-0", imageName: "cube.fits", plotName: "histogram", isDrawn: false})]);

        const chartCanvas = document.createElement("canvas");
        chartCanvas.width = 400;
        chartCanvas.height = 300;
        rerender(<LinePlotComponent ref={ref} plotId="histogram-0" data={[{x: 0, y: 1}]} />);
        act(() => ref.current!.resize(400, 300));
        ref.current!.onPlotRefUpdated({canvas: chartCanvas});
        const drawImage = rs.fn();
        const context = new Proxy({drawImage} as Record<string, unknown>, {get: (target, key: string) => target[key] ?? rs.fn(), set: () => true});
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);
        rs.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/png;base64,AA==");
        const toBlob = rs.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(() => {});

        expect(PlotImages.Instance.imageOf("histogram-0")).toEqual(expect.objectContaining({dataUrl: "data:image/png;base64,AA==", width: 400, height: 300, isDrawn: true}));
        expect(drawImage).toHaveBeenCalledWith(chartCanvas, 0, 0);
        expect(toBlob).not.toHaveBeenCalled();
        ref.current!.exportImage();
        expect(toBlob).toHaveBeenCalledTimes(1);

        unmount();
        expect(PlotImages.Instance.list()).toEqual([]);
    });
});
