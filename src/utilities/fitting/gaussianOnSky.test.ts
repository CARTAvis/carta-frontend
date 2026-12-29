import {gaussianOnSky} from "./gaussianOnSky";

const NO_ERRORS = {fwhm: {x: 0, y: 0}, pa: 0};

describe("gaussianOnSky", () => {
    test("only scales a Gaussian of square pixels", () => {
        const errors = {fwhm: {x: 0.2, y: 0.4}, pa: 3};
        expect(gaussianOnSky({fwhm: {x: 10, y: 4}, pa: 126.9}, errors, {x: 0.5, y: 0.5})).toEqual({
            values: {fwhm: {x: 5, y: 2}, pa: 126.9},
            errors: {fwhm: {x: 0.1, y: 0.2}, pa: 3}
        });
    });

    // From the eigenvalues of the covariance matrix, with numpy
    test("gives the shape of a tilted Gaussian of pixels that are not square", () => {
        const {values} = gaussianOnSky({fwhm: {x: 13.725, y: 6.826}, pa: 126.87}, NO_ERRORS, {x: 0.36, y: 0.72});
        expect(values.fwhm.x).toBeCloseTo(7.635, 3);
        expect(values.fwhm.y).toBeCloseTo(3.18, 3);
        expect(values.pa).toBeCloseTo(156.4, 0);
    });

    test.each([0, 45, 90, 126.9, 180, -30, 359])("keeps the area at the angle %s, and is the same after half a turn", pa => {
        const shape = {fwhm: {x: 9, y: 4}, pa};
        const {fwhm} = gaussianOnSky(shape, NO_ERRORS, {x: 1, y: 3}).values;
        expect(fwhm.x * fwhm.y).toBeCloseTo(9 * 4 * 3);
        const turned = gaussianOnSky({...shape, pa: pa + 180}, NO_ERRORS, {x: 1, y: 3}).values;
        expect(turned.fwhm.x).toBeCloseTo(fwhm.x);
        expect(turned.fwhm.y).toBeCloseTo(fwhm.y);
    });

    test("scales each axis alone when it is along x or y", () => {
        const errors = {fwhm: {x: 0.1, y: 0.1}, pa: 0};
        const upright = gaussianOnSky({fwhm: {x: 10, y: 4}, pa: 0}, errors, {x: 1, y: 2});
        expect(upright.values.fwhm).toEqual({x: expect.closeTo(20), y: expect.closeTo(4)});
        expect(upright.values.pa).toBeCloseTo(0);
        expect(upright.errors.fwhm).toEqual({x: expect.closeTo(0.2), y: expect.closeTo(0.1)});
        expect(gaussianOnSky({fwhm: {x: 10, y: 4}, pa: 90}, errors, {x: 1, y: 2}).values).toEqual({fwhm: {x: expect.closeTo(10), y: expect.closeTo(8)}, pa: expect.closeTo(90)});
    });

    test("keeps the order of the axes also when the second one is longer", () => {
        const {values} = gaussianOnSky({fwhm: {x: 4, y: 10}, pa: 20}, NO_ERRORS, {x: 1, y: 1.0001});
        expect(values.fwhm.x).toBeCloseTo(4, 2);
        expect(values.fwhm.y).toBeCloseTo(10, 2);
        expect(values.pa).toBeCloseTo(20, 1);
    });
});
