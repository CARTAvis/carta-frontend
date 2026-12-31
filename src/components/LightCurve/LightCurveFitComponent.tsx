import {Button, Checkbox, FormGroup, HTMLSelect, HTMLTable, Icon, Switch} from "@blueprintjs/core";
import type {CurveModel} from "analysis_wrapper";
import {observer} from "mobx-react";

import {copyToClipboardWithToast, ScrollShadow} from "components/Shared";
import {derivedRows, MAX_DEGREE, MIN_DEGREE, MODELS, type NumberInfo, numberText, reportOf, statisticsText, unitOf} from "stores/LightCurve/fitText";
import {LightCurveMethod} from "stores/LightCurve/measurement";
import {type LightCurveWidgetStore, NO_ERRORS_TEXT} from "stores/Widgets";

import {CurveChoiceComponent} from "./CurveChoiceComponent";
import {OptionalNumberInputComponent} from "./OptionalNumberInputComponent";
import {parseOptionalNumber} from "./samplesTable";

import "./LightCurveFitComponent.scss";

const NONE = "none";
const DEGREES = Array.from({length: MAX_DEGREE - MIN_DEGREE + 1}, (_, i) => MIN_DEGREE + i);

/** The digits of a value that the user gave are kept, up to this many. */
const TYPED_DIGITS = 12;

