import {afterAll, afterEach, beforeAll, beforeEach, describe, expect, type Mock, rs, test} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {autorun, runInAction} from "mobx";

import {AppToaster} from "components/Shared";

import {NumberFormatType, Polarizations, PreferenceKeys, RegionId, RestFrameShiftMode, SkyRefIs, SpectralSystem, SpectralType, SpectralUnit, SystemType, VelocityConvention} from "../../enums";
import type {Point2D, WCSPoint2D} from "../../models";
import * as SpectralDefinition from "../../models/Spectral/SpectralDefinition";
import {AppStore, type FrameInfo, FrameStore, PreferenceStore, PREVIEW_NO_VALUE} from "../index";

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
        description: {
            axes: [
                {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN", unit: "deg", referencePixel: -3, referenceValue: 146.9895377994},
                {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--SIN", unit: "deg", referencePixel: 1, referenceValue: 13.27891127641},
                {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", unit: "Hz", referencePixel: 0, referenceValue: 344091293718.7},
                {kind: CARTA.AxisKind.AXIS_STOKES, type: "STOKES", referencePixel: 0, referenceValue: 1}
            ],
            stokesTypes: [CARTA.PolarizationType.I, CARTA.PolarizationType.Q],
            isSpectralAxisLinear: true
        }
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
        description: {}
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
        description: {
            axes: [
                {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--SIN", unit: "deg"},
                {kind: CARTA.AxisKind.AXIS_STOKES, type: "STOKES"},
                {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", unit: "Hz", referenceValue: 344091293718.7},
                {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN", unit: "deg"}
            ],
            spectralSystem: "LSRK",
            isSpectralAxisLinear: true
        }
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
        description: {
            axes: [
                {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN", unit: "deg"},
                {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--SIN", unit: "deg"}
            ],
            observationMjd: 59000.25
        }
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
        description: {
            axes: [
                {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---TAN", unit: "deg"},
                {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--TAN", unit: "deg"},
                {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "WAVE-LOG", unit: "Angstrom", referencePixel: 0, referenceValue: 3621.59598486}
            ],
            unit: "1E-17 erg/s/cm^2/Angstrom/spaxel",
            isSpectralAxisLinear: false
        }
    } as any
};

// The log-wavelength cube with another spectral axis
const MakeSpectralAxisFrameInfo = (spectralAxis: CARTA.ImageAxis.$Properties, description: CARTA.ImageDescription.$Properties = {}): FrameInfo => {
    const {fileInfoExtended} = LOG_WAVELENGTH_CUBEFRAME_INFO;
    const axes = (fileInfoExtended.description!.axes ?? []).map(axis => (axis.kind === CARTA.AxisKind.AXIS_SPECTRAL ? {...axis, ...spectralAxis} : axis));
    return {...LOG_WAVELENGTH_CUBEFRAME_INFO, fileInfoExtended: {...fileInfoExtended, description: {...fileInfoExtended.description, isSpectralAxisLinear: true, ...description, axes}} as any};
};

test("annulus world axes follow the ellipse orientation on rectangular pixels", () => {
    const frame = Object.create(FrameStore.prototype) as FrameStore;
    Object.defineProperty(frame, "pixelUnitSizeArcsec", {value: {x: 120, y: 60}});
    expect(frame.getAnnulusWcsSizeInArcsec({x: 3, y: 6}, 0)).toEqual({x: 180, y: 720});
    expect(frame.getAnnulusWcsSizeInArcsec({x: 3, y: 6}, 90)).toEqual({x: 360, y: 360});
    const diagonal = frame.getAnnulusWcsAxisScale(30);
    expect(diagonal.x).toBeCloseTo(Math.hypot(60, 30 * Math.sqrt(3)));
    expect(diagonal.y).toBeCloseTo(Math.hypot(60 * Math.sqrt(3), 30));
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

    test.each([
        ["at the same pixel", {x: 128.4, y: 127.6}, {channel: 0, stokes: 0}, true],
        // The center of an image of 256 pixels, as the matching to another image gives it
        ["between two pixels, with a rounding error", {x: 127.49999999996673, y: 127.50000000002545}, {channel: 0, stokes: 0}, true],
        ["at the next pixel", {x: 127.4, y: 128}, {channel: 0, stokes: 0}, false],
        ["in another channel", {x: 128, y: 128}, {channel: 1, stokes: 0}, false],
        ["in another polarization", {x: 128, y: 128}, {channel: 0, stokes: 1}, false]
    ])("knows whether the value under the cursor is current: %s", (_, posImageSpace, plane, isCurrent) => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        runInAction(() => (frame.cursorInfo = {posImageSpace} as any));
        frame.setCursorValue({x: 128, y: 128}, plane, 1);
        expect(frame.isCursorValueCurrent).toBe(isCurrent);
        frame.pixelChanges.renew();
        expect(frame.isCursorValueCurrent).toBe(false);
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
        (AST.readFrameSet as Mock).mockReturnValueOnce(null);

        const frameWithoutWcs = new FrameStore(EMPTYFRAME_INFO);

        expect(frameWithoutWcs.isValidWcs).toBe(false);
        expect(overlay.global.explicitSystem).toBe(SystemType.FK5);
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.HMS);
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

        test("keeps the regions that the reference cannot show, until the matching stops", () => {
            const isOutside = {limit: 100};
            (AST.transformPoint as Mock).mockImplementation((transform, x: number, y: number, isForward: boolean) =>
                transform === "shift" ? (isForward && x > isOutside.limit ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {x: x + (isForward ? 10 : -10), y}) : {x, y}
            );
            const showToast = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
            const [reference, secondary, other] = [createFrame(1), createFrame(2), createFrame(3)];
            const add = (points: Point2D[], type: CARTA.RegionType) => secondary.regionSet.addRegion(points, 0, type);
            const shown = add([{x: 5, y: 5}], CARTA.RegionType.POINT);
            const line = add(
                [
                    {x: 90, y: 5},
                    {x: 120, y: 5}
                ],
                CARTA.RegionType.LINE
            );
            const box = add(
                [
                    {x: 150, y: 5},
                    {x: 4, y: 4}
                ],
                CARTA.RegionType.RECTANGLE
            );
            const typesOf = (frame: FrameStore) => frame.regionSet.regions.slice(1).map(region => region.regionType);

            expect(secondary.setSpatialReference(reference)).toBe(true);

            expect(typesOf(reference)).toEqual([shown.regionType]);
            expect(secondary.setAsideRegions).toEqual([line, box]);
            expect(showToast).toHaveBeenCalledTimes(1);
            expect(JSON.stringify(showToast.mock.calls[0][0])).toContain("2 regions of");

            // A reference that shows the line but not the box. Nothing new is hidden, so there is no message.
            isOutside.limit = 130;
            expect(secondary.setSpatialReference(other)).toBe(true);
            expect(typesOf(other)).toEqual([CARTA.RegionType.LINE]);
            expect(secondary.setAsideRegions).toEqual([box]);
            expect(showToast).toHaveBeenCalledTimes(1);

            secondary.clearSpatialReference();
            expect(typesOf(secondary)).toEqual([CARTA.RegionType.LINE, CARTA.RegionType.RECTANGLE]);
            expect(secondary.regionSet.regions.at(-1)?.center).toEqual({x: 150, y: 5});
            expect(secondary.setAsideRegions).toEqual([]);
            showToast.mockRestore();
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

    test("invalidates pending input when selecting the current channel again", () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        const token = frame.channelSelectionToken;

        frame.setChannel(frame.chosen.channel);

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

        test("returns a single beam of all planes for any channel and stokes", () => {
            const beam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: -1, stokes: -1};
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

    describe("shouldShowBeamForAllChannels", () => {
        const createFrame = (beamTable = STOKES_CUBEFRAME_INFO.beamTable) => new FrameStore({...STOKES_CUBEFRAME_INFO, beamTable});

        test("returns true for channel-indexed beams", () => {
            const frame = createFrame();
            expect(frame.shouldShowBeamForAllChannels).toBe(true);
        });

        test.each([0, 1])("uses the beams of channel 0 only for channel 0 with Stokes index %i", stokes => {
            const beamTable = STOKES_CUBEFRAME_INFO.beamTable.filter(beam => beam.channel === 0);
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable,
                fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 144}
            } as FrameInfo);
            frame.setChannels(143, stokes, false);

            expect(frame.shouldShowBeamForAllChannels).toBe(true);
            expect(frame.getBeamProperties({channel: 0, stokes})).toHaveProperty("majorAxis", beamTable[stokes].majorAxis);
            expect(frame.getBeamProperties({channel: 143, stokes})).toBeNull();
            expect(frame.intensityConfig.bmaj).toEqual([beamTable[stokes].majorAxis, ...Array(143).fill(NaN)]);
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

        test.each([
            [-1, false],
            [0, true]
        ])("shows the beams of all panels for a single beam with channel %i: %s", (channel, isPerChannel) => {
            const frame = createFrame([{...STOKES_CUBEFRAME_INFO.beamTable[0], channel}]);
            expect(frame.shouldShowBeamForAllChannels).toBe(isPerChannel);
        });
    });

    describe("beamAllChannels", () => {
        test.each([0, 1])("preserves single beam intensity conversions for Stokes index %i", stokes => {
            const globalBeam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: -1, stokes: -1};
            const frame = new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                beamTable: [globalBeam],
                fileInfoExtended: {
                    ...STOKES_CUBEFRAME_INFO.fileInfoExtended,
                    description: {...STOKES_CUBEFRAME_INFO.fileInfoExtended.description, unit: "Jy/beam"}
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

    describe("frequency of an image with one channel", () => {
        const configOf = (axis: CARTA.ImageAxis.$Properties) => {
            const info = MakeSpectralAxisFrameInfo({type: "FREQ", unit: "Hz", length: 1, ...axis}, {unit: "Jy/beam"});
            const beam = {...STOKES_CUBEFRAME_INFO.beamTable[0], channel: 0, stokes: 0};
            return new FrameStore({...info, beamTable: [beam], fileInfoExtended: {...info.fileInfoExtended, depth: 1} as any}).intensityConfig;
        };

        test("comes from the header, so that Jy/beam converts to K", () => {
            expect(configOf({referencePixel: 0, referenceValue: 1.4e9}).freqGHz).toEqual([1.4]);
        });

        test("is not known if the reference is another pixel", () => {
            expect(configOf({referencePixel: 5, referenceValue: 1.4e9}).freqGHz).toBeUndefined();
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
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: "LAMBDA"}));
            expect(frame.spectralAxis).toEqual(expect.objectContaining({valid: false, ctype: "LAMBDA"}));
            expect(Array.from(frame.spectralCoordsSupported?.keys() ?? [])).toEqual(["LAMBDA (Angstrom)", "Channel"]);
            expect(frame.spectralType).toBeNull();
            expect(frame.spectralCoordinate).toBe("LAMBDA (Angstrom)");
            expect(frame.spectralSystemsSupported).toEqual([]);
        });

        test("shows a spectral axis without a type as channel only", () => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: ""}));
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
                const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: ""}));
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
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: "VRAD", unit: "Hz"}));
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
                const velocityFrame = new FrameStore(MakeSpectralAxisFrameInfo({type: "VRAD", unit: "m/s"}));
                expect(velocityFrame.getFreqWithChannel(0).spectralString).toMatch(/^Velocity: /);
            } finally {
                mockChannelInfo.mockRestore();
            }
        });

        test("names the recognized type and omits the missing spectral system in the cursor info", () => {
            const mockChannelInfo = rs.spyOn(FrameStore.prototype, "channelInfo", "get").mockImplementation(() => ({values: [3621.59598486, 3622.4300286, 3623.264263]}) as any);
            try {
                const frame = new FrameStore(LOG_WAVELENGTH_CUBEFRAME_INFO);
                expect(frame.getFreqWithChannel(1).spectralString).toBe("Vacuum wavelength: 3622.4300 Å");
            } finally {
                mockChannelInfo.mockRestore();
            }
        });
    });

    describe("swapped spectral WCS updates", () => {
        test("stretches a plane of an angle and a velocity to the view, also if the file does not name the unit", () => {
            const {description} = ROTATED_STOKES_CUBEFRAME_INFO.fileInfoExtended;
            const axes = description!.axes!.map(({unit: _, ...axis}) => axis);
            const frame = new FrameStore({...ROTATED_STOKES_CUBEFRAME_INFO, fileInfoExtended: {...ROTATED_STOKES_CUBEFRAME_INFO.fileInfoExtended, description: {...description, axes}} as any});
            expect(frame.isSwappedZ).toBe(true);
            expect(frame.isStretchedToView).toBe(true);
        });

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
            frame.chosen = {...frame.chosen, channel: 4};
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
                    description: {
                        axes: [
                            {kind: CARTA.AxisKind.AXIS_LINEAR, type: "OFFSET"},
                            {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ"}
                        ],
                        isSpectralAxisLinear: true
                    }
                }
            } as any;
            expect(frame.defaultZoomAxis).toBe("y");

            frame["frameInfo"] = {
                ...frame["frameInfo"],
                fileInfoExtended: {
                    ...frame["frameInfo"].fileInfoExtended,
                    description: {
                        axes: [
                            {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "VRAD"},
                            {kind: CARTA.AxisKind.AXIS_LINEAR, type: "DISTANCE"}
                        ],
                        isSpectralAxisLinear: true
                    }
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
                    description: {
                        axes: [
                            {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN"},
                            {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ"}
                        ],
                        isSpectralAxisLinear: true
                    }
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

        test("keeps the zoom of a preview when its image is updated", () => {
            const frame = new FrameStore({...EMPTYFRAME_INFO, preview: true, fileInfoExtended: {...EMPTYFRAME_INFO.fileInfoExtended, width: 2, height: 2}} as any);
            frame.setAxisZoom(3, 4);
            const pixels = new Float32Array([1, 2, 3, 4]);

            frame.updatePreviewData({}, pixels);

            expect(frame.effectiveZoomLevel).toEqual({x: 3, y: 4});
            expect(Array.from(frame.previewPVRasterData)).toEqual([1, 2, 3, 4]);
        });

        test("clips a preview without a histogram to its values, and leaves out pixels without one", () => {
            const frame = new FrameStore({...EMPTYFRAME_INFO, preview: true});

            frame.updatePreviewData({}, new Float32Array([PREVIEW_NO_VALUE, 2, 0, 1]));
            expect([frame.renderConfig.previewHistogramMin, frame.renderConfig.previewHistogramMax]).toEqual([0, 2]);

            // No pixel has a value. The colors stay.
            frame.updatePreviewData({}, new Float32Array([PREVIEW_NO_VALUE]));
            expect([frame.renderConfig.previewHistogramMin, frame.renderConfig.previewHistogramMax]).toEqual([0, 2]);

            frame.updatePreviewData({histogram: {bins: [1, 2], binWidth: 1, firstBinCenter: 0.5, statistics: {validPixelCount: 3, sum: 3, squares: 2}}}, new Float32Array([0, 1, 2]));
            expect(frame.renderConfig.previewHistogramMin).toBeNull();
            expect(frame.renderConfig.histogram).toMatchObject({numBins: 2, mean: 1, stdDev: 1});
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
            description: {
                axes: [
                    {kind: CARTA.AxisKind.AXIS_LINEAR, type: "OFFSET", unit: "arcsec", referencePixel: 0, referenceValue: 0},
                    {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", unit: "Hz", referencePixel: 0, referenceValue: 1420405750}
                ],
                restFreq: 1420405750,
                spectralSystem: "LSRK",
                isSpectralAxisLinear: true
            }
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

        test.each([
            ["a line with a rest frequency", "FREQ", "Hz", 1420405750, SpectralType.VRAD, SpectralUnit.KMS],
            ["an infrared spectrum without one", "WAVE", "um", undefined, SpectralType.WAVE, SpectralUnit.UM],
            ["a velocity axis without one", "VRAD", "m/s", undefined, SpectralType.VRAD, SpectralUnit.KMS]
        ])("shows a velocity on a plane with an offset axis only if it has a meaning: %s", (_name, type, unit, restFreq, spectralType, spectralUnit) => {
            const {description} = pvFrameInfo.fileInfoExtended;
            const [offset, spectral] = description!.axes!;
            const frame = new FrameStore({...pvFrameInfo, fileInfoExtended: {...pvFrameInfo.fileInfoExtended, description: {...description, axes: [offset, {...spectral, type, unit}], restFreq}}} as any);
            expect([frame.isPVImage, frame.spectralType, frame.spectralUnit]).toEqual([true, spectralType, spectralUnit]);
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
        test("returns the time in the description", () => {
            expect(new FrameStore(OBS_TIME_FRAME_INFO).obsTimeMjdUtc).toBe(59000.25);
        });

        test("returns undefined if the file has no time", () => {
            const frame = new FrameStore(EMPTYFRAME_INFO);
            expect(frame.obsTimeMjdUtc).toBeUndefined();
        });
    });

    describe("description of the image", () => {
        const makeFrame = (description: CARTA.ImageDescription.$Properties, others: Partial<FrameInfo> = {}, info: CARTA.FileInfoExtended.$Properties = {}) =>
            new FrameStore({...STOKES_CUBEFRAME_INFO, ...others, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, ...info, description: {...STOKES_CUBEFRAME_INFO.fileInfoExtended.description, ...description}} as any});

        test("ignores the header entries, which are only for display", () => {
            const headerEntries = [
                {name: "BUNIT", value: "K"},
                {name: "RESTFRQ", numericValue: 1e9},
                {name: "SPECSYS", value: "TOPOCENT"},
                {name: "MJD-OBS", numericValue: 59000}
            ];
            const frame = makeFrame({unit: "Jy/beam", restFreq: 1.42e9, spectralSystem: "LSRK"}, {}, {headerEntries});
            expect(frame.headerUnit).toBe("Jy/beam");
            expect(frame.headerRestFreq).toBe(1.42e9);
            expect(frame.spectralAxis?.specsys).toBe("LSRK");
            expect(frame.obsTimeMjdUtc).toBeUndefined();
        });

        test("has no rest frequency if the file has none", () => {
            expect(makeFrame({}).headerRestFreq).toBeNaN();
            expect(makeFrame({restFreq: null} as any).headerRestFreq).toBeNaN();
        });

        test("adds the name of the extension to the filename", () => {
            expect(makeFrame({extensionName: "FLUX"}, {hdu: "2", fileInfo: {name: "cube.fits"} as any}).filename).toBe("cube.fits.HDU_2_FLUX");
            expect(makeFrame({}, {hdu: "2", fileInfo: {name: "cube.fits"} as any}).filename).toBe("cube.fits.HDU_2");
            // An ASDF file has only names.
            expect(makeFrame({extensionName: "data"}, {hdu: "data", fileInfo: {name: "roman.asdf"} as any}).filename).toBe("roman.asdf.HDU_data");
        });

        test("reads the old name of a spectral axis", () => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: "FREQ-LSR", unit: "Hz", referenceValue: 1e9}, {spectralSystem: "LSRK"}));
            expect(frame.spectralAxis).toEqual({valid: true, type: {name: "Frequency", code: "FREQ", unit: "Hz"}, ctype: "FREQ-LSR", specsys: "LSRK", value: 1e9});
            expect(frame.spectralUnit).toBe(SpectralUnit.GHZ);
        });

        test("offers no spectral system for an axis that only shows the values of the file", () => {
            const frame = new FrameStore(MakeSpectralAxisFrameInfo({type: "VELO-LSR", unit: "m/s"}, {spectralSystem: "LSRK"}));
            expect(frame.spectralAxis).toEqual(expect.objectContaining({valid: true, specsys: "LSRK"}));
            expect(frame.isSpectralSystemConvertible).toBe(false);
            expect(frame.spectralSystemsSupported).toEqual([]);
        });

        test.each([
            [undefined, false, [SpectralSystem.LSRK, SpectralSystem.LSRD]],
            [undefined, true, [SpectralSystem.LSRK, SpectralSystem.LSRD]],
            [59000, false, [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY]],
            [59000, true, [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO]]
        ])("offers the spectral systems for the time %s and an observer position %s", (observationMjd, hasObserverPosition, systems) => {
            expect(makeFrame({spectralSystem: "LSRK", observationMjd, hasObserverPosition}).spectralSystemsSupported).toEqual(systems);
        });

        test("converts the numbers of the Stokes types", () => {
            const frame = makeFrame({stokesTypes: [5, 6, 7, 8]}, {}, {stokes: 4});
            expect(frame.polarizations).toEqual([Polarizations.RR, Polarizations.LL, Polarizations.RL, Polarizations.LR]);
            expect(frame.polarizationInfo).toEqual(["RR", "LL", "RL", "LR"]);
            expect(frame.coordinateOptionsZ.map(option => option.value)).toEqual(["RRz", "LLz", "RLz", "LRz"]);
        });

        test("keeps the place of a Stokes without a name", () => {
            const frame = makeFrame({stokesTypes: [1, 0, 2, 3]}, {}, {stokes: 4});
            expect(frame.stokesInfo).toEqual(["Stokes I", "Polarization 2", "Stokes Q", "Stokes U"]);
            expect(frame.coordinateOptions.map(option => option.value)).toEqual(["I", "Q", "U", "Plinear", "PFlinear", "Pangle"]);
            frame.setStokes(Polarizations.Q);
            expect(frame.chosen.stokes).toBe(2);
            expect(frame.requiredPolarizationInfo).toBe("Stokes Q");
            frame.setStokesByIndex(1);
            expect(frame.requiredPolarizationInfo).toBe("Polarization 2");
        });

        test("uses the reference pixel of the file axes for a cube with the Stokes axis first", () => {
            const axes = [
                {type: "STOKES", referencePixel: 0},
                {type: "RA---SIN", referencePixel: 10},
                {type: "DEC--SIN", referencePixel: 20},
                {type: "FREQ", referencePixel: 0}
            ];
            const frame = makeFrame({axes}, {}, {axesNumbers: {spatialX: 2, spatialY: 3, spectral: 4, stokes: 1, depth: 4}});
            expect(frame["getSpatialRefPix"]()).toEqual({x: 10, y: 20});
        });
    });
});

describe("FrameStore.getRegionPixelGeometry", () => {
    const annulus = {
        regionType: CARTA.RegionType.ANNULUS,
        center: {x: 20, y: 30},
        size: {x: 6, y: 4},
        innerSize: {x: 3, y: 2},
        controlPoints: [
            {x: 20, y: 30},
            {x: 6, y: 4},
            {x: 3, y: 2}
        ],
        rotation: 0
    };

    test("returns the region's own geometry on an image that is not matched", () => {
        const geometry = FrameStore.prototype.getRegionPixelGeometry.call({spatialReference: null, spatialTransformAST: null}, annulus);
        expect(geometry).toEqual({center: annulus.center, size: annulus.size, innerSize: annulus.innerSize, rotation: annulus.rotation, isValid: true});
    });

    // A matched image's regions are stored in the pixels of its reference image
    test("converts the region to the pixels of a matched image", () => {
        const geometry = FrameStore.prototype.getRegionPixelGeometry.call(
            {
                spatialReference: {},
                spatialTransformAST: {},
                getRegionFrameProperties: () => ({
                    controlPoints: [
                        {x: 70, y: 80},
                        {x: 12, y: 8},
                        {x: 6, y: 4}
                    ],
                    rotation: 25
                })
            },
            annulus
        );
        // The rotation is the one on the matched image
        expect(geometry).toEqual({center: {x: 70, y: 80}, size: {x: 12, y: 8}, innerSize: {x: 6, y: 4}, rotation: 25, isValid: true});
    });

    // AST gives -Number.MAX_VALUE, which is finite, for a point it cannot convert. Any such control point makes the
    // geometry invalid: the midpoint of a line with one bad end is finite and not AST's bad value either.
    test.each([
        [
            "an annulus whose center does not convert",
            annulus,
            [
                {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE},
                {x: 12, y: 8},
                {x: 6, y: 4}
            ]
        ],
        [
            "a line with one end that does not convert",
            {regionType: CARTA.RegionType.LINE, center: {x: 5, y: 5}, size: {x: 2, y: 2}, innerSize: {x: 0, y: 0}, controlPoints: [], rotation: 0},
            [
                {x: 10, y: 10},
                {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}
            ]
        ],
        [
            "a region with a NaN control point",
            annulus,
            [
                {x: 70, y: 80},
                {x: NaN, y: 8},
                {x: 6, y: 4}
            ]
        ]
    ])("marks %s as invalid on a matched image", (_name, region, controlPoints) => {
        const geometry = FrameStore.prototype.getRegionPixelGeometry.call({spatialReference: {}, spatialTransformAST: {}, getRegionFrameProperties: () => ({controlPoints, rotation: 0})}, region);
        expect(geometry.isValid).toBe(false);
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

    test("refuses a conversion for a script in another system or format than the script has read", async () => {
        const frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        runInAction(() => (frame.isValidWcs = true));
        const expected = {system: SystemType.ICRS, x: frame.shownFormats!.x, y: frame.shownFormats!.y};
        expect(frame.getWCSFromImagePos([{x: 1, y: 2}], expected)).toHaveLength(1);
        const refusal = expect.objectContaining({reason: "coordinates_changed"});
        expect(() => frame.getWCSFromImagePos([{x: 1, y: 2}], {...expected, y: "other"})).toThrow(refusal);
        await overlay.setSystem(SystemType.Galactic);
        expect(() => frame.getWCSFromImagePos([{x: 1, y: 2}], expected)).toThrow(refusal);
        expect(() => frame.getImagePosFromWCS([{x: "1", y: "2"}], expected)).toThrow(refusal);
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
        expect(frame.genRegionWcsProperties(CARTA.RegionType.ELLIPSE, [center, {x: 4, y: 6}], 30)).toMatchInlineSnapshot(`"ellipse(wcs:ICRS)[[10.5deg, 20.25deg], [11.1355287257", 13.7477270849"], 30.000000deg]"`);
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
        ).toMatchInlineSnapshot(`"ellipse(wcs:ICRS)[[10.5, 20.25], [11.1355287257", 13.7477270849"], 30.000000deg]"`);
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
        expect(set.mock.calls.slice(0, 2).map(call => call[1])).toEqual(["System=FK5, Equinox=J2000", `Format(${(frame as unknown as FrameStore).dirX})=hms.10, Format(${(frame as unknown as FrameStore).dirY})=dms.10`]);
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
        ).toBe('ellipse(wcs:GALACTIC)[[10.5deg, 20.25deg], [11.1355287257", 13.7477270849"], 30.000000deg]');
    });
});

describe("FrameStore coordinates from the backend", () => {
    const readFrameSet = AST.readFrameSet as Mock;
    const makeFrame = (axesNumbers: CARTA.AxesNumbers.$Properties, depth: number, ctypes: string[], selectedAxes?: CARTA.ImageAxesSelection.$Properties) => {
        const description = {axes: ctypes.map(type => ({type, length: 5})), selectedAxes};
        readFrameSet.mockClear();
        return new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, description, axesNumbers, depth, astFrameSet: "text"}} as unknown as FrameInfo);
    };

    test.each([
        ["a cube", {spatialX: 1, spatialY: 2, spectral: 4, stokes: 3, depth: 4}, 10, ["RA---SIN", "DEC--SIN", "STOKES", "FREQ"], [["text", [1, 2, 4], new Map(), true]]],
        ["an image", {spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3}, 1, ["RA---SIN", "DEC--SIN", "FREQ", "STOKES"], [["text", [1, 2], new Map(), true]]],
        [
            "a cube with the declination first",
            {spatialX: 2, spatialY: 1, spectral: 3, stokes: 0, depth: 3},
            10,
            ["DEC--SIN", "RA---SIN", "FREQ"],
            [
                ["text", [1, 2, 3], new Map(), true],
                ["text", [1, 2], new Map(), undefined]
            ]
        ],
        ["a cube with the spectral axis in the image", {spatialX: 1, spatialY: 3, spectral: 2, stokes: 0, depth: 3}, 10, ["RA---SIN", "FREQ", "DEC--SIN"], [["text", [1, 2, 3], new Map(), undefined]]]
    ])("reads the axes of %s without the Stokes axis", (_name, axesNumbers, depth, ctypes, calls) => {
        makeFrame(axesNumbers, depth, ctypes);
        expect(readFrameSet.mock.calls).toEqual(calls);
    });

    describe("the direction of a position angle", () => {
        const radians = (degrees: number) => (degrees * Math.PI) / 180;
        const latitude = radians(60);
        /** Coordinates around the center of an image, whose axes go to these directions: [east, north] for each pixel along x and y, in steps of 1 arcsec */
        const open = ([xEast, xNorth]: number[], [yEast, yNorth]: number[]) => {
            const frame = makeFrame({spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3}, 1, ["RA---SIN", "DEC--SIN", "FREQ", "STOKES"]) as any;
            const {width, height} = frame.frameInfo.fileInfoExtended;
            const [cx, cy] = [(width - 1) / 2, (height - 1) / 2];
            const size = radians(1 / 3600);
            const determinant = xEast * yNorth - yEast * xNorth;
            Object.assign(frame, {isValidWcs: true, defaultWcsSystem: SystemType.ICRS, wcsInfoForTransformation: {}});
            rs.spyOn(AST, "copy").mockReturnValue({} as AST.FrameSet);
            (AST.transformPoint as Mock).mockImplementation((_wcs: unknown, x: number, y: number, isForward: boolean = true) => {
                if (isForward) {
                    const [dx, dy] = [x - cx, y - cy];
                    return {x: 1 + ((dx * xEast + dy * yEast) * size) / Math.cos(latitude), y: latitude + (dx * xNorth + dy * yNorth) * size};
                }
                const [east, north] = [((x - 1) * Math.cos(latitude)) / size, (y - latitude) / size];
                return {x: cx + (east * yNorth - north * yEast) / determinant, y: cy + (north * xEast - east * xNorth) / determinant};
            });
            return frame as FrameStore;
        };
        const turned = [
            [-Math.cos(radians(25)), Math.sin(radians(25))],
            [Math.sin(radians(25)), Math.cos(radians(25))]
        ];

        test.each([
            ["with the north up", [-1, 0], [0, 1], 120],
            ["turned by 25 degrees", turned[0], turned[1], 95],
            ["with the east to the right", [1, 0], [0, 1], 60],
            ["upside down", [-1, 0], [0, -1], -120]
        ])("is that of the sky in an image %s", (_name, x, y, expected) => {
            expect((open(x, y).getDirectionOfPositionAngle(30) * 180) / Math.PI).toBeCloseTo(expected, 3);
        });

        test("has the north up without coordinates of the sky, and turns with a matched image", () => {
            const frame = makeFrame({spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3}, 1, ["RA---SIN", "DEC--SIN", "FREQ", "STOKES"]) as any;
            Object.assign(frame, {isValidWcs: false});
            expect(frame.getDirectionOfPositionAngle(0)).toBeCloseTo(Math.PI / 2, 10);
            const matchWith = (xAxis: number[], yAxis: number[]) => {
                (AST.transformPoint as Mock).mockImplementation((_mapping: unknown, x: number, y: number) => ({x: x * xAxis[0] + y * yAxis[0], y: x * xAxis[1] + y * yAxis[1]}));
                runInAction(() => Object.assign(frame, {spatialTransformAST: {}, spatialReference: {center: {x: 0, y: 0}}}));
            };
            matchWith([Math.cos(0.5), Math.sin(0.5)], [-Math.sin(0.5), Math.cos(0.5)]);
            expect(frame.getDirectionOfPositionAngle(0)).toBeCloseTo(Math.PI / 2 + 0.5, 10);
            expect(frame.getDirectionOfPositionAngle(0, true)).toBeCloseTo(Math.PI / 2 + 0.5, 10);

            // Contours are flipped with the sky, but the image itself is not.
            matchWith([-1, 0], [0, 1]);
            runInAction(() => (frame.spatialReference = {center: {x: 1, y: 0}}));
            expect((frame.getDirectionOfPositionAngle(30) * 180) / Math.PI).toBeCloseTo(120, 6);
            expect((frame.getDirectionOfPositionAngle(30, true) * 180) / Math.PI).toBeCloseTo(60, 6);
        });
    });

    const cubeOfTimes = {spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3};
    const ctypesWithTime = ["RA---SIN", "DEC--SIN", "FREQ", "STOKES", "TIME"];

    test("has a time axis that is stepped through or has a place, but none with one time", () => {
        const kind = CARTA.AxisKind;
        const open = (selectedAxes: CARTA.ImageAxesSelection.$Properties, length = 2) => {
            const kinds = [kind.AXIS_LONGITUDE, kind.AXIS_LATITUDE, kind.AXIS_SPECTRAL, kind.AXIS_STOKES, kind.AXIS_TIME];
            const axes = ctypesWithTime.map((type, i) => ({type, kind: kinds[i], length, unit: "s", values: [0, 86400], zeroMjd: 59000}));
            return new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, description: {axes, selectedAxes}, axesNumbers: cubeOfTimes, astFrameSet: ""}} as unknown as FrameInfo);
        };
        const fixed = open({x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 4, index: 1}]});
        expect(fixed.timeAxis).toMatchObject({axis: 4, isChannelAxis: false, times: [{mjdUtc: 59000}, {mjdUtc: 59001}]});
        expect(fixed.requiredTimeIndex).toBe(1);
        const stepped = open({x: 0, y: 1, channel: 4, stokes: 3});
        expect([stepped.timeAxis?.isChannelAxis, stepped.requiredTimeIndex]).toEqual([true, stepped.chosen.channel]);
        const single = open({x: 0, y: 1, channel: 2, stokes: 3}, 1);
        expect([single.timeAxis, single.requiredTimeIndex]).toEqual([undefined, undefined]);
        expect(open({x: 4, y: 1, channel: 2, stokes: 3}).timeAxis).toBeUndefined();
    });

    test.each([
        ["frequency and time", {x: 2, y: 4, stokes: 3}, 1, true, undefined],
        ["right ascension and frequency, at one declination", {x: 0, y: 2, channel: 4, stokes: 3}, 5, true, "Time"],
        ["right ascension and frequency, with the declination as channels", {x: 0, y: 2, channel: 1, stokes: 3}, 5, false, undefined],
        ["the sky", {x: 0, y: 1, channel: 2, stokes: 3}, 5, false, undefined]
    ])("knows a plane of mixed axes: %s", (_name, selectedAxes, depth, isMixedPlane, channels) => {
        const {AXIS_LONGITUDE: longitude, AXIS_LATITUDE: latitude, AXIS_SPECTRAL: spectral, AXIS_STOKES: stokes, AXIS_TIME: time} = CARTA.AxisKind;
        const kinds = [longitude, latitude, spectral, stokes, time];
        const description = {axes: ctypesWithTime.map((type, i) => ({type, kind: kinds[i], length: 5})), selectedAxes};
        const readPlane = AST.readPlaneFrameSet as Mock;
        readPlane.mockClear();
        const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 5, height: 5, description, axesNumbers: cubeOfTimes, depth, astFrameSet: "text"}} as unknown as FrameInfo);
        expect([frame.isMixedPlane, frame.isNormalImage && isMixedPlane, frame.otherChannelAxis?.name]).toEqual([isMixedPlane, false, channels]);
        expect(readPlane).toHaveBeenCalledTimes(isMixedPlane ? 1 : 0);
        if (isMixedPlane) {
            expect(readPlane.mock.calls[0].slice(1, 3)).toEqual([
                [selectedAxes.x + 1, selectedAxes.y + 1],
                [5, 5]
            ]);
            expect([frame.isStretchedToView, frame.isValidWcs]).toEqual([true, false]);
            const spectralPlace = selectedAxes.x === 2 ? 1 : 2;
            expect((AST.set as Mock).mock.calls.map(call => call[1])).toContain(`Unit(${spectralPlace})=GHz`);
        }
    });

    test("a PV image is one of a spectral axis and another also if the axes it opened with are given", () => {
        const axes = [
            {kind: CARTA.AxisKind.AXIS_LINEAR, type: "OFFSET", length: 5},
            {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", length: 5}
        ];
        const axesNumbers = {spatialX: 1, spatialY: 0, spectral: 2, stokes: 0, depth: 0};
        const description = {axes, selectedAxes: {x: 0, y: 1}, isSpectralAxisLinear: true};
        const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 1, description, axesNumbers, astFrameSet: ""}} as unknown as FrameInfo);
        expect([frame.isPVImage, frame.isSwappedZ, frame.isMixedPlane]).toEqual([true, true, false]);
    });

    test("counts the dates of a shown time axis from its zero, if the file has it", () => {
        const {AXIS_LONGITUDE: longitude, AXIS_LATITUDE: latitude, AXIS_SPECTRAL: spectral, AXIS_STOKES: stokes, AXIS_TIME: time} = CARTA.AxisKind;
        const kinds = [longitude, latitude, spectral, stokes, time];
        const open = (selectedAxes: CARTA.ImageAxesSelection.$Properties, axis: CARTA.ImageAxis.$Properties) => {
            const axes = ctypesWithTime.map((type, i) => ({type, kind: kinds[i], length: 2, unit: "s", values: [0, 1.5], ...(i === 4 ? axis : {})}));
            return new FrameStore({
                ...STOKES_CUBEFRAME_INFO,
                fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, width: 2, height: 2, depth: 1, description: {axes, selectedAxes}, axesNumbers: cubeOfTimes, astFrameSet: ""}
            } as unknown as FrameInfo).timeOrigins;
        };
        const waterfall = {x: 2, y: 4, stokes: 3};
        expect(open(waterfall, {zeroMjd: 59000})).toEqual([undefined, {zeroMjd: 59000, unit: "s", digits: 3}]);
        expect(open(waterfall, {})).toEqual([undefined, undefined]);
        // AST does not know centuries.
        expect(open(waterfall, {zeroMjd: 59000, unit: "cy"})).toEqual([undefined, undefined]);
        expect(open({x: 0, y: 1, channel: 2, stokes: 3}, {zeroMjd: 59000})).toEqual([]);
    });

    test("takes the frequency of its place to convert the intensities of times", () => {
        const {AXIS_LONGITUDE: longitude, AXIS_LATITUDE: latitude, AXIS_SPECTRAL: spectral, AXIS_STOKES: stokes, AXIS_TIME: time} = CARTA.AxisKind;
        const kinds = [longitude, latitude, spectral, stokes, time];
        const open = (type: string, selectedAxes: CARTA.ImageAxesSelection.$Properties) => {
            const axes = ctypesWithTime.map((name, i) => ({type: i === 2 ? type : name, kind: kinds[i], length: 3, unit: i === 2 ? "Hz" : "s", referencePixel: 0, referenceValue: 1e9, increment: 1e8}));
            const fileInfoExtended = {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 3, stokes: 1, description: {axes, selectedAxes}, axesNumbers: cubeOfTimes, astFrameSet: ""};
            return new FrameStore({...STOKES_CUBEFRAME_INFO, beamTable: [{...STOKES_CUBEFRAME_INFO.beamTable[0]}], fileInfoExtended} as unknown as FrameInfo);
        };
        const times = {x: 0, y: 1, channel: 4, stokes: 3, positions: [{axis: 2, index: 2}]};
        const frame = open("FREQ", times);
        expect(frame.intensityConfig.freqGHz).toEqual([1.2, 1.2, 1.2]);
        frame.pixelChanges.confirm({axisPositions: new Map([[2, 1]])});
        expect(frame.intensityConfig.freqGHz).toEqual([1.1, 1.1, 1.1]);
        expect(open("VOPT", times).intensityConfig.freqGHz).toBeUndefined();
    });

    test("shows the times of its channels instead of frequencies, and finds the channel of a time", () => {
        const {AXIS_LONGITUDE: longitude, AXIS_LATITUDE: latitude, AXIS_SPECTRAL: spectral, AXIS_STOKES: stokes, AXIS_TIME: time} = CARTA.AxisKind;
        const kinds = [longitude, latitude, spectral, stokes, time];
        const axes = ctypesWithTime.map((type, i) => ({type, kind: kinds[i], length: 3, unit: "s", values: i === 4 ? [0, 10, 30] : []}));
        const open = (selectedAxes: CARTA.ImageAxesSelection.$Properties) =>
            new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, depth: 3, description: {axes, selectedAxes}, axesNumbers: cubeOfTimes, astFrameSet: ""}} as unknown as FrameInfo);
        const frame = open({x: 0, y: 1, channel: 4, stokes: 3});
        expect([frame.channelType, frame.isSpectralChannel, frame.spectralLabel, frame.spectralUnitStr]).toEqual(["Time", true, "Time (s)", "s"]);
        expect(frame.getFreqWithChannel(1)).toEqual({spectralString: "Time: 10 s", velocityString: "", freqString: ""});
        expect(frame.channelValues).toEqual([0, 10, 30]);
        expect(Array.from(frame.spectralCoordsSupported?.keys() ?? [])).toEqual(["Time (s)", "Channel"]);
        expect([4, 21, 99].map(value => frame.findChannelIndexInCoordinate(value, null, null, null))).toEqual([0, 2, 2]);
        expect(frame.findChannelPositionInCoordinate(20, null, null, null)).toBe(1.5);
        expect(frame.setSpectralReference(open({x: 0, y: 1, channel: 4, stokes: 3}))).toBe(false);

        expect(open({x: 0, y: 1, channel: 2, stokes: 3}).otherChannelAxis).toBeUndefined();
        // The frequency is on the screen, so the channel axis is the declination, as in a cube that was turned.
        expect(open({x: 0, y: 2, channel: 1, stokes: 3}).otherChannelAxis).toBeUndefined();
    });

    test.each([
        ["the usual ones", {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 4, index: 3}]}, 5, [1, 2, 3], [[5, 4]], [1, 2, 3]],
        [
            "one channel, whose axis has no use",
            {x: 0, y: 1, stokes: 3},
            1,
            [1, 2],
            [
                [3, 1],
                [5, 1]
            ],
            [1, 2, 3]
        ],
        ["time as the channel axis", {x: 0, y: 1, channel: 4, stokes: 3, positions: [{axis: 2, index: 1}]}, 5, [1, 2, 5], [[3, 2]], [1, 2, 0]],
        ["the declination as the horizontal axis", {x: 1, y: 0, channel: 2, stokes: 3}, 5, [2, 1, 3], [[5, 1]], [2, 1, 3]]
    ])("reads the axes that the backend uses: %s", (_name, selectedAxes, depth, axes, otherPixels, places) => {
        const frame = makeFrame(cubeOfTimes, depth, ctypesWithTime, selectedAxes);
        expect(readFrameSet.mock.calls[0]).toEqual(["text", axes, new Map(otherPixels as [number, number][]), true]);
        expect([frame.dirX, frame.dirY, frame.spectral]).toEqual(places);
        expect(frame.renderedAxesNumbers).toEqual([selectedAxes.x + 1, selectedAxes.y + 1]);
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

describe("the axes of the frame set", () => {
    // The numbers of the axes in the file, and those in the frame set, which has no Stokes and no time.
    test.each([
        ["RA, DEC, FREQ", {spatialX: 1, spatialY: 2, spectral: 3, depth: 3}, [1, 2, 3]],
        ["RA, DEC, STOKES, FREQ", {spatialX: 1, spatialY: 2, spectral: 4, stokes: 3, depth: 4}, [1, 2, 3]],
        ["RA, DEC, TIME, FREQ", {spatialX: 1, spatialY: 2, spectral: 4, depth: 4}, [1, 2, 3]],
        ["RA, DEC, STOKES, TIME, FREQ", {spatialX: 1, spatialY: 2, spectral: 5, stokes: 3, depth: 5}, [1, 2, 3]],
        ["RA, DEC, FREQ, STOKES, TIME", {spatialX: 1, spatialY: 2, spectral: 3, stokes: 4, depth: 3}, [1, 2, 3]],
        ["FREQ, STOKES, RA, DEC", {spatialX: 3, spatialY: 4, spectral: 1, stokes: 2, depth: 4}, [2, 3, 1]],
        ["RA, DEC, TIME as channels", {spatialX: 1, spatialY: 2, spectral: 0, depth: 3}, [1, 2, 0]],
        ["OFFSET, FREQ", {spatialX: 0, spatialY: 0, spectral: 2, depth: 0}, [0, 0, 2]],
        ["RA, DEC", {spatialX: 1, spatialY: 2, spectral: 0, depth: 0}, [1, 2, 0]]
    ])("of %s", (_name, axesNumbers, expected) => {
        const frame = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileInfoExtended: {axesNumbers}}}) as FrameStore;
        expect([frame.dirX, frame.dirY, frame.spectral]).toEqual(expected);
    });

    test("leaves out the axes that are not shown", () => {
        const readFrameSet = AST.readFrameSet as unknown as ReturnType<typeof rs.fn>;
        readFrameSet.mockClear();
        const axesNumbers = {spatialX: 1, spatialY: 2, spectral: 5, stokes: 3, depth: 5};
        new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfoExtended: {...STOKES_CUBEFRAME_INFO.fileInfoExtended, axesNumbers}} as any);
        expect(readFrameSet.mock.calls.map(call => call[1])).toContainEqual([1, 2, 5]);
    });
});

