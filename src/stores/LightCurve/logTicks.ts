const MAX_TICKS = 8;

/** Such as "0.02", "300" or "1e+6" */
function textOf(value: number): string {
    return value >= 1e-4 && value < 1e6 ? `${Number(value.toPrecision(12))}` : value.toExponential();
}

/** Returns the marks of a logarithmic axis, whose positions are the logarithms of the values to the base 10. */
export function getLogTicks(min: number, max: number): {value: number; label: string}[] {
    if (!(max > min) || !isFinite(max - min)) {
        return [];
    }
    const toTicks = (values: number[]) => values.map(value => ({value: Math.log10(value), label: textOf(value)})).filter(({value}) => value >= min && value <= max);
    const powers = Array.from({length: Math.floor(max) - Math.floor(min) + 1}, (_, i) => Math.floor(min) + i);
    const ticksOf = (mantissas: number[]) => toTicks(powers.flatMap(power => mantissas.map(mantissa => mantissa * 10 ** power)));
    const [some, few] = [ticksOf([1, 2, 5]), ticksOf([1])];
    if (some.length >= 3) {
        return some.length <= MAX_TICKS ? some : few.filter((_, i) => i % Math.ceil(few.length / MAX_TICKS) === 0);
    }
    // A short part of the axis is nearly linear.
    const [low, high] = [10 ** min, 10 ** max];
    const rough = (high - low) / 5;
    const power = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 5, 10].map(factor => factor * power).find(candidate => candidate >= rough)!;
    const first = Math.ceil(low / step);
    return toTicks(Array.from({length: Math.floor(high / step) - first + 1}, (_, i) => (first + i) * step));
}
