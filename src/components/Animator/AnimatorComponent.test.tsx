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

    test.each([false, true])("drops a pending channel change after leaving the map (re-enabled: %s)", isChannelMapEnabled => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100}}, setChannel: rs.fn()};
        const appStore = {activeFrame: frame, channelMapStore: {isChannelMapEnabled: true, modeVersion: 0}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(20);

        appStore.channelMapStore.modeVersion += isChannelMapEnabled ? 2 : 1;
        appStore.channelMapStore.isChannelMapEnabled = isChannelMapEnabled;
        rs.advanceTimersByTime(50);

        expect(frame.setChannel.mock.calls).toEqual([[10]]);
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
            get requiredChannel() {
                return selectedChannel;
            },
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
        const channelMapStore = {
            isChannelMapEnabled: true,
            getAdjacentChannel: (channel: number, direction: number) => channel + direction
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, animatorStore: {animationMode: AnimationMode.CHANNEL, step: 1}, channelMapStore} as any);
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

    test("first and last preserve the pending channel or polarization", () => {
        const frame = {frameInfo: {fileInfoExtended: {depth: 100, stokes: 2}}, channel: 4, stokes: 0, requiredChannel: 20, requiredStokes: 1, polarizations: [0, 1], setChannels: rs.fn()};
        const animatorStore = {animationMode: AnimationMode.CHANNEL};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, animatorStore} as any);
        const component = new AnimatorComponent({} as any);
        component.onFirstClicked();
        expect(frame.setChannels).toHaveBeenLastCalledWith(0, 1, true);
        component.onLastClicked();
        expect(frame.setChannels).toHaveBeenLastCalledWith(99, 1, true);
        animatorStore.animationMode = AnimationMode.STOKES;
        component.onFirstClicked();
        expect(frame.setChannels).toHaveBeenLastCalledWith(20, 0, true);
        component.onLastClicked();
        expect(frame.setChannels).toHaveBeenLastCalledWith(20, 1, true);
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

    test.each([false, true])("uses channel-map navigation when channel-map mode is %s", isChannelMapEnabled => {
        const frame = {
            frameInfo: {fileInfoExtended: {depth: 100, stokes: 1}},
            requiredChannel: 6,
            setChannel: rs.fn(),
            incrementChannels: rs.fn()
        };
        const channelMapStore = {isChannelMapEnabled, startChannel: 0, getAdjacentChannel: (channel: number, direction: number) => channel + 2 * direction};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: frame,
            animatorStore: {animationMode: AnimationMode.CHANNEL, step: 3},
            channelMapStore
        } as any);
        const component = new AnimatorComponent({} as any);

        component.onNextClicked();
        component.onPrevClicked();
        if (isChannelMapEnabled) {
            expect(frame.setChannel.mock.calls).toEqual([[8], [4]]);
            expect(frame.incrementChannels).not.toHaveBeenCalled();
        } else {
            expect(frame.incrementChannels.mock.calls).toEqual([
                [1, 0],
                [-1, 0]
            ]);
        }
        component.componentWillUnmount();
    });

    test.each([
        [false, 1, -1, 20, 10],
        [true, 1, 0, 19, 10],
        [false, 3, 0, 19, 10],
        [true, 15, 0, 19, 15]
    ])("configures compact channel input bounds and majorStepSize (channelMap=%s, step=%i)", (isChannelMapEnabled, step, expectedMin, expectedMax, expectedMajorStepSize) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: {
                requiredChannel: 2,
                channelType: "Channel",
                frameInfo: {fileInfoExtended: {depth: 20, stokes: 1}}
            },
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 1},
            widgetsStore: {animatorWidgets: new Map()},
            timeSeriesStore: {elements: []},
            animatorStore: {animationMode: AnimationMode.CHANNEL, step, minStep: 1, maxStep: 50, frameRate: 5, minFrameRate: 1, maxFrameRate: 15, isAnimationActive: false},
            channelMapStore: {isChannelMapEnabled}
        } as any);
        const component = new AnimatorComponent({} as any);
        component.onResize(350, 200);

        const {SafeNumericInput: mockSafeNumericInput} = rs.requireMock("components/Shared");
        const findChannelInput = (node: React.ReactNode): React.ReactElement<{min: number; max: number; stepSize: number; majorStepSize?: number; intOnly?: boolean}> | undefined => {
            if (!React.isValidElement<{children?: React.ReactNode}>(node)) {
                return undefined;
            }
            if (node.type === mockSafeNumericInput && (node.props as {fill?: boolean}).fill) {
                return node as React.ReactElement<{min: number; max: number; stepSize: number; majorStepSize?: number; intOnly?: boolean}>;
            }
            return React.Children.toArray(node.props.children).map(findChannelInput).find(Boolean);
        };

        const input = findChannelInput(component.render());
        expect(input?.props.intOnly).toBe(true);
        expect(input?.props.min).toBe(expectedMin);
        expect(input?.props.max).toBe(expectedMax);
        expect(input?.props.stepSize).toBe(Math.min(step, 19));
        expect(input?.props.majorStepSize).toBe(expectedMajorStepSize);
        component.componentWillUnmount();
    });
});
