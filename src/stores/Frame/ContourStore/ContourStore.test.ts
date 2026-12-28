import {rs} from "@rstest/core";
import type {CARTA} from "carta-protobuf";

rs.mock("services", () => ({ContourWebGLService: {Instance: {gl: null}}}));
rs.mock("carta_computation", () => ({GenerateVertexData: (vertices: Float32Array) => new Float32Array(vertices.length * 4)}));
rs.mock("utilities", () => ({GL2: {}}));
rs.mock("models", () => ({}));

import {ContourStore} from "./ContourStore";

describe("ContourStore parts", () => {
    const lines = (vertexCount: number) => ({level: 1, indexOffsets: new Int32Array([0]), coordinates: vertexCount ? new Float32Array(2 * vertexCount) : undefined});
    const partOf = (channel: number, part: number, more: CARTA.PartOfResult.$Properties = {}): CARTA.PartOfResult.$Properties => ({plane: {fileId: 1, channel}, part, ...more});
    let store: ContourStore;

    beforeEach(() => {
        rs.spyOn(console, "log").mockImplementation(() => {});
        store = new ContourStore();
        store.addPart(lines(3), partOf(0, 0), 0.4);
        store.addPart(lines(2), partOf(0, 1), 0.7);
    });

    afterEach(() => rs.restoreAllMocks());

    test("adds the parts of a level, with the progress for the user", () => {
        expect([store.vertexCount, store.progress]).toEqual([5, 0.7]);
        // Only the last part completes a level.
        store.addPart(lines(1), partOf(0, 2), 1);
        expect(store.progress).toBeLessThan(1);
        store.addPart(lines(0), partOf(0, 3, {isLast: true, outcome: {}}), 1);
        expect([store.vertexCount, store.progress]).toEqual([6, 1]);
    });

    test("starts anew with the first part of another channel, and leaves out late parts of the last one", () => {
        store.addPart(lines(1), partOf(5, 0), 0.1);
        store.addPart(lines(2), partOf(0, 2), 0.9);
        expect([store.vertexCount, store.progress]).toEqual([1, 0.1]);
    });

    test("starts anew with the same channel, such as after other settings", () => {
        store.addPart(lines(4), partOf(0, 0, {isLast: true, outcome: {}}), 1);
        expect([store.vertexCount, store.progress]).toEqual([4, 1]);
    });

    test("removes a level that failed, and what still comes of it", () => {
        store.addPart(lines(0), partOf(0, 2, {isLast: true, outcome: {code: 8, message: "No memory"}}), 0.8);
        expect([store.vertexCount, store.progress]).toEqual([0, 1]);
        store.addPart(lines(2), partOf(0, 3), 0.9);
        expect(store.vertexCount).toBe(0);
    });
});
