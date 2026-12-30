import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

import {AppStore} from "stores";

import {ChannelMapLabelComponent} from "./ChannelMapLabelComponent";

const FREQUENCY_AXIS = {code: "FREQ", strings: {spectralString: "Frequency (LSRK): 101.6598 GHz", velocityString: "Velocity: 1000.0000 km/s", freqString: ""}};
const VELOCITY_AXIS = {code: "VRAD", strings: {spectralString: "Velocity (LSRK): 1000.0000 km/s", velocityString: "", freqString: "Frequency: 101.6598 GHz"}};
const VOPT_AXIS = {code: "VOPT", strings: {spectralString: "Optical velocity (LSRK): 1000.0000 km/s", velocityString: "", freqString: "Frequency: 101.6598 GHz"}};
const VELO_AXIS = {code: "VELO", strings: {spectralString: "Velocity (LSRK): 1000.0000 km/s", velocityString: "", freqString: "Frequency: 101.6598 GHz"}};

const RenderLabel = ({code, strings}: typeof FREQUENCY_AXIS, shown: "frequency" | "velocity") => {
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        channelMapStore: {
            displayedFrame: {spectralAxis: {type: {code}}, getFreqWithChannel: () => strings},
            shouldShowChannelString: false,
            shouldShowFrequencyString: shown === "frequency",
            shouldShowFrequencyStringUnit: true,
            shouldShowVelocityString: shown === "velocity",
            shouldShowVelocityStringUnit: true,
            font: 0,
            fontSize: 12
        }
    } as unknown as AppStore);
    const {container} = render(<ChannelMapLabelComponent {...({channel: 0, top: 0, left: 0, width: 50, height: 50, isDocked: true, isHighlighted: false} as any)} />);
    return container.textContent;
};

afterEach(() => rs.restoreAllMocks());

describe.each([
    ["frequency", FREQUENCY_AXIS],
    ["radio velocity", VELOCITY_AXIS],
    ["optical velocity", VOPT_AXIS],
    ["apparent velocity", VELO_AXIS]
])("channel map label of an image with a %s axis", (_, axis) => {
    test("shows the frequency", () => {
        expect(RenderLabel(axis, "frequency")).toBe("101.6598 GHz");
    });

    test("shows the velocity", () => {
        expect(RenderLabel(axis, "velocity")).toBe("1000.0000 km/s");
    });
});

test("shows no frequency for a velocity axis without a rest frequency", () => {
    expect(RenderLabel({code: "VRAD", strings: {spectralString: "Velocity (LSRK): 1000.0000 km/s", velocityString: "", freqString: ""}}, "frequency")).toBe("");
});
