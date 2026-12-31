import * as React from "react";
import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {RegionId, SmoothingType} from "enums";
import {AppStore, SpatialProfileStore} from "stores";
import {SpatialProfileWidgetStore} from "stores/Widgets";

import {SpatialProfilerComponent} from "./SpatialProfilerComponent";

const CreateFrame = (fileId: number, filename: string): any => {
    const cursorRegion = {regionId: RegionId.CURSOR, center: {x: 2, y: 50}};
    return {
        filename,
        frameInfo: {fileId, fileInfoExtended: {width: 10, height: 100}},
        requiredFrameView: {xMin: 0, xMax: 10, yMin: 0, yMax: 100},
        regionSet: {regions: [cursorRegion], focusedRegion: null},
        getRegion: () => cursorRegion,
        getRegionProperties: () => [],
        getCursorInfo: (posImageSpace: {x: number; y: number}) => ({posImageSpace})
    };
};

/** Shows the Y profile of cube.fits, which is 10 pixels wide and 100 pixels high, while iquv.fits is the active image. */
const CreateProfiler = (frameProps = {}) => {
    const frames = [{...CreateFrame(0, "cube.fits"), ...frameProps}, CreateFrame(1, "iquv.fits")];
    const profile = new SpatialProfileStore(0, RegionId.CURSOR);
    const values = Float32Array.from({length: 100}, (_, index) => index);
    profile.setProfile("y", {coordinate: "y", start: 0, end: 100, mip: 1, values} as any);
    Object.assign(profile, {x: 2, y: 50});
    const spatialProfileWidgets = new Map<string, SpatialProfileWidgetStore>();
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        frames,
        activeFrame: frames[1],
        getFrame: (fileId: number) => frames[fileId],
        spatialProfiles: new Map([["0-0", profile]]),
        widgetsStore: {spatialProfileWidgets, setWidgetTitle: rs.fn()}
    } as unknown as AppStore);
    const widgetStore = new SpatialProfileWidgetStore("y");
    widgetStore.setFileId(0);
    spatialProfileWidgets.set("profiler", widgetStore);
    return {frames, widgetStore, profile, component: new SpatialProfilerComponent({id: "profiler", docked: true} as any)};
};

