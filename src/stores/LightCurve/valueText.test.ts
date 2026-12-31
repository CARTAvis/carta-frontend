import {displayUnitOf, formatEta, formatMean, formatMeasured, formatScatter} from "./valueText";

test("values in Jy are written in mJy or µJy if all of them are small", () => {
    expect(displayUnitOf("Jy", [0.2, 1.5])).toEqual({unit: "Jy", factor: 1});
    expect(displayUnitOf("Jy", [0.0002, 0.09])).toEqual({unit: "mJy", factor: 1e3});
    expect(displayUnitOf("Jy", [2e-5, -9e-4])).toEqual({unit: "µJy", factor: 1e6});
    expect(displayUnitOf("Jy/beam", [0.09])).toEqual({unit: "mJy/beam", factor: 1e3});
    for (const unit of ["K", "electron/s", "", "Jyx"]) {
        expect(displayUnitOf(unit, [0.09])).toEqual({unit, factor: 1});
    }
    expect(displayUnitOf("Jy", [])).toEqual({unit: "Jy", factor: 1});
});

test("the mean, the scatter and η are short", () => {
    expect([0.8421, 43.64, 24707.3, 6.049, -0.0123, 0].map(formatMean)).toEqual(["0.842", "43.6", "24707", "6.05", "-0.0123", "0"]);
    expect([0.841, 0.152, 1.08, 0.0042].map(formatScatter)).toEqual(["84%", "15%", "108%", "0.4%"]);
    expect([0.98, 4.62, 9.97, 101.6, 9999, 27120, 268000].map(formatEta)).toEqual(["1.0", "4.6", "10", "102", "9999", "2.7 × 10⁴", "2.7 × 10⁵"]);
});

test("a value ends where its error does", () => {
    expect(formatMeasured(38.7321, 0.0921)).toBe("38.732 ± 0.092");
    expect(formatMeasured(0.96, 0.19)).toBe("0.96 ± 0.19");
    expect(formatMeasured(1.23456, undefined)).toBe("1.235");
});
