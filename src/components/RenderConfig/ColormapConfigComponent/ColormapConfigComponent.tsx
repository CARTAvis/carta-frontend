import * as React from "react";
import {Button, Collapse, FormGroup, Switch, Tooltip} from "@blueprintjs/core";
import type {ColorResult} from "@uiw/react-color";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";
import tinycolor from "tinycolor2";

import {BiasContrastSelectComponent, ColormapComponent, ColorPickerComponent, SafeNumericInput, ScalingParameterControlComponent, ScalingSelectComponent} from "components/Shared";
import {FrameScaling, PreferenceKeys} from "enums";
import {AppStore} from "stores";
import {RenderConfigStore} from "stores/Frame";
import {getScalingParameterConfig, MAX_NOISE_REDUCTION, SWATCH_COLORS} from "utilities";

interface ColormapConfigProps {
    renderConfig: RenderConfigStore;
    /** Whether the Bias / Contrast section is open. */
    isBiasContrastOpen: boolean;
    onBiasContrastOpenChange: (isOpen: boolean) => void;
}

interface ScalingPreviewSession {
    renderConfig: RenderConfigStore;
    baseScaling: FrameScaling;
}

interface ColormapPreviewSession {
    renderConfig: RenderConfigStore;
    baseColormap: string;
}

@observer
export class ColormapConfigComponent extends React.Component<ColormapConfigProps> {
    @observable.ref private scalingPreviewSession: ScalingPreviewSession | null = null;
    @observable.ref private colormapPreviewSession: ColormapPreviewSession | null = null;

    private switchExtendBiasContrast = () => {
        this.props.onBiasContrastOpenChange(!this.props.isBiasContrastOpen);
    };

    constructor(props) {
        super(props);
        makeObservable(this);
    }

    handleInvertedChanged: React.ChangeEventHandler<HTMLInputElement> = evt => {
        this.props.renderConfig.setInverted(evt.currentTarget.checked);
    };

    private renderScalingParameter(renderConfig: RenderConfigStore): React.ReactNode {
        const currentScaling = renderConfig.scaling;
        const currentParameterConfig = getScalingParameterConfig(currentScaling);
        const isDisabled = !currentParameterConfig;
        const scaling = isDisabled ? FrameScaling.GAMMA : currentScaling;
        const parameterConfig = currentParameterConfig ?? getScalingParameterConfig(FrameScaling.GAMMA)!;
        const isGamma = scaling === FrameScaling.GAMMA;
        return (
            <FormGroup label={isGamma ? "Gamma" : "Alpha"} inline={true} disabled={isDisabled}>
                <ScalingParameterControlComponent
                    scaling={scaling}
                    min={parameterConfig.min}
                    max={parameterConfig.max}
                    value={isDisabled ? undefined : renderConfig.getScalingParameter(scaling)}
                    disabled={isDisabled}
                    onValueChange={value => renderConfig.setScalingParameter(scaling, value)}
                />
            </FormGroup>
        );
    }

    @action private revertScalingPreview = () => {
        const session = this.scalingPreviewSession;
        this.scalingPreviewSession = null;

        if (session && session.renderConfig.scaling !== session.baseScaling) {
            session.renderConfig.previewScaling(session.baseScaling);
        }
    };

    @action private handleScalingHovered = (scaling: FrameScaling) => {
        const renderConfig = this.props.renderConfig;
        if (this.scalingPreviewSession?.renderConfig !== renderConfig) {
            this.revertScalingPreview();
            this.scalingPreviewSession = {renderConfig, baseScaling: renderConfig.scaling};
        }
        if (renderConfig.scaling !== scaling) {
            renderConfig.previewScaling(scaling);
        }
    };

    @action private handleScalingSelected = (scaling: FrameScaling) => {
        this.scalingPreviewSession = null;
        this.props.renderConfig.setScaling(scaling);
    };

    private handleScalingDropdownOpenChange = (isOpen: boolean) => {
        if (!isOpen) {
            this.revertScalingPreview();
        }
    };

    @action private revertColormapPreview = () => {
        const session = this.colormapPreviewSession;
        this.colormapPreviewSession = null;

        if (session && session.renderConfig.colorMap !== session.baseColormap) {
            session.renderConfig.setColorMap(session.baseColormap);
        }
    };

    @action private handleColormapHovered = (colormap: string) => {
        const renderConfig = this.props.renderConfig;
        if (this.colormapPreviewSession?.renderConfig !== renderConfig) {
            this.revertColormapPreview();
            this.colormapPreviewSession = {renderConfig, baseColormap: renderConfig.colorMap};
        }
        if (renderConfig.colorMap !== colormap) {
            renderConfig.setColorMap(colormap);
        }
    };

