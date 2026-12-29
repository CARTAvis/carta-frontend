/** The value that a decompressed raster tile has for a blank (NaN) pixel is the lowest 32-bit float. */
const BLANK_LIMIT = -3.4e38;
/** Converts the full width at half maximum of a Gaussian to its standard deviation. */
const FWHM_TO_SIGMA = 1 / (2 * Math.sqrt(2 * Math.LN2));
/** The widths of the Gaussian filters in pixels of the detection image. Each neighboring pair makes one zero-sum filter. */
const FILTER_FWHMS = [1.5, 2.4, 3.84, 6.14, 9.83, 15.73];
/** The first filter that is applied to the image binned by 2. The image is smooth enough for it by then. */
const FIRST_BINNED_FILTER = 4;
/** The size of the cells in which the noise is measured, in pixels. */
const NOISE_CELL_SIZE = 64;
/** The noise is measured from every second pixel along each axis. */
const NOISE_SAMPLE_STEP = 2;
/** The lowest fraction of the pixels of a cell that have to be valid to measure the noise. */
const MIN_NOISE_CELL_COVERAGE = 0.2;
/** Converts the median absolute deviation to the standard deviation of normally distributed noise. */
const MAD_TO_SIGMA = 1.4826;
/** The lowest fraction of a filter that has to be on valid pixels. */
const MIN_FILTER_COVERAGE = 0.5;
/** A peak has to be the highest pixel within this distance along each axis. */
const PEAK_RADIUS = 3;
/** The shortest distance between two sources, in pixels. */
const MIN_SEPARATION = 2.5;
/** The largest distance at which the halo and the spikes of a bright source are taken into account, in pixels. */
const MAX_HALO_RADIUS = 64;

export interface SourceDetectionInput {
    /** The pixel values, row by row. NaN and the lowest 32-bit float are blank pixels. */
    data: Float32Array;
    width: number;
    height: number;
    /** The lowest signal-to-noise ratio of a source. */
    threshold: number;
}

/** A detected source. Positions and sizes are in pixels of the detection image, with the center of the first pixel at 0. */
export interface DetectedSource {
    x: number;
    y: number;
    /** The full width at half maximum of the filter that fits the source best. */
    size: number;
    /** The signal-to-noise ratio in the filtered image. */
    snr: number;
    /** The highest pixel value at the source. */
    peak: number;
    /** The value of the image around the source. */
    background: number;
}

interface FilteredImage {
    /** The filtered values. Pixels without enough valid neighbors are NaN. */
    values: Float32Array;
    width: number;
    height: number;
}

/** The median and the noise of an image in cells of {@link NOISE_CELL_SIZE} pixels. */
interface NoiseMap {
    columns: number;
    rows: number;
    median: Float32Array;
    sigma: Float32Array;
}

function isBlank(value: number): boolean {
    return !(value > BLANK_LIMIT && value < Infinity);
}

/** Applies a Gaussian filter along both axes. The part of the filter outside of the image is left out. */
function gaussianFilter(source: Float32Array, width: number, height: number, sigma: number): Float32Array {
    const radius = Math.max(1, Math.ceil(3 * sigma));
    const kernel = new Float32Array(radius + 1);
    for (let i = 0; i <= radius; i++) {
        kernel[i] = Math.exp((-i * i) / (2 * sigma * sigma));
    }
    const getNorms = (length: number) => {
        const norms = new Float32Array(length);
        for (let i = 0; i < length; i++) {
            let sum = 0;
            for (let j = Math.max(-radius, -i); j <= Math.min(radius, length - 1 - i); j++) {
                sum += kernel[Math.abs(j)];
            }
            norms[i] = 1 / sum;
        }
        return norms;
    };
    const normsX = getNorms(width);
    const normsY = getNorms(height);

    // The loops run over whole rows for each filter element, which is much faster than one pixel at a time
    const rows = new Float32Array(source.length);
    for (let y = 0; y < height; y++) {
        const offset = y * width;
        for (let j = -radius; j <= radius; j++) {
            const weight = kernel[Math.abs(j)];
            const end = Math.min(width, width - j);
            for (let x = Math.max(0, -j); x < end; x++) {
                rows[offset + x] += weight * source[offset + x + j];
            }
        }
        for (let x = 0; x < width; x++) {
            rows[offset + x] *= normsX[x];
        }
    }
    const result = new Float32Array(source.length);
    for (let y = 0; y < height; y++) {
        const offset = y * width;
        for (let j = Math.max(-radius, -y); j <= Math.min(radius, height - 1 - y); j++) {
            const weight = kernel[Math.abs(j)] * normsY[y];
            const sourceOffset = offset + j * width;
            for (let x = 0; x < width; x++) {
                result[offset + x] += weight * rows[sourceOffset + x];
            }
        }
    }
    return result;
}

