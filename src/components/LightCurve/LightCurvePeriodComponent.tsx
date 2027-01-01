import {Button, Colors, FormGroup, HTMLSelect, HTMLTable, Icon, ProgressBar} from "@blueprintjs/core";
import {NUMBERS_PER_TIME, type PeriodMethod, type PeriodResult} from "analysis_wrapper";
import {observer} from "mobx-react";

import {ScrollShadow} from "components/Shared";
import {LinePlotComponent} from "components/Shared/LinePlot/LinePlotComponent";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {PlotType, TickType} from "enums";
import {AppStore} from "stores";
import {getLogTicks} from "stores/LightCurve/logTicks";
import {MAX_TERMS} from "stores/LightCurve/PeriodSearch";
import {meaningText, nearestPeak, peakLabels, PERIOD_METHODS, periodTableOf, periodText, reducePeriodogram, roughPeriod, searchText, warningsOfPeriods} from "stores/LightCurve/periodText";
import {rangeOf} from "stores/Photometry/measurement";
import {inputTextOf} from "stores/Photometry/table";
import type {LightCurveWidgetStore} from "stores/Widgets";
import {exportTsvFile, getColorForTheme} from "utilities";

import {CurveChoiceComponent} from "./CurveChoiceComponent";
import {parsePeriod} from "./typedNumbers";

import "./LightCurvePeriodComponent.scss";

const TERMS = Array.from({length: MAX_TERMS}, (_, i) => i + 1);

/** A period that images taken once a night can still show, in days */
const SHORT_PERIOD = 0.1;

/** How many parts the drawn curve has. The plot is about 500 pixels wide. */
const COLUMNS = 700;
/** The pointer chooses the highest power within this part of the axis, to each side. */
const REACH = 0.01;
/** The space above the highest peak, for the numbers of the peaks */
const PLOT_PADDING = 1.15;
/** How high a text is, as a part of the plot */
const TEXT_HEIGHT = 0.1;

interface PeriodogramProps {
    result: PeriodResult;
    period: number | undefined;
    onChosen: (period: number) => void;
    exportData: () => void;
}

/** The power of each period. The numbers are those of the table. */
const PeriodogramComponent = observer(({result, period, onChosen, exportData}: PeriodogramProps) => {
    const {isDarkTheme} = AppStore.Instance;
    const {grid, peaks, levels} = result;
    const [xMin, xMax] = [-Math.log10(grid.first + (grid.count - 1) * grid.step), -Math.log10(grid.first)];
    const data = reducePeriodogram(result, xMin, xMax, COLUMNS);
    const highest = data.reduce((most, {y}) => Math.max(most, y), peaks[0].power);
    const red = isDarkTheme ? Colors.RED4 : Colors.RED2;
    const text = isDarkTheme ? Colors.LIGHT_GRAY3 : Colors.DARK_GRAY3;
    const yMax = Math.max(highest, levels?.[1] ?? 0) * PLOT_PADDING || 1;
    return (
        <div className="light-curve-periodogram" data-testid="light-curve-periodogram">
            <LinePlotComponent
                data={data}
                plotType={PlotType.LINES}
                lineColor={getColorForTheme("auto-blue")}
                borderWidth={1}
                isDarkMode={isDarkTheme}
                xLabel="Period (d)"
                yLabel="Power"
                plotName="periodogram"
                imageName={AppStore.Instance.activeFrame?.filename}
                tickTypeY={TickType.Automatic}
                getTicksX={getLogTicks}
                xMin={xMin}
                xMax={xMax}
                yMin={0}
                yMax={yMax}
                markers={[
                    ...(levels ?? []).map((value, i) => ({value, id: `level-${i}`, horizontal: true, color: red, dash: [4, 3]})),
                    ...(period === undefined ? [] : [{value: Math.log10(period), id: "period", horizontal: false, color: text, opacity: 0.35}])
                ]}
                insideTexts={[
                    ...peakLabels(peaks, 0.02 * (xMax - xMin)).map(label => ({...label, y: label.y + TEXT_HEIGHT * yMax, color: text})),
                    // One is below its line and the other above, because the lines are near each other.
                    ...(levels ?? []).map((level, i) => ({x: xMin + 0.035 * (xMax - xMin), y: level + i * TEXT_HEIGHT * yMax, text: i ? "0.1%" : "1%", color: red}))
                ]}
                graphClicked={x => onChosen(nearestPeak(result, x, REACH * (xMax - xMin)))}
                exportData={exportData}
            />
        </div>
    );
});

