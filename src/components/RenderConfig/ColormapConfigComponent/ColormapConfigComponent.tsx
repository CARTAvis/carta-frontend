import * as React from "react";
import {Button, Collapse, FormGroup, Switch} from "@blueprintjs/core";
import type {ColorResult} from "@uiw/react-color";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";
import tinycolor from "tinycolor2";

import {BiasContrastSelectComponent, ColormapComponent, ColorPickerComponent, NumStepsInputComponent, ScalingParameterControlComponent, ScalingSelectComponent} from "components/Shared";
import {FrameScaling, Polarizations, PreferenceKeys} from "enums";
import {AppStore} from "stores";
import {RenderConfigStore} from "stores/Frame";
import {type ColormapStyle, CUSTOM_COLORMAP, getScalingParameterConfig, type SavedCustomColormap, SWATCH_COLORS} from "utilities";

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
    baseStyle: ColormapStyle;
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

    /** The style that the image has without the preview */
    private get baseColormapStyle(): ColormapStyle {
        const session = this.colormapPreviewSession;
        return session?.renderConfig === this.props.renderConfig ? session.baseStyle : this.props.renderConfig.colormapStyle;
    }

    @action private revertColormapPreview = () => {
        const session = this.colormapPreviewSession;
        this.colormapPreviewSession = null;
        session?.renderConfig.setColormapStyle(session.baseStyle);
    };

    @action private handleStyleHovered = (style: ColormapStyle) => {
        const renderConfig = this.props.renderConfig;
        if (this.colormapPreviewSession?.renderConfig !== renderConfig) {
            this.revertColormapPreview();
            this.colormapPreviewSession = {renderConfig, baseStyle: renderConfig.colormapStyle};
        }
        // A favorite without the colors of the custom colormap leaves those of the image.
        renderConfig.setColormapStyle({custom: this.baseColormapStyle.custom, ...style});
    };

    @action private handleStyleSelected = (style: ColormapStyle) => {
        const custom = this.baseColormapStyle.custom;
        this.colormapPreviewSession = null;
        this.props.renderConfig.setColormapStyle({custom, ...style});
    };

    private handleColormapHovered = (colormap: string) => this.handleStyleHovered({...this.baseColormapStyle, colormap});

    private handleColormapSelected = (colormap: string) => this.handleStyleSelected({...this.baseColormapStyle, colormap});

    private styleOfCustom = (custom: SavedCustomColormap): ColormapStyle => ({...this.baseColormapStyle, colormap: CUSTOM_COLORMAP, numSteps: custom.numSteps, custom});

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
                        numSteps={renderConfig.numSteps}
                        selectedColormap={renderConfig.colorMap}
                        onColormapSelect={this.handleColormapSelected}
                        onColormapHover={this.handleColormapHovered}
                        onDropdownOpenChange={this.handleColormapDropdownOpenChange}
                        enableAdditionalColor={true}
                        isAngle={appStore.activeFrame?.requiredPolarization === Polarizations.Pangle}
                        custom={renderConfig.customColormap}
                        onCustomSelect={custom => this.handleStyleSelected(this.styleOfCustom(custom))}
                        onCustomHover={custom => this.handleStyleHovered(this.styleOfCustom(custom))}
                        styles={{current: this.baseColormapStyle, onSelect: this.handleStyleSelected, onHover: this.handleStyleHovered}}
                    />
                </FormGroup>
                <FormGroup label={"Invert colormap"} inline={true}>
                    <Switch checked={renderConfig.isInverted} onChange={this.handleInvertedChanged} data-testid="render-config-invert-colormap-toggle" />
                </FormGroup>
                <FormGroup label={"Steps"} inline={true}>
                    <NumStepsInputComponent numSteps={renderConfig.numSteps} onChange={renderConfig.setNumSteps} data-testid="render-config-num-steps-input" />
                </FormGroup>
                {this.renderScalingParameter(renderConfig)}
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
