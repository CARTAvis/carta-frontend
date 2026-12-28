import {type FrameStore} from "stores/Frame";

import {AnalysisCache} from "./AnalysisCache";

function makeImage() {
    return {} as FrameStore;
}

describe("AnalysisCache", () => {
    const image = makeImage();
    /** Needs a bit more than 8000 bytes. */
    const makeResult = () => ({sums: new Float64Array(500), bins: new Array(500).fill(1)});

    test("removes the results that were not used for the longest time when it is full", () => {
        const cache = new AnalysisCache(25_000);
        ["a", "b", "c"].forEach(key => cache.set(key, makeResult(), [image]));
        cache.get("a");
        cache.set("d", makeResult(), [image]);

        expect(["a", "b", "c", "d"].map(key => cache.get(key) !== undefined)).toEqual([true, false, true, true]);
        expect(cache.bytes).toBeGreaterThan(24_000);
        expect(cache.bytes).toBeLessThan(25_000);
    });

    test("does not keep a result that is larger than the limit, and keeps the others then", () => {
        const cache = new AnalysisCache(10_000);
        cache.set("a", makeResult(), [image]);
        cache.set("large", {values: new Float32Array(5000)}, [image]);

        expect(cache.get("large")).toBeUndefined();
        expect(cache.get("a")).toBeDefined();
    });

    test("counts a result that is replaced only once", () => {
        const cache = new AnalysisCache();
        cache.set("a", makeResult(), [image]);
        const {bytes} = cache;
        cache.set("a", makeResult(), [image]);

        expect([cache.size, cache.bytes]).toEqual([1, bytes]);
    });

    test("forgets the results that depend on an image", () => {
        const cache = new AnalysisCache();
        const other = makeImage();
        cache.set("own", 1, [image]);
        cache.set("region of the image", 2, [other, image]);
        cache.set("other", 3, [other]);
        cache.clearImage(image);

        expect(["own", "region of the image", "other"].map(key => cache.get(key))).toEqual([undefined, undefined, 3]);
        cache.clear();
        expect([cache.size, cache.bytes]).toEqual([0, 0]);
    });
});
