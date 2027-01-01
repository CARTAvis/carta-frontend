import {describeMaskOf} from "stores/Frame";

import {haveAllDates} from "./description";
import {hasErrors, PhotometryMethod, type PhotometrySample} from "./measurement";
import type {PhotometrySource} from "./PhotometrySource";
import type {PhotometryStore} from "./PhotometryStore";

type Cell = string | number | null | undefined;
export type Column = [name: string, valueOf: (sample: PhotometrySample, index: number) => Cell];

/** Everything that is needed to know what was measured, for a table with a row for each time */
export function columnsOf({method, samples}: PhotometrySource, photometry: PhotometryStore): Column[] {
    const timeInFile: Column[] = haveAllDates(samples.map(({element}) => element)) ? [] : [["time_in_file", ({element}) => element.label]];
    const errors: Column[] = [
        ["error", ({error}) => error],
        ["calibration_percent", ({element}) => photometry.calibrationOf(element)],
        ["total_error", sample => photometry.totalErrorOf(sample)],
        ["snr", ({value, error}) => (value !== undefined && error ? value / error : undefined)]
    ];
    const ofPointSource: Column[] = [
        ["image_unit", ({info}) => info?.imageUnit],
        ["peak", ({point}) => point?.pointSource?.peak],
        ["rms", ({point}) => point?.pointSource?.rms],
        ["background", ({point}) => point?.pointSource?.background],
        ["x_pixel", ({point}) => point?.pointSource?.position?.x],
        ["y_pixel", ({point}) => point?.pointSource?.position?.y],
        ["residual_ratio", ({point}) => point?.pointSource?.residualRatio],
        ["coverage", ({point}) => point?.pointSource?.coverage]
    ];
    const ofAperture: Column[] = [
        ["image_unit", ({info}) => info?.imageUnit],
        ["sum", ({point}) => point?.aperture?.sum],
        ["sum_error", ({point}) => point?.aperture?.sumError],
        ["background", ({point}) => point?.aperture?.background],
        ["background_error", ({point}) => point?.aperture?.backgroundError],
        ["rms", ({point}) => point?.aperture?.rms],
        ["background_pixels", ({point}) => point?.aperture && Number(point.aperture.backgroundPixels ?? 0)],
        ["ring_inner", ({point}) => point?.aperture?.backgroundRing?.min],
        ["ring_outer", ({point}) => point?.aperture?.backgroundRing?.max],
        ["area_pixels", ({point}) => point?.aperture?.area],
        ["x_pixel", ({point}) => point?.aperture?.position?.x],
        ["y_pixel", ({point}) => point?.aperture?.position?.y],
        ["coverage", ({point}) => point?.aperture?.coverage]
    ];
    const ofStatistics: Column[] = [
        ["pixels", ({statistics}) => statistics?.validPixelCount],
        ["pixels_in_region", ({statistics}) => statistics?.regionPixelCount]
    ];
    return [
        ["index", (_, index) => index],
        ["image", ({element}) => element.frame.filename],
        ["time_index", ({element}) => element.timeIndex],
        ["time_utc", ({element}) => element.isoUtc],
        ...timeInFile,
        ["mjd_utc", ({element}) => element.mjdUtc],
        ["value", ({value}) => value],
        ...(hasErrors(method) ? errors : []),
        ["unit", ({unit}) => unit.replace(/\s/g, "")],
        ["used", ({element}) => (photometry.isUsed({element}) ? 1 : 0)],
        ["frequency_hz", ({info}) => info?.frequencyHz],
        ["beam_major_arcsec", ({point}) => point?.beam?.majorAxis],
        ["beam_minor_arcsec", ({point}) => point?.beam?.minorAxis],
        ["beam_pa_deg", ({point}) => point?.beam?.pa],
        ...{[PhotometryMethod.PointSource]: ofPointSource, [PhotometryMethod.Aperture]: ofAperture, [PhotometryMethod.Statistics]: ofStatistics}[method],
        ["problem", ({problem}) => problem]
    ];
}

/** Puts more columns after the one with a name. */
export function insertAfter(columns: readonly Column[], name: string, added: readonly Column[]): Column[] {
    return columns.flatMap(column => (column[0] === name ? [column, ...added] : [column]));
}

/** Writes the measurements of a source with comments above them. */
export function tableTextOf(source: PhotometrySource, columns: readonly Column[], comments: readonly string[]): string {
    // A value from before the last change belongs to another region or other settings.
    const samples = source.samples.map(sample => (sample.isOutdated ? {element: sample.element, unit: "", problem: "Not measured again yet"} : sample));
    const cell = (value: Cell) => (value == null || value === "" ? "N/A" : `${value}`.replace(/[\t\n]/g, " "));
    const rows = samples.map((sample, index) => columns.map(([, valueOf]) => cell(valueOf(sample, index))).join("\t"));
    return [...comments.map(comment => `# ${comment}`), `# ${columns.map(([name]) => name).join("\t")}`, ...rows, ""].join("\n");
}

/** The place and the size of the region of a source, for the comments of a table */
export function regionTextOf({region}: PhotometrySource): string[] {
    return region?.owner.getRegionProperties(region.region.regionId) ?? [];
}

/** The masks that hid pixels in the measurements of a source, for the comments of a table. They name their image if the table has several. */
export function maskTextOf({samples}: PhotometrySource): string[] {
    const imageCount = new Set(samples.map(({element}) => element.frame)).size;
    const masksOfImages = new Map(samples.flatMap(({element, masks, isOutdated}) => (masks && !isOutdated ? [[element.frame, masks]] : [])));
    return Array.from(masksOfImages).flatMap(([frame, masks]) => masks.map(mask => `masked pixels${imageCount > 1 ? ` of ${frame.filename}` : ""}: ${describeMaskOf(frame, mask)}`));
}