/** Searches a band of the selected curve for periods. */
export const LightCurvePeriodComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const {selectedCurve: curve} = widgetStore;
    const {periods: search} = curve;
    const {settings} = search;
    const bands = widgetStore.bands.filter(band => !widgetStore.isBandHidden(band));
    const band = widgetStore.searchBandOf(curve);
    const input = widgetStore.searchInputOf(curve);

    const outcome = search.outcomeOf(input);
    const result = search.resultOf(input);
    const period = search.periodOf(input);
    const automatic = input && search.automaticGridOf(input)?.automatic;
    const rangeInput = (end: "shortest" | "longest", label: string) => (
        <OptionalNumberInputComponent
            value={settings[end]}
            placeholder={automatic ? roughPeriod(automatic[end === "shortest" ? 0 : 1]) : "Auto"}
            isDisabled={false}
            label={label}
            testId={`light-curve-period-${end}`}
            parse={typed => {
                const read = parsePeriod(typed);
                const next = {...settings, [end]: read?.value};
                return read && !(next.shortest !== undefined && next.longest !== undefined && next.shortest >= next.longest) ? read : undefined;
            }}
            onChange={value => search.change({[end]: value}, input)}
        />
    );

    if (!widgetStore.hasDates || !input) {
        const reason = !widgetStore.hasDates ? "A search for periods needs the dates of all times." : curve.source.progress !== undefined ? "The search can start when the measurement is done." : "There is no value to search.";
        return (
            <div className="settings-form">
                <CurveChoiceComponent widgetStore={widgetStore} />
                <p className="light-curve-fit-note">{reason}</p>
            </div>
        );
    }

    const [first, last] = rangeOf(input.indices.map((_, i) => input.measured[NUMBERS_PER_TIME * i]));
    const span = last - first;
    const usedShortest = settings.shortest ?? automatic?.[0];
    const isRunning = !!outcome && !outcome.answer && !outcome.error;
    const find = () => search.find(input);
    const searchDown = () => {
        search.change({shortest: SHORT_PERIOD}, undefined);
        find();
    };
    /** A folded curve follows the period, so that the user can compare them. */
    const choose = (chosen: number | undefined) => {
        search.choosePeriod(chosen);
        if (chosen !== undefined && widgetStore.isFolded) {
            widgetStore.foldAt(chosen);
        }
    };
    const bandName = band && widgetStore.bands.length > 1 ? `${band.label}${band.unit}` : "";
    const {label, hint} = PERIOD_METHODS[settings.method];
    const isSines = settings.method === "lomb-scargle";
    const foundText = result && searchText(result, widgetStore.displayUnit);
    const comments = [[curve.name, bandName].filter(part => part).join(", "), `${label}${isSines ? `, ${settings.terms} ${settings.terms === 1 ? "term" : "terms"}` : ""}`, `${input.indices.length} times`];
    const exportData = () => result && foundText && exportTsvFile(AppStore.Instance.activeFrame?.filename ?? "images", "periodogram", periodTableOf(result, [...comments, ...inputTextOf(curve.source), foundText], span));
    const warnings = outcome?.error ? [outcome.error] : outcome?.answer ? warningsOfPeriods(outcome.answer, input.indices.length, span) : [];

    return (
        <ScrollShadow>
            <div className="settings-form">
                <CurveChoiceComponent widgetStore={widgetStore} />
                <FormGroup label="Method" inline={true}>
                    <HTMLSelect
                        value={settings.method}
                        options={Object.entries(PERIOD_METHODS).map(([value, method]) => ({value, label: method.label}))}
                        onChange={ev => search.change({method: ev.currentTarget.value as PeriodMethod}, input)}
                        data-testid="light-curve-period-method"
                    />
                </FormGroup>
                {bands.length > 1 && band && (
                    <FormGroup label="Band" inline={true}>
                        <HTMLSelect value={band.key} options={bands.map(({key, label, unit}) => ({value: key, label: `${label}${unit}`}))} onChange={ev => search.setBand(ev.currentTarget.value)} data-testid="light-curve-period-band" />
                    </FormGroup>
                )}
                <FormGroup label="Periods" labelInfo="(d)" inline={true}>
                    <div className="settings-form-range">
                        {rangeInput("shortest", "Shortest period")}
                        <span>to</span>
                        {rangeInput("longest", "Longest period")}
                    </div>
                </FormGroup>
                {isSines && (
                    <FormGroup label="Terms" inline={true}>
                        <HTMLSelect
                            value={settings.terms}
                            options={TERMS}
                            title="How many sines the search fits at each period: that of the period, and its harmonics. More terms suit a curve that is not like a sine."
                            onChange={ev => search.change({terms: Number(ev.currentTarget.value)}, input)}
                            data-testid="light-curve-period-terms"
                        />
                    </FormGroup>
                )}
            </div>
            <div className="light-curve-fit light-curve-period">
                {automatic && (
                    <p className="hint" data-testid="light-curve-period-hint">
                        Automatic: {roughPeriod(automatic[0])} to {roughPeriod(automatic[1])} d.{automatic[0] > SHORT_PERIOD && " Images taken once a night can still show a shorter period."}
                    </p>
                )}
                <div className="light-curve-fit-buttons">
                    <Button size="small" intent={outcome ? "none" : "primary"} text="Find" disabled={!!outcome} onClick={find} data-testid="light-curve-period-find" />
                    {usedShortest !== undefined && usedShortest > SHORT_PERIOD && <Button size="small" text={`Search down to ${SHORT_PERIOD} d`} onClick={searchDown} data-testid="light-curve-period-down" />}
                    {isRunning && (
                        <span className="light-curve-fit-running light-curve-period-progress">
                            <ProgressBar value={outcome.progress} intent="primary" stripes={false} />
                            <Button size="small" text="Cancel" onClick={search.cancel} />
                        </span>
                    )}
                </div>
                {!outcome && search.isOutdated(input) && <p>The points or the band changed. Press Find to search again.</p>}
                {input.indices.length < input.total && (
                    <p>
                        The search uses {input.indices.length} of {input.total} times: those in the view.
                    </p>
                )}
                {widgetStore.isPhaseZoomed && <p>The search uses all times, also those outside of the shown phases.</p>}
                {result && result.peaks.length > 0 && (
                    <>
                        <PeriodogramComponent result={result} period={period} onChosen={choose} exportData={exportData} />
                        <HTMLTable interactive={true}>
                            <thead>
                                <tr>
                                    <th />
                                    <th className="number">Period (d)</th>
                                    <th className="number">Power</th>
                                    <th>What it may be</th>
                                </tr>
                            </thead>
                            <tbody>
                                {result.peaks.map((peak, i) => (
                                    <tr key={peak.period} className={peak.period === period ? "present" : undefined} onClick={() => choose(peak.period)} title="Choose this period" data-testid="light-curve-period-peak">
                                        <td>{i + 1}</td>
                                        <td className="number">{periodText(peak.period, span)}</td>
                                        <td className="number">{peak.power.toFixed(2)}</td>
                                        <td>{meaningText(peak.meaning)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </HTMLTable>
                        <p data-testid="light-curve-period-statistics">{foundText}</p>
                        <p className="hint">{isSines && settings.terms > 1 ? "The false alarm probability is only known for 1 term." : hint}</p>
                    </>
                )}
                {warnings.map(warning => (
                    <div key={warning} className="light-curve-fit-warning" data-testid="light-curve-period-warning">
                        <Icon icon="warning-sign" intent="warning" size={14} />
                        <span>{warning}</span>
                    </div>
                ))}
                <div className="light-curve-fit-buttons">
                    <span>Period</span>
                    <OptionalNumberInputComponent
                        value={period}
                        shownText={period === undefined ? undefined : period === search.chosenPeriod && !result?.peaks.some(peak => peak.period === period) ? `${Number(period.toPrecision(10))}` : periodText(period, span)}
                        placeholder=""
                        isDisabled={false}
                        label="Period"
                        testId="light-curve-period-chosen"
                        parse={parsePeriod}
                        onChange={choose}
                    />
                    <span>d</span>
                    <Button size="small" text="× 2" title="Twice the period" disabled={period === undefined} onClick={() => choose(2 * period!)} data-testid="light-curve-period-double" />
                    <Button size="small" text="÷ 2" title="Half the period" disabled={period === undefined} onClick={() => choose(period! / 2)} data-testid="light-curve-period-half" />
                    <span className="space" />
                    <Button
                        size="small"
                        text="Fold at this period"
                        disabled={period === undefined || (widgetStore.isFolded && widgetStore.foldPeriod === period)}
                        onClick={() => widgetStore.foldAt(period!)}
                        data-testid="light-curve-period-fold"
                    />
                    <Button
                        size="small"
                        text={settings.method === "box" ? "Fit a transit" : "Fit a sine"}
                        disabled={period === undefined}
                        onClick={() => {
                            widgetStore.fitPeriodTo(curve, period!);
                            if (band) {
                                widgetStore.setFitBand(band.key);
                            }
                            widgetStore.setSettingsTab("fit");
                        }}
                        data-testid="light-curve-period-fit"
                    />
                    <Button size="small" text="Export" title="Save the power of all periods as a table" disabled={!result} onClick={exportData} data-testid="light-curve-period-export" />
                </div>
            </div>
        </ScrollShadow>
    );
});