describe("getSpatialMatchingError", () => {
    test.each([
        {ratio: 1.008, referenceRatio: 1, expected: "The pixels of a.fits are not square."},
        {ratio: 1, referenceRatio: 0.9988, expected: "The pixels of b.fits are not square."},
        {ratio: 1.008, referenceRatio: 0.9988, expected: "The pixels of a.fits and b.fits are not square."},
        {ratio: NaN, referenceRatio: 1, expected: "a.fits has no sky coordinates."},
        {ratio: 1, referenceRatio: NaN, expected: "b.fits has no sky coordinates."},
        {ratio: NaN, referenceRatio: NaN, expected: "a.fits and b.fits have no sky coordinates."}
    ])("says which image has the pixels that are not square, for $ratio and $referenceRatio", ({ratio, referenceRatio, expected}) => {
        const makeFrame = (name: string, framePixelRatio: number) => {
            const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, fileInfo: {...STOKES_CUBEFRAME_INFO.fileInfo, name}});
            return Object.assign(frame, {framePixelRatio, isValidWcs: isFinite(framePixelRatio)}) as FrameStore;
        };
        const frame = makeFrame("a.fits", ratio);
        const reference = makeFrame("b.fits", referenceRatio);
        expect(frame.setSpatialReference(reference)).toBe(false);
        expect(frame.getSpatialMatchingError(reference)).toBe(expected);
    });
});

