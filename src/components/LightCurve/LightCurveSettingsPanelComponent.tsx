import * as React from "react";
import {FormGroup, HTMLSelect, Switch, Tab, Tabs, Tooltip} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PlotTypeSelectorComponent, SafeNumericInput, ScrollShadow, TimeSettingsComponent} from "components/Shared";
import {HelpType, LineSettings, PlotType} from "enums";
import {type DefaultWidgetConfig, TimeSeriesStore, type WidgetProps, WidgetsStore} from "stores";
import {isNoiseRing, LightCurveMethod, MAX_FIT_RADIUS, MAX_NOISE_RADIUS, MIN_FIT_RADIUS, type NoiseRing} from "stores/LightCurve/measurement";
import {LightCurveTimeFormat} from "stores/Widgets";

import {LightCurveTimesComponent} from "./LightCurveTimesComponent";
import {NearbyRegionsComponent} from "./NearbyRegionsComponent";
import {PercentInputComponent} from "./PercentInputComponent";

import "./LightCurveSettingsPanelComponent.scss";

const TIME_FORMATS: {value: LightCurveTimeFormat; label: string}[] = [
    {value: LightCurveTimeFormat.Date, label: "Date"},
    {value: LightCurveTimeFormat.Mjd, label: "MJD"},
    {value: LightCurveTimeFormat.Jd, label: "JD"},
    {value: LightCurveTimeFormat.Relative, label: "Relative"},
    {value: LightCurveTimeFormat.Index, label: "Index"}
];

