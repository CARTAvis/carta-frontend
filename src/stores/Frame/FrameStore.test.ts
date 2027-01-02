import {afterAll, afterEach, beforeAll, beforeEach, describe, expect, type Mock, rs, test} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {autorun, runInAction} from "mobx";

import {AppToaster} from "components/Shared";

import {FrequencyUnit, NumberFormatType, Polarizations, PreferenceKeys, RegionId, RestFrameShiftMode, SkyRefIs, SpectralSystem, SpectralType, SpectralUnit, SystemType, VelocityConvention} from "../../enums";
import type {Point2D, WCSPoint2D} from "../../models";
import * as SpectralDefinition from "../../models/Spectral/SpectralDefinition";
import {TileService} from "../../services";
import {AppStore, type FrameInfo, FrameStore, PreferenceStore} from "../index";

const STOKES_CUBEFRAME_INFO: FrameInfo = {
    fileId: 0,
    directory: "",
    hdu: "",
    fileInfo: {HDUList: ["0"], name: "", size: 17280, type: 3} as any,
    fileInfoExtended: {
        dimensions: 4,
        height: 2,
        width: 2,
        depth: 3,
        stokes: 2,
        axesNumbers: {spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3},
        headerEntries: [
            {name: "CTYPE1", value: "RA---SIN"},
            {name: "CRVAL1", value: "1.469895377994E+02", entryType: 1, numericValue: 146.9895377994},
            {name: "CDELT1", value: "-5.000000000000E-05", entryType: 1, numericValue: -0.00005},
            {name: "CRPIX1", value: "-2", entryType: 1, numericValue: -2},
            {name: "CUNIT1", value: "deg"},
            {name: "CTYPE2", value: "DEC--SIN"},
            {name: "CRVAL2", value: "1.327891127641E+01", entryType: 1, numericValue: 13.27891127641},
            {name: "CDELT2", value: "5.000000000000E-05", entryType: 1, numericValue: 0.00005},
            {name: "CRPIX2", value: "2", entryType: 1, numericValue: 2},
            {name: "CUNIT2", value: "deg"},
            {name: "CTYPE3", value: "FREQ"},
            {name: "CRVAL3", value: "3.440912937187E+11", entryType: 1, numericValue: 344091293718.7},
            {name: "CDELT3", value: "3.906722973755E+06", entryType: 1, numericValue: 3906722.973755},
            {name: "CRPIX3", value: "1", entryType: 1, numericValue: 1},
            {name: "CUNIT3", value: "Hz"},
            {name: "CTYPE4", value: "STOKES"},
            {name: "CRVAL4", value: "1.000000000000E+00", entryType: 1, numericValue: 1},
            {name: "CDELT4", value: "1.000000000000E+00", entryType: 1, numericValue: 1},
            {name: "CRPIX4", value: "1", entryType: 1, numericValue: 1},
            {name: "CUNIT4"}
        ]
    } as any,
    fileFeatureFlags: 0,
    renderMode: 0,
    beamTable: [
        {channel: 0, stokes: 0, majorAxis: 0.9315811991691589, minorAxis: 0.8433393239974976, pa: 42.576087951660156},
        {channel: 1, stokes: 0, majorAxis: 0.9315744042396545, minorAxis: 0.8433324098587036, pa: 42.5771484375},
        {channel: 2, stokes: 0, majorAxis: 0.9315680265426636, minorAxis: 0.843326985836029, pa: 42.57808303833008},
        {channel: 0, stokes: 1, majorAxis: 0.931560754776001, minorAxis: 0.8433191776275635, pa: 42.579010009765625},
        {channel: 1, stokes: 1, majorAxis: 0.9315542578697205, minorAxis: 0.8433099985122681, pa: 42.58040237426758},
        {channel: 2, stokes: 1, majorAxis: 0.9315447807312012, minorAxis: 0.8433027863502502, pa: 42.58256912231445}
    ] as any,
    lelExpr: false,
    generated: false
};

const EMPTYFRAME_INFO: FrameInfo = {
    fileId: 0,
    directory: "",
    hdu: "",
    fileInfo: {} as any,
    fileInfoExtended: {
        axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 0, depth: 0},
        headerEntries: []
    } as any,
    fileFeatureFlags: 0,
    renderMode: 0,
    beamTable: [],
    lelExpr: false,
    generated: false
};

const ROTATED_STOKES_CUBEFRAME_INFO: FrameInfo = {
    ...EMPTYFRAME_INFO,
    fileInfo: {HDUList: ["0"], name: "", size: 17280, type: 3} as any,
    fileInfoExtended: {
        dimensions: 4,
        width: 512,
        height: 256,
        depth: 8,
        stokes: 2,
        axesNumbers: {spatialX: 4, spatialY: 1, spectral: 3, stokes: 2, depth: 3},
        headerEntries: [
            {name: "CTYPE1", value: "DEC--SIN"},
            {name: "CUNIT1", value: "deg"},
            {name: "CTYPE2", value: "STOKES"},
            {name: "CTYPE3", value: "FREQ"},
            {name: "CRVAL3", value: "3.440912937187E+11", entryType: 1, numericValue: 344091293718.7},
            {name: "CUNIT3", value: "Hz"},
            {name: "CTYPE4", value: "RA---SIN"},
            {name: "CUNIT4", value: "deg"},
            {name: "SPECSYS", value: "LSRK"}
        ]
    } as any
};

const OBS_TIME_FRAME_INFO: FrameInfo = {
    ...EMPTYFRAME_INFO,
    fileInfo: {HDUList: ["0"], name: "", size: 17280, type: 2} as any,
    fileInfoExtended: {
        dimensions: 2,
        width: 2,
        height: 2,
        depth: 1,
        stokes: 1,
        axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 0, depth: 0},
        headerEntries: [
            {name: "CTYPE1", value: "RA---SIN"},
            {name: "CUNIT1", value: "deg"},
            {name: "CTYPE2", value: "DEC--SIN"},
            {name: "CUNIT2", value: "deg"},
            {name: "TIMESYS", value: "UTC"},
            {name: "MJD-OBS", value: "5.900025000000E+04", entryType: 1, numericValue: 59000.25},
            {name: "DATE-OBS", value: "2020-05-31T06:00:00"}
        ]
    } as any
};

// SDSS MaNGA LOGCUBE: log-wavelength spectral axis, no SPECSYS, no RESTFRQ (issue #2890)
const LOG_WAVELENGTH_CUBEFRAME_INFO: FrameInfo = {
    ...EMPTYFRAME_INFO,
    fileInfo: {HDUList: ["1"], name: "", size: 17280, type: 3} as any,
    fileInfoExtended: {
        dimensions: 3,
        width: 2,
        height: 2,
        depth: 3,
        stokes: 1,
        axesNumbers: {spatialX: 1, spatialY: 2, spectral: 3, stokes: 0, depth: 3},
        headerEntries: [
            {name: "CTYPE1", value: "RA---TAN"},
            {name: "CUNIT1", value: "deg"},
            {name: "CTYPE2", value: "DEC--TAN"},
            {name: "CUNIT2", value: "deg"},
            {name: "CTYPE3", value: "WAVE-LOG"},
            {name: "CRVAL3", value: "3621.59598486", entryType: 1, numericValue: 3621.59598486},
            {name: "CD3_3", value: "0.833903304339", entryType: 1, numericValue: 0.833903304339},
            {name: "CRPIX3", value: "1", entryType: 1, numericValue: 1},
            {name: "CUNIT3", value: "Angstrom"},
            {name: "BUNIT", value: "1E-17 erg/s/cm^2/Angstrom/spaxel"}
        ]
    } as any
};

// The log-wavelength cube with its CTYPE3 (and optionally CUNIT3) card replaced, or removed when undefined
const MakeSpectralAxisFrameInfo = (ctypeEntry: {name: string; value: string} | undefined, cunitEntry?: {name: string; value: string}): FrameInfo => ({
    ...LOG_WAVELENGTH_CUBEFRAME_INFO,
    fileInfoExtended: {
        ...LOG_WAVELENGTH_CUBEFRAME_INFO.fileInfoExtended,
        headerEntries: LOG_WAVELENGTH_CUBEFRAME_INFO.fileInfoExtended.headerEntries.flatMap(entry => {
            if (entry.name === "CTYPE3") {
                return ctypeEntry ? [ctypeEntry] : [];
            }
            if (entry.name === "CUNIT3" && cunitEntry) {
                return [cunitEntry];
            }
            return [entry];
        })
    } as any
});

