import {readFileSync} from "node:fs";
import {Frame, initSync, Mapping} from "starlink-ast";

import * as AST from "./wrapper";

beforeAll(async () => {
    initSync(readFileSync("node_modules/starlink-ast/dist/wasm/ast_js_bg.wasm"));
});

test("parseDateToMJD accepts a real UTC leap second", () => {
    const leapSecondMjd = AST.parseDateToMJD("2016-12-31T23:59:60", "UTC");
    const followingMidnightMjd = AST.parseDateToMJD("2017-01-01T00:00:00", "UTC");

    expect(Number.isFinite(leapSecondMjd)).toBe(true);
    expect(leapSecondMjd).toEqual(followingMidnightMjd);
});

test("parseDateToMJD preserves fractional leap-second precision", () => {
    const leapSecondMjd = AST.parseDateToMJD("2016-12-31T23:59:60.25", "UTC");
    const projectedUtcMjd = AST.parseDateToMJD("2017-01-01T00:00:00.25", "UTC");

    expect(Number.isFinite(leapSecondMjd)).toBe(true);
    expect(Math.abs(leapSecondMjd - projectedUtcMjd) * 86400).toBeLessThan(1e-6);
});

test("parseDateToMJD rejects seconds 60 outside a real UTC leap second", () => {
    expect(Number.isNaN(AST.parseDateToMJD("2016-12-30T23:59:60", "UTC"))).toBe(true);
    expect(Number.isNaN(AST.parseDateToMJD("2016-12-31T23:59:60", "TAI"))).toBe(true);
});

test("createRestFrameMapping2D preserves the non-linear AWAV conversion", () => {
    const q = String.fromCharCode(39);
    const fitsChan = AST.emptyFitsChan();
    const cards = [
        "NAXIS   = 2",
        "NAXIS1  = 10",
        "NAXIS2  = 10",
        `CTYPE1  = ${q}LINEAR${q}`,
        `CTYPE2  = ${q}FREQ${q}`,
        `CUNIT1  = ${q}pix${q}`,
        `CUNIT2  = ${q}Hz${q}`,
        "CRPIX1  = 1",
        "CRPIX2  = 1",
        "CRVAL1  = 0",
        "CRVAL2  = 6.0E14",
        "CDELT1  = 1",
        "CDELT2  = 1.0E12"
    ];
    cards.forEach(card => AST.putFits(fitsChan, card));

    const frameSet = AST.getFrameFromFitsChan(fitsChan, false);
    AST.set(frameSet, "System(2)=AWAV,Unit(2)=nm");
    const spectralFrame = AST.getSpectralFrame(frameSet);
    const mapping = AST.createRestFrameMapping2D(spectralFrame, 2, 2);

    try {
        [500, 600, 1000].forEach(observedValue => {
            const observedFrequency = AST.transformSpectralPoint(spectralFrame, "FREQ", "Hz", null, observedValue);
            const expectedRestValue = AST.transformSpectralPoint(spectralFrame, "FREQ", "Hz", null, observedFrequency * 2, false);
            const actualRestValue = AST.transformPoint(mapping, 0, observedValue).y;
            expect(actualRestValue).toBeCloseTo(expectedRestValue, 10);
        });
    } finally {
        AST.deleteObject(mapping);
        AST.deleteObject(spectralFrame);
        AST.deleteObject(frameSet);
        AST.deleteObject(fitsChan);
    }
});

test("preserves valid spectral points when another point is invalid", () => {
    const q = String.fromCharCode(39);
    const fitsChan = AST.emptyFitsChan();
    const cards = [
        "NAXIS   = 2",
        "NAXIS1  = 10",
        "NAXIS2  = 10",
        `CTYPE1  = ${q}LINEAR${q}`,
        `CTYPE2  = ${q}FREQ${q}`,
        `CUNIT1  = ${q}pix${q}`,
        `CUNIT2  = ${q}Hz${q}`,
        "CRPIX1  = 1",
        "CRPIX2  = 1",
        "CRVAL1  = 0",
        "CRVAL2  = 1.42040575E9",
        "CDELT1  = 1",
        "CDELT2  = 1.0E6"
    ];
    cards.forEach(card => AST.putFits(fitsChan, card));

    const frameSet = AST.getFrameFromFitsChan(fitsChan, false);
    const spectralFrame = AST.getSpectralFrame(frameSet);

    try {
        const result = AST.transformSpectralPointArray(spectralFrame, "WAVE", "nm", null, [1.42040575e9, 0]);
        expect(Number.isFinite(result[0])).toBe(true);
        expect(Number.isNaN(result[1])).toBe(true);
    } finally {
        AST.deleteObject(spectralFrame);
        AST.deleteObject(frameSet);
        AST.deleteObject(fitsChan);
    }
});

