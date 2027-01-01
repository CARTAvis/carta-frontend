import {rs} from "@rstest/core";
import type {AppStore} from "stores";

import type {ImageMask} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";

import "stores";

import {getMasks, setMask} from "./ImageMasks";

describe("masks of scripts", () => {
    let frame: any;
    let appStore: any;

    beforeEach(() => {
        frame = withPlanes({frameInfo: {fileId: 3}, polarizations: [1, 2, 14], stokesNumbers: [0, 1, 14]});
        appStore = {
            frames: [frame],
            isLoadingWorkspace: false,
            applyMasks: rs.fn(async (_frame: unknown, change: (masks: ImageMask[]) => ImageMask[]) => frame.pixelChanges.choose({masks: change(frame.chosen.pixels.masks)}))
        } satisfies Partial<Record<keyof AppStore, unknown>>;
    });

    test("are set for one polarization, or the shown one, and removed again", async () => {
        const polarized = {polarization: 14, min: null, max: 3, hides: "inside"};
        expect(await setMask(appStore, 3, 14, {max: 3, hides: "inside"})).toEqual([polarized]);
        expect(await setMask(appStore, 3, null, {min: 0.5})).toEqual([{polarization: 1, min: 0.5, max: null, hides: "outside"}, polarized]);
        expect(await setMask(appStore, 3, 1, {min: 0.7, max: null})).toMatchObject([{min: 0.7}, polarized]);
        expect(await setMask(appStore, 3, 1, null)).toEqual([polarized]);
        expect(getMasks(appStore, 3)).toEqual([polarized]);
        // The same list, so that nothing is sent
        const {masks} = frame.chosen.pixels;
        await setMask(appStore, 3, 2, null);
        expect(frame.chosen.pixels.masks).toBe(masks);
    });

    test("have no polarization for an image without that axis", async () => {
        Object.assign(frame, {polarizations: [], stokesNumbers: [0]});
        expect(await setMask(appStore, 3, null, {min: 1})).toEqual([{polarization: null, min: 1, max: null, hides: "outside"}]);
    });

    test.each([
        [null, {}, "settings.min"],
        [null, {min: 2, max: 1}, "settings.min"],
        [null, {min: "1"}, "settings.min"],
        [null, {max: 1, hides: "all"}, "settings.hides"],
        [3, {max: 1}, "polarization"]
    ])("refuse the polarization %s with %j", async (polarization, settings, parameter) => {
        await expect(setMask(appStore, 3, polarization, settings as never)).rejects.toMatchObject({reason: "invalid_settings", parameter});
        expect(appStore.applyMasks).not.toHaveBeenCalled();
    });

    test("are refused for a preview, a closed image, and while a workspace is loading", async () => {
        await expect(setMask(appStore, 9, null, {min: 1})).rejects.toMatchObject({reason: "image_not_open"});
        frame.isPreview = true;
        await expect(setMask(appStore, 3, null, {min: 1})).rejects.toMatchObject({reason: "unsupported_image"});
        appStore.isLoadingWorkspace = true;
        await expect(setMask(appStore, 3, null, {min: 1})).rejects.toMatchObject({reason: "workspace_loading"});
    });
});