describe("FrameStore", () => {
    beforeEach(() => {
        rs.useFakeTimers();
    });

    afterEach(() => {
        rs.clearAllTimers();
        rs.useRealTimers();
    });

    beforeEach(() => {
        rs.clearAllMocks();
    });

    test("keeps the WCS overlay settings that the user changed when it is created", () => {
        const overlay = AppStore.Instance.overlaySettings;
        const isGridVisible = PreferenceStore.Instance.isAstGridVisible;
        overlay.grid.setVisible(!isGridVisible);

        new FrameStore(STOKES_CUBEFRAME_INFO);

        expect(overlay.grid.isVisible).toBe(!isGridVisible);
        overlay.grid.setVisible(isGridVisible);
    });

    test("leaves the coordinate system and the number formats of the other images when it has no world coordinates", () => {
        const overlay = AppStore.Instance.overlaySettings;
        (AST.getString as Mock).mockImplementation((_frame: unknown, key: string) => (key === "System" ? SystemType.FK5 : "2000.0"));
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        expect(frame.isValidWcs).toBe(true);
        (AST.getString as Mock).mockImplementation(() => "mock");
        (AST.getFrameFromFitsChan as Mock).mockReturnValueOnce(0);

        const frameWithoutWcs = new FrameStore(EMPTYFRAME_INFO);

        expect(frameWithoutWcs.isValidWcs).toBe(false);
        expect(overlay.global.explicitSystem).toBe(SystemType.FK5);
        expect(overlay.numbers.formatStringX).toBe("hms.*");
        overlay.clearDefaults();
    });

    describe("offset coordinates", () => {
        test("rebuilds the offset frameset with the selected sky reference mode", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            frame.setOffsetCenter(1, 2);
            (AST.createOffsetFrameset as Mock).mockClear();

            frame.toggleOffsetCoord();
            frame.setSkyRefIs(SkyRefIs.Pole);

            expect(frame.skyRefIs).toBe(SkyRefIs.Pole);
            expect(AST.createOffsetFrameset).toHaveBeenLastCalledWith(frame.wcsInfo, 0, 0, 1, 2, SkyRefIs.Pole);
        });
    });

    describe("spatial matching", () => {
        const createFrame = (fileId: number) => new FrameStore({...STOKES_CUBEFRAME_INFO, fileId});

        beforeEach(() => {
            // a matched image is shifted by 10 pixels in x
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) => (transform === "shift" ? {x: x + (isForward ? 10 : -10), y} : {x, y}));
            (AST.getSpatialMapping as Mock).mockReturnValue("shift");
        });

        afterEach(() => {
            (AST.transformPoint as Mock).mockImplementation(() => ({x: 0, y: 0}));
            (AST.getSpatialMapping as Mock).mockReturnValue(1);
        });

        test("keeps the offset center of the reference at its position", () => {
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            reference.setOffsetCenter(2, 3);
            reference.toggleOffsetCoord();

            secondary.setSpatialReference(reference);
            expect(reference.offsetCenter).toEqual({x: 2, y: 3});
            expect(secondary.offsetCenter).toEqual({x: -8, y: 3});

            // The mapping from the old reference to the new one goes the other way.
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) => (transform === "shift" ? {x: x + (isForward ? -10 : 10), y} : {x, y}));
            reference.setSpatialReference(secondary);
            expect(secondary.offsetCenter).toEqual({x: -8, y: 3});
            expect(reference.offsetCenter).toEqual({x: 2, y: 3});
        });

        test("draws the coordinates of a mirror image flipped, and keeps the offset center at its position", () => {
            // X of the image goes the other way and its pixels are half the size
            const toReference = (x: number, y: number) => ({x: 30 - x / 2, y: y / 2 + 4});
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) => (transform !== "shift" ? {x, y} : isForward ? toReference(x, y) : {x: 2 * (30 - x), y: 2 * (y - 4)}));
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            expect(secondary.setSpatialReference(reference)).toBe(true);

            // The frameset converts a point of the reference to the same position in the image
            const createTransformedFrameset = AST.createTransformedFrameset as Mock;
            createTransformedFrameset.mockClear();
            reference.setCenter(3, 5);
            expect(secondary.transformedWcsInfo).toBeTruthy();
            const [, offsetX, offsetY, angle, originX, originY, scaleX, scaleY] = createTransformedFrameset.mock.lastCall as number[];
            const point = {x: 8, y: 9};
            const inReference = toReference(point.x, point.y);
            const [dx, dy] = [inReference.x - originX, inReference.y - originY];
            expect(scaleX * (Math.cos(angle) * dx - Math.sin(angle) * dy) + originX + offsetX).toBeCloseTo(point.x, 8);
            expect(scaleY * (Math.sin(angle) * dx + Math.cos(angle) * dy) + originY + offsetY).toBeCloseTo(point.y, 8);

            const createOffsetFrameset = AST.createOffsetFrameset as Mock;
            createOffsetFrameset.mockClear();
            reference.setOffsetCenter(2, 6);
            reference.toggleOffsetCoord();
            // The offset center in the pixels of the reference, and then of the image
            expect(createOffsetFrameset.mock.calls.slice(-2).map(call => call.slice(3, 5))).toEqual([
                [2, 6],
                [56, 4]
            ]);
        });

        test("keeps the size of the view when an image with smaller pixels is unmatched", () => {
            // The pixels of the matched image are half the size of the pixels of the reference
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) => (transform === "shift" ? {x: isForward ? x / 2 : x * 2, y: isForward ? y / 2 : y * 2} : {x, y}));
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            reference.setZoom(4);
            expect(secondary.setSpatialReference(reference)).toBe(true);
            expect(secondary.spatialTransform?.scale).toBeCloseTo(0.5);

            secondary.clearSpatialReference();

            expect(secondary.zoomLevel).toBeCloseTo(2);
            expect(secondary.axisZoomLevel.x).toBeCloseTo(reference.axisZoomLevel.x / 2);
            expect(secondary.axisZoomLevel.y).toBeCloseTo(reference.axisZoomLevel.y / 2);
        });

        test("keeps the size of the view when an image with smaller pixels becomes the spatial reference", () => {
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) => (transform === "shift" ? {x: isForward ? x / 2 : x * 2, y: isForward ? y / 2 : y * 2} : {x, y}));
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            reference.setZoom(4);
            expect(secondary.setSpatialReference(reference)).toBe(true);

            // Simulate promoting the secondary image to spatial reference
            secondary.clearSpatialReference();
            expect(reference.setSpatialReference(secondary)).toBe(true);

            expect(secondary.zoomLevel).toBeCloseTo(2);
            expect(secondary.axisZoomLevel.x).toBeCloseTo(2);
            expect(secondary.axisZoomLevel.y).toBeCloseTo(2);
        });

        test("falls back to scale 1 when unmatching with a non-finite or zero transform scale", () => {
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            reference.setZoom(4);
            expect(secondary.setSpatialReference(reference)).toBe(true);
            const spy = rs.spyOn(FrameStore.prototype, "spatialTransform", "get").mockReturnValue({
                scale: 0,
                transformCoordinate: (coord: {x: number; y: number}) => coord
            } as any);

            try {
                secondary.clearSpatialReference();
            } finally {
                spy.mockRestore();
            }

            expect(secondary.zoomLevel).toBe(4);
            expect(secondary.axisZoomLevel).toEqual(reference.axisZoomLevel);
        });

        test("requests the value at the cursor of the reference when an image is matched", () => {
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            runInAction(() => (reference.cursorInfo = {posImageSpace: {x: 11, y: 1}} as any));
            const updateCursor = rs.spyOn(secondary.frameRegionSet, "updateCursorRegionPosition").mockImplementation(() => {});

            secondary.setSpatialReference(reference);
            expect(updateCursor.mock.calls).toEqual([[{x: 1, y: 1}]]);

            // The cursor is outside the image
            secondary.clearSpatialReference();
            runInAction(() => (reference.cursorInfo = {posImageSpace: {x: 30, y: 1}} as any));
            updateCursor.mockClear();
            secondary.setSpatialReference(reference);
            expect(updateCursor).not.toHaveBeenCalled();
        });

        test("swaps the reference and the matched image when offset coordinates are shown", () => {
            const [reference, secondary] = [createFrame(1), createFrame(2)];
            reference.toggleOffsetCoord();
            expect(secondary.setSpatialReference(reference)).toBe(true);

            expect(() => reference.setSpatialReference(secondary)).not.toThrow();

            expect(reference.spatialReference).toBe(secondary);
            expect(secondary.spatialReference).toBeNull();
            expect(secondary.secondarySpatialImages).toEqual([reference]);
            expect(reference.secondarySpatialImages).toEqual([]);
        });
    });

    describe("the time of the observation", () => {
        const makeCube = (...entries: {name: string; value: string}[]): FrameInfo => ({
            ...STOKES_CUBEFRAME_INFO,
            fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, headerEntries: [...STOKES_CUBEFRAME_INFO.fileInfoExtended.headerEntries, ...entries]} as any
        });

        test("is set on the spectral axis, and is not in the cards of the sky coordinates", () => {
            (AST.parseDateToMJD as Mock).mockReturnValueOnce(59000.25);

            new FrameStore(makeCube({name: "DATE-OBS", value: "2020-05-31T06:00:00"}));

            expect(AST.setSpectralEpoch).toHaveBeenCalledTimes(1);
            expect((AST.setSpectralEpoch as Mock).mock.calls[0][1]).toBeCloseTo(59000.25, 6);
            expect((AST.putFits as Mock).mock.calls.some(([, card]) => card.startsWith("DATE-OBS"))).toBe(false);
        });

        test("is not set when the header has none", () => {
            new FrameStore(makeCube());

            expect(AST.setSpectralEpoch).not.toHaveBeenCalled();
        });
    });

    test("invalidates pending input when selecting the current channel again", () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const token = frame.channelSelectionToken;

        frame.setChannel(frame.requiredChannel);

        expect(frame.channelSelectionToken).not.toBe(token);
    });

    describe("beamProperties", () => {
        test("returns the beam of the current channel and stokes", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.beamProperties;
            expect(beam).toHaveProperty("majorAxis", 0.9315811991691589);
            expect(beam).toHaveProperty("minorAxis", 0.8433393239974976);
            expect(beam).toHaveProperty("angle", 42.576087951660156);
        });

        test("returns the beam area in pixels", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.beamProperties;
            expect(beam).not.toBeNull();
            expect(beam!.beamAreaPixels).toBeCloseTo((Math.PI / (4 * Math.LN2)) * beam!.x * beam!.y);
        });

        test("returns beam properties for the requested stokes", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.getBeamProperties({stokes: 1});
            expect(beam).toHaveProperty("majorAxis", 0.931560754776001);
            expect(beam).toHaveProperty("minorAxis", 0.8433191776275635);
            expect(beam).toHaveProperty("angle", 42.579010009765625);
        });

        test("uses pixel angular sizes for beam axes", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.beamProperties;
            const pixelUnitSizeArcsec = frame.pixelUnitSizeArcsec;
            expect(beam).not.toBeNull();
            expect(pixelUnitSizeArcsec).not.toBeNull();
            expect(beam!.x).toBeCloseTo(beam!.majorAxis / pixelUnitSizeArcsec!.x);
            expect(beam!.y).toBeCloseTo(beam!.minorAxis / pixelUnitSizeArcsec!.y);
        });

        test("returns the beam area in steradians", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.beamProperties;
            expect(beam).not.toBeNull();
            expect(beam!.beamArea).toBeCloseTo((Math.PI / (4 * Math.LN2)) * ((beam!.majorAxis * Math.PI) / 648000) * ((beam!.minorAxis * Math.PI) / 648000));
        });

        test("does not return beam areas without a valid beam", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO);
            expect(frame.beamProperties).toBeNull();
        });

        test("returns the beam for a specified channel", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            const beam = frame.getBeamProperties({channel: 2});
            expect(beam).toHaveProperty("majorAxis", 0.9315680265426636);
            expect(beam).toHaveProperty("minorAxis", 0.843326985836029);
            expect(beam).toHaveProperty("angle", 42.57808303833008);
        });

        test.each([
            [3, 2, 1, 2, 5],
            [3, 1, 9, 2, 2],
            [1, 2, 1, 9, 3]
        ])("looks up beams with depth %i and stokes count %i", (depth, stokesCount, stokes, channel, beamIndex) => {
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth, stokes: stokesCount}
            } as FrameInfo);
            const expected = STOKES_CUBEFRAME_INFO.beamTable[beamIndex];
            expect(frame.getBeamProperties({stokes, channel})).toMatchObject({majorAxis: expected.majorAxis, minorAxis: expected.minorAxis, angle: expected.pa});
        });

        test.each([-1, 0])("returns a single beam with index %i for any channel and stokes", index => {
            const beam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: index, stokes: index};
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, beamTable: [beam]});
            expect(frame.getBeamProperties({stokes: 1, channel: 2})).toHaveProperty("majorAxis", beam.majorAxis);
        });

        test("preserves the first duplicate beam and returns null for missing entries", () => {
            const beam = STOKES_CUBEFRAME_INFO.beamTable[0];
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, beamTable: [beam, {...beam, majorAxis: 2}, {...beam, channel: 1}]});
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toHaveProperty("majorAxis", beam.majorAxis);
            expect(frame.getBeamProperties({stokes: 0, channel: 2})).toBeNull();
        });

        test("uses the new beam table after frame metadata is replaced", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toHaveProperty("majorAxis", STOKES_CUBEFRAME_INFO.beamTable[0].majorAxis);
            frame.setFrameInfo({...STOKES_CUBEFRAME_INFO, beamTable: [{...STOKES_CUBEFRAME_INFO.beamTable[0], majorAxis: 2}]});
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toHaveProperty("majorAxis", 2);
        });

        test("rebuilds the lookup when a beam row and its channel key are changed in place", () => {
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, beamTable: STOKES_CUBEFRAME_INFO.beamTable.map(beam => ({...beam}))});
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toHaveProperty("majorAxis", STOKES_CUBEFRAME_INFO.beamTable[0].majorAxis);
            runInAction(() => {
                frame.frameInfo.beamTable[0] = {...frame.frameInfo.beamTable[0], majorAxis: 2};
            });
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toHaveProperty("majorAxis", 2);

            runInAction(() => {
                frame.frameInfo.beamTable[0].channel = 2;
            });
            expect(frame.getBeamProperties({stokes: 0, channel: 0})).toBeNull();
            expect(frame.getBeamProperties({stokes: 0, channel: 2})).toHaveProperty("majorAxis", 2);
        });
    });

    describe("getBeamAxisAngle", () => {
        const step = 1e-5;
        // A position angle of 30 degrees on images with the north up, and with the north on the right
        test.each([
            ["the east on the left", 1, 2, (x: number, y: number) => ({x: -step * x, y: step * y}), 120],
            ["the east on the right", 1, 2, (x: number, y: number) => ({x: step * x, y: step * y}), 60],
            ["the declination first and the east at the bottom", 2, 1, (x: number, y: number) => ({x: step * x, y: -step * y}), -30],
            ["the declination first and the east at the top", 2, 1, (x: number, y: number) => ({x: step * x, y: step * y}), 30]
        ])("follows the sky on an image with %s", (_case, spatialX, spatialY, toSky, expected) => {
            const original = (AST.transformPoint as Mock).getMockImplementation();
            (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => toSky(x, y));
            try {
                const frame = new FrameStore({
                    ...STOKES_CUBEFRAME_INFO,
                    fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, axesNumbers: {...STOKES_CUBEFRAME_INFO.fileInfoExtended.axesNumbers, spatialX, spatialY}}
                } as FrameInfo);
                Object.defineProperty(frame, "isValidWcs", {value: true});
                expect(frame.getBeamAxisAngle(30)).toBe(expected);
            } finally {
                (AST.transformPoint as Mock).mockImplementation(original as any);
            }
        });
    });

    describe("shouldShowBeamForAllChannels", () => {
        const createFrame = (beamTable = STOKES_CUBEFRAME_INFO.beamTable, ...additionalHeaders: CARTA.HeaderEntry.$Properties[]) =>
            new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable,
                fileInfoExtended: {
                    ...STOKES_CUBEFRAME_INFO.fileInfoExtended,
                    headerEntries: [...STOKES_CUBEFRAME_INFO.fileInfoExtended.headerEntries, ...additionalHeaders]
                }
            } as FrameInfo);

        test("returns true for channel-indexed beams without a CASA header marker", () => {
            const frame = createFrame();
            expect(frame.shouldShowBeamForAllChannels).toBe(true);
        });

        test("keeps channel-indexed beams visible with standard beam headers", () => {
            const frame = createFrame(STOKES_CUBEFRAME_INFO.beamTable, {name: "BMAJ", value: "1"}, {name: "BMIN", value: "1"}, {name: "BPA", value: "0"});
            expect(frame.shouldShowBeamForAllChannels).toBe(true);
        });

        test.each([0, 1])("uses channel-0-only beams across the cube for Stokes index %i", stokes => {
            const beamTable = STOKES_CUBEFRAME_INFO.beamTable.filter(beam => beam.channel === 0);
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable,
                fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 144}
            } as FrameInfo);
            frame.setChannels(143, stokes, false);

            expect(frame.shouldShowBeamForAllChannels).toBe(false);
            expect(frame.getBeamProperties({channel: 143, stokes})).toHaveProperty("majorAxis", beamTable[stokes].majorAxis);
            expect(frame.beamAllChannels).toEqual(Array(144).fill(beamTable[stokes]));
            expect(frame.intensityConfig.bmaj).toEqual(Array(144).fill(beamTable[stokes].majorAxis));
        });

        test("does not treat a Stokes-only beam table as per-channel", () => {
            const stokesOnlyBeams = STOKES_CUBEFRAME_INFO.beamTable.slice(0, 2).map(beam => ({...beam, channel: -1}));
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable: stokesOnlyBeams,
                fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 1}
            } as FrameInfo);
            expect(frame.shouldShowBeamForAllChannels).toBe(false);
        });

        test.each([-1, 0])("does not force all panels for a single beam with index %i", index => {
            const globalBeam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: index, stokes: index};
            const frame = createFrame([globalBeam]);
            expect(frame.shouldShowBeamForAllChannels).toBe(false);
        });
    });

    describe("beamAllChannels", () => {
        test.each([
            [-1, 0],
            [-1, 1],
            [0, 0],
            [0, 1]
        ])("preserves single beam intensity conversions for beam index %i and Stokes index %i", (index, stokes) => {
            const globalBeam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: index, stokes: index};
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable: [globalBeam],
                fileInfoExtended: {
                    ...STOKES_CUBEFRAME_INFO.fileInfoExtended,
                    headerEntries: [...STOKES_CUBEFRAME_INFO.fileInfoExtended.headerEntries, {name: "BUNIT", value: "Jy/beam"}]
                }
            } as FrameInfo);
            frame.setChannels(0, stokes, false);

            expect(frame.beamAllChannels).toEqual([globalBeam, globalBeam, globalBeam]);
            const config = frame.intensityConfig;
            expect(config.bmaj).toEqual(Array(3).fill(globalBeam.majorAxis));
            expect(config.bmin).toEqual(Array(3).fill(globalBeam.minorAxis));
            expect(config.freqGHz).toHaveLength(3);
            expect(SpectralDefinition.GetIntensityOptions(config)).toEqual(expect.arrayContaining(["K", "MJy/sr"]));
        });

        test("returns a list of beams from all channels with the current stokes", () => {
            const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
            let beams = frame.beamAllChannels;
            expect(beams).toHaveLength(3);
            expect(beams[1]).toHaveProperty("majorAxis", 0.9315744042396545);
            expect(beams[1]).toHaveProperty("minorAxis", 0.8433324098587036);
            expect(beams[1]).toHaveProperty("pa", 42.5771484375);

            frame.setChannels(0, 1, false);
            beams = frame.beamAllChannels;
            expect(beams).toHaveLength(3);
            expect(beams[2]).toHaveProperty("majorAxis", 0.9315447807312012);
            expect(beams[2]).toHaveProperty("minorAxis", 0.8433027863502502);
            expect(beams[2]).toHaveProperty("pa", 42.58256912231445);
        });
    });

    describe("intensityConfig", () => {
        let mockBeamAllChannels: ReturnType<typeof rs.spyOn>;
        let mockSpectralAxis: ReturnType<typeof rs.spyOn>;
        let mockChannelInfo: ReturnType<typeof rs.spyOn>;
        let mockGetFreqInGHz: ReturnType<typeof rs.spyOn>;
        beforeAll(() => {
            mockBeamAllChannels = rs.spyOn(FrameStore.prototype, "beamAllChannels", "get");
            mockSpectralAxis = rs.spyOn(FrameStore.prototype, "spectralAxis", "get");
            mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get");
            mockGetFreqInGHz = rs.spyOn(SpectralDefinition, "GetFreqInGHz");
        });

        afterAll(() => {
            mockBeamAllChannels.mockRestore();
            mockSpectralAxis.mockRestore();
            mockChannelInfo.mockRestore();
            mockGetFreqInGHz.mockRestore();
        });

        test("returns correct beam config", () => {
            mockBeamAllChannels.mockImplementation(() => [
                {majorAxis: 0.9315811991691589, minorAxis: 0.8433393239974976, pa: 42.576087951660156},
                {channel: 1, majorAxis: 0.9315744042396545, minorAxis: 0.8433324098587036, pa: 42.5771484375},
                {channel: 2, majorAxis: 0.9315680265426636, minorAxis: 0.843326985836029, pa: 42.57808303833008}
            ]);
            mockSpectralAxis.mockImplementation(() => {
                return {type: {code: "FREQ", unit: "GHz"}};
            });
            mockChannelInfo.mockImplementation(() => {
                return {values: [90.73634849111, 90.73631797353188, 90.73628745595375]};
            });
            mockGetFreqInGHz.mockImplementation((a, b) => b);

            const frame = new FrameStore(EMPTYFRAME_INFO);
            const config = frame.intensityConfig;
            expect(config["bmaj"]).toEqual([0.9315811991691589, 0.9315744042396545, 0.9315680265426636]);
            expect(config["bmin"]).toEqual([0.8433393239974976, 0.8433324098587036, 0.843326985836029]);
            expect(config["freqGHz"]).toEqual([90.73634849111, 90.73631797353188, 90.73628745595375]);
        });

        test.each([
            ["m/s", 1e6],
            ["km/s", 1e3]
        ])("uses the frequency of a velocity axis in %s", (unit, velocity) => {
            mockBeamAllChannels.mockReturnValue([{majorAxis: 4, minorAxis: 2}]);
            mockSpectralAxis.mockReturnValue({type: {code: "VRAD", unit}});
            mockChannelInfo.mockReturnValue({values: [velocity]});
            const previousImpl = mockGetFreqInGHz.getMockImplementation();
            mockGetFreqInGHz.mockImplementation((unitStr: string, val: number) => {
                if (unitStr === "GHz") {
                    return val;
                }
                if (unitStr === "Hz") {
                    return val * 1e-9;
                }
                return NaN;
            });
            try {
                const frame = new FrameStore(EMPTYFRAME_INFO);
                frame.restFreqStore.setCustomVal(102);
                frame.restFreqStore.setCustomUnit(FrequencyUnit.GHZ);

                // 102 GHz * (1 - 1000 km/s / c)
                expect(frame.intensityConfig.freqGHz?.[0]).toBeCloseTo(101.65976, 5);
            } finally {
                if (previousImpl) {
                    mockGetFreqInGHz.mockImplementation(previousImpl);
                }
            }
        });

        test("returns NaN frequency for an unrecognized velocity unit", () => {
            mockBeamAllChannels.mockReturnValue([{majorAxis: 4, minorAxis: 2}]);
            mockSpectralAxis.mockReturnValue({type: {code: "VRAD", unit: "cm/s"}});
            mockChannelInfo.mockReturnValue({values: [1e8]});
            const frame = new FrameStore(EMPTYFRAME_INFO);
            frame.restFreqStore.setCustomVal(102);
            frame.restFreqStore.setCustomUnit(FrequencyUnit.GHZ);

            expect(frame.intensityConfig.freqGHz?.[0]).toBeNaN();
        });

        test("returns the beam config for the requested polarization", () => {
            const mockStokesOptions = rs.spyOn(FrameStore.prototype, "stokesOptions", "get").mockReturnValue([
                {value: Polarizations.I, label: "Stokes I"},
                {value: Polarizations.Q, label: "Stokes Q"}
            ]);
            mockChannelInfo.mockReturnValue({indexes: [0, 1, 2], values: [90.73634849111, 90.73631797353188, 90.73628745595375]});

            const config = new FrameStore(STOKES_CUBEFRAME_INFO).getIntensityConfig(Polarizations.Q);
            mockStokesOptions.mockRestore();

            expect(config["bmaj"]).toEqual([0.931560754776001, 0.9315542578697205, 0.9315447807312012]);
            expect(config["bmin"]).toEqual([0.8433191776275635, 0.8433099985122681, 0.8433027863502502]);
        });
    });

    describe("spectral axis with a non-linear algorithm code", () => {
        test("recognizes a WAVE-LOG axis as a vacuum wavelength axis", () => {
            const frame = new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO);
            expect(frame.spectralAxis).toEqual(expect.objectContaining({valid: true, type: {name: "Vacuum wavelength", code: "WAVE", unit: "Angstrom"}, ctype: "WAVE-LOG", specsys: ""}));
            expect(frame.nativeSpectralCoordinate).toBe("Vacuum wavelength (Angstrom)");
            expect(frame.spectralType).toBe(SpectralType.WAVE);
            expect(frame.isSpectralCoordinateConvertible).toBe(true);
        });

        test("flags a WAVE-LOG axis as nonlinear and a linear FREQ axis as linear", () => {
            expect(new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO).isSpectralAxisNonlinear).toBe(true);
            expect(new FrameStore(STOKES_CUBEFRAME_INFO).isSpectralAxisNonlinear).toBe(false);
        });

        test("flags a spectral axis with non-uniform channel spacing as nonlinear", () => {
            const mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockImplementation(() => ({fromWCS: true, values: [1, 2, 4, 8], indexes: [0, 1, 2, 3]}) as any);
            try {
                expect(new FrameStore(STOKES_CUBEFRAME_INFO).isSpectralAxisNonlinear).toBe(true);
                mockChannelInfo.mockImplementation(() => ({fromWCS: true, values: [1, 2, 3, 4], indexes: [0, 1, 2, 3]}) as any);
                expect(new FrameStore(STOKES_CUBEFRAME_INFO).isSpectralAxisNonlinear).toBe(false);
            } finally {
                mockChannelInfo.mockRestore();
            }
        });

        test("opens in the header unit when it is not the standard base unit of the axis", () => {
            const logFrame = new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO);
            expect(logFrame.spectralUnit).toBe(SpectralUnit.ANGSTROM);
            expect(logFrame.spectralUnitSecondary).toBe(SpectralUnit.ANGSTROM);
            expect(logFrame.spectralCoordinate).toBe("Vacuum wavelength (Angstrom)");

            // a frequency axis in Hz keeps CARTA's default of GHz
            const linearFrame = new FrameStore(STOKES_CUBEFRAME_INFO);
            expect(linearFrame.spectralUnit).toBe(SpectralUnit.GHZ);
            expect(linearFrame.spectralCoordinate).toBe("Frequency (GHz)");
        });

        test("offers wavelength and frequency coordinates but no velocity or system conversion without RESTFRQ and SPECSYS", () => {
            const frame = new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO);
            const coordinates = Array.from(frame.spectralCoordsSupported?.keys() ?? []);
            expect(coordinates).toEqual(expect.arrayContaining(["Vacuum wavelength (Angstrom)", "Frequency (GHz)", "Air wavelength (nm)", "Channel"]));
            expect(coordinates).not.toEqual(expect.arrayContaining(["Radio velocity (km/s)"]));
            expect(frame.spectralSystemsSupported).toEqual([]);
            expect(frame.isSpectralSystemConvertible).toBe(false);
        });

        test("shows an unknown spectral type as it is, with channel as the only alternative", () => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({name: "CTYPE3", value: "LAMBDA"}));
            expect(frame.spectralAxis).toEqual(expect.objectContaining({valid: false, ctype: "LAMBDA"}));
            expect(Array.from(frame.spectralCoordsSupported?.keys() ?? [])).toEqual(["LAMBDA (Angstrom)", "Channel"]);
            expect(frame.spectralType).toBeNull();
            expect(frame.spectralCoordinate).toBe("LAMBDA (Angstrom)");
            expect(frame.spectralSystemsSupported).toEqual([]);
        });

        test.each([
            ["empty", {name: "CTYPE3", value: ""}],
            ["missing", undefined]
        ])("shows a spectral axis with an %s CTYPE as channel only", (_, ctypeEntry) => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo(ctypeEntry));
            expect(Array.from(frame.spectralCoordsSupported?.keys() ?? [])).toEqual(["Channel"]);
            expect(frame.spectralType).toBe(SpectralType.CHANNEL);
            expect(frame.spectralTypeSecondary).toBe(SpectralType.CHANNEL);
            expect(frame.spectralCoordinate).toBe("Channel");
            expect(frame.spectralUnitStr).toBe("Channel");
            expect(frame.isCoordChannel).toBe(true);
        });

        test("keeps the native values for a spectral axis without CTYPE that is not the depth axis", () => {
            const mockIsSpectralChannel = rs.spyOn(FrameStore.prototype, "isSpectralChannel", "get").mockReturnValue(false);
            const mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockImplementation(() => ({values: [3621.59598486, 3622.4300286, 3623.264263], indexes: [0, 1, 2]}) as any);
            try {
                const frame = new FrameStore(MakeSpectralAxisFrameInfo({name: "CTYPE3", value: ""}));
                expect(frame.spectralType).toBeNull();
                expect(frame.isCoordChannel).toBe(false);
                expect(Array.from(frame.spectralCoordsSupported?.keys() ?? [])).toContain("Channel");
                expect(Array.from(frame.channelValues)).toEqual([3621.59598486, 3622.4300286, 3623.264263]);
            } finally {
                mockIsSpectralChannel.mockRestore();
                mockChannelInfo.mockRestore();
            }
        });

        test("falls back to the default unit when the header unit does not belong to the spectral type", () => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({name: "CTYPE3", value: "VRAD"}, {name: "CUNIT3", value: "Hz"}));
            expect(frame.spectralUnit).toBe(SpectralUnit.KMS);
            expect(frame.spectralCoordinate).toBe("Radio velocity (km/s)");
            expect(frame.spectralCoordsSupported?.has(frame.spectralCoordinate)).toBe(true);
        });

        test("omits the missing spectral system from the converted cursor info of frequency and velocity axes", () => {
            const mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockImplementation(() => ({values: [1, 2, 3]}) as any);
            try {
                // FREQ in Hz and VRAD in m/s take the conversion branches (unit differs from the default), with no SPECSYS to name
                const frequencyFrame = new FrameStore(STOKES_CUBEFRAME_INFO);
                expect(frequencyFrame.spectralSystem).toBeNull();
                expect(frequencyFrame.getFreqWithChannel(0).spectralString).toMatch(/^Frequency: /);
                const velocityFrame = new FrameStore(MakeSpectralAxisFrameInfo({name: "CTYPE3", value: "VRAD"}, {name: "CUNIT3", value: "m/s"}));
                expect(velocityFrame.getFreqWithChannel(0).spectralString).toMatch(/^Velocity: /);
            } finally {
                mockChannelInfo.mockRestore();
            }
        });

        test("names the recognized type and omits the missing spectral system in the cursor info", () => {
            const mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockImplementation(() => ({values: [3621.59598486, 3622.4300286, 3623.264263]}) as any);
            try {
                const frame = new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO);
                expect(frame.getFreqWithChannel(1).spectralString).toBe("Vacuum wavelength: 3622.4300 Angstrom");
            } finally {
                mockChannelInfo.mockRestore();
            }
        });
    });

    describe("swapped spectral WCS updates", () => {
        beforeEach(() => {
            rs.clearAllMocks();
            (AST.makeSwappedFrameSet as Mock).mockReturnValue(1);
        });

        test("reapplies spectral unit and system when the swapped WCS is rebuilt", () => {
            // Construct with EMPTYFRAME_INFO to avoid triggering the isSwappedZ constructor path
            // (which calls unmocked AST internals), then swap in the real frameInfo before testing.
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["frameInfo"] = ROTATED_STOKES_CUBEFRAME_INFO;
            frame["wcsInfo3D"] = 11;
            frame["wcsInfo"] = 7;
            frame["requiredChannel"] = 4;
            frame["spectralType"] = SpectralType.FREQ;
            frame["spectralUnit"] = SpectralUnit.GHZ;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            frame["restFreqStore"] = {restFreqInHz: undefined};

            frame["updateDirAxisInfo"]();
            expect(frame.isSwappedZ).toBe(true);
            expect(frame.spectralAxis).toEqual(expect.objectContaining({valid: true}));
            frame.updateSpectralVsDirectionWcs();

            const lastSettings = (AST.set as Mock).mock.calls.at(-1)?.[1];
            expect(lastSettings).toContain("Format(1)=dms.*");
            expect(lastSettings).toContain('Unit(1)=""');
            expect(lastSettings).toContain("Unit(2)=GHz");
            expect(lastSettings).toContain("StdOfRest=LSRK");
            expect(lastSettings).toContain("Label(2)=[LSRK] Frequency");
        });
    });

    describe("axis zoom", () => {
        test("sets zoomAxis and copies to spatialReference", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO);
            const spatialRef = new FrameStore(EMPTYFRAME_INFO);
            frame["spatialReference"] = spatialRef;

            expect(frame.zoomAxis).toBe("x");
            frame.setZoomAxis("x");
            expect(frame.zoomAxis).toBe("x");
            expect(spatialRef.zoomAxis).toBe("x");
        });

        test("defaults PV and rotated cube zoom to the spectral axis", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO);
            frame["frameInfo"] = {
                ...EMPTYFRAME_INFO,
                fileInfoExtended: {
                    ...EMPTYFRAME_INFO.fileInfoExtended,
                    axesNumbers: {spatialX: 1, spatialY: 2},
                    headerEntries: [
                        {name: "CTYPE1", value: "OFFSET"},
                        {name: "CTYPE2", value: "FREQ"}
                    ]
                }
            } as any;
            expect(frame.defaultZoomAxis).toBe("y");

            frame["frameInfo"] = {
                ...frame["frameInfo"],
                fileInfoExtended: {
                    ...frame["frameInfo"].fileInfoExtended,
                    headerEntries: [
                        {name: "CTYPE1", value: "VRAD"},
                        {name: "CTYPE2", value: "DISTANCE"}
                    ]
                }
            } as any;
            expect(frame.defaultZoomAxis).toBe("x");

            frame["frameInfo"] = ROTATED_STOKES_CUBEFRAME_INFO;
            expect(frame.defaultZoomAxis).toBe("y");
        });

        test("initializes preview zoom axis to the spectral axis", () => {
            const frameInfo = {
                ...EMPTYFRAME_INFO,
                preview: true,
                fileInfoExtended: {
                    ...EMPTYFRAME_INFO.fileInfoExtended,
                    axesNumbers: {spatialX: 1, spatialY: 2},
                    headerEntries: [
                        {name: "CTYPE1", value: "RA---SIN"},
                        {name: "CTYPE2", value: "FREQ"}
                    ]
                }
            } as any;
            const frame = new FrameStore(frameInfo);
            expect(frame.zoomAxis).toBe("y");
        });

        test("uses independent zoom levels for preview frames", () => {
            const frame = new FrameStore({...EMPTYFRAME_INFO, preview: true});

            frame.setAxisZoom(2, 4);

            expect(frame.effectiveZoomLevel).toEqual({x: 2, y: 4});
        });

        test("preserves preview zoom changes during decompression", () => {
            const frame = new FrameStore({
                ...EMPTYFRAME_INFO,
                preview: true,
                fileInfoExtended: {
                    ...EMPTYFRAME_INFO.fileInfoExtended,
                    width: 2,
                    height: 2
                }
            } as any);
            const decompressPreviewRasterData = rs.spyOn(TileService.prototype, "decompressPreviewRasterData").mockImplementation(() => undefined);
            const generator = frame.updatePreviewData({} as any);

            try {
                expect(generator.next().done).toBe(false);
                frame.setAxisZoom(3, 4);
                generator.next();

                expect(frame.effectiveZoomLevel).toEqual({x: 3, y: 4});
            } finally {
                decompressPreviewRasterData.mockRestore();
            }
        });

        test("keeps the preview bounds when one of them is zero", () => {
            const frame = new FrameStore({...EMPTYFRAME_INFO, preview: true});
            const decompressPreviewRasterData = rs.spyOn(TileService.prototype, "decompressPreviewRasterData").mockImplementation(() => undefined);
            const generator = frame.updatePreviewData({histogramBounds: {min: 0, max: 2}} as any);

            try {
                generator.next();
                generator.next();

                expect([frame.renderConfig.previewHistogramMin, frame.renderConfig.previewHistogramMax]).toEqual([0, 2]);
            } finally {
                decompressPreviewRasterData.mockRestore();
            }
        });

        test("uses independent zoom levels for rotated spectral cubes", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["frameInfo"] = ROTATED_STOKES_CUBEFRAME_INFO;

            expect(frame.isAxisZoomable).toBe(true);
            frame.setAxisZoom(2, 4);

            expect(frame.effectiveZoomLevel).toEqual({x: 2, y: 4});
        });
    });

    describe("spectral value conversion helpers", () => {
        test("converts an explicit setting WCS value to frequency in MHz", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["spectralFrame"] = 1;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.transformSpectralPoint as Mock).mockReturnValueOnce(12).mockReturnValueOnce(34);

            expect(frame.convertSettingWCSToFreqMHz(500, SpectralType.AWAV, SpectralUnit.NM)).toBe(34);
            expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(1, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 500, false);
            expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(2, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, 12);
        });

        test("converts frequency in MHz to an explicit setting WCS", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["spectralFrame"] = 1;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.transformSpectralPoint as Mock).mockReturnValueOnce(12).mockReturnValueOnce(34);

            expect(frame.convertFreqMHzToSettingWCS(100, SpectralType.AWAV, SpectralUnit.NM)).toBe(34);
            expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(1, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, 100, false);
            expect(AST.transformSpectralPoint).toHaveBeenNthCalledWith(2, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, 12);
        });

        test("converts setting WCS arrays to frequency with two batched transforms", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["spectralFrame"] = 1;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.transformSpectralPointArray as Mock).mockReturnValueOnce(new Float64Array([12, 24])).mockReturnValueOnce(new Float64Array([34, 68]));

            expect(frame.convertSettingWCSToFreqMHzArray([500, 1000], SpectralType.AWAV, SpectralUnit.NM)).toEqual([34, 68]);
            expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(1, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, [500, 1000], false);
            expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(2, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, new Float64Array([12, 24]));
        });

        test("converts frequency arrays to setting WCS with two batched transforms", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["spectralFrame"] = 1;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.transformSpectralPointArray as Mock).mockReturnValueOnce(new Float64Array([12, 24])).mockReturnValueOnce(new Float64Array([34, 68]));

            expect(frame.convertFreqMHzToSettingWCSArray([100, 200], SpectralType.AWAV, SpectralUnit.NM)).toEqual([34, 68]);
            expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(1, 1, SpectralType.FREQ, SpectralUnit.MHZ, SpectralSystem.LSRK, [100, 200], false);
            expect(AST.transformSpectralPointArray).toHaveBeenNthCalledWith(2, 1, SpectralType.AWAV, SpectralUnit.NM, SpectralSystem.LSRK, new Float64Array([12, 24]));
        });

        test("stops an array conversion when the AST wrapper reports invalid output", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO) as Record<string, any>;
            frame["spectralFrame"] = 1;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.transformSpectralPointArray as Mock).mockReturnValueOnce(new Float64Array([NaN, NaN]));

            expect(frame.convertSettingWCSToFreqMHzArray([500, 1000], SpectralType.AWAV, SpectralUnit.NM)).toBeUndefined();
            expect(AST.transformSpectralPointArray).toHaveBeenCalledTimes(1);
        });
    });

    const pvFrameInfo: FrameInfo = {
        fileId: 0,
        directory: "",
        hdu: "",
        fileInfo: {HDUList: ["0"], name: "", size: 17280, type: 3} as any,
        fileInfoExtended: {
            dimensions: 2,
            height: 2,
            width: 2,
            depth: 1,
            stokes: 0,
            axesNumbers: {spatialX: 1, spatialY: 2, spectral: 2},
            headerEntries: [
                {name: "CTYPE1", value: "OFFSET"},
                {name: "CRVAL1", value: "0", entryType: 1, numericValue: 0},
                {name: "CDELT1", value: "1", entryType: 1, numericValue: 1},
                {name: "CRPIX1", value: "1", entryType: 1, numericValue: 1},
                {name: "CUNIT1", value: "arcsec"},
                {name: "CTYPE2", value: "FREQ"},
                {name: "CRVAL2", value: "1.42040575E9", entryType: 1, numericValue: 1420405750},
                {name: "CDELT2", value: "100000", entryType: 1, numericValue: 100000},
                {name: "CRPIX2", value: "1", entryType: 1, numericValue: 1},
                {name: "CUNIT2", value: "Hz"},
                {name: "RESTFRQ", value: "1.42040575E9", entryType: 1, numericValue: 1420405750},
                {name: "SPECSYS", value: "LSRK"}
            ]
        } as any,
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable: [],
        lelExpr: false,
        generated: false
    };

    describe("rest-frame conversion settings", () => {
        const configureFrameSetIndexMocks = (initialNframe: number = 2, initialCurrent: number = 2) => {
            let nframe = initialNframe;
            let current = initialCurrent;
            (AST.getString as Mock).mockImplementation((_object: unknown, attribute: string) => {
                if (attribute === "Current") {
                    return `${current}`;
                }
                if (attribute === "Nframe") {
                    return `${nframe}`;
                }
                return "mock";
            });
            (AST.addFrame as Mock).mockImplementation(() => {
                current = ++nframe;
            });
        };

        beforeEach(() => {
            configureFrameSetIndexMocks();
        });

        test("defaults PV shift input to radio radial velocity", () => {
            const frame = new FrameStore(pvFrameInfo);

            expect(frame.restFrameShiftMode).toBe(RestFrameShiftMode.RADIAL_VELOCITY);
            expect(frame.restFrameVelocityConvention).toBe(VelocityConvention.RADIO);
            expect(frame.restFrameRadialVelocity).toBe(0);
        });

        test("initializes PV shift input from preferences", () => {
            const preferenceStore = PreferenceStore.Instance;
            preferenceStore.preferences.set(PreferenceKeys.SILENT_IMAGE_VIEW_REST_FRAME_SHIFT_MODE, RestFrameShiftMode.REDSHIFT);
            preferenceStore.preferences.set(PreferenceKeys.SILENT_IMAGE_VIEW_REST_FRAME_VELOCITY_CONVENTION, VelocityConvention.OPTICAL);
            preferenceStore.preferences.set(PreferenceKeys.SILENT_SPECTRAL_PROFILER_REST_FRAME_SHIFT_MODE, RestFrameShiftMode.RADIAL_VELOCITY);
            preferenceStore.preferences.set(PreferenceKeys.SILENT_SPECTRAL_PROFILER_REST_FRAME_VELOCITY_CONVENTION, VelocityConvention.RELATIVISTIC);

            const frame = new FrameStore(pvFrameInfo);

            expect(frame.restFrameShiftMode).toBe(RestFrameShiftMode.REDSHIFT);
            expect(frame.restFrameVelocityConvention).toBe(VelocityConvention.OPTICAL);

            preferenceStore.preferences.delete(PreferenceKeys.SILENT_IMAGE_VIEW_REST_FRAME_SHIFT_MODE);
            preferenceStore.preferences.delete(PreferenceKeys.SILENT_IMAGE_VIEW_REST_FRAME_VELOCITY_CONVENTION);
            preferenceStore.preferences.delete(PreferenceKeys.SILENT_SPECTRAL_PROFILER_REST_FRAME_SHIFT_MODE);
            preferenceStore.preferences.delete(PreferenceKeys.SILENT_SPECTRAL_PROFILER_REST_FRAME_VELOCITY_CONVENTION);
        });

        test("tracks and validates rest-frame shift settings", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.FREQ;

            expect(frame.isRestFrameSupported).toBe(true);
            frame.setRestFrameEnabled(true);
            frame.setRestFrameRedshift(1);

            expect(frame.isRestFrameActive).toBe(true);
            expect(frame.restFrameFactor).toBe(2);

            frame.setRestFrameShiftMode(RestFrameShiftMode.RADIAL_VELOCITY);
            frame.setRestFrameVelocityConvention(VelocityConvention.OPTICAL);
            frame.setRestFrameRadialVelocity(299792.458);

            expect(frame.restFrameRedshift).toBe(1);
            expect(frame.restFrameRadialVelocity).toBeCloseTo(299792.458, 3);
        });

        test("shows a typed relativistic radial velocity as it was typed", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.FREQ;
            frame.setRestFrameShiftMode(RestFrameShiftMode.RADIAL_VELOCITY);
            frame.setRestFrameVelocityConvention(VelocityConvention.RELATIVISTIC);
            frame.setRestFrameShift(-500);

            expect(frame.restFrameRadialVelocity).toBe(-500);
        });

        test("disables rest-frame conversion for channel coordinates", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.FREQ;
            frame.setRestFrameEnabled(true);
            frame["spectralType"] = SpectralType.CHANNEL;
            frame.setRestFrameEnabled(true);

            expect(frame.isRestFrameSupported).toBe(false);
            expect(frame.isRestFrameEnabled).toBe(false);
            expect(frame.isRestFrameActive).toBe(false);
        });

        test("converts observed spectral values to rest frame correctly", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame.setRestFrameEnabled(true);
            frame.setRestFrameRedshift(0.5);

            // FREQ
            frame["spectralType"] = SpectralType.FREQ;
            frame["spectralUnit"] = SpectralUnit.GHZ;
            expect(frame.convertObservedSpectralValueToRestFrame(10)).toBeCloseTo(15);

            // WAVE
            frame["spectralType"] = SpectralType.WAVE;
            frame["spectralUnit"] = SpectralUnit.UM;
            expect(frame.convertObservedSpectralValueToRestFrame(15)).toBeCloseTo(10);

            // VRAD
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            expect(frame.convertObservedSpectralValueToRestFrame(0)).toBeCloseTo(-149896.229);

            // VOPT
            frame["spectralType"] = SpectralType.VOPT;
            frame["spectralUnit"] = SpectralUnit.KMS;
            expect(frame.convertObservedSpectralValueToRestFrame(0)).toBeCloseTo(-99930.81933);
        });

        test("applies PV WCS mappings when rest-frame conversion is enabled", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.scaleMap2D as Mock).mockClear();
            (AST.shiftMap2D as Mock).mockClear();
            (AST.addFrame as Mock).mockClear();
            (AST.setI as Mock).mockClear();

            frame.setRestFrameRedshift(0.5);
            frame.setRestFrameEnabled(true);

            expect(AST.scaleMap2D).toHaveBeenCalledWith(1, 1.5);
            expect(AST.shiftMap2D).toHaveBeenCalledWith(0, -149896.229);
            expect(AST.addFrame).toHaveBeenCalledTimes(2);
            expect(AST.setI).toHaveBeenCalledWith(expect.anything(), "Current", 4);
        });

        test("applies the custom RestFreq before caching the spectral frame", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            frame["restFreqStore"] = {restFreqInHz: 1.3e9};
            (AST.set as Mock).mockClear();
            (AST.getSpectralFrame as Mock).mockClear();

            frame.applyPVWcsSettings();

            const restFreqCallIndex = (AST.set as Mock).mock.calls.findIndex(call => `${call[1]}`.includes("RestFreq=1300000000 Hz"));
            const spectralFrameCallOrder = (AST.getSpectralFrame as Mock).mock.invocationCallOrder.at(-1);
            expect(restFreqCallIndex).toBeGreaterThanOrEqual(0);
            expect(spectralFrameCallOrder).toBeDefined();
            expect((AST.set as Mock).mock.invocationCallOrder[restFreqCallIndex]).toBeLessThan(spectralFrameCallOrder as number);
            expect(frame["spectralFrame"]).toBe(1);
        });

        test("releases the PV FitsChan after building a FrameSet", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            const fitsChan = 41;
            (AST.emptyFitsChan as Mock).mockReturnValue(fitsChan);
            (AST.deleteObject as Mock).mockClear();

            frame["initPVFrame"]();

            expect(AST.deleteObject).toHaveBeenCalledWith(fitsChan);
        });

        test("releases the PV FitsChan when building a FrameSet fails", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            const fitsChan = 42;
            (AST.emptyFitsChan as Mock).mockReturnValue(fitsChan);
            (AST.getFrameFromFitsChan as Mock).mockImplementationOnce(() => {
                throw new Error("failed to parse PV WCS");
            });
            (AST.deleteObject as Mock).mockClear();

            expect(() => frame["initPVFrame"]()).toThrow("failed to parse PV WCS");
            expect(AST.deleteObject).toHaveBeenCalledWith(fitsChan);
        });

        test("uses the actual FrameSet indices when adding rest-frame mappings", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            frame["isRestFrameEnabled"] = true;
            frame["restFrameRedshift"] = 0.5;
            configureFrameSetIndexMocks(3, 2);
            (AST.addFrame as Mock).mockClear();
            (AST.setI as Mock).mockClear();

            frame["addRestFrameWcsFrames"](1);

            expect(AST.addFrame).toHaveBeenNthCalledWith(1, 1, 2, expect.anything(), expect.anything());
            expect(AST.addFrame).toHaveBeenNthCalledWith(2, 1, 4, expect.anything(), expect.anything());
            expect(AST.setI).toHaveBeenCalledWith(1, "Current", 5);
        });

        test("uses a non-linear AST mapping for AWAV rest-frame conversion", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.AWAV;
            frame["spectralUnit"] = SpectralUnit.NM;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            configureFrameSetIndexMocks(3, 2);
            (AST.getSpectralFrame as Mock).mockClear();
            (AST.getSpectralFrame as Mock).mockReturnValueOnce(101).mockReturnValueOnce(102).mockReturnValueOnce(103);
            (AST.createRestFrameMapping2D as Mock).mockClear();
            (AST.scaleMap2D as Mock).mockClear();
            (AST.shiftMap2D as Mock).mockClear();
            (AST.addFrame as Mock).mockClear();
            (AST.setI as Mock).mockClear();
            (AST.deleteObject as Mock).mockClear();

            frame.setRestFrameRedshift(1);
            frame.setRestFrameEnabled(true);

            expect(AST.createRestFrameMapping2D).toHaveBeenCalledWith(103, 2, 2);
            expect(AST.scaleMap2D).not.toHaveBeenCalled();
            expect(AST.shiftMap2D).not.toHaveBeenCalled();
            expect(AST.addFrame).toHaveBeenCalledTimes(1);
            expect(AST.addFrame).toHaveBeenCalledWith(expect.anything(), 2, expect.anything(), expect.anything());
            expect(AST.setI).toHaveBeenCalledWith(expect.anything(), "Current", 4);
            expect(AST.deleteObject).toHaveBeenCalledWith(103);
        });

        test("preserves a velocity scale close to the lower redshift limit", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            const redshift = -0.999999999999;
            (AST.scaleMap2D as Mock).mockClear();

            frame.setRestFrameRedshift(redshift);
            frame.setRestFrameEnabled(true);

            expect(AST.scaleMap2D).toHaveBeenLastCalledWith(1, 1 + redshift);
        });

        test("preserves axis units with rest frame annotation on label when rest-frame conversion is enabled", () => {
            const frame = new FrameStore(pvFrameInfo) as Record<string, any>;
            frame["spectralType"] = SpectralType.VRAD;
            frame["spectralUnit"] = SpectralUnit.KMS;
            frame["spectralSystem"] = SpectralSystem.LSRK;
            (AST.set as Mock).mockClear();
            (AST.getString as Mock).mockImplementation((...args: unknown[]) => {
                switch (args[1]) {
                    case "Label(1)":
                        return "Offset";
                    case "Label(2)":
                        return "[LSRK] Radio velocity";
                    case "Unit(1)":
                        return "arcsec";
                    case "Unit(2)":
                        return "km/s";
                    case "Current":
                        return "2";
                    case "Nframe":
                        return "2";
                    default:
                        return "mock";
                }
            });

            frame.setRestFrameRedshift(0.5);
            frame.setRestFrameEnabled(true);

            expect(AST.set).toHaveBeenCalledWith(expect.anything(), expect.stringContaining("Unit(2)=km/s"));
            expect(AST.set).toHaveBeenCalledWith(expect.anything(), expect.stringContaining("Label(2)=[LSRK] Radio velocity"));
            expect(AST.set).toHaveBeenCalledWith(expect.anything(), "Label(1)=Offset");
            expect(AST.set).toHaveBeenCalledWith(expect.anything(), "Label(2)=[LSRK] Radio velocity (km/s) (rest frame)");
            expect(AST.set).toHaveBeenCalledWith(expect.anything(), "Unit(1)=arcsec");
            expect(AST.set).toHaveBeenCalledWith(expect.anything(), 'Unit(2)=""');
        });
    });

    describe("obsTimeMjdUtc", () => {
        test("prefers MJD-OBS over DATE-OBS", () => {
            const frame = new FrameStore(OBS_TIME_FRAME_INFO);
            expect(frame.obsTimeMjdUtc).toBe(59000.25);
            expect(AST.parseDateToMJD).not.toHaveBeenCalled();
        });

        test("falls back to DATE-OBS parsed in the TIMESYS scale", () => {
            const frameInfo = {
                ...OBS_TIME_FRAME_INFO,
                fileInfoExtended: {
                    ...OBS_TIME_FRAME_INFO.fileInfoExtended,
                    headerEntries: (OBS_TIME_FRAME_INFO.fileInfoExtended.headerEntries as any[]).filter(entry => entry.name !== "MJD-OBS")
                } as any
            };
            (AST.parseDateToMJD as Mock).mockReturnValue(59000.25);
            (AST.convertMJD as Mock).mockImplementation(mjd => mjd);

            const frame = new FrameStore(frameInfo);
            expect(frame.obsTimeMjdUtc).toBe(59000.25);
            expect(AST.parseDateToMJD).toHaveBeenCalledWith("2020-05-31T06:00:00", "UTC");
        });

        test("returns undefined without time headers", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO);
            expect(frame.obsTimeMjdUtc).toBeUndefined();
        });
    });
});

