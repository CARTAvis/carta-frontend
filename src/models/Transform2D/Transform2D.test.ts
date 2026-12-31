import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";

rs.mock("utilities", () => ({
    add2D: (a: {x: number; y: number}, b: {x: number; y: number}) => ({x: a.x + b.x, y: a.y + b.y}),
    subtract2D: (a: {x: number; y: number}, b: {x: number; y: number}) => ({x: a.x - b.x, y: a.y - b.y}),
    length2D: (a: {x: number; y: number}) => Math.hypot(a.x, a.y),
    scaleAndRotateAboutPoint2D: (p: {x: number; y: number}) => p,
    isAstBadPoint: (p: {x: number; y: number}) => !p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x === -Number.MAX_VALUE || p.y === -Number.MAX_VALUE,
    transformPoint: (t: AST.Mapping, p: {x: number; y: number}, isForward = true) => AST.transformPoint(t, p.x, p.y, isForward)
}));

import {Transform2D} from "./Transform2D";

describe("Transform2D.isValid", () => {
    const bad = -Number.MAX_VALUE;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("is true for a finite transform with positive scale", () => {
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform, x: number, y: number) => ({x: x * 2 + 10, y: y * 2 + 20}));

        const transform = new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6});

        expect(transform.isValid).toBe(true);
        expect(transform.scale).toBe(2);
    });

    test("is false when the reference pixel is AST bad or non-finite", () => {
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform, _x: number, y: number) => ({x: 0, y}));

        expect(new Transform2D(1 as unknown as AST.Mapping, {x: bad, y: 0}).isValid).toBe(false);
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: NaN, y: 0}).isValid).toBe(false);
    });

    test("is false when the transformed reference pixel or a neighbor is AST bad", () => {
        const mock = AST.transformPoint as Mock;
        mock.mockImplementation((_transform, x: number, y: number) => (y > 6 ? {x: bad, y: bad} : {x, y}));
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6}).isValid).toBe(false);

        mock.mockImplementation((_transform, x: number, y: number) => (y < 6 ? {x: bad, y: bad} : {x, y}));
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6}).isValid).toBe(false);

        mock.mockImplementation((_transform, x: number, y: number) => (y === 6 ? {x: bad, y: bad} : {x, y}));
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6}).isValid).toBe(false);
    });

    test("is false when scale is zero or non-finite", () => {
        const mock = AST.transformPoint as Mock;
        mock.mockImplementation(() => ({x: 1, y: 1}));
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6}).isValid).toBe(false);

        mock.mockImplementation((_transform, x: number, y: number) => ({x, y: y > 6 ? 1e308 : -1e308}));
        expect(new Transform2D(1 as unknown as AST.Mapping, {x: 5, y: 6}).isValid).toBe(false);
    });
});
