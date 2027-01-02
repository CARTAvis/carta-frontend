import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";

import {NumberFormatType, SpectralSystem, SpectralType, SpectralUnit, SystemType} from "../../enums";
import type {Point2D, WCSPoint2D} from "../../models";

rs.mock("ast_wrapper", () => ({
    __esModule: true,
    fonts: [],
    transformSpectralPoint: rs.fn(),
    transformSpectralPointArray: rs.fn(),
    getFormattedCoordinates: rs.fn(),
    getWCSValueFromFormattedString: rs.fn(),
    normalizeCoordinates: rs.fn(),
    transformPoint: rs.fn(),
    transform3DPoint: rs.fn(),
    copy: rs.fn(value => value),
    set: rs.fn(),
    deleteObject: rs.fn()
}));

rs.mock("models", () => ({
    __esModule: true,
    SPECTRAL_DEFAULT_UNIT: new Map([["FREQ", "GHz"]]),
    SPECTRAL_TYPE_STRING: new Map([["FREQ", "Frequency"]]),
    WCSType: rs.requireActual("models/Wcs/WCSType").WCSType
}));

rs.mock("stores", () => ({
    __esModule: true,
    OverlaySettings: {
        Instance: {
            isImgCoordinates: false
        }
    }
}));

rs.mock("stores/Frame", () => ({
    __esModule: true,
    RenderConfigStore: {
        COLOR_MAPS_CUSTOM: "custom",
        COLOR_MAPS_PANEL: "panel"
    },
    CURSOR_REGION_ID: 0
}));

import {
    buildSwappedZWcsSettings,
    convertFreqMHzToSettingWCS,
    convertFreqMHzToSettingWCSArray,
    convertSettingWCSToFreqMHz,
    convertSettingWCSToFreqMHzArray,
    convertToNativeWCS,
    getDefaultWcsFormats,
    getFormattedWCSPoint,
    getPixelValueFromWCS,
    getSwappedDirAxisInfo,
    getTransformedChannel,
    getTransformedChannelList,
    getUnformattedWCSPoint,
    isAstBadPoint,
    isAstBadWCSPoint,
    isSkyMirrored
} from "./wcs";

describe("spectral WCS conversion helpers", () => {
    beforeEach(() => {
        rs.clearAllMocks();
    });

    test("converts a selected WCS value to native WCS", () => {
        (AST.transformSpectralPoint as Mock).mockReturnValue(34);

        expect(convertToNativeWCS(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 500)).toBe(34);
        expect(AST.transformSpectralPoint).toHaveBeenCalledWith(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 500, false);
    });

    test("converts frequency in MHz to a selected WCS value", () => {
        (AST.transformSpectralPoint as Mock).mockReturnValueOnce(12).mockReturnValueOnce(34);

        expect(convertFreqMHzToSettingWCS(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 100)).toBe(34);
        expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(1, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, 100, false);
        expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(2, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 12);
    });

    test("preserves zero when converting frequency in MHz to a selected WCS value", () => {
        (AST.transformSpectralPoint as Mock).mockReturnValueOnce(0).mockReturnValueOnce(0);

        expect(convertFreqMHzToSettingWCS(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 100)).toBe(0);
    });

    test("converts selected WCS values to frequency arrays", () => {
        (AST.transformSpectralPointArray as Mock).mockReturnValueOnce(new Float64Array([12, 24])).mockReturnValueOnce(new Float64Array([34, 68]));

        expect(convertSettingWCSToFreqMHzArray(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, [500, 1000])).toEqual([34, 68]);
        expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(1, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, [500, 1000], false);
        expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(2, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, new Float64Array([12, 24]));
    });

    test("converts frequency arrays to a selected WCS", () => {
        (AST.transformSpectralPointArray as Mock).mockReturnValueOnce(new Float64Array([12, 24])).mockReturnValueOnce(new Float64Array([34, 68]));

        expect(convertFreqMHzToSettingWCSArray(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, [100, 200])).toEqual([34, 68]);
        expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(1, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, [100, 200], false);
        expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(2, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, new Float64Array([12, 24]));
    });

    test("returns undefined when a scalar AST conversion is invalid", () => {
        (AST.transformSpectralPoint as Mock).mockReturnValue(NaN);

        expect(convertSettingWCSToFreqMHz(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 500)).toBeUndefined();
    });

    test("returns undefined when an array AST conversion is invalid", () => {
        (AST.transformSpectralPointArray as Mock).mockReturnValue(new Float64Array([NaN, NaN]));

        expect(convertSettingWCSToFreqMHzArray(1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, [500, 1000])).toBeUndefined();
        expect(AST.transformSpectralPointArray).toHaveBeenCalledTimes(1);
    });
});