describe("FrameStore.getRegionProperties", () => {
    const ellipse = {
        regionId: 1,
        regionType: CARTA.RegionType.ELLIPSE,
        controlPoints: [
            {x: 320, y: 400},
            {x: 100, y: 50}
        ],
        rotation: 30
    };
    const getProperties = (wcsProperties: string | undefined, isValidWcs: boolean = true): string[] =>
        FrameStore.prototype.getRegionProperties.call(
            {
                isValidWcs,
                getRegion: (regionId: number) => (regionId === ellipse.regionId ? ellipse : undefined),
                getRegionFrameProperties: (region: typeof ellipse) => ({controlPoints: region.controlPoints, rotation: region.rotation}),
                genRegionWcsProperties: () => wcsProperties
            },
            ellipse.regionId
        );

    test("returns the image and the world definition of the region", () => {
        const world = 'ellipse(wcs:ICRS)[[18:20:21.0000000240, -16:12:10.0000000440], [40.0000000000", 20.0000000000"], 30.000000deg]';
        const properties = getProperties(world);
        expect(properties).toHaveLength(2);
        expect(properties[0]).toMatch(/^ellipse\[\[320\.000000pix, 400\.000000pix\]/);
        expect(properties[1]).toBe(world);
    });

    test("with the real generator, adds the world definition in IMG display mode in the image's default system", async () => {
        const overlay = AppStore.Instance.overlaySettings.global;
        const previousSystem = overlay.system;
        const wcsCopy = {copy: true};
        rs.spyOn(AST, "copy").mockReturnValue(wcsCopy as unknown as AST.FrameSet);
        const deleteObject = rs.spyOn(AST, "deleteObject");
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO) as unknown as {
            isValidWcs: boolean;
            wcsInfoForTransformation: unknown;
            defaultWcsSystem: SystemType;
            getRegion: (regionId: number) => unknown;
            getRegionProperties: (regionId: number) => string[];
        };
        frame.isValidWcs = true;
        frame.wcsInfoForTransformation = {};
        frame.defaultWcsSystem = SystemType.Galactic;
        frame.getRegion = (regionId: number) => (regionId === ellipse.regionId ? ellipse : undefined);
        overlay.setValidWcs(true);
        try {
            await overlay.setSystem(SystemType.FK5);
            const worldMode = frame.getRegionProperties(ellipse.regionId);
            expect(worldMode).toHaveLength(2);
            expect(worldMode[1]).toMatch(/^ellipse\(wcs:FK5\)\[\[/);

            await overlay.setSystem(SystemType.Image);
            expect(AppStore.Instance.overlaySettings.isImgCoordinates).toBe(true);
            const imgMode = frame.getRegionProperties(ellipse.regionId);
            expect(imgMode).toHaveLength(2);
            expect(imgMode[0]).toBe(worldMode[0]);
            expect(imgMode[1]).toMatch(/^ellipse\(wcs:GALACTIC\)\[\[0deg, 0deg\], /);
            expect(deleteObject).toHaveBeenCalledWith(wcsCopy);
        } finally {
            await overlay.setSystem(previousSystem);
            overlay.setValidWcs(false);
        }
    });

    test("marks coordinates in the degrees format with deg, per axis", async () => {
        const {global: overlay, numbers} = AppStore.Instance.overlaySettings;
        const previousSystem = overlay.system;
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO) as unknown as {
            isValidWcs: boolean;
            wcsInfoForTransformation: unknown;
            getRegion: (regionId: number) => unknown;
            getRegionProperties: (regionId: number) => string[];
        };
        frame.isValidWcs = true;
        frame.wcsInfoForTransformation = {};
        frame.getRegion = (regionId: number) => (regionId === ellipse.regionId ? ellipse : undefined);
        overlay.setValidWcs(true);
        numbers.setValidWcs(true);
        numbers.setCustomFormat(true);
        try {
            await overlay.setSystem(SystemType.ICRS);
            numbers.setFormatX(NumberFormatType.Degrees);
            numbers.setFormatY(NumberFormatType.Degrees);
            expect(frame.getRegionProperties(ellipse.regionId)[1]).toMatch(/^ellipse\(wcs:ICRS\)\[\[0deg, 0deg\], /);

            numbers.setFormatX(NumberFormatType.HMS);
            numbers.setFormatY(NumberFormatType.DMS);
            expect(frame.getRegionProperties(ellipse.regionId)[1]).toMatch(/^ellipse\(wcs:ICRS\)\[\[0, 0\], /);

            numbers.setFormatX(NumberFormatType.HMS);
            numbers.setFormatY(NumberFormatType.Degrees);
            expect(frame.getRegionProperties(ellipse.regionId)[1]).toMatch(/^ellipse\(wcs:ICRS\)\[\[0, 0deg\], /);
        } finally {
            numbers.setFormatX(NumberFormatType.Degrees);
            numbers.setFormatY(NumberFormatType.Degrees);
            numbers.setCustomFormat(false);
            numbers.setValidWcs(false);
            await overlay.setSystem(previousSystem);
            overlay.setValidWcs(false);
        }
    });

    test("returns no region lines for a region that does not exist", () => {
        expect(new FrameStore(STOKES_CUBEFRAME_INFO).getRegionProperties(99)).toEqual([]);
    });

    test("omits the world definition when none can be generated, e.g. in IMG display mode", () => {
        const properties = getProperties(undefined);
        expect(properties).toHaveLength(1);
        expect(properties[0]).toMatch(/^ellipse\[\[/);
        expect(getProperties("unused", false)).toHaveLength(1);
    });
});

describe("FrameStore.previewCursorValue", () => {
    test("shows a blank pixel of a PV preview as NaN", () => {
        const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, preview: true} as FrameInfo);
        // The decoder writes -FLT_MAX for a blank pixel
        frame.setPreviewPVRasterData(new Float32Array([1, -3.4028234663852886e38, 3, 4]), true);
        runInAction(() => (frame.cursorInfo = {posImageSpace: {x: 0, y: 0}} as any));
        expect(frame.previewCursorValue?.value).toBe(1);
        runInAction(() => (frame.cursorInfo = {posImageSpace: {x: 1, y: 0}} as any));
        expect(frame.previewCursorValue?.value).toBeNaN();
    });
});

describe("FrameStore spectral text of a channel", () => {
    // A frame of which the spectral axis has the given header cards. The frame has a WCS, and AST converts every value to 7.
    const makeFrame = (cards: {name: string; value: string}[], axesNumbers: object = {}): FrameStore => {
        const names = cards.map(card => card.name);
        const {fileInfoExtended} = STOKES_CUBEFRAME_INFO;
        const frame = new FrameStore({
            ...STOKES_CUBEFRAME_INFO,
            fileInfoExtended: {
                ...fileInfoExtended,
                axesNumbers: {...fileInfoExtended.axesNumbers, ...axesNumbers},
                headerEntries: [...fileInfoExtended.headerEntries.filter(entry => !names.includes(entry.name ?? "")), ...cards]
            }
        } as FrameInfo);
        runInAction(() => {
            frame.wcsInfo3D = 1 as AST.FrameSet;
            frame.spectralFrame = 1 as AST.SpecFrame;
        });
        rs.spyOn(AST, "transformSpectralPoint").mockReturnValue(7);
        return frame;
    };

    afterEach(() => rs.restoreAllMocks());

    test("shows no velocity for a frequency axis without a rest frequency", () => {
        rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockReturnValue({fromWCS: true, values: [1e11]} as any);
        const frame = makeFrame([]);
        expect(frame.getFreqWithChannel(0).velocityString).toBe("");

        frame.restFreqStore.setCustomVal(102);
        expect(frame.getFreqWithChannel(0).velocityString).toBe("Velocity: 7.0000 km/s");
    });

    test("shows no frequency for a velocity axis without a rest frequency", () => {
        rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockReturnValue({fromWCS: true, values: [1000]} as any);
        const frame = makeFrame([
            {name: "CTYPE3", value: "VRAD"},
            {name: "CUNIT3", value: "km/s"}
        ]);
        expect(frame.getFreqWithChannel(0)).toMatchObject({spectralString: "Radio velocity: 1000.0000 km/s", freqString: ""});

        frame.restFreqStore.setCustomVal(102);
        expect(frame.getFreqWithChannel(0).freqString).toBe("Frequency: 7.0000 GHz");
    });

    test("keeps the digits of a wavelength in m", () => {
        rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockReturnValue({fromWCS: true, values: [5e-7, 5.01e-7]} as any);
        const frame = makeFrame([
            {name: "CTYPE3", value: "WAVE"},
            {name: "CUNIT3", value: "m"}
        ]);
        expect(frame.getFreqWithChannel(0).spectralString).toBe("Vacuum wavelength: 5.000000e-7 m");
        expect(frame.getFreqWithChannel(1).spectralString).toBe("Vacuum wavelength: 5.010000e-7 m");
    });

    test("keeps fixed notation on a zero-crossing velocity axis in km/s", () => {
        rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockReturnValue({fromWCS: true, values: [-10, -0.05, 1.7763568394002505e-15, 10]} as any);
        const frame = makeFrame([
            {name: "CTYPE3", value: "VRAD"},
            {name: "CUNIT3", value: "km/s"}
        ]);
        expect(frame.getFreqWithChannel(1).spectralString).toBe("Radio velocity: -0.0500 km/s");
        expect(frame.getFreqWithChannel(2).spectralString).toBe("Radio velocity: 0.0000 km/s");
    });

    test("returns empty strings without calling AST for a non-finite channel", () => {
        const frame = makeFrame([]);
        (AST.transformSpectralPoint as Mock).mockClear();
        expect(frame.getFreqWithChannel(NaN)).toEqual({spectralString: "", velocityString: "", freqString: ""});
        expect(AST.transformSpectralPoint).not.toHaveBeenCalled();
    });

    test("shows the frequency at the cursor if the frequency is on the x axis", () => {
        // Pixel n of the x axis has the frequency 100 + n Hz. The image has 3 planes.
        rs.spyOn(AST, "transform3DPointArrays").mockImplementation((_transform: unknown, x: Float64Array, y: Float64Array, z: Float64Array) => ({x: x.map(pixel => 100 + pixel), y, z}));
        rs.spyOn(FrameStore.prototype, "spectralAxis", "get").mockReturnValue({valid: true, type: {name: "Frequency", code: "FREQ", unit: "Hz"}, ctype: "FREQ", specsys: "", value: 0});
        rs.spyOn(FrameStore.prototype, "isSpectralCoordinateConvertible", "get").mockReturnValue(false);
        const frame = makeFrame([], {spatialX: 3, spatialY: 2, spectral: 1, depth: 3});
        expect(frame.isSwappedZ).toBe(true);
        expect(frame.getFreqWithChannel(50).spectralString).toBe("Frequency: 150.0000 Hz");
    });
});

describe("FrameStore cursor info", () => {
    const {global: overlay, numbers} = AppStore.Instance.overlaySettings;
    let previousSystem: SystemType;

    beforeEach(async () => {
        previousSystem = overlay.system;
        rs.spyOn(AST, "transformPoint").mockImplementation((_frame: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_frame: unknown, x: number, y: number) => ({x, y}));
        // Name each coordinate after the system that formats it.
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_frame: unknown, x: number, y: number, format: string) => {
            const system = /System=(\w+)/.exec(format)?.[1];
            return {x: `${system} ${x}`, y: `${system} ${y}`};
        });
        overlay.setValidWcs(true);
        numbers.setValidWcs(true);
        await overlay.setSystem(SystemType.ICRS);
    });

    afterEach(async () => {
        rs.restoreAllMocks();
        numbers.setValidWcs(false);
        await overlay.setSystem(previousSystem);
        overlay.setValidWcs(false);
    });

    test("shows the cursor in the new system without a cursor move", async () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        runInAction(() => {
            frame.isValidWcs = true;
            frame.cursorInfo = frame.getCursorInfo({x: 10, y: 20});
        });
        expect(frame.cursorInfo?.infoWCS).toMatchObject({x: "ICRS 10", y: "ICRS 20"});

        await overlay.setSystem(SystemType.Galactic);

        expect(frame.cursorInfo?.infoWCS).toMatchObject({x: "GALACTIC 10", y: "GALACTIC 20"});
        expect(frame.cursorInfo?.posImageSpace).toEqual({x: 10, y: 20});
    });
});

describe("FrameStore.genRegionWcsProperties output", () => {
    const {global: overlay, numbers} = AppStore.Instance.overlaySettings;
    const badX = 999;
    let previousSystem: SystemType;

    const makeFrame = () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO) as unknown as {
            isValidWcs: boolean;
            wcsInfoForTransformation: unknown;
            pixelUnitSizeArcsec: {x: number; y: number};
            cursorInfo: unknown;
            genRegionWcsProperties: (regionType: CARTA.RegionType, controlPoints: {x: number; y: number}[], rotation: number, regionId?: number) => string;
        };
        frame.isValidWcs = true;
        frame.wcsInfoForTransformation = {};
        frame.pixelUnitSizeArcsec = {x: 2, y: 3};
        runInAction(() => {
            frame.cursorInfo = {infoWCS: {x: "1:00:00", y: "2:00:00"}};
        });
        return frame;
    };

    beforeEach(async () => {
        previousSystem = overlay.system;
        rs.spyOn(AST, "transformPoint").mockImplementation((_frame: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_frame: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_frame: unknown, x: number, y: number) => (x === badX ? null : {x: `${x}.5`, y: `${y}.25`}));
        overlay.setValidWcs(true);
        numbers.setValidWcs(true);
        numbers.setCustomFormat(true);
        numbers.setFormatX(NumberFormatType.Degrees);
        numbers.setFormatY(NumberFormatType.Degrees);
        await overlay.setSystem(SystemType.ICRS);
    });

    afterEach(async () => {
        rs.restoreAllMocks();
        numbers.setCustomFormat(false);
        numbers.setValidWcs(false);
        await overlay.setSystem(previousSystem);
        overlay.setValidWcs(false);
    });

    test("formats every region shape", () => {
        const frame = makeFrame();
        const center = {x: 10, y: 20};
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [center], 0)).toMatchInlineSnapshot(`"Point (wcs:ICRS) [10.5deg, 20.25deg]"`);
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.LINE,
                [
                    {x: 10, y: 20},
                    {x: 30, y: 40}
                ],

                0
            )
        ).toMatchInlineSnapshot(`"Line (wcs:ICRS) [[10.5deg, 20.25deg], [30.5deg, 40.25deg]]"`);
        expect(frame.genRegionWcsProperties(CARTA.RegionType.RECTANGLE, [center, {x: 4, y: 6}], 15)).toMatchInlineSnapshot(`"rotbox(wcs:ICRS)[[10.5deg, 20.25deg], [8.0000000000", 18.0000000000"], 15.000000deg]"`);
        expect(frame.genRegionWcsProperties(CARTA.RegionType.ELLIPSE, [center, {x: 4, y: 6}], 30)).toMatchInlineSnapshot(`"ellipse(wcs:ICRS)[[10.5deg, 20.25deg], [8.0000000000", 18.0000000000"], 30.000000deg]"`);
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.POLYGON,
                [
                    {x: 10, y: 20},
                    {x: NaN, y: 5},
                    {x: badX, y: 5},
                    {x: 30, y: 40}
                ],

                0
            )
        ).toMatchInlineSnapshot(`"poly(wcs:ICRS)[[10.5deg, 20.25deg], [Invalid], [Invalid], [30.5deg, 40.25deg]]"`);
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.POLYLINE,
                [
                    {x: 10, y: 20},
                    {x: 30, y: 40}
                ],

                0
            )
        ).toMatchInlineSnapshot(`"Polyline (wcs:ICRS)[[10.5deg, 20.25deg], [30.5deg, 40.25deg]]"`);
        expect(frame.genRegionWcsProperties(CARTA.RegionType.ANNTEXT, [center], 0)).toMatchInlineSnapshot(`"Not Implemented"`);
    });

    test("uses the cursor readout, placeholders and the per-axis units", () => {
        const frame = makeFrame();
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: 10, y: 20}], 0, RegionId.CURSOR)).toMatchInlineSnapshot(`"Point (wcs:ICRS) [1:00:00deg, 2:00:00deg]"`);
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.LINE,
                [
                    {x: 10, y: 20},
                    {x: badX, y: 40}
                ],

                0
            )
        ).toMatchInlineSnapshot(`"Line (wcs:ICRS) [[10.5deg, 20.25deg], [Invalid, Invalid]]"`);
        numbers.setFormatX(NumberFormatType.HMS);
        numbers.setFormatY(NumberFormatType.DMS);
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.ELLIPSE,
                [
                    {x: 10, y: 20},
                    {x: 4, y: 6}
                ],
                30
            )
        ).toMatchInlineSnapshot(`"ellipse(wcs:ICRS)[[10.5, 20.25], [8.0000000000", 18.0000000000"], 30.000000deg]"`);
        frame.pixelUnitSizeArcsec = null as unknown as {x: number; y: number};
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.RECTANGLE,
                [
                    {x: 10, y: 20},
                    {x: 4, y: 6}
                ],
                0
            )
        ).toMatchInlineSnapshot(`"rotbox(wcs:ICRS)[[10.5, 20.25], [, ], 0.000000deg]"`);
    });

    test("has no world definition for an unusable center or an invalid WCS", () => {
        const frame = makeFrame();
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: NaN, y: 20}], 0)).toBeUndefined();
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: badX, y: 20}], 0)).toBeUndefined();
        frame.isValidWcs = false;
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: 10, y: 20}], 0)).toBeUndefined();
    });

    test("in IMG display mode, formats a temporary copy in the default system with the preference-derived format", async () => {
        const frame = makeFrame() as ReturnType<typeof makeFrame> & {defaultWcsSystem: SystemType; defaultWcsEquinox: string; defaultWcsEpoch: string};
        const shared = frame.wcsInfoForTransformation;
        const wcsCopy = {copy: true};
        rs.spyOn(AST, "copy").mockReturnValue(wcsCopy as unknown as AST.FrameSet);
        const set = rs.spyOn(AST, "set");
        const deleteObject = rs.spyOn(AST, "deleteObject");
        await overlay.setSystem(SystemType.Image);

        frame.defaultWcsSystem = undefined as unknown as SystemType;
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: 10, y: 20}], 0)).toBeUndefined();

        frame.defaultWcsSystem = SystemType.FK5;
        frame.defaultWcsEquinox = "J2000";
        frame.defaultWcsEpoch = "";
        set.mockClear();
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: 10, y: 20}], 0)).toBe("Point (wcs:FK5) [10.5, 20.25]");
        expect(frame.genRegionWcsProperties(CARTA.RegionType.POINT, [{x: 10, y: 20}], 0, RegionId.CURSOR)).toBe("Point (wcs:FK5) [10.5, 20.25]");
        expect(set.mock.calls.every(([target]) => target === wcsCopy)).toBe(true);
        expect(set.mock.calls[0]?.[1]).toBe(`System=FK5, Equinox=J2000, Format(${(frame as unknown as FrameStore).dirX})=hms.10, Format(${(frame as unknown as FrameStore).dirY})=dms.10`);
        expect(set.mock.calls.some(([target]) => target === shared)).toBe(false);
        expect(deleteObject.mock.calls.filter(([target]) => target === wcsCopy)).toHaveLength(2);

        frame.defaultWcsSystem = SystemType.Galactic;
        expect(
            frame.genRegionWcsProperties(
                CARTA.RegionType.ELLIPSE,
                [
                    {x: 10, y: 20},
                    {x: 4, y: 6}
                ],
                30
            )
        ).toBe('ellipse(wcs:GALACTIC)[[10.5deg, 20.25deg], [8.0000000000", 18.0000000000"], 30.000000deg]');
    });
});