function binByTwo(source: Float32Array, width: number, height: number): Float32Array {
    const binnedWidth = width >> 1;
    const binnedHeight = height >> 1;
    const result = new Float32Array(binnedWidth * binnedHeight);
    for (let y = 0; y < binnedHeight; y++) {
        for (let x = 0; x < binnedWidth; x++) {
            const i = 2 * (y * width + x);
            result[y * binnedWidth + x] = (source[i] + source[i + 1] + source[i + width] + source[i + width + 1]) / 4;
        }
    }
    return result;
}

/** Filters the image with each Gaussian of {@link FILTER_FWHMS}. Each one is made from the one before it. */
function getFilteredImages({data, width, height}: SourceDetectionInput): FilteredImage[] {
    let values: Float32Array = data;
    // The fraction of valid pixels. It is only needed for an image with blank pixels.
    let weights: Float32Array | undefined;
    if (data.some(isBlank)) {
        values = data.map(value => (isBlank(value) ? 0 : value));
        weights = data.map(value => (isBlank(value) ? 0 : 1));
    }
    const blankPixels = weights;

    const images: FilteredImage[] = [];
    let previousFwhm = 0;
    let binning = 1;
    for (let i = 0; i < FILTER_FWHMS.length; i++) {
        if (i === FIRST_BINNED_FILTER) {
            if (width < 4 || height < 4) {
                break;
            }
            values = binByTwo(values, width, height);
            weights = weights && binByTwo(weights, width, height);
            width >>= 1;
            height >>= 1;
            binning = 2;
        }
        const sigma = (Math.sqrt(FILTER_FWHMS[i] ** 2 - previousFwhm ** 2) * FWHM_TO_SIGMA) / binning;
        previousFwhm = FILTER_FWHMS[i];
        values = gaussianFilter(values, width, height, sigma);
        weights = weights && gaussianFilter(weights, width, height, sigma);

        let filteredValues = values;
        if (weights) {
            const currentWeights = weights;
            filteredValues = values.map((value, index) => (currentWeights[index] >= MIN_FILTER_COVERAGE && !(binning === 1 && blankPixels?.[index] === 0) ? value / currentWeights[index] : NaN));
        }
        images.push({values: filteredValues, width, height});
        if (i === FIRST_BINNED_FILTER - 1 && width >= 4 && height >= 4) {
            // The zero-sum filter of the last full-size image and the first binned image needs both at the same size
            images.push({values: binByTwo(filteredValues, width, height), width: width >> 1, height: height >> 1});
        }
    }
    return images;
}

function getMedian(sorted: Float32Array): number {
    const middle = sorted.length >> 1;
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Gives each cell without a value the mean of its neighbors, until all cells have one. Returns false if no cell has a value. */
function fillEmptyCells(cells: Float32Array, columns: number, rows: number): boolean {
    let emptyCount = cells.reduce((count, value) => count + (isNaN(value) ? 1 : 0), 0);
    if (emptyCount === cells.length) {
        return false;
    }
    while (emptyCount > 0) {
        const previous = cells.slice();
        for (let i = 0; i < cells.length; i++) {
            if (!isNaN(previous[i])) {
                continue;
            }
            const neighbors = getNeighborCells(previous, columns, rows, i % columns, Math.floor(i / columns));
            if (neighbors.length) {
                cells[i] = neighbors.reduce((sum, value) => sum + value, 0) / neighbors.length;
                emptyCount--;
            }
        }
    }
    return true;
}

function getNeighborCells(cells: Float32Array, columns: number, rows: number, column: number, row: number): Float32Array {
    const neighbors: number[] = [];
    for (let y = Math.max(0, row - 1); y <= Math.min(rows - 1, row + 1); y++) {
        for (let x = Math.max(0, column - 1); x <= Math.min(columns - 1, column + 1); x++) {
            const value = cells[y * columns + x];
            if (!isNaN(value)) {
                neighbors.push(value);
            }
        }
    }
    return Float32Array.from(neighbors);
}

/** Measures the median and the noise of each part of the image, without the effect of the sources in it. */
function getNoiseMap({values, width, height}: FilteredImage): NoiseMap | undefined {
    const columns = Math.ceil(width / NOISE_CELL_SIZE);
    const rows = Math.ceil(height / NOISE_CELL_SIZE);
    const median = new Float32Array(columns * rows).fill(NaN);
    const sigma = new Float32Array(columns * rows).fill(NaN);
    const samples = new Float32Array((NOISE_CELL_SIZE / NOISE_SAMPLE_STEP) ** 2);

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            let count = 0;
            for (let y = row * NOISE_CELL_SIZE; y < Math.min(height, (row + 1) * NOISE_CELL_SIZE); y += NOISE_SAMPLE_STEP) {
                for (let x = column * NOISE_CELL_SIZE; x < Math.min(width, (column + 1) * NOISE_CELL_SIZE); x += NOISE_SAMPLE_STEP) {
                    const value = values[y * width + x];
                    if (!isNaN(value)) {
                        samples[count++] = value;
                    }
                }
            }
            // A cell at the edge of a small image can only be small, so the whole image is one cell then
            if (count < samples.length * MIN_NOISE_CELL_COVERAGE && columns * rows > 1) {
                continue;
            }
            if (!count) {
                continue;
            }
            const valid = samples.slice(0, count).sort();
            const cellMedian = getMedian(valid);
            const deviations = valid.map(value => Math.abs(value - cellMedian)).sort();
            median[row * columns + column] = cellMedian;
            sigma[row * columns + column] = MAD_TO_SIGMA * getMedian(deviations);
        }
    }
    if (!fillEmptyCells(median, columns, rows) || !fillEmptyCells(sigma, columns, rows)) {
        return undefined;
    }

    // The median of neighboring cells removes the effect of a bright source that fills a cell
    const smooth = (cells: Float32Array) => cells.map((_, i) => getMedian(getNeighborCells(cells, columns, rows, i % columns, Math.floor(i / columns)).sort()));
    return {columns, rows, median: smooth(median), sigma: smooth(sigma)};
}