describe("getSwappedDirAxisInfo", () => {
    test("returns galactic axis formats for swapped GLON/GLAT axes", () => {
        const result = getSwappedDirAxisInfo(3, 1, 512, 256, [{name: "CTYPE1", value: "GLON-TAN"}] as any, 10);

        expect(result).toEqual({
            dirAxis: 1,
            dirAxisSize: 512,
            dirAxisFormat: "d.*",
            depthAxisFormat: "d.10"
        });
    });

    test("returns RA/Dec style formats for non-galactic swapped axes", () => {
        const result = getSwappedDirAxisInfo(3, 1, 512, 256, [{name: "CTYPE1", value: "DEC--SIN"}] as any, 10);

        expect(result).toEqual({
            dirAxis: 1,
            dirAxisSize: 512,
            dirAxisFormat: "dms.*",
            depthAxisFormat: "hms.10"
        });
    });
});

describe("buildSwappedZWcsSettings", () => {
    test("includes spectral and directional settings in the expected order", () => {
        const settings = buildSwappedZWcsSettings({
            dirAxis: 1,
            dirAxisFormat: "dms.*",
            spectralAxis: 2,
            spectralType: SpectralType.FREQ,
            spectralUnit: SpectralUnit.GHZ,
            spectralSystem: SpectralSystem.LSRK,
            restFreqInHz: undefined,
            dirX: 3,
            dirXLabel: "",
            dirY: 1,
            dirYLabel: "Declination"
        });

        expect(settings).toBe('Format(1)=dms.*,Unit(1)="",System(2)=FREQ,Unit(2)=GHz,StdOfRest=LSRK,Label(2)=[LSRK] Frequency,Label(1)=Declination');
    });

    test("emits only direction format when all spectral properties are null", () => {
        const settings = buildSwappedZWcsSettings({
            dirAxis: 1,
            dirAxisFormat: "dms.*",
            spectralAxis: 2,
            spectralType: null,
            spectralUnit: null,
            spectralSystem: null,
            restFreqInHz: undefined,
            dirX: 3,
            dirXLabel: "",
            dirY: 1,
            dirYLabel: ""
        });

        expect(settings).toBe('Format(1)=dms.*,Unit(1)=""');
    });

    test("omits optional spectral labels and direction labels when values are absent", () => {
        const settings = buildSwappedZWcsSettings({
            dirAxis: 2,
            dirAxisFormat: "hms.*",
            spectralAxis: 1,
            spectralType: SpectralType.FREQ,
            spectralUnit: null,
            spectralSystem: null,
            restFreqInHz: 1420405751.0,
            dirX: 4,
            dirXLabel: "Right ascension",
            dirY: 2,
            dirYLabel: ""
        });

        expect(settings).toBe('Format(2)=hms.*,Unit(2)="",System(1)=FREQ,RestFreq=1420405751 Hz');
    });
});