describe("FrameStore WCS header cards", () => {
    test("does not send header entries without a keyword to AST", () => {
        const putFits = AST.putFits as Mock;
        putFits.mockClear();
        const headerEntries = [...STOKES_CUBEFRAME_INFO.fileInfoExtended.headerEntries!, {name: "", value: "0", entryType: 1, numericValue: 0}, {name: "   ", value: "1"}];
        new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, headerEntries}} as FrameInfo);

        const cards = putFits.mock.calls.map(([, card]) => card as string);
        expect(cards.length).toBeGreaterThan(0);
        expect(cards.filter(card => /^\s*=/.test(card))).toEqual([]);
        expect(cards.every(card => /^[A-Z0-9_-][A-Z0-9_ -]{7}=/.test(card))).toBe(true);
    });
});

describe("FrameStore conversions between image and world coordinates", () => {
    const badPixel = {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE};

    // The constructor calls AST too, so the AST mocks are cleared after it
    const frameWithWcs = () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        (frame as unknown as {wcsInfoForTransformation: unknown}).wcsInfoForTransformation = {};
        rs.clearAllMocks();
        return frame;
    };

    beforeEach(() => {
        rs.clearAllMocks();
        // Earlier tests make AST.copy return a WCS, and restoring their spies keeps it, because AST.copy is a module mock
        (AST.copy as Mock).mockReset();
    });

    test("getImagePosFromWCS keeps one position for each input, in order", () => {
        const frame = frameWithWcs();
        (AST.transformPoint as Mock).mockReturnValueOnce({x: 1, y: 2}).mockReturnValueOnce(badPixel).mockReturnValueOnce({x: 3, y: 4});

        const positions = frame.getImagePosFromWCS([
            {x: "1", y: "1"},
            {x: "89", y: "22"},
            {x: "2", y: "2"}
        ]);

        expect(positions).toEqual([
            {x: 1, y: 2},
            {x: NaN, y: NaN},
            {x: 3, y: 4}
        ]);
    });

    test("getWCSFromImagePos keeps one position for each input, in order", () => {
        const frame = frameWithWcs();
        (AST.getFormattedCoordinates as Mock).mockReturnValueOnce({x: "10", y: "20"}).mockReturnValueOnce({x: "<bad>", y: "<bad>"}).mockReturnValueOnce({x: "", y: ""}).mockReturnValueOnce({x: "30", y: "40"});

        const positions = frame.getWCSFromImagePos([
            {x: 1, y: 1},
            {x: 2, y: 2},
            {x: 3, y: 3},
            {x: 4, y: 4}
        ]);

        expect(positions).toEqual([
            {x: "10", y: "20"},
            {x: null, y: null},
            {x: null, y: null},
            {x: "30", y: "40"}
        ]);
    });

    test("getWCSFromImagePos refuses a pixel that is not finite without asking AST", () => {
        // A scripting client sends null for a position that getImagePosFromWCS could not convert
        const positions = frameWithWcs().getWCSFromImagePos([{x: NaN, y: 1}, {x: 1, y: Infinity}, {x: null, y: null} as unknown as Point2D]);

        expect(positions).toEqual([
            {x: null, y: null},
            {x: null, y: null},
            {x: null, y: null}
        ]);
        expect(AST.getFormattedCoordinates).not.toHaveBeenCalled();
    });

    test("getWCSFromImagePos refuses a finite pixel whose world coordinate overflows", () => {
        // With CDELT1 = 10, a pixel at x = 1e308 overflows, and AST formats the world coordinate as "INF"
        const frame = frameWithWcs();
        (AST.transformPoint as Mock).mockReturnValueOnce({x: Infinity, y: 0}).mockReturnValueOnce({x: 1, y: 2});
        (AST.normalizeCoordinates as Mock).mockImplementation((_frame: unknown, x: number, y: number) => ({x, y}));
        (AST.getFormattedCoordinates as Mock).mockImplementation((_frame: unknown, x: number) => (x === Infinity ? {x: "INF", y: "0"} : {x: "10", y: "20"}));
        try {
            const positions = frame.getWCSFromImagePos([
                {x: 1e308, y: 50},
                {x: 1, y: 1}
            ]);

            expect(positions).toEqual([
                {x: null, y: null},
                {x: "10", y: "20"}
            ]);
        } finally {
            (AST.normalizeCoordinates as Mock).mockImplementation(() => ({x: 0, y: 0}));
            (AST.getFormattedCoordinates as Mock).mockImplementation(() => ({x: "0", y: "0"}));
        }
    });

    test("gives a failed position for each input when the image has no WCS", () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);

        expect(frame.getImagePosFromWCS([{x: "1", y: "1"}])).toEqual([{x: NaN, y: NaN}]);
        expect(frame.getWCSFromImagePos([{x: 1, y: 1}])).toEqual([{x: null, y: null}]);
    });

    test("setCenter and setOffsetCenter refuse the null and bad values that a script can send", () => {
        const frame = frameWithWcs();
        frame.setCenter(5, 6);
        frame.setOffsetCenter(7, 8);

        for (const value of [null, -Number.MAX_VALUE, NaN]) {
            expect(frame.setCenter(value as unknown as number, 1)).toBe(false);
            expect(frame.setOffsetCenter(1, value as unknown as number)).toBe(false);
        }
        expect(frame.center).toEqual({x: 5, y: 6});
        expect(frame.offsetCenter).toEqual({x: 7, y: 8});
    });

    test("getImagePosFromWCS gives a failed position for a null point, without stopping the other points", () => {
        const frame = frameWithWcs();
        (AST.getWCSValueFromFormattedString as Mock).mockReturnValueOnce({x: 1.5, y: 0.4});
        (AST.transformPoint as Mock).mockReturnValueOnce({x: 3, y: 4});

        const positions = frame.getImagePosFromWCS([null, {x: null, y: null}, {x: "1", y: "1"}] as unknown as WCSPoint2D[]);

        expect(positions).toEqual([
            {x: NaN, y: NaN},
            {x: NaN, y: NaN},
            {x: 3, y: 4}
        ]);
    });

    test("setCenterWcs and setOffsetCenterWcs refuse a world coordinate outside the projection", () => {
        const numbers = AppStore.Instance.overlaySettings.numbers;
        numbers.setValidWcs(true);
        numbers.setCustomFormat(true);
        numbers.setFormatX(NumberFormatType.Degrees);
        numbers.setFormatY(NumberFormatType.Degrees);
        try {
            const frame = frameWithWcs();
            frame.setCenter(5, 6);
            frame.setOffsetCenter(7, 8);

            (AST.transformPoint as Mock).mockReturnValue(badPixel);
            expect(frame.setCenterWcs("89", "22")).toBe(false);
            expect(frame.setOffsetCenterWcs("89", "22")).toBe(false);
            expect(frame.center).toEqual({x: 5, y: 6});
            expect(frame.offsetCenter).toEqual({x: 7, y: 8});

            (AST.transformPoint as Mock).mockReturnValue({x: 1, y: 2});
            expect(frame.setCenterWcs("10", "20")).toBe(true);
            expect(frame.center).toEqual({x: 1, y: 2});
            expect(frame.setOffsetCenterWcs("10", "20")).toBe(true);
            expect(frame.offsetCenter).toEqual({x: 1, y: 2});
        } finally {
            numbers.setFormatX(NumberFormatType.Degrees);
            numbers.setFormatY(NumberFormatType.Degrees);
            numbers.setCustomFormat(false);
            numbers.setValidWcs(false);
        }
    });
});

