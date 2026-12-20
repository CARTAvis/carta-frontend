import {Utils} from "@blueprintjs/core";

// Blueprint rounds controlled values to the precision of the minor step.
// Keep the configured step whenever it can represent the displayed value.
export function numericInputStep(value: number | string | undefined, minorStepSize = 0.001): number {
    const number = Number(value);
    if (!Number.isFinite(number) || Number.isInteger(number)) {
        return minorStepSize;
    }

    const precision = Utils.countDecimalPlaces(minorStepSize);
    for (let digits = precision; digits <= 100; digits++) {
        const scale = 10 ** digits;
        if (Math.round(number * scale) / scale === number) {
            return digits === precision ? minorStepSize : 1 / scale;
        }
    }
    return minorStepSize;
}