describe("an image without coordinates", () => {
    const makeFrame = (properties: object) => Object.assign(new FrameStore(STOKES_CUBEFRAME_INFO), {framePixelRatio: NaN, isValidWcs: false, ...properties}) as FrameStore;

    test("has square pixels, so its regions can be rotated, also when they are made", async () => {
        const frame = makeFrame({});
        expect(frame.hasSquarePixels).toBe(true);
        const points = [
            {x: 5, y: 5},
            {x: 4, y: 2}
        ];
        const region = await frame.regionSet.addRegionAsync(CARTA.RegionType.ELLIPSE, points, 30);
        expect(region.rotation).toBe(30);
        region.setRotation(40);
        expect(region.rotation).toBe(40);
    });

    test("cannot be matched by sky coordinates, and its regions stay as they are", async () => {
        const [frame, reference] = [makeFrame({}), makeFrame({})];
        const region = await frame.regionSet.addRegionAsync(
            CARTA.RegionType.RECTANGLE,
            [
                {x: 5, y: 5},
                {x: 4, y: 2}
            ],
            30
        );
        expect(frame.setSpatialReference(reference)).toBe(false);
        expect(frame.spatialReference).toBeNull();
        expect(frame.regionSet.regions).toContain(region);
        expect(region.rotation).toBe(30);
    });

    test.each([
        ["axes of different units, which is stretched to the view", {isValidWcs: true}],
        ["pixels that are not square", {framePixelRatio: 2}]
    ])("differs from an image with %s, whose regions stay upright", async (_name, properties) => {
        const frame = makeFrame(properties);
        expect(frame.hasSquarePixels).toBe(false);
        const points = [
            {x: 5, y: 5},
            {x: 4, y: 2}
        ];
        await expect(frame.regionSet.addRegionAsync(CARTA.RegionType.ELLIPSE, points, 30)).rejects.toMatchObject({reason: "rotation_unsupported", parameter: "rotation"});
        const region = await frame.regionSet.addRegionAsync(CARTA.RegionType.ELLIPSE, points);
        region.setRotation(30);
        expect(region.rotation).toBe(0);
    });
});