function interpolateCells(cells: Float32Array, {columns, rows}: NoiseMap, x: number, y: number): number {
    const column = Math.min(columns - 1, Math.max(0, (x + 0.5) / NOISE_CELL_SIZE - 0.5));
    const row = Math.min(rows - 1, Math.max(0, (y + 0.5) / NOISE_CELL_SIZE - 0.5));
    const x0 = Math.floor(column);
    const y0 = Math.floor(row);
    const x1 = Math.min(columns - 1, x0 + 1);
    const y1 = Math.min(rows - 1, y0 + 1);
    const top = cells[y0 * columns + x0] * (1 - column + x0) + cells[y0 * columns + x1] * (column - x0);
    const bottom = cells[y1 * columns + x0] * (1 - column + x0) + cells[y1 * columns + x1] * (column - x0);
    return top * (1 - row + y0) + bottom * (row - y0);
}

function getSnr(value: number, noise: NoiseMap, x: number, y: number): number {
    const sigma = interpolateCells(noise.sigma, noise, x, y);
    return sigma > 0 ? (value - interpolateCells(noise.median, noise, x, y)) / sigma : 0;
}

function isPeak(values: Float32Array, width: number, height: number, x: number, y: number): boolean {
    const index = y * width + x;
    const value = values[index];
    // Most pixels are ruled out by a direct neighbor
    if ((x > 0 && values[index - 1] >= value) || (x < width - 1 && values[index + 1] > value)) {
        return false;
    }
    for (let j = Math.max(0, y - PEAK_RADIUS); j <= Math.min(height - 1, y + PEAK_RADIUS); j++) {
        for (let i = Math.max(0, x - PEAK_RADIUS); i <= Math.min(width - 1, x + PEAK_RADIUS); i++) {
            const other = values[j * width + i];
            // Of equal pixels, only the first one is a peak
            if (other > value || (other === value && j * width + i < index)) {
                return false;
            }
        }
    }
    return true;
}

/** Sources by their position, to look up the ones that are close to a position. */
class SourceGrid {
    private readonly cells = new Map<number, DetectedSource[]>();
    private readonly cellSize: number;

    constructor(cellSize: number) {
        this.cellSize = cellSize;
    }

    private static getKey(column: number, row: number) {
        return row * 65536 + column;
    }

    add(source: DetectedSource) {
        const key = SourceGrid.getKey(Math.floor(source.x / this.cellSize), Math.floor(source.y / this.cellSize));
        const cell = this.cells.get(key);
        if (cell) {
            cell.push(source);
        } else {
            this.cells.set(key, [source]);
        }
    }

    /** Whether the condition holds for a source in the cell of the position or in the cells around it. */
    some(x: number, y: number, condition: (source: DetectedSource) => boolean): boolean {
        const column = Math.floor(x / this.cellSize);
        const row = Math.floor(y / this.cellSize);
        for (let j = row - 1; j <= row + 1; j++) {
            for (let i = column - 1; i <= column + 1; i++) {
                if (this.cells.get(SourceGrid.getKey(i, j))?.some(condition)) {
                    return true;
                }
            }
        }
        return false;
    }
}

