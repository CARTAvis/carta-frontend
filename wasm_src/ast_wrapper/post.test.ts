import {type Mock, rs} from "@rstest/core";

type SpectralTransformMock = Mock<
    (spectralFrameFrom: number | null, specType: string | null, specUnit: string | null, specSys: string | null, npoint: number, zInPointer: number, forward: boolean, zOutPointer: number) => number
>;

type TestModule = {
    HEAPF32: Float32Array;
    HEAPF64: Float64Array;
    _free: Mock<(pointer: number) => void>;
    _malloc: Mock<(size: number) => number>;
    calledRun: boolean;
    cwrap: Mock;
    spectralTransform?: SpectralTransformMock;
    transform?: Mock;
    transformPoint?: (transformFrameSet: number, xIn: number, yIn: number, forward?: boolean) => {x: number; y: number};
    transformPointArrays?: (wcsInfo: number, xIn: Float64Array, yIn: Float64Array, forward?: boolean) => {x: Float64Array; y: Float64Array};
    transform3DPoint?: (transformFrameSet: number, xIn: number, yIn: number, zIn: number, forward?: boolean) => {x: number; y: number; z: number};
    transform3DPointArrays?: (wcsInfo: number, xIn: Float64Array, yIn: Float64Array, zIn: Float64Array, forward?: boolean) => {x: Float64Array; y: Float64Array; z: Float64Array};
    xOut?: number;
    yOut?: number;
    transformSpectralPoint?: (spectralFrameFrom: number | null, specType: string | null, specUnit: string | null, specSys: string | null, zIn: number, forward?: boolean) => number;
    transformSpectralPointArray?: (spectralFrameFrom: number | null, specType: string | null, specUnit: string | null, specSys: string | null, zIn: number[], forward?: boolean) => Float64Array;
    zIn?: number;
    zOut?: number;
};

const loadPostModule = (spectralTransformStatus: number, invalidOutputIndex?: number, transformStatus = 0) => {
    rs.resetModules();

    const buffer = new ArrayBuffer(4096);
    let nextPointer = 8;
    const module: TestModule = {
        HEAPF32: new Float32Array(buffer),
        HEAPF64: new Float64Array(buffer),
        _free: rs.fn(),
        _malloc: rs.fn((size: number) => {
            const pointer = nextPointer;
            nextPointer += size;
            return pointer;
        }),
        calledRun: false,
        cwrap: rs.fn()
    };
    const spectralTransform: SpectralTransformMock = rs.fn((_spectralFrameFrom, _specType, _specUnit, _specSys, npoint, zInPointer, _forward, zOutPointer) => {
        if (spectralTransformStatus === 0) {
            const input = new Float64Array(buffer, zInPointer, npoint);
            const output = new Float64Array(buffer, zOutPointer, npoint);
            input.forEach((value, index) => (output[index] = index === invalidOutputIndex ? NaN : value * 2));
        }
        return spectralTransformStatus;
    });
    // The transforms add 1, 2 and 3 to x, y and z, or write nothing when they fail
    const transform = rs.fn((_frameSet: number, npoint: number, xInPointer: number, yInPointer: number, _forward: boolean, xOutPointer: number, yOutPointer: number) => {
        if (transformStatus === 0) {
            new Float64Array(buffer, xInPointer, npoint).forEach((value, index) => (new Float64Array(buffer, xOutPointer, npoint)[index] = value + 1));
            new Float64Array(buffer, yInPointer, npoint).forEach((value, index) => (new Float64Array(buffer, yOutPointer, npoint)[index] = value + 2));
        }
        return transformStatus;
    });
    const transform3D = rs.fn((_frameSet: number, x: number, y: number, z: number, _forward: boolean, outPointer: number) => {
        if (transformStatus === 0) {
            new Float64Array(buffer, outPointer, 3).set([x + 1, y + 2, z + 3]);
        }
        return transformStatus;
    });
    const transform3DArray = rs.fn((_frameSet: number, npoint: number, inPointer: number, _forward: boolean, outPointer: number) => {
        if (transformStatus === 0) {
            new Float64Array(buffer, inPointer, npoint * 3).forEach((value, index) => (new Float64Array(buffer, outPointer, npoint * 3)[index] = value + 1 + Math.floor(index / npoint)));
        }
        return transformStatus;
    });
    const wrapped: Record<string, unknown> = {spectralTransform, transform, transform3D, transform3DArray};
    module.cwrap.mockImplementation((name: string) => wrapped[name] ?? rs.fn());

    const globals = globalThis as typeof globalThis & {Module?: TestModule; addOnPostRun?: (callback: () => void) => void};
    globals.Module = module;
    globals.addOnPostRun = callback => callback();

    const consoleSpy = rs.spyOn(console, "log").mockImplementation();
    require("./post");
    consoleSpy.mockRestore();

    return {module, spectralTransform};
};

