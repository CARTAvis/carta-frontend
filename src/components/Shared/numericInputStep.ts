import {Utils} from "@blueprintjs/core";

// Blueprint's countDecimalPlaces hangs on steps around 1e-305 and smaller.
const MAX_DECIMAL_PLACES = 300;
const MIN_SAFE_STEP = 1e-290;

function preservesPrecision(value: number, precision: number): boolean {
    const scale = 10 ** precision;
    return Number.isFinite(scale) && Math.round(value * scale) / scale === value;
}

function minDecimalPlaces(value: number): number {
    const text = value.toString();
    const expIndex = text.indexOf("e-");
    if (expIndex !== -1) {
        const exponent = Number(text.slice(expIndex + 2));
        const dotIndex = text.indexOf(".");
        const fracDigits = dotIndex === -1 ? 0 : expIndex - dotIndex - 1;
        return exponent + fracDigits;
    }
    const dotIndex = text.indexOf(".");
    return dotIndex === -1 ? 0 : text.length - dotIndex - 1;
}

// Blueprint rounds controlled values to the precision of the minor step.
// Keep the configured step whenever it can represent the displayed value.
export function numericInputStep(value: number | string | undefined, minorStepSize = 0.001, stepSize?: number): number {
    let baseStep = minorStepSize;
    if (stepSize !== undefined && Number.isFinite(stepSize) && stepSize > 0 && baseStep > stepSize) {
        baseStep = stepSize;
    }
    if (!Number.isFinite(baseStep) || baseStep <= 0 || baseStep < MIN_SAFE_STEP) {
        return baseStep;
    }

    const number = Number(value);
    if (!Number.isFinite(number) || Number.isInteger(number)) {
        return baseStep;
    }

    const basePrecision = Utils.countDecimalPlaces(baseStep);
    if (preservesPrecision(number, basePrecision)) {
        return baseStep;
    }

    const startDigits = Math.max(minDecimalPlaces(number), Math.floor(-Math.log10(baseStep)), 1);
    const maxDigits = Math.min(MAX_DECIMAL_PLACES, startDigits + 20);
    for (let digits = startDigits; digits <= maxDigits; digits++) {
        if (!preservesPrecision(number, digits)) {
            continue;
        }
        const candidate = Number(`1e-${digits}`);
        if (candidate > 0 && candidate <= baseStep && preservesPrecision(number, Utils.countDecimalPlaces(candidate))) {
            return candidate;
        }
    }
    return baseStep;
}

// Step a value by delta, keeping the digits that precisionStep can represent, and clamp it to the bounds.
// Used for Alt+Arrow when numericInputStep returned a finer step than the configured minor step:
// Blueprint would otherwise step by the finer step, which may be too small to change the value.
export function numericInputIncrement(value: number | string | undefined, delta: number, precisionStep: number, min?: number, max?: number): number | undefined {
    const current = value === undefined || value === "" ? 0 : Number(value);
    if (!Number.isFinite(current) || !Number.isFinite(delta) || !Number.isFinite(precisionStep) || precisionStep <= 0) {
        return undefined;
    }
    const scale = 10 ** Utils.countDecimalPlaces(precisionStep);
    let next = Number.isFinite(scale) ? Math.round((current + delta) * scale) / scale : current + delta;
    if (min !== undefined && min !== null && Number.isFinite(min)) {
        next = Math.max(min, next);
    }
    if (max !== undefined && max !== null && Number.isFinite(max)) {
        next = Math.min(max, next);
    }
    return Number.isFinite(next) ? next : undefined;
}
