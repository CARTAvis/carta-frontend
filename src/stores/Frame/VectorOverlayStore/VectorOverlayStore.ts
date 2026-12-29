import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {TILE_SIZE, VectorOverlayWebGLService} from "services";
import {type PlaneOfImage} from "services/PlaneFrames";
import {type FrameStore} from "stores/Frame";
import {PartAction, progressOfPart, ResultInParts} from "stores/Frame/ResultInParts";
import {createTextureFromArray, equalIfBothFinite} from "utilities";

export interface VectorOverlayTile {
    texture: WebGLTexture | null;
    numVertices: number;
    vertexData?: Float32Array;
    sourceIntensityData?: Float32Array;
    sourceAngleData?: Float32Array;
    sourceWidth?: number;
    sourceHeight?: number;
    sourceMip?: number;
    sourceX?: number;
    sourceY?: number;
}

function getVectorTileOffset(mip: number, tileX: number, tileY: number) {
    return {
        x: mip * (tileX * TILE_SIZE + 0.5) - 0.5,
        y: mip * (tileY * TILE_SIZE + 0.5) - 0.5
    };
}

export class VectorOverlayStore {
    /** From 0 to 1, or -1 before the first vectors. Without a first value, MobX would not see its changes. */
    @observable progress: number = -1;
    @observable tiles: VectorOverlayTile[] = [];
    @observable intensityMin: number | undefined = undefined;
    @observable intensityMax: number | undefined = undefined;

    private readonly gl: WebGL2RenderingContext | null;
    private readonly frame: FrameStore;
    private readonly parts = new ResultInParts();
    /** Whether an export can read the vertices back from the float textures, so that they need no copy on the CPU. */
    private readonly canReadTextures: boolean;

    constructor(frame: FrameStore) {
        makeObservable(this);
        this.gl = VectorOverlayWebGLService.Instance.gl;
        this.frame = frame;
        this.canReadTextures = Boolean(this.gl?.getExtension("EXT_color_buffer_float"));
    }

    /** Marks that the backend was asked for new vectors. */
    expectNew() {
        this.parts.expectNew();
    }

    /** The progress of the vectors of this plane that were asked for last. It is 1 when they are all here, or cannot come. */
    progressFor(plane: PlaneOfImage): number {
        return this.parts.isAnswered(plane) ? this.progress : 0;
    }

    /** Why the vectors cannot come */
    get failure(): CARTA.Outcome.$Properties | undefined {
        return this.parts.failure;
    }

    @computed get isComplete() {
        return this.progress >= 1.0;
    }

    getExportVertexData = (tile: VectorOverlayTile): Float32Array => {
        if (tile.vertexData) return tile.vertexData;
        if (!tile.sourceIntensityData && tile.texture) return this.readTextureVertexData(tile.texture, tile.numVertices);
        const {sourceIntensityData, sourceAngleData, sourceWidth, sourceHeight, sourceMip = 1, sourceX = 0, sourceY = 0} = tile;
        if (!sourceIntensityData || !sourceAngleData || sourceWidth === undefined || sourceHeight === undefined) return new Float32Array();

        const vertexData = new Float32Array(tile.numVertices * 4);
        const {x: offsetX, y: offsetY} = getVectorTileOffset(sourceMip, sourceX, sourceY);
        let numVertices = 0;
        for (let y = 0; y < sourceHeight; y++) {
            for (let x = 0; x < sourceWidth; x++) {
                const index = x + sourceWidth * y;
                const intensity = sourceIntensityData[index];
                const angle = sourceAngleData[index];
                if (!isFinite(intensity) || !isFinite(angle)) continue;
                const offset = numVertices++ * 4;
                vertexData[offset] = x * sourceMip + offsetX;
                vertexData[offset + 1] = y * sourceMip + offsetY;
                vertexData[offset + 2] = intensity;
                vertexData[offset + 3] = angle;
            }
        }
        return vertexData;
    };

    /** Reads the interleaved vertices of a tile back from its texture, laid out as createTextureFromArray lays them out. */
    private readTextureVertexData(texture: WebGLTexture, numVertices: number): Float32Array {
        const gl = this.gl;
        if (!gl || !numVertices) return new Float32Array();
        const width = Math.ceil(Math.sqrt(numVertices));
        const height = Math.ceil(numVertices / width);
        const vertexData = new Float32Array(width * height * 4);
        const previousFramebuffer = gl.getParameter(gl.FRAMEBUFFER_BINDING);
        const framebuffer = gl.createFramebuffer();
        try {
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
            // Fail the export, which shows a message, rather than leave out the vectors.
            if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
                throw new Error("Could not read the vector overlay back from the GPU.");
            }
            gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, vertexData);
        } finally {
            gl.bindFramebuffer(gl.FRAMEBUFFER, previousFramebuffer);
            gl.deleteFramebuffer(framebuffer);
        }
        return vertexData.subarray(0, numVertices * 4);
    }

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

    /** Adds a part of the vectors. The first part removes the vectors that were there, and so does a failure. */
    @action addPart = ({intensityTiles, angleTiles, part, progress}: CARTA.VectorOverlayTileData.$Properties) => {
        const partAction = this.parts.accept(part ?? {});
        if (partAction === PartAction.Skip) {
            return;
        }
        if (partAction !== PartAction.Append) {
            this.clearData();
        }
        this.progress = progressOfPart(part ?? {}, progress);
        if (partAction !== PartAction.Clear) {
            this.addData(intensityTiles ?? [], angleTiles ?? []);
        }
    };

    @action private addData = (intensityTiles: CARTA.TileData.$Properties[], angleTiles: CARTA.TileData.$Properties[]) => {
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
                intensityData = new Float32Array(tileWidth * tileHeight);
            }
            if (angleTile?.imageData?.length) {
                angleData = new Float32Array(angleTile.imageData.buffer.slice(angleTile.imageData.byteOffset, angleTile.imageData.byteOffset + angleTile.imageData.byteLength));
            } else {
                angleData = new Float32Array(tileWidth * tileHeight);
            }

            let vertexData = new Float32Array(tileWidth * tileHeight * 4);
            let numVertices = 0;
            // Vertex offsets: Tile offset + half of the block averaging size, and move to middle of the pixel;
            const {x: offsetX, y: offsetY} = getVectorTileOffset(tileMip ?? 1, tileX ?? 0, tileY ?? 0);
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
            if (numVertices * 4 < vertexData.length) vertexData = vertexData.slice(0, numVertices * 4);
            const texture = this.gl ? createTextureFromArray(this.gl, vertexData, WebGLRenderingContext.TEXTURE0, 4) : null;
            if (!this.tiles) {
                this.tiles = [];
            }
            // An export reads the vertices back from the texture. Without that, keep a copy here.
            if (texture && this.canReadTextures) {
                this.tiles.push({texture, numVertices});
                continue;
            }
            // Dense tiles cost half as much to retain as the interleaved export vertices.
            const isRetainingSource = numVertices * 4 > intensityData.length + angleData.length;
            this.tiles.push({
                texture,
                numVertices,
                vertexData: isRetainingSource ? undefined : vertexData,
                sourceIntensityData: isRetainingSource ? intensityData : undefined,
                sourceAngleData: isRetainingSource ? angleData : undefined,
                sourceWidth: isRetainingSource ? tileWidth : undefined,
                sourceHeight: isRetainingSource ? tileHeight : undefined,
                sourceMip: isRetainingSource ? (tileMip ?? 1) : undefined,
                sourceX: isRetainingSource ? (tileX ?? 0) : undefined,
                sourceY: isRetainingSource ? (tileY ?? 0) : undefined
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
