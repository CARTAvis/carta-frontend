import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";

import {ImageType, SkyRefIs} from "enums/imageView";
import {configureAstOverlayWcs, getAstOverlayStyle, plotAstOverlay} from "utilities/ast/overlay";

import {loadAst} from "../../ast_wrapper/readCards.testUtils";
import {nativeFrameSetOf} from "../../ast_wrapper/realAst.testUtils";
import * as RealAST from "../../ast_wrapper/wrapper";

import {renderAstOverlayToSvg} from "./astSvgExport";

rs.mock("ast_wrapper", () => ({...rs.requireActual("ast_wrapper"), setCanvas: rs.fn(), plot: rs.fn()}));

describe("AST export coordinate parity", () => {
    let frame: any;
    let settings: any;
    beforeAll(loadAst);
    beforeEach(() => {
        rs.clearAllMocks();
        rs.mocked(AST.getLastErrorMessage).mockReturnValue("");
        rs.mocked(AST.copy).mockReturnValue(1 as never);
        rs.mocked(AST.getString).mockImplementation((_wcs, attribute) => (attribute === "Nframe" ? "9" : "2"));
        frame = {
            hasSquarePixels: true,
            aspectRatio: 1,
            effectiveZoomLevel: {x: 1, y: 1},
            isValidWcs: true,
            dirX: 1,
            dirY: 2,
            dirXLabel: "RA",
            dirYLabel: "Dec",
            wcsInfo: 1,
            wcsInfoOffset: 2,
            filename: "test.fits",
            requiredFrameView: {xMin: 10, xMax: 20, yMin: 30, yMax: 40},
            getWcsSizeInArcsec: () => ({x: 30, y: 30}),
            center: {x: 0, y: 0}
        };
        settings = {isWcsCoordinates: true, isImgCoordinates: false, numbers: {formatStringX: "hms", formatStringY: "dms"}, global: {explicitSystem: undefined}, labels: {hasCustomText: false}, title: {hasCustomText: false}};
    });

    test.each([true, false])("uses dynamic AST frame indices for non-square offset coordinates (image=%s)", isImgCoordinates => {
        frame.hasSquarePixels = false;
        frame.isOffsetCoord = true;
        settings.isImgCoordinates = isImgCoordinates;
        settings.isWcsCoordinates = !isImgCoordinates;
        configureAstOverlayWcs(1 as never, frame, settings, 2);
        expect(AST.setI).toHaveBeenCalledWith(1, "Base", 9);
        expect(AST.setI).toHaveBeenCalledWith(1, "Current", isImgCoordinates ? 9 : 2);
    });

    test("shows the dates of a waterfall also while the system is Image", () => {
        const cards = ["NAXIS   = 2", "NAXIS1  = 10", "NAXIS2  = 10", "CTYPE1  = 'FREQ'", "CUNIT1  = 'Hz'", "CRPIX1  = 1", "CRVAL1  = 1E9", "CDELT1  = 1E6", "CTYPE2  = 'TIME'", "CUNIT2  = 's'", "CRPIX2  = 1", "CRVAL2  = 0", "CDELT2  = 10"];
        const timeOrigins = [undefined, {zeroMjd: 60000, unit: "s", digits: 0}];
        const wcs = RealAST.readPlaneFrameSet(nativeFrameSetOf(cards), [1, 2], [10, 10], new Map(), timeOrigins)!;
        const {getString, setI, set, addFrame, scaleMap2D} = RealAST;
        const frameOf = RealAST.frame;
        rs.mocked(AST.getString).mockImplementation(getString);
        rs.mocked(AST.setI).mockImplementation(setI);
        rs.mocked(AST.set).mockImplementation(set);
        rs.mocked(AST.addFrame).mockImplementation(addFrame);
        rs.mocked(AST.scaleMap2D).mockImplementation(scaleMap2D);
        rs.mocked(AST.frame).mockImplementation(frameOf);
        try {
            Object.assign(frame, {hasSquarePixels: false, isValidWcs: false, isMixedPlane: true, timeOrigins});
            Object.assign(settings, {isImgCoordinates: true, isWcsCoordinates: false});
            configureAstOverlayWcs(wcs as never, frame, settings, 2);
            expect(RealAST.format(wcs, 2, 60)).toBe("2023-02-25T00:01:00");
        } finally {
            [AST.getString, AST.setI, AST.set, AST.addFrame, AST.scaleMap2D, AST.frame].forEach(mock => rs.mocked(mock as any).mockReset());
        }
    });

    test("applies offset formatting after explicit coordinate formats", () => {
        frame.isOffsetCoord = true;
        settings.global.explicitSystem = "ICRS";
        configureAstOverlayWcs(1 as never, frame, settings, 1);
        const calls = rs.mocked(AST.set).mock.calls.map(call => call[1]);
        expect(calls[0]).toContain("Format(1)=hms");
        expect(calls.at(-1)).toBe("Format(1)=s.*, Format(2)=s.*, Unit(1)=arcsec, Unit(2)=arcsec");
    });

    test("uses Pole longitude degrees and latitude reference size", () => {
        frame.isOffsetCoord = true;
        frame.skyRefIs = SkyRefIs.Pole;
        rs.mocked(AST.transformPoint).mockReturnValue({x: 0, y: Math.PI / 4});
        configureAstOverlayWcs(1 as never, frame, settings, 1);
        expect(AST.set).toHaveBeenCalledWith(1, "Format(1)=d.*, Format(2)=d.*, Unit(1)=deg, Unit(2)=deg");
    });

    test.each(["isPVImage", "isSwappedZ"])("preserves spectral formatting for %s", property => {
        frame[property] = true;
        frame.spectralAxis = {valid: true};
        settings.global.explicitSystem = "ICRS";
        configureAstOverlayWcs(1 as never, frame, settings, 1);
        expect(AST.set).not.toHaveBeenCalled();
    });

    const store = {viewWidth: 200, viewHeight: 120, padding: {left: 5, right: 10, top: 7, bottom: 13}, styleString: () => "Grid=1"};
    const render = () => renderAstOverlayToSvg(store as never, {type: ImageType.FRAME, store: frame}, settings, 1);

    test("propagates a failed grid plot after releasing the WCS", () => {
        rs.mocked(AST.plot).mockImplementationOnce(() => {
            throw new Error("grid failed");
        });
        expect(render).toThrow("grid failed");
        expect(AST.deleteObject).toHaveBeenCalledWith(1);
    });

    test("rejects a native AST error unless the border-only retry succeeds", () => {
        rs.mocked(AST.getLastErrorMessage).mockReturnValue("No grid curves can be drawn for axis 1");
        rs.mocked(AST.plot).mockReturnValueOnce(1).mockReturnValueOnce(0);
        expect(render()).not.toBeNull();
        rs.mocked(AST.plot).mockReturnValueOnce(1).mockReturnValueOnce(1);
        expect(render).toThrow(/No grid curves/);
    });

    test("plots channel-map outer overlays in unscaled viewport coordinates", () => {
        const image = {type: ImageType.FRAME, store: frame};
        expect(renderAstOverlayToSvg(store as never, image as never, settings, 2, true)).not.toBeNull();
        expect(AST.plot).toHaveBeenCalledWith(1, 10, 380, 26, 226, 400, 240, 10, 20, 14, 26, expect.any(String));
    });

    test("shows complete dates on one line, without the unit of the times", () => {
        frame.timeOrigins = [undefined, {zeroMjd: 59000, unit: "s", digits: 3}];
        configureAstOverlayWcs(1 as never, frame, settings, 1);
        expect(rs.mocked(AST.set).mock.calls.at(-1)).toEqual([1, "Format(2)=iso.3T"]);
        const style = getAstOverlayStyle("Grid=1", frame, settings, {filename: "a"});
        expect(style).toContain("LabelUnits(2)=0, Abbrev(2)=0");
        expect(style).not.toContain("Abbrev(1)");
    });

    test("shares title escaping and invalid-WCS formatting cleanup", () => {
        frame.isValidWcs = false;
        frame.isOffsetCoord = true;
        const style = getAstOverlayStyle("System=ICRS, Format(1)=hms, Grid=1", frame, settings, {filename: 'image "50%"'});
        expect(style).not.toContain("System=");
        expect(style).not.toContain("Format(");
        expect(style).toContain('Title="image ”50%%%%”"');
        expect(style).toContain("LabelUnits=1");
    });

    test("shares the fallback to border-only plotting when AST cannot draw grid curves", () => {
        rs.mocked(AST.getLastErrorMessage).mockReturnValue("No grid curves can be drawn for axis 1");
        const plot = rs.fn();
        plotAstOverlay(plot, "Gap(1)=2, Gap(2)=3, Grid=1");
        expect(plot).toHaveBeenNthCalledWith(1, "Gap(1)=2, Gap(2)=3, Grid=1");
        expect(plot).toHaveBeenNthCalledWith(2, "Grid=0");
    });
});
