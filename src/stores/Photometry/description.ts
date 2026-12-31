import {CARTA} from "carta-protobuf";

import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";
import {toFixed} from "utilities";

import {canFitPosition, listTimes, PhotometryMethod, type PhotometrySample, POINT_APERTURE_RADIUS, rangeOf, REGION_STATISTICS, timesText, type TimeWriter} from "./measurement";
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
    const {method, fitRadius, noiseRing, nearbyRegions, isBackgroundFitted, region, regionName, polarizationName} = source;
    if (!region) {
        return [];
    }
    if (method === PhotometryMethod.Aperture) {
        return apertureDetailsOf(source, photometry);
    }
    const isPointSource = method === PhotometryMethod.PointSource;
    const statistic = REGION_STATISTICS.find(({value}) => value === source.statistic)?.label;
    const rows: Detail[] = [["Measured", [isPointSource ? `Point source in ${regionName}` : `${statistic} of the pixels in ${regionName}`, polarizationName].filter(part => part).join(", ")]];
    if (!isPointSource) {
        return [...rows, ["Errors", "This method has none."]];
    }
    const sourceCount = nearbyRegions.filter(({region: {regionType}}) => regionType === CARTA.RegionType.POINT).length;
    const leftOutCount = nearbyRegions.length - sourceCount;
    rows.push(["Position", positionTextOf(source)]);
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

function positionTextOf({position, hasPositionChoice, regionName}: PhotometrySource): string {
    return position?.usedCount ? `Automatic: one position for all times, from ${timesText(position.usedCount)}` : hasPositionChoice ? `The center of ${regionName}` : regionName;
}

/** Such as "1.5 to 2.5". The outer end can differ, because the beams of the images do. */
function ringTextOf({samples, backgroundRing}: PhotometrySource): string {
    const rings = samples.flatMap(({point}) => point?.aperture?.backgroundRing ?? []);
    const [inner, outer] = [rings[0]?.min ?? backgroundRing[0], rangeOf(rings.length ? rings.map(({max}) => max ?? 0) : [backgroundRing[1]])];
    const [least, most] = outer.map(value => `${Number(toFixed(value, 2))}`);
    return `${Number(toFixed(inner, 2))} to ${least === most ? least : `between ${least} and ${most}`} times the region`;
}

function apertureDetailsOf(source: PhotometrySource, photometry: PhotometryStore): Detail[] {
    const {region, regionName, polarizationName, samples, nearbyRegions, background, backgroundRegion, backgroundStatistic, gain} = source;
    const isPoint = !!region && !canFitPosition(region.region);
    const isMean = backgroundStatistic === CARTA.BackgroundStatistic.BACKGROUND_MEAN;
    const statistic = isMean ? "the mean of all pixels" : "the median without pixels more than 3 sigma away";
    const area = backgroundRegion ? backgroundRegion.region.nameString : `a ring of ${ringTextOf(source)}`;
    const leftOutCount = nearbyRegions.filter(({region}) => canFitPosition(region)).length;
    const measured = samples.filter(({point}) => point?.aperture);
    const beamCount = measured.filter(({point}) => point?.beam?.majorAxis).length;
    const correlation =
        beamCount === 0 ? "each pixel has noise of its own" : beamCount === measured.length ? "the noise is correlated over the beam" : "the noise is correlated over the beam, or each pixel has noise of its own in images without one";
    const calibration = calibrationTextOf(source, photometry);
    return [
        ["Measured", [`Aperture: the sum in ${regionName}`, polarizationName].filter(part => part).join(", ")],
        ["Position", positionTextOf(source)],
        ...(isPoint ? [["Size", `An ellipse with radii of ${POINT_APERTURE_RADIUS} beams`] as Detail] : []),
        ["Edge", "A pixel on the edge counts with the part inside. So the sum can differ a little from that of the Statistics widget, which takes whole pixels."],
        ["Background", background === "none" ? `Not taken out. Its level is ${statistic} in ${area}.` : `Taken out: ${statistic} in ${area}.`],
        ...(leftOutCount ? [["Left out", `${leftOutCount} ${leftOutCount === 1 ? "region" : "regions"} of the background`] as Detail] : []),
        [
            "Errors",
            [
                `From the noise in ${backgroundRegion ? area : "the ring"}${measured.length ? `, as if ${correlation}` : ""}.`,
                "In real images, the values scattered 0.7 to 1.4 times as much as these errors.",
                gain !== undefined ? `The noise of the photons is included, with a gain of ${gain}.` : beamCount < measured.length || !measured.length ? "The noise of the photons of the source is not included." : "",
                calibration ? `${calibration} for the calibration is included.` : "The calibration error is not included."
            ]
                .filter(part => part)
                .join(" ")
        ]
    ];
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
