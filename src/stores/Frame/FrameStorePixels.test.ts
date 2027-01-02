import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {type TileCoordinate} from "models";
import {TILE_SIZE, TileService} from "services";
import {AppStore, type FrameInfo, FrameStore} from "stores";
import {LayerToMip} from "utilities";

const WIDTH = 1000;
const HEIGHT = 600;
const IMAGE_SIZE = {x: WIDTH, y: HEIGHT};
/** Each pixel of the image has its index as its value, and the first one is blank. */
const GetPixelValue = (x: number, y: number) => (x === 0 && y === 0 ? NaN : y * WIDTH + x);

const CreateFrame = (unit?: string) =>
    new FrameStore({
        fileId: 5,
        directory: "",
        hdu: "",
        fileInfo: {},
        fileInfoExtended: {width: WIDTH, height: HEIGHT, depth: 1, stokes: 1, dimensions: 2, axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 0, depth: 0}, headerEntries: unit ? [{name: "BUNIT", value: unit}] : []},
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable: [],
        lelExpr: false,
        generated: false
    } as unknown as FrameInfo);

/** The tiles as the backend makes them, with the first pixel of each block instead of the average */
const ReadTiles = async (tiles: TileCoordinate[]) =>
    tiles.map(coordinate => {
        const mip = LayerToMip(coordinate.layer, IMAGE_SIZE, {x: TILE_SIZE, y: TILE_SIZE});
        const [left, bottom] = [coordinate.x * TILE_SIZE, coordinate.y * TILE_SIZE];
        const width = Math.min(TILE_SIZE, Math.ceil(WIDTH / mip) - left);
        const height = Math.min(TILE_SIZE, Math.ceil(HEIGHT / mip) - bottom);
        const data = Float32Array.from({length: width * height}, (_, i) => {
            const value = GetPixelValue((left + (i % width)) * mip, (bottom + Math.floor(i / width)) * mip);
            return isNaN(value) ? -3.4028234663852886e38 : value;
        });
        return {coordinate, width, height, data};
    });

describe("FrameStore.getPixels", () => {
    beforeEach(() => {
        rs.spyOn(TileService.Instance, "readTiles").mockImplementation(ReadTiles);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        ["across tiles", {xMin: 250, xMax: 270, yMin: 500, yMax: 520, mip: 1}],
        ["with averaging", {xMin: 401, xMax: 900, yMin: 33, yMax: 599, mip: 2}],
        ["up to the edge of the image", {xMin: -50, xMax: 5000, yMin: -50, yMax: 5000, mip: 4}]
    ])("gives each pixel its value and position %s", async (_, view) => {
        const {data, width, height, x, y, mip} = await CreateFrame().getPixels(view);

        expect(mip).toBe(view.mip);
        expect(data).toHaveLength(width * height);
        for (let i = 0; i < data.length; i++) {
            // The position is the centre of a block, and the value is from its first pixel
            const firstX = x + (i % width) * mip - (mip - 1) / 2;
            const firstY = y + Math.floor(i / width) * mip - (mip - 1) / 2;
            if (!Object.is(data[i], GetPixelValue(firstX, firstY))) {
                throw new Error(`Pixel ${i} is ${data[i]} and not ${GetPixelValue(firstX, firstY)}`);
            }
        }
        expect(x - mip / 2).toBeLessThanOrEqual(Math.max(-0.5, view.xMin));
        expect(x + (width - 0.5) * mip).toBeGreaterThanOrEqual(Math.min(WIDTH - 0.5, view.xMax));
        expect(y - mip / 2).toBeLessThanOrEqual(Math.max(-0.5, view.yMin));
        expect(y + (height - 0.5) * mip).toBeGreaterThanOrEqual(Math.min(HEIGHT - 0.5, view.yMax));
    });

    test("waits for a channel that was just set", async () => {
        const frame = CreateFrame();
        // As for an image on screen
        rs.spyOn(AppStore.Instance, "updateChannelOfHiddenFrame").mockImplementation(rs.fn());
        runInAction(() => (frame.requiredChannel = 3));
        const pixels = frame.getPixels({xMin: 0, xMax: 10, yMin: 0, yMax: 10, mip: 1});
        await Promise.resolve();
        expect(TileService.Instance.readTiles).not.toHaveBeenCalled();

        runInAction(() => (frame.channel = 3));
        expect((await pixels).channel).toBe(3);
    });

    test.each([
        ["changes to another channel", (frame: FrameStore) => (frame.requiredChannel = 1)],
        ["is closed", (frame: FrameStore) => (frame.isDisposed = true)]
    ])("fails when the image %s while its tiles are decompressed", async (_, change) => {
        const frame = CreateFrame();
        rs.spyOn(TileService.Instance, "readTiles").mockImplementation(async tiles => {
            runInAction(() => void change(frame));
            return ReadTiles(tiles);
        });
        await expect(frame.getPixels({xMin: 0, xMax: 10, yMin: 0, yMax: 10, mip: 1})).rejects.toThrow("The image");
    });

    test("sends the channel of an image that is not on screen", async () => {
        const frame = CreateFrame();
        rs.spyOn(TileService.Instance, "updateHiddenFileChannels").mockImplementation(rs.fn());
        runInAction(() => (frame.requiredChannel = 3));
        expect((await frame.getPixels({xMin: 0, xMax: 10, yMin: 0, yMax: 10, mip: 1})).channel).toBe(3);
        expect(TileService.Instance.updateHiddenFileChannels).toHaveBeenCalledWith(5, 3, 0);
    });

    test("asks for the precision that velocities are shown with", async () => {
        await CreateFrame("km/s").getPixels({xMin: 0, xMax: 10, yMin: 0, yMax: 10, mip: 1});
        expect(rs.mocked(TileService.Instance.readTiles).mock.calls[0][4]).toBe(32);
    });

    test.each([
        ["outside the image", {xMin: 2000, xMax: 2010, yMin: 0, yMax: 10, mip: 1}],
        ["that is not a power of 2", {xMin: 0, xMax: 10, yMin: 0, yMax: 10, mip: 3}]
    ])("refuses a view %s", async (_, view) => {
        await expect(CreateFrame().getPixels(view)).rejects.toThrow();
        expect(TileService.Instance.readTiles).not.toHaveBeenCalled();
    });
});
