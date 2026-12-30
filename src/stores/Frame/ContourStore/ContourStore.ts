import * as CARTACompute from "carta_computation";
import type {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {ContourWebGLService} from "services";
import {type PlaneOfImage} from "services/PlaneFrames";
import {PartAction, progressOfPart, ResultInParts} from "stores/Frame/ResultInParts";
import {GL2, type ProcessedContourSet} from "utilities";

export interface ContourSourceChunk {
    vertices: Float32Array;
    indexOffsets: Int32Array;
}

/** What a store keeps of a chunk. The vertices stay on the GPU, unless there is no WebGL context. */
interface StoredContourChunk {
    indexOffsets: Int32Array;
    numVertices: number;
    numVertexDataElements: number;
    vertices?: Float32Array;
}

/**
 * Rebuilds the source vertices of a chunk from its vertex data, as generateVertexData in
 * carta-drawing of carta-engine lays it out. Each polyline of two or more vertices writes each vertex twice,
 * as four floats that start with x and y, after a half-vertex join when it is not the first polyline
 * and before one when it is not the last. A polyline of fewer than two vertices writes nothing, so
 * its vertices are NaN here.
 *
 * @param vertexData - the vertex data, as uploaded to the GPU.
 * @param indexOffsets - the offset of each polyline in the source vertices, in floats.
 * @param numVertices - the number of source vertices.
 */
export function getContourSourceVertices(vertexData: Float32Array, indexOffsets: Int32Array, numVertices: number): Float32Array {
    const vertices = new Float32Array(numVertices * 2).fill(NaN);
    let offset = 0;
    for (let line = 0; line < indexOffsets.length; line++) {
        const start = indexOffsets[line] / 2;
        const end = line < indexOffsets.length - 1 ? indexOffsets[line + 1] / 2 : numVertices;
        if (end - start < 2) continue;
        if (line > 0) offset += ContourStore.VERTEX_DATA_ELEMENTS / 2;
        for (let vertex = start; vertex < end; vertex++, offset += ContourStore.VERTEX_DATA_ELEMENTS) {
            vertices[vertex * 2] = vertexData[offset];
            vertices[vertex * 2 + 1] = vertexData[offset + 1];
        }
        if (line < indexOffsets.length - 1) offset += ContourStore.VERTEX_DATA_ELEMENTS / 2;
    }
    return vertices;
}

export class ContourStore {
    @observable progress: number = 0;
    @observable numGeneratedVertices: number[] = [];
    @observable vertexCount: number = 0;
    @observable chunkCount: number = 0;

    private readonly parts = new ResultInParts();
    private chunks: StoredContourChunk[] = [];
    private vertexBuffers: WebGLBuffer[] = [];

    private gl: WebGL2RenderingContext | null;
    // Number of vertex data "float" values (normals are actually int16, so both coordinates count as one 32-bit value)
    // Each vertex is repeated twice
    static readonly VERTEX_DATA_ELEMENTS = 8;

    get hasValidData() {
        return this.chunks.length > 0;
    }

    /**
     * Returns the source vertices of each chunk, for an export. They are read back from the GPU,
     * so that they take no memory between exports.
     */
    getExportChunks(): ContourSourceChunk[] {
        return this.chunks.map((chunk, index) => {
            if (chunk.vertices || !this.gl) return {vertices: chunk.vertices ?? new Float32Array(), indexOffsets: chunk.indexOffsets};
            const vertexData = new Float32Array(chunk.numVertexDataElements);
            this.gl.bindBuffer(GL2.ARRAY_BUFFER, this.vertexBuffers[index]);
            this.gl.getBufferSubData(GL2.ARRAY_BUFFER, 0, vertexData);
            return {vertices: getContourSourceVertices(vertexData, chunk.indexOffsets, chunk.numVertices), indexOffsets: chunk.indexOffsets};
        });
    }

    constructor() {
        makeObservable(this);
        this.gl = ContourWebGLService.Instance.gl;
    }

    /** Marks that the backend was asked for new contours. */
    expectNew() {
        this.parts.expectNew();
    }

    /** The progress of the contours of this plane that were asked for last. It is 1 when they are all here, or cannot come. */
    progressFor(plane: PlaneOfImage): number {
        return this.parts.isAnswered(plane) ? this.progress : 0;
    }

    /** Why the contours cannot come */
    get failure(): CARTA.Outcome.$Properties | undefined {
        return this.parts.failure;
    }

    /** Adds a part of the contours. The first part removes the contours that were there, and so does a failure. */
    @action addPart = ({indexOffsets, coordinates}: ProcessedContourSet, part: CARTA.PartOfResult.$Properties, progress: number | null | undefined) => {
        const partAction = this.parts.accept(part);
        if (partAction === PartAction.Skip) {
            return;
        }
        if (partAction !== PartAction.Append) {
            this.clearData();
        }
        this.progress = progressOfPart(part, progress);
        if (partAction !== PartAction.Clear && coordinates) {
            this.addContourData(indexOffsets, coordinates);
        }
    };

    @action private addContourData = (indexOffsets: Int32Array, sourceVertices: Float32Array) => {
        const numVertices = sourceVertices.length / 2;

        if (!numVertices) {
            return;
        }

        if (!this.numGeneratedVertices) {
            this.numGeneratedVertices = [];
        }

        // The WASM view is uploaded synchronously before the next generation call.
        const vertexData = CARTACompute.GenerateVertexData(sourceVertices, indexOffsets);
        this.numGeneratedVertices.push(vertexData.length / (ContourStore.VERTEX_DATA_ELEMENTS / 2));

        const index = this.chunks.length;
        const isOnGpu = this.generateBuffers(index, vertexData);
        // An export reads the vertices back from the GPU. Without WebGL, keep them here instead.
        this.chunks.push({indexOffsets, numVertices, numVertexDataElements: vertexData.length, vertices: isOnGpu ? undefined : sourceVertices});

        this.vertexCount += numVertices;
        this.chunkCount++;
    };

    /** Uploads the vertex data of a chunk, and returns whether it is on the GPU. */
    private generateBuffers(index: number, vertexData: Float32Array): boolean {
        if (!this.vertexBuffers) {
            this.vertexBuffers = [];
        }

        if (!this.gl || this.vertexBuffers.length !== index) {
            console.log(`WebGL buffer index is incorrect!`);
            return false;
        }

        this.vertexBuffers.push(this.gl.createBuffer()!);
        this.gl.bindBuffer(GL2.ARRAY_BUFFER, this.vertexBuffers[index]);
        this.gl.bufferData(GL2.ARRAY_BUFFER, vertexData, GL2.STATIC_DRAW);
        return true;
    }

    @action clearData = () => {
        this.chunks = [];
        this.numGeneratedVertices = [];
        this.vertexCount = 0;
        this.chunkCount = 0;

        if (this.gl && this.vertexBuffers) {
            const numBuffers = this.vertexBuffers.length;
            for (let i = 0; i < numBuffers; i++) {
                this.gl.deleteBuffer(this.vertexBuffers[i]);
            }
            this.vertexBuffers = [];
        }
    };

    bindBuffer(index: number) {
        if (!this.vertexBuffers || index >= this.vertexBuffers.length) {
            console.log(`WebGL buffer missing`);
        } else if (this.gl) {
            this.gl.bindBuffer(GL2.ARRAY_BUFFER, this.vertexBuffers[index]);
        }
    }
}
