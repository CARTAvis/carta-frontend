import * as React from "react";
import {FormGroup, H6, HTMLSelect, InputGroup, Tab, Tabs} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PlotTypeSelectorComponent, SafeNumericInput, ScrollShadow, TimeSettingsComponent} from "components/Shared";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {HelpType, LineSettings, PlotType, RelativeTimeUnit, TimeScale} from "enums";
import {FormatIntensityUnit} from "models";
import {type DefaultWidgetConfig, TimeSeriesStore, type WidgetProps, WidgetsStore} from "stores";
import {BandMode} from "stores/LightCurve/bands";
import {BelowLimitStyle, LightCurveScale, LightCurveTimeFormat, MAX_SIGMA_LEVEL, MIN_SIGMA_LEVEL, PERIOD_UNITS, type PeriodUnit, type SettingsTab} from "stores/Widgets";
import {getRelativeUnitInfo, SECONDS_PER_DAY} from "utilities";

import {LightCurveBandsComponent} from "./LightCurveBandsComponent";
import {LightCurveFitComponent} from "./LightCurveFitComponent";
import {LightCurvePeriodComponent} from "./LightCurvePeriodComponent";
import {parseOptionalNumber, parsePeriod, parseTime} from "./typedNumbers";

import "components/Shared/SettingsForm/SettingsForm.scss";
import "./LightCurveSettingsPanelComponent.scss";

const TIME_FORMATS: {value: LightCurveTimeFormat; label: string}[] = [
    {value: LightCurveTimeFormat.Auto, label: "Automatic (UTC)"},
    {value: LightCurveTimeFormat.Date, label: "ISO 8601"},
    {value: LightCurveTimeFormat.Mjd, label: "Modified Julian Date (MJD)"},
    {value: LightCurveTimeFormat.Jd, label: "Julian Date (JD)"},
    {value: LightCurveTimeFormat.Relative, label: "Relative"},
    {value: LightCurveTimeFormat.Phase, label: "Phase of a period"},
    {value: LightCurveTimeFormat.Index, label: "Index"}
];

const PERIOD_UNIT_NAMES: Record<PeriodUnit, string> = {
    [RelativeTimeUnit.SECOND]: "s",
    [RelativeTimeUnit.MINUTE]: "min",
    [RelativeTimeUnit.HOUR]: "h",
    [RelativeTimeUnit.DAY]: "d"
};

const AXIS_SCALES = [
    {value: LightCurveScale.Linear, label: "Linear"},
    {value: LightCurveScale.Logarithmic, label: "Logarithmic"}
];

/** A keyword of FITS with a hierarchy can be this long. */
const MAX_KEYWORD_LENGTH = 80;

const SETTINGS_KINDS = {
    [LightCurveTimeFormat.Auto]: "automatic",
    [LightCurveTimeFormat.Date]: "date",
    [LightCurveTimeFormat.Mjd]: "number",
    [LightCurveTimeFormat.Jd]: "number",
    [LightCurveTimeFormat.Relative]: "relative"
} as const;

/** The keyword counts after Enter or when the field loses the focus. An empty text brings the old one back. */
const KeywordInputComponent = ({value, onChange}: {value: string; onChange: (keyword: string) => void}) => {
    // Undefined while the user does not type
    const [typed, setTyped] = React.useState<string>();
    const commit = () => {
        const keyword = typed?.trim().toUpperCase();
        if (keyword && keyword !== value) {
            onChange(keyword);
        }
        setTyped(undefined);
    };
    return <InputGroup value={typed ?? value} maxLength={MAX_KEYWORD_LENGTH} aria-label="Keyword" onValueChange={setTyped} onBlur={commit} onKeyDown={ev => ev.key === "Enter" && commit()} data-testid="light-curve-band-keyword" />;
};

