import * as React from "react";
import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {RegionId, SmoothingType} from "enums";
import {AppStore, SpatialProfileStore} from "stores";
import {SpatialProfileWidgetStore} from "stores/Widgets";

import {SpatialProfilerComponent} from "./SpatialProfilerComponent";

const CreateFrame = (fileId: number, filename: string): any => {
    const cursorRegion = {regionId: RegionId.CURSOR, center: {x: 2, y: 50}};
    return {
        filename,
        frameInfo: {fileId, fileInfoExtended: {width: 10, height: 100}},
        pixelValueDecimals: () => 5,
        requiredFrameView: {xMin: 0, xMax: 10, yMin: 0, yMax: 100},
        regionSet: {regions: [cursorRegion], focusedRegion: null},
        getRegion: () => cursorRegion,
        getRegionProperties: () => [],
        getCursorInfo: (posImageSpace: {x: number; y: number}) => ({posImageSpace})
    };
};

const FindPlot = (node: React.ReactNode): React.ReactElement<{imageName: string; topAxisTickFormatter?: unknown; markers: {id: string}[]}> | undefined => {
    if (!React.isValidElement<{children?: React.ReactNode; plotName?: string}>(node)) {
        return undefined;
    }
    return node.props.plotName ? (node as any) : React.Children.toArray(node.props.children).map(FindPlot).find(Boolean);
};

/** Shows the Y profile of cube.fits, which is 10 pixels wide and 100 pixels high, while iquv.fits is the active image. */
const CreateProfiler = () => {
    const frames = [CreateFrame(0, "cube.fits"), CreateFrame(1, "iquv.fits")];
    const profile = new SpatialProfileStore(0, RegionId.CURSOR);
    const values = Float32Array.from({length: 100}, (_, index) => index);
    profile.update(0, {x: 2, y: 50, value: 50, profiles: [{}]}, ["y"]);
    profile.setProfile("y", {coordinate: "y", start: 0, end: 100, mip: 1, values} as any);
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
    return {frames, profile, widgetStore, component: new SpatialProfilerComponent({id: "profiler", docked: true} as any)};
};

describe("SpatialProfilerComponent", () => {
    let component: SpatialProfilerComponent | undefined;

    afterEach(() => {
        component?.componentWillUnmount();
        rs.restoreAllMocks();
    });

    test("names the image of the profile in the export, not the active image", () => {
        component = CreateProfiler().component;
        expect(FindPlot(component.render())?.props.imageName).toBe("cube.fits");
    });

    test("draws the plot again when the precision, the system or the format of the WCS labels changes", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        const cursor = observable({precision: 2, text: "1"});
        const shown = observable({shownSky: {system: "ICRS"}, shownFormats: {x: "hms", y: "dms"}});
        Object.assign(AppStore.Instance, {overlaySettings: {numbers: {withPrecision: (format: string) => `${format}.*`}}});
        Object.defineProperties(profiler.frames[0], {shownSky: {get: () => shown.shownSky}, shownFormats: {get: () => shown.shownFormats}});
        Object.assign(profiler.frames[0], {isValidWcs: true, getCursorInfo: () => ({infoWCS: {x: cursor.text, y: cursor.text}, precision: {x: 0, y: cursor.precision}})});
        Object.assign(profiler.frames[0].regionSet.regions[0], {regionType: CARTA.RegionType.POINT});

        // The plot is drawn again for another function.
        const render = () => FindPlot(component!.render())?.props.topAxisTickFormatter;
        const isDrawnAgainAfter = (change: () => void) => {
            const previous = render();
            runInAction(change);
            return render() !== previous;
        };
        expect(render()).toBeInstanceOf(Function);
        expect(isDrawnAgainAfter(() => (cursor.text = "2"))).toBe(false);
        expect(isDrawnAgainAfter(() => (shown.shownFormats.x = "d"))).toBe(false);
        expect(isDrawnAgainAfter(() => (cursor.precision = 3))).toBe(true);
        expect(isDrawnAgainAfter(() => (shown.shownSky.system = "GALACTIC"))).toBe(true);
        expect(isDrawnAgainAfter(() => (shown.shownFormats.y = "d"))).toBe(true);
    });

    test("zooms a Y profile past the width of the image", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        profiler.widgetStore.setXBounds(40, 90);
        expect(component.plotData).toMatchObject({xMin: 40, xMax: 90});
    });

    test.each([
        ["blank", NaN, "N/A", []],
        ["constant", 0.1, "0.1 / 0", ["marker-mean", "marker-rms"]]
    ])("shows the mean and RMS of a %s profile", (_name, value, text, markerIds) => {
        const profiler = CreateProfiler();
        component = profiler.component;
        profiler.profile.setProfile("y", {coordinate: "y", start: 0, end: 100, mip: 1, values: new Float32Array(100).fill(value)} as any);
        profiler.widgetStore.setXBounds(0, 99);
        profiler.widgetStore.setMeanRmsVisible(true);

        expect((component as any).genProfilerInfo()).toEqual([` Mean/RMS: ${text}`]);
        const markers = FindPlot(component.render())?.props.markers.map(marker => marker.id);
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
        expect((component as any).genProfilerInfo()[0]).toBe("Data: (Image: 50 px, 7)");
    });
});
