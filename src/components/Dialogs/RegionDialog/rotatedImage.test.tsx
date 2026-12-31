import type * as React from "react";
import {rs} from "@rstest/core";
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {CoordinateMode, NumberFormatType} from "enums";
import {AppStore} from "stores";

import {EllipticalRegionForm} from "./EllipticalRegionForm/EllipticalRegionForm";
import {LineRegionForm} from "./LineRegionForm/LineRegionForm";
import {PointRegionForm} from "./PointRegionForm/PointRegionForm";
import {PolygonRegionForm} from "./PolygonRegionForm/PolygonRegionForm";
import {RectangularRegionForm} from "./RectangularRegionForm/RectangularRegionForm";

describe("region forms in an image rotated by 90 degrees", () => {
    beforeEach(() => {
        // The world x runs along the pixel y, and the world y along the pixel x
        rs.spyOn(AST, "transformPoint").mockImplementation(((_transform: unknown, x: number, y: number) => ({x: y, y: x})) as any);
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation(((_transform: unknown, x: number, y: number) => ({x, y})) as any);
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation(((_transform: unknown, x: number, y: number) => ({x: `${x}`, y: `${y}`})) as any);
        rs.spyOn(AST, "getWCSValueFromFormattedString").mockImplementation(((_transform: unknown, point: {x: string; y: string}) => ({x: Number(point.x), y: Number(point.y)})) as any);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageRatio: 1,
            activeFrame: {shownFormats: {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees}},
            overlaySettings: {isImgCoordinates: false, global: {getShownSystem: () => "AUTO", canChooseSystem: () => true}}
        } as unknown as AppStore);
    });

    afterEach(() => rs.restoreAllMocks());

    /** Types a new world coordinate in a form of a region, and returns what was set. */
    const typeCoordinate = (Form: React.ComponentType<any>, regionType: CARTA.RegionType, controlPoints: {x: number; y: number}[], axis: "X" | "Y", index: number, value: string) => {
        const region = {
            regionType,
            coordinate: CoordinateMode.World,
            name: "",
            rotation: 0,
            isValid: true,
            center: {x: 10, y: 20},
            size: {x: 4, y: 8},
            controlPoints,
            setCenter: rs.fn(),
            setControlPoint: rs.fn(),
            setControlPoints: rs.fn()
        };
        const frame = {effectiveZoomLevel: {x: 1, y: 1}, hasSquarePixels: true, getWcsSizeInArcsec: () => ({x: 4, y: 8}), getAnnulusWcsSizeInArcsec: () => null};
        render(<Form region={region} frame={frame} wcsInfo={1} />);
        const input = screen.getAllByPlaceholderText(`${axis} WCS coordinate`)[index];
        fireEvent.change(input, {target: {value}});
        fireEvent.keyDown(input, {key: "Enter"});
        return region;
    };

    const center = {x: 10, y: 20};

    test.each([
        ["point", PointRegionForm, CARTA.RegionType.POINT, [center]],
        ["rectangle", RectangularRegionForm, CARTA.RegionType.RECTANGLE, [center, {x: 4, y: 8}]],
        ["ellipse", EllipticalRegionForm, CARTA.RegionType.ELLIPSE, [center, {x: 4, y: 8}]],
        [
            "line",
            LineRegionForm,
            CARTA.RegionType.LINE,
            [
                {x: 8, y: 16},
                {x: 12, y: 24}
            ]
        ]
    ])("moves the center of a %s", (name, Form, regionType, controlPoints) => {
        // The line form shows its ends first
        const index = name === "line" ? 2 : 0;
        expect(typeCoordinate(Form, regionType, controlPoints, "X", index, "21").setCenter).toHaveBeenCalledWith({x: 10, y: 21});
        cleanup();
        expect(typeCoordinate(Form, regionType, controlPoints, "Y", index, "11").setCenter).toHaveBeenCalledWith({x: 11, y: 20});
    });

    test.each([
        ["X", 0, "18", [0, {x: 8, y: 18}]],
        ["Y", 0, "9", [0, {x: 9, y: 16}]],
        ["X", 1, "26", [1, {x: 12, y: 26}]],
        ["Y", 1, "13", [1, {x: 13, y: 24}]]
    ] as const)("moves an end of a line with its %s input %s", (axis, index, value, expected) => {
        const points = [
            {x: 8, y: 16},
            {x: 12, y: 24}
        ];
        expect(typeCoordinate(LineRegionForm, CARTA.RegionType.LINE, points, axis, index, value).setControlPoint.mock.calls).toEqual([expected]);
    });

    test("moves a vertex of a polygon", () => {
        const points = [
            {x: 0, y: 0},
            {x: 5, y: 0},
            {x: 5, y: 5}
        ];
        expect(typeCoordinate(PolygonRegionForm, CARTA.RegionType.POLYGON, points, "X", 1, "2").setControlPoint.mock.calls).toEqual([[1, {x: 5, y: 2}]]);
    });

    // The rectangle spans 8 to 12 in x and 16 to 24 in y
    test.each([
        ["bottom", "X", 1, "14", {x: 10, y: 19}, {x: 4, y: 10}],
        ["left", "Y", 1, "6", {x: 9, y: 20}, {x: 6, y: 8}],
        ["top", "X", 2, "26", {x: 10, y: 21}, {x: 4, y: 10}],
        ["right", "Y", 2, "14", {x: 11, y: 20}, {x: 6, y: 8}]
    ] as const)("moves the %s edge of a rectangle", (_edge, axis, index, value, newCenter, newSize) => {
        expect(typeCoordinate(RectangularRegionForm, CARTA.RegionType.RECTANGLE, [center, {x: 4, y: 8}], axis, index, value).setControlPoints.mock.calls).toEqual([[[newCenter, newSize]]]);
    });

    test("moves a rectangle corner along both pixel axes in an image rotated by 45 degrees", () => {
        const s = Math.SQRT1_2;
        rs.spyOn(AST, "transformPoint").mockImplementation(((_transform: unknown, x: number, y: number, isForward?: boolean) => (isForward === false ? {x: s * (x + y), y: s * (-x + y)} : {x: s * (x - y), y: s * (x + y)})) as any);
        const region = typeCoordinate(RectangularRegionForm, CARTA.RegionType.RECTANGLE, [center, {x: 4, y: 8}], "Y", 1, `${s * (8 + 16) + 2}`);
        expect(region.setControlPoints).toHaveBeenCalledTimes(1);
        const [[newCenter, newSize]] = region.setControlPoints.mock.calls[0];
        // Bottom-left moved by (+sqrt(2), +sqrt(2)) while top-right stayed at (12, 24)
        expect(newCenter.x).toBeCloseTo(10 + Math.SQRT1_2, 6);
        expect(newCenter.y).toBeCloseTo(20 + Math.SQRT1_2, 6);
        expect(newSize.x).toBeCloseTo(4 - Math.SQRT2, 6);
        expect(newSize.y).toBeCloseTo(8 - Math.SQRT2, 6);
    });
});
