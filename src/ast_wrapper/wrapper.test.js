import {Frame, Mapping, toNative} from "starlink-ast";

import {withoutHour24} from "./midnight";
import {loadAst, readCards} from "./readCards.testUtils";
import * as AST from "./wrapper";

beforeAll(loadAst);

test("parseDateToMJD accepts a real UTC leap second", () => {
    const leapSecondMjd = AST.parseDateToMJD("2016-12-31T23:59:60", "UTC");
    const followingMidnightMjd = AST.parseDateToMJD("2017-01-01T00:00:00", "UTC");

    expect(Number.isFinite(leapSecondMjd)).toBe(true);
    expect(leapSecondMjd).toEqual(followingMidnightMjd);
});

test.each([
    ["2026-12-31T00:00:00", 0, "2026-12-31T00:00:00"],
    ["2027-01-01T00:00:00", 3, "2027-01-01T00:00:00.000"],
    ["2028-02-29T00:00:00", 0, "2028-02-29T00:00:00"],
    // The day before has a leap second.
    ["2017-01-01T00:00:00", 0, "2017-01-01T00:00:00"]
])("a time just before %s is not at the hour 24 of the day before", (midnight, digits, expected) => {
    const mjd = AST.parseDateToMJD(midnight, "UTC") - 1e-10;
    expect(AST.formatMJDToDate(mjd, "UTC", digits)).toBe(expected);
    const frame = Frame.time(`System=MJD,TimeScale=UTC,Format(1)=iso.${digits}`);
    // This shows that the package still needs the correction.
    expect(frame.format(1, mjd)).toContain("24:00:00");
    expect(AST.format(frame, 1, mjd)).toBe(expected.replace("T", " "));
    frame.free?.();
});

test("only complete dates at the hour 24 are changed", () => {
    expect(["24:00:00", "2026-12-30T24:00:01", "a 2026-12-30T24:00:00.fits", "2026-12-30T23:59:59", ""].map(withoutHour24)).toEqual(["24:00:00", "2026-12-30T24:00:01", "a 2026-12-30T24:00:00.fits", "2026-12-30T23:59:59", ""]);
    expect(withoutHour24("  99-12-31 24:00:00.00")).toBe("  100-01-01 00:00:00.00");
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
    const frameSet = readCards(cards);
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
    }
});

test("preserves valid spectral points when another point is invalid", () => {
    const q = String.fromCharCode(39);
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
    const frameSet = readCards(cards);
    const spectralFrame = AST.getSpectralFrame(frameSet);

    try {
        const result = AST.transformSpectralPointArray(spectralFrame, "WAVE", "nm", null, [1.42040575e9, 0]);
        expect(Number.isFinite(result[0])).toBe(true);
        expect(Number.isNaN(result[1])).toBe(true);
    } finally {
        AST.deleteObject(spectralFrame);
        AST.deleteObject(frameSet);
    }
});

