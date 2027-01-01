import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {VectorOverlayWebGLService} from "services";
import {type FrameStore} from "stores/Frame";
import {createTextureFromArray, equalIfBothFinite} from "utilities";

export interface VectorOverlayTile {
    texture: WebGLTexture | null;
    numVertices: number;
}

export class VectorOverlayStore {
    @observable progress: number;
    @observable tiles: VectorOverlayTile[] = [];
    @observable intensityMin: number | undefined = undefined;
    @observable intensityMax: number | undefined = undefined;

    /** Whether the overlay was asked for, and none of its data has come yet. `progress` is then that of the overlay before, if any. */
    @observable isAwaitingData: boolean = false;
    /** The request that the backend has, or an empty string after the overlay is cleared. */
    private request: string = "";
    private readonly gl: WebGL2RenderingContext | null;
    private readonly frame: FrameStore;

    constructor(frame: FrameStore) {
        makeObservable(this);
        this.gl = VectorOverlayWebGLService.Instance.gl;
        this.frame = frame;
    }

    @computed get isComplete() {
        return this.progress >= 1.0;
    }

    /** Whether data of the overlay is still to come. */
    @computed get isLoading(): boolean {
        return this.isAwaitingData || (this.progress >= 0 && this.progress < 1);
    }

    /** Marks the overlay as asked for. The backend can send no data for a request that is the same as the one it has. */
    @action setRequested = (parameters: CARTA.SetVectorOverlayParameters.$Properties) => {
        const request = JSON.stringify(parameters);
        if (request !== this.request) {
            this.request = request;
            this.isAwaitingData = true;
        }
    };

    /** Stops waiting for data that the backend cannot send. Data that comes later still counts. */
    @action stopLoading = () => {
        this.isAwaitingData = false;
        this.progress = this.isComplete ? 1 : NaN;
    };

    /** Forgets the request, when the overlay is cleared. */
    @action clearRequest = () => {
        this.request = "";
        this.isAwaitingData = false;
    };

    /** Marks that data of the overlay came. The backend answers a cleared overlay with empty data without sources, which can come after a new request. */
    @action setDataReceived = ({stokesIntensity, stokesAngle}: CARTA.VectorOverlayTileData.$Properties) => {
        if (!(Number(stokesIntensity) < 0 && Number(stokesAngle) < 0)) {
            this.isAwaitingData = false;
        }
    };

    /**
     * The intensity range that maps intensities to line lengths. A limit that the user set wins. A limit
     * that the user left empty follows the streamed data, so it changes when new data arrives.
     */
    @computed get intensityRange(): {min: number | undefined; max: number | undefined} {
        const config = this.frame.vectorOverlayConfig;
        return {
            min: Number.isFinite(config.intensityMin) ? config.intensityMin : this.intensityMin,
            max: Number.isFinite(config.intensityMax) ? config.intensityMax : this.intensityMax
        };
    }

    @action clearData = () => {
        if (this.gl && this.tiles) {
            for (const tile of this.tiles) {
                if (tile.texture) {
                    this.gl.deleteTexture(tile.texture);
                    tile.texture = null;
                }
            }
        }
        this.tiles = [];
        this.intensityMin = undefined;
        this.intensityMax = undefined;
    };

    @action setData = (intensityTiles: CARTA.TileData.$Properties[], angleTiles: CARTA.TileData.$Properties[], progress: number) => {
        this.clearData();
        this.addData(intensityTiles, angleTiles, progress);
    };

