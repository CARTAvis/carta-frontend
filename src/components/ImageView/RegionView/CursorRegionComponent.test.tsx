import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

const CursorMarkerMock = rs.fn(() => null);

rs.mock("./InvariantShapes", () => ({
    CursorMarker: (props: any) => {
        CursorMarkerMock(props);
        return null;
    }
}));

rs.mock("./shared", () => ({
    getEffectiveZoomLevel: () => ({x: 1, y: 1}),
    transformedImageToCanvasPos: (pos: {x: number; y: number}) => ({x: pos.x / 10, y: pos.y / 10})
}));

import {AppStore} from "stores";

import {CursorRegionComponent} from "./CursorRegionComponent";

describe("CursorRegionComponent", () => {
    beforeEach(() => {
        CursorMarkerMock.mockClear();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            isCursorFrozen: true,
            isCursorMirrored: true,
            activeFrame: null
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("does not render a cursor marker for an AST bad position even when canvas scaling yields a finite value", () => {
        const frame = {
            cursorInfo: {posImageSpace: {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}},
            secondarySpatialImages: [],
            spatialReference: null
        };

        render(<CursorRegionComponent frame={frame as any} width={800} height={600} stageRef={{current: null}} />);

        expect(CursorMarkerMock).not.toHaveBeenCalled();
    });
});
