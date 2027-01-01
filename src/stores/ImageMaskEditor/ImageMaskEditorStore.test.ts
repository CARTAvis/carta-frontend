import {rs} from "@rstest/core";
import {action, makeAutoObservable, observable, runInAction} from "mobx";
import type {AppStore} from "stores";

import {AppToaster} from "components/Shared";
import type {FrameStore, ImageMask} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";

import {ImageMaskEditorStore} from "./ImageMaskEditorStore";

function createFrame(fileId: number) {
    const frame = withPlanes(
        observable(
            {
                frameInfo: {fileId},
                stokesNumbers: [0, 1, 14],
                maskOf: (stokes: number): ImageMask | undefined => frame.chosen.pixels.masks.find(mask => mask.stokes === stokes),
                setStokesByIndex: action((index: number) => (frame.chosen = {...frame.chosen, stokes: frame.stokesNumbers[index]}))
            },
            {},
            {deep: false}
        )
    );
    return frame;
}

describe("ImageMaskEditorStore", () => {
    let frames: ReturnType<typeof createFrame>[];
    let session: {activeFrame: ReturnType<typeof createFrame>};
    let applyMasks: ReturnType<typeof rs.fn>;
    let editor: ImageMaskEditorStore;
    const selectDockedWidgetTab = rs.fn();
    const store = (frame: ReturnType<typeof createFrame>) => frame as unknown as FrameStore;
    const ends = {min: 0, max: 10};

    beforeEach(() => {
        frames = [createFrame(0), createFrame(1)];
        session = makeAutoObservable({activeFrame: frames[0]}, {}, {deep: false});
        applyMasks = rs.fn(async (frame: ReturnType<typeof createFrame>, masks: ImageMask[]) => frame.pixelChanges.choose({masks}));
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
        frames[1].pixelChanges.choose({masks: [{stokes: 1, min: 0.5, isInsideHidden: true}]});
        expect([editor.min, editor.isInsideHidden, editor.problem]).toEqual(["", false, "Enter at least one limit"]);
        runInAction(() => (session.activeFrame = frames[1]));
        expect(editor.min).toBe("");
        runInAction(() => (frames[1].chosen = {...frames[1].chosen, stokes: 1}));
        expect([editor.min, editor.max, editor.isInsideHidden, editor.hasChanged]).toEqual(["0.5", "", true, false]);
    });

    test("replaces and removes only the mask of the chosen polarization", async () => {
        const other: ImageMask = {stokes: 14, max: 3, isInsideHidden: true};
        frames[0].pixelChanges.choose({masks: [other]});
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
        applyMasks.mockImplementation(async (frame: ReturnType<typeof createFrame>, masks: ImageMask[]) => {
            frame.pixelChanges.choose({masks});
            await Promise.resolve();
            frame.pixelChanges.choose({masks: []});
            throw new Error("no memory");
        });
        editor.setMin("2");
        await editor.apply();
        expect([editor.min, editor.isApplying, editor.mask]).toEqual(["2", false, undefined]);
        expect(show).toHaveBeenCalledWith(expect.objectContaining({message: "The mask could not be applied: no memory"}));
    });

    test("takes the range from the histogram of the chosen image and polarization, once", () => {
        expect(editor.receiverOf(store(frames[0]), 0, ends)).toBeUndefined();
        editor.selectImage(1);
        editor.selectStokes(14);
        editor.toggleSelecting();
        // Render Configuration shows this histogram now.
        expect(selectDockedWidgetTab).toHaveBeenCalledWith("render-config");
        expect([session.activeFrame, frames[1].chosen.stokes]).toEqual([frames[1], 14]);
        expect(editor.receiverOf(store(frames[0]), 14, ends)).toBeUndefined();
        expect(editor.receiverOf(store(frames[1]), 0, ends)).toBeUndefined();

        editor.receiverOf(store(frames[1]), 14, ends)?.(1.23456, 10.01);
        expect([editor.min, editor.max, editor.isSelecting]).toEqual(["1.23", "", false]);
        expect(applyMasks).not.toHaveBeenCalled();
    });

    test.each([
        // The lowest values of an image with a few bright ones
        [5.206, 711.15, 5.9, 712, ["5.9", ""]],
        [5.206, 711.15, 10.034, 40.26, ["10", "40.3"]],
        [5.206, 711.15, 9.8712, 12.3456, ["9.87", "12.35"]],
        // A logarithmic axis
        [1e-5, 1, 2.3456e-5, 0.9, ["0.0000235", "0.9"]],
        [-3, 3, 0, 4, ["0", ""]]
    ])("a histogram from %s to %s, and a drag from %s to %s", (first, last, min, max, limits) => {
        editor.toggleSelecting();
        editor.receiverOf(store(frames[0]), 0, {min: first, max: last})?.(min, max);
        expect([editor.min, editor.max]).toEqual(limits);
    });

    test("stops the selection for another image", () => {
        editor.toggleSelecting();
        expect(editor.isSelecting).toBe(true);
        runInAction(() => (session.activeFrame = frames[1]));
        expect(editor.isSelecting).toBe(false);
    });
});