@observer
export class LightCurveSettingsPanelComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "light-curve-floating-settings",
            type: "floating-settings",
            minWidth: 400,
            minHeight: 225,
            defaultWidth: 560,
            defaultHeight: 480,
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
        const {plotType} = widgetStore;
        // The format can wait for a period.
        const timeFormat = widgetStore.hasDates ? widgetStore.timeFormat : LightCurveTimeFormat.Index;
        const {foldPeriod, foldPeriodUnit, foldEpochMjdUtc} = widgetStore;
        const daysPerUnit = getRelativeUnitInfo(foldPeriodUnit).seconds / SECONDS_PER_DAY;
        const phaseSettings = (
            <>
                <FormGroup label="Period" inline={true}>
                    <div className="settings-form-range light-curve-fold-period">
                        <OptionalNumberInputComponent
                            value={foldPeriod === undefined ? undefined : Number((foldPeriod / daysPerUnit).toPrecision(10))}
                            placeholder="None"
                            isDisabled={false}
                            label="Period"
                            testId="light-curve-fold-period"
                            parse={parsePeriod}
                            onChange={value => widgetStore.setFoldPeriod(value === undefined ? undefined : value * daysPerUnit)}
                        />
                        <HTMLSelect
                            value={foldPeriodUnit}
                            options={PERIOD_UNITS.map(unit => ({value: unit, label: PERIOD_UNIT_NAMES[unit]}))}
                            onChange={ev => widgetStore.setFoldPeriodUnit(ev.currentTarget.value as PeriodUnit)}
                            aria-label="Unit of the period"
                            data-testid="light-curve-fold-unit"
                        />
                    </div>
                </FormGroup>
                <FormGroup label="Phase 0 at" labelInfo="(UTC)" inline={true} className="light-curve-fit-start">
                    <OptionalNumberInputComponent
                        value={foldEpochMjdUtc}
                        shownText={foldEpochMjdUtc === undefined ? undefined : `${Number(foldEpochMjdUtc.toFixed(6))}`}
                        placeholder="The first time"
                        isDisabled={false}
                        label="Time of phase 0"
                        testId="light-curve-fold-epoch"
                        parse={text => parseTime(text, TimeScale.UTC)}
                        onChange={widgetStore.setFoldEpoch}
                    />
                </FormGroup>
                <FormGroup label="Cycles" inline={true}>
                    <HTMLSelect value={widgetStore.phaseCycles} options={[1, 2]} onChange={ev => widgetStore.setPhaseCycles(ev.currentTarget.value === "1" ? 1 : 2)} data-testid="light-curve-fold-cycles" />
                </FormGroup>
                {foldPeriod === undefined && (
                    <p className="settings-form-note" data-testid="light-curve-fold-missing">
                        Without a period, the axis shows the dates.
                    </p>
                )}
                {widgetStore.isFoldPeriodLong && (
                    <p className="settings-form-note" data-testid="light-curve-fold-long">
                        The period is longer than the data, so no part of the curve is seen twice.
                    </p>
                )}
                <p className="settings-form-note">The tab Period can find the period. The times are those in the headers, without a correction to the barycenter of the solar system, which can matter for periods shorter than some hours.</p>
            </>
        );
        const timeAxis = (
            <ScrollShadow>
                <div className="settings-form">
                    <FormGroup label="Format" inline={true}>
                        <HTMLSelect
                            value={timeFormat}
                            options={TIME_FORMATS}
                            disabled={!widgetStore.hasDates}
                            onChange={ev => widgetStore.setTimeFormat(ev.currentTarget.value as LightCurveTimeFormat)}
                            data-testid="light-curve-time-format"
                        />
                    </FormGroup>
                    {timeFormat === LightCurveTimeFormat.Phase && phaseSettings}
                    {timeFormat !== LightCurveTimeFormat.Index && timeFormat !== LightCurveTimeFormat.Phase && (
                        <TimeSettingsComponent
                            store={widgetStore}
                            kind={SETTINGS_KINDS[timeFormat]}
                            times={TimeSeriesStore.Instance.measurableElements}
                            hasCollisions={widgetStore.hasTimeCollisions}
                            collisionText="Some times are written in the same way. Increase the precision."
                            precisionHint="For the times in the table and below the plot. The marks of the axis have the digits that they need."
                            testId="light-curve"
                        />
                    )}
                    {timeFormat === LightCurveTimeFormat.Relative && (
                        <FormGroup label="Axis" inline={true}>
                            <HTMLSelect value={widgetStore.timeAxisScale} options={AXIS_SCALES} onChange={ev => widgetStore.setTimeAxisScale(ev.currentTarget.value as LightCurveScale)} data-testid="light-curve-time-axis-scale" />
                        </FormGroup>
                    )}
                    {widgetStore.isTimeLogarithmic && <p className="settings-form-note">A logarithmic axis cannot show the reference time and what is before it.</p>}
                </div>
            </ScrollShadow>
        );
        const {isLogarithmic, hasArrows, limits, displayUnit} = widgetStore;
        /** The text is in the unit of the plot. */
        const limitOf = (end: "min" | "max") => {
            const value = limits[end];
            const parse = (text: string) => {
                const typed = parseOptionalNumber(text);
                const next = {...limits, [end]: typed?.value === undefined ? undefined : typed.value / displayUnit.factor};
                const isPossible = !(isLogarithmic && next[end] !== undefined && next[end] <= 0) && !(next.min !== undefined && next.max !== undefined && next.min >= next.max);
                return typed && isPossible ? typed : undefined;
            };
            return (
                <OptionalNumberInputComponent
                    value={value === undefined ? undefined : Number((value * displayUnit.factor).toPrecision(12))}
                    placeholder="Auto"
                    isDisabled={false}
                    label={end === "min" ? "Lower limit" : "Upper limit"}
                    testId={`light-curve-limit-${end}`}
                    parse={parse}
                    onChange={typed => widgetStore.setLimits({...limits, [end]: typed === undefined ? undefined : typed / displayUnit.factor})}
                />
            );
        };
        const sigmaInput = (value: number, onChange: (value: number) => void, testId: string) => (
            <SafeNumericInput
                value={value}
                min={MIN_SIGMA_LEVEL}
                max={MAX_SIGMA_LEVEL}
                stepSize={1}
                minorStepSize={0.1}
                onValueChange={sigmas => sigmas >= MIN_SIGMA_LEVEL && sigmas <= MAX_SIGMA_LEVEL && onChange(sigmas)}
                data-testid={testId}
            />
        );
        const plot = (
            <ScrollShadow>
                <div className="settings-form">
                    <FormGroup label="Vertical axis" inline={true}>
                        <HTMLSelect value={widgetStore.valueScale} options={AXIS_SCALES} onChange={ev => widgetStore.setValueScale(ev.currentTarget.value as LightCurveScale)} data-testid="light-curve-value-scale" />
                    </FormGroup>
                    <FormGroup label="Limits" labelInfo={displayUnit.unit && `(${FormatIntensityUnit(displayUnit.unit)})`} inline={true}>
                        <div className="settings-form-range">
                            {limitOf("min")}
                            <span>to</span>
                            {limitOf("max")}
                        </div>
                    </FormGroup>
                    {widgetStore.hasErrors && (
                        <>
                            <H6 className="settings-form-section">Below the detection limit</H6>
                            <FormGroup label="Detection limit" labelInfo="(sigma)" inline={true}>
                                {sigmaInput(widgetStore.detectionLimit, widgetStore.setDetectionLimit, "light-curve-detection-limit")}
                            </FormGroup>
                            <FormGroup label="Draw as" inline={true} disabled={isLogarithmic}>
                                <HTMLSelect
                                    value={hasArrows ? BelowLimitStyle.Arrows : BelowLimitStyle.PalePoints}
                                    options={[
                                        {value: BelowLimitStyle.PalePoints, label: "Pale points"},
                                        {value: BelowLimitStyle.Arrows, label: "Arrows"}
                                    ]}
                                    disabled={isLogarithmic}
                                    onChange={ev => widgetStore.setBelowLimitStyle(ev.currentTarget.value as BelowLimitStyle)}
                                    data-testid="light-curve-below-limit"
                                />
                            </FormGroup>
                            {hasArrows && (
                                <FormGroup label="Arrow starts at" labelInfo="(sigma)" inline={true}>
                                    {sigmaInput(widgetStore.upperLimitLevel, widgetStore.setUpperLimitLevel, "light-curve-arrow-start")}
                                </FormGroup>
                            )}
                            {isLogarithmic && <p className="settings-form-note">A logarithmic axis always has arrows.</p>}
                        </>
                    )}
                    <H6 className="settings-form-section">Bands</H6>
                    <FormGroup label="Divide into bands" inline={true}>
                        <HTMLSelect
                            value={widgetStore.bandMode}
                            options={[
                                {value: BandMode.Automatic, label: "Automatic"},
                                {value: BandMode.None, label: "None"},
                                {value: BandMode.Keyword, label: "Header keyword"}
                            ]}
                            title="Automatic: by the frequency, or by the keyword FILTER of images without a frequency"
                            onChange={ev => widgetStore.setBandMode(ev.currentTarget.value as BandMode)}
                            data-testid="light-curve-band-mode"
                        />
                    </FormGroup>
                    {widgetStore.bandMode === BandMode.Keyword && (
                        <FormGroup label="Keyword" inline={true}>
                            <KeywordInputComponent value={widgetStore.bandKeyword} onChange={widgetStore.setBandKeyword} />
                        </FormGroup>
                    )}
                    {widgetStore.bandProblem && (
                        <p className="settings-form-note" data-testid="light-curve-band-problem">
                            {widgetStore.bandProblem}
                        </p>
                    )}
                    <LightCurveBandsComponent widgetStore={widgetStore} />
                    <H6 className="settings-form-section">Points and lines</H6>
                    <FormGroup label="Line style" inline={true}>
                        <PlotTypeSelectorComponent value={plotType} onValueChanged={widgetStore.setPlotType} />
                    </FormGroup>
                    <FormGroup label="Point size" labelInfo="(px)" inline={true}>
                        <SafeNumericInput value={widgetStore.pointSize} min={LineSettings.MIN_POINT_SIZE} max={LineSettings.MAX_POINT_SIZE} stepSize={LineSettings.POINT_SIZE_STEP_SIZE} onValueChange={widgetStore.setPointSize} />
                    </FormGroup>
                    {plotType !== PlotType.POINTS && (
                        <FormGroup label="Line width" labelInfo="(px)" inline={true}>
                            <SafeNumericInput value={widgetStore.lineWidth} min={LineSettings.MIN_WIDTH} max={LineSettings.MAX_WIDTH} stepSize={LineSettings.LINE_WIDTH_STEP_SIZE} onValueChange={widgetStore.setLineWidth} />
                        </FormGroup>
                    )}
                </div>
            </ScrollShadow>
        );
        return (
            <div className="light-curve-settings settings-form-panel">
                <Tabs id="light-curve-settings-tabs" renderActiveTabPanelOnly={true} selectedTabId={widgetStore.settingsTab} onChange={id => widgetStore.setSettingsTab(id as SettingsTab)}>
                    <Tab id="plot" title="Plot" panel={plot} data-testid="light-curve-plot-tab" />
                    <Tab id="time-axis" title="Time axis" panel={timeAxis} data-testid="light-curve-time-axis-tab" />
                    <Tab id="fit" title="Fit" panel={<LightCurveFitComponent widgetStore={widgetStore} />} data-testid="light-curve-fit-tab" />
                    <Tab id="period" title="Period" panel={<LightCurvePeriodComponent widgetStore={widgetStore} />} data-testid="light-curve-period-tab" />
                </Tabs>
            </div>
        );
    }
}