describe("setFile", () => {
    test.each([
        {title: "the default title", custom: undefined, expected: "moved.fits"},
        {title: "a title of the user", custom: "My cube", expected: "My cube"}
    ])("takes another file, with $title", ({custom, expected}) => {
        const frame = new FrameStore({...STOKES_CUBEFRAME_INFO, directory: "data", hdu: "2", fileInfo: {name: "gone.fits"} as any});
        if (custom) {
            frame.setTitleCustomText(custom);
        }
        const {fileInfoExtended} = frame.frameInfo;
        frame.setFile({directory: "other", filename: "moved.fits"}, {name: "moved.fits"} as any, fileInfoExtended, [{majorAxis: 2}]);
        expect(frame.frameInfo.beamTable).toEqual([{majorAxis: 2}]);
        expect([frame.filename, frame.frameInfo.directory, frame.frameInfo.openedFilename, frame.frameInfo.hdu]).toEqual(["moved.fits", "other", "moved.fits", ""]);
        expect([frame.titleCustomText, frame.defaultTitleText]).toEqual([expected, "moved.fits"]);
    });
});

describe("FrameStore.show", () => {
    const histogram = {numBins: 2, binWidth: 1, firstBinCenter: 0.5, bins: [1, 2], mean: 1, stdDev: 1};
    const createFrame = () => new FrameStore(STOKES_CUBEFRAME_INFO);
    test("shows a plane, its histogram and the range of its Stokes together", () => {
        const frame = createFrame();
        expect(frame.shown).toBeUndefined();
        const seen: unknown[] = [];
        const stop = autorun(() => seen.push([frame.shown?.channel, frame.shown?.histogram?.bins, frame.renderConfig.scaleMaxVal > 1.9]));
        frame.show({channel: 2, stokes: 1, histogram});
        stop();
        expect(seen.slice(1)).toEqual([[2, [1, 2], true]]);
        expect(frame.shown).toEqual({channel: 2, stokes: 1, pixels: frame.backendPixels, histogram});
        expect([frame.requested, frame.renderConfig.stokesIndex, frame.renderConfig.histogram]).toMatchObject([{channel: 2, stokes: 1}, 1, histogram]);
    });

    test("uses the place of a computed polarization in the list of the image", () => {
        const info = structuredClone(STOKES_CUBEFRAME_INFO);
        Object.assign(info.fileInfoExtended, {stokes: 4});
        info.fileInfoExtended.description!.stokesTypes = [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.V];
        const frame = new FrameStore(info);
        expect(frame.polarizations.indexOf(Polarizations.PFlinear)).toBeGreaterThan(3);
        frame.show({channel: 0, stokes: Polarizations.PFlinear, histogram});
        expect(frame.renderConfig.stokesIndex).toBe(frame.polarizations.indexOf(Polarizations.PFlinear));
    });

    test("keeps the same plane when only more of its tiles arrive, and takes a new histogram of it", () => {
        const frame = createFrame();
        frame.show({channel: 1, stokes: 0, histogram});
        const {shown} = frame;
        frame.show({channel: 1, stokes: 0});
        expect(frame.shown).toBe(shown);
        frame.show({channel: 1, stokes: 0, histogram: {...histogram, bins: [3, 4]}});
        expect(frame.shown).not.toBe(shown);
        expect(frame.shown?.histogram?.bins).toEqual([3, 4]);
    });

    test("keeps the shared range of matched images when one of them goes to another Stokes", () => {
        const [reference, matched] = [createFrame(), createFrame()];
        const rangesOf = () => [reference, matched].map(({renderConfig}) => [renderConfig.scaleMinVal, renderConfig.scaleMaxVal]);
        [reference, matched].forEach(frame => frame.show({channel: 0, stokes: 0, histogram}));
        // A range from before the match does not come back.
        matched.show({channel: 0, stokes: 1, histogram});
        matched.renderConfig.setCustomScale(7, 8);
        matched.show({channel: 0, stokes: 0, histogram});
        matched.setRasterScalingReference(reference);
        reference.renderConfig.setCustomScale(-3, 5);
        matched.show({channel: 0, stokes: 1, histogram});
        expect(rangesOf()).toEqual([
            [-3, 5],
            [-3, 5]
        ]);
        // Neither does a percentile overwrite the range of the user.
        reference.show({channel: 0, stokes: 1, histogram});
        expect(rangesOf()).toEqual([
            [-3, 5],
            [-3, 5]
        ]);
        // The percentile of the group follows the plane, as it does from channel to channel.
        reference.renderConfig.setPercentileRank(100);
        reference.show({channel: 0, stokes: 0, histogram: {...histogram, firstBinCenter: 10.5}});
        expect(rangesOf()).toEqual([
            [10, 12],
            [10, 12]
        ]);
        // An image of its own keeps a range for each Stokes.
        matched.clearRasterScalingReference();
        matched.renderConfig.setCustomScale(1, 2);
        matched.show({channel: 0, stokes: 0, histogram});
        expect(rangesOf()[1]).not.toEqual([1, 2]);
    });

    test("does not keep the histogram of the last plane for one that could not be read, or for another place", () => {
        const frame = createFrame();
        frame.show({channel: 1, stokes: 0, histogram});
        frame.show({channel: 1, stokes: 0, hasFailed: true});
        expect(frame.shown).toEqual({channel: 1, stokes: 0, pixels: frame.backendPixels, histogram: undefined});
        expect(frame.renderConfig.histogram).toBeUndefined();

        frame.show({channel: 1, stokes: 0, histogram});
        frame.pixelChanges.choose({axisPositions: new Map([[3, 1]])});
        frame.pixelChanges.confirm({axisPositions: new Map([[3, 1]])});
        // Some tiles are there, but not the histogram.
        frame.show({channel: 1, stokes: 0});
        expect(frame.isChosenPlaneShown).toBe(false);
        frame.show({channel: 1, stokes: 0, hasFailed: true});
        expect(frame.shown).toEqual({channel: 1, stokes: 0, pixels: frame.backendPixels, histogram: undefined});
    });

    test("a plane of another place does not wait for a histogram that failed after its first tiles", () => {
        const frame = createFrame();
        frame.show({channel: 1, stokes: 0, histogram});
        // Only more tiles of the plane are missing.
        frame.show({channel: 1, stokes: 0, isPartial: true});
        expect(frame.shown?.histogram).toEqual(histogram);

        frame.pixelChanges.choose({axisPositions: new Map([[3, 1]])});
        frame.pixelChanges.confirm({axisPositions: new Map([[3, 1]])});
        frame.show({channel: 1, stokes: 0, isPartial: true});
        expect(frame.shown).toEqual({channel: 1, stokes: 0, pixels: frame.backendPixels, histogram: undefined});
    });

    test("tells whether the chosen plane is on the screen, and which plane is", () => {
        const frame = createFrame();
        frame.setChannels(2, 1, false);
        expect([frame.isChosenPlaneShown, frame.shownChannel, frame.shownStokes]).toEqual([false, 2, 1]);
        frame.show({channel: 2, stokes: 1, histogram});
        expect(frame.isChosenPlaneShown).toBe(true);
        for (const [channel, stokes] of [
            [1, 1],
            [2, 0]
        ]) {
            frame.setChannels(channel, stokes, false);
            expect([frame.isChosenPlaneShown, frame.shownChannel, frame.shownStokes]).toEqual([false, 2, 1]);
        }
        frame.setChannels(2, 1, false);
        expect(frame.isChosenPlaneShown).toBe(true);

        // Another place, first chosen, and then known to the backend
        const place = {axisPositions: new Map([[3, 1]])};
        frame.pixelChanges.choose(place);
        expect(frame.isChosenPlaneShown).toBe(false);
        frame.pixelChanges.confirm(place);
        expect(frame.isChosenPlaneShown).toBe(false);
        frame.show({channel: 2, stokes: 1, histogram});
        expect(frame.isChosenPlaneShown).toBe(true);
    });

    test("knows the range of the chosen plane when the quantiles of its clip rule are there too", () => {
        const frame = createFrame();
        frame.show({channel: 0, stokes: 0, histogram});
        frame.setChannels(1, 0, false);
        expect(frame.isRangeKnown).toBe(false);
        runInAction(() => (frame.renderConfig.isClipRulePending = true));
        frame.show({channel: 1, stokes: 0, histogram});
        expect(frame.isRangeKnown).toBe(false);
        runInAction(() => (frame.renderConfig.isClipRulePending = false));
        expect(frame.isRangeKnown).toBe(true);
    });

    test("waits for the same plane again when the file can have changed", () => {
        const frame = createFrame();
        frame.show({channel: 0, stokes: 0, histogram});
        frame.pixelChanges.renew();
        expect([frame.isChosenPlaneShown, frame.shown?.histogram]).toEqual([false, histogram]);
        frame.show({channel: 0, stokes: 0, histogram});
        expect(frame.isChosenPlaneShown).toBe(true);
    });
});