describe("the sky system of a header without RADESYS", () => {
    const readSystem = extraCards => {
        const fitsChan = AST.emptyFitsChan();
        const cards = ["NAXIS   = 2", "NAXIS1  = 10", "NAXIS2  = 10", "CTYPE1  = 'RA---SIN'", "CTYPE2  = 'DEC--SIN'", "CRPIX1  = 5", "CRPIX2  = 5", "CRVAL1  = 150", "CRVAL2  = 2", "CDELT1  = -0.001", "CDELT2  = 0.001", ...extraCards];
        cards.forEach(card => AST.putFits(fitsChan, card));
        const frameSet = AST.getFrameFromFitsChan(fitsChan, true);
        try {
            return AST.getString(frameSet, "System");
        } finally {
            AST.deleteObject(frameSet);
            AST.deleteObject(fitsChan);
        }
    };

    test.each([
        ["no other keyword", [], "ICRS"],
        ["CROTA2", ["CROTA2  = 0"], "ICRS"],
        ["PC001001", ["PC001001= 1", "PC002002= 1"], "ICRS"],
        ["CROTA2 and EPOCH = 1950", ["CROTA2  = 0", "EPOCH   = 1950"], "FK4"],
        ["CROTA2 and EQUINOX = 1950", ["CROTA2  = 0", "EQUINOX = 1950"], "FK4"],
        ["CROTA2 and EQUINOX = 2000", ["CROTA2  = 0", "EQUINOX = 2000"], "FK5"]
    ])("is taken from the FITS standard with %s", (_name, extraCards, system) => {
        expect(readSystem(extraCards)).toBe(system);
    });
});

describe("the NaN arrays of a failed transform", () => {
    const values = new Float64Array([1, 2, 3]);
    const nans = new Float64Array(3).fill(NaN);

    test("are not made when the transform succeeds", () => {
        const mapping = {tran: inputs => inputs};
        const fill = rs.spyOn(Float64Array.prototype, "fill");
        try {
            expect(AST.transformPointArrays(mapping, values, values).x).toBe(values);
            expect(AST.transform3DPointArrays(mapping, values, values, values).z).toBe(values);
            expect(fill).not.toHaveBeenCalled();
        } finally {
            fill.mockRestore();
        }
    });

    test("are as long as the input", () => {
        const consoleError = rs.spyOn(console, "error").mockImplementation(() => {});
        const mapping = {
            tran: () => {
                throw new Error("failed");
            }
        };
        try {
            expect(AST.transformPointArrays(mapping, values, values)).toEqual({x: nans, y: nans});
            expect(AST.transform3DPointArrays(mapping, values, values, values)).toEqual({x: nans, y: nans, z: nans});
            expect(AST.getGeodesicPointArray(mapping, 2, {x: 0, y: 0}, {x: 1, y: 1})).toEqual(new Float64Array(4).fill(NaN));
            expect(AST.getAxisPointArray(mapping, 2, 1, 0, 0, 1)).toEqual(new Float64Array(4).fill(NaN));
            expect(AST.transformSpectralPointArray(mapping, null, null, null, values)).toEqual(nans);
        } finally {
            AST.clearLastErrorMessage();
            consoleError.mockRestore();
        }
    });
});

