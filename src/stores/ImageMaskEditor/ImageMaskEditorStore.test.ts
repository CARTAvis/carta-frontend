import {rs} from "@rstest/core";
import {makeAutoObservable, runInAction} from "mobx";
import type {AppStore} from "stores";

import {AppToaster} from "components/Shared";
import type {FrameStore, ImageMask} from "stores/Frame";

import {ImageMaskEditorStore} from "./ImageMaskEditorStore";

function createFrame(fileId: number) {
    return makeAutoObservable(
        {
            frameInfo: {fileId},
            requiredStokes: 0,
            stokesNumbers: [0, 1, 14],
            masks: [] as readonly ImageMask[],
            maskOf(stokes: number) {
                return this.masks.find(mask => mask.stokes === stokes);
            },
            setStokesByIndex(index: number) {
                this.requiredStokes = this.stokesNumbers[index];
            }
        },
        {maskOf: false}
    );
}

describe("ImageMaskEditorStore", () => {
    let frames: ReturnType<typeof createFrame>[];
    let session: {activeFrame: ReturnType<typeof createFrame>};
    let applyMasks: ReturnType<typeof rs.fn>;
    let editor: ImageMaskEditorStore;
    const selectDockedWidgetTab = rs.fn();
    const store = (frame: ReturnType<typeof createFrame>) => frame as unknown as FrameStore;
    const extent = {xMin: 0, xMax: 10};

    beforeEach(() => {
        frames = [createFrame(0), createFrame(1)];
        session = makeAutoObservable({activeFrame: frames[0]}, {}, {deep: false});
        applyMasks = rs.fn(async (frame: ReturnType<typeof createFrame>, masks: ImageMask[]) => runInAction(() => (frame.masks = masks)));
        const appStore = {
            get activeFrame() {
                return session.activeFrame;
            },
            getFrame: (fileId: number) => frames[fileId],
            updateActiveImageByFrame: (frame: ReturnType<typeof createFrame>) => runInAction(() => (session.activeFrame = frame)),
            applyMasks,
            widgetsStore: {histogramWidgets: new Map(), selectDockedWidgetTab}
        };
        editor = new ImageMaskEditorStore(appStore as unknown as AppStore);
        editor.follow();
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("shows the mask of the active image and of the polarization that it shows", () => {
        runInAction(() => (frames[1].masks = [{stokes: 1, min: 0.5, isInsideHidden: true}]));
        expect([editor.min, editor.isInsideHidden, editor.problem]).toEqual(["", false, "Enter at least one limit"]);
        runInAction(() => (session.activeFrame = frames[1]));
        expect(editor.min).toBe("");
        runInAction(() => (frames[1].requiredStokes = 1));
        expect([editor.min, editor.max, editor.isInsideHidden, editor.hasChanged]).toEqual(["0.5", "", true, false]);
    });

    test("replaces and removes only the mask of the chosen polarization", async () => {
        const other: ImageMask = {stokes: 14, max: 3, isInsideHidden: true};
        runInAction(() => (frames[0].masks = [other]));
        editor.setMin("1e-3");
        await editor.apply();
        const mask = {stokes: 0, min: 0.001, max: undefined, isInsideHidden: false};
        expect(applyMasks).toHaveBeenLastCalledWith(frames[0], [mask, other]);
        expect(editor.hasChanged).toBe(false);

        await editor.remove();
        expect(applyMasks).toHaveBeenLastCalledWith(frames[0], [other]);
        expect(editor.min).toBe("");
    });

    test.each([
        ["5", "1"],
        ["a", ""]
    ])("does not send the limits %s and %s", async (min, max) => {
        editor.setMin(min);
        editor.setMax(max);
        await editor.apply();
        expect(applyMasks).not.toHaveBeenCalled();
    });

    test("keeps the text when the backend refuses it, and says why", async () => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        const show = rs.spyOn(AppToaster, "show").mockReturnValue("");
        applyMasks.mockRejectedValue(new Error("no memory"));
        editor.setMin("2");
        await editor.apply();
        expect([editor.min, editor.isApplying]).toEqual(["2", false]);
        expect(show).toHaveBeenCalledWith(expect.objectContaining({message: "The mask could not be applied: no memory"}));
    });

    test("takes the range from the histogram of the chosen image and polarization, once", () => {
        expect(editor.receiverOf(store(frames[0]), 0, extent)).toBeUndefined();
        editor.selectImage(1);
        editor.selectStokes(14);
        editor.toggleSelecting();
        // Render Configuration shows this histogram now.
        expect(selectDockedWidgetTab).toHaveBeenCalledWith("render-config");
        expect([session.activeFrame, frames[1].requiredStokes]).toEqual([frames[1], 14]);
        expect(editor.receiverOf(store(frames[0]), 14, extent)).toBeUndefined();
        expect(editor.receiverOf(store(frames[1]), 0, extent)).toBeUndefined();

        editor.receiverOf(store(frames[1]), 14, extent)?.(1.23456, 9.99);
        expect([editor.min, editor.max, editor.isSelecting]).toEqual(["1.23", "", false]);
        expect(applyMasks).not.toHaveBeenCalled();
    });

    test("stops the selection for another image", () => {
        editor.toggleSelecting();
        expect(editor.isSelecting).toBe(true);
        runInAction(() => (session.activeFrame = frames[1]));
        expect(editor.isSelecting).toBe(false);
    });
});
