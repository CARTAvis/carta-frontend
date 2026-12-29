import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

// The mock of AST has no dates.
rs.mock("utilities/time/time", () => ({formatMjdUtcAsIso: (mjd: number, digits: number) => new Date(Math.round((mjd - 40587) * 86400 * 10 ** digits) * 10 ** (3 - digits)).toISOString().slice(0, digits ? 20 + digits : 19)}));

import {formatChannelAxisValue, getDateTicks, otherChannelAxisOf, positionInValues} from "./channelAxis";

describe("otherChannelAxisOf", () => {
    const {AXIS_TIME: time, AXIS_LINEAR: linear, AXIS_LONGITUDE: longitude} = CARTA.AxisKind;

    test("has the dates of a time axis, with the digits that its steps need", () => {
        const axis = otherChannelAxisOf({kind: time, type: "TIME", unit: "s", length: 3, values: [0, 60, 3600], zeroMjd: 59000});
        expect(axis).toMatchObject({name: "Time", type: "TIME", unit: "MJD", isDate: true});
        expect(axis.values.map(value => formatChannelAxisValue(axis, value))).toEqual(["2020-05-31T00:00:00", "2020-05-31T00:01:00", "2020-05-31T01:00:00"]);
        const fast = otherChannelAxisOf({kind: time, type: "TIME", unit: "s", length: 2, referencePixel: 0, referenceValue: 0, increment: 0.25, zeroMjd: 59000});
        expect(fast.values.map(value => formatChannelAxisValue(fast, value))).toEqual(["2020-05-31T00:00:00.000", "2020-05-31T00:00:00.250"]);
    });

    test.each([
        ["times without a date", {kind: time, type: "TIME", unit: "s", values: [0, 1.5]}, "Time", ["0 s", "1.5 s"]],
        ["energies", {kind: linear, type: "ENERGY", unit: "keV", referencePixel: 0, referenceValue: 0.1, increment: 0.2}, "ENERGY", ["0.1 keV", "0.3 keV"]],
        ["pixels, if the axis has no values", {kind: longitude, type: "RA---SIN", unit: "deg"}, "RA---SIN", ["0", "1"]]
    ])("has %s", (_name, axis, name, texts) => {
        const channels = otherChannelAxisOf({length: 2, ...axis});
        expect([channels.name, channels.values.map(value => formatChannelAxisValue(channels, value))]).toEqual([name, texts]);
    });
});

describe("positionInValues", () => {
    test.each([
        [
            [1, 2, 5],
            [1, 1.5, 3.5, 5, 8, 0],
            [0, 0.5, 1.5, 2, 3, -1]
        ],
        [
            [5, 2, 1],
            [5, 3.5, 1, 0],
            [0, 0.5, 2, 3]
        ],
        [[7], [3], [0]]
    ])("in %j", (values, inputs, positions) => {
        expect(inputs.map(value => positionInValues(values, value))).toEqual(positions);
    });
});

describe("getDateTicks", () => {
    const labels = (min: number, max: number) => getDateTicks(min, max).map(({label}) => label);

    test("have the date only when it is another one, and steps that people use", () => {
        expect(labels(59000.9, 59001.1)).toEqual(["2020-05-31 22:00", "23:00", "2020-06-01 00:00", "01:00", "02:00"]);
        expect(labels(59000, 59004)).toEqual(["2020-05-31", "2020-06-01", "2020-06-02", "2020-06-03", "2020-06-04"]);
        expect(labels(59000, 59000 + 20 / 86400)).toEqual(["2020-05-31 00:00:00", "00:00:05", "00:00:10", "00:00:15", "00:00:20"]);
        expect(labels(59000, 59000 + 1 / 86400)[1]).toBe("00:00:00.2");
        expect(labels(50000, 60000)).toHaveLength(6);
    });

    test("are none for an empty range", () => {
        expect([labels(5, 5), labels(NaN, 5)]).toEqual([[], []]);
    });
});
