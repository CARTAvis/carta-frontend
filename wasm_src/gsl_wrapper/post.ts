declare var Module: any;
declare var addOnPostRun: any;

interface Gaussian2D {
    amp: number;
    center: {x: number; y: number};
    /** Full widths at half maximum */
    fwhm: {x: number; y: number};
    /** Position angle in degrees */
    pa: number;
}

addOnPostRun(function () {
    // Move all cwrap calls here
    Module.linearRegression = Module.cwrap("linearRegression", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number"]);
    Module.filterBoxcar = Module.cwrap("filterBoxcar", "number", ["number", "number", "number", "number"]);
    Module.filterGaussian = Module.cwrap("filterGaussian", "number", ["number", "number", "number", "number", "number"]);
    Module.filterHanning = Module.cwrap("filterHanning", "number", ["number", "number", "number", "number"]);
    Module.filterDecimation = Module.cwrap("filterDecimation", "number", ["number", "number", "number", "number", "number"]);
    Module.filterBinning = Module.cwrap("filterBinning", "number", ["number", "number", "number", "number"]);
    Module.filterSavitzkyGolay = Module.cwrap("filterSavitzkyGolay", "number", ["number", "number", "number", "number", "number", "number"]);
    Module.fittingGaussians2D = Module.cwrap("fittingGaussians2D", "number", ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]);
    Module.fittingPolynomial = Module.cwrap("fittingPolynomial", "number", ["number", "number", "number", "number", "number", "number", "number", "number"]);
    Module.noiseMapRaw = Module.cwrap("noiseMap", "number", ["number", "number", "number", "number", "number", "number"]);
    Module.fittingGaussian = Module.cwrap("fitting", "string", ["number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number", "number"]);

    // Move all function definitions that use cwrapped functions here
    Module.getFittingParameters = function (x: Float64Array, y: Float64Array) {
        const N = x.length;
        Module.xIn = Module._malloc(N * 8);
        Module.yIn = Module._malloc(N * 8);
        const c0Out = Module._malloc(8);
        const c1Out = Module._malloc(8);
        const cov00Out = Module._malloc(8);
        const cov01Out = Module._malloc(8);
        const cov11Out = Module._malloc(8);
        const sumsqOut = Module._malloc(8);

        Module.HEAPF64.set(x, Module.xIn / 8);
        Module.HEAPF64.set(y, Module.yIn / 8);
        Module.linearRegression(Module.xIn, Module.yIn, N, c0Out, c1Out, cov00Out, cov01Out, cov11Out, sumsqOut);
        

        const c0 = Module.getValue(c0Out, "double");
        const c1 = Module.getValue(c1Out, "double");
        const cov00 = Module.getValue(cov00Out, "double");
        const cov01 = Module.getValue(cov01Out, "double");
        const cov11 = Module.getValue(cov11Out, "double");
        const sumsq = Module.getValue(sumsqOut, "double");

        Module._free(c0Out);
        Module._free(c1Out);
        Module._free(cov00Out);
        Module._free(cov01Out);
        Module._free(cov11Out);
        Module._free(sumsqOut);
        Module._free(Module.xIn);
        Module._free(Module.yIn);

        // Y = c0 + c1*X  
        // c0, c1 - coefficients
        // cov00, cov01, cov11 - variance-covariance matrix of c0 and c1
        // sumsq - sum of squares of residuals 
        return {intercept: c0, slope: c1, cov00: cov00, cov01: cov01, cov11: cov11, rss:sumsq};
    };

    Module.boxcarSmooth = function (yIn: Float64Array | Float32Array, kernelSize: number) {
        // Return empty array if arguments are invalid
        if (!yIn) {
            return new Float64Array(1);
        }

        const N = yIn.length;
        // No sample has a complete window. Check before WebAssembly narrows the kernel to a 32-bit integer.
        if (!Number.isFinite(kernelSize) || kernelSize < 1 || kernelSize > N) {
            return new Float64Array(N).fill(NaN);
        }

        Module.yIn = Module._malloc(N * 8);
        Module.yOut = Module._malloc(N * 8);

        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);
        Module.filterBoxcar(Module.yIn, N, Module.yOut, kernelSize);
        const yOut = new Float64Array(Module.HEAPF64.buffer, Module.yOut, N).slice();

        Module._free(Module.yIn);
        Module._free(Module.yOut);
        return yOut;
    };

    Module.gaussianSmooth = function (yIn: Float64Array | Float32Array, kernelSize: number, alpha: number) {
        // Return empty array if arguments are invalid
        if (!yIn) {
            return new Float64Array(1);
        }

        const N = yIn.length;
        // No sample has a complete window. Check before WebAssembly narrows the kernel to a 32-bit integer.
        if (!Number.isFinite(kernelSize) || !Number.isFinite(alpha) || kernelSize < 1 || alpha <= 0 || 2 * Math.floor(kernelSize / 2) + 1 > N) {
            return new Float64Array(N).fill(NaN);
        }

        Module.yIn = Module._malloc(N * 8);
        Module.yOut = Module._malloc(N * 8);

        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);
        Module.filterGaussian(Module.yIn, N, Module.yOut, kernelSize, alpha);
        const yOut = new Float64Array(Module.HEAPF64.buffer, Module.yOut, N).slice();

        Module._free(Module.yIn);
        Module._free(Module.yOut);
        return yOut;
    };

    Module.hanningSmooth = function (yIn: Float64Array | Float32Array, kernelSize: number) {
        if (!yIn) {
            return new Float64Array(1);
        }

        const N = yIn.length;
        // No sample has a complete window. Check before WebAssembly narrows the kernel to a 32-bit integer.
        if (!Number.isFinite(kernelSize) || kernelSize < 1 || 2 * Math.floor(kernelSize / 2) + 1 > N) {
            return new Float64Array(N).fill(NaN);
        }

        Module.yIn = Module._malloc(N * 8);
        Module.yOut = Module._malloc(N * 8);

        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);
        Module.filterHanning(Module.yIn, N, Module.yOut, kernelSize);
        const yOut = new Float64Array(Module.HEAPF64.buffer, Module.yOut, N).slice();

        Module._free(Module.yIn);
        Module._free(Module.yOut);
        return yOut;
    };

    Module.decimation = function (xIn: Float64Array | Float32Array, yIn: Float64Array | Float32Array, decimationWidth: number) {
        if (!yIn) {
            return new Float64Array(1);
        }

        const inN = yIn.length;
        Module.xIn = Module._malloc(inN * 8);
        Module.yIn = Module._malloc(inN * 8);
        const outN = (inN % decimationWidth === 1) ? 2 * Math.ceil(inN / decimationWidth) - 1 : 2 * Math.ceil(inN / decimationWidth);
        Module.xOut = Module._malloc(outN * 8);
        Module.yOut = Module._malloc(outN * 8);

        Module.HEAPF64.set(new Float64Array(xIn), Module.xIn / 8);
        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);
        Module.filterDecimation(Module.xIn, Module.yIn, inN, Module.xOut, Module.yOut, outN, decimationWidth);
        const xOut = new Float64Array(Module.HEAPF64.buffer, Module.xOut, outN).slice();
        const yOut = new Float64Array(Module.HEAPF64.buffer, Module.yOut, outN).slice();

        Module._free(Module.xIn);
        Module._free(Module.yIn);
        Module._free(Module.xOut);
        Module._free(Module.yOut);
        return {x: xOut, y: yOut};
    };

    Module.binning = function (input: Float64Array | Float32Array, binWidth: number) {
        if (!input) {
            return new Float64Array(1);
        }

        const inN = input.length;
        Module.input = Module._malloc(inN * 8);
        const outN = Math.ceil(inN / binWidth);
        Module.output = Module._malloc(outN * 8);

        Module.HEAPF64.set(new Float64Array(input), Module.input / 8);
        Module.filterBinning(Module.input, inN, Module.output, binWidth);
        const output = new Float64Array(Module.HEAPF64.buffer, Module.output, outN).slice();

        Module._free(Module.input);
        Module._free(Module.output);
        return output;
    };

    Module.savitzkyGolaySmooth = function (xIn: Float64Array | Float32Array, yIn: Float64Array | Float32Array, kernelSize: number, order: number) {
        if (!xIn || !yIn || !Number.isFinite(order) || order < 0 || kernelSize < 1 || Math.floor(order) >= Math.floor(kernelSize)) {
            return new Float64Array(1);
        }

        if (xIn.length !== yIn.length) {
            return new Float64Array(yIn.length).fill(NaN);
        }

        const N = xIn.length;
        // No sample has a complete window. Check before WebAssembly narrows the kernel to a 32-bit integer.
        if (!Number.isFinite(kernelSize) || 2 * Math.floor(kernelSize / 2) + 1 > N) {
            return new Float64Array(N).fill(NaN);
        }

        Module.xIn = Module._malloc(N * 8);
        Module.yIn = Module._malloc(N * 8);
        Module.yOut = Module._malloc(N * 8);

        Module.HEAPF64.set(new Float64Array(xIn), Module.xIn / 8);
        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);
        Module.filterSavitzkyGolay(Module.xIn, Module.yIn, N, Module.yOut, kernelSize, order);
        const yOut = new Float64Array(Module.HEAPF64.buffer, Module.yOut, N).slice();

        Module._free(Module.xIn);
        Module._free(Module.yIn);
        Module._free(Module.yOut);
        return yOut;
    };

    // functionType = 0, using Gaussian. functionType = 1, using Lorentzian.
    // inputData stores initial guesses as [amp1, center1, fwhm1, amp2, center2, fwhm2, ...]
    // lockedInputdData stores which initial guesses are locked as [1(amp1), 0(center1), 0(fwhm1), 0(amp2), 1(center2), 0(fwhm2), ...]. 1 as locked, 0 as unlocked.
    // orderInputData stores initial guesses as [yIntercept, slope]
    // lockedOrderInputData stores which initial guesses are locked as [0(yIntercept), 1(slope)]. 1 as locked, 0 as unlocked..
    Module.fitting = function (functionType: number, xIn: Float64Array | Float32Array, yIn: Float64Array | Float32Array, inputData: number[], lockedInputData: number[], orderInputData: number[], lockedOrderInputData: number[]) {
        if (!xIn || !yIn || !inputData || !lockedInputData) {
            return null;
        }

        const dataN = xIn.length;
        Module.xIn = Module._malloc(dataN * 8);
        Module.yIn = Module._malloc(dataN * 8);
        Module.HEAPF64.set(new Float64Array(xIn), Module.xIn / 8);
        Module.HEAPF64.set(new Float64Array(yIn), Module.yIn / 8);

        const componentN = inputData.length / 3;

        Module.orderValues = Module._malloc(2 * 8);
        Module.lockedOrderValues = Module._malloc(2 * 4);
        Module.HEAPF64.set(new Float64Array(orderInputData), Module.orderValues / 8);
        Module.HEAP32.set(new Int32Array(lockedOrderInputData), Module.lockedOrderValues / 4);

        Module.inputData = Module._malloc(componentN * 3 * 8); // 2-dimensional array: double inputData[][3]
        Module.HEAPF64.set(new Float64Array(inputData), Module.inputData / 8);
        const inputArray: number[] = [];
        for (let i = 0; i < componentN; i++) {
            inputArray.push(Module.inputData + i * 3 * 8);
        }
        Module.inputArray = Module._malloc(componentN * 4);
        Module.HEAPU32.set(new Uint32Array(inputArray), Module.inputArray / 4);

        Module.lockedInputData = Module._malloc(componentN * 3 * 4); // 2-dimensional array: int lockedInputData [][3]
        Module.HEAP32.set(new Int32Array(lockedInputData), Module.lockedInputData / 4);
        const lockedInputArray: number[] = [];
        for (let i = 0; i < componentN; i++) {
            lockedInputArray.push(Module.lockedInputData + i * 3 * 4);
        }
        Module.lockedInputArray = Module._malloc(componentN * 4);
        Module.HEAPU32.set(new Uint32Array(lockedInputArray), Module.lockedInputArray / 4);

        Module.resultOrderValues = Module._malloc(4 * 8); // yIntercept, yInterceptError, slope, slopeError
        Module.resultAmp = Module._malloc(componentN * 8 * 2); // amp with error.
        Module.resultCenter = Module._malloc(componentN * 8 * 2); // center with error.
        Module.resultFwhm = Module._malloc(componentN * 8 * 2); // fwhm with error.
        Module.resultIntegral = Module._malloc(componentN * 8 * 2); // integral with error.
        Module.resultResidual = Module._malloc(dataN * 8);

        const log = Module.fittingGaussian(
            Module.xIn, Module.yIn, dataN,
            Module.inputArray, Module.lockedInputArray, componentN,
            functionType, Module.orderValues, Module.lockedOrderValues,
            Module.resultAmp, Module.resultCenter, Module.resultFwhm, Module.resultOrderValues, Module.resultIntegral, Module.resultResidual
        );

        const orderValuesOut = new Float64Array(Module.HEAPF64.buffer, Module.resultOrderValues, 4).slice(); // [yIntercept, yInterceptError, slope, slopeError]
        const centerOut = new Float64Array(Module.HEAPF64.buffer, Module.resultCenter, componentN * 2).slice(); // [amp1, amp1Error, amp2, amp2Error, ...]
        const ampOut = new Float64Array(Module.HEAPF64.buffer, Module.resultAmp, componentN * 2).slice(); // [center1, center1Error, center2, center2Error, ...]
        const fwhmOut = new Float64Array(Module.HEAPF64.buffer, Module.resultFwhm, componentN * 2).slice(); // [fwhm1, fwhm1Error, fwhm2, fwhmError2, ...]
        const integralOut = new Float64Array(Module.HEAPF64.buffer, Module.resultIntegral, componentN * 2).slice(); // [integral1, integral1Error, integral2, integral2Error, ...]
        const residualOut = new Float64Array(Module.HEAPF64.buffer, Module.resultResidual, dataN).slice();
        const result = {yIntercept: orderValuesOut[0], yInterceptError: orderValuesOut[1], slope: orderValuesOut[2], slopeError: orderValuesOut[3], center: centerOut, amp: ampOut, fwhm: fwhmOut, log: log, integral: integralOut, residual: residualOut};

        Module._free(Module.xIn);
        Module._free(Module.yIn);
        Module._free(Module.orderValues);
        Module._free(Module.lockedOrderValues);
        Module._free(Module.inputArray);
        Module._free(Module.inputData);
        Module._free(Module.lockedInputArray);
        Module._free(Module.lockedInputData);
        Module._free(Module.resultOrderValues);
        Module._free(Module.resultCenter);
        Module._free(Module.resultAmp);
        Module._free(Module.resultFwhm);
        Module._free(Module.resultIntegral);
        Module._free(Module.resultResidual);
        return result;
    };

    /**
     * Measures the background and the noise around each pixel of an image, in blocks that are at most 256 pixels of it
     * each, and interpolates between the blocks. Sources are clipped away. NaN pixels are left out.
     *
     * @param blockSize - the width of a block in pixels. It should be a few times wider than the sources.
     * @returns the two maps, or null when the image is blank or constant, or does not fit in memory.
     */
    Module.noiseMap = function (image: Float32Array, width: number, height: number, blockSize: number = 32): {background: Float32Array; rms: Float32Array} | null {
        if (!image || !(width > 0) || !(height > 0) || image.length !== width * height || !(blockSize >= 6)) {
            return null;
        }
        const bytes = image.length * 4;
        const pointer = Module._malloc(3 * bytes);
        if (!pointer) {
            return null;
        }
        Module.HEAPF32.set(image, pointer / 4);
        const status = Module.noiseMapRaw(pointer, width, height, Math.round(blockSize), pointer + bytes, pointer + 2 * bytes);
        // The heap can have moved, so take the views now.
        const getMap = (index: number) => new Float32Array(Module.HEAPF32.buffer, pointer + index * bytes, image.length).slice();
        const result = status ? null : {background: getMap(1), rms: getMap(2)};
        Module._free(pointer);
        return result;
    };

    /**
     * Fits the sum of one or more 2D Gaussians to pixels. The pixels can be any set, and need not fill a rectangle.
     * There is no background term, so subtract the background first.
     *
     * A component has the fields and units of `CARTA.GaussianComponent`, which the image fitting of the backend uses: `fwhm.x`
     * is the axis at the angle `pa`, in degrees from the y axis, counterclockwise. The result has the major axis as `fwhm.x`.
     * The errors assume that the noise of each pixel is independent. In an image with a beam they are too small. An error is NaN
     * when the pixels do not constrain the value, such as the position across a single row of pixels.
     *
     * @param components - the initial values.
     * @param areShapesFixed - whether to keep `fwhm` and `pa`, and fit only the center and the amplitude.
     * @returns null when the input is not valid, has fewer pixels than parameters, or does not fit in memory.
     */
    Module.fitGaussians2D = function (x: ArrayLike<number>, y: ArrayLike<number>, values: ArrayLike<number>, components: Gaussian2D[], areShapesFixed: boolean = false) {
        const n = values?.length;
        // GSL stops at a fixed gradient, which very small values are below from the start. So fit values of up to 1.
        const scale = Array.from(values ?? []).reduce((max, value) => Math.max(max, Math.abs(value)), 0) || 1;
        const scaledValues = Array.from(values ?? [], value => value / scale);
        const initial = (components ?? []).flatMap(({amp, center, fwhm, pa}) => [amp / scale, center.x, center.y, fwhm.x, fwhm.y, pa]);
        const input = Float64Array.from([x, y, scaledValues].flatMap(array => Array.from(array ?? [])).concat(initial));
        const isValid = x?.length === n && y?.length === n && initial.length > 0 && n >= components.length * (areShapesFixed ? 3 : 6);
        if (!isValid || !input.every(isFinite) || !components.every(({fwhm}) => fwhm.x > 0 && fwhm.y > 0)) {
            return null;
        }
        const pointer = Module._malloc((input.length + 2 * initial.length + n) * 8);
        if (!pointer) {
            return null;
        }
        Module.HEAPF64.set(input, pointer / 8);
        const at = (index: number) => pointer + index * 8;
        const end = input.length;
        const status = Module.fittingGaussians2D(at(0), at(n), at(2 * n), n, at(3 * n), components.length, areShapesFixed ? 1 : 0, at(end), at(end + initial.length), at(end + 2 * initial.length));
        const output = new Float64Array(Module.HEAPF64.buffer, at(end), 2 * initial.length + n).slice();
        Module._free(pointer);
        const GSL_ENOMEM = 8;
        if (status === GSL_ENOMEM) {
            return null;
        }
        const toComponents = (first: number): Gaussian2D[] =>
            components.map((_, i) => {
                const [amp, centerX, centerY, fwhmX, fwhmY, pa] = output.subarray(first + i * 6);
                return {amp: amp * scale, center: {x: centerX, y: centerY}, fwhm: {x: fwhmX, y: fwhmY}, pa};
            });
        return {components: toComponents(0), errors: toComponents(initial.length), residual: output.subarray(2 * initial.length).map(value => value * scale), hasConverged: status === 0};
    };

    /**
     * Fits a polynomial to points. For a spectral energy distribution, fit the logarithm of the flux against that of the
     * frequency: order 1 is then a power law with the spectral index as its slope, and order 2 adds the curvature.
     * The coefficients are for the powers of `x - center`, because those of x lose precision when x is far from 0 for its range.
     *
     * @param order - the highest power of x.
     * @param yErrors - the uncertainty of each value of y. Without it, all points count the same and the errors of the
     *                  coefficients come from the scatter of the points, so they are NaN when there are no points to spare.
     * @returns the coefficients, starting with the constant, with their errors, the middle of x as `center`, and the residual of each point. It is null when
     *          the input is not valid, has too few different values of x, or does not fit in memory.
     */
    Module.fitPolynomial = function (x: ArrayLike<number>, y: ArrayLike<number>, order: number, yErrors?: ArrayLike<number>): {center: number; coefficients: Float64Array; errors: Float64Array; residual: Float64Array} | null {
        const n = x?.length;
        const weights = Array.from(yErrors ?? [], error => (error > 0 ? 1 / error ** 2 : NaN));
        const isValid = Number.isInteger(order) && order >= 0 && y?.length === n && (!yErrors || weights.length === n) && new Set(Array.from(x ?? [])).size > order;
        const [min, max] = Array.from(x ?? []).reduce(([low, high], value) => [Math.min(low, value), Math.max(high, value)], [Infinity, -Infinity]);
        const center = min + (max - min) / 2;
        const scale = (max - min) / 2 || 1;
        const scaledX = Array.from(x ?? [], value => (value - center) / scale);
        const input = Float64Array.from([scaledX, y, weights].flatMap(array => Array.from(array ?? [])));
        if (!isValid || !input.every(isFinite) || !weights.every(weight => weight > 0)) {
            return null;
        }
        const count = order + 1;
        const pointer = Module._malloc((input.length + 2 * count + n) * 8);
        if (!pointer) {
            return null;
        }
        Module.HEAPF64.set(input, pointer / 8);
        const at = (index: number) => pointer + index * 8;
        const end = input.length;
        const status = Module.fittingPolynomial(at(0), at(n), yErrors ? at(2 * n) : 0, n, order, at(end), at(end + count), at(end + 2 * count));
        const output = new Float64Array(Module.HEAPF64.buffer, at(end), 2 * count + n).slice();
        Module._free(pointer);
        const unscale = (value: number, power: number) => value / scale ** power;
        return status ? null : {center, coefficients: output.slice(0, count).map(unscale), errors: output.slice(count, 2 * count).map(Math.sqrt).map(unscale), residual: output.slice(2 * count)};
    };

    console.log("GSL WebAssembly module loaded");
});

module.exports = Module;