    @action addData = (intensityTiles: CARTA.TileData.$Properties[], angleTiles: CARTA.TileData.$Properties[], progress: number) => {
        this.progress = progress;

        let localMin = Number.MAX_VALUE;
        let localMax = -Number.MAX_VALUE;

        const numTiles = Math.max(intensityTiles.length, angleTiles.length);

        for (let i = 0; i < numTiles; i++) {
            let intensityTile: CARTA.TileData.$Properties | null = intensityTiles?.[i];
            let angleTile: CARTA.TileData.$Properties | null = angleTiles?.[i];
            if (!intensityTile?.imageData?.length) {
                intensityTile = null;
            }
            if (!angleTile?.imageData?.length) {
                angleTile = null;
            }

            // Skip sets where both tiles are empty
            if (!intensityTile && !angleTile) {
                continue;
            }

            // Skip sets with mismatching dimensions or coordinates
            if (!equalIfBothFinite(intensityTile?.width ?? undefined, angleTile?.width ?? undefined) || !equalIfBothFinite(intensityTile?.height ?? undefined, angleTile?.height ?? undefined)) {
                continue;
            }
            if (
                !equalIfBothFinite(intensityTile?.mip ?? undefined, angleTile?.mip ?? undefined) ||
                !equalIfBothFinite(intensityTile?.x ?? undefined, angleTile?.x ?? undefined) ||
                !equalIfBothFinite(intensityTile?.y ?? undefined, angleTile?.y ?? undefined)
            ) {
                continue;
            }

            const tileWidth = Math.max(intensityTile?.width ?? 0, angleTile?.width ?? 0);
            const tileHeight = Math.max(intensityTile?.height ?? 0, angleTile?.height ?? 0);
            const tileMip = intensityTile?.mip ?? angleTile?.mip;
            const tileX = intensityTile?.x ?? angleTile?.x;
            const tileY = intensityTile?.y ?? angleTile?.y;

            // TODO: support compressed data and offload this to webassembly and a web worker
            let intensityData: Float32Array;
            let angleData: Float32Array;
            if (intensityTile?.imageData) {
                intensityData = new Float32Array(intensityTile.imageData.buffer.slice(intensityTile.imageData.byteOffset, intensityTile.imageData.byteOffset + intensityTile.imageData.byteLength));
            } else {
                intensityData = new Float32Array(tileWidth * tileHeight * 4);
            }
            if (angleTile?.imageData?.length) {
                angleData = new Float32Array(angleTile.imageData.buffer.slice(angleTile.imageData.byteOffset, angleTile.imageData.byteOffset + angleTile.imageData.byteLength));
            } else {
                angleData = new Float32Array(tileWidth * tileHeight * 4);
            }

            let vertexData = new Float32Array(tileWidth * tileHeight * 4);
            let numVertices = 0;
            // Vertex offsets: Tile offset + half of the block averaging size, and move to middle of the pixel;
            const offsetX = (tileMip ?? 1) * ((tileX ?? 0) * 256 + 0.5) - 0.5;
            const offsetY = (tileMip ?? 1) * ((tileY ?? 0) * 256 + 0.5) - 0.5;
            for (let j = 0; j < tileHeight; j++) {
                for (let i = 0; i < tileWidth; i++) {
                    const index = i + tileWidth * j;
                    const intensity = intensityData[index];
                    const angle = angleData[index];
                    if (isFinite(intensity) && isFinite(angle)) {
                        vertexData[numVertices * 4] = i * (tileMip ?? 1) + offsetX;
                        vertexData[numVertices * 4 + 1] = j * (tileMip ?? 1) + offsetY;
                        vertexData[numVertices * 4 + 2] = intensity;
                        vertexData[numVertices * 4 + 3] = angle;
                        numVertices++;
                        localMin = Math.min(localMin, intensity);
                        localMax = Math.max(localMax, intensity);
                    }
                }
            }
            // Resize vertex data before creating a texture
            vertexData = new Float32Array(vertexData.buffer, 0, numVertices * 4);
            const texture = this.gl ? createTextureFromArray(this.gl, vertexData, WebGLRenderingContext.TEXTURE0, 4) : null;
            if (!this.tiles) {
                this.tiles = [];
            }
            this.tiles.push({
                texture,
                numVertices
            });
        }

        // Data without vectors, such as when the threshold removes every pixel, leaves the range as it was.
        if (localMin > localMax) {
            return;
        }
        this.intensityMin = isFinite(this.intensityMin ?? NaN) ? Math.min(this.intensityMin!, localMin) : localMin;
        this.intensityMax = isFinite(this.intensityMax ?? NaN) ? Math.max(this.intensityMax!, localMax) : localMax;
    };
}
