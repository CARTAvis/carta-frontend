import {rs} from "@rstest/core";

rs.mock("stores", () => ({AppStore: {Instance: {}}}));
rs.mock("react-konva", () => ({Group: "Group", Shape: "Shape"}));
rs.mock("enums", () => rs.requireActual("enums/region"));
rs.mock("./shared", () => ({}));

import {SelectionType} from "enums/region";

import {Anchor} from "./InvariantShapes";

function getAnchorColors(selectionType: SelectionType, isSelected = false) {
    const element = Anchor({
        anchor: "inner-radius",
        x: 0,
        y: 0,
        rotation: 0,
        isRotator: false,
        isSelected,
        interactive: true,
        opacity: 1,
        selectionType,
        zoom: {x: 1, y: 1},
        onMouseEnter: () => {},
        onMouseOut: () => {},
        onDragStart: () => {},
        onDragEnd: () => {},
        onDragMove: () => {},
        onClick: () => {},
        isInnerRadius: true
    });
    return {fill: element.props.fill, stroke: element.props.stroke};
}

test("highlights the annulus inner-axis anchor on the active region", () => {
    expect(getAnchorColors(SelectionType.Active)).toEqual({fill: "#ff3333", stroke: "#880000"});
});

test("shows the annulus inner-axis anchor in the secondary selection colors", () => {
    expect(getAnchorColors(SelectionType.Secondary)).toEqual({fill: "#b5b5b5", stroke: "#8a9ba8"});
});

test("shows the selected annulus inner-axis anchor in the selected point colors", () => {
    expect(getAnchorColors(SelectionType.Active, true)).toEqual({fill: "#007cbb", stroke: "#ffffff"});
});