describe("FrameStore overlay preference sync", () => {
    test.each(["append", "replace"])("keeps toolbar-hidden labels hidden on %s", operation => {
        const {imageViewConfigStore, overlaySettings} = AppStore.Instance;
        const {title, labels, numbers} = overlaySettings;
        const previousVisibility = {title: title.isVisible, labels: labels.isVisible, numbers: numbers.isVisible};
        const firstFrame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const secondFileId = 1;
        imageViewConfigStore.addFrame(firstFrame);

        try {
            expect(PreferenceStore.Instance.isAstLabelsVisible).toBe(true);
            title.setVisible(false);
            labels.setVisible(true);
            numbers.setVisible(true);
            overlaySettings.toggleLabels();
            expect(labels.isShown).toBe(false);

            if (operation === "replace") {
                imageViewConfigStore.removeFrame(firstFrame.frameInfo.fileId);
            }
            imageViewConfigStore.addFrame(new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: secondFileId}));

            expect(labels.isShown).toBe(false);
            expect(numbers.isShown).toBe(false);
            expect(overlaySettings.isLabelsHidden).toBe(true);

            overlaySettings.toggleLabels();
            expect(labels.isShown).toBe(true);
            expect(numbers.isShown).toBe(true);
        } finally {
            imageViewConfigStore.removeFrame(secondFileId);
            imageViewConfigStore.removeFrame(firstFrame.frameInfo.fileId);
            title.setVisible(previousVisibility.title);
            labels.setVisible(previousVisibility.labels);
            numbers.setVisible(previousVisibility.numbers);
        }
    });

    test("applies a changed label preference when the next frame is created", () => {
        const {imageViewConfigStore, overlaySettings} = AppStore.Instance;
        const {labels} = overlaySettings;
        const isLabelsVisibleBefore = labels.isVisible;
        const firstFrame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const secondFileId = 1;
        imageViewConfigStore.addFrame(firstFrame);

        try {
            expect(labels.isShown).toBe(true);
            runInAction(() => PreferenceStore.Instance.preferences.set(PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE, false));

            expect(labels.isShown).toBe(true);

            imageViewConfigStore.addFrame(new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: secondFileId}));

            expect(labels.isShown).toBe(false);
        } finally {
            runInAction(() => PreferenceStore.Instance.preferences.delete(PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE));
            imageViewConfigStore.removeFrame(secondFileId);
            imageViewConfigStore.removeFrame(firstFrame.frameInfo.fileId);
            labels.setVisible(isLabelsVisibleBefore);
        }
    });
});