describe("precession of FK5 coordinates", () => {
    // Converts the reference position of an FK5 J2000 image, and gives degrees
    const convertFromFK5 = (ra, dec, settings) => {
        const fitsChan = AST.emptyFitsChan();
        const cards = [
            "NAXIS   = 2",
            "NAXIS1  = 10",
            "NAXIS2  = 10",
            "CTYPE1  = 'RA---TAN'",
            "CTYPE2  = 'DEC--TAN'",
            "CRPIX1  = 5",
            "CRPIX2  = 5",
            `CRVAL1  = ${ra}`,
            `CRVAL2  = ${dec}`,
            "CDELT1  = -0.001",
            "CDELT2  = 0.001",
            "RADESYS = 'FK5'",
            "EQUINOX = 2000.0"
        ];
        cards.forEach(card => AST.putFits(fitsChan, card));
        const frameSet = AST.getFrameFromFitsChan(fitsChan, true);
        try {
            AST.set(frameSet, settings);
            const {x, y} = AST.transformPoint(frameSet, 5, 5);
            return {x: (x * 180) / Math.PI, y: (y * 180) / Math.PI};
        } finally {
            AST.deleteObject(frameSet);
            AST.deleteObject(fitsChan);
        }
    };
    // The ICRS frame bias, which must not be included, is about 0.02 arcsec
    const tolerance = 0.0001 / 3600;

    test("agrees with astropy for the equinox B1950", () => {
        const {x, y} = convertFromFK5(150, 30, "System=FK5,Equinox=B1950");

        expect(Math.abs(x - 149.27788295834767)).toBeLessThan(tolerance);
        expect(Math.abs(y - 30.240212384590738)).toBeLessThan(tolerance);
    });

    test("keeps the J2000 equinox at the origin of ecliptic coordinates", () => {
        const {x, y} = convertFromFK5(0, 0, "System=ECLIPTIC,Equinox=J2000");

        expect(Math.abs(Math.sin((x * Math.PI) / 180))).toBeLessThan((tolerance * Math.PI) / 180);
        expect(Math.abs(y)).toBeLessThan(tolerance);
    });
});

describe("setSpectralEpoch", () => {
    // The header of small_perplanebeam.fits, without DATE-OBS
    const cards = [
        "NAXIS   = 3",
        "NAXIS1  = 20",
        "NAXIS2  = 21",
        "NAXIS3  = 11",
        "EQUINOX = 2000",
        "RADESYS = 'FK5'",
        "CTYPE1  = 'RA---SIN'",
        "CRVAL1  = 247.7290884357",
        "CDELT1  = -2.166666666667E-04",
        "CRPIX1  = 133",
        "CUNIT1  = 'deg'",
        "CTYPE2  = 'DEC--SIN'",
        "CRVAL2  = -48.72689444444",
        "CDELT2  = 2.166666666667E-04",
        "CRPIX2  = 118",
        "CUNIT2  = 'deg'",
        "CTYPE3  = 'FREQ'",
        "CRVAL3  = 9.073634849111E+10",
        "CDELT3  = -3.051757812243E+04",
        "CRPIX3  = 1",
        "CUNIT3  = 'Hz'",
        "RESTFRQ = 9.167776999990E+10",
        "SPECSYS = 'TOPOCENT'",
        "OBSGEO-X= 2.225061873184E+06",
        "OBSGEO-Y= -5.440061952280E+06",
        "OBSGEO-Z= -2.481682085791E+06"
    ];
    const obsMjd = 55833.785145;
    const readFrameSet = (extraCards = []) => {
        const fitsChan = AST.emptyFitsChan();
        [...cards, ...extraCards].forEach(card => AST.putFits(fitsChan, card));
        const frameSet = AST.getFrameFromFitsChan(fitsChan, true);
        AST.deleteObject(fitsChan);
        return frameSet;
    };
    const lsrkVelocity = frameSet => {
        const spectralFrame = AST.getSpectralFrame(frameSet);
        const velocity = AST.transformSpectralPoint(spectralFrame, "VRAD", "km/s", "LSRK", 9.073634849111e10);
        AST.deleteObject(spectralFrame);
        return velocity;
    };

    test("gives the LSRK velocity at the time of the observation", () => {
        const frameSet = readFrameSet();
        AST.setSpectralEpoch(frameSet, obsMjd);

        // astropy and casacore give 3057.40 km/s
        expect(Math.abs(lsrkVelocity(frameSet) - 3057.4)).toBeLessThan(0.02);
        AST.deleteObject(frameSet);
    });

    test("does not change the sky coordinates and the native spectral values", () => {
        const expected = readFrameSet();
        const actual = readFrameSet();
        AST.setSpectralEpoch(actual, obsMjd);

        expect(AST.transform3DPoint(actual, 5, 7, 3, true)).toEqual(AST.transform3DPoint(expected, 5, 7, 3, true));
        expect(AST.getString(actual, "Epoch(1)")).toEqual(AST.getString(expected, "Epoch(1)"));
        AST.set(actual, "System(1)=GALACTIC");
        AST.set(expected, "System(1)=GALACTIC");
        expect(AST.transform3DPoint(actual, 5, 7, 3, true)).toEqual(AST.transform3DPoint(expected, 5, 7, 3, true));
        AST.deleteObject(expected);
        AST.deleteObject(actual);
    });

    test("keeps the epoch that comes from the header", () => {
        const expected = readFrameSet([`MJD-OBS = ${obsMjd}`]);
        const actual = readFrameSet([`MJD-OBS = ${obsMjd}`]);
        AST.setSpectralEpoch(actual, obsMjd + 180);

        expect(Math.abs(lsrkVelocity(expected) - 3057.4)).toBeLessThan(0.02);
        expect(lsrkVelocity(actual)).toBe(lsrkVelocity(expected));
        AST.deleteObject(expected);
        AST.deleteObject(actual);
    });
});

