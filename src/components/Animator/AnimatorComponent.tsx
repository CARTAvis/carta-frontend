import * as React from "react";
import {AnchorButton, Button, ButtonGroup, Classes, ControlGroup, HTMLSelect, type IconName, Menu, MenuItem, NonIdealState, type NumberRange, PopoverNext, Position, Pre, Radio, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {throttle} from "lodash";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {RangeSlider, ResizeDetector, SafeNumericInput, ScrollShadow, Slider} from "components/Shared";
import {AnimationMode, HelpType, NumericInputType, PlayMode, TimeLabelFormat} from "enums";
import {AnimatorStore, AppStore, DEFAULT_ANIMATOR_WIDGET_CONFIG, type DefaultWidgetConfig, type FrameStore, type WidgetProps} from "stores";
import {getDiscreteSliderTicks} from "utilities/slider/slider";
import {formatTimeSeriesTickLabels, getTimeLabelFormatName} from "utilities/time/time";
import {toFixed} from "utilities/units/units";

import "./AnimatorComponent.scss";

@observer
export class AnimatorComponent extends React.Component<WidgetProps> {
    private static readonly ChannelChangeThrottleTime = 50;

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "animator",
            type: "animator",
            minWidth: 250,
            minHeight: 200,
            defaultWidth: 650,
            defaultHeight: 200,
            title: "Animator",
            isCloseable: true,
            helpType: HelpType.ANIMATOR
        };
    }

    @observable width: number = 650;
    @observable height: number = 200;
    @observable numericInputType: NumericInputType = NumericInputType.FrameRate;

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);
    }

    private wrapIndex = (value: number, count: number): number => {
        if (value < 0) {
            return value + count;
        }
        if (value >= count) {
            return 0;
        }
        return value;
    };

    @action onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
    };

    @action onNumericInputTypeChange = (type: NumericInputType) => {
        this.numericInputType = type;
    };

    private throttledChannelChange = throttle((frame: FrameStore, val: number, selectionToken: object, modeVersion: number) => {
        const {activeFrame, channelMapStore} = AppStore.Instance;
        if (channelMapStore.isChannelMapEnabled && channelMapStore.modeVersion === modeVersion && frame === activeFrame && frame.channelSelectionToken === selectionToken) {
            frame.setChannel(this.wrapIndex(val, frame.frameInfo.fileInfoExtended.depth));
        }
    }, AnimatorComponent.ChannelChangeThrottleTime);

    onChannelChanged = (val: number) => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (frame) {
            if (appStore.channelMapStore.isChannelMapEnabled) {
                this.throttledChannelChange(frame, val, frame.channelSelectionToken, appStore.channelMapStore.modeVersion);
            } else {
                this.cancelPendingChannelChange();
                frame.setChannel(this.wrapIndex(val, frame.frameInfo.fileInfoExtended.depth));
            }
        }
    };

    private onChannelSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if ((event.key !== "ArrowRight" && event.key !== "ArrowUp") || !(event.target instanceof HTMLElement) || event.target.getAttribute("role") !== "slider") {
            return;
        }
        const {activeFrame, channelMapStore} = AppStore.Instance;
        // Blueprint clamps arrow keys to the maximum. Keep the same step boundary as Animator Next.
        if (channelMapStore.isChannelMapEnabled && activeFrame && channelMapStore.getAdjacentChannel(activeFrame.requiredChannel, 1) === activeFrame.requiredChannel) {
            event.preventDefault();
            event.stopPropagation();
        }
    };

    private cancelPendingChannelChange = () => {
        this.throttledChannelChange.cancel();
    };

    componentWillUnmount() {
        this.cancelPendingChannelChange();
    }

    onRangeChanged = (range: NumberRange) => {
        const frame = AppStore.Instance.activeFrame;
        if (range && range.length === 2 && frame) {
            const depth = frame.frameInfo.fileInfoExtended.depth;
            if (range[0] >= 0 && range[0] < range[1] && range[1] < depth) {
                frame.setAnimationRange(range);
            }
        }
    };

    onStokesChanged = (val: number) => {
        const frame = AppStore.Instance.activeFrame;
        frame?.setStokesByIndex(val, true);
    };

    onImageChanged = (val: number) => {
        const appStore = AppStore.Instance;
        const imageNum = appStore.imageViewConfigStore.imageNum;
        appStore.setActiveImageByIndex(this.wrapIndex(val, imageNum));
    };

    onTimeSeriesChanged = (val: number) => {
        const timeSeriesStore = AppStore.Instance.timeSeriesStore;
        const count = timeSeriesStore.elements.length;
        if (count > 0) {
            timeSeriesStore.setIndex(this.wrapIndex(val, count));
        }
    };

    onAnimationModeChanged = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newMode = parseInt(event.currentTarget.value) as AnimationMode;
        AnimatorStore.Instance.setAnimationMode(newMode);
    };

    onFirstClicked = () => {
        this.cancelPendingChannelChange();
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;

        if (!frame) {
            return;
        }

        switch (appStore.animatorStore.animationMode) {
            case AnimationMode.FRAME:
                appStore.setActiveImageByIndex(0);
                break;
            case AnimationMode.CHANNEL:
                frame.setChannels(0, frame.stokes, true);
                break;
            case AnimationMode.STOKES:
                frame.setChannels(frame.channel, 0, true);
                break;
            case AnimationMode.TIME_SERIES:
                appStore.timeSeriesStore.first();
                break;
            default:
                break;
        }
    };

    onLastClicked = () => {
        this.cancelPendingChannelChange();
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;

        if (!frame) {
            return;
        }

        switch (appStore.animatorStore.animationMode) {
            case AnimationMode.FRAME:
                appStore.setActiveImageByIndex(appStore.imageViewConfigStore.imageNum - 1);
                break;
            case AnimationMode.CHANNEL:
                const depth = frame.frameInfo.fileInfoExtended.depth;
                frame.setChannels(depth - 1, frame.stokes, true);
                break;
            case AnimationMode.STOKES:
                const stokes = frame.frameInfo.fileInfoExtended.stokes;
                frame.setChannels(frame.channel, stokes < frame.polarizations.length ? frame.polarizations[frame.polarizations.length - 1] : stokes - 1, true);
                break;
            case AnimationMode.TIME_SERIES:
                appStore.timeSeriesStore.last();
                break;
            default:
                break;
        }
    };

    onNextClicked = () => {
        this.cancelPendingChannelChange();
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;

        if (!frame) {
            return;
        }

        switch (appStore.animatorStore.animationMode) {
            case AnimationMode.FRAME:
                appStore.nextImage();
                break;
            case AnimationMode.CHANNEL:
                if (appStore.channelMapStore.isChannelMapEnabled) {
                    const channel = appStore.channelMapStore.getAdjacentChannel(frame.requiredChannel, 1);
                    if (channel !== frame.requiredChannel) {
                        frame.setChannel(channel);
                    }
                } else {
                    frame.incrementChannels(1, 0);
                }
                break;
            case AnimationMode.STOKES:
                frame.incrementChannels(0, 1);
                break;
            case AnimationMode.TIME_SERIES:
                appStore.timeSeriesStore.next();
                break;
            default:
                break;
        }
    };

    onPrevClicked = () => {
        this.cancelPendingChannelChange();
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;

        if (!frame) {
            return;
        }

        switch (appStore.animatorStore.animationMode) {
            case AnimationMode.FRAME:
                appStore.prevImage();
                break;
            case AnimationMode.CHANNEL:
                if (appStore.channelMapStore.isChannelMapEnabled) {
                    const channel = appStore.channelMapStore.getAdjacentChannel(frame.requiredChannel, -1);
                    if (channel !== frame.requiredChannel) {
                        frame.setChannel(channel);
                    }
                } else {
                    frame.incrementChannels(-1, 0);
                }
                break;
            case AnimationMode.STOKES:
                frame.incrementChannels(0, -1);
                break;
            case AnimationMode.TIME_SERIES:
                appStore.timeSeriesStore.prev();
                break;
            default:
                break;
        }
    };

    private getPlayModeIcon = (): IconName => {
        switch (AnimatorStore.Instance.playMode) {
            case PlayMode.FORWARD:
            default:
                return "arrow-right";
            case PlayMode.BACKWARD:
                return "arrow-left";
            case PlayMode.BOUNCING:
                return "swap-horizontal";
            case PlayMode.BLINK:
                return "exchange";
        }
    };

    public render() {
        const appStore = AppStore.Instance;
        const numImages = appStore.imageViewConfigStore.imageNum;
        const activeFrame = appStore.activeFrame;
        const numChannels = activeFrame ? activeFrame.frameInfo.fileInfoExtended.depth : 0;
        const numStokes = activeFrame ? activeFrame.frameInfo.fileInfoExtended.stokes : 0;

        const isIconOnly = this.width < 625;
        const shouldHideSliders = this.width < 450;
        const animatorWidgetStore = appStore.widgetsStore.animatorWidgets.get(this.props.id);
        const sliderSettings = animatorWidgetStore ?? DEFAULT_ANIMATOR_WIDGET_CONFIG;
        const timeSeriesStore = appStore.timeSeriesStore;
        const timeSeriesElements = timeSeriesStore.elements;
        const numTimeSeriesElements = timeSeriesElements.length;
        const shouldAddTimeSeriesSliderSpacing = !shouldHideSliders && this.width < 750 && numTimeSeriesElements > 1;

        let channelSlider, channelRangeSlider, stokesSlider, imageSlider, timeSeriesSlider;
        // Image Control
        const imageIndex = appStore.activeImageIndex;
        if (numImages > 1 && imageIndex !== -1) {
            const {values: imageTick} = getDiscreteSliderTicks(numImages);
            imageSlider = (
                <div className="animator-slider">
                    <Radio value={AnimationMode.FRAME} disabled={appStore.animatorStore.isAnimationActive} checked={appStore.animatorStore.animationMode === AnimationMode.FRAME} onChange={this.onAnimationModeChanged} label="Image" />
                    {shouldHideSliders && <SafeNumericInput value={imageIndex} min={-1} max={numImages} stepSize={1} onValueChange={this.onImageChanged} fill={true} disabled={appStore.animatorStore.isAnimationActive} />}
                    {!shouldHideSliders && appStore.activeImage?.store.filename && (
                        <React.Fragment>
                            <Slider value={imageIndex} min={0} max={numImages - 1} showTrackFill={false} labelValues={imageTick} labelPrecision={0} onChange={this.onImageChanged} disabled={appStore.animatorStore.isAnimationActive} />
                            <div className="slider-info">{appStore.activeImage.store.filename}</div>
                        </React.Fragment>
                    )}
                </div>
            );
        }

        // Channel Control
        if (numChannels > 1 && activeFrame) {
            const {values: channelTick, step: channelStep} = getDiscreteSliderTicks(numChannels);
            const channelStepSize = Math.min(appStore.animatorStore.step, numChannels - 1);
            channelSlider = (
                <div className="animator-slider" data-testid="animator-slider" onKeyDownCapture={this.onChannelSliderKeyDown}>
                    <Radio
                        value={AnimationMode.CHANNEL}
                        disabled={appStore.animatorStore.isAnimationActive}
                        checked={appStore.animatorStore.animationMode === AnimationMode.CHANNEL}
                        onChange={this.onAnimationModeChanged}
                        label={activeFrame.channelType}
                    />
                    {shouldHideSliders && (
                        <SafeNumericInput
                            value={activeFrame.requiredChannel}
                            intOnly={true}
                            min={appStore.channelMapStore.isChannelMapEnabled || channelStepSize > 1 ? 0 : -1}
                            max={appStore.channelMapStore.isChannelMapEnabled || channelStepSize > 1 ? numChannels - 1 : numChannels}
                            stepSize={channelStepSize}
                            majorStepSize={Math.max(channelStepSize, 10)}
                            onValueChange={this.onChannelChanged}
                            fill={true}
                            disabled={appStore.animatorStore.isAnimationActive}
                        />
                    )}
                    {!shouldHideSliders && (
                        <React.Fragment>
                            <Slider
                                className="channel-slider"
                                value={activeFrame.requiredChannel}
                                min={0}
                                max={numChannels - 1}
                                labelValues={channelTick}
                                labelPrecision={0}
                                showTrackFill={false}
                                stepSize={channelStepSize}
                                onChange={this.onChannelChanged}
                                disabled={appStore.animatorStore.isAnimationActive}
                            />
                            <div className="slider-info" data-testid="animator-slider-info">
                                <Pre>{activeFrame.depthAxisInfo}</Pre>
                            </div>
                        </React.Fragment>
                    )}
                </div>
            );
            channelRangeSlider = (
                <div className="animator-slider range-slider" data-testid="animator-range-slider">
                    <div className="range-label" />
                    {!shouldHideSliders && (
                        <React.Fragment>
                            <RangeSlider
                                value={activeFrame.animationChannelRange}
                                min={0}
                                max={numChannels - 1}
                                labelStepSize={channelStep}
                                labelPrecision={0}
                                onChange={this.onRangeChanged}
                                disabled={appStore.animatorStore.isAnimationActive}
                            />
                            <div className="slider-info" />
                        </React.Fragment>
                    )}
                </div>
            );
        }

        // Stokes Control
        if (numStokes > 1 && activeFrame) {
            stokesSlider = (
                <div className={classNames("animator-slider", "stokes-slider", {"tiled-label": this.width < 750, "has-time-series-slider-below": shouldAddTimeSeriesSliderSpacing})} data-testid="animator-polarization-slider">
                    <Radio
                        value={AnimationMode.STOKES}
                        disabled={appStore.animatorStore.isAnimationActive}
                        checked={appStore.animatorStore.animationMode === AnimationMode.STOKES}
                        onChange={this.onAnimationModeChanged}
                        label="Polarization"
                    />
                    {shouldHideSliders && (
                        <SafeNumericInput
                            value={activeFrame.requiredStokes}
                            min={-1}
                            max={activeFrame.frameInfo.fileInfoExtended.stokes}
                            stepSize={1}
                            onValueChange={this.onStokesChanged}
                            disabled={appStore.animatorStore.isAnimationActive}
                            fill={true}
                        />
                    )}
                    {!shouldHideSliders && (
                        <React.Fragment>
                            <Slider
                                value={activeFrame.requiredPolarizationIndex}
                                min={0}
                                showTrackFill={false}
                                max={activeFrame.polarizations.length - 1}
                                labelRenderer={(val: number) => {
                                    return isFinite(val) && val >= 0 && val < (activeFrame?.polarizationInfo?.length ?? 0) ? (activeFrame.polarizationInfo?.[val] ?? `${val}`) : `${val}`;
                                }}
                                onChange={this.onStokesChanged}
                                disabled={appStore.animatorStore.isAnimationActive}
                            />
                            <div className="slider-info" />
                        </React.Fragment>
                    )}
                </div>
            );
        }

        // Time series control
        if (numTimeSeriesElements > 1) {
            const currentTimeSeriesIndex = timeSeriesStore.currentIndex;
            const {values: timeSeriesTick} = getDiscreteSliderTicks(numTimeSeriesElements, currentTimeSeriesIndex);
            const timeTickLabels = formatTimeSeriesTickLabels(timeSeriesElements, sliderSettings);
            const timeLabelFormatName = getTimeLabelFormatName(sliderSettings);
            const renderTimeSeriesTickLabel = (index: number) => {
                const element = timeSeriesElements[index];
                if (!element) {
                    return "";
                }
                const tooltipContent = (
                    <div className="time-series-tooltip">
                        <div className="time-series-tooltip-filename">{element.frame.filename}</div>
                        <dl>
                            <dt>ISO (UTC)</dt>
                            <dd>{element.isoUtc}</dd>
                            <dt>MJD (UTC)</dt>
                            <dd>{toFixed(element.mjdUtc, 6)}</dd>
                            <dt>{timeLabelFormatName}</dt>
                            <dd>{timeTickLabels[index]}</dd>
                        </dl>
                    </div>
                );
                return (
                    <Tooltip content={tooltipContent} position={Position.TOP}>
                        <span className={classNames("time-tick-label", {"is-selected": index === currentTimeSeriesIndex})}>{timeTickLabels[index]}</span>
                    </Tooltip>
                );
            };
            timeSeriesSlider = (
                <div className={classNames("animator-slider", "time-series-slider", "angled-labels", {"long-time-series-labels": sliderSettings.timeLabelFormat === TimeLabelFormat.ISO})} data-testid="animator-time-series-slider">
                    <Radio
                        value={AnimationMode.TIME_SERIES}
                        disabled={appStore.animatorStore.isAnimationActive}
                        checked={appStore.animatorStore.animationMode === AnimationMode.TIME_SERIES}
                        onChange={this.onAnimationModeChanged}
                        labelElement={
                            <Tooltip content={`${numTimeSeriesElements} time-series member images sorted by observation time (UTC). Tick labels: ${timeLabelFormatName}.`} position={Position.TOP}>
                                <span>Time series</span>
                            </Tooltip>
                        }
                        data-testid="animator-time-series-mode"
                    />
                    {shouldHideSliders && (
                        <SafeNumericInput
                            value={currentTimeSeriesIndex >= 0 ? currentTimeSeriesIndex : undefined}
                            min={-1}
                            max={numTimeSeriesElements}
                            stepSize={1}
                            onValueChange={this.onTimeSeriesChanged}
                            fill={true}
                            disabled={appStore.animatorStore.isAnimationActive}
                            data-testid="animator-time-series-index-input"
                        />
                    )}
                    {!shouldHideSliders && (
                        <React.Fragment>
                            <Slider
                                className={classNames({"is-outside-series": currentTimeSeriesIndex < 0})}
                                value={Math.max(0, currentTimeSeriesIndex)}
                                min={0}
                                max={numTimeSeriesElements - 1}
                                labelValues={timeSeriesTick}
                                labelRenderer={renderTimeSeriesTickLabel}
                                showTrackFill={false}
                                onChange={this.onTimeSeriesChanged}
                                disabled={appStore.animatorStore.isAnimationActive}
                            />
                            <div className="slider-info time-series-slider-spacer" aria-hidden={true} />
                        </React.Fragment>
                    )}
                </div>
            );
        }

        const hasAnimationControls = Boolean(imageSlider || channelSlider || stokesSlider || timeSeriesSlider);

        const playbackClass = classNames("animator-playback", {wrap: shouldHideSliders});
        const playbackModeClass = classNames("playback-mode", {[Classes.DARK]: appStore.isDarkTheme});

        const playbackModeButton = (
            <PopoverNext
                className={playbackModeClass}
                content={
                    <Menu>
                        <MenuItem icon="arrow-right" text="Play forward" active={appStore.animatorStore.playMode === PlayMode.FORWARD} onClick={() => (appStore.animatorStore.playMode = PlayMode.FORWARD)} />
                        <MenuItem icon="arrow-left" text="Play backwards" active={appStore.animatorStore.playMode === PlayMode.BACKWARD} onClick={() => (appStore.animatorStore.playMode = PlayMode.BACKWARD)} />
                        <MenuItem icon="swap-horizontal" text="Bouncing" active={appStore.animatorStore.playMode === PlayMode.BOUNCING} onClick={() => (appStore.animatorStore.playMode = PlayMode.BOUNCING)} />
                        <MenuItem icon="exchange" text="Blink" active={appStore.animatorStore.playMode === PlayMode.BLINK} onClick={() => (appStore.animatorStore.playMode = PlayMode.BLINK)} />
                    </Menu>
                }
                placement="top"
                shouldReturnFocusOnClose={false}
                disabled={!hasAnimationControls || appStore.channelMapStore.isChannelMapEnabled}
            >
                <Tooltip content="Playback mode" position={Position.TOP}>
                    <AnchorButton icon={this.getPlayModeIcon()} disabled={!hasAnimationControls || appStore.animatorStore.isAnimationActive || appStore.channelMapStore.isChannelMapEnabled} data-testid="animator-playback-mode-button">
                        {!isIconOnly && "Mode"}
                    </AnchorButton>
                </Tooltip>
            </PopoverNext>
        );

        const playbackButtons = (
            <ButtonGroup fill={true} className="playback-buttons">
                <Button icon={"chevron-backward"} onClick={this.onFirstClicked} disabled={!hasAnimationControls} data-testid="animator-first-button">
                    {!isIconOnly && "First"}
                </Button>
                <Button icon={"step-backward"} onClick={this.onPrevClicked} disabled={!hasAnimationControls} data-testid="animator-previous-button">
                    {!isIconOnly && "Prev"}
                </Button>
                {appStore.animatorStore.isAnimationActive && (
                    <Button icon={"stop"} onClick={appStore.animatorStore.stopAnimation} disabled={appStore.channelMapStore.isChannelMapEnabled} data-testid="animator-play-stop-button">
                        {!isIconOnly && "Stop"}
                    </Button>
                )}
                {!appStore.animatorStore.isAnimationActive && (
                    <Button
                        icon={"play"}
                        onClick={appStore.animatorStore.startAnimation}
                        disabled={!hasAnimationControls || appStore.animatorStore.shouldStartAnimationDisable || appStore.channelMapStore.isChannelMapEnabled}
                        data-testid="animator-play-stop-button"
                    >
                        {!isIconOnly && "Play"}
                    </Button>
                )}
                <Button icon={"step-forward"} onClick={this.onNextClicked} disabled={!hasAnimationControls} data-testid="animator-next-button">
                    {!isIconOnly && "Next"}
                </Button>
                <Button icon={"chevron-forward"} onClick={this.onLastClicked} disabled={!hasAnimationControls} data-testid="animator-last-button">
                    {!isIconOnly && "Last"}
                </Button>
            </ButtonGroup>
        );

        const numericInputType = appStore.channelMapStore.isChannelMapEnabled && appStore.animatorStore.step !== 1 ? NumericInputType.Step : this.numericInputType;
        const numericControl = (
            <ControlGroup className="playback-numeric-control">
                <HTMLSelect
                    disabled={!hasAnimationControls || appStore.animatorStore.isAnimationActive || appStore.channelMapStore.isChannelMapEnabled}
                    value={numericInputType}
                    options={[NumericInputType.FrameRate, NumericInputType.Step]}
                    onChange={ev => this.onNumericInputTypeChange(ev.currentTarget.value as NumericInputType)}
                />
                {numericInputType === NumericInputType.FrameRate ? (
                    <SafeNumericInput
                        value={appStore.animatorStore.frameRate}
                        min={appStore.animatorStore.minFrameRate}
                        max={appStore.animatorStore.maxFrameRate}
                        stepSize={1}
                        minorStepSize={1}
                        majorStepSize={1}
                        onValueChange={appStore.animatorStore.setFrameRate}
                        disabled={!hasAnimationControls || appStore.animatorStore.isAnimationActive || appStore.channelMapStore.isChannelMapEnabled}
                        data-testid="animator-control-input"
                    />
                ) : (
                    <SafeNumericInput
                        value={appStore.animatorStore.step}
                        intOnly={true}
                        min={appStore.animatorStore.minStep}
                        max={appStore.animatorStore.maxStep}
                        stepSize={1}
                        minorStepSize={1}
                        majorStepSize={1}
                        onValueChange={appStore.animatorStore.setStep}
                        disabled={!hasAnimationControls || appStore.animatorStore.isAnimationActive || appStore.channelMapStore.isChannelMapEnabled}
                        data-testid="animator-control-input"
                    />
                )}
            </ControlGroup>
        );

        return (
            <ResizeDetector onResize={this.onResize} throttleTime={33}>
                <div className="animator-widget">
                    <ScrollShadow>
                        {!activeFrame && <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />}
                        {activeFrame && (
                            <div className={playbackClass}>
                                {playbackButtons}
                                {playbackModeButton}
                                {numericControl}
                            </div>
                        )}
                        {activeFrame &&
                            this.width > 0 && ( // temporary fix for broken range slider, issue #1078
                                <div className="animator-sliders">
                                    {imageSlider}
                                    {channelSlider}
                                    {channelRangeSlider}
                                    {stokesSlider}
                                    {timeSeriesSlider}
                                </div>
                            )}
                    </ScrollShadow>
                </div>
            </ResizeDetector>
        );
    }
}
