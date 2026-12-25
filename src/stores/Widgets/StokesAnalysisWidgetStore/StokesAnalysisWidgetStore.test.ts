import {rs} from "@rstest/core";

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
