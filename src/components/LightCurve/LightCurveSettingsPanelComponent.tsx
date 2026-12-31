import * as React from "react";
import {Button, FormGroup, HTMLSelect, Switch} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PlotTypeSelectorComponent, SafeNumericInput, ScrollShadow} from "components/Shared";
import {HelpType, LineSettings, PlotType} from "enums";
import {type DefaultWidgetConfig, type WidgetProps, WidgetsStore} from "stores";
import {LightCurveMethod, MAX_FIT_RADIUS, MIN_FIT_RADIUS} from "stores/LightCurve/measurement";
import {LightCurveTimeFormat} from "stores/Widgets";

import "./LightCurveSettingsPanelComponent.scss";

const TIME_FORMATS: {value: LightCurveTimeFormat; label: string}[] = [
    {value: LightCurveTimeFormat.Date, label: "Date (UTC)"},
    {value: LightCurveTimeFormat.Mjd, label: "MJD (UTC)"},
    {value: LightCurveTimeFormat.Jd, label: "JD (UTC)"},
    {value: LightCurveTimeFormat.Relative, label: "Since the first time"},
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
        const {selectedCurve, plotType, hiddenKeys} = widgetStore;
        const isPointSource = selectedCurve.method === LightCurveMethod.PointSource;
        return (
            <ScrollShadow>
                <div className="light-curve-settings">
                    <FormGroup label="Time axis" inline={true}>
                        <HTMLSelect
                            value={widgetStore.effectiveTimeFormat}
                            options={TIME_FORMATS}
                            disabled={!widgetStore.hasDates}
                            onChange={ev => widgetStore.setTimeFormat(ev.currentTarget.value as LightCurveTimeFormat)}
                            data-testid="light-curve-time-format"
                        />
                    </FormGroup>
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
                            max={MAX_FIT_RADIUS}
                            stepSize={0.5}
                            minorStepSize={0.1}
                            disabled={!isPointSource}
                            onValueChange={value => value >= MIN_FIT_RADIUS && value <= MAX_FIT_RADIUS && selectedCurve.set({fitRadius: value})}
                            data-testid="light-curve-fit-radius"
                        />
                    </FormGroup>
                    <FormGroup label="Fit a background" inline={true} disabled={!isPointSource}>
                        <Switch checked={selectedCurve.isBackgroundFitted} disabled={!isPointSource} onChange={ev => selectedCurve.set({isBackgroundFitted: ev.currentTarget.checked})} data-testid="light-curve-background" />
                    </FormGroup>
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
                    {hiddenKeys.size > 0 && <Button text={`Show ${hiddenKeys.size} hidden`} onClick={widgetStore.showAll} />}
                </div>
            </ScrollShadow>
        );
    }
}
