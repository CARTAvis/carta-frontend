import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {CoordinateMode, NumberFormatType} from "enums";
import {AppStore} from "stores";

import {RectangularRegionForm} from "./RectangularRegionForm";

describe("RectangularRegionForm corners in world coordinates", () => {
    // The world coordinates of this image are its pixel coordinates.
    beforeEach(() => {
        const samePoint = (_transform: unknown, x: number, y: number) => ({x, y});
        rs.spyOn(AST, "transformPoint").mockImplementation(samePoint as any);
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation(samePoint as any);
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation(((_transform: unknown, x: number, y: number) => ({x: `${x}`, y: `${y}`})) as any);
        rs.spyOn(AST, "getWCSValueFromFormattedString").mockImplementation(((_transform: unknown, point: {x: string; y: string}) => ({x: Number(point.x), y: Number(point.y)})) as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    // The size of a text is in screen pixels, which are 0.1 image pixels at this zoom. The box spans 8 to 12 on both axes.
    test.each([
        ["left", "X WCS coordinate", 1, "7", {x: 9.5, y: 10}, {x: 50, y: 40}],
        ["bottom", "Y WCS coordinate", 1, "7", {x: 10, y: 9.5}, {x: 40, y: 50}],
        ["right", "X WCS coordinate", 2, "13", {x: 10.5, y: 10}, {x: 50, y: 40}],
        ["top", "Y WCS coordinate", 2, "13", {x: 10, y: 10.5}, {x: 40, y: 50}]
    ])("moves only the %s edge of a text annotation", (_edge, placeholder, index, value, center, size) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageRatio: 1,
            activeFrame: {shownFormats: {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees}},
            overlaySettings: {isImgCoordinates: false, global: {getShownSystem: () => "AUTO", canChooseSystem: () => true}}
        } as unknown as AppStore);
        const region = {
            regionType: CARTA.RegionType.ANNTEXT,
            coordinate: CoordinateMode.World,
            isAnnotation: true,
            name: "",
            text: "",
            rotation: 0,
            center: {x: 10, y: 10},
            size: {x: 40, y: 40},
            controlPoints: [
                {x: 10, y: 10},
                {x: 40, y: 40}
            ],
            setControlPoints: rs.fn()
        };
        const frame = {effectiveZoomLevel: {x: 10, y: 10}, hasSquarePixels: true, getWcsSizeInArcsec: () => null};
        render(<RectangularRegionForm region={region as any} frame={frame as any} wcsInfo={1 as any} />);

        const input = screen.getAllByPlaceholderText(placeholder)[index];
        fireEvent.change(input, {target: {value}});
        fireEvent.keyDown(input, {key: "Enter"});

        const [newCenter, newSize] = region.setControlPoints.mock.calls[0][0];
        expect(newCenter).toEqual(center);
        expect(newSize.x).toBeCloseTo(size.x);
        expect(newSize.y).toBeCloseTo(size.y);
    });

    test.each([
        ["Width", {x: 400, y: 40}],
        ["Height", {x: 40, y: 400}]
    ])("updates text annotation %s when the new image-pixel size equals the stored screen-pixel size", (placeholder, expectedSize) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageRatio: 1,
            activeFrame: {shownFormats: {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees}},
            overlaySettings: {isImgCoordinates: false, global: {getShownSystem: () => "AUTO", canChooseSystem: () => true}}
        } as unknown as AppStore);
        const region = {
            regionType: CARTA.RegionType.ANNTEXT,
            coordinate: CoordinateMode.Image,
            isAnnotation: true,
            name: "",
            text: "",
            rotation: 0,
            center: {x: 10, y: 10},
            size: {x: 40, y: 40},
            controlPoints: [
                {x: 10, y: 10},
                {x: 40, y: 40}
            ],
            setSize: rs.fn()
        };
        const frame = {effectiveZoomLevel: {x: 10, y: 10}, hasSquarePixels: true, getWcsSizeInArcsec: () => null};
        render(<RectangularRegionForm region={region as any} frame={frame as any} wcsInfo={1 as any} />);

        const input = screen.getByPlaceholderText(placeholder);
        fireEvent.change(input, {target: {value: "40"}});
        fireEvent.keyDown(input, {key: "Enter"});

        expect(region.setSize).toHaveBeenCalledWith(expectedSize);
    });
});
