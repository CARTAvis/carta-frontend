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

const FindPlot = (node: React.ReactNode): React.ReactElement<{imageName: string; topAxisTickFormatter?: unknown}> | undefined => {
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
    return {frames, widgetStore, component: new SpatialProfilerComponent({id: "profiler", docked: true} as any)};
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
        const overlaySettings = observable({global: {explicitSystem: "ICRS"}, numbers: {formatStringX: "hms.*", formatStringY: "dms.*"}});
        Object.assign(AppStore.Instance, {overlaySettings});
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
        expect(isDrawnAgainAfter(() => (overlaySettings.numbers.formatStringX = "d.*"))).toBe(false);
        expect(isDrawnAgainAfter(() => (cursor.precision = 3))).toBe(true);
        expect(isDrawnAgainAfter(() => (overlaySettings.global.explicitSystem = "GALACTIC"))).toBe(true);
        expect(isDrawnAgainAfter(() => (overlaySettings.numbers.formatStringY = "d.*"))).toBe(true);
    });

    test("zooms a Y profile past the width of the image", () => {
        const profiler = CreateProfiler();
        component = profiler.component;
        profiler.widgetStore.setXBounds(40, 90);
        expect(component.plotData).toMatchObject({xMin: 40, xMax: 90});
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
});
