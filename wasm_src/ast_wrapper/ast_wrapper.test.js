const AST = require("./build/index.js");

beforeAll(async () => {
    await AST.onReady;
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

test("createTransformedFrameset releases its intermediate objects", () => {
    const frameSet = AST.initDummyFrame();
    const transformRepeatedly = count => {
        for (let i = 0; i < count; i++) {
            const transformed = AST.createTransformedFrameset(frameSet, 1, 2, 0.5, 3, 4, 2, 2);
            expect(transformed).toBeGreaterThan(0);
            AST.deleteObject(transformed);
        }
        return AST.HEAPF64.buffer.byteLength;
    };

    const heapSize = transformRepeatedly(1000);
    expect(transformRepeatedly(20000)).toBe(heapSize);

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