describe("FrameStore contours and vectors that are on their way", () => {
    const fileId = STOKES_CUBEFRAME_INFO.fileId;
    const {backendService} = AppStore.Instance;
    const partOf = (channel: number, more: CARTA.PartOfResult.$Properties = {}): CARTA.PartOfResult.$Properties => ({plane: {fileId, channel, stokes: {index: 0}}, part: 0, isLast: true, outcome: {}, ...more});
    let frame: FrameStore;

    beforeEach(() => {
        rs.spyOn(console, "log").mockImplementation(() => {});
        frame = new FrameStore(STOKES_CUBEFRAME_INFO);
        rs.spyOn(backendService, "setContourParameters").mockReturnValue(true);
        rs.spyOn(backendService, "setVectorOverlayParameters").mockReturnValue(true);
    });

    afterEach(() => rs.restoreAllMocks());

    const sendContours = (part: CARTA.PartOfResult.$Properties) => frame.updateFromContourData({fileId, contourSets: [{level: 1, part}], progress: 1});
    const sendVectors = (part: CARTA.PartOfResult.$Properties) => frame.updateFromVectorOverlayData({fileId, part, progress: 1});

    test("contours wait for each request, and for another channel", () => {
        frame.contourConfig.setContourConfiguration([1], CARTA.SmoothingMode.GaussianBlur, 4);
        expect(frame.isWaitingForContours).toBe(false);
        frame.applyContours();
        expect(frame.isWaitingForContours).toBe(true);
        sendContours(partOf(0));
        expect(frame.isWaitingForContours).toBe(false);

        // The backend answers the same settings too.
        frame.applyContours();
        expect(frame.isWaitingForContours).toBe(true);
        sendContours(partOf(0));

        frame.contourConfig.setContourConfiguration([1], CARTA.SmoothingMode.GaussianBlur, 6);
        frame.applyContours();
        // The contours from before stay until the new ones come.
        expect([frame.isWaitingForContours, frame.contourProgress]).toEqual([true, 1]);
        sendContours(partOf(0));
        expect(frame.isWaitingForContours).toBe(false);

        runInAction(() => (frame.requested = {channel: 1, stokes: 0}));
        expect(frame.isWaitingForContours).toBe(true);
        sendContours(partOf(1, {outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY}}));
        expect(frame.isWaitingForContours).toBe(false);
    });

    test("vectors wait from the first request on, and again after a clear", () => {
        expect(frame.isWaitingForVectorOverlay).toBe(false);
        frame.applyVectorOverlay();
        expect([frame.isWaitingForVectorOverlay, frame.vectorOverlayStore.progress]).toEqual([true, -1]);
        sendVectors(partOf(0, {isLast: false}));
        expect(frame.isWaitingForVectorOverlay).toBe(true);
        sendVectors(partOf(0, {part: 1}));
        expect(frame.isWaitingForVectorOverlay).toBe(false);

        frame.clearVectorOverlay();
        expect(frame.isWaitingForVectorOverlay).toBe(false);
        frame.applyVectorOverlay();
        expect(frame.isWaitingForVectorOverlay).toBe(true);
    });
});
