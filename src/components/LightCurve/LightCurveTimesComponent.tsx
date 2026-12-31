import * as React from "react";
import {List, type RowComponentProps} from "react-window";
import {Button, Checkbox, Classes, Icon, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {FormatIntensityUnit} from "models";
import {AppStore} from "stores";
import {type DisplayUnit, formatMeasured} from "stores/LightCurve/valueText";
import {keyOfElement, noteOf, PhotometryMethod, type PhotometrySample} from "stores/Photometry/measurement";
import {TimeSeriesStore} from "stores/TimeSeriesStore/TimeSeriesStore";
import type {LightCurveWidgetStore} from "stores/Widgets";
import {getColorForTheme, toFixed} from "utilities";

import {CurveChoiceComponent} from "./CurveChoiceComponent";
import {LightCurveBandsComponent} from "./LightCurveBandsComponent";
import {OptionalNumberInputComponent} from "./OptionalNumberInputComponent";
import {PointShapeIcon} from "./PointShapeIcon";
import {parsePercent, signalOf, sortSamples} from "./samplesTable";

import "./LightCurveTimesComponent.scss";

const ROW_HEIGHT = 26;
/** At both sides of a cell together */
const CELL_PADDING = 12;
/** The arrow of the order in a header, or the warning beside a time */
const ICON_WIDTH = 18;

/** The place of the band in the table of the bands. Undefined without a value */
function bandIndexOf(sample: PhotometrySample, widgetStore: LightCurveWidgetStore): number | undefined {
    const band = sample.value === undefined ? undefined : widgetStore.bandOf(sample);
    return band && widgetStore.bands.indexOf(band);
}

/** What the rows can be sorted by. The first click on a column gives its first order here. */
const COLUMNS: {name: string; className: string; valueIn?: (sample: PhotometrySample, widgetStore: LightCurveWidgetStore) => number | undefined; isDescendingFirst?: boolean}[] = [
    {name: "Time", className: "time"},
    {name: "Value", className: "value", valueIn: ({value}) => value, isDescendingFirst: true},
    {name: "Band", className: "band", valueIn: (sample, widgetStore) => bandIndexOf(sample, widgetStore)},
    {name: "S/N", className: "signal", valueIn: signalOf},
    {name: "Cal. (%)", className: "calibration"},
    {name: "Image", className: "image"}
];

interface Order {
    column: number;
    isDescending: boolean;
}

type RowProps = {samples: readonly PhotometrySample[]; widgetStore: LightCurveWidgetStore; unit?: string; hasImages: boolean; hasErrors: boolean; hasBands: boolean};

/** The unit of the plot, such as mJy, if the values are in its unit */
function shownUnitOf(unit: string, widgetStore: LightCurveWidgetStore): DisplayUnit {
    return unit === widgetStore.unit ? widgetStore.displayUnit : {unit, factor: 1};
}

function valueTextOf(sample: PhotometrySample, widgetStore: LightCurveWidgetStore, hasErrors: boolean, unit: string | undefined): string {
    const {value} = sample;
    if (value === undefined) {
        return "";
    }
    const {unit: shownUnit, factor} = shownUnitOf(sample.unit, widgetStore);
    const error = hasErrors ? widgetStore.photometry.totalErrorOf(sample) : undefined;
    return `${formatMeasured(value * factor, error === undefined ? undefined : error * factor)}${unit === undefined ? ` ${FormatIntensityUnit(shownUnit)}` : ""}`;
}

/** The width of a column with its longest text, and some more pixels */
function widthOf(texts: readonly string[], more = 0): string {
    return `calc(${texts.reduce((longest, {length}) => Math.max(longest, length), 0)}ch + ${more + CELL_PADDING}px)`;
}

const Row = observer(({index, style, samples, widgetStore, unit, hasImages, hasErrors, hasBands}: RowComponentProps<RowProps>) => {
    const sample = samples[index];
    const {element} = sample;
    const {measurableElements, currentMeasurableIndex} = TimeSeriesStore.Instance;
    const current = measurableElements[currentMeasurableIndex];
    const isHidden = !widgetStore.photometry.isUsed(sample);
    const signal = signalOf(sample);
    const note = noteOf(sample);
    const band = sample.value === undefined ? undefined : widgetStore.bandOf(sample);
    const bandStyle = band && widgetStore.styleOf(widgetStore.selectedCurve, band);
    const time = widgetStore.timeTextOf(element);
    return (
        <div
            className={classNames("light-curve-times-row", {current: current && keyOfElement(current) === keyOfElement(element), "is-hidden": isHidden})}
            style={style}
            onClick={() => TimeSeriesStore.Instance.goToElement(element)}
            data-testid="light-curve-times-row"
        >
            <div className="cell shown" onClick={ev => ev.stopPropagation()}>
                <Checkbox checked={!isHidden} onChange={() => widgetStore.photometry.toggleUsed(sample)} aria-label={`Show ${time}`} />
            </div>
            <div className="cell time" title={element.isoUtc ? `${element.isoUtc.replace("T", " ")} UTC` : time}>
                <span className="text">{time}</span>
                {note && (
                    <Tooltip content={<div className="light-curve-times-note">{note}</div>}>
                        <Icon icon="warning-sign" intent="warning" size={12} />
                    </Tooltip>
                )}
            </div>
            <div className="cell value">{valueTextOf(sample, widgetStore, hasErrors, unit)}</div>
            {hasBands && (
                <div className="cell band">
                    {band && bandStyle && (
                        <>
                            <PointShapeIcon shape={bandStyle.shape} color={getColorForTheme(bandStyle.color)} /> {band.label}
                            {band.unit}
                        </>
                    )}
                </div>
            )}
            <div className="cell signal">{signal === undefined ? "" : toFixed(signal, 1)}</div>
            {hasErrors && (
                <div className="cell calibration" title={element.frame.filename} onClick={ev => ev.stopPropagation()}>
                    <OptionalNumberInputComponent
                        value={widgetStore.photometry.imageCalibrations.get(element.frame.id)}
                        placeholder={`${widgetStore.photometry.calibrationPercent ?? ""}`}
                        isDisabled={false}
                        label={`Calibration error of ${element.frame.filename}`}
                        testId="light-curve-image-calibration"
                        parse={parsePercent}
                        onChange={percent => widgetStore.photometry.setImageCalibration(element.frame, percent)}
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
    const {selectedCurve, curves, bands, photometry} = widgetStore;
    const {source} = selectedCurve;
    const hasBands = bands.length > 1;
    const {valueIn: orderedValueIn} = COLUMNS[order.column];
    const samples = sortSamples(source.samples, orderedValueIn && (sample => orderedValueIn(sample, widgetStore)), order.isDescending);

    const units = new Set(samples.flatMap(({value, unit}) => (value === undefined ? [] : [unit])));
    // It is in the header if it is the same for all.
    const unit = units.size === 1 ? Array.from(units)[0] : undefined;
    const hasErrors = source.method === PhotometryMethod.PointSource;
    const hasImages = new Set(samples.map(({element}) => element.frame)).size > 1;

    const headerOf = (name: string) => (name === "Time" ? widgetStore.timeName : name === "Value" && unit ? `${name} (${FormatIntensityUnit(shownUnitOf(unit, widgetStore).unit)})` : name);
    const widths = {
        "--time-width": widthOf([headerOf("Time"), ...samples.map(({element}) => widgetStore.timeTextOf(element))], ICON_WIDTH),
        "--value-width": widthOf([headerOf("Value"), ...samples.map(sample => valueTextOf(sample, widgetStore, hasErrors, unit))], ICON_WIDTH),
        "--band-width": widthOf(["Band", ...bands.map(({label, unit: bandUnit}) => label + bandUnit)], ICON_WIDTH),
        "--image-width": widthOf(samples.map(({element}) => element.frame.filename))
    } as React.CSSProperties;

    // The rows scroll in both directions, and the header follows them to the sides.
    const headerRef = React.useRef<HTMLDivElement>(null);
    const handleScroll = (ev: React.UIEvent<HTMLDivElement>) => {
        if (headerRef.current) {
            headerRef.current.scrollLeft = ev.currentTarget.scrollLeft;
        }
    };

    const changeOrder = (column: number) => {
        const isDescendingFirst = !!COLUMNS[column].isDescendingFirst;
        setOrder(order.column === column ? {column, isDescending: !order.isDescending} : {column, isDescending: isDescendingFirst});
    };

    return (
        <div className={classNames("light-curve-times", {[Classes.DARK]: AppStore.Instance.isDarkTheme})} style={widths}>
            {curves.length > 1 && (
                <div className="light-curve-settings-form">
                    <CurveChoiceComponent widgetStore={widgetStore} />
                </div>
            )}
            <LightCurveBandsComponent widgetStore={widgetStore} />
            <div className="light-curve-times-header" ref={headerRef}>
                <div className="cell shown" />
                {COLUMNS.map(({name, className, valueIn}, column) =>
                    (className === "image" && !hasImages) || (className === "band" && !hasBands) || (className === "calibration" && !hasErrors) ? null : valueIn || column === 0 ? (
                        <button key={name} type="button" className={`cell ${className}`} onClick={() => changeOrder(column)}>
                            <b>{headerOf(name)}</b>
                            {order.column === column && <Icon icon={order.isDescending ? "chevron-down" : "chevron-up"} size={12} />}
                        </button>
                    ) : (
                        <div key={name} className={`cell ${className}`}>
                            <b>{name}</b>
                        </div>
                    )
                )}
            </div>
            <List className="light-curve-times-rows" onScroll={handleScroll} rowComponent={Row} rowCount={samples.length} rowHeight={ROW_HEIGHT} rowProps={{samples, widgetStore, unit, hasImages, hasErrors, hasBands}} />
            {photometry.unusedKeys.size > 0 && <Button size="small" text={`Show ${photometry.unusedKeys.size} hidden`} onClick={photometry.useAll} />}
        </div>
    );
});
