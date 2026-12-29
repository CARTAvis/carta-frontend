import {timesOfAxis} from "./timeAxis";

describe("timesOfAxis", () => {
    test("counts even steps from the reference pixel, in days since the zero time", () => {
        expect(timesOfAxis({length: 3, referencePixel: 1, referenceValue: 43200, increment: 21600, unit: "s", zeroMjd: 59000})).toEqual([
            {value: 21600, mjdUtc: 59000.25},
            {value: 43200, mjdUtc: 59000.5},
            {value: 64800, mjdUtc: 59000.75}
        ]);
    });

    test("takes the values of uneven steps", () => {
        expect(timesOfAxis({length: 2, values: [1, 5], referenceValue: 0, increment: 1, unit: "d", zeroMjd: 59000})).toEqual([
            {value: 1, mjdUtc: 59001},
            {value: 5, mjdUtc: 59005}
        ]);
    });

    test.each([
        ["without a zero time", {values: [1, 5], unit: "s"}, [1, 5]],
        ["with an unknown unit", {values: [1, 5], unit: "beat", zeroMjd: 59000}, [1, 5]],
        ["without values", {unit: "s", zeroMjd: 59000}, [undefined, undefined]]
    ])("has no date %s", (_name, axis, values) => {
        expect(timesOfAxis({length: 2, ...axis})).toEqual(values.map(value => ({value, mjdUtc: undefined})));
    });
});
