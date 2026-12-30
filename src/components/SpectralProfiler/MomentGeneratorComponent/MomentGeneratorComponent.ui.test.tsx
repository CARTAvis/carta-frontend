import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {AppStore} from "stores";
import {type SpectralProfileWidgetStore} from "stores/Widgets";

import {MomentGeneratorComponent} from "./MomentGeneratorComponent";

function makeWidgetStore(isIntensityConvertible: boolean, displayIntensityUnit: string) {
    const frame = {
        frameInfo: {fileId: 1},
        filename: "cube.fits",
        numChannels: 10,
        requiredUnit: "K",
        spectralUnitStr: "GHz",
        isSpectralAxisNonlinear: false,
        isRequestingMoments: false,
        requestingMomentsProgress: 1
    };
    return {
        effectiveFrame: frame,
        fileId: 1,
        frameOptions: [{value: 1, label: "cube.fits"}],
        momentRegionId: -1,
        momentRegionInfo: "Image",
        momentRegionOptions: [{value: -1, label: "Image"}],
        isSelectingMomentChannelRange: false,
        isSelectingMomentMaskRange: false,
        displayChannelValueRange: [100, 200],
        displayMaskRange: [1000, 1500],
        momentMask: CARTA.MomentMask.Include,
        selectedMoments: [],
        supportedSelectedMoments: [],
        isMomentRegionValid: true,
        isXAxisRestFrameActive: false,
        isYAxisRestFrameActive: false,
        isIntensityConvertible,
        displayIntensityUnit,
        isMomentSelected: () => false,
        isMomentSupported: () => true
    } as unknown as SpectralProfileWidgetStore;
}

describe("MomentGeneratorComponent", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            getFrameIndex: () => 0,
            animatorStore: {isAnimationActive: false},
            widgetsStore: {isSpectralWidgetStreamingData: false},
            preferenceStore: {spectralSystem: "", spectralType: "", spectralUnit: ""}
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("shows the displayed intensity unit when the profile unit is converted", () => {
        render(<MomentGeneratorComponent widgetStore={makeWidgetStore(true, "mK")} />);

        expect(screen.getByTestId("moment-generator-mask-range-info").textContent).toBe("(mK)");
    });

    test("falls back to the native image unit when the profile unit is not convertible", () => {
        render(<MomentGeneratorComponent widgetStore={makeWidgetStore(false, "mK")} />);

        expect(screen.getByTestId("moment-generator-mask-range-info").textContent).toBe("(K)");
    });

    test("warns only when the mask is inaccurate at some channels", () => {
        const widgetStore = makeWidgetStore(true, "mK");
        const {rerender} = render(<MomentGeneratorComponent widgetStore={widgetStore} />);
        expect(screen.queryByTestId("moment-generator-mask-warning")).toBeNull();

        rerender(<MomentGeneratorComponent widgetStore={{...widgetStore, maskConversionWarning: [0.35, 2.86]} as unknown as SpectralProfileWidgetStore} />);
        expect(screen.getByTestId("moment-generator-mask-warning").textContent).toContain("35% to 286%");
    });

    test.each([true, false])("shows whether previous moment images are kept: %s", shouldKeep => {
        render(<MomentGeneratorComponent widgetStore={Object.assign(makeWidgetStore(true, "mK"), {shouldKeep})} />);

        expect(screen.getByLabelText<HTMLInputElement>("Keep previous moment image(s)").checked).toBe(shouldKeep);
    });
});