    @action private handleColormapSelected = (colormap: string) => {
        this.colormapPreviewSession = null;
        this.props.renderConfig.setColorMap(colormap);
    };

    private handleColormapDropdownOpenChange = (isOpen: boolean) => {
        if (!isOpen) {
            this.revertColormapPreview();
        }
    };

    componentDidUpdate(prevProps: ColormapConfigProps): void {
        if (prevProps.renderConfig !== this.props.renderConfig) {
            this.revertScalingPreview();
            this.revertColormapPreview();
        }
    }

    componentWillUnmount(): void {
        this.revertScalingPreview();
        this.revertColormapPreview();
    }

    render() {
        if (!this.props.renderConfig) {
            return null;
        }

        const appStore = AppStore.Instance;
        const preference = appStore.preferenceStore;

        const renderConfig = this.props.renderConfig;
        return (
            <React.Fragment>
                <FormGroup label={"Scaling"} inline={true}>
                    <ScalingSelectComponent selectedItem={renderConfig.scaling} onItemSelect={this.handleScalingSelected} onItemHover={this.handleScalingHovered} onDropdownOpenChange={this.handleScalingDropdownOpenChange} />
                </FormGroup>
                <FormGroup label={"Colormap"} inline={true}>
                    <ColormapComponent
                        inverted={renderConfig.isInverted}
                        selectedColormap={renderConfig.colorMap}
                        onColormapSelect={this.handleColormapSelected}
                        onColormapHover={this.handleColormapHovered}
                        onDropdownOpenChange={this.handleColormapDropdownOpenChange}
                        enableAdditionalColor={true}
                        onCustomColorSelect={renderConfig.setCustomHexEnd}
                        onCustomColorStartSelect={renderConfig.setCustomHexStart}
                        selectedCustomColor={renderConfig.customColormapHexEnd}
                        customColorStart={renderConfig.customColormapHexStart}
                    />
                </FormGroup>
                <FormGroup label={"Invert colormap"} inline={true}>
                    <Switch checked={renderConfig.isInverted} onChange={this.handleInvertedChanged} data-testid="render-config-invert-colormap-toggle" />
                </FormGroup>
                {this.renderScalingParameter(renderConfig)}
                <FormGroup
                    label={
                        <Tooltip
                            content={
                                <span>
                                    Reduces the contrast of values within about this many sigma of the background.
                                    <br />
                                    It changes only the rendering, not the data. Zero is off.
                                </span>
                            }
                        >
                            Noise reduction (σ)
                        </Tooltip>
                    }
                    inline={true}
                    className="noise-reduction"
                >
                    <SafeNumericInput
                        min={0}
                        max={MAX_NOISE_REDUCTION}
                        clampValueOnBlur={true}
                        value={renderConfig.noiseReduction}
                        stepSize={0.5}
                        minorStepSize={0.1}
                        majorStepSize={1}
                        onValueChange={renderConfig.setNoiseReduction}
                        data-testid="render-config-noise-reduction-input"
                    />
                </FormGroup>
                <FormGroup inline={true}>
                    <Button variant="minimal" className={"bias-contrast-button"} endIcon={this.props.isBiasContrastOpen ? "double-chevron-up" : "double-chevron-down"} alignText={"right"} size="small" onClick={this.switchExtendBiasContrast}>
                        {"Bias / Contrast"}
                    </Button>
                </FormGroup>
                <Collapse isOpen={this.props.isBiasContrastOpen}>
                    <BiasContrastSelectComponent
                        bias={renderConfig.bias}
                        contrast={renderConfig.contrast}
                        setBias={renderConfig.setBias}
                        setContrast={renderConfig.setContrast}
                        setBiasContrast={renderConfig.setBiasContrast}
                        resetBias={renderConfig.resetBias}
                        resetContrast={renderConfig.resetContrast}
                        boardWidth={130}
                        boardHeight={130}
                        biasMin={RenderConfigStore.BIAS_MIN}
                        biasMax={RenderConfigStore.BIAS_MAX}
                        contrastMin={RenderConfigStore.CONTRAST_MIN}
                        contrastMax={RenderConfigStore.CONTRAST_MAX}
                    />
                </Collapse>
                <FormGroup inline={true} label="NaN color" className="nan-color-button">
                    <ColorPickerComponent
                        color={tinycolor(appStore.imageViewConfigStore.nanColor).toRgb()}
                        presetColors={[...SWATCH_COLORS, "transparent"]}
                        setColor={(color: ColorResult) => {
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_NAN_COLOR_HEX, tinycolor(color.rgba).toRgbString());
                        }}
                        disableAlpha={false}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
            </React.Fragment>
        );
    }
}
