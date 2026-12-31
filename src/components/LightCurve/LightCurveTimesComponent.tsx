import * as React from "react";
import {List, type RowComponentProps} from "react-window";
import {Button, Checkbox, Classes, Icon, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {FormatIntensityUnit} from "models";
import {AppStore} from "stores";
import {keyOfElement, LightCurveMethod, type LightCurveSample, noteOf} from "stores/LightCurve/measurement";
import {TimeSeriesStore} from "stores/TimeSeriesStore/TimeSeriesStore";
import type {LightCurveWidgetStore} from "stores/Widgets";
import {toFixed} from "utilities";

import {PercentInputComponent} from "./PercentInputComponent";
import {formatMeasured, signalOf, sortSamples} from "./samplesTable";

import "./LightCurveTimesComponent.scss";

const ROW_HEIGHT = 26;

/** What the rows can be sorted by. The first click on a column gives its first order here. */
const COLUMNS: {name: string; className: string; valueIn?: (sample: LightCurveSample) => number | undefined; isDescendingFirst?: boolean}[] = [
    {name: "Time", className: "time"},
    {name: "Value", className: "value", valueIn: ({value}) => value, isDescendingFirst: true},
    {name: "S/N", className: "signal", valueIn: signalOf},
    {name: "Cal. (%)", className: "calibration"},
    {name: "Image", className: "image"}
];

interface Order {
    column: number;
    isDescending: boolean;
}

type RowProps = {samples: readonly LightCurveSample[]; widgetStore: LightCurveWidgetStore; unit?: string; hasImages: boolean; hasErrors: boolean};

const Row = observer(({index, style, samples, widgetStore, unit, hasImages, hasErrors}: RowComponentProps<RowProps>) => {
    const sample = samples[index];
    const {element, value} = sample;
    const {measurableElements, currentMeasurableIndex} = TimeSeriesStore.Instance;
    const current = measurableElements[currentMeasurableIndex];
    const isHidden = widgetStore.hiddenKeys.has(keyOfElement(element));
    const signal = signalOf(sample);
    const note = noteOf(sample);
    const time = widgetStore.timeTextOf(element);
    return (
        <div
            className={classNames("light-curve-times-row", {current: current && keyOfElement(current) === keyOfElement(element), "is-hidden": isHidden})}
            style={style}
            onClick={() => TimeSeriesStore.Instance.goToElement(element)}
            data-testid="light-curve-times-row"
        >
            <div className="cell shown" onClick={ev => ev.stopPropagation()}>
                <Checkbox checked={!isHidden} onChange={() => widgetStore.toggleHidden(sample)} aria-label={`Show ${time}`} />
            </div>
            <div className="cell time" title={element.isoUtc ? `${element.isoUtc.replace("T", " ")} UTC` : time}>
                <span className="text">{time.replace(/(:\d\d)\.\d+$/, "$1")}</span>
                {note && (
                    <Tooltip content={<div className="light-curve-times-note">{note}</div>}>
                        <Icon icon="warning-sign" intent="warning" size={12} />
                    </Tooltip>
                )}
            </div>
            <div className="cell value">{value === undefined ? "" : `${formatMeasured(value, hasErrors ? widgetStore.totalErrorOf(sample) : undefined)}${unit === undefined ? ` ${FormatIntensityUnit(sample.unit)}` : ""}`}</div>
            <div className="cell signal">{signal === undefined ? "" : toFixed(signal, 1)}</div>
            {hasErrors && (
                <div className="cell calibration" title={element.frame.filename} onClick={ev => ev.stopPropagation()}>
                    <PercentInputComponent
                        value={widgetStore.imageCalibrations.get(element.frame.id)}
                        placeholder={`${widgetStore.calibrationPercent ?? ""}`}
                        isDisabled={false}
                        label={`Calibration error of ${element.frame.filename}`}
                        testId="light-curve-image-calibration"
                        onChange={percent => widgetStore.setImageCalibration(element.frame, percent)}
                    />
                </div>
            )}
            {hasImages && (
                <div className="cell image" title={element.frame.filename}>
                    <span className="text">{element.frame.filename}</span>
                </div>
            )}
        </div>
    );
});

/** All times of the selected curve. The user finds the doubtful ones here, hides them from the plot, and goes to their images. */
export const LightCurveTimesComponent = observer(({widgetStore}: {widgetStore: LightCurveWidgetStore}) => {
    const [order, setOrder] = React.useState<Order>({column: 0, isDescending: false});
    const {selectedCurve, hiddenKeys} = widgetStore;
    const samples = sortSamples(selectedCurve.samples, COLUMNS[order.column].valueIn, order.isDescending);

    const units = new Set(samples.flatMap(({value, unit}) => (value === undefined ? [] : [unit])));
    // It is in the header if it is the same for all.
    const unit = units.size === 1 ? Array.from(units)[0] : undefined;
    const hasErrors = selectedCurve.method === LightCurveMethod.PointSource;
    const hasImages = new Set(samples.map(({element}) => element.frame)).size > 1;

    const changeOrder = (column: number) => {
        const isDescendingFirst = !!COLUMNS[column].isDescendingFirst;
        setOrder(order.column === column ? {column, isDescending: !order.isDescending} : {column, isDescending: isDescendingFirst});
    };

    return (
        <div className={classNames("light-curve-times", {[Classes.DARK]: AppStore.Instance.isDarkTheme})}>
            <div className="light-curve-times-header">
                <div className="cell shown" />
                {COLUMNS.map(({name, className, valueIn}, column) =>
                    (className === "image" && !hasImages) || (className === "calibration" && !hasErrors) ? null : valueIn || column === 0 ? (
                        <button key={name} type="button" className={`cell ${className}`} onClick={() => changeOrder(column)}>
                            {column === 0 ? widgetStore.timeName : className === "value" && unit ? `${name} (${FormatIntensityUnit(unit)})` : name}
                            {order.column === column && <Icon icon={order.isDescending ? "chevron-down" : "chevron-up"} size={12} />}
                        </button>
                    ) : (
                        <div key={name} className={`cell ${className}`}>
                            {name}
                        </div>
                    )
                )}
            </div>
            <List className="light-curve-times-rows" rowComponent={Row} rowCount={samples.length} rowHeight={ROW_HEIGHT} rowProps={{samples, widgetStore, unit, hasImages, hasErrors}} />
            {hiddenKeys.size > 0 && <Button size="small" text={`Show ${hiddenKeys.size} hidden`} onClick={widgetStore.showAll} />}
        </div>
    );
});