describe("readFrameSet", () => {
    const sky = ["CTYPE1  = 'RA---SIN'", "CTYPE2  = 'DEC--SIN'", "CRPIX1  = 5", "CRPIX2  = 7", "CRVAL1  = 150", "CRVAL2  = 2", "CDELT1  = -0.001", "CDELT2  = 0.001"];
    const makeText = cards => {
        const frameSet = readCards(cards);
        const text = toNative(frameSet);
        frameSet.free();
        return text;
    };
    const radians = degrees => (degrees * Math.PI) / 180;
    // The Stokes axis is between those of the sky and the frequency
    const cube = () => ["NAXIS   = 4", ...sky, "CTYPE3  = 'STOKES'", "CRPIX3  = 1", "CRVAL3  = 1", "CDELT3  = 1", "CTYPE4  = 'FREQ'", "CRPIX4  = 1", "CRVAL4  = 1.0E9", "CDELT4  = 1.0E6", "CUNIT4  = 'Hz'"];

    test("counts the pixels from 0", () => {
        const frameSet = AST.readFrameSet(makeText(["NAXIS   = 2", ...sky]), [1, 2]);
        const point = AST.transformPoint(frameSet, 4, 6);
        expect(point.x).toBeCloseTo(radians(150), 12);
        expect(point.y).toBeCloseTo(radians(2), 12);
        expect(AST.getString(frameSet, "Nframe")).toBe("2");
        expect(AST.getString(frameSet, "Current")).toBe("2");
        AST.deleteObject(frameSet);
    });

    test("leaves out the Stokes axis, and gives the other axes in their order", () => {
        const frameSet = AST.readFrameSet(makeText(cube()), [1, 2, 4]);
        const point = AST.transform3DPoint(frameSet, 4, 6, 10);
        expect(point.x).toBeCloseTo(radians(150), 12);
        expect(point.z).toBeCloseTo(1.01e9, 0);
        const pixel = AST.transform3DPoint(frameSet, point.x, point.y, point.z, false);
        [4, 6, 10].forEach((value, i) => expect(Object.values(pixel)[i]).toBeCloseTo(value, 6));
        AST.deleteObject(frameSet);
    });

    test("leaves out the spectral axis too", () => {
        const frameSet = AST.readFrameSet(makeText(cube()), [1, 2]);
        expect(AST.transformPoint(frameSet, 4, 6).y).toBeCloseTo(radians(2), 12);
        expect(AST.getString(frameSet, "Domain")).toBe("SKY");
        AST.deleteObject(frameSet);
    });

    test("tells the system of the sky axes of a cube with the spectral axis in the image", () => {
        const swapped = ["NAXIS   = 3", "CTYPE1  = 'RA---SIN'", "CRPIX1  = 5", "CRVAL1  = 150", "CDELT1  = -0.001", "CTYPE2  = 'FREQ'", "CRPIX2  = 1", "CRVAL2  = 1.0E9", "CDELT2  = 1.0E6", "CUNIT2  = 'Hz'"];
        const frameSet = AST.readFrameSet(makeText([...swapped, "CTYPE3  = 'DEC--SIN'", "CRPIX3  = 7", "CRVAL3  = 2", "CDELT3  = 0.001", "RADESYS = 'FK5'", "EQUINOX = 2000.0"]), [1, 2, 3]);
        expect(AST.getString(frameSet, "System(1)")).toBe("FK5");
        expect(AST.getString(frameSet, "Equinox(1)")).toBe("2000.0");
        expect(AST.getString(frameSet, "Epoch(1)")).toBe("2000.0");
        AST.deleteObject(frameSet);
    });

    test("reads the sky axes that depend on each other when one of them is skipped", () => {
        const frameSet = AST.readFrameSet(makeText(cube()), [1, 4]);
        expect(AST.transformPoint(frameSet, 4, 10).y).toBeCloseTo(1.01e9, 0);
        AST.deleteObject(frameSet);
    });

    test("reads the axes in any order, and converts them back", () => {
        const text = makeText(cube());
        // A sky axis alone cannot be converted back
        for (const [axes, pixels, world, isInvertible] of [
            [[4, 1], [10, 4], [1.01e9, radians(150)], false],
            [[2, 1], [6, 4], [radians(2), radians(150)], true],
            [[4, 3], [10, 2], [1.01e9, 3], true]
        ]) {
            const frameSet = AST.readFrameSet(text, axes);
            const point = AST.transformPoint(frameSet, ...pixels);
            expect(point.x / world[0]).toBeCloseTo(1, 9);
            expect(point.y / world[1]).toBeCloseTo(1, 9);
            const back = AST.transformPoint(frameSet, point.x, point.y, false);
            if (isInvertible) {
                expect(back.x).toBeCloseTo(pixels[0], 6);
                expect(back.y).toBeCloseTo(pixels[1], 6);
            }
            AST.deleteObject(frameSet);
        }
    });

    test("reads two axes that are not both on the sky, each from its own pixel, and converts them back", () => {
        const text = makeText(["NAXIS   = 4", ...sky, "CTYPE3  = 'FREQ'", "CRPIX3  = 1", "CRVAL3  = 1.0E9", "CDELT3  = 1.0E6", "CUNIT3  = 'Hz'", "CTYPE4  = 'TIME'", "CRPIX4  = 1", "CRVAL4  = 100", "CDELT4  = 10", "CUNIT4  = 's'"]);
        const read = (axes, otherPixels) => AST.readPlaneFrameSet(text, axes, [50, 50], otherPixels);
        const waterfall = read([3, 4]);
        expect(AST.transformPoint(waterfall, 5, 2)).toEqual({x: 1.005e9, y: 120});
        expect(AST.transformPoint(waterfall, 1.005e9, 120, false)).toEqual({x: 5, y: 2});
        expect(["Label(1)", "Label(2)", "Unit(2)"].map(name => AST.getString(waterfall, name))).toEqual(["Frequency", "TIME", "s"]);
        AST.deleteObject(waterfall);

        // With the date at its zero, the time axis has dates
        const dated = AST.readPlaneFrameSet(text, [4, 3], [50, 50], new Map(), [{zeroMjd: 59000, unit: "s", digits: 0}, undefined]);
        expect(AST.transformPoint(dated, 2, 5)).toEqual({x: 120, y: 1.005e9});
        expect(AST.transformPoint(dated, 120, 1.005e9, false)).toEqual({x: 2, y: 5});
        expect(AST.getFormattedCoordinates(dated, 120, 1.005e9, "", true).x).toBe("2020-05-31 00:02:00");
        expect(["Label(1)", "Label(2)"].map(name => AST.getString(dated, name))).toEqual(["Time (UTC)", "Frequency"]);
        AST.deleteObject(dated);

        // The right ascension at the pixel depends on the declination that is chosen.
        const [near, far] = [1, 40].map(pixel => {
            const plane = read([1, 3], new Map([[2, pixel]]));
            const point = AST.transformPoint(plane, 20, 5);
            const pixels = AST.transformPoint(plane, point.x, point.y, false);
            expect([pixels.x, pixels.y].map(Math.round)).toEqual([20, 5]);
            expect(point.y).toBe(1.005e9);
            AST.deleteObject(plane);
            return point.x;
        });
        expect(near).toBeCloseTo(radians(150 - 0.016), 5);
        expect(near).not.toBe(far);
        expect(read([3, 9])).toBeNull();
    });

    test.each([
        ["a whole circle", 360, 181, 120, -1],
        ["a whole circle of right ascensions", 360, 181, 120, -1, ["RA--", "DEC-"]],
        ["a whole circle to the other side", 360, 181, 120, 1],
        ["the part around the longitude 0", 40, 20, 0, -1],
        ["the part around the longitude 180", 40, 20, 180, 1]
    ])("converts the longitudes of %s back to pixels", (_, length, referencePixel, referenceValue, step, [longitude, latitude] = ["GLON", "GLAT"]) => {
        const text = makeText([
            "NAXIS   = 3",
            `CTYPE1  = '${longitude}-CAR'`,
            `CRPIX1  = ${referencePixel}`,
            `CRVAL1  = ${referenceValue}`,
            `CDELT1  = ${step}`,
            `CTYPE2  = '${latitude}-CAR'`,
            "CRPIX2  = 1",
            "CRVAL2  = 0",
            "CDELT2  = 1",
            "CTYPE3  = 'FREQ'",
            "CRPIX3  = 1",
            "CRVAL3  = 1.0E9",
            "CDELT3  = 1.0E6",
            "CUNIT3  = 'Hz'"
        ]);
        const plane = AST.readPlaneFrameSet(text, [1, 3], [length, 5]);
        // The first pixel of a whole circle has no position in AST, and the one beside it is at the end of the table.
        for (let pixel = 2; pixel < length - 1; pixel++) {
            const point = AST.transformPoint(plane, pixel, 2);
            const expected = referenceValue + (pixel + 1 - referencePixel) * step;
            // The same direction, also after whole turns
            expect(Math.cos(point.x - radians(expected))).toBeCloseTo(1, 9);
            const back = AST.transformPoint(plane, point.x, point.y, false);
            expect(back.x).toBeCloseTo(pixel, 6);
            expect(back.y).toBeCloseTo(2, 6);
        }
        AST.deleteObject(plane);
    });

    test("takes the pixels of the other axes, which matter only if the axes depend on them", () => {
        const turned = [
            "NAXIS   = 3",
            "CTYPE1  = 'XOFFSET'",
            "CTYPE2  = 'YOFFSET'",
            "CTYPE3  = 'TIME'",
            "CRPIX1  = 1",
            "CRPIX2  = 1",
            "CRPIX3  = 1",
            "CRVAL1  = 0",
            "CRVAL2  = 0",
            "CRVAL3  = 0",
            "CDELT1  = 1",
            "CDELT2  = 1",
            "CDELT3  = 1",
            "PC1_3   = 5"
        ];
        const text = makeText(turned);
        const xAt = pixel => {
            const frameSet = AST.readFrameSet(text, [1, 2], new Map([[3, pixel]]));
            const {x} = AST.transformPoint(frameSet, 2, 0);
            AST.deleteObject(frameSet);
            return x;
        };
        expect([xAt(1), xAt(4)]).toEqual([2, 17]);
        expect(AST.dependsOnAxes(text, [3])).toBe(true);
        expect(AST.dependsOnAxes(text, [2])).toBe(false);
        expect(AST.dependsOnAxes(makeText(cube()), [3])).toBe(false);
        expect(AST.dependsOnAxes(makeText(cube()), [])).toBe(false);
    });

    test("gives null without coordinates, and without sky coordinates if only these are asked for", () => {
        const linear = makeText(["NAXIS   = 2", "CTYPE1  = 'UU'", "CTYPE2  = 'VV'", "CRPIX1  = 1", "CRPIX2  = 1", "CRVAL1  = 0", "CRVAL2  = 0", "CDELT1  = 2", "CDELT2  = 2"]);
        expect(AST.readFrameSet("", [1, 2])).toBeNull();
        expect(AST.readFrameSet(undefined, [1, 2])).toBeNull();
        expect(AST.readFrameSet(linear, [1, 2], undefined, true)).toBeNull();
        const frameSet = AST.readFrameSet(linear, [1, 2]);
        expect(AST.transformPoint(frameSet, 3, 4)).toEqual({x: 6, y: 8});
        AST.deleteObject(frameSet);
    });

    test("gives null for a text that AST cannot read", () => {
        const consoleError = rs.spyOn(console, "error").mockImplementation(() => {});
        expect(AST.readFrameSet("Begin Nothing", [1, 2])).toBeNull();
        expect(consoleError).toHaveBeenCalledTimes(1);
        consoleError.mockRestore();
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

        const frameSet = readCards([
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
        ]);

        try {
            AST.setCanvas(canvas);
            AST.plot(frameSet, 0.5, 400.5, 0.5, 332.5, 700, 600, 65, 20, 33, 57, `Grid=0, Labelling=Exterior, Border=1, DrawAxes=0, Width(Border)=${lineWidth}, Width(Ticks)=${lineWidth}`);
        } finally {
            AST.deleteObject(frameSet);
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