describe("FrameStore with points outside the sky", () => {
    const bad = -Number.MAX_VALUE;
    const isOnSky = (x: number, y: number) => Math.hypot(x, y) < 10;

    beforeEach(() => {
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number) => (isOnSky(x, y) ? {x, y} : {x: bad, y: bad}));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => (x === bad ? {x: "<bad>", y: "<bad>"} : {x: `${x}`, y: `${y}`}));
        (AST.createOffsetFrameset as Mock).mockClear();
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("refuses an offset center there, and keeps the last one", () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        expect(frame.setOffsetCenter(1, 2)).toBe(true);
        (AST.createOffsetFrameset as Mock).mockClear();

        expect(frame.setOffsetCenter(11, 0)).toBe(false);

        expect(frame.offsetCenter).toEqual({x: 1, y: 2});
        expect(AST.createOffsetFrameset).not.toHaveBeenCalled();
    });

    test("does not show offset coordinates around a view center there, and says why", () => {
        const show = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        frame.setCenter(11, 0);

        frame.toggleOffsetCoord();

        expect(frame.isOffsetCoord).toBe(false);
        expect(show).toHaveBeenCalledTimes(1);

        frame.setCenter(1, 2);
        frame.toggleOffsetCoord();
        expect(frame.isOffsetCoord).toBe(true);
        frame.toggleOffsetCoord();
        expect(frame.isOffsetCoord).toBe(false);
        expect(show).toHaveBeenCalledTimes(1);
    });

    test("has no world coordinate for a view center there", () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        frame.wcsInfoForTransformation = 1 as unknown as AST.FrameSet;
        frame.setCenter(11, 0);
        expect(frame.centerWCS).toBeNull();
        frame.setCenter(1, 2);
        expect(frame.centerWCS).toEqual({x: "1", y: "2"});
    });

    describe("in a matched image", () => {
        const makeMatched = () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1});
            runInAction(() => {
                frame.spatialReference = reference;
                frame.spatialTransformAST = 1 as unknown as AST.FrameSet;
            });
            return {frame};
        };

        test("zooms about the center of the view when the reference has no such point", () => {
            const {frame} = makeMatched();
            const zoomToPoint = rs.fn();
            const zoomToPointAxis = rs.fn();
            runInAction(() => (frame.spatialReference = {center: {x: 3, y: 4}, zoomToPoint, zoomToPointAxis, spatialReference: null} as unknown as FrameStore));

            frame.zoomToPoint(11, 0, 2, true);
            frame.zoomToPoint(1, 2, 2, true);
            frame.zoomToPointAxis("x", {x: 11, y: 0}, 2);

            expect(zoomToPoint.mock.calls).toEqual([
                [3, 4, 2],
                [1, 2, 2]
            ]);
            expect(zoomToPointAxis).toHaveBeenCalledWith("x", {x: 3, y: 4}, 2);
        });

        test("keeps the last valid transform when the view moves to a part of the sky that the image cannot show", () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 40, height: 40}});
            runInAction(() => {
                reference.center = {x: 1, y: 2};
                frame.spatialReference = reference;
                frame.spatialTransformAST = 1 as unknown as AST.FrameSet;
            });
            const transform = frame.spatialTransform;
            expect(transform?.scale).toBe(1);

            runInAction(() => (reference.center = {x: 11, y: 0}));

            expect(frame.spatialTransform).toEqual(transform);
        });

        test("keeps the last valid transform after it is matched to the same reference again", () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 40, height: 40}});
            runInAction(() => {
                reference.center = {x: 1, y: 2};
                reference.isValidWcs = true;
                frame.isValidWcs = true;
            });
            // The image view observes the transform
            const stopObserving = autorun(() => frame.spatialTransform);
            frame.setSpatialReference(reference);
            frame.setSpatialReference(reference);
            expect(frame.spatialTransform?.scale).toBe(1);

            runInAction(() => (reference.center = {x: 11, y: 0}));

            expect(frame.spatialTransform?.scale).toBe(1);
            stopObserving();
        });

        test("is not matched when neither center has a place in the other image", () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 40, height: 40}});
            runInAction(() => {
                reference.center = {x: 11, y: 0};
                reference.isValidWcs = true;
                frame.isValidWcs = true;
            });

            expect(frame.setSpatialReference(reference)).toBe(false);

            expect(frame.spatialReference).toBeNull();
            expect(frame.spatialTransform).toBeNull();
            expect(reference.secondarySpatialImages).toEqual([]);
        });

        test("keeps the regions that the reference cannot show, hides them and says how many they are", () => {
            const show = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
            const getCenters = (frame: FrameStore) => frame.regionSet.regions.filter(region => region.regionId !== RegionId.CURSOR).map(region => region.center);
            const match = (points: Point2D[]) => {
                const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
                const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1});
                runInAction(() => {
                    reference.center = {x: 1, y: 2};
                    reference.isValidWcs = true;
                    frame.isValidWcs = true;
                });
                const [first] = points.map(point => frame.frameRegionSet.addPointRegion(point));
                frame.frameRegionSet.selectSingleRegion(first);
                expect(frame.setSpatialReference(reference)).toBe(true);
                first.setRegionId(7);
                expect(frame.frameRegionSet.selectedRegionIds.has(7)).toBe(frame.frameRegionSet.regions.includes(first));
                // A second match to the same reference changes nothing, and does not warn again
                expect(frame.setSpatialReference(reference)).toBe(true);
                const copied = getCenters(reference);
                frame.clearSpatialReference();
                return {copied, unmatched: getCenters(frame)};
            };

            expect(match([{x: 1, y: 1}])).toEqual({copied: [{x: 1, y: 1}], unmatched: [{x: 1, y: 1}]});
            expect(show).not.toHaveBeenCalled();

            const {copied, unmatched} = match([
                {x: 11, y: 0},
                {x: 2, y: 2},
                {x: 0, y: 12}
            ]);
            expect(copied).toEqual([{x: 2, y: 2}]);
            expect(unmatched).toEqual([
                {x: 11, y: 0},
                {x: 0, y: 12},
                {x: 2, y: 2}
            ]);
            expect(show).toHaveBeenCalledTimes(1);
            expect(show.mock.calls[0][0]).toMatchObject({message: expect.stringMatching(/^2 region\(s\) of .* are hidden/)});
        });

        test("keeps its own cursor when the reference has no such point", () => {
            const {frame} = makeMatched();
            frame.setCursorPosition({x: 11, y: 0});
            expect(frame.cursorInfo.posImageSpace).toEqual({x: 11, y: 0});
        });

        test("updates its own cursor region when the reference has no such point", () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 20, height: 20}});
            runInAction(() => {
                frame.spatialReference = reference;
                frame.spatialTransformAST = 1 as unknown as AST.FrameSet;
            });
            const updatePosition = rs.spyOn(frame.frameRegionSet, "updateCursorRegionPosition");

            frame.updateCursorRegion({x: 11, y: 0});

            expect(updatePosition).toHaveBeenCalledWith({x: 11, y: 0});
        });

        test("leaves center and zoom alone when fitting a matched image whose center is outside the reference sky", () => {
            const reference = new FrameStore(STOKES_CUBEFRAME_INFO);
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 40, height: 40}});
            runInAction(() => {
                reference.center = {x: 1, y: 2};
                reference.zoomLevel = 3;
                frame.center = {x: 1, y: 2};
                frame.spatialReference = reference;
                frame.spatialTransformAST = 1 as unknown as AST.FrameSet;
            });

            // width=40, height=40 -> midpoint (19.5, 19.5) is outside the sky (hypot >= 10)
            frame.fitZoom();

            expect(frame.center).toEqual({x: 1, y: 2});
            expect(reference.center).toEqual({x: 1, y: 2});
            expect(reference.zoomLevel).toBe(3);
        });

        test("detaches from the previous reference when matching to another fails or when clearing without a valid transform", () => {
            const refA = new FrameStore(STOKES_CUBEFRAME_INFO);
            const refB = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 2});
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileId: 1});
            runInAction(() => {
                refA.center = {x: 1, y: 2};
                refA.isValidWcs = true;
                refB.center = {x: 11, y: 0};
                refB.isValidWcs = false;
                frame.isValidWcs = true;
            });
            expect(frame.setSpatialReference(refA)).toBe(true);
            expect(refA.secondarySpatialImages).toContain(frame);

            expect(frame.setSpatialReference(refB)).toBe(false);
            expect(frame.spatialReference).toBeNull();
            expect(refA.secondarySpatialImages).not.toContain(frame);

            // Also verify clearSpatialReference detaches even when spatialTransform is null
            runInAction(() => {
                frame.spatialReference = refA;
                frame.spatialTransformAST = null;
                refA.addSecondarySpatialImage(frame);
            });
            frame.clearSpatialReference(false);
            expect(frame.spatialReference).toBeNull();
            expect(refA.secondarySpatialImages).not.toContain(frame);
        });
    });

    test("gives NaN for a spectral index outside the valid domain", () => {
        rs.spyOn(AST, "transform3DPoint").mockReturnValue({x: bad, y: bad, z: bad});
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const getIndex = (frame as unknown as {getSpectralIndexFromNativeWcs: (value: number) => number}).getSpectralIndexFromNativeWcs;
        expect(getIndex(100)).toBeNaN();
    });

    test("gives NaN for a channel with no spectral value", () => {
        rs.spyOn(AST, "transform3DPointArrays").mockImplementation((_transform: unknown, x: Float64Array, y: Float64Array) => ({x, y, z: new Float64Array([1, bad, 3])}));
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const getValues = (frame as unknown as {getSpectralValuesInNativeWcs: (indexes: number[]) => number[]}).getSpectralValuesInNativeWcs;
        expect(getValues([0, 1, 2])).toEqual([1, NaN, 3]);
    });
});