describe("getDefaultWcsFormats", () => {
    const sexagesimal = {x: NumberFormatType.HMS, y: NumberFormatType.DMS};
    const degrees = {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees};

    test("uses sexagesimal for equatorial systems and degrees otherwise in the automatic mode", () => {
        for (const system of [SystemType.FK4, SystemType.FK5, SystemType.ICRS]) {
            expect(getDefaultWcsFormats("automatic", system)).toEqual(sexagesimal);
        }
        for (const system of [SystemType.Galactic, SystemType.Ecliptic, SystemType.Image, undefined]) {
            expect(getDefaultWcsFormats("automatic", system)).toEqual(degrees);
        }
    });

    test("follows an explicit degrees or sexagesimal preference for any system", () => {
        expect(getDefaultWcsFormats("degrees", SystemType.ICRS)).toEqual(degrees);
        expect(getDefaultWcsFormats("sexagesimal", SystemType.Galactic)).toEqual(sexagesimal);
    });
});

describe("getPixelValueFromWCS", () => {
    const astTransform = 1 as unknown as AST.FrameSet;

    beforeEach(() => {
        rs.clearAllMocks();
        (AST.getWCSValueFromFormattedString as Mock).mockReturnValue({x: 1.5, y: 0.4});
    });

    test("returns the image coordinates of a world coordinate", () => {
        (AST.transformPoint as Mock).mockReturnValue({x: 12, y: 34});
        expect(getPixelValueFromWCS(astTransform, {x: "89", y: "22"})).toEqual({x: 12, y: 34});
        expect(AST.transformPoint).toHaveBeenCalledWith(astTransform, 1.5, 0.4, false);
    });

    test.each([
        ["the bad value of AST", {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}],
        ["the bad value of AST for one axis", {x: 12, y: -Number.MAX_VALUE}],
        ["NaN", {x: NaN, y: 34}]
    ])("returns null when AST returns %s, as for a point outside the projection", (_description, point) => {
        (AST.transformPoint as Mock).mockReturnValue(point);
        expect(getPixelValueFromWCS(astTransform, {x: "89", y: "22"})).toBeNull();
    });

    test("returns null without converting when AST cannot read the formatted value", () => {
        (AST.getWCSValueFromFormattedString as Mock).mockReturnValue({x: NaN, y: 0.4});
        expect(getPixelValueFromWCS(astTransform, {x: "junk", y: "22"})).toBeNull();
        expect(AST.transformPoint).not.toHaveBeenCalled();
    });

    test.each([
        ["the null point of getWCSFromImagePos", {x: null, y: null}],
        ["no point", null]
    ])("returns null without asking AST for %s", (_description, point) => {
        expect(getPixelValueFromWCS(astTransform, point as unknown as WCSPoint2D)).toBeNull();
        expect(AST.getWCSValueFromFormattedString).not.toHaveBeenCalled();
    });
});

describe("isAstBadPoint", () => {
    test.each([
        {description: "a finite point", point: {x: 0, y: -2.5}, isBad: false},
        {description: "the bad value of AST", point: {x: 1, y: -Number.MAX_VALUE}, isBad: true},
        {description: "NaN", point: {x: NaN, y: 1}, isBad: true},
        {description: "null axes, as a scripting client sends for NaN", point: {x: null, y: null}, isBad: true},
        {description: "no point", point: null, isBad: true}
    ])("returns $isBad for $description", ({point, isBad}) => {
        expect(isAstBadPoint(point as unknown as Point2D)).toBe(isBad);
    });
});

describe("isAstBadWCSPoint", () => {
    test.each([
        {description: "a converted point", point: {x: "269.1", y: "-22.0"}, isBad: false},
        {description: "a point AST cannot convert", point: {x: "<bad>", y: "<bad>"}, isBad: true},
        {description: "a point with one axis AST cannot convert", point: {x: "269.1", y: "<bad>"}, isBad: true},
        {description: "a point AST cannot format", point: {x: "", y: ""}, isBad: true},
        {description: "no point", point: null, isBad: true}
    ])("returns $isBad for $description", ({point, isBad}) => {
        expect(isAstBadWCSPoint(point)).toBe(isBad);
    });
});

