import * as React from "react";
import {FormGroup, HTMLSelect, Intent, Label, NonIdealState, type OptionProps, Switch, Text} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, autorun, computed, type IReactionDisposer, makeObservable} from "mobx";
import {observer} from "mobx-react";

import {ClearableNumericInputComponent, SafeNumericInput, ScrollShadow, SpectralSettingsComponent} from "components/Shared";
import {FrequencyUnit, ImageType, type SpectralSystem} from "enums";
import {NONLINEAR_SPECTRAL_AXIS_MESSAGE} from "models";
import {AppStore, FileBrowserStore} from "stores";
import {regionNumberOf} from "stores/Frame/Region/RegionIds";

import {AxisRangeComponent} from "./AxisRange/AxisRangeComponent";

import "./ImageSaveComponent.scss";

@observer
export class ImageSaveComponent extends React.Component {
    private readonly disposers: IReactionDisposer[] = [];

    constructor(props: any) {
        super(props);
        makeObservable(this);

        this.disposers.push(
            autorun(() => {
                const appStore = AppStore.Instance;
                const numChannels = appStore.activeFrame?.numChannels;
                if ((numChannels !== undefined && numChannels <= 1) || (this.isValidSaveSpectralRangeStart && this.isValidSaveSpectralRangeEnd)) {
                    appStore.endFileSaving();
                } else {
                    appStore.startFileSaving();
                }
            })
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    @computed get isValidSaveSpectralRangeStart() {
        const fileBrowser = FileBrowserStore.Instance;
        const min = AppStore.Instance.activeFrame?.channelValueBounds?.min;
        return min !== undefined && min <= fileBrowser.saveSpectralStart && fileBrowser.saveSpectralStart <= fileBrowser.saveSpectralEnd;
    }

    @computed get isValidSaveSpectralRangeEnd() {
        const fileBrowser = FileBrowserStore.Instance;
        const max = AppStore.Instance.activeFrame?.channelValueBounds?.max;
        return max !== undefined && fileBrowser.saveSpectralStart <= fileBrowser.saveSpectralEnd && fileBrowser.saveSpectralEnd <= max;
    }

    private onChangeShouldDropDegenerateAxes = () => {
        const fileBrowser = FileBrowserStore.Instance;
        fileBrowser.shouldDropDegenerateAxes = !fileBrowser.shouldDropDegenerateAxes;
    };

    private handleRegionChanged = (changeEvent: React.ChangeEvent<HTMLSelectElement>) => {
        FileBrowserStore.Instance?.setSaveRegionId(parseInt(changeEvent.target.value));
    };

    private handleSaveSpectralRangeStartChanged = (_valueAsNumber: number, valueAsString: string) => {
        FileBrowserStore.Instance?.setSaveSpectralStart(_valueAsNumber);
    };

    private handleSaveSpectralRangeEndChanged = (_valueAsNumber: number, valueAsString: string) => {
        FileBrowserStore.Instance?.setSaveSpectralEnd(_valueAsNumber);
    };

    updateSpectralCoordinate(coordStr: string): void {
        const activeFrame = AppStore.Instance.activeFrame;
        if (activeFrame?.setSpectralCoordinate(coordStr)) {
            FileBrowserStore.Instance.initialSaveSpectralRange();
        }
    }

    updateSpectralSystem(specsys: SpectralSystem): void {
        const activeFrame = AppStore.Instance.activeFrame;
        if (activeFrame?.setSpectralSystem(specsys)) {
            FileBrowserStore.Instance.initialSaveSpectralRange();
        }
    }

    updateStokes(option: number): void {
        FileBrowserStore.Instance.setSaveStokesOption(option);
    }

    /// Generate options for stokes via string
    get stokesOptions(): OptionProps[] {
        const stokesInfo = AppStore.Instance.activeFrame?.stokesInfo;

        if (stokesInfo) {
            const options: OptionProps[] = [];
            const addOption = (value: number, stokesInfoList: string[]) => {
                options.push({value: value, label: stokesInfoList.join(", ").replace(/, Stokes/g, ", ")});
            };

            const optionsAddFourElements = () => {
                addOption(4, [stokesInfo[3]]);
                addOption(7, stokesInfo.slice(2, 4));
                addOption(9, [stokesInfo[0], stokesInfo[3]]);
                addOption(10, [stokesInfo[1], stokesInfo[3]]);
                addOption(11, stokesInfo.slice(0, 3));
                addOption(12, stokesInfo.slice(1, 4));
            };
            const optionsAddThreeElements = () => {
                addOption(3, [stokesInfo[2]]);
                addOption(5, stokesInfo.slice(0, 2));
                addOption(6, stokesInfo.slice(1, 3));
                addOption(8, [stokesInfo[0], stokesInfo[2]]);
            };
            const optionsAddTwoElements = () => {
                addOption(1, [stokesInfo[0]]);
                addOption(2, [stokesInfo[1]]);
            };

            addOption(0, stokesInfo);
            switch (stokesInfo.length) {
                case 4:
                    optionsAddFourElements();
                    optionsAddThreeElements();
                    optionsAddTwoElements();
                    break;
                case 3:
                    optionsAddThreeElements();
                    optionsAddTwoElements();
                    break;
                case 2:
                    optionsAddTwoElements();
                    break;
                default:
                    break;
            }

            return options.sort((a, b) => (a.value as number) - (b.value as number));
        }
        return [];
    }

    render() {
        if (AppStore.Instance.activeImage?.type !== ImageType.FRAME) {
            return (
                <NonIdealState
                    icon="document"
                    description={
                        <span>
                            Color-blending and PV preview images cannot be saved.
                            <br />
                            <small>To save color-blending images, please save as a workspace via the File menu.</small>
                        </span>
                    }
                />
            );
        }
        if (AppStore.Instance.activeFrame?.isSpectralAxisNonlinear) {
            return <NonIdealState icon="document" description={<span>{NONLINEAR_SPECTRAL_AXIS_MESSAGE}</span>} />;
        }

        const fileBrowser = FileBrowserStore.Instance;
        const activeFrame = AppStore.Instance.activeFrame;
        const closedRegions = activeFrame?.regionSet?.regions.filter(region => region.regionId > 0 && region.isClosedRegion);
        const regionOptions: OptionProps[] = [{value: 0, label: "Image"}].concat(
            closedRegions?.map(region => ({
                value: region.regionId,
                label: `${region.name ? region.name : regionNumberOf(region.regionId)} (${CARTA.RegionType[region.regionType]})`
            })) || []
        );

        const numChannels = activeFrame?.numChannels;
        const min = activeFrame?.channelValueBounds?.min ?? 0;
        const max = activeFrame?.channelValueBounds?.max ?? 1;
        const delta = numChannels !== undefined && numChannels > 1 ? Math.abs(max - min) / (numChannels - 1) : Math.abs(max - min);
        const majorStepSize = delta * 0.1;
        return (
            <React.Fragment>
                {activeFrame && (
                    <div className="file-save">
                        <ScrollShadow>
                            <FormGroup className="file-name" label={"Source"} inline={true}>
                                <Text className="text" ellipsize={true} title={activeFrame.frameInfo.fileInfo.name}>
                                    {activeFrame.frameInfo.fileInfo.name}
                                </Text>
                            </FormGroup>
                            <FormGroup className="region-select" label={"Region"} inline={true}>
                                <HTMLSelect value={fileBrowser.saveRegionId} onChange={this.handleRegionChanged} options={regionOptions} />
                            </FormGroup>
                            {numChannels !== undefined && numChannels > 1 && (
                                <React.Fragment>
                                    <div className="coordinate-select">
                                        <SpectralSettingsComponent
                                            frame={activeFrame}
                                            onSpectralCoordinateChange={this.updateSpectralCoordinate}
                                            onSpectralSystemChange={this.updateSpectralSystem}
                                            disable={!activeFrame?.isSpectralChannel}
                                            customLabel="Range unit"
                                        />
                                    </div>
                                    <div className="range-select">
                                        <FormGroup label={"Range from"} inline={true}>
                                            <SafeNumericInput
                                                value={fileBrowser.saveSpectralStart}
                                                buttonPosition="none"
                                                placeholder="First channel"
                                                onValueChange={this.handleSaveSpectralRangeStartChanged}
                                                majorStepSize={null}
                                                stepSize={majorStepSize}
                                                minorStepSize={null}
                                                selectAllOnIncrement={true}
                                                intent={this.isValidSaveSpectralRangeStart ? Intent.NONE : Intent.DANGER}
                                            />
                                            <Label>{activeFrame.spectralUnit ? `(${activeFrame.spectralUnit})` : ""}</Label>
                                        </FormGroup>
                                        <FormGroup label={"Range to"} inline={true}>
                                            <SafeNumericInput
                                                value={fileBrowser.saveSpectralEnd}
                                                buttonPosition="none"
                                                placeholder="Last channel"
                                                onValueChange={this.handleSaveSpectralRangeEndChanged}
                                                majorStepSize={null}
                                                stepSize={majorStepSize}
                                                minorStepSize={null}
                                                selectAllOnIncrement={true}
                                                intent={this.isValidSaveSpectralRangeEnd ? Intent.NONE : Intent.DANGER}
                                            />
                                            <Label>{activeFrame.spectralUnit ? `(${activeFrame.spectralUnit})` : ""}</Label>
                                        </FormGroup>
                                    </div>
                                </React.Fragment>
                            )}
                            {activeFrame.placeAxes.map(({axis, name}) => (
                                <AxisRangeComponent key={`${activeFrame.id}-${axis}`} frame={activeFrame} axis={axis} name={name} />
                            ))}
                            {activeFrame.hasStokes && (
                                <div className="stokes-select">
                                    <FormGroup label={"Polarization"} inline={true}>
                                        <HTMLSelect
                                            value={fileBrowser.saveStokesOption || ""}
                                            options={this.stokesOptions}
                                            onChange={(event: React.ChangeEvent<HTMLSelectElement>) => this.updateStokes(parseInt(event.currentTarget.value))}
                                            data-testid="save-image-polarization-dropdown"
                                        />
                                    </FormGroup>
                                </div>
                            )}
                            {activeFrame.isRestFreqEditable && (
                                <div className="freq-input">
                                    <ClearableNumericInputComponent
                                        label="Rest frequency"
                                        value={fileBrowser.saveRestFreq.value}
                                        placeholder="Rest frequency"
                                        selectAllOnFocus={true}
                                        onValueChanged={fileBrowser.setSaveRestFreqVal}
                                        onValueCleared={fileBrowser.resetSaveRestFreq}
                                        resetDisabled={activeFrame.restFreqStore.isResetDisabled}
                                        tooltipContent={activeFrame.restFreqStore.defaultInfo}
                                        tooltipPlacement={"bottom"}
                                    />
                                    <HTMLSelect options={Object.values(FrequencyUnit)} value={fileBrowser.saveRestFreq.unit} onChange={ev => fileBrowser.setSaveRestFreqUnit(ev.currentTarget.value as FrequencyUnit)} />
                                </div>
                            )}
                            <Switch className="drop-degenerate" checked={fileBrowser.shouldDropDegenerateAxes} label="Drop degenerate axes" onChange={this.onChangeShouldDropDegenerateAxes} />
                            {activeFrame.isMasked && (
                                <Switch
                                    className="drop-degenerate"
                                    checked={fileBrowser.isSaveMaskIgnored}
                                    label="Save without the mask"
                                    onChange={action(ev => {
                                        fileBrowser.isSaveMaskIgnored = ev.currentTarget.checked;
                                    })}
                                    data-testid="save-without-mask"
                                />
                            )}
                        </ScrollShadow>
                    </div>
                )}
            </React.Fragment>
        );
    }
}
