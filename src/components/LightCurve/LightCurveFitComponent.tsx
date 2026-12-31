import {Button, Checkbox, FormGroup, HTMLSelect, HTMLTable, Icon, Switch} from "@blueprintjs/core";
import {type CurveModel, REFERENCE_GHZ} from "analysis_wrapper";
import {observer} from "mobx-react";

import {copyToClipboardWithToast, ScrollShadow} from "components/Shared";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {derivedRows, hasPeriod, MODELS, type NumberInfo, numberText, ratioText, reportOf, statisticsText, trialName, unitOf} from "stores/LightCurve/fitText";
import {formatEta} from "stores/LightCurve/valueText";
import {calibrationTextOf} from "stores/Photometry/description";
import {PhotometryMethod} from "stores/Photometry/measurement";
import {type LightCurveWidgetStore, NO_ERRORS_TEXT, START_TEXT} from "stores/Widgets";
import {formatMjdUtcAsIsoInScale} from "utilities";

import {CurveChoiceComponent} from "./CurveChoiceComponent";
import {parseOptionalNumber, parseTime} from "./typedNumbers";

import "./LightCurveFitComponent.scss";

const NONE = "none";
const ALONE = "alone";
const TOGETHER = "together";

/** The digits of a value that the user gave are kept, up to this many. */
const TYPED_DIGITS = 12;