@observer
export class LightCurveSettingsPanelComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "light-curve-floating-settings",
            type: "floating-settings",
            minWidth: 320,
            minHeight: 225,
            defaultWidth: 400,
            defaultHeight: 365,
            title: "light-curve-settings",
            isCloseable: true,
            parentId: "light-curve",
            parentType: "light-curve",
            helpType: HelpType.LIGHT_CURVE
        };
    }

    render() {
        const widgetStore = WidgetsStore.Instance.lightCurveWidgets.get(this.props.id);
        if (!widgetStore) {
            return null;
        }
        const {selectedCurve, plotType} = widgetStore;
        const isPointSource = selectedCurve.method === LightCurveMethod.PointSource;
        const [innerRadius, outerRadius] = selectedCurve.noiseRing;
        const setNoiseRing = (noiseRing: NoiseRing) => isNoiseRing(noiseRing, selectedCurve.fitRadius) && selectedCurve.set({noiseRing});
        const {effectiveTimeFormat: timeFormat} = widgetStore;
        const calibrationHint = (
            <>
                Added to the error from the noise, as if it were independent in each image.
                <br />
                Single images can have another one in the tab Times.
            </>
        );
        const measurement = (
            <ScrollShadow>
                <div className="light-curve-settings-form">
                    <FormGroup label="Position" inline={true} disabled={!selectedCurve.hasPositionChoice}>
                        <HTMLSelect
                            value={selectedCurve.isPositionFitted && selectedCurve.hasPositionChoice ? "automatic" : "center"}
                            options={[
                                {value: "automatic", label: "Automatic"},
                                {value: "center", label: "Region center"}
                            ]}
                            disabled={!selectedCurve.hasPositionChoice}
                            onChange={ev => selectedCurve.set({isPositionFitted: ev.currentTarget.value === "automatic"})}
                            data-testid="light-curve-position"
                        />
                    </FormGroup>
                    <FormGroup label="Fit radius" labelInfo="(beams)" inline={true} disabled={!isPointSource}>
                        <SafeNumericInput
                            value={selectedCurve.fitRadius}
                            min={MIN_FIT_RADIUS}
                            max={Math.min(MAX_FIT_RADIUS, innerRadius)}
                            stepSize={0.5}
                            minorStepSize={0.1}
                            disabled={!isPointSource}
                            onValueChange={value => value >= MIN_FIT_RADIUS && value <= Math.min(MAX_FIT_RADIUS, innerRadius) && selectedCurve.set({fitRadius: value})}
                            data-testid="light-curve-fit-radius"
                        />
                    </FormGroup>
                    <FormGroup label="Noise ring" labelInfo="(beams)" inline={true} disabled={!isPointSource}>
                        <div className="light-curve-noise-ring">
                            <SafeNumericInput
                                value={innerRadius}
                                min={selectedCurve.fitRadius}
                                max={outerRadius}
                                stepSize={0.5}
                                minorStepSize={0.1}
                                disabled={!isPointSource}
                                onValueChange={value => setNoiseRing([value, outerRadius])}
                                aria-label="Inner radius of the noise ring"
                                data-testid="light-curve-noise-inner"
                            />
                            <span>to</span>
                            <SafeNumericInput
                                value={outerRadius}
                                min={innerRadius}
                                max={MAX_NOISE_RADIUS}
                                stepSize={0.5}
                                minorStepSize={0.1}
                                disabled={!isPointSource}
                                onValueChange={value => setNoiseRing([innerRadius, value])}
                                aria-label="Outer radius of the noise ring"
                                data-testid="light-curve-noise-outer"
                            />
                        </div>
                    </FormGroup>
                    <FormGroup label="Nearby sources" inline={true} disabled={!isPointSource}>
                        <NearbyRegionsComponent curve={selectedCurve} isDisabled={!isPointSource} />
                    </FormGroup>
                    <FormGroup label="Calibration error" labelInfo="(%)" inline={true} disabled={!isPointSource}>
                        <Tooltip content={calibrationHint} placement="top" disabled={!isPointSource}>
                            <PercentInputComponent
                                value={widgetStore.calibrationPercent}
                                placeholder="None"
                                isDisabled={!isPointSource}
                                label="Calibration error"
                                testId="light-curve-calibration"
                                onChange={widgetStore.setCalibrationPercent}
                            />
                        </Tooltip>
                    </FormGroup>
                    <FormGroup label="Fit a background" inline={true} disabled={!isPointSource}>
                        <Switch checked={selectedCurve.isBackgroundFitted} disabled={!isPointSource} onChange={ev => selectedCurve.set({isBackgroundFitted: ev.currentTarget.checked})} data-testid="light-curve-background" />
                    </FormGroup>
                </div>
            </ScrollShadow>
        );
        const timeAxis = (
            <ScrollShadow>
                <div className="light-curve-settings-form">
                    <FormGroup label="Format" inline={true}>
                        <HTMLSelect
                            value={widgetStore.effectiveTimeFormat}
                            options={TIME_FORMATS}
                            disabled={!widgetStore.hasDates}
                            onChange={ev => widgetStore.setTimeFormat(ev.currentTarget.value as LightCurveTimeFormat)}
                            data-testid="light-curve-time-format"
                        />
                    </FormGroup>
                    {timeFormat !== LightCurveTimeFormat.Index && (
                        <TimeSettingsComponent
                            store={widgetStore}
                            kind={timeFormat === LightCurveTimeFormat.Date ? "date" : timeFormat === LightCurveTimeFormat.Relative ? "relative" : "number"}
                            times={TimeSeriesStore.Instance.measurableElements}
                            testId="light-curve"
                        />
                    )}
                </div>
            </ScrollShadow>
        );
        const styling = (
            <ScrollShadow>
                <div className="light-curve-settings-form">
                    <FormGroup label="Line style" inline={true}>
                        <PlotTypeSelectorComponent value={plotType} onValueChanged={widgetStore.setPlotType} />
                    </FormGroup>
                    <FormGroup label="Point size" labelInfo="(px)" inline={true}>
                        <SafeNumericInput value={widgetStore.pointSize} min={LineSettings.MIN_POINT_SIZE} max={LineSettings.MAX_POINT_SIZE} stepSize={LineSettings.POINT_SIZE_STEP_SIZE} onValueChange={widgetStore.setPointSize} />
                    </FormGroup>
                    <FormGroup label="Line width" labelInfo="(px)" inline={true} disabled={plotType === PlotType.POINTS}>
                        <SafeNumericInput
                            value={widgetStore.lineWidth}
                            min={LineSettings.MIN_WIDTH}
                            max={LineSettings.MAX_WIDTH}
                            stepSize={LineSettings.LINE_WIDTH_STEP_SIZE}
                            disabled={plotType === PlotType.POINTS}
                            onValueChange={widgetStore.setLineWidth}
                        />
                    </FormGroup>
                </div>
            </ScrollShadow>
        );
        return (
            <div className="light-curve-settings">
                <Tabs id="light-curve-settings-tabs" renderActiveTabPanelOnly={true}>
                    <Tab id="measurement" title="Measurement" panel={measurement} />
                    <Tab id="time-axis" title="Time axis" panel={timeAxis} data-testid="light-curve-time-axis-tab" />
                    <Tab id="styling" title="Styling" panel={styling} />
                    <Tab id="times" title="Times" panel={<LightCurveTimesComponent widgetStore={widgetStore} />} data-testid="light-curve-times-tab" />
                </Tabs>
            </div>
        );
    }
}
