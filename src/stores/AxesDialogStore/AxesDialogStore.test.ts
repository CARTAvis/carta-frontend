import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {AppToaster} from "components/Shared";
import {DialogId} from "enums";
import {type AppStore, DialogStore} from "stores";
import {AxisPlaces, type FrameStore} from "stores/Frame";

import {AxesDialogStore} from "./AxesDialogStore";

describe("AxesDialogStore", () => {
    const axes = [CARTA.AxisKind.AXIS_SPECTRAL, CARTA.AxisKind.AXIS_LONGITUDE, CARTA.AxisKind.AXIS_LATITUDE, CARTA.AxisKind.AXIS_TIME].map((kind, i) => ({kind, type: ["FREQ", "RA---TAN", "DEC--TAN", "TIME"][i], length: 5}));
    const description = {axes, selectedAxes: {x: 0, y: 1, channel: 2}};

    test("opens the file with the chosen axes, and closes itself", async () => {
        const store = new AxesDialogStore({} as AppStore);
        const open = rs.fn(async () => {});
        store.show({filename: "turned.fits", description, actionText: "Append", open});
        expect(DialogStore.Instance.dialogVisible.get(DialogId.Axes)).toBe(true);
        expect(store.activePreset?.label).toBe("As in the file");

        store.setIndex(3, 4);
        store.setIndex(3, 5);
        store.applyPreset(store.presets[0]);
        expect(store.activePreset?.label).toBe("Sky (RA and DEC)");
        await store.open();
        expect(open).toHaveBeenCalledWith({x: 1, y: 2, channel: 0, positions: [{axis: 3, index: 4}]});
        expect(DialogStore.Instance.dialogVisible.get(DialogId.Axes)).toBe(false);

        store.setRole(3, "channel");
        expect(store.activePreset?.label).toBe("Sky over time");
        store.setRole(3, "y");
        expect(store.activePreset).toBeUndefined();
    });

    test("opens the file of an image again beside it, starting from its places", async () => {
        const appendFile = rs.fn(async (..._args: unknown[]) => {});
        const store = new AxesDialogStore({appendFile} as unknown as AppStore);
        const axisPlaces = new AxisPlaces(() => description);
        const frameInfo = {directory: "data", openedFilename: "turned.fits", hdu: "1", lelExpr: false, generated: false, fileInfo: {name: "turned"}, fileInfoExtended: {description}};
        const frame = {frameInfo, axisPlaces, filename: "turned.fits"} as unknown as FrameStore;
        axisPlaces.required = new Map([[3, 2]]);
        store.showImage(frame);
        await store.open();
        expect(appendFile).toHaveBeenCalledWith("data", "turned.fits", "1", false, true, false, {...description.selectedAxes, positions: [{axis: 3, index: 2}]});

        // The pixel under the cursor is the place on the axes that are not shown any more.
        store.showImage({...frame, cursorInfo: {posImageSpace: {x: 3.6, y: 1.2}}} as unknown as FrameStore);
        store.applyPreset(store.presets.find(({label}) => label === "Waterfall (frequency and time)")!);
        await store.open();
        expect(appendFile.mock.lastCall?.[6]).toEqual({
            x: 0,
            y: 3,
            positions: [
                {axis: 1, index: 1},
                {axis: 2, index: 2}
            ]
        });

        const canShow = (settings: object) => store.canShowImage({...frame, ...settings} as FrameStore);
        expect(canShow({})).toBe(true);
        expect(canShow({frameInfo: {...frameInfo, generated: true}})).toBe(false);
        expect(canShow({frameInfo: {...frameInfo, fileInfoExtended: {description: {axes: axes.slice(0, 2), selectedAxes: {x: 0, y: 1}}}}})).toBe(false);
        expect(canShow({frameInfo: {...frameInfo, fileInfoExtended: {description: {axes}}}})).toBe(false);
    });

    test("offers the sky of an image that shows other axes, and opens it beside", async () => {
        const show = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        const appendFile = rs.fn(async (..._args: unknown[]) => {});
        const store = new AxesDialogStore({appendFile} as unknown as AppStore);
        const frameOf = (selectedAxes: object) =>
            ({filename: "turned.fits", frameInfo: {directory: "data", openedFilename: "turned.fits", hdu: "", lelExpr: false, fileInfo: {}, fileInfoExtended: {description: {axes, selectedAxes}}}}) as unknown as FrameStore;
        store.offerSky(frameOf({x: 1, y: 2, channel: 0}));
        expect(show).not.toHaveBeenCalled();
        store.offerSky(frameOf(description.selectedAxes));
        const {message, action} = show.mock.calls[0][0];
        expect([message, action?.text]).toEqual(["turned.fits shows FREQ by RA over DEC, as in the file.", "Open sky (RA and DEC)"]);
        action?.onClick?.({} as never);
        expect(appendFile).toHaveBeenCalledWith("data", "turned.fits", "", false, true, false, {x: 1, y: 2, channel: 0, positions: [{axis: 3, index: 0}]});
        rs.restoreAllMocks();
    });

    test.each([
        ["Load", false, "openFile", ["data", "turned.fits", "2", false, true]],
        ["Append", true, "appendFile", ["data", "turned.fits", "2", false, true, true]]
    ] as const)("the file browser offers it to %s one file with unusual axes", async (actionText, isAppendingFrame, name, args) => {
        const functions = {openFile: rs.fn(async () => {}), appendFile: rs.fn(async () => {})};
        const fileBrowserStore = {selectedFile: {name: "turned.fits"}, selectedFiles: [{}], selectedHDU: "2", fileInfoExtended: {description}, fileList: {directory: "data"}, isAppendingFrame, saveStartingDirectory: rs.fn()};
        const targetOf = (settings: object = {}) => new AxesDialogStore({...functions, frames: [{}], fileBrowserStore: {...fileBrowserStore, ...settings}} as unknown as AppStore).selectedFile;
        const target = targetOf();
        expect(target?.actionText).toBe(actionText);
        await target?.open({x: 1, y: 2});
        expect(functions[name]).toHaveBeenCalledWith(...args, {x: 1, y: 2});
        const usual = {axes: [axes[1], axes[2], axes[0]], selectedAxes: {x: 0, y: 1, channel: 2}};
        for (const settings of [{selectedFiles: [{}, {}]}, {isLoadingInfo: true}, {isComplexImage: true}, {fileInfoExtended: {description: usual}}]) {
            expect(targetOf(settings)).toBeUndefined();
        }
    });
});
