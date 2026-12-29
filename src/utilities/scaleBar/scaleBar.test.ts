import {DistanceUnit, ScaleBarUnit} from "enums";

import {arcsecToScaleBarLength, distanceToParsec, formatScaleBarLabel, getAutoScaleBarLength, roundScaleBarLength, scaleBarLengthToArcsec} from "./scaleBar";

describe("scale bar lengths", () => {
    test("converts angular lengths to arcsec", () => {
        expect(scaleBarLengthToArcsec(500, ScaleBarUnit.Milliarcsec)).toBeCloseTo(0.5);
        expect(scaleBarLengthToArcsec(2, ScaleBarUnit.Arcmin)).toBe(120);
        expect(scaleBarLengthToArcsec(1, ScaleBarUnit.Degree)).toBe(3600);
    });

    test("converts physical lengths with the distance: 1 au at 1 pc spans 1 arcsec", () => {
        expect(scaleBarLengthToArcsec(100, ScaleBarUnit.AU, 100)).toBeCloseTo(1);
        expect(scaleBarLengthToArcsec(1, ScaleBarUnit.Parsec, 1e6)).toBeCloseTo(0.206265, 6);
        expect(scaleBarLengthToArcsec(1, ScaleBarUnit.Kiloparsec, 1e6)).toBeCloseTo(206.265, 3);
    });

    test("returns NaN for a physical length without a distance, or for a length that is not positive", () => {
        expect(scaleBarLengthToArcsec(100, ScaleBarUnit.AU)).toBeNaN();
        expect(scaleBarLengthToArcsec(100, ScaleBarUnit.AU, 0)).toBeNaN();
        expect(scaleBarLengthToArcsec(0, ScaleBarUnit.Arcsec)).toBeNaN();
        expect(scaleBarLengthToArcsec(-1, ScaleBarUnit.Arcsec)).toBeNaN();
    });

    test("converts arcsec back to a length", () => {
        expect(arcsecToScaleBarLength(90, ScaleBarUnit.Arcmin)).toBe(1.5);
        expect(arcsecToScaleBarLength(2, ScaleBarUnit.AU, 140)).toBeCloseTo(280);
    });

    test("converts a distance to parsecs", () => {
        expect(distanceToParsec(140, DistanceUnit.Parsec)).toBe(140);
        expect(distanceToParsec(8.5, DistanceUnit.Kiloparsec)).toBe(8500);
        expect(distanceToParsec(16.5, DistanceUnit.Megaparsec)).toBe(16.5e6);
        expect(distanceToParsec(undefined, DistanceUnit.Parsec)).toBeUndefined();
        expect(distanceToParsec(0, DistanceUnit.Parsec)).toBeUndefined();
        expect(distanceToParsec(NaN, DistanceUnit.Parsec)).toBeUndefined();
    });
});

describe("roundScaleBarLength", () => {
    test.each([
        [1, 1],
        [1.9, 1],
        [2, 2],
        [4.99, 2],
        [5, 5],
        [9.9, 5],
        [37, 20],
        [0.3, 0.2],
        [0.07, 0.05],
        [1234, 1000]
    ])("rounds %f down to %f", (value, expected) => {
        expect(roundScaleBarLength(value)).toBe(expected);
    });

    test("returns NaN for a value that is not positive", () => {
        expect(roundScaleBarLength(0)).toBeNaN();
        expect(roundScaleBarLength(-1)).toBeNaN();
        expect(roundScaleBarLength(Infinity)).toBeNaN();
    });
});

describe("getAutoScaleBarLength", () => {
    test("picks the largest angular unit in which the length is at least 1", () => {
        expect(getAutoScaleBarLength(0.37, ScaleBarUnit.Arcsec)).toEqual({length: 200, unit: ScaleBarUnit.Milliarcsec});
        expect(getAutoScaleBarLength(3.7, ScaleBarUnit.Arcsec)).toEqual({length: 2, unit: ScaleBarUnit.Arcsec});
        expect(getAutoScaleBarLength(370, ScaleBarUnit.Arcsec)).toEqual({length: 5, unit: ScaleBarUnit.Arcmin});
        expect(getAutoScaleBarLength(9000, ScaleBarUnit.Milliarcsec)).toEqual({length: 2, unit: ScaleBarUnit.Degree});
    });

    test("uses the smallest unit when the length is below 1 in every unit", () => {
        expect(getAutoScaleBarLength(0.00037, ScaleBarUnit.Degree)).toEqual({length: 0.2, unit: ScaleBarUnit.Milliarcsec});
    });

    test("picks a physical unit for a physical preferred unit", () => {
        // 1 arcsec at 140 pc is 140 au
        expect(getAutoScaleBarLength(1, ScaleBarUnit.AU, 140)).toEqual({length: 100, unit: ScaleBarUnit.AU});
        // 10 arcmin at 8.5 kpc is about 24.7 pc
        expect(getAutoScaleBarLength(600, ScaleBarUnit.Kiloparsec, 8500)).toEqual({length: 20, unit: ScaleBarUnit.Parsec});
    });

    test("returns undefined without a distance for a physical unit, or for an angle that is not positive", () => {
        expect(getAutoScaleBarLength(1, ScaleBarUnit.AU)).toBeUndefined();
        expect(getAutoScaleBarLength(0, ScaleBarUnit.Arcsec)).toBeUndefined();
    });
});

describe("formatScaleBarLabel", () => {
    test.each([
        [1, ScaleBarUnit.Arcsec, '1"'],
        [5, ScaleBarUnit.Arcmin, "5'"],
        [2, ScaleBarUnit.Degree, "2°"],
        [200, ScaleBarUnit.Milliarcsec, "200 mas"],
        [100, ScaleBarUnit.AU, "100 au"],
        [0.5, ScaleBarUnit.Parsec, "0.5 pc"],
        [0.1 + 0.2, ScaleBarUnit.Kiloparsec, "0.3 kpc"]
    ])("formats %f %s as %s", (length, unit, expected) => {
        expect(formatScaleBarLabel(length, unit)).toBe(expected);
    });
});
