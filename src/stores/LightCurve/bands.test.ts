import {PointShape} from "enums";
import type {PhotometrySample} from "stores/Photometry/measurement";

import {bandKeyOf, BandMode, bandsOf, frequencyOf, MAX_BANDS} from "./bands";

type Measured = Pick<PhotometrySample, "element" | "info">;

const MakeSample = (frequencyGHz?: number, header: Record<string, string> = {}, spectral = frequencyGHz === undefined ? -1 : 3) =>
    ({
        element: {frame: {frameInfo: {fileInfoExtended: {axesNumbers: {spectral}, headerEntries: Object.entries(header).map(([name, value]) => ({name, value}))}}}},
        info: frequencyGHz === undefined ? {} : {frequencyHz: frequencyGHz * 1e9}
    }) as unknown as Measured;

const LabelsOf = (samples: Measured[], mode = BandMode.Automatic, keyword = "FILTER") => bandsOf(samples, mode, keyword).map(({label, unit}) => label + unit);

describe("bands", () => {
    test("divide frequencies at fixed limits, and are named after the frequencies in them", () => {
        // AT2018cow with ALMA
        const samples = [671, 97.5, 108, 92.3, 145, 233, 343, 345, 405].map(frequency => MakeSample(frequency));
        expect(LabelsOf(samples)).toEqual(["92–108 GHz", "145 GHz", "233 GHz", "343–345 GHz", "405 GHz", "671 GHz"]);
        expect(LabelsOf([1.42, 5.5, 0.15].map(frequency => MakeSample(frequency)))).toEqual(["0.15 GHz", "1.42 GHz", "5.5 GHz"]);
        // Two bands of ALMA begin and end at 211 and 275 GHz.
        expect([210.9, 211, 274.9, 275].map(frequency => bandKeyOf(MakeSample(frequency), BandMode.Automatic, "FILTER"))).toEqual(["frequency:163", "frequency:211", "frequency:211", "frequency:275"]);
    });

    test("keep their key, color and shape when images of other bands are added", () => {
        const styles = (frequencies: number[]) =>
            new Map(
                bandsOf(
                    frequencies.map(frequency => MakeSample(frequency)),
                    BandMode.Automatic,
                    "FILTER"
                ).map(({key, color, shape}) => [key, [color, shape]])
            );
        const few = styles([233, 405]);
        const all = styles([97, 145, 233, 343, 405, 671]);
        few.forEach((style, key) => expect(all.get(key)).toEqual(style));
        expect(new Set(Array.from(all.values(), String)).size).toBe(6);
        expect(all.get("frequency:67")).toEqual(["auto-blue", PointShape.Circle]);
    });

    test("have different styles also if their own ones are the same", () => {
        // Both begin with the style of a circle.
        const bands = bandsOf([MakeSample(1.4), MakeSample(97)], BandMode.Automatic, "FILTER");
        expect(new Set(bands.map(({shape}) => shape)).size).toBe(2);
    });

    test("all look different up to the limit, and keep their own styles first", () => {
        const samples = Array.from({length: MAX_BANDS}, (_, i) => MakeSample(undefined, {FILTER: `F${i}`}));
        const bands = bandsOf(samples, BandMode.Automatic, "FILTER");
        expect(new Set(bands.map(({color, shape}) => `${color} ${shape}`)).size).toBe(MAX_BANDS);
        const pairsOf = (some: typeof bands) => new Set(some.map(({color, shape}) => `${color} ${shape}`));
        const cow = bandsOf(
            [97, 145, 233, 343, 405, 671].map(frequency => MakeSample(frequency)),
            BandMode.Automatic,
            "FILTER"
        );
        expect(pairsOf(bands.slice(0, 6))).toEqual(pairsOf(cow));
    });

    test("use the filter of images without a frequency, beside those with one", () => {
        const [g, r, none] = [MakeSample(undefined, {FILTER: "ZTF_g"}), MakeSample(undefined, {FILTER: " ZTF_r "}), MakeSample()];
        expect(LabelsOf([none, r, g, MakeSample(1.4)])).toEqual(["1.4 GHz", "ZTF_g", "ZTF_r", "Unknown frequency"]);
        expect(bandsOf([r], BandMode.Automatic, "FILTER")[0]).toMatchObject({key: "value:ZTF_r", shape: PointShape.Square});
    });

    test("take the rest frequency only without a spectral axis", () => {
        // EC 53 with the JCMT has also a filter.
        const image = MakeSample(undefined, {FILTER: "850", RESTFRQ: "352700000000.0"});
        expect(frequencyOf(image)).toBeCloseTo(352.7);
        expect(LabelsOf([image])).toEqual(["353 GHz"]);
        expect(frequencyOf(MakeSample(undefined, {RESTFRQ: "352700000000.0"}, 3))).toBeUndefined();
        expect(frequencyOf(MakeSample(97.5, {RESTFRQ: "90500000000.0"}))).toBe(97.5);
        for (const value of ["", "0", "none"]) {
            expect(frequencyOf(MakeSample(undefined, {RESTFRQ: value}))).toBeUndefined();
        }
    });

    test("can be one, or follow a keyword", () => {
        const samples = [MakeSample(97, {TELESCOP: "ALMA"}), MakeSample(345, {TELESCOP: "SMA"}), MakeSample(97)];
        expect(bandsOf(samples, BandMode.None, "FILTER").map(({key}) => key)).toEqual(["all"]);
        expect(LabelsOf(samples, BandMode.Keyword, "telescop")).toEqual(["ALMA", "SMA", "No telescop"]);
    });

    test("are none without a measurement", () => {
        expect(bandsOf([], BandMode.Automatic, "FILTER")).toEqual([]);
    });
});
