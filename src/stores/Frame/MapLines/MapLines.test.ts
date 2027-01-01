import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

rs.mock("services", () => ({ContourWebGLService: {Instance: {gl: null}}, VectorOverlayWebGLService: {Instance: {gl: null}}}));
rs.mock("carta_computation", () => ({GenerateVertexData: (vertices: Float32Array) => new Float32Array(vertices.length * 4)}));
rs.mock("utilities", () => ({
    GL2: {},
    equalIfBothFinite: () => true,
    ProtobufProcessing: {processContourSet: ({level, decimationFactor}: CARTA.ContourSet.$Properties) => ({level, indexOffsets: new Int32Array([0]), coordinates: decimationFactor ? new Float32Array(2 * decimationFactor) : undefined})}
}));
rs.mock("models", () => ({}));

import type {FrameStore} from "stores/Frame/FrameStore";

import {MapLines} from "./MapLines";

describe("MapLines", () => {
    const config = {levels: [1, 2]};
    const frame = {frameInfo: {fileId: 7}, contourConfig: config, vectorOverlayConfig: {}} as unknown as FrameStore;
    let lines: MapLines;

    const partOf = (channel: number, part: CARTA.PartOfResult.$Properties) => ({plane: {fileId: 7, channel, stokes: {index: 0}}, ...part});
    /** A complete level with some vertices */
    const addLevel = (channel: number, level: number, vertices: number, outcome: CARTA.Outcome.$Properties = {}) =>
        lines.addContours(channel, {contourSets: [{level, decimationFactor: vertices, part: partOf(channel, {part: 0, isLast: true, outcome})}], progress: 1});
    const addVectors = (channel: number, intensities: number[], outcome: CARTA.Outcome.$Properties = {}) => {
        const imageData = new Uint8Array(new Float32Array(intensities).buffer);
        lines.addVectors(channel, {intensityTiles: intensities.length ? [{width: intensities.length, height: 1, imageData}] : [], angleTiles: [], part: partOf(channel, {part: 0, isLast: true, outcome}), progress: 1});
    };

    beforeEach(() => {
        rs.spyOn(console, "log").mockImplementation(() => {});
        config.levels = [1, 2];
        lines = new MapLines(frame);
    });

    afterEach(() => rs.restoreAllMocks());

    test("asks only once for the lines of a channel, also when two panels have it, and forgets those out of view", () => {
        expect(lines.show(0, [3, 3, 4], [4])).toEqual({contours: [3, 4], vectors: [4]});
        addLevel(3, 1, 10);
        addLevel(4, 1, 20);
        expect(lines.show(0, [4, 5], [4])).toEqual({contours: [5], vectors: []});
        expect([3, 4].map(channel => lines.contoursOf(channel).get(1)?.vertexCount)).toEqual([undefined, 20]);
        // What is still on its way for a channel out of view is left out.
        addLevel(3, 1, 10);
        expect(lines.contoursOf(3).size).toBe(0);
        expect(lines.show(0, [3, 4, 5], [])).toEqual({contours: [3], vectors: []});
    });

    test("asks for all lines again with another Stokes", () => {
        lines.show(0, [3], [3]);
        addLevel(3, 1, 10);
        expect(lines.show(1, [3], [3])).toEqual({contours: [3], vectors: [3]});
        expect(lines.contoursOf(3).size).toBe(0);
    });

    test("has the progress and the result of all channels together", () => {
        expect(lines.contourProgressOf(1)).toBe(0);
        lines.show(0, [3, 4], []);
        addLevel(3, 1, 10);
        expect([lines.contourProgressOf(1), lines.contourProgressOf(2)]).toEqual([0.5, 0]);
        addLevel(4, 1, 0, {code: CARTA.ErrorCode.ERROR_INVALID_REQUEST, message: "too many"});
        expect(lines.contourProgressOf(1)).toBe(1);
        expect(lines.contourResultOf(1)).toEqual({vertices: 10, failure: expect.objectContaining({message: "too many"})});
    });

    test("is complete when the image has none of the channels of the map", () => {
        expect([lines.contourProgressOf(1), lines.vectorProgress]).toEqual([0, 0]);
        lines.expectContours(0, []);
        lines.expectVectors(0, []);
        expect([lines.contourProgressOf(1), lines.vectorProgress]).toEqual([1, 1]);
        expect(lines.contourResultOf(1)).toEqual({vertices: 0, failure: undefined});
        lines.show(0, [3], [3]);
        expect([lines.contourProgressOf(1), lines.vectorProgress]).toEqual([0, 0]);
    });

    test("waits for new lines after new settings, keeps the old ones until then, and drops levels that are gone", () => {
        lines.show(0, [3], []);
        addLevel(3, 1, 10);
        addLevel(3, 2, 10);
        config.levels = [2, 5];
        lines.expectContours(0, [3]);
        expect([1, 2, 5].map(level => lines.contoursOf(3).get(level)?.vertexCount)).toEqual([undefined, 10, undefined]);
        expect(lines.contourProgressOf(2)).toBe(0);
        // The backend sends the lines of all channels without a new view.
        expect(lines.show(0, [3], [])).toEqual({contours: [], vectors: []});
        addLevel(3, 2, 4);
        expect([lines.contoursOf(3).get(2)?.vertexCount, lines.contourProgressOf(2)]).toEqual([4, 1]);
        // A late part of a level that is gone
        addLevel(3, 1, 10);
        expect(lines.contoursOf(3).has(1)).toBe(false);
    });

    test("waits for all lines again after a new mask, and keeps the old ones until then", () => {
        lines.show(0, [3], [3]);
        addLevel(3, 1, 10);
        addVectors(3, [2, 5]);
        lines.expectNew();
        expect([lines.contourProgressOf(1), lines.vectorProgress]).toEqual([0, 0]);
        expect([lines.contoursOf(3).get(1)?.vertexCount, lines.intensityRange.max]).toEqual([10, 5]);
        expect(lines.show(0, [3], [3])).toEqual({contours: [], vectors: []});
        addLevel(3, 1, 4);
        addVectors(3, [1]);
        expect([lines.contourProgressOf(1), lines.vectorProgress, lines.intensityRange.max]).toEqual([1, 1, 1]);
    });

    test("scales the vectors of all channels in the same way", () => {
        lines.show(0, [], [3, 4, 5]);
        expect([lines.vectorProgress, lines.intensityRange]).toEqual([0, {min: undefined, max: undefined}]);
        addVectors(3, [2, 5]);
        addVectors(4, [1, 3]);
        expect(lines.vectorProgress).toBeCloseTo(2 / 3);
        expect(lines.intensityRange).toEqual({min: 1, max: 5});
        addVectors(5, [], {code: CARTA.ErrorCode.ERROR_INVALID_REQUEST, message: "no Q"});
        expect([lines.vectorProgress, lines.vectorFailure?.message]).toEqual([1, "no Q"]);
        expect(lines.intensityRange).toEqual({min: 1, max: 5});
    });
});
