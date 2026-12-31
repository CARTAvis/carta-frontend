import {CARTA} from "carta-protobuf";

import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";
import {toFixed} from "utilities";

import {listTimes, PhotometryMethod, type PhotometrySample, rangeOf, REGION_STATISTICS, timesText, type TimeWriter} from "./measurement";
import type {PhotometrySource} from "./PhotometrySource";
import type {PhotometryStore} from "./PhotometryStore";

/** A name with its text */
export type Detail = [name: string, text: string];

/** The error of the calibration of the images with a value, such as "5%". Empty without one */
export function calibrationTextOf({samples}: PhotometrySource, photometry: PhotometryStore): string {
    const [low, high] = rangeOf(samples.filter(({value}) => value !== undefined).map(({element}) => photometry.calibrationOf(element) ?? 0));
    return high > 0 ? `${low < high ? `${low} to ${high}` : high}%` : "";
}

/** How a source is measured. Empty without a region */
export function measurementDetailsOf(source: PhotometrySource, photometry: PhotometryStore): Detail[] {
    const {method, fitRadius, noiseRing, nearbyRegions, isBackgroundFitted, hasPositionChoice, position, region, regionName, polarizationName} = source;
    if (!region) {
        return [];
    }
    const isPointSource = method === PhotometryMethod.PointSource;
    const statistic = REGION_STATISTICS.find(({value}) => value === source.statistic)?.label;
    const rows: Detail[] = [["Measured", [isPointSource ? `Point source in ${regionName}` : `${statistic} of the pixels in ${regionName}`, polarizationName].filter(part => part).join(", ")]];
    if (!isPointSource) {
        return [...rows, ["Errors", "This method has none."]];
    }
    const sourceCount = nearbyRegions.filter(({region: {regionType}}) => regionType === CARTA.RegionType.POINT).length;
    const leftOutCount = nearbyRegions.length - sourceCount;
    const isFound = !!position?.usedCount;
    rows.push(["Position", isFound ? `Automatic: one position for all times, from ${timesText(position.usedCount!)}` : hasPositionChoice ? `The center of ${regionName}` : regionName]);
    if (nearbyRegions.length) {
        rows.push([
            "Nearby",
            [sourceCount ? `${sourceCount} ${sourceCount === 1 ? "source" : "sources"} fitted too` : "", leftOutCount ? `${leftOutCount} ${leftOutCount === 1 ? "region" : "regions"} left out` : ""].filter(part => part).join(", ")
        ]);
    }
    rows.push(["Beam", "The beam of each image"]);
    rows.push(["Fit", `Within ${fitRadius} beams, ${isBackgroundFitted ? "with a constant background" : "background 0"}`]);
    const calibration = calibrationTextOf(source, photometry);
    rows.push(["Errors", `From the noise at ${noiseRing.join(" to ")} beams${calibration ? `, and ${calibration} for the calibration` : ". The calibration error is not included."}`]);
    return rows;
}

/** Such as "92.000 to 108.000 GHz", for frequencies in GHz */
export function frequencyTextOf(frequencies: readonly number[]): string {
    const [low, high] = rangeOf(frequencies);
    return high - low > 1e-4 * low ? `${toFixed(low, 3)} to ${toFixed(high, 3)} GHz` : `${toFixed(low, 3)} GHz`;
}

/** Which times have a value from before the last change */
export function outdatedWarningsOf(samples: readonly PhotometrySample[], textOf: TimeWriter): string[] {
    const outdated = samples.filter(({value, isOutdated}) => value !== undefined && isOutdated);
    return outdated.length ? [`${listTimes(outdated, textOf)} still from before the last change, until the new measurement is done.`] : [];
}

/** Which times have no value, one text for each reason */
export function problemWarningsOf(samples: readonly PhotometrySample[], textOf: TimeWriter): string[] {
    const problems = new Set(samples.flatMap(({problem}) => problem ?? []));
    return Array.from(problems, problem => {
        const times = samples.filter(sample => sample.problem === problem);
        return `${listTimes(times, textOf)} without a value: ${problem}`;
    });
}

/** Whether all times have a date */
export function haveAllDates(elements: readonly TimeSeriesElement[]): boolean {
    return elements.every(({mjdUtc}) => mjdUtc !== undefined);
}
