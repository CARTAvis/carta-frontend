import type {FrameView, Point2D} from "models";

import {TILE_SIZE, TileService} from "services";
import type {DetectedSource, SourceDetectionInput} from "utilities/source_detection/source_detection";
import {GetRequiredTiles, LayerToMip} from "utilities/tiling/tiling";

/** The width of the border around the view that is also searched, in pixels of the tiles. Sources at the edge of the view need the pixels around them. */
const VIEW_MARGIN = 16;

export interface SourceDetectionRequest {
    fileId: number;
    channel: number;
    stokes: number;
    /** The part of the image to search, in image coordinates. */
    view: FrameView;
    imageSize: Point2D;
    /** The lowest signal-to-noise ratio of a source. */
    threshold: number;
}

/** Finds compact sources in the raster tiles that the image viewer shows, on a background thread. */
export class SourceDetectionService {
    private static staticInstance: SourceDetectionService;

    public static get Instance() {
        if (!SourceDetectionService.staticInstance) {
            SourceDetectionService.staticInstance = new SourceDetectionService();
        }
        return SourceDetectionService.staticInstance;
    }

    private worker: Worker | undefined;

    /**
     * Finds the sources in a part of an image. Only one search can run at a time.
     *
     * @returns The sources in image coordinates, or null if some of the tiles have not arrived yet.
     */
    public detect = async ({fileId, channel, stokes, view, imageSize, threshold}: SourceDetectionRequest): Promise<DetectedSource[] | null> => {
        const tileSize = {x: TILE_SIZE, y: TILE_SIZE};
        const tiles = GetRequiredTiles(view, imageSize, tileSize);
        if (!tiles.length) {
            return [];
        }
        const tileData = await TileService.Instance.getTileData(tiles, fileId, channel, stokes);
        if (!tileData) {
            return null;
        }

        // The view can ask for a lower resolution than the lowest one that the image has
        const mip = LayerToMip(tiles[0].layer, imageSize, tileSize);
        const getRange = (min: number, max: number, tileIndexes: number[], length: number) => {
            const start = Math.max(Math.min(...tileIndexes) * TILE_SIZE, Math.floor((min + 0.5) / mip) - VIEW_MARGIN);
            const end = Math.min((Math.max(...tileIndexes) + 1) * TILE_SIZE, Math.ceil(length / mip), Math.ceil((max + 0.5) / mip) + VIEW_MARGIN);
            return {start, length: Math.max(0, end - start)};
        };
        const columns = getRange(
            view.xMin,
            view.xMax,
            tiles.map(tile => tile.x),
            imageSize.x
        );
        const rows = getRange(
            view.yMin,
            view.yMax,
            tiles.map(tile => tile.y),
            imageSize.y
        );

        const data = new Float32Array(columns.length * rows.length).fill(NaN);
        tileData.forEach((tile, i) => {
            const offsetX = tiles[i].x * TILE_SIZE - columns.start;
            const offsetY = tiles[i].y * TILE_SIZE - rows.start;
            const firstColumn = Math.max(0, -offsetX);
            const lastColumn = Math.min(tile.width, columns.length - offsetX);
            if (firstColumn >= lastColumn) {
                return;
            }
            for (let y = Math.max(0, -offsetY); y < Math.min(tile.height, rows.length - offsetY); y++) {
                data.set(tile.data.subarray(y * tile.width + firstColumn, y * tile.width + lastColumn), (y + offsetY) * columns.length + firstColumn + offsetX);
            }
        });

        const sources = await this.runWorker({data, width: columns.length, height: rows.length, threshold});
        return sources.map(source => ({
            ...source,
            x: (source.x + columns.start + 0.5) * mip - 0.5,
            y: (source.y + rows.start + 0.5) * mip - 0.5,
            size: source.size * mip
        }));
    };

    private runWorker(input: SourceDetectionInput): Promise<DetectedSource[]> {
        this.worker ??= new Worker(new URL("./SourceDetection.worker.ts", import.meta.url));
        const worker = this.worker;
        return new Promise((resolve, reject) => {
            worker.onmessage = (event: MessageEvent<DetectedSource[]>) => resolve(event.data);
            worker.onerror = event => {
                worker.terminate();
                this.worker = undefined;
                reject(new Error(event.message || "The source detection worker failed"));
            };
            worker.postMessage(input, [input.data.buffer]);
        });
    }
}
