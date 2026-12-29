import * as React from "react";
import {act, render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {SystemType} from "enums";
import {AppStore} from "stores";

import {RegionListComponent} from "./RegionListComponent";

rs.mock("react-window", () => ({
    List: ({rowComponent: Row}) => <Row index={0} style={{}} />
}));
rs.mock("components/Shared", () => ({ResizeDetector: ({children}) => children, getRegionIconOpacity: () => 1}));
rs.mock("icons/CustomIcons", () => ({CustomIcon: () => null}));
rs.mock("stores", () => ({AppStore: {Instance: {fileBrowserStore: {isLoadingDialogOpen: false}}}}));
rs.mock("stores/Frame", () => ({CURSOR_REGION_ID: 0, RegionStore: {regionTypeString: () => "Annulus"}, WCS_PRECISION: 10}));
rs.mock("utilities", () => ({
    ...rs.requireActual("utilities/units/units"),
    clamp: rs.requireActual("utilities/math/math").clamp,
    length2D: rs.requireActual("utilities/math2d/math2d").length2D,
    getFormattedWCSPoint: () => ({x: "12:34:56", y: "+10:20:30"})
}));

test.each([CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS])("shows and tracks the inner axes on the visible annulus row for type %s", async regionType => {
    const annulus = observable({
        regionId: 1,
        regionType,
        center: {x: 100, y: 200},
        size: {x: 24.6, y: 40.2},
        innerSize: {x: 12.3, y: 20.1},
        rotation: 0,
        nameString: "Test annulus"
    });
    const temporary = {...annulus, regionId: -1, isTemporary: true};
    const frame = {
        isValidWcs: false,
        isNormalImage: true,
        regionSet: {regions: [temporary, annulus], selectedRegionIds: new Set(), visibleEditableRegionsList: [annulus]}
    };
    Object.assign(AppStore.Instance, {activeFrame: frame, overlaySettings: {isImgCoordinates: false, global: {}, numbers: {}}});

    const widgetRef = React.createRef<RegionListComponent>();
    await act(async () => {
        render(<RegionListComponent id="region-list" docked={false} ref={widgetRef} />);
    });
    await act(async () => {
        runInAction(() => {
            widgetRef.current.width = 700;
            widgetRef.current.height = 180;
        });
    });
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("24.6 / 12.340.2 / 20.1");

    act(() => {
        runInAction(() => {
            annulus.innerSize = {x: 6.15, y: 10.05};
        });
    });
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("24.6 / 6.240.2 / 10.1");
});

test("switches the center between world and pixel coordinates on a WCS image", async () => {
    const overlaySettings = observable({isImgCoordinates: false, global: {system: SystemType.Auto}, numbers: {}});
    const region = {regionId: 1, regionType: CARTA.RegionType.POINT, center: {x: 100, y: 200}, size: {x: 0, y: 0}, rotation: 0};
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, regionSet}, overlaySettings});
    await act(async () => {
        render(<RegionListComponent id="region-list" docked={false} />);
    });

    expect(screen.getByText("Center")).toBeInTheDocument();
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("12:34:56+10:20:30");

    act(() =>
        runInAction(() => {
            overlaySettings.isImgCoordinates = true;
            overlaySettings.global.system = SystemType.Image;
        })
    );
    expect(screen.getByText("Pixel Center")).toBeInTheDocument();
    expect(screen.getByText("(100.0, 200.0)")).toBeInTheDocument();

    act(() =>
        runInAction(() => {
            overlaySettings.isImgCoordinates = false;
            overlaySettings.global.system = SystemType.Auto;
        })
    );
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("12:34:56+10:20:30");
});

test("updates the pixel center in IMG mode when a visible region moves", async () => {
    const overlaySettings = observable({isImgCoordinates: true, global: {system: SystemType.Image}, numbers: {}});
    const region = observable({regionId: 1, regionType: CARTA.RegionType.POINT, center: {x: 100, y: 200}, size: {x: 0, y: 0}, rotation: 0});
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, regionSet}, overlaySettings});
    await act(async () => {
        render(<RegionListComponent id="region-list" docked={false} />);
    });

    expect(screen.getByText("(100.0, 200.0)")).toBeInTheDocument();

    act(() => {
        runInAction(() => {
            region.center = {x: 150, y: 250};
        });
    });
    expect(screen.getByText("(150.0, 250.0)")).toBeInTheDocument();
});

// The regions of a matched image are stored in the pixels of its reference image. In pixels, the list shows the
// pixels of the active image, as its axes and cursor do.
test("shows the pixel center and size of a matched image in its own pixels", async () => {
    const overlaySettings = observable({isImgCoordinates: true, global: {system: SystemType.Image}, numbers: {}});
    const region = {regionId: 1, regionType: CARTA.RegionType.ELLIPSE, center: {x: 100, y: 200}, size: {x: 10, y: 5}, rotation: 0};
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    const getRegionPixelGeometry = rs.fn(() => ({center: {x: 150, y: 260}, size: {x: 20, y: 10}, innerSize: {x: 0, y: 0}, rotation: 0, isValid: true}));
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, regionSet, spatialReference: {regionSet}, getRegionPixelGeometry}, overlaySettings});
    await renderWideRegionList();

    expect(getRegionPixelGeometry).toHaveBeenCalledWith(region);
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("(150.0, 260.0)");
    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("(20.0, 10.0)");
    expect(screen.getByTestId("region-list-table-row-1")).not.toHaveTextContent("(100.0, 200.0)");
});

