import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";

rs.mock("utilities", () => ({
    add2D: (a: {x: number; y: number}, b: {x: number; y: number}) => ({x: a.x + b.x, y: a.y + b.y}),
    subtract2D: (a: {x: number; y: number}, b: {x: number; y: number}) => ({x: a.x - b.x, y: a.y - b.y}),
    length2D: (a: {x: number; y: number}) => Math.hypot(a.x, a.y),
    scaleAndRotateAboutPoint2D: (p: {x: number; y: number}, origin: {x: number; y: number}, scale: number, theta: number) => ({
        x: origin.x + scale * (Math.cos(theta) * (p.x - origin.x) - Math.sin(theta) * (p.y - origin.y)),
        y: origin.y + scale * (Math.sin(theta) * (p.x - origin.x) + Math.cos(theta) * (p.y - origin.y))
    }),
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

describe("Transform2D of an image and its mirror image", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    const angle = (20 * Math.PI) / 180;
    const rotate = ({x, y}: {x: number; y: number}) => ({x: 2 * (Math.cos(angle) * x - Math.sin(angle) * y) + 7, y: 2 * (Math.sin(angle) * x + Math.cos(angle) * y) - 3});
    // [case, mapping to the reference, whether it mirrors the image]
    const cases: [string, (point: {x: number; y: number}) => {x: number; y: number}, boolean][] = [
        ["a rotated image", rotate, false],
        ["a mirror image", ({x, y}) => ({x: 199 - x, y}), true],
        ["a rotated mirror image", ({x, y}) => rotate({x: -x, y}), true],
        ["an image with its axes swapped", ({x, y}) => ({x: y, y: x}), true]
    ];

    const transformOf = (mapping: (point: {x: number; y: number}) => {x: number; y: number}) => {
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform, x: number, y: number) => mapping({x, y}));
        return new Transform2D(1 as unknown as AST.Mapping, {x: 50, y: 60});
    };

    test.each(cases)("converts points of %s to the reference and back", (_case, mapping, isFlipped) => {
        const transform = transformOf(mapping);
        const point = {x: 12, y: 90};

        expect(transform.isFlipped).toBe(isFlipped);
        const inReference = transform.transformCoordinate(point);
        expect(inReference.x).toBeCloseTo(mapping(point).x, 8);
        expect(inReference.y).toBeCloseTo(mapping(point).y, 8);
        const inImage = transform.transformCoordinate(inReference, false);
        expect(inImage.x).toBeCloseTo(point.x, 8);
        expect(inImage.y).toBeCloseTo(point.y, 8);
    });

    test.each(cases)("keeps a region of %s along the same line when it converts the rotation", (_case, mapping) => {
        const transform = transformOf(mapping);
        const directionOf = (rotation: number) => ({x: Math.cos((rotation * Math.PI) / 180), y: Math.sin((rotation * Math.PI) / 180)});
        const start = mapping({x: 0, y: 0});
        const end = mapping(directionOf(30));
        const direction = directionOf(transform.transformRotation(30));

        // The long side of the region stays on the line that its ends map to
        expect((end.x - start.x) * direction.y - (end.y - start.y) * direction.x).toBeCloseTo(0, 8);
        const rotationBack = transform.transformRotation(transform.transformRotation(30), false);
        expect(rotationBack).toBeCloseTo(30, 8);
    });
});
