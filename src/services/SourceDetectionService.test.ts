import type {TileCoordinate} from "models";

import {detectSources, type SourceDetectionInput} from "utilities/source_detection/source_detection";

const GetTileData = rs.fn();

rs.mock("services", () => ({TILE_SIZE: 256, TileService: {Instance: {getTileData: (...args: unknown[]) => GetTileData(...args)}}}));

import {SourceDetectionService} from "./SourceDetectionService";

/** Runs the detection directly in place of on a background thread. */
class WorkerMock {
    onmessage: (event: {data: unknown}) => void;
    static lastInput: SourceDetectionInput;
    postMessage(input: SourceDetectionInput) {
        WorkerMock.lastInput = input;
        this.onmessage({data: detectSources(input)});
    }
}

const IMAGE_SIZE = {x: 1000, y: 700};

/** Makes tiles of an image that is binned by the given factor. It has a source at the given position of the full image. */
function createTiles(tiles: TileCoordinate[], mip: number, source: {x: number; y: number}) {
    return tiles.map(tile => {
        const width = Math.min(256, Math.ceil(IMAGE_SIZE.x / mip) - tile.x * 256);
        const height = Math.min(256, Math.ceil(IMAGE_SIZE.y / mip) - tile.y * 256);
        const data = new Float32Array(width * height).map((_, i) => {
            const x = ((i % width) + tile.x * 256 + 0.5) * mip - 0.5;
            const y = (Math.floor(i / width) + tile.y * 256 + 0.5) * mip - 0.5;
            const noise = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
            return noise - Math.floor(noise) + 50 * Math.exp((-4 * Math.LN2 * ((x - source.x) ** 2 + (y - source.y) ** 2)) / (3 * mip) ** 2);
        });
        return {data, width, height};
    });
}

describe("SourceDetectionService", () => {
    const service = SourceDetectionService.Instance;
    const request = {fileId: 1, channel: 2, stokes: 0, imageSize: IMAGE_SIZE, threshold: 8};

    beforeEach(() => {
        rs.stubGlobal("Worker", WorkerMock);
    });

    afterEach(() => {
        rs.unstubAllGlobals();
    });

    test.each([1, 2])("puts the tiles together and returns image coordinates with a binning of %s", async mip => {
        // The source is on the border of two tiles
        const source = {x: 256 * mip - 0.5, y: 300.5};
        GetTileData.mockImplementation(async (tiles: TileCoordinate[]) => createTiles(tiles, mip, source));
        const sources = await service.detect({...request, view: {xMin: 100, xMax: 700, yMin: 80, yMax: 600, mip}});
        expect(sources).toHaveLength(1);
        expect(Math.abs((sources?.[0].x ?? NaN) - source.x)).toBeLessThanOrEqual(mip);
        expect(Math.abs((sources?.[0].y ?? NaN) - source.y)).toBeLessThanOrEqual(mip);
        expect(GetTileData.mock.calls[0].slice(1)).toEqual([1, 2, 0]);
        // Only the view and its margin are searched, and each pixel has a value
        expect(WorkerMock.lastInput.width).toBeLessThanOrEqual(Math.ceil(600 / mip) + 34);
        expect(WorkerMock.lastInput.data.some(isNaN)).toBe(false);
    });

    test("returns null if the tiles have not arrived", async () => {
        GetTileData.mockResolvedValue(null);
        expect(await service.detect({...request, view: {xMin: 100, xMax: 700, yMin: 80, yMax: 600, mip: 1}})).toBeNull();
    });

    test("returns no sources if the image is out of view", async () => {
        expect(await service.detect({...request, view: {xMin: 2000, xMax: 1500, yMin: 80, yMax: 600, mip: 1}})).toEqual([]);
        expect(GetTileData).not.toHaveBeenCalled();
    });
});
