import {rs} from "@rstest/core";
import {Subject} from "rxjs";

import {ContourWebGLService} from "services";
import {AppStore} from "stores";

import {ContourViewComponent, getContourZoomParameters} from "./ContourViewComponent";

describe("contour zoom parameters", () => {
    test("preserves screen-space thickness for independent axis zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 4});
    });

    test("includes the spatial transform scale in the screen-space zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5, 0.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 2});
    });
});

test("a contour view stops listening to the contour stream when it unmounts", () => {
    const contourStream = new Subject();
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({backendService: {contourStream}, contourFrames: new Map()} as unknown as AppStore);
    rs.spyOn(ContourWebGLService, "Instance", "get").mockReturnValue({gl: {}} as ContourWebGLService);
    const view = new ContourViewComponent({docked: true, frame: {}, row: 0, column: 0} as any);
    Object.assign(view, {canvas: {}, triggerUpdate: rs.fn()});

    view.componentDidMount();
    expect(contourStream.observed).toBe(true);
    view.componentWillUnmount?.();
    expect(contourStream.observed).toBe(false);
    rs.restoreAllMocks();
});
