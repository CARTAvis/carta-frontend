import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

// The mock of AST has no dates.
rs.mock("utilities/time/time", () => ({
    formatMjdUtcAsIso: (mjd: number, digits: number) => new Date(Math.round((mjd - 40587) * 86400 * 10 ** digits) * 10 ** (3 - digits)).toISOString().slice(0, digits ? 20 + digits : 19),
    parseIsoUtcToMjdUtc: (iso: string) => Date.parse(`${iso}Z`) / 86400000 + 40587
}));

import {parseIsoUtcToMjdUtc} from "utilities/time/time";

import {findPlaceOfText, formatChannelAxisValue, getDateTicks, otherChannelAxisOf, positionInValues} from "./channelAxis";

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

describe("findPlaceOfText", () => {
    const place = (axis: CARTA.ImageAxis.$Properties, text: string) => findPlaceOfText(otherChannelAxisOf(axis), text);

    test("takes the nearest value, also of values in no order", () => {
        const energies = {type: "ENERGY", unit: "keV", length: 4, values: [0.5, 8, 2, 1]};
        expect(["1.2 keV", " 7 ", "-3", "1e3", "high", ""].map(text => place(energies, text))).toEqual([3, 1, 0, 1, undefined, undefined]);
        expect(place({type: "X", length: 3}, "1.8")).toBe(2);
    });

    test("takes a date with or without its time", () => {
        const hours = {kind: CARTA.AxisKind.AXIS_TIME, type: "TIME", unit: "h", length: 5, referencePixel: 0, referenceValue: 0, increment: 1, zeroMjd: 59000};
        const texts = ["2020-05-31 02:00:00", "2020-05-31T02:40", "2020-05-31", "2021-01-01 00:00 UTC", "2020-05-31T03:00:00.4Z", "3", "2020-13-45"];
        expect(texts.map(text => place(hours, text))).toEqual([2, 3, 0, 4, 3, undefined, undefined]);
    });
});

describe("getDateTicks", () => {
    const labels = (min: number, max: number) => getDateTicks(min, max).map(({label}) => label);

    test("have the date only when it is another one, and steps that people use", () => {
        expect(labels(59000.9, 59001.1)).toEqual(["2020-05-31 22:00", "23:00", "2020-06-01 00:00", "01:00", "02:00"]);
        expect(labels(59000, 59004)).toEqual(["2020-05-31", "2020-06-01", "2020-06-02", "2020-06-03", "2020-06-04"]);
        expect(labels(59000, 59000 + 20 / 86400)).toEqual(["2020-05-31 00:00:00", "00:00:05", "00:00:10", "00:00:15", "00:00:20"]);
        expect(labels(59000, 59000 + 1 / 86400)[1]).toBe("00:00:00.2");
        expect(labels(50000, 60000)).toEqual(["2000-01-01", "2005-01-01", "2010-01-01", "2015-01-01", "2020-01-01"]);
    });

    test("are at round times of the clocks of a time zone", () => {
        const ticksIn = (offsetAt: (mjdUtc: number) => number, min: number, max: number) => getDateTicks(min, max, undefined, offsetAt);
        const taipei = ticksIn(() => 8 / 24, 59000, 59004);
        expect(taipei.map(({label}) => label)).toEqual(["2020-06-01", "2020-06-02", "2020-06-03", "2020-06-04"]);
        expect(taipei[0].value).toBeCloseTo(59000 + 16 / 24, 9);
        // The clocks of New York go from 02:00 to 03:00 on 2020-03-08, which is 07:00 UTC.
        const newYork = ticksIn(mjdUtc => (mjdUtc < 58916 + 7 / 24 - 1e-9 ? -5 : -4) / 24, 58916 + 5 / 24, 58916 + 10 / 24);
        expect(newYork.map(({label}) => label)).toEqual(["2020-03-08 00:00", "01:00", "03:00", "04:00", "05:00", "06:00"]);
        newYork.forEach(({value}, i) => expect(value).toBeCloseTo(58916 + (5 + i) / 24, 9));
    });

    test("are none for an empty range", () => {
        expect([labels(5, 5), labels(NaN, 5)]).toEqual([[], []]);
    });
});

describe("marks of years", () => {
    test.each([
        ["nine years", "2015-05-24", "2024-10-29", ["2016-01-01", "2018-01-01", "2020-01-01", "2022-01-01", "2024-01-01"]],
        ["fourteen months", "2020-02-10", "2021-04-01", ["2020-04-01", "2020-07-01", "2020-10-01", "2021-01-01", "2021-04-01"]]
    ])("an axis of %s has the first days of months", (_name, from, to, labels) => {
        const ticks = getDateTicks(parseIsoUtcToMjdUtc(`${from}T00:00:00`), parseIsoUtcToMjdUtc(`${to}T00:00:00`));
        expect(ticks.map(({label}) => label)).toEqual(labels);
        expect(ticks.map(({value}) => value)).toEqual(labels.map(label => parseIsoUtcToMjdUtc(`${label}T00:00:00`)));
    });
});