describe("AST spectral transform helpers", () => {
    afterEach(() => {
        const globals = globalThis as typeof globalThis & {Module?: TestModule; addOnPostRun?: (callback: () => void) => void};
        delete globals.Module;
        delete globals.addOnPostRun;
    });

    test("returns NaN instead of a stale scalar output when the native transform fails", () => {
        const {module, spectralTransform} = loadPostModule(1);
        module.HEAPF64[(module.zOut ?? 0) / 8] = 123;

        const result = module.transformSpectralPoint?.(1, "AWAV", "nm", "LSRK", 10, false);

        expect(result).toBeNaN();
        expect(spectralTransform).toHaveBeenCalledWith(1, "AWAV", "nm", "LSRK", 1, module.zIn, false, module.zOut);
    });

    test("returns NaNs and releases temporary buffers when an array transform fails", () => {
        const {module} = loadPostModule(1);
        module._free.mockClear();

        const result = module.transformSpectralPointArray?.(1, "AWAV", "nm", "LSRK", [10, 20], false);

        expect(Array.from(result ?? [])).toEqual([NaN, NaN]);
        expect(module._free).toHaveBeenCalledTimes(2);
        expect(module._free.mock.calls[0][0]).not.toBe(module._free.mock.calls[1][0]);
    });

    test("preserves successful scalar and array transform results", () => {
        const {module} = loadPostModule(0);

        expect(module.transformSpectralPoint?.(1, "AWAV", "nm", "LSRK", 10, false)).toBe(20);
        expect(Array.from(module.transformSpectralPointArray?.(1, "AWAV", "nm", "LSRK", [10, 20], false) ?? [])).toEqual([20, 40]);
    });

    test("preserves valid array results alongside a point-level invalid result", () => {
        const {module} = loadPostModule(0, 1);

        expect(Array.from(module.transformSpectralPointArray?.(1, "AWAV", "nm", "LSRK", [10, 20], false) ?? [])).toEqual([20, NaN]);
    });
});

describe("AST point transform", () => {
    afterEach(() => {
        const globals = globalThis as typeof globalThis & {Module?: TestModule; addOnPostRun?: (callback: () => void) => void};
        delete globals.Module;
        delete globals.addOnPostRun;
    });

    test("returns NaN instead of the values left in the output buffers when the transform fails", () => {
        const {module} = loadPostModule(0, undefined, 1);
        module.HEAPF64[(module.xOut ?? 0) / 8] = 1.5;
        module.HEAPF64[(module.yOut ?? 0) / 8] = 0.4;

        expect(module.transformPoint?.(1, 10, 20)).toEqual({x: NaN, y: NaN});
    });

    test("returns the transformed point when the transform succeeds", () => {
        const {module} = loadPostModule(0);

        expect(module.transformPoint?.(1, 10, 20)).toEqual({x: 11, y: 22});
    });

    test("returns NaN for the array and 3D transforms when the transform fails", () => {
        const {module} = loadPostModule(0, undefined, 1);
        // Freshly allocated output buffers hold whatever was there before
        module.HEAPF64.fill(7);

        const points = module.transformPointArrays?.(1, new Float64Array([10, 20]), new Float64Array([30, 40]));
        expect(Array.from(points?.x ?? [])).toEqual([NaN, NaN]);
        expect(Array.from(points?.y ?? [])).toEqual([NaN, NaN]);
        expect(module.transform3DPoint?.(1, 10, 20, 30)).toEqual({x: NaN, y: NaN, z: NaN});
        const points3D = module.transform3DPointArrays?.(1, new Float64Array([10, 20]), new Float64Array([30, 40]), new Float64Array([50, 60]));
        expect([points3D?.x, points3D?.y, points3D?.z].map(values => Array.from(values ?? []))).toEqual([
            [NaN, NaN],
            [NaN, NaN],
            [NaN, NaN]
        ]);
    });

    test("returns the transformed points for the array and 3D transforms when the transform succeeds", () => {
        const {module} = loadPostModule(0);

        const points = module.transformPointArrays?.(1, new Float64Array([10, 20]), new Float64Array([30, 40]));
        expect(Array.from(points?.x ?? [])).toEqual([11, 21]);
        expect(Array.from(points?.y ?? [])).toEqual([32, 42]);
        expect(module.transform3DPoint?.(1, 10, 20, 30)).toEqual({x: 11, y: 22, z: 33});
        const points3D = module.transform3DPointArrays?.(1, new Float64Array([10, 20]), new Float64Array([30, 40]), new Float64Array([50, 60]));
        expect([points3D?.x, points3D?.y, points3D?.z].map(values => Array.from(values ?? []))).toEqual([
            [11, 21],
            [32, 42],
            [53, 63]
        ]);
    });
});