describe("SpatialProfilerComponent", () => {
    let component: SpatialProfilerComponent | undefined;

    afterEach(() => {
        component?.componentWillUnmount();
        rs.restoreAllMocks();
    });

    const findPlot = (node: React.ReactNode): React.ReactElement<{imageName: string; markers: {id: string}[]}> | undefined => {
        if (!React.isValidElement<{children?: React.ReactNode; plotName?: string}>(node)) {
            return undefined;
        }
        return node.props.plotName ? (node as any) : React.Children.toArray(node.props.children).map(findPlot).find(Boolean);
    };

    test("names the image of the profile in the export, not the active image", () => {
        component = CreateProfiler().component;
        expect(findPlot(component.render())?.props.imageName).toBe("cube.fits");
    });

    test("zooms a Y profile past the width of the image", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        profiler.widgetStore.setXBounds(40, 90);
        expect(component.plotData).toMatchObject({xMin: 40, xMax: 90});
    });

    test.each([
        ["blank", NaN, "N/A", []],
        ["constant", 0.1, "1.0e-1 / 0.0", ["marker-mean", "marker-rms"]]
    ])("shows the mean and RMS of a %s profile", (_name, value, text, markerIds) => {
        const profiler = CreateProfiler();
        component = profiler.component;
        profiler.profile.setProfile("y", {coordinate: "y", start: 0, end: 100, mip: 1, values: new Float32Array(100).fill(value)} as any);
        profiler.widgetStore.setXBounds(0, 99);
        profiler.widgetStore.setMeanRmsVisible(true);

        expect((component as any).genProfilerInfo()).toEqual([` Mean/RMS: ${text}`]);
        const markers = findPlot(component.render())?.props.markers.map(marker => marker.id);
        expect(markers?.filter(id => /mean|rms/.test(id))).toEqual(markerIds);
    });

    test("computes the mean and RMS of a smoothed line profile over the shown samples", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        const {widgetStore, frames, profile} = profiler;
        Object.assign(frames[0].regionSet.regions[0], {regionType: CARTA.RegionType.LINE});
        const values = Float32Array.from([500, 1, 2, 3, 500]);
        profile.setProfile("y", {coordinate: "y", start: 0, end: 4, mip: 1, values, lineAxis: {axisType: CARTA.ProfileAxisType.Offset, crpix: 0, cdelt: 1, unit: "arcsec"}} as any);
        rs.spyOn(widgetStore.smoothingStore, "getSmoothingValues").mockImplementation((x, y) => ({x, y: y as Float32Array}));
        widgetStore.smoothingStore.setType(SmoothingType.BOXCAR);

        widgetStore.setXBounds(0, 4);
        expect(component.plotData?.ySmoothedMean).toBeCloseTo(201.2);
        widgetStore.setXBounds(1, 3);
        expect(component.plotData?.ySmoothedMean).toBeCloseTo(2);
        expect(component.plotData?.ySmoothedRms).toBeCloseTo(Math.sqrt(2 / 3));
    });

    test("ends a zoomed profile at the last pixel of the image", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        const {smoothingStore} = profiler.widgetStore;
        const getSmoothing = rs.spyOn(smoothingStore, "getSmoothingValues").mockReturnValue({x: [], y: undefined});
        smoothingStore.setType(SmoothingType.BOXCAR);
        (component as any).onResize(200, 100);
        profiler.widgetStore.setXBounds(95, 100);

        expect(component.plotData?.values).toEqual([95, 96, 97, 98, 99].map(x => ({x, y: x})));
        expect(getSmoothing).toHaveBeenLastCalledWith(expect.anything(), expect.anything(), 95, 99);

        // The points are averaged when there are more of them than pixels in the plot
        (component as any).onResize(3, 100);
        expect(component.plotData?.fullResolutionValues.at(-1)).toEqual({x: 99, y: 99});
    });

    test("shows the smoothed value of a Y profile at the row of a point region", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        Object.assign(profiler.frames[0].regionSet.regions[0], {regionType: CARTA.RegionType.POINT});
        const {smoothingStore} = profiler.widgetStore;
        Object.assign(smoothingStore, {
            getSmoothingPoint2DArray: () => [
                {x: 2, y: 2},
                {x: 50, y: 7}
            ]
        });
        smoothingStore.setType(SmoothingType.DECIMATION);
        expect((component as any).genProfilerInfo()[0]).toBe("Data: (Image: 50 px, 7.0)");
    });

    test("shows the value of its own polarization at a point region", () => {
        const profiler = CreateProfiler({hasStokes: true, requiredPolarizationInfo: "Stokes I"});
        component = profiler.component;
        const {widgetStore, frames, profile} = profiler;
        Object.assign(frames[0].regionSet.regions[0], {regionType: CARTA.RegionType.POINT});
        widgetStore.setSelectedStokes("U");
        // The backend sends a message for each polarization, in no fixed order
        const makeProfile = (coordinate: string) => ({coordinate, start: 0, end: 100, mip: 1, rawValuesFp32: new Uint8Array(400)});
        profile.updateFromStream({x: 2, y: 50, channel: 0, stokes: 2, value: 200, profiles: [makeProfile("Uy")]});
        profile.updateFromStream({x: 2, y: 50, channel: 0, stokes: 1, value: 100, profiles: [makeProfile("Qy")]});
        expect((component as any).genProfilerInfo()[0]).toBe("Data: (Image: 50 px, 2.0e+2)");

        // Switching to Stokes Q reads its own value from the same store
        widgetStore.setSelectedStokes("Q");
        expect((component as any).genProfilerInfo()[0]).toBe("Data: (Image: 50 px, 1.0e+2)");

        // A pixel value of 0 is displayed rather than omitted
        profile.updateFromStream({x: 2, y: 50, channel: 0, stokes: 1, value: 0, profiles: [makeProfile("Qy")]});
        expect((component as any).genProfilerInfo()[0]).toBe("Data: (Image: 50 px, 0.0)");
    });
});