/** Fits a model to each band of the selected curve. */
export const LightCurveFitComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {selectedCurve: curve, displayUnit, detectionLimit, hasResiduals} = widgetStore;
    const {fit} = curve;
    const {model, degree} = fit;
    const bands = widgetStore.bands.filter(band => !widgetStore.isBandHidden(band));
    const band = bands.find(({key}) => key === widgetStore.fitBandKey) ?? bands.at(0);
    const hasErrors = curve.source.method === PhotometryMethod.PointSource;
    const order = model && MODELS[model].order;

    const choices = (
        <div className="settings-form">
            <CurveChoiceComponent widgetStore={widgetStore} />
            <FormGroup label="Model" inline={true}>
                <HTMLSelect
                    value={model ?? NONE}
                    options={[{value: NONE, label: "None"}, ...Object.entries(MODELS).map(([value, {label}]) => ({value, label}))]}
                    onChange={ev => widgetStore.setModel(curve, ev.currentTarget.value === NONE ? undefined : (ev.currentTarget.value as CurveModel))}
                    data-testid="light-curve-fit-model"
                />
            </FormGroup>
            {order && (
                <FormGroup label={order.name} inline={true}>
                    <HTMLSelect
                        value={degree}
                        options={Array.from({length: order.max - order.min + 1}, (_, i) => order.min + i)}
                        onChange={ev => widgetStore.setModel(curve, model, Number(ev.currentTarget.value))}
                        data-testid="light-curve-fit-degree"
                    />
                </FormGroup>
            )}
            {model && MODELS[model].needsStart && (
                <FormGroup label="Start time" labelInfo={`(${widgetStore.timeScale})`} inline={true} className="light-curve-fit-start">
                    <OptionalNumberInputComponent
                        value={fit.startMjdUtc}
                        shownText={fit.startMjdUtc === undefined ? undefined : formatMjdUtcAsIsoInScale(fit.startMjdUtc, widgetStore.timeScale, 0)}
                        placeholder="A date or an MJD"
                        isDisabled={false}
                        label="Start time"
                        testId="light-curve-fit-start"
                        parse={text => parseTime(text, widgetStore.timeScale)}
                        onChange={mjdUtc => widgetStore.setFitStart(curve, mjdUtc)}
                    />
                </FormGroup>
            )}
            {model && MODELS[model].ownCount && bands.length > 1 && (
                <FormGroup label="Bands" inline={true}>
                    <HTMLSelect
                        value={fit.isTogether ? TOGETHER : ALONE}
                        options={[
                            {value: ALONE, label: "Each band alone"},
                            {value: TOGETHER, label: "All bands together"}
                        ]}
                        title={MODELS[model].needsStart ? "Together, all bands have the same power law, multiplied by a power of the frequency." : "Together, all bands have the same times and widths, and each band has its own brightness."}
                        onChange={ev => widgetStore.setFitTogether(curve, ev.currentTarget.value === TOGETHER)}
                        data-testid="light-curve-fit-bands"
                    />
                </FormGroup>
            )}
            {model && bands.length > 1 && band && (
                <FormGroup label="Band" inline={true}>
                    <HTMLSelect value={band.key} options={bands.map(({key, label, unit}) => ({value: key, label: `${label}${unit}`}))} onChange={ev => widgetStore.setFitBand(ev.currentTarget.value)} data-testid="light-curve-fit-band" />
                </FormGroup>
            )}
        </div>
    );
    if (!model || !band || fit.isStartMissing) {
        return (
            <ScrollShadow>
                {choices}
                <p className="light-curve-fit-note">
                    {model
                        ? fit.isStartMissing
                            ? START_TEXT
                            : "There is no value to fit."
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
    const calibration = hasErrors ? calibrationTextOf(curve.source, widgetStore.photometry) : "";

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

    const infos = fit.infosOf(input);
    const hasBandParameters = input?.joint?.kind === "bands";
    const rows = infos.map((info, i) => {
        if (info.isHidden) {
            return null;
        }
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
                        onChange={typed => fit.edit(band.key, i, {value: typed! / factor}, input)}
                    />
                </td>
                <td className="number">{state}</td>
                <td>
                    <Checkbox checked={isFixed} disabled={value === undefined} onChange={ev => fit.edit(band.key, i, {isFixed: ev.currentTarget.checked}, input)} aria-label={`Keep ${info.label}`} data-testid="light-curve-fit-fixed" />
                </td>
            </tr>
        );
    });
    const derived = result ? derivedRows(model, degree, result) : [];
    const {startMjdUtc} = fit;
    const canShowPowerLaws = !!MODELS[model].needsStart && startMjdUtc !== undefined && !widgetStore.showsPowerLaws(startMjdUtc);

    // The period, and the time of the maximum of a sine or of the middle of a transit
    const [period, epoch] = hasPeriod(model) && result ? [result.parameters.at(-1)!.value, model === "sine" ? result.derived[1].value : result.parameters[2].value] : [NaN, NaN];

    const trials = fit.trialsOf(band.key, input);
    const present = trials.find(trial => trial.result === result);
    const hasSeveralStarts = new Set(trials.flatMap(({startMjdUtc: start}) => start ?? [])).size > 1;
    const trialRows = trials.map(trial => {
        const {chiSquared, count, freeCount, bic} = trial.result;
        const start = hasSeveralStarts && trial.startMjdUtc !== undefined ? `, start MJD ${Number(trial.startMjdUtc.toFixed(4))}` : "";
        const name = `${trialName(trial.model, trial.degree, trial.starts, displayUnit)}${start}`;
        return (
            <tr key={trial.key} className={trial === present ? "present" : undefined} data-testid="light-curve-fit-trial">
                <td className="name">{trial === present ? name : <Button variant="minimal" size="small" text={name} title="Go back to this model" onClick={() => fit.chooseTrial(trial, widgetStore.fitInputs.get(curve)!)} />}</td>
                {hasErrors && (
                    <td className="number">
                        {formatEta(chiSquared)} / {count - freeCount}
                    </td>
                )}
                {hasErrors && <td className="number">{ratioText(trial.result)}</td>}
                <td className="number">{bic.toFixed(Math.abs(bic) < 1e4 ? 1 : 0)}</td>
            </tr>
        );
    });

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
                    {hasBandParameters ? (
                        <>
                            <tbody>{rows.slice(0, fit.ownCount)}</tbody>
                            <tbody>
                                <tr className="section">
                                    <th colSpan={4}>Of all bands</th>
                                </tr>
                                {rows.slice(fit.ownCount)}
                            </tbody>
                        </>
                    ) : (
                        <tbody>{rows}</tbody>
                    )}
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
                {input?.joint?.kind === "spectrum" && <p>The values are those at {REFERENCE_GHZ} GHz. The model of each image has its own frequency.</p>}
                {input && input.earlyCount > 0 && (
                    <p data-testid="light-curve-fit-early">
                        {input.earlyCount} {input.earlyCount === 1 ? "time is" : "times are"} not after the start time, and not fitted.
                    </p>
                )}
                {input && input.indices.length < input.total && (
                    <p data-testid="light-curve-fit-view">
                        Fitted {input.indices.length} of {input.total} times: those in the view.
                    </p>
                )}
                {input && widgetStore.isPhaseZoomed && <p data-testid="light-curve-fit-phases">Fitted all times, also those outside of the shown phases.</p>}
                {result && !hasErrors && <p>{NO_ERRORS_TEXT}</p>}
                {outcome?.isStopped && <p>The fit was stopped.</p>}
                {curve.source.progress !== undefined && <p>The fit starts when the measurement is done.</p>}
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
                {canShowPowerLaws && (
                    <Button
                        className="light-curve-fit-axes"
                        size="small"
                        icon="timeline-line-chart"
                        text="Days since the start, on logarithmic axes"
                        title="A power law is a straight line there"
                        onClick={() => widgetStore.showPowerLaws(startMjdUtc)}
                        data-testid="light-curve-fit-axes"
                    />
                )}
                {period > 0 && epoch > 0 && !widgetStore.isFoldedAt(period, epoch) && (
                    <Button
                        className="light-curve-fit-axes"
                        size="small"
                        icon="timeline-line-chart"
                        text={`Fold at this period, with the ${model === "sine" ? "maximum" : "middle of the transit"} at phase 0`}
                        onClick={() => widgetStore.foldAt(period, epoch)}
                        data-testid="light-curve-fit-fold"
                    />
                )}
                {result && !widgetStore.canDraw(curve, result) && (
                    <p data-testid="light-curve-fit-not-drawn">The model is not drawn, because it does not repeat with the period of the time axis. Its residuals can still be shown below the plot.</p>
                )}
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
                {trials.length > 1 && (
                    <>
                        <HTMLTable className="light-curve-fit-trials">
                            <thead>
                                <tr>
                                    <th>Models of this {bands.length > 1 ? "band" : "curve"}</th>
                                    {hasErrors && <th className="number">χ² / freedom</th>}
                                    {hasErrors && <th className="number">Ratio</th>}
                                    <th className="number">BIC</th>
                                </tr>
                            </thead>
                            <tbody>{trialRows}</tbody>
                        </HTMLTable>
                        <p className="hint">The models that you tried for these times. A lower BIC is better, but a difference below 6 says little.</p>
                    </>
                )}
            </div>
        </ScrollShadow>
    );
});
