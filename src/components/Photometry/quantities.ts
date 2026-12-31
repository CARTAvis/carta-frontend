import {FormatIntensityUnit} from "models/Spectral/SpectralDefinition";
import {displayUnitOf, formatMeasured} from "stores/LightCurve/valueText";
import {type PhotometrySample, withoutJanskyPrefix} from "stores/Photometry/measurement";

/** A number of a table with its unit */
export interface Quantity {
    value: number;
    error?: number;
    unit: string;
}

/** Writes the numbers of a column. If all have the same unit, it is in the name of the column, with a prefix such as in mJy. If not, each has its own. */
export function columnTextsOf(name: string, quantities: readonly (Quantity | undefined)[]): {header: string; texts: string[]} {
    const known = quantities.filter(quantity => quantity !== undefined);
    const units = new Set(known.map(({unit}) => unit));
    const isCommon = units.size === 1;
    const common = displayUnitOf(isCommon ? known[0].unit : "", isCommon ? known.map(({value}) => value) : []);
    const texts = quantities.map(quantity => {
        if (!quantity) {
            return "";
        }
        const {value, error, unit} = quantity;
        const {unit: shownUnit, factor} = isCommon ? common : displayUnitOf(unit, [value]);
        const text = formatMeasured(value * factor, error === undefined ? undefined : error * factor);
        return isCommon ? text : `${text} ${FormatIntensityUnit(shownUnit)}`.trim();
    });
    return {header: isCommon && common.unit ? `${name} (${FormatIntensityUnit(common.unit)})` : name, texts};
}

/** The value of a measurement with an error, such as that of the noise and the calibration together */
export function valueOf({value, unit}: PhotometrySample, error: number | undefined): Quantity | undefined {
    return value === undefined ? undefined : {value, error, unit};
}

/** The background or the noise around a point source, in the unit of the image */
export function levelOf({info, point, value: measured}: PhotometrySample, name: "background" | "rms"): Quantity | undefined {
    const value = point?.pointSource?.[name];
    return value == null || measured === undefined ? undefined : withoutJanskyPrefix(value, info?.imageUnit ?? "");
}
