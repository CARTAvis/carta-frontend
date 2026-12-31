import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {AppStore} from "stores";
import {StokesAnalysisWidgetStore} from "stores/Widgets";

import {StokesAnalysisToolbarComponent} from "./StokesAnalysisToolbarComponent";

rs.mock("components", () => ({StokesAnalysisComponent: {WidgetConfig: {}}}));
rs.mock("components/Shared", () => ({RegionSelectorComponent: () => null, ScrollingRow: ({children}: {children: React.ReactNode}) => children}));

test("offers the fractional polarization by the files of the image that the widget is set to", () => {
    const frameOf = (fileId: number, types: CARTA.PolarizationType[]) => ({
        frameInfo: {fileId, fileInfoExtended: {stokes: types.length}},
        regionSet: {regions: []},
        stokesFiles: types.map(polarizationType => ({polarizationType}))
    });
    const frames = [frameOf(0, [CARTA.PolarizationType.I, CARTA.PolarizationType.Q, CARTA.PolarizationType.U]), frameOf(1, [CARTA.PolarizationType.Q, CARTA.PolarizationType.U])];
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames, activeFrame: frames[1], getFrame: (fileId: number) => frames[fileId]} as unknown as AppStore);
    const widgetStore = new StokesAnalysisWidgetStore();
    widgetStore.setFileId(0);

    render(<StokesAnalysisToolbarComponent widgetStore={widgetStore} id="stokes" />);

    expect(screen.getByRole("checkbox")).toBeEnabled();
    rs.restoreAllMocks();
});
