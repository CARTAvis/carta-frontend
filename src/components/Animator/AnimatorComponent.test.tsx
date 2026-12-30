import * as React from "react";
import {HTMLSelect} from "@blueprintjs/core";
import {rs} from "@rstest/core";

import {AnimationMode, NumericInputType} from "enums/animation";
import {AppStore} from "stores";

import {AnimatorComponent} from "./AnimatorComponent";

rs.mock("components/Shared", () => ({
    ResizeDetector: () => null,
    SafeNumericInput: () => null,
    ScrollShadow: () => null
}));
rs.mock("stores", () => ({
    AnimatorStore: {Instance: {}},
    AppStore: Object.defineProperty({}, "Instance", {configurable: true, get: () => undefined})
}));

describe("AnimatorComponent", () => {
    beforeEach(() => {
        rs.useFakeTimers();
    });

    afterEach(() => {
        rs.restoreAllMocks();
        rs.useRealTimers();
    });

    test("throttles channel changes and delivers the final value", () => {
        const frame = {
            frameInfo: {fileInfoExtended: {depth: 100_000}},
            setChannel: rs.fn()
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}} as any);
        const component = new AnimatorComponent({} as any);

        component.onChannelChanged(10);
        component.onChannelChanged(20);
        expect(frame.setChannel).toHaveBeenCalledTimes(1);
        expect(frame.setChannel).toHaveBeenLastCalledWith(10);

        rs.advanceTimersByTime(50);
        expect(frame.setChannel).toHaveBeenCalledTimes(2);
        expect(frame.setChannel).toHaveBeenLastCalledWith(20);

        component.componentWillUnmount();
    });

    test("applies normal channel changes immediately and cancels a pending throttled value", () => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        const appStore = {activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(15);
        appStore.channelMapStore.isChannelMapEnabled = false;
        component.onChannelChanged(20);

        expect(frame.setChannel).toHaveBeenCalledTimes(2);
        expect(frame.setChannel).toHaveBeenLastCalledWith(20);
        rs.advanceTimersByTime(50);
        expect(frame.setChannel).toHaveBeenCalledTimes(2);
        component.componentWillUnmount();
    });

    test("does not apply a pending channel change to a different active frame", () => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        const otherFrame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        const appStore = {activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(20);
        appStore.activeFrame = otherFrame;
        rs.advanceTimersByTime(50);
        expect(frame.setChannel).toHaveBeenCalledTimes(1);
        expect(otherFrame.setChannel).not.toHaveBeenCalled();
        component.componentWillUnmount();
    });

    test.each([7, 10])("preserves a later panel selection of channel %i", channel => {
        const frame = {
            requiredChannel: 0,
            channelSelectionToken: {},
            frameInfo: {fileInfoExtended: {depth: 100}},
            setChannel: rs.fn((selectedChannel: number) => {
                frame.requiredChannel = selectedChannel;
                frame.channelSelectionToken = {};
            })
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}} as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(20);
        frame.setChannel(channel);

        rs.advanceTimersByTime(50);

        expect(frame.requiredChannel).toBe(channel);
        expect(frame.setChannel).toHaveBeenCalledTimes(2);
        component.componentWillUnmount();
    });

    test("cancels the pending channel change on unmount", () => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}} as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(20);
        component.componentWillUnmount();
        rs.advanceTimersByTime(50);
        expect(frame.setChannel).toHaveBeenCalledTimes(1);
    });

    test.each([
        ["First", "onFirstClicked", 0],
        ["Last", "onLastClicked", 99],
        ["Next", "onNextClicked", 11],
        ["Previous", "onPrevClicked", 9]
    ])("keeps a later %s action after pending slider input", (_name, handler, expectedChannel) => {
        let selectedChannel = 5;
        const frame = {
            frameInfo: {fileInfoExtended: {depth: 100, stokes: 1}},
            channel: 5,
            stokes: 0,
            polarizations: [0],
            setChannel: rs.fn((channel: number) => {
                selectedChannel = channel;
            }),
            setChannels: rs.fn((channel: number) => {
                selectedChannel = channel;
            }),
            incrementChannels: rs.fn((delta: number) => {
                selectedChannel = (selectedChannel + delta + 100) % 100;
            })
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, animatorStore: {animationMode: AnimationMode.CHANNEL}, channelMapStore: {isChannelMapEnabled: true}} as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        rs.advanceTimersByTime(20);
        component.onChannelChanged(20);
        rs.advanceTimersByTime(10);

        (component as any)[handler]();
        expect(selectedChannel).toBe(expectedChannel);
        rs.advanceTimersByTime(50);
        expect(selectedChannel).toBe(expectedChannel);
        component.componentWillUnmount();
    });

    test.each([
        [-1, 99],
        [100, 0]
    ])("wraps channel %i to %i", (input, expected) => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, channelMapStore: {isChannelMapEnabled: false}} as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(input);
        expect(frame.setChannel).toHaveBeenLastCalledWith(expected);
        component.componentWillUnmount();
    });

    test.each([
        [4, 4],
        [6, 0],
        [-1, 5]
    ])("changes the polarization input %i to the polarization at index %i", (input, expected) => {
        // I, Q, U, V, Ptotal and Plinear. The input shows Plinear, which has the raw value 14.
        const frame = {
            frameInfo: {fileInfoExtended: {depth: 1, stokes: 4}},
            polarizations: [1, 2, 3, 4, 13, 14],
            requiredStokes: 14,
            requiredPolarizationIndex: 5,
            setStokesByIndex: rs.fn()
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: frame,
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 1},
            widgetsStore: {animatorWidgets: new Map()},
            timeSeriesStore: {elements: []},
            animatorStore: {step: 1, isAnimationActive: false, numericInputType: NumericInputType.FrameRate},
            channelMapStore: {isChannelMapEnabled: false}
        } as any);
        const component = new AnimatorComponent({} as any);
        component.width = 300;
        const findInput = (node: React.ReactNode): React.ReactElement<{value: number; min: number; max: number; onValueChange: (value: number) => void}> | undefined => {
            if (!React.isValidElement<{children?: React.ReactNode}>(node)) {
                return undefined;
            }
            if ((node.props as {onValueChange?: unknown}).onValueChange === component.onStokesChanged) {
                return node as any;
            }
            return React.Children.toArray(node.props.children).map(findInput).find(Boolean);
        };

        const inputProps = findInput(component.render())?.props;
        expect(inputProps).toMatchObject({value: 5, min: -1, max: 6});
        inputProps?.onValueChange(input);
        expect(frame.setStokesByIndex).toHaveBeenLastCalledWith(expected, true);
        component.componentWillUnmount();
    });

    test.each([false, true])("keeps the step buttons from use while an animation runs: %s", isAnimationActive => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: {frameInfo: {fileInfoExtended: {depth: 10, stokes: 1}}},
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 1},
            widgetsStore: {animatorWidgets: new Map()},
            timeSeriesStore: {elements: []},
            animatorStore: {step: 1, isAnimationActive, numericInputType: NumericInputType.FrameRate},
            channelMapStore: {isChannelMapEnabled: false}
        } as any);
        const component = new AnimatorComponent({} as any);
        component.width = 300;
        const disabledById = new Map<string, boolean | undefined>();
        const visit = (node: React.ReactNode) => {
            if (React.isValidElement<{children?: React.ReactNode; disabled?: boolean; "data-testid"?: string}>(node)) {
                disabledById.set(node.props["data-testid"] ?? "", node.props.disabled);
                React.Children.forEach(node.props.children, visit);
            }
        };
        visit(component.render());

        expect(["first", "previous", "next", "last"].map(name => disabledById.get(`animator-${name}-button`))).toEqual(Array(4).fill(isAnimationActive));
        expect(disabledById.get("animator-play-stop-button")).toBeFalsy();
        component.componentWillUnmount();
    });

    test.each([false, true])("selects the appropriate control with step two and channel-map mode %s", isChannelMapEnabled => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: {frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}}},
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 2},
            widgetsStore: {animatorWidgets: new Map()},
            timeSeriesStore: {elements: []},
            animatorStore: {step: 2, isAnimationActive: false, numericInputType: NumericInputType.FrameRate},
            channelMapStore: {isChannelMapEnabled}
        } as any);
        const component = new AnimatorComponent({} as any);
        const findSelect = (node: React.ReactNode): React.ReactElement<{value: string; disabled: boolean}> | undefined => {
            if (!React.isValidElement<{children?: React.ReactNode}>(node)) {
                return undefined;
            }
            if (node.type === HTMLSelect) {
                return node as React.ReactElement<{value: string; disabled: boolean}>;
            }
            return React.Children.toArray(node.props.children).map(findSelect).find(Boolean);
        };
        const select = findSelect(component.render());
        expect(select?.props.disabled).toBe(isChannelMapEnabled);
        expect(select?.props.value).toBe(isChannelMapEnabled ? NumericInputType.Step : NumericInputType.FrameRate);
        component.componentWillUnmount();
    });
});