describe("a pixel outside the sky", () => {
    const astTransform = 1 as unknown as AST.FrameSet;
    const bad = -Number.MAX_VALUE;

    beforeEach(() => {
        rs.clearAllMocks();
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => (x < 0 ? {x: bad, y: bad} : {x, y}));
        (AST.normalizeCoordinates as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        (AST.getFormattedCoordinates as Mock).mockImplementation((_transform, x: number, y: number) => (x === bad ? {x: "<bad>", y: "<bad>"} : {x: `${x}`, y: `${y}`}));
    });

    test("has no formatted world coordinate", () => {
        expect(getFormattedWCSPoint(astTransform, {x: -1, y: 2})).toBeNull();
        expect(getFormattedWCSPoint(astTransform, {x: 1, y: 2})).toEqual({x: "1", y: "2"});
    });

    test("has no world coordinate in radians", () => {
        expect(getUnformattedWCSPoint(astTransform, {x: -1, y: 2})).toBeNull();
        expect(getUnformattedWCSPoint(astTransform, {x: 1, y: 2})).toEqual({x: 1, y: 2});
    });
});

describe("a channel that AST cannot match", () => {
    const [source, target] = [1, 2] as unknown as AST.FrameSet[];

    beforeEach(() => {
        rs.clearAllMocks();
        // Channel 1 has no spectral value, and the value of channel 2 has no channel in the other image
        (AST.transform3DPoint as Mock).mockImplementation((_transform, x: number, y: number, z: number, isForward: boolean) => ({x, y, z: (isForward ? z === 1 : z === 2) ? -Number.MAX_VALUE : z}));
    });

    test("is NaN", () => {
        expect(getTransformedChannel(source, target, SpectralType.FREQ, 3)).toBe(3);
        expect(getTransformedChannel(source, target, SpectralType.FREQ, 1)).toBeNaN();
        expect(getTransformedChannel(source, target, SpectralType.FREQ, 2)).toBeNaN();
    });

    test("is NaN in a list of channels", () => {
        expect(getTransformedChannelList(source, target, SpectralType.FREQ, 1, 3)).toEqual([NaN, NaN, 3]);
    });

    test("frees the copies of the transforms", () => {
        getTransformedChannel(source, target, SpectralType.FREQ, 1);
        expect(AST.deleteObject).toHaveBeenCalledTimes(2);
    });
});

describe("isSkyMirrored", () => {
    const astTransform = {} as AST.FrameSet;
    const step = 1e-5;
    // The longitude goes to the left and the latitude goes up, as on most images
    const standard = (x: number, y: number) => ({x: 1 - step * x, y: 0.5 + step * y});
    // The north pole is at the pixel (0, 0), with the longitude 0 below it
    const atPole = (x: number, y: number) => ({x: Math.atan2(-x, -y), y: Math.PI / 2 - step * Math.hypot(x, y)});
    const mirror = (wcs: typeof standard) => (x: number, y: number) => wcs(-x, y);
    const swap = (wcs: typeof standard) => (x: number, y: number) => {
        const sky = wcs(x, y);
        return {x: sky.y, y: sky.x};
    };

    test.each([
        ["the east on the left", standard, false, false],
        ["the east on the right", mirror(standard), false, true],
        ["the latitude first and the east on the left", swap(standard), true, false],
        ["the latitude first and the east on the right", swap(mirror(standard)), true, true],
        ["the pole at the pixel", atPole, false, false],
        ["the pole at the pixel, in a mirror", mirror(atPole), false, true],
        ["no world coordinates", () => ({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}), false, false]
    ])("checks an image with %s", (_case, wcs, isLatitudeFirst, isMirrored) => {
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => wcs(x, y));
        expect(isSkyMirrored(astTransform, {x: 0, y: 0}, isLatitudeFirst)).toBe(isMirrored);
    });
});