/** Fits a model to each band of the selected curve. */
export const LightCurveFitComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {selectedCurve: curve, displayUnit, detectionLimit, hasResiduals} = widgetStore;
    const {fit} = curve;
    const {model, degree} = fit;
    const bands = widgetStore.bands.filter(band => !widgetStore.isBandHidden(band));
    const band = bands.find(({key}) => key === widgetStore.fitBandKey) ?? bands.at(0);
    const hasErrors = curve.method === LightCurveMethod.PointSource;

    const choices = (
        <div className="light-curve-settings-form">
            <CurveChoiceComponent widgetStore={widgetStore} />
            <FormGroup label="Model" inline={true}>
                <HTMLSelect
                    value={model ?? NONE}
                    options={[{value: NONE, label: "None"}, ...Object.entries(MODELS).map(([value, {label}]) => ({value, label}))]}
                    onChange={ev => fit.setModel(ev.currentTarget.value === NONE ? undefined : (ev.currentTarget.value as CurveModel))}
                    data-testid="light-curve-fit-model"
                />
            </FormGroup>
            {model === "polynomial" && (
                <FormGroup label="Degree" inline={true}>
                    <HTMLSelect value={degree} options={DEGREES} onChange={ev => fit.setModel(model, Number(ev.currentTarget.value))} data-testid="light-curve-fit-degree" />
                </FormGroup>
            )}
            {model && bands.length > 1 && band && (
                <FormGroup label="Band" inline={true}>
                    <HTMLSelect value={band.key} options={bands.map(({key, label, unit}) => ({value: key, label: `${label}${unit}`}))} onChange={ev => widgetStore.setFitBand(ev.currentTarget.value)} data-testid="light-curve-fit-band" />
                </FormGroup>
            )}
        </div>
    );
    if (!model || !band) {
        return (
            <ScrollShadow>
                {choices}
                <p className="light-curve-fit-note">
                    {model
                        ? "There is no value to fit."
                        : `Choose a model. The fit starts at once, with start values from the curve. It uses all times that are in the plot${hasErrors ? `, also those below ${detectionLimit} sigma, with their errors` : ""}.`}
                </p>
            </ScrollShadow>
        );
    }

    const input = widgetStore.fitInputOf(curve, band);
    const outcome = fit.outcomeOf(band.key, input);
    const result = widgetStore.fitOf(curve, band);
    const isRunning = !!input && !outcome?.answer && !outcome?.isStopped && !outcome?.error;
    const parameters = fit.parametersOf(band.key, input);
    const hasEdits = fit.hasEdits(band.key);
    const calibration = hasErrors ? widgetStore.calibrationTextOf(curve) : "";

    const nameCell = (info: NumberInfo) => {
        const {unit} = unitOf(info, displayUnit);
        return (
            <td>
                {info.label} {unit && <span className="unit">({unit})</span>}
            </td>
        );
    };
    /** The value and its error, which end at the same digit */
    const textsOf = (info: NumberInfo, number: {value: number; error?: number}) => numberText(info, number, displayUnit).split(" ± ");

    const rows = MODELS[model].parameters(degree).map((info, i) => {
        const {value, isFixed} = parameters[i];
        const {factor} = unitOf(info, displayUnit);
        const found = result?.parameters[i];
        const isFound = found && found.value === value && found.state !== "fixed";
        const [text, error] = isFound ? textsOf(info, found) : [value === undefined ? undefined : `${Number((value * factor).toPrecision(TYPED_DIGITS))}`, undefined];
        const state = isFixed || fit.isEdited(band.key, i) || !found ? "" : found.state === "limit" ? "at limit" : found.state === "fixed" ? "fixed" : error ? `± ${error}` : "not known";
        return (
            <tr key={info.label} data-testid="light-curve-fit-parameter">
                {nameCell(info)}
                <td className="number">
                    <OptionalNumberInputComponent
                        value={text === undefined ? undefined : Number(text)}
                        shownText={text}
                        placeholder=""
                        isDisabled={false}
                        label={info.label}
                        testId="light-curve-fit-value"
                        parse={typed => {
                            const read = parseOptionalNumber(typed);
                            return read?.value === undefined ? undefined : read;
                        }}
                        onChange={typed => fit.edit(band.key, i, {value: typed! / factor})}
                    />
                </td>
                <td className="number">{state}</td>
                <td>
                    <Checkbox checked={isFixed} disabled={value === undefined} onChange={ev => fit.edit(band.key, i, {isFixed: ev.currentTarget.checked})} aria-label={`Keep ${info.label}`} data-testid="light-curve-fit-fixed" />
                </td>
            </tr>
        );
    });
    const derived = result ? derivedRows(model, result) : [];

    return (
        <ScrollShadow>
            {choices}
            <div className="light-curve-fit">
                <HTMLTable>
                    <thead>
                        <tr>
                            <th>Parameter</th>
                            <th className="number">Value</th>
                            <th className="number">Error (1 sigma)</th>
                            <th>Fixed</th>
                        </tr>
                    </thead>
                    <tbody>{rows}</tbody>
                    {derived.length > 0 && (
                        <tbody>
                            <tr className="section">
                                <th colSpan={4}>From the model</th>
                            </tr>
                            {derived.map(({info, number}) => {
                                const [text, error] = textsOf(info, number);
                                return (
                                    <tr key={info.label} data-testid="light-curve-fit-derived">
                                        {nameCell(info)}
                                        <td className="number">{text}</td>
                                        <td className="number">{error ? `± ${error}` : ""}</td>
                                        <td />
                                    </tr>
                                );
                            })}
                        </tbody>
                    )}
                </HTMLTable>
                {result && (
                    <p data-testid="light-curve-fit-statistics">
                        {statisticsText(result)}
                        {calibration && ` · calibration error ${calibration} included`}
                    </p>
                )}
                {input && input.indices.length < input.total && (
                    <p data-testid="light-curve-fit-view">
                        Fitted {input.indices.length} of {input.total} times: those in the view.
                    </p>
                )}
                {result && !hasErrors && <p>{NO_ERRORS_TEXT}</p>}
                {outcome?.isStopped && <p>The fit was stopped.</p>}
                {curve.progress !== undefined && <p>The fit starts when the measurement is done.</p>}
                {isRunning && (
                    // It appears only if the fit takes some time.
                    <p className="light-curve-fit-running">
                        Fitting <Button size="small" text="Cancel" onClick={() => fit.stop(band.key)} />
                    </p>
                )}
                {widgetStore.fitWarningsOf(curve, band).map(warning => (
                    <div key={warning} className="light-curve-fit-warning" data-testid="light-curve-fit-warning">
                        <Icon icon="warning-sign" intent="warning" size={14} />
                        <span>{warning}</span>
                    </div>
                ))}
                <div className="light-curve-fit-buttons">
                    <Button
                        size="small"
                        intent={hasEdits ? "primary" : "none"}
                        text="Fit"
                        title="Fit again, from the values in the table"
                        disabled={!input || (!hasEdits && !outcome?.isStopped)}
                        onClick={() => input && fit.fitFromTable(band.key, input)}
                        data-testid="light-curve-fit-again"
                    />
                    <Button size="small" text="Automatic start values" disabled={!input || !fit.hasStarts(band.key)} onClick={() => input && fit.fitAutomatically(band.key, input)} data-testid="light-curve-fit-automatic" />
                    <span className="space" />
                    <Button
                        size="small"
                        text="Copy"
                        title="Copy the result as text"
                        disabled={!result}
                        onClick={() => result && copyToClipboardWithToast(reportOf(model, degree, result, displayUnit).join("\n"))}
                        data-testid="light-curve-fit-copy"
                    />
                    <Switch checked={hasResiduals} label="Residuals" onChange={ev => widgetStore.setHasResiduals(ev.currentTarget.checked)} data-testid="light-curve-fit-residuals" />
                </div>
            </div>
        </ScrollShadow>
    );
});
