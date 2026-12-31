import * as React from "react";
import {FormGroup, H6, HTMLSelect, Switch, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {SafeNumericInput, ScrollShadow} from "components/Shared";
import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {HelpType, PointShape} from "enums";
import {type DefaultWidgetConfig, type WidgetProps, WidgetsStore} from "stores";
import {isNoiseRing, MAX_FIT_RADIUS, MAX_NOISE_RADIUS, MIN_FIT_RADIUS, type NoiseRing, PhotometryMethod} from "stores/Photometry/measurement";
import {getColorForTheme} from "utilities";

import {NearbyRegionsComponent} from "./NearbyRegionsComponent";
import {parsePercent} from "./samplesTable";

import "components/Shared/SettingsForm/SettingsForm.scss";
import "./PhotometrySettingsPanelComponent.scss";

/** How the chosen source is measured, as far as it is not in the toolbar of the widget */
@observer
export class PhotometrySettingsPanelComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "photometry-floating-settings",
            type: "floating-settings",
            minWidth: 400,
            minHeight: 225,
            defaultWidth: 440,
            defaultHeight: 330,
            title: "photometry-settings",
            isCloseable: true,
            parentId: "photometry",
            parentType: "photometry",
            helpType: HelpType.PHOTOMETRY
        };
    }

    render() {
        const widgetStore = WidgetsStore.Instance.photometryWidgets.get(this.props.id);
        if (!widgetStore) {
            return null;
        }
        const {photometry, source} = widgetStore;
        const {sources} = photometry;
        const [innerRadius, outerRadius] = source.noiseRing;
        const setNoiseRing = (noiseRing: NoiseRing) => isNoiseRing(noiseRing, source.fitRadius) && source.set({noiseRing});
        const calibrationHint = (
            <>
                Added to the error from the noise, as if it were independent in each image.
                <br />
                Single images can have another one in the view Images.
            </>
        );
        return (
            <div className="photometry-settings settings-form-panel">
                <ScrollShadow>
                    <div className="settings-form">
                        {sources.length > 1 ? (
                            <FormGroup label="Source" inline={true}>
                                <HTMLSelect
                                    value={source.id}
                                    options={sources.map(({id, name}) => ({value: id, label: name}))}
                                    onChange={ev => photometry.selectSource({id: Number(ev.currentTarget.value)})}
                                    data-testid="photometry-chosen"
                                />
                            </FormGroup>
                        ) : (
                            <p className="settings-form-subject">
                                Settings of <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(source.color)} /> <b>{source.name}</b>
                            </p>
                        )}
                        {source.hasPositionChoice && (
                            <FormGroup label="Position" inline={true}>
                                <HTMLSelect
                                    value={source.isPositionFitted ? "automatic" : "center"}
                                    options={[
                                        {value: "automatic", label: "Automatic"},
                                        {value: "center", label: "Region center"}
                                    ]}
                                    onChange={ev => source.set({isPositionFitted: ev.currentTarget.value === "automatic"})}
                                    data-testid="photometry-position"
                                />
                            </FormGroup>
                        )}
                        {source.method === PhotometryMethod.PointSource ? (
                            <>
                                <FormGroup label="Fit radius" labelInfo="(beams)" inline={true}>
                                    <SafeNumericInput
                                        value={source.fitRadius}
                                        min={MIN_FIT_RADIUS}
                                        max={Math.min(MAX_FIT_RADIUS, innerRadius)}
                                        stepSize={0.5}
                                        minorStepSize={0.1}
                                        onValueChange={value => value >= MIN_FIT_RADIUS && value <= Math.min(MAX_FIT_RADIUS, innerRadius) && source.set({fitRadius: value})}
                                        data-testid="photometry-fit-radius"
                                    />
                                </FormGroup>
                                <FormGroup label="Noise ring" labelInfo="(beams)" inline={true}>
                                    <div className="settings-form-range">
                                        <SafeNumericInput
                                            value={innerRadius}
                                            min={source.fitRadius}
                                            max={outerRadius}
                                            stepSize={0.5}
                                            minorStepSize={0.1}
                                            onValueChange={value => setNoiseRing([value, outerRadius])}
                                            aria-label="Inner radius of the noise ring"
                                            data-testid="photometry-noise-inner"
                                        />
                                        <span>to</span>
                                        <SafeNumericInput
                                            value={outerRadius}
                                            min={innerRadius}
                                            max={MAX_NOISE_RADIUS}
                                            stepSize={0.5}
                                            minorStepSize={0.1}
                                            onValueChange={value => setNoiseRing([innerRadius, value])}
                                            aria-label="Outer radius of the noise ring"
                                            data-testid="photometry-noise-outer"
                                        />
                                    </div>
                                </FormGroup>
                                <FormGroup label="Nearby sources" inline={true}>
                                    <NearbyRegionsComponent source={source} isDisabled={false} />
                                </FormGroup>
                                <FormGroup label="Fit a background" inline={true}>
                                    <Switch checked={source.isBackgroundFitted} onChange={ev => source.set({isBackgroundFitted: ev.currentTarget.checked})} data-testid="photometry-background" />
                                </FormGroup>
                                <H6 className="settings-form-section">All sources</H6>
                                <FormGroup label="Calibration error" labelInfo="(%)" inline={true}>
                                    <Tooltip content={calibrationHint} placement="top">
                                        <OptionalNumberInputComponent
                                            value={photometry.calibrationPercent}
                                            placeholder="None"
                                            isDisabled={false}
                                            label="Calibration error"
                                            testId="photometry-calibration"
                                            parse={parsePercent}
                                            onChange={photometry.setCalibrationPercent}
                                        />
                                    </Tooltip>
                                </FormGroup>
                            </>
                        ) : (
                            <p className="settings-form-note">This method has no errors, so there is no S/N.</p>
                        )}
                    </div>
                </ScrollShadow>
            </div>
        );
    }
}
