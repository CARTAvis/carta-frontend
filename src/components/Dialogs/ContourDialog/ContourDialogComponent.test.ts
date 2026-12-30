import * as React from "react";
import {rs} from "@rstest/core";

rs.mock("components/Dialogs", () => ({DraggableDialogComponent: rs.fn(), TaskProgressDialogComponent: rs.fn()}));
rs.mock("components/Shared", () => ({DataSourceSelectComponent: rs.fn(), genMeanRmsMarkers: rs.fn(), LinePlotComponent: rs.fn(), SafeNumericInput: rs.fn(), SCALING_POPOVER_PROPS: {}, ScrollShadow: rs.fn()}));
rs.mock("icons/CustomIcons", () => ({CustomIcon: {}}));
rs.mock("stores", () => ({AppStore: {Instance: {}}}));
rs.mock("stores/Widgets", () => ({
    RenderConfigWidgetStore: rs.fn(() => ({clearXYBounds: rs.fn(), initXYBoundaries: rs.fn(), isAutoScaledX: true}))
}));
rs.mock("utilities", () => ({getColorForTheme: rs.fn(), getHistogramPlotData: rs.fn(() => null), toExponential: rs.fn(), toFixed: rs.fn()}));
rs.mock("./ContourGeneratorPanel/ContourGeneratorPanelComponent", () => ({ContourGeneratorPanelComponent: rs.fn()}));
rs.mock("./ContourStylePanel/ContourStylePanelComponent", () => ({ContourStylePanelComponent: rs.fn()}));

import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {LinePlotComponent, type LinePlotComponentProps} from "components/Shared";
import {AppStore} from "stores";

import {ContourDialogComponent} from "./ContourDialogComponent";

function createFrame() {
    return observable({
        renderConfig: {contourHistogram: undefined},
        frameInfo: {fileId: 0},
        contourConfig: {levels: [] as number[], smoothingMode: CARTA.SmoothingMode.GaussianBlur, smoothingFactor: 4}
    });
}

