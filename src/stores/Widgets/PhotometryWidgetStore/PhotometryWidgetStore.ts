import {action, computed, makeObservable, observable} from "mobx";
import type {Persisted, WorkspaceLayoutConfigurable} from "models";

import {TimeSeriesStore} from "stores";
import {type Band, bandKeyOf, BandMode, bandsOf, DEFAULT_BAND_KEYWORD, frequencyOf, MAX_BANDS, UNKNOWN_BAND} from "stores/LightCurve/bands";
import {type Detail, frequencyTextOf, measurementDetailsOf, outdatedWarningsOf, problemWarningsOf} from "stores/Photometry/description";
import {measurementWarningsOf, type PhotometrySample, type TimeWriter} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {PhotometryStore} from "stores/Photometry/PhotometryStore";
import {columnsOf, insertAfter, maskTextOf, regionTextOf, tableTextOf} from "stores/Photometry/table";
import {dateWriterOf} from "stores/Photometry/timeText";

/** What the table shows: all sources in the current image, or all images of the chosen source */
export type PhotometryView = "sources" | "images";

export interface PhotometryWidgetConfig {
    view: PhotometryView;
    /** A workspace finds the widget of a settings panel by this ID. */
    widgetId?: string;
}

export class PhotometryWidgetStore implements WorkspaceLayoutConfigurable<PhotometryWidgetConfig> {
    widgetId: string = "";
    readonly photometry = PhotometryStore.Instance;
    @observable view: PhotometryView = "sources";

    constructor() {
        makeObservable(this);
    }

    @action setView = (view: PhotometryView) => {
        this.view = view;
    };

    toWorkspaceLayoutConfig = (): PhotometryWidgetConfig => ({view: this.view, ...(this.widgetId ? {widgetId: this.widgetId} : {})});

    @action applyWorkspaceLayoutConfig = (config: Persisted<PhotometryWidgetConfig>) => {
        this.view = config?.view === "images" ? "images" : "sources";
        if (typeof config?.widgetId === "string" && config.widgetId) {
            this.widgetId = config.widgetId;
        }
    };

    /** The source that the user chose */
    get source(): PhotometrySource {
        return this.photometry.selectedSource;
    }

    /** The measurement of a source in the image and at the time on the screen */
    currentSampleOf({samples}: PhotometrySource): PhotometrySample | undefined {
        return samples[TimeSeriesStore.Instance.currentMeasuredIndex];
    }

    @computed get timeTextOf(): TimeWriter {
        return dateWriterOf(TimeSeriesStore.Instance.measuredElements);
    }

    /** Images, or times if an image has several of them */
    get nameOfRows(): "images" | "times" {
        return TimeSeriesStore.Instance.measuredElements.some(({timeIndex}) => timeIndex !== undefined) ? "times" : "images";
    }

    /** The bands of the chosen source, as a light curve divides them by itself. There is one if there would be too many. */
    @computed private get division(): {bands: Band[]; mode: BandMode} {
        const measured = this.source.samples.filter(({value}) => value !== undefined);
        const bands = bandsOf(measured, BandMode.Automatic, DEFAULT_BAND_KEYWORD);
        return bands.length <= MAX_BANDS ? {bands, mode: BandMode.Automatic} : {bands: bandsOf(measured, BandMode.None, DEFAULT_BAND_KEYWORD), mode: BandMode.None};
    }

    get bands(): Band[] {
        return this.division.bands;
    }

    /** Undefined without a value */
    bandOf(sample: PhotometrySample): Band | undefined {
        const {bands, mode} = this.division;
        const key = bandKeyOf(sample, mode, DEFAULT_BAND_KEYWORD);
        return sample.value === undefined ? undefined : bands.find(band => band.key === key);
    }

    private bandNameOf(sample: PhotometrySample): string {
        const band = this.bands.length > 1 ? this.bandOf(sample) : undefined;
        return band ? `${band.label}${band.unit}` : "";
    }

    /** Such as "9 of 10 images have a value, 1 is not used" */
    @computed get countText(): string {
        const {samples} = this.source;
        const measuredCount = samples.filter(({value}) => value !== undefined).length;
        const unusedCount = samples.filter(sample => !this.photometry.isUsed(sample)).length;
        return `${measuredCount} of ${samples.length} ${this.nameOfRows} have a value${unusedCount ? `, ${unusedCount} ${unusedCount === 1 ? "is" : "are"} not used` : ""}`;
    }

    /** How the chosen source is measured */
    @computed get details(): Detail[] {
        const rows = measurementDetailsOf(this.source, this.photometry);
        const frequencies = this.source.samples.flatMap(sample => (sample.value === undefined ? [] : (frequencyOf(sample) ?? [])));
        if (rows.length && frequencies.length) {
            rows.push(["Frequency", frequencyTextOf(frequencies)]);
        }
        return rows.length ? [...rows, [this.nameOfRows === "times" ? "Times" : "Images", `${this.countText}.`]] : [];
    }

    /** What can make the values of the chosen source wrong or misleading */
    @computed get warnings(): string[] {
        const {method, samples, position, aperture} = this.source;
        const bandOf = (sample: PhotometrySample) => ({name: this.bandNameOf(sample), isUnknown: this.division.mode === BandMode.Automatic ? this.bandOf(sample)?.key === UNKNOWN_BAND : frequencyOf(sample) === undefined});
        return [...outdatedWarningsOf(samples, this.timeTextOf), ...measurementWarningsOf(method, samples, position, this.timeTextOf, {frequencyOf, bandOf}, aperture), ...problemWarningsOf(samples, this.timeTextOf)];
    }

    /** The table of the chosen source, with everything that is needed to know what was measured */
    get table(): string {
        const {source, photometry} = this;
        const columns = insertAfter(columnsOf(source, photometry), "frequency_hz", [["band", sample => this.bandNameOf(sample)]]);
        return tableTextOf(source, columns, [source.name, ...this.details.map(([name, text]) => `${name}: ${text}`), ...regionTextOf(source), ...maskTextOf(source), ...this.warnings.map(warning => `Warning: ${warning}`)]);
    }
}