test("createTransformedFrameset releases its intermediate objects", () => {
    const frameSet = AST.initDummyFrame();
    const freeMapping = rs.spyOn(Mapping.prototype, "free");
    const freeFrame = rs.spyOn(Frame.prototype, "free");
    AST.deleteObject(AST.createTransformedFrameset(frameSet, 1, 2, 0.5, 3, 4, 2, 2));
    expect(freeMapping).toHaveBeenCalledTimes(6);
    expect(freeFrame).toHaveBeenCalledTimes(2);

    // The result keeps working after the release: a shift by (1, 2) of the pixel coordinates.
    const shifted = AST.createTransformedFrameset(frameSet, 1, 2, 0, 0, 0, 1, 1);
    const expected = AST.transformPoint(frameSet, 10, 20);
    const actual = AST.transformPoint(shifted, 10, 20);
    expect(Number.isFinite(actual.x) && Number.isFinite(actual.y)).toBe(true);
    expect(actual).not.toEqual(expected);
    AST.deleteObject(shifted);
});

describe("plot line drawing", () => {
    const quote = String.fromCharCode(39);

    // Plots an overlay with the given line width, and returns the points of each path that was stroked.
    const recordPaths = lineWidth => {
        const paths = [];
        const context = {
            beginPath: () => paths.push([]),
            moveTo: (x, y) => paths[paths.length - 1].push({x, y}),
            lineTo: (x, y) => paths[paths.length - 1].push({x, y}),
            measureText: text => ({width: text.length * 8})
        };
        ["stroke", "save", "restore", "translate", "scale", "rotate", "fillText", "clearRect"].forEach(method => (context[method] = () => {}));
        const canvas = {width: 700, height: 600, getContext: () => context};
        context.canvas = canvas;

        const fitsChan = AST.emptyFitsChan();
        [
            "NAXIS   = 2",
            "NAXIS1  = 400",
            "NAXIS2  = 400",
            `CTYPE1  = ${quote}RA---SIN${quote}`,
            `CTYPE2  = ${quote}DEC--SIN${quote}`,
            `CUNIT1  = ${quote}deg${quote}`,
            `CUNIT2  = ${quote}deg${quote}`,
            "CRPIX1  = 200",
            "CRPIX2  = 200",
            "CRVAL1  = 246.0",
            "CRVAL2  = -24.0",
            "CDELT1  = -0.0003",
            "CDELT2  = 0.0003"
        ].forEach(card => AST.putFits(fitsChan, card));
        const frameSet = AST.getFrameFromFitsChan(fitsChan, false);

        try {
            AST.setCanvas(canvas);
            AST.plot(frameSet, 0.5, 400.5, 0.5, 332.5, 700, 600, 65, 20, 33, 57, `Grid=0, Labelling=Exterior, Border=1, DrawAxes=0, Width(Border)=${lineWidth}, Width(Ticks)=${lineWidth}`);
        } finally {
            AST.deleteObject(frameSet);
            AST.deleteObject(fitsChan);
        }
        return paths;
    };

    const isPixelCenter = ({x, y}) => x % 1 === 0.5 && y % 1 === 0.5;

    test("starts single-pixel lines at a pixel center, so that ticks do not cross the border", () => {
        const paths = recordPaths(1);

        expect(paths.length).toBeGreaterThan(50);
        expect(paths.filter(path => !path.every(isPixelCenter))).toEqual([]);
    });

    test("does not round the coordinates of thicker lines", () => {
        const points = recordPaths(2).flat();

        expect(points.length).toBeGreaterThan(100);
        expect(points.some(point => !isPixelCenter(point))).toBe(true);
    });
});