describe("ContourDialogComponent", () => {
    let appStore: {contourDataSource: ReturnType<typeof createFrame> | null; dialogStore: object};
    let dialog: ContourDialogComponent | undefined;

    beforeEach(() => {
        appStore = observable(
            {
                contourDataSource: null as ReturnType<typeof createFrame> | null,
                dialogStore: {dialogVisible: new Map(), registerSettingsHandler: () => () => {}},
                isLoadingWorkspace: false,
                preferenceStore: {contourSmoothingMode: CARTA.SmoothingMode.GaussianBlur, contourSmoothingFactor: 4}
            },
            {dialogStore: false}
        );
        (AppStore as any).Instance = appStore;
    });

    afterEach(() => {
        dialog?.componentWillUnmount();
        dialog = undefined;
    });

    test("removes the level of the tag after a drag moves a level past another", () => {
        dialog = new ContourDialogComponent({appStore} as any);
        runInAction(() => (dialog!.levels = [-2, -1, 1]));

        (dialog as any).handleLevelDragged(0)(-0.6);
        // The tags show -1, -0.6 and 1.
        (dialog as any).handleLevelRemoved("-1.00", 0);

        expect(dialog.levels).toEqual([-0.6, 1]);
    });

    test("shows the levels and the smoothing that a restore applies to the image after it opens", () => {
        const frame = createFrame();
        runInAction(() => (appStore.contourDataSource = frame));
        dialog = new ContourDialogComponent({appStore} as any);
        expect(dialog.levels).toEqual([]);

        runInAction(() => {
            frame.contourConfig.levels = [0.05, 0.1, 0.15];
            frame.contourConfig.smoothingMode = CARTA.SmoothingMode.BlockAverage;
            frame.contourConfig.smoothingFactor = 3;
        });

        expect(dialog.levels).toEqual([0.05, 0.1, 0.15]);
        expect(dialog.smoothingMode).toBe(CARTA.SmoothingMode.BlockAverage);
        expect(dialog.smoothingFactor).toBe(3);
    });

    test("shows the levels of another image when the dialog shows it", () => {
        const frame = createFrame();
        dialog = new ContourDialogComponent({appStore} as any);
        frame.contourConfig.levels = [1, 2];

        runInAction(() => (appStore.contourDataSource = frame));

        expect(dialog.levels).toEqual([1, 2]);
    });

    test("keeps levels that are not applied until the dialog shows another image, as before", () => {
        const frame = createFrame();
        const otherFrame = createFrame();
        runInAction(() => (appStore.contourDataSource = frame));
        dialog = new ContourDialogComponent({appStore} as any);
        runInAction(() => (dialog!.levels = [5, 6]));

        expect(dialog.levels).toEqual([5, 6]);
        runInAction(() => (appStore.contourDataSource = otherFrame));
        expect(dialog.levels).toEqual([]);
    });

    test("names the image and the channel in the export of the histogram", () => {
        const frame = Object.assign(createFrame(), {filename: "cube.fits", channel: 3, frameInfo: {fileId: 0, fileInfoExtended: {depth: 5, stokes: 1}}});
        runInAction(() => (appStore.contourDataSource = frame));
        Object.assign(appStore, {animatorStore: {isAnimationActive: false}});
        Object.assign(appStore.dialogStore, {selectedTabOf: () => 0});
        dialog = new ContourDialogComponent({appStore} as any);
        const findPlot = (node: React.ReactNode): React.ReactElement<LinePlotComponentProps> | undefined => {
            if (!React.isValidElement<{children?: React.ReactNode; panel?: React.ReactNode}>(node)) {
                return undefined;
            }
            return node.type === LinePlotComponent ? (node as React.ReactElement<LinePlotComponentProps>) : React.Children.toArray([node.props.children, node.props.panel]).map(findPlot).find(Boolean);
        };

        expect(findPlot(dialog.render())?.props).toMatchObject({imageName: "cube.fits", plotName: "channel 3 histogram"});
    });

    test("names a per-cube histogram export as cube histogram", () => {
        const frame = Object.assign(createFrame(), {filename: "cube.fits", channel: 3, frameInfo: {fileId: 0, fileInfoExtended: {depth: 5, stokes: 1}}});
        Object.assign(frame.renderConfig, {isUsingCubeHistogramContours: true, cubeHistogram: {bins: [1], firstBinCenter: 0, binWidth: 1, numBins: 1}});
        runInAction(() => (appStore.contourDataSource = frame));
        Object.assign(appStore, {animatorStore: {isAnimationActive: false}});
        Object.assign(appStore.dialogStore, {selectedTabOf: () => 0});
        dialog = new ContourDialogComponent({appStore} as any);
        const findPlot = (node: React.ReactNode): React.ReactElement<LinePlotComponentProps> | undefined => {
            if (!React.isValidElement<{children?: React.ReactNode; panel?: React.ReactNode}>(node)) {
                return undefined;
            }
            return node.type === LinePlotComponent ? (node as React.ReactElement<LinePlotComponentProps>) : React.Children.toArray([node.props.children, node.props.panel]).map(findPlot).find(Boolean);
        };

        expect(findPlot(dialog.render())?.props).toMatchObject({imageName: "cube.fits", plotName: "cube histogram"});
    });

    describe("settings that are not applied", () => {
        const captureOf = (component: ContourDialogComponent) => (component as any).captureUnappliedSettings();
        const applyTo = (component: ContourDialogComponent, settings: unknown) => (component as any).applyUnappliedSettings(settings);

        test("gives nothing when the dialog shows the settings of its image", () => {
            runInAction(() => (appStore.contourDataSource = createFrame()));
            dialog = new ContourDialogComponent({appStore} as any);

            expect(captureOf(dialog)).toBeUndefined();
        });

        test("gives the levels and the smoothing that differ from the image", () => {
            const frame = createFrame();
            runInAction(() => (appStore.contourDataSource = frame));
            dialog = new ContourDialogComponent({appStore} as any);
            runInAction(() => {
                dialog!.levels = [1, 2];
                dialog!.smoothingFactor = 6;
            });

            expect(captureOf(dialog)).toEqual({frame, values: {levels: [1, 2], smoothingMode: CARTA.SmoothingMode.GaussianBlur, smoothingFactor: 6}});
        });

        test("gives the values of the level generator only while the dialog is open", () => {
            const frame = createFrame();
            runInAction(() => (appStore.contourDataSource = frame));
            dialog = new ContourDialogComponent({appStore} as any);
            (dialog as any).setGeneratorPanel({toSettings: () => ({numLevels: 8}), applySettings: rs.fn()});

            expect(captureOf(dialog)).toBeUndefined();
            (appStore as any).dialogStore.dialogVisible.set("contour-dialog", true);
            expect(captureOf(dialog).values.generator).toEqual({numLevels: 8});
            (appStore as any).dialogStore.dialogVisible.delete("contour-dialog");
        });

        test("shows the saved levels and gives the generator its values when it mounts again", () => {
            const frame = createFrame();
            runInAction(() => (appStore.contourDataSource = frame));
            dialog = new ContourDialogComponent({appStore} as any);
            (appStore as any).dialogStore.dialogVisible.set("contour-dialog", true);

            applyTo(dialog, {frame, values: {levels: [3, 4], smoothingMode: CARTA.SmoothingMode.BlockAverage, smoothingFactor: 2, generator: {numLevels: 8}}});
            const panel = {applySettings: rs.fn()};
            (dialog as any).setGeneratorPanel(panel);

            expect(dialog.levels).toEqual([3, 4]);
            expect(dialog.smoothingMode).toBe(CARTA.SmoothingMode.BlockAverage);
            expect(dialog.smoothingFactor).toBe(2);
            expect(panel.applySettings).toHaveBeenCalledWith({numLevels: 8});
            (appStore as any).dialogStore.dialogVisible.delete("contour-dialog");
        });

        test("shows the settings of the image when the saved settings are for another image or there are none", () => {
            const frame = createFrame();
            frame.contourConfig.levels = [7];
            runInAction(() => (appStore.contourDataSource = frame));
            dialog = new ContourDialogComponent({appStore} as any);
            runInAction(() => (dialog!.levels = [1]));

            applyTo(dialog, {frame: createFrame(), values: {levels: [3], smoothingMode: CARTA.SmoothingMode.BlockAverage, smoothingFactor: 2}});
            expect(dialog.levels).toEqual([7]);

            runInAction(() => (dialog!.levels = [1]));
            applyTo(dialog, undefined);
            expect(dialog.levels).toEqual([7]);
        });
    });
});
