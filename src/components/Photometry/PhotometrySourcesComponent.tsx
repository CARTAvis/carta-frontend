import {observer} from "mobx-react";

import {PointShapeIcon} from "components/Shared/LinePlot/PointShapeIcon";
import {PointShape} from "enums";
import type {PhotometrySample} from "stores/Photometry/measurement";
import type {PhotometryWidgetStore} from "stores/Widgets";
import {getColorForTheme, toFixed} from "utilities";

import {NoteIcon} from "./NoteIcon";
import {type PhotometryColumn, PhotometryTableComponent} from "./PhotometryTableComponent";
import {columnTextsOf, levelOf, type Quantity, valueOf} from "./quantities";
import {signalOf} from "./samplesTable";

/** One row for each source, with its measurement in the image on the screen */
export const PhotometrySourcesComponent = observer(({widgetStore}: {widgetStore: PhotometryWidgetStore}) => {
    const {photometry} = widgetStore;
    const {sources, selectedSource} = photometry;
    const samples = sources.map(source => widgetStore.currentSampleOf(source));

    const numbers = (id: string, name: string, quantityOf: (sample: PhotometrySample, row: number) => Quantity | undefined, isAlwaysShown = false): PhotometryColumn[] => {
        const quantities = samples.map((sample, row) => sample && quantityOf(sample, row));
        return isAlwaysShown || quantities.some(quantity => quantity) ? [{id, ...columnTextsOf(name, quantities)}] : [];
    };
    const [value] = numbers("value", "Value", sample => valueOf(sample, photometry.totalErrorOf(sample)), true);
    const texts = (id: string, header: string, textOf: (sample: PhotometrySample) => string): PhotometryColumn[] => {
        const ofRows = samples.map(sample => (sample ? textOf(sample) : ""));
        return ofRows.some(text => text) ? [{id, header, texts: ofRows}] : [];
    };
    const names = sources.map(({regionName}) => regionName);

    const columns: PhotometryColumn[] = [
        {
            id: "source",
            header: "Source",
            texts: names,
            render: row => (
                <>
                    <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(sources[row].color)} />
                    <span className="text">{names[row]}</span>
                </>
            )
        },
        {
            id: "method",
            header: "Method",
            texts: sources.map(({nameParts}) =>
                nameParts
                    .slice(1)
                    .filter(part => part)
                    .join(", ")
            )
        },
        {
            ...value,
            render: row => {
                const sample = samples[row];
                return (
                    <>
                        <span className="text">{value.texts[row] || (sources[row].progress === undefined ? "–" : "Measuring")}</span>
                        {sample && <NoteIcon sample={sample} />}
                    </>
                );
            }
        },
        ...texts("signal", "S/N", sample => {
            const signal = signalOf(sample);
            return signal === undefined ? "" : toFixed(signal, 1);
        }),
        ...numbers("background", "Background", (sample, row) => (sources[row].hasLevel ? levelOf(sample, "background") : undefined)),
        ...numbers("noise", "Noise", sample => levelOf(sample, "rms")),
        ...texts("pixels", "Pixels", ({statistics, point, value: measured}) => (measured === undefined ? "" : statistics ? `${statistics.validPixelCount}` : point?.aperture ? toFixed(point.aperture.area ?? 0, 1) : ""))
    ];

    return <PhotometryTableComponent columns={columns} rowCount={sources.length} isCurrent={row => sources[row] === selectedSource} onRowClick={row => photometry.selectSource(sources[row])} testId="photometry-sources" />;
});
