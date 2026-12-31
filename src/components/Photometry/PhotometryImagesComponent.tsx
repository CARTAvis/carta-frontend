import * as React from "react";
import {Checkbox} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {OptionalNumberInputComponent} from "components/Shared/OptionalNumberInput/OptionalNumberInputComponent";
import {keyOfElement, PhotometryMethod, type PhotometrySample} from "stores/Photometry/measurement";
import {TimeSeriesStore} from "stores/TimeSeriesStore/TimeSeriesStore";
import type {PhotometryWidgetStore} from "stores/Widgets";
import {getColorForTheme, toFixed} from "utilities";

import {NoteIcon} from "./NoteIcon";
import {type PhotometryColumn, PhotometryTableComponent} from "./PhotometryTableComponent";
import {columnTextsOf, levelOf, type Quantity, valueOf} from "./quantities";
import {parsePercent, signalOf, sortSamples} from "./samplesTable";

interface Order {
    id: string;
    isDescending: boolean;
}

/** One row for each image or time of the chosen source. The user finds the doubtful ones here, leaves them out, and goes to their images. */
export const PhotometryImagesComponent = observer(({widgetStore}: {widgetStore: PhotometryWidgetStore}) => {
    const [order, setOrder] = React.useState<Order>({id: "time", isDescending: false});
    const {photometry, source, bands} = widgetStore;
    const {measuredElements, currentMeasuredIndex} = TimeSeriesStore.Instance;
    const current = measuredElements.at(currentMeasuredIndex < 0 ? measuredElements.length : currentMeasuredIndex);
    const isPointSource = source.method === PhotometryMethod.PointSource;

    /** What the rows can be sorted by, other than the time */
    const sortValues: Record<string, (sample: PhotometrySample) => number | undefined> = {
        value: ({value}) => value,
        signal: signalOf,
        background: sample => levelOf(sample, "background")?.value,
        noise: sample => levelOf(sample, "rms")?.value,
        band: sample => {
            const band = widgetStore.bandOf(sample);
            return band && bands.indexOf(band);
        }
    };
    const samples = sortSamples(source.samples, sortValues[order.id], order.isDescending);

    const orderOf = (id: string): PhotometryColumn["order"] => (order.id !== id ? "none" : order.isDescending ? "descending" : "ascending");
    const numbers = (id: string, name: string, quantityOf: (sample: PhotometrySample) => Quantity | undefined): PhotometryColumn[] => {
        const quantities = samples.map(quantityOf);
        return quantities.some(quantity => quantity) ? [{id, ...columnTextsOf(name, quantities), order: orderOf(id)}] : [];
    };
    const frameOf = (row: number) => samples[row].element.frame;
    const names = samples.map(({element}) => element.frame.filename);
    const times = samples.map(({element}) => widgetStore.timeTextOf(element));

    const columns: PhotometryColumn[] = [
        {
            id: "used",
            header: "Use",
            texts: [],
            width: 40,
            isInput: true,
            render: row => <Checkbox checked={photometry.isUsed(samples[row])} onChange={() => photometry.toggleUsed(samples[row])} aria-label={`Use ${times[row] || names[row]}`} />
        },
        {
            id: "time",
            header: samples.some(({element}) => element.isoUtc) ? "Time (UTC)" : "Time",
            texts: times,
            order: orderOf("time"),
            render: row => (
                <>
                    <span className="text">{times[row]}</span>
                    <NoteIcon sample={samples[row]} />
                </>
            )
        },
        ...numbers("value", "Value", sample => valueOf(sample, photometry.totalErrorOf(sample))),
        ...(samples.some(sample => signalOf(sample) !== undefined)
            ? [
                  {
                      id: "signal",
                      header: "S/N",
                      texts: samples.map(sample => {
                          const signal = signalOf(sample);
                          return signal === undefined ? "" : toFixed(signal, 1);
                      }),
                      order: orderOf("signal")
                  }
              ]
            : []),
        ...(source.isBackgroundFitted ? numbers("background", "Background", sample => levelOf(sample, "background")) : []),
        ...numbers("noise", "Noise", sample => levelOf(sample, "rms")),
        ...(bands.length > 1
            ? [
                  {
                      id: "band",
                      header: "Band",
                      texts: bands.map(({label, unit}) => label + unit),
                      order: orderOf("band"),
                      render: (row: number) => {
                          const band = widgetStore.bandOf(samples[row]);
                          return (
                              band && (
                                  <>
                                      <PointShapeIcon shape={band.shape} color={getColorForTheme(band.color)} />
                                      {band.label}
                                      {band.unit}
                                  </>
                              )
                          );
                      }
                  }
              ]
            : []),
        ...(isPointSource
            ? [
                  {
                      id: "calibration",
                      header: "Cal. (%)",
                      texts: [],
                      width: 72,
                      isInput: true,
                      render: (row: number) => (
                          <OptionalNumberInputComponent
                              value={photometry.imageCalibrations.get(frameOf(row).id)}
                              placeholder={`${photometry.calibrationPercent ?? ""}`}
                              isDisabled={false}
                              label={`Calibration error of ${names[row]}`}
                              testId="photometry-image-calibration"
                              parse={parsePercent}
                              onChange={percent => photometry.setImageCalibration(frameOf(row), percent)}
                          />
                      )
                  }
              ]
            : []),
        {
            id: "image",
            header: "Image",
            texts: names,
            render: row => (
                <span className="text" title={names[row]}>
                    {names[row]}
                </span>
            )
        }
    ];

    return (
        <PhotometryTableComponent
            columns={columns}
            rowCount={samples.length}
            isCurrent={row => !!current && keyOfElement(current) === keyOfElement(samples[row].element)}
            isPale={row => !photometry.isUsed(samples[row])}
            onRowClick={row => TimeSeriesStore.Instance.goToElement(samples[row].element)}
            // The brightest value is the first one after the first click.
            onSort={id => setOrder({id, isDescending: order.id === id ? !order.isDescending : id === "value"})}
            testId="photometry-images"
        />
    );
});
