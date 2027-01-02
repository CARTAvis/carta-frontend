import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {RegionId} from "enums";
import {AppStore} from "stores";

import {StokesAnalysisWidgetStore} from "./StokesAnalysisWidgetStore";

test("requests the total intensity only while the fractional polarization is shown", () => {
    const frame = {hasStokes: true, frameInfo: {fileId: 0}, regionSet: {regions: [{regionId: RegionId.CURSOR}], focusedRegion: null}};
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, getFrame: () => frame} as unknown as AppStore);
    const widget = new StokesAnalysisWidgetStore();
    const getCoordinates = () => {
        const requirements = StokesAnalysisWidgetStore.addToRequirementsMap(new Map(), new Map([["stokes", widget]]));
        return requirements
            .get(0)
            ?.get(RegionId.CURSOR)
            ?.spectralProfiles.map(config => config.coordinate);
    };

    expect(getCoordinates()).toEqual(["Qz", "Uz"]);
    widget.setFractionalPolVisible(true);
    expect(getCoordinates()).toEqual(["Qz", "Uz", "Iz"]);
    widget.setFractionalPolVisible(false);
    expect(getCoordinates()).toEqual(["Qz", "Uz"]);
    rs.restoreAllMocks();
});

test("drops the X range when the spectral coordinate of the image changes, also outside the widget", () => {
    const makeFrame = (fileId: number, spectralCoordinate: string) => ({hasStokes: true, frameInfo: {fileId}, regionSet: {regions: [], focusedRegion: null}, spectralCoordinate});
    const appStore = observable({frames: [{}], activeFrame: makeFrame(0, "Radio velocity (km/s)"), getFrame: () => null});
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
    const widget = new StokesAnalysisWidgetStore();

    widget.setSharedXBounds(10, 20);
    runInAction(() => (appStore.activeFrame.spectralCoordinate = "Frequency (GHz)"));
    expect([widget.sharedMinX, widget.sharedMaxX]).toEqual([undefined, undefined]);

    // Another image is not a change of the coordinate
    widget.setSharedXBounds(1, 2);
    runInAction(() => (appStore.activeFrame = makeFrame(1, "Radio velocity (km/s)")));
    expect([widget.sharedMinX, widget.sharedMaxX]).toEqual([1, 2]);

    widget.dispose();
    rs.restoreAllMocks();
});