// The P.A. is shown in the same frame as the center and size: on a rotated matched image, its own angle.
test("shows the P.A. of a matched image in its own pixels", async () => {
    const overlaySettings = observable({isImgCoordinates: true, global: {system: SystemType.Image}, numbers: {}});
    const region = {regionId: 1, regionType: CARTA.RegionType.ELLIPSE, center: {x: 100, y: 200}, size: {x: 10, y: 5}, rotation: 33};
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    const getRegionPixelGeometry = rs.fn(() => ({center: {x: 150, y: 260}, size: {x: 20, y: 10}, innerSize: {x: 0, y: 0}, rotation: 55, isValid: true}));
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, hasSquarePixels: true, regionSet, spatialReference: {regionSet}, getRegionPixelGeometry}, overlaySettings});
    await renderWideRegionList();

    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent("55.0");
    expect(screen.getByTestId("region-list-table-row-1")).not.toHaveTextContent("33.0");
});

// A region that does not convert onto the matched image has AST's bad value, which is finite, in its control points.
test("shows a region that does not convert onto a matched image as invalid", async () => {
    const overlaySettings = observable({isImgCoordinates: true, global: {system: SystemType.Image}, numbers: {}});
    const region = {regionId: 1, regionType: CARTA.RegionType.ELLIPSE, center: {x: 100, y: 200}, size: {x: 10, y: 5}, rotation: 10};
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    const bad = -Number.MAX_VALUE;
    const getRegionPixelGeometry = rs.fn(() => ({center: {x: bad, y: bad}, size: {x: 10, y: 5}, innerSize: {x: 0, y: 0}, rotation: 10, isValid: false}));
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, hasSquarePixels: true, regionSet, spatialReference: {regionSet}, getRegionPixelGeometry}, overlaySettings});
    await renderWideRegionList();

    const row = screen.getByTestId("region-list-table-row-1");
    expect(row).not.toHaveTextContent("e+308");
    expect(row).not.toHaveTextContent("(10.0, 5.0)");
    expect(row.textContent.match(/Invalid/g)?.length).toBe(3);
});

async function renderWideRegionList() {
    const widgetRef = React.createRef<RegionListComponent>();
    await act(async () => {
        render(<RegionListComponent id="region-list" docked={false} ref={widgetRef} />);
    });
    await act(async () => {
        runInAction(() => {
            widgetRef.current.width = 700;
            widgetRef.current.height = 180;
        });
    });
}

test("shows the world annulus axes with four decimals so outer and inner fit in the Size column", async () => {
    const overlaySettings = observable({isImgCoordinates: false, global: {system: SystemType.Auto}, numbers: {}});
    const annulus = {
        regionId: 1,
        regionType: CARTA.RegionType.ANNULUS,
        center: {x: 100, y: 200},
        size: {x: 28.88, y: 41.26},
        innerSize: {x: 14.44, y: 20.63},
        wcsSize: {x: 11.553008596, y: 16.5042979943},
        wcsInnerSize: {x: 5.776504298, y: 8.25214899715},
        rotation: 0
    };
    const regionSet = {regions: [annulus], selectedRegionIds: new Set(), visibleEditableRegionsList: [annulus]};
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, regionSet}, overlaySettings});
    await renderWideRegionList();

    expect(screen.getByTestId("region-list-table-row-1")).toHaveTextContent('11.5530" / 5.7765"16.5043" / 8.2521"');
});

const ANNULUS_FOR_SIZE_TEST = {
    regionType: CARTA.RegionType.ANNULUS,
    size: {x: 10, y: 20},
    innerSize: {x: 5, y: 10},
    wcsSize: {x: 4, y: 8},
    wcsInnerSize: {x: 2, y: 4}
};
test.each([
    ["rectangle", {regionType: CARTA.RegionType.RECTANGLE, size: {x: 10, y: 20}, wcsSize: {x: 4, y: 8}}, '4.0000000000"8.0000000000"', "(10.0, 20.0)"],
    ["annulus", ANNULUS_FOR_SIZE_TEST, '4.0000" / 2.0000"8.0000" / 4.0000"', "10.0 / 5.020.0 / 10.0"],
    ["ruler", {regionType: CARTA.RegionType.ANNRULER, size: {x: 3, y: 4}, wcsSize: {x: 6, y: 8}}, '10.0000000000"', "5.0"]
])("switches the %s Size column between world and pixel sizes with the image coordinate setting", async (_name, shape, worldSize, pixelSize) => {
    const overlaySettings = observable({isImgCoordinates: false, global: {system: SystemType.Auto}, numbers: {}});
    const region = {regionId: 1, center: {x: 100, y: 200}, rotation: 0, ...shape};
    const regionSet = {regions: [region], selectedRegionIds: new Set(), visibleEditableRegionsList: [region]};
    Object.assign(AppStore.Instance, {activeFrame: {isValidWcs: true, isNormalImage: true, regionSet}, overlaySettings});
    await renderWideRegionList();
    const row = () => screen.getByTestId("region-list-table-row-1");

    expect(screen.getByText("Size")).toBeInTheDocument();
    expect(row()).toHaveTextContent(worldSize);

    act(() =>
        runInAction(() => {
            overlaySettings.isImgCoordinates = true;
            overlaySettings.global.system = SystemType.Image;
        })
    );
    expect(screen.getByText("Size (px)")).toBeInTheDocument();
    expect(row()).toHaveTextContent(pixelSize);
    expect(row()).not.toHaveTextContent('"');

    act(() =>
        runInAction(() => {
            overlaySettings.isImgCoordinates = false;
            overlaySettings.global.system = SystemType.Auto;
        })
    );
    expect(screen.getByText("Size")).toBeInTheDocument();
    expect(row()).toHaveTextContent(worldSize);
});
