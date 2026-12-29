import {afterAll, beforeAll, describe, expect, type Mock, rs, test} from "@rstest/core";
import * as MockedAST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {FrequencyUnit} from "enums";

import {loadAst, readCards} from "../../ast_wrapper/readCards.testUtils";
import * as AST from "../../ast_wrapper/wrapper";
import {type FrameInfo, FrameStore} from "../index";

const DEPTH = 50;
const FILE_REST_FREQ = 1.4e9;

const SPECTRAL_AXES = [
    {ctype: "VRAD", unit: "m/s", value: -20000, step: 1000},
    {ctype: "VELO-LSR", unit: "m/s", value: -20000, step: 1000},
    {ctype: "FREQ", unit: "Hz", value: 1.4e9, step: 1e5}
];

function makeFrame({ctype, unit, value, step}: (typeof SPECTRAL_AXES)[number], restFreq?: number): FrameStore {
    const axes = [
        {ctype: "RA---SIN", unit: "deg", value: 180, step: -0.001, pixel: 8, kind: CARTA.AxisKind.AXIS_LONGITUDE},
        {ctype: "DEC--SIN", unit: "deg", value: -30, step: 0.001, pixel: 8, kind: CARTA.AxisKind.AXIS_LATITUDE},
        {ctype, unit, value, step, pixel: 1, kind: CARTA.AxisKind.AXIS_SPECTRAL}
    ];
    const cards = [
        "NAXIS   = 3",
        "NAXIS1  = 16",
        "NAXIS2  = 16",
        `NAXIS3  = ${DEPTH}`,
        ...axes.flatMap((axis, i) => [`CTYPE${i + 1}  = '${axis.ctype}'`, `CUNIT${i + 1}  = '${axis.unit}'`, `CRPIX${i + 1}  = ${axis.pixel}`, `CRVAL${i + 1}  = ${axis.value}`, `CDELT${i + 1}  = ${axis.step}`]),
        "SPECSYS = 'LSRK'",
        ...(restFreq ? [`RESTFRQ = ${restFreq}`] : [])
    ];
    (MockedAST.readFrameSet as Mock).mockImplementation(() => readCards(cards));
    return new FrameStore({
        fileId: 0,
        directory: "",
        hdu: "",
        fileInfo: {name: "", type: CARTA.FileType.FITS},
        fileInfoExtended: {
            dimensions: 3,
            width: 16,
            height: 16,
            depth: DEPTH,
            stokes: 1,
            axesNumbers: {spatialX: 1, spatialY: 2, spectral: 3, stokes: 0, depth: 3},
            description: {
                axes: axes.map(axis => ({kind: axis.kind, type: axis.ctype, unit: axis.unit, referencePixel: axis.pixel, referenceValue: axis.value})),
                restFreq,
                spectralSystem: "LSRK",
                isSpectralAxisLinear: true
            }
        },
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable: [],
        lelExpr: false,
        generated: false
    } as unknown as FrameInfo);
}

// These tests use the real AST, because the error is in how AST reacts to a new rest frequency.
describe("a rest frequency that the user sets", () => {
    const names = Object.keys(AST).filter(name => typeof AST[name] === "function" && rs.isMockFunction(MockedAST[name]));

    beforeAll(async () => {
        await loadAst();
        names.forEach(name => (MockedAST[name] as Mock).mockImplementation(AST[name]));
    });

    afterAll(() => names.forEach(name => (MockedAST[name] as Mock).mockReset()));

    test.each(SPECTRAL_AXES.flatMap(axis => [undefined, FILE_REST_FREQ].map(restFreq => ({...axis, restFreq}))))("keeps the channels of the shown values, for $ctype and $restFreq Hz in the file", ({restFreq, ...axis}) => {
        const frame = makeFrame(axis, restFreq);
        const channels = [0, 10, DEPTH - 1];
        const findChannels = () => channels.map(channel => frame.findChannelIndexByValue(frame.channelValues?.[channel]));
        expect(findChannels()).toEqual(channels);

        frame.restFreqStore.setCustomUnit(FrequencyUnit.MHZ);
        frame.restFreqStore.setCustomVal(1420.406);
        expect(frame.restFreqStore.restFreqInHz).toBeCloseTo(1.420406e9);
        expect(findChannels()).toEqual(channels);

        frame.restFreqStore.setCustomVal(1300);
        expect(findChannels()).toEqual(channels);

        frame.restFreqStore.restoreDefaults();
        expect(frame.restFreqStore.restFreqInHz).toBe(restFreq);
        expect(findChannels()).toEqual(channels);
    });
});