test("draws one percent sign for the four in the title and labels of an overlay", () => {
    const texts = [];
    const context = {measureText: text => ({width: text.length * 8}), fillText: text => texts.push(text)};
    ["beginPath", "moveTo", "lineTo", "stroke", "save", "restore", "translate", "scale", "rotate", "clearRect"].forEach(method => (context[method] = () => {}));
    const canvas = {width: 700, height: 600, getContext: () => context};
    context.canvas = canvas;
    const frameSet = AST.initDummyFrame();

    try {
        AST.setCanvas(canvas);
        AST.plot(frameSet, 0.5, 400.5, 0.5, 400.5, 700, 600, 65, 20, 33, 57, 'DrawTitle=1, Title="a50%%%%+b", Label(1)="c50%%%%+d"');

        // AST draws the sign as a text of its own. A single "%+" would be an escape sequence, and not be drawn.
        const drawn = texts.join("");
        expect(drawn).toContain("a50%+b");
        expect(drawn).toContain("c50%+d");
    } finally {
        AST.deleteObject(frameSet);
    }
});

test("draws the axis numbers of an image with SIP distortion", () => {
    const quote = String.fromCharCode(39);
    const texts = [];
    const context = {measureText: text => ({width: text.length * 8}), fillText: text => texts.push(text)};
    ["beginPath", "moveTo", "lineTo", "stroke", "save", "restore", "translate", "scale", "rotate", "clearRect"].forEach(method => (context[method] = () => {}));
    const canvas = {width: 700, height: 600, getContext: () => context};
    context.canvas = canvas;

    // All the terms up to order 5. They move the corners of the image by up to about 40 pixels.
    const distortion = [];
    for (let i = 0; i <= 5; i++) {
        for (let j = 0; i + j <= 5; j++) {
            if (i + j >= 2) {
                const value = (0.01 / Math.pow(2048, i + j - 1)).toExponential(6).toUpperCase();
                distortion.push(`A_${i}_${j}   = ${value}`, `B_${i}_${j}   = ${value}`);
            }
        }
    }

    // The header has no inverse distortion, so AST starts its inverse from the linear terms of the distortion.
    const fitsChan = AST.emptyFitsChan();
    [
        "NAXIS   = 2",
        "NAXIS1  = 2048",
        "NAXIS2  = 2048",
        `CTYPE1  = ${quote}RA---TAN-SIP${quote}`,
        `CTYPE2  = ${quote}DEC--TAN-SIP${quote}`,
        `CUNIT1  = ${quote}deg${quote}`,
        `CUNIT2  = ${quote}deg${quote}`,
        "CRPIX1  = 1024",
        "CRPIX2  = 1024",
        "CRVAL1  = 180.0",
        "CRVAL2  = -30.0",
        "CD1_1   = -1.7E-5",
        "CD1_2   = 1.7E-6",
        "CD2_1   = 1.7E-6",
        "CD2_2   = 1.7E-5",
        "A_ORDER = 5",
        "B_ORDER = 5",
        ...distortion
    ].forEach(card => AST.putFits(fitsChan, card));
    const frameSet = AST.getFrameFromFitsChan(fitsChan, false);

    try {
        AST.clearLastErrorMessage();
        AST.setCanvas(canvas);
        const status = AST.plot(frameSet, 0.5, 2048.5, 0.5, 2048.5, 700, 600, 65, 20, 33, 57, "Grid=1, Labelling=Exterior, Border=1");

        expect(AST.getLastErrorMessage()).toBe("");
        expect(status).toBe(0);
        expect(texts.length).toBeGreaterThan(5);
    } finally {
        AST.clearLastErrorMessage();
        AST.deleteObject(frameSet);
        AST.deleteObject(fitsChan);
    }
});
