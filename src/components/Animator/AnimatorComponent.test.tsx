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
    haveDates: (elements: {mjdUtc?: number}[]) => elements.every(({mjdUtc}) => mjdUtc !== undefined),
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
            chosen: {channel: 0, stokes: 0},
            channelSelectionToken: {},
            frameInfo: {fileInfoExtended: {depth: 100}},
            setChannel: rs.fn((selectedChannel: number) => {
                frame.chosen = {...frame.chosen, channel: selectedChannel};
                frame.channelSelectionToken = {};
            })
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, channelMapStore: {isChannelMapEnabled: true}} as any);
        const component = new AnimatorComponent({} as any);
        component.onChannelChanged(10);
        component.onChannelChanged(20);
        frame.setChannel(channel);

        rs.advanceTimersByTime(50);

        expect(frame.chosen.channel).toBe(channel);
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
            chosen: {channel: 5, stokes: 0},
            polarizations: [0],
            setChannel: rs.fn((channel: number) => {
                selectedChannel = channel;
            }),
            setChannels: rs.fn((channel: number) => {
                selectedChannel = channel;
            })
        };
        const showAdjacentChannel = (direction: number) => (selectedChannel += direction);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, animatorStore: {animationMode: AnimationMode.CHANNEL}, channelMapStore: {isChannelMapEnabled: true}, showAdjacentChannel} as any);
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
            axesWithPlaces: new Map(),
            frameInfo: {fileInfoExtended: {depth: 1, stokes: 4}},
            polarizations: [1, 2, 3, 4, 13, 14],
            chosen: {channel: 0, stokes: 14},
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

    test("names the image whose times the slider has, and labels times without a date as the file has them", () => {
        const frame = {filename: "times.fits", axesWithPlaces: new Map(), frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}}};
        const elements = [0, 30].map((value, timeIndex) => ({frame, timeIndex, isoUtc: "", label: `${value} s`}));
        const timeSeriesStore = {source: frame as unknown, elements, currentIndex: 1};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: frame,
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 1},
            widgetsStore: {animatorWidgets: new Map([["animator-0", {}]])},
            timeSeriesStore,
            animatorStore: {step: 1, isAnimationActive: false, numericInputType: NumericInputType.FrameRate, animationMode: AnimationMode.TIME_SERIES},
            channelMapStore: {isChannelMapEnabled: false}
        } as any);
        const component = new AnimatorComponent({id: "animator-0"} as any);
        component.width = 800;
        type Node = React.ReactElement<{children?: React.ReactNode; labelElement?: Node; labelRenderer?: (index: number) => Node; value?: number; className?: string}>;
        const nodes = (node: React.ReactNode): Node[] => (React.isValidElement(node) ? [node as Node, ...React.Children.toArray((node as Node).props.children).flatMap(nodes)] : []);
        const textOf = (node: React.ReactNode): string =>
            React.isValidElement(node)
                ? React.Children.toArray((node as Node).props.children)
                      .map(textOf)
                      .join("")
                : String(node);
        const shown = () => {
            const all = nodes(component.render());
            const slider = all.find(({props}) => props.labelRenderer)!;
            return {
                label: textOf(all.find(({props}) => props.labelElement)?.props.labelElement),
                ticks: [0, 1].map(index => textOf(slider.props.labelRenderer!(index))),
                value: slider.props.value,
                info: all.filter(({props}) => props.className === "slider-info").map(textOf)
            };
        };
        expect(shown()).toEqual({label: "Time", ticks: ["0 s", "30 s"], value: 1, info: ["times.fits"]});
        timeSeriesStore.source = "series";
        expect(shown()).toMatchObject({label: "Time series", info: []});
        component.componentWillUnmount();
    });

    test.each([800, 300])("has a slider or an input for each slider axis, and plays it, at a width of %i", width => {
        const energy = {type: "ENERGY", length: 5, unit: "keV", referencePixel: 0, referenceValue: 0.5, increment: 0.5};
        const time = {type: "TIME", length: 10};
        const [goToAxisPosition, setAnimationMode] = [rs.fn(), rs.fn()];
        const frame = {
            filename: "cube.fits",
            frameInfo: {fileInfoExtended: {depth: 1, stokes: 1, description: {axes: [{}, {}, time, energy]}}},
            sliderAxes: [{axis: 3, name: "ENERGY", length: 5}],
            axesWithPlaces: new Map([
                [2, time],
                [3, energy]
            ]),
            chosen: {
                pixels: {
                    axisPositions: new Map([
                        [2, 0],
                        [3, 1]
                    ])
                }
            }
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: frame,
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 1},
            widgetsStore: {animatorWidgets: new Map()},
            timeSeriesStore: {elements: []},
            animatorStore: {step: 1, isAnimationActive: false, numericInputType: NumericInputType.FrameRate, animationMode: AnimationMode.AXIS, animatedAxis: 3, setAnimationMode},
            channelMapStore: {isChannelMapEnabled: false},
            goToAxisPosition
        } as any);
        const component = new AnimatorComponent({} as any);
        component.width = width;
        type Node = React.ReactElement<{children?: React.ReactNode; className?: string; label?: string; checked?: boolean; value?: number; onChange?: (value?: number) => void; onValueChange?: (value: number) => void}>;
        const nodes = (node: React.ReactNode): Node[] => (React.isValidElement(node) ? [node as Node, ...React.Children.toArray((node as Node).props.children).flatMap(nodes)] : []);
        const slider = nodes(component.render()).find(({props}) => (props as {"data-testid"?: string})["data-testid"] === "animator-axis-slider-3")!;
        const parts = nodes(slider);
        const radio = parts.find(({props}) => props.label)!;
        expect([radio.props.label, radio.props.checked]).toEqual(["ENERGY", true]);
        radio.props.onChange!();
        expect(setAnimationMode).toHaveBeenCalledWith(AnimationMode.AXIS, "ENERGY");
        const control = parts.find(({props}) => props.value !== undefined)!;
        expect(control.props.value).toBe(1);
        (control.props.onChange ?? control.props.onValueChange)!(5);
        expect(goToAxisPosition).toHaveBeenCalledWith(frame, 3, 0);
        expect(parts.filter(({props}) => props.className === "slider-info").map(({props}) => props.children)).toEqual(width > 450 ? ["1 keV"] : []);
        const buttons = [component.onFirstClicked, component.onLastClicked, component.onNextClicked, component.onPrevClicked];
        goToAxisPosition.mockClear();
        buttons.forEach(click => click());
        expect(goToAxisPosition.mock.calls.map(([, , index]) => index)).toEqual([0, 4, 2, 0]);
        component.componentWillUnmount();
    });

    test.each([false, true])("selects the appropriate control with step two and channel-map mode %s", isChannelMapEnabled => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeFrame: {axesWithPlaces: new Map(), frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}}},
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
