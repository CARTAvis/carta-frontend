import * as React from "react";
import {Button, ButtonGroup, Checkbox, Classes, Collapse, FormGroup, NonIdealState, Position, Switch, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {AutoColorPickerComponent, fontSelect, ImageSelect, ResizeDetector, SafeNumericInput, ScrollShadow, Slider} from "components/Shared";
import {HelpType, ImageType} from "enums";
import {AppStore, ChannelMapStore, type DefaultWidgetConfig, type WidgetProps} from "stores";
import {clamp, getDiscreteSliderTicks, SWATCH_COLORS} from "utilities";

import "./ChannelMapControlComponent.scss";

@observer
export class ChannelMapControlComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "channel-map-control",
            type: "channel-map-control",
            minWidth: 300,
            minHeight: 200,
            defaultWidth: 490,
            defaultHeight: 600,
            title: "Channel Map Control",
            isCloseable: true,
            helpType: HelpType.CHANNEL_MAP_CONTROL
        };
    }

    @observable width: number = 490;
    @observable height: number = 600;

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    @action onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
    };

    @action onChannelChanged = (val: number) => {
        const channelMapStore = AppStore.Instance.channelMapStore;
        const frame = channelMapStore.displayedFrame;
        if (frame) {
            channelMapStore.setStartChannel(clamp(val, 0, channelMapStore.totalChannelNum - 1));
        }
    };

    public render() {
        const appStore = AppStore.Instance;
        const channelMapSettings = appStore.channelMapStore;
        const displayedFrame = channelMapSettings.displayedFrame;
        const numChannels = displayedFrame ? channelMapSettings.totalChannelNum : 10;
        const isIconOnly = this.width < 300;

        const otherAxis = displayedFrame?.otherChannelAxis;
        const channelMapControl = (
            <div className="channel-map-control-container">
                <FormGroup className="channel-map-control-label" inline={true} label="Enable channel map mode">
                    <Switch checked={channelMapSettings.isChannelMapEnabled} onChange={ev => channelMapSettings.setChannelMapEnabled(ev.currentTarget.checked)} />
                </FormGroup>
                <div className="channel-map-channel-control">
                    <ButtonGroup fill={true} className="channel-map-channel-control-buttons">
                        <Tooltip content="Previous page" position={Position.TOP} disabled={!channelMapSettings.isChannelMapEnabled}>
                            <Button icon={"chevron-backward"} onClick={() => appStore.channelMapStore.setPrevPage()} disabled={!channelMapSettings.isChannelMapEnabled}>
                                {!isIconOnly && "Page"}
                            </Button>
                        </Tooltip>
                        <Tooltip content="Previous channel" position={Position.TOP} disabled={!channelMapSettings.isChannelMapEnabled}>
                            <Button icon={"step-backward"} onClick={() => appStore.channelMapStore.setPrevChannel()} disabled={!channelMapSettings.isChannelMapEnabled}>
                                {!isIconOnly && "Channel"}
                            </Button>
                        </Tooltip>
                        <Tooltip content="Next channel" position={Position.TOP} disabled={!channelMapSettings.isChannelMapEnabled}>
                            <Button icon={"step-forward"} onClick={() => appStore.channelMapStore.setNextChannel()} disabled={!channelMapSettings.isChannelMapEnabled}>
                                {!isIconOnly && "Channel"}
                            </Button>
                        </Tooltip>
                        <Tooltip content="Next page" position={Position.TOP} disabled={!channelMapSettings.isChannelMapEnabled}>
                            <Button icon={"chevron-forward"} onClick={() => appStore.channelMapStore.setNextPage()} disabled={!channelMapSettings.isChannelMapEnabled}>
                                {!isIconOnly && "Page"}
                            </Button>
                        </Tooltip>
                    </ButtonGroup>
                </div>
            </div>
        );

        const {values: channelTick} = getDiscreteSliderTicks(numChannels);

        const isChannelMapLabelVisible = channelMapSettings.shouldShowChannelString || channelMapSettings.shouldShowFrequencyString || channelMapSettings.shouldShowVelocityString;

        const channelMapPanel = (
            <div className="channel-map-control-container">
                <FormGroup className="channel-map-control-label" inline={true} label="Start channel" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <Slider
                        min={0}
                        max={channelMapSettings.totalChannelNum - 1}
                        labelValues={channelTick}
                        stepSize={1}
                        value={appStore.channelMapStore.startChannel}
                        onChange={channel => appStore.channelMapStore.setStartChannel(channel)}
                        disabled={!channelMapSettings.isChannelMapEnabled || channelMapSettings.totalChannelNum <= 1}
                    />
                </FormGroup>
                <FormGroup
                    className="channel-map-control-label"
                    inline={true}
                    label="Image"
                    disabled={!channelMapSettings.isChannelMapEnabled}
                    helperText={
                        channelMapSettings.displayedImage?.type === ImageType.COLOR_BLENDING
                            ? `The channels are those of ${displayedFrame?.filename}. Spectrally matched layers show their nearest channel, and other layers show the same channel in all panels.`
                            : undefined
                    }
                >
                    <ImageSelect
                        value={channelMapSettings.displayedImage ? appStore.imageViewConfigStore.getImageListIndex(channelMapSettings.displayedImage.type, channelMapSettings.displayedImage.store.id) : -1}
                        options={AppStore.Instance.imageViewConfigStore.imageNames.map((name, index) => ({value: index, label: `${index}: ${name}`}))}
                        onChange={ev => appStore.setActiveImageByIndex(parseInt(ev.currentTarget.value))}
                        disabled={!channelMapSettings.isChannelMapEnabled}
                        style={{width: "100px"}}
                        data-testid="image-dropdown"
                    />
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label="Start channel" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <SafeNumericInput placeholder="Start channel" value={channelMapSettings.startChannel} min={0} max={numChannels - 1} onValueChange={this.onChannelChanged} disabled={!channelMapSettings.isChannelMapEnabled} />
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label="Channel step" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <SafeNumericInput
                        placeholder="Channel step"
                        min={1}
                        max={channelMapSettings.maxChannelStep}
                        value={channelMapSettings.channelStep}
                        stepSize={1}
                        intOnly={true}
                        onValueChange={channelMapSettings.setChannelStep}
                        disabled={!channelMapSettings.isChannelMapEnabled}
                    />
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label="Number of columns" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <SafeNumericInput
                        placeholder="Number of columns"
                        min={1}
                        max={ChannelMapStore.MAX_GRID_SIZE}
                        value={channelMapSettings.numColumns}
                        stepSize={1}
                        onValueChange={(value: number) => channelMapSettings.setNumColumns(value)}
                        disabled={!channelMapSettings.isChannelMapEnabled}
                    />
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label="Number of rows" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <SafeNumericInput
                        placeholder="Number of rows"
                        min={1}
                        max={ChannelMapStore.MAX_GRID_SIZE}
                        value={channelMapSettings.numRows}
                        stepSize={1}
                        onValueChange={(value: number) => channelMapSettings.setNumRows(value)}
                        disabled={!channelMapSettings.isChannelMapEnabled}
                    />
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label="Show channel string" disabled={!channelMapSettings.isChannelMapEnabled}>
                    <div style={{display: "flex", alignItems: "center"}}>
                        <Switch checked={channelMapSettings.shouldShowChannelString} onChange={ev => channelMapSettings.setShowChannelString(ev.currentTarget.checked)} disabled={!channelMapSettings.isChannelMapEnabled} />
                    </div>
                </FormGroup>
                <FormGroup className="channel-map-control-label" inline={true} label={otherAxis ? `Show ${otherAxis.name} string` : "Show frequency string"} disabled={!channelMapSettings.isChannelMapEnabled}>
                    <div style={{display: "flex", alignItems: "center"}}>
                        <Switch checked={channelMapSettings.shouldShowFrequencyString} onChange={ev => channelMapSettings.setShowFrequencyString(ev.currentTarget.checked)} disabled={!channelMapSettings.isChannelMapEnabled} />
                        {channelMapSettings.shouldShowFrequencyString && (
                            <Checkbox
                                checked={channelMapSettings.shouldShowFrequencyStringUnit}
                                onChange={(ev: React.ChangeEvent<HTMLInputElement>) => channelMapSettings.setShowFrequencyStringUnit(ev.currentTarget.checked)}
                                label="Show unit"
                                style={{marginLeft: "10px"}}
                                disabled={!channelMapSettings.isChannelMapEnabled}
                            />
                        )}
                    </div>
                </FormGroup>
                {!otherAxis && (
                    <FormGroup className="channel-map-control-label" inline={true} label="Show velocity string" disabled={!channelMapSettings.isChannelMapEnabled}>
                        <div style={{display: "flex", alignItems: "center"}}>
                            <Switch checked={channelMapSettings.shouldShowVelocityString} onChange={ev => channelMapSettings.setShowVelocityString(ev.currentTarget.checked)} disabled={!channelMapSettings.isChannelMapEnabled} />
                            {channelMapSettings.shouldShowVelocityString && (
                                <Checkbox
                                    checked={channelMapSettings.shouldShowVelocityStringUnit}
                                    onChange={(ev: React.ChangeEvent<HTMLInputElement>) => channelMapSettings.setShowVelocityStringUnit(ev.currentTarget.checked)}
                                    label="Show unit"
                                    style={{marginLeft: "10px"}}
                                    disabled={!channelMapSettings.isChannelMapEnabled}
                                />
                            )}
                        </div>
                    </FormGroup>
                )}
                <Collapse isOpen={isChannelMapLabelVisible}>
                    <FormGroup className={classNames("channel-map-control-label", "font-group")} inline={true} label="Font" disabled={!channelMapSettings.isChannelMapEnabled}>
                        {fontSelect(channelMapSettings.isChannelMapEnabled, channelMapSettings.font, channelMapSettings.setFont)}
                        <SafeNumericInput
                            min={7}
                            max={96}
                            placeholder="Font size"
                            value={channelMapSettings.fontSize}
                            onValueChange={(value: number) => channelMapSettings.setFontSize(value)}
                            disabled={!channelMapSettings.isChannelMapEnabled}
                        />
                    </FormGroup>
                    <FormGroup className="channel-map-control-label" inline={true} label="Custom color" disabled={!channelMapSettings.isChannelMapEnabled}>
                        <Switch checked={channelMapSettings.hasCustomColor} onChange={ev => channelMapSettings.setCustomColor(ev.currentTarget.checked)} disabled={!channelMapSettings.isChannelMapEnabled} />
                    </FormGroup>
                    <Collapse isOpen={channelMapSettings.hasCustomColor}>
                        <FormGroup className="channel-map-control-label" inline={true} label="Color" disabled={!channelMapSettings.isChannelMapEnabled}>
                            <AutoColorPickerComponent color={channelMapSettings.color} presetColors={SWATCH_COLORS} setColor={channelMapSettings.setColor} disableAlpha={true} disabled={!channelMapSettings.isChannelMapEnabled} />
                        </FormGroup>
                    </Collapse>
                </Collapse>
            </div>
        );

        return (
            <ResizeDetector onResize={this.onResize} throttleTime={33}>
                <div className={classNames("channel-map-control-containers", {[Classes.DARK]: appStore.isDarkTheme})}>
                    {displayedFrame ? (
                        <ScrollShadow>
                            <div className="channel-map-control-panel">
                                {channelMapControl}
                                {channelMapPanel}
                            </div>
                        </ScrollShadow>
                    ) : (
                        <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                    )}
                </div>
            </ResizeDetector>
        );
    }
}