/** Keeps the strongest detection of each source, and leaves out the ones on the halo and the spikes of a bright source. */
function mergeCandidates(candidates: DetectedSource[], threshold: number): DetectedSource[] {
    candidates.sort((a, b) => b.snr - a.snr);
    const sources: DetectedSource[] = [];
    const nearbySources = new SourceGrid(16);
    const brightSources = new SourceGrid(MAX_HALO_RADIUS);
    for (const candidate of candidates) {
        const {x, y, size, snr} = candidate;
        const isSameSource = (other: DetectedSource) => Math.hypot(x - other.x, y - other.y) <= Math.max(MIN_SEPARATION, 0.8 * size, 0.8 * other.size);
        // The wings of a point spread function fall off as about the third power of the distance
        const isInHalo = (other: DetectedSource) => {
            const distance = Math.hypot(x - other.x, y - other.y);
            return distance <= MAX_HALO_RADIUS && snr < other.snr * (other.size / distance) ** 3;
        };
        if (nearbySources.some(x, y, isSameSource) || brightSources.some(x, y, isInHalo)) {
            continue;
        }
        sources.push(candidate);
        nearbySources.add(candidate);
        if (snr * (size / Math.max(MIN_SEPARATION, 0.8 * size)) ** 3 > threshold) {
            brightSources.add(candidate);
        }
    }
    return sources;
}

/**
 * Finds compact round and elliptical sources in an image.
 *
 * The image is filtered with Gaussians of several widths. The peaks are taken from the differences
 * of neighboring widths, which do not respond to a smooth background. These differences also make
 * dark rings around bright sources, which lead to false peaks between the rings. So a source has to
 * reach the threshold in the difference and also in the Gaussian filter itself. The noise is measured
 * in the filtered images, so that it is also right for noise that is correlated between pixels.
 *
 * @returns The sources, with the highest signal-to-noise ratio first.
 */
export function detectSources(input: SourceDetectionInput): DetectedSource[] {
    const {data, width, height, threshold} = input;
    if (width < 1 || height < 1 || data.length < width * height) {
        return [];
    }

    const images = getFilteredImages(input);
    const candidates: DetectedSource[] = [];
    let backgroundNoise: NoiseMap | undefined;
    for (let i = 0; i < images.length - 1; i++) {
        const image = images[i];
        const wideImage = images[i + 1];
        if (image.width !== wideImage.width) {
            continue;
        }
        const differences: FilteredImage = {...image, values: image.values.map((value, index) => value - wideImage.values[index])};
        const imageNoise = getNoiseMap(image);
        const differenceNoise = getNoiseMap(differences);
        if (!imageNoise || !differenceNoise) {
            continue;
        }
        backgroundNoise ??= imageNoise;

        const binning = image.width === width ? 1 : 2;
        // The binned images follow the full-size ones, with one more image in between
        const size = FILTER_FWHMS[binning === 1 ? i : i - 1];
        for (let y = 0; y < image.height; y++) {
            for (let x = 0; x < image.width; x++) {
                const index = y * image.width + x;
                const difference = differences.values[index];
                if (!(difference > 0) || !isPeak(differences.values, image.width, image.height, x, y)) {
                    continue;
                }
                const snr = Math.min(getSnr(difference, differenceNoise, x, y), getSnr(image.values[index], imageNoise, x, y));
                if (snr >= threshold) {
                    const sourceX = (x + 0.5) * binning - 0.5;
                    const sourceY = (y + 0.5) * binning - 0.5;
                    candidates.push({x: sourceX, y: sourceY, size, snr, peak: getPeakValue(data, width, height, sourceX, sourceY), background: interpolateCells(backgroundNoise.median, backgroundNoise, sourceX, sourceY)});
                }
            }
        }
    }
    return mergeCandidates(candidates, threshold);
}

/** The highest pixel value next to a position. */
function getPeakValue(data: Float32Array, width: number, height: number, x: number, y: number): number {
    let peak = -Infinity;
    for (let j = Math.max(0, Math.floor(y) - 1); j <= Math.min(height - 1, Math.ceil(y) + 1); j++) {
        for (let i = Math.max(0, Math.floor(x) - 1); i <= Math.min(width - 1, Math.ceil(x) + 1); i++) {
            const value = data[j * width + i];
            if (!isBlank(value) && value > peak) {
                peak = value;
            }
        }
    }
    return peak;
}
