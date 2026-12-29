import * as CARTACompute from "carta_computation";
import type {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {ContourWebGLService} from "services";
import {type PlaneOfImage} from "services/PlaneFrames";
import {PartAction, progressOfPart, ResultInParts} from "stores/Frame/ResultInParts";
import {GL2, type ProcessedContourSet} from "utilities";

export class ContourStore {
    @observable progress: number = 0;
    @observable numGeneratedVertices: number[] = [];
    @observable vertexCount: number = 0;
    @observable chunkCount: number = 0;

    private readonly parts = new ResultInParts();
    private indexOffsets: Int32Array[] = [];
    private vertexData: (Float32Array | null)[] = [];
    private vertexBuffers: WebGLBuffer[] = [];

    private gl: WebGL2RenderingContext | null;
    // Number of vertex data "float" values (normals are actually int16, so both coordinates count as one 32-bit value)
    // Each vertex is repeated twice
    private static vertexDataElements = 8;

    get hasValidData() {
        if (!this.vertexData) {
            return false;
        }

        return this.vertexData.length > 0;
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

        if (!this.vertexData) {
            this.vertexData = [];
        }
        if (!this.indexOffsets) {
            this.indexOffsets = [];
        }
        if (!this.numGeneratedVertices) {
            this.numGeneratedVertices = [];
        }

        const vertexData = CARTACompute.GenerateVertexData(sourceVertices, indexOffsets);
        this.vertexData.push(vertexData);
        this.indexOffsets.push(indexOffsets);
        this.numGeneratedVertices.push(vertexData.length / (ContourStore.vertexDataElements / 2));

        const index = this.vertexData.length - 1;
        this.generateBuffers(index);

        this.vertexCount += numVertices;
        this.chunkCount++;
    };

    private generateBuffers(index: number) {
        if (!this.vertexBuffers) {
            this.vertexBuffers = [];
        }

        if (!this.gl || this.vertexBuffers.length !== index) {
            console.log(`WebGL buffer index is incorrect!`);
            return;
        }

        // TODO: handle buffer cleanup when no longer needed
        if (this.gl) {
            this.vertexBuffers.push(this.gl.createBuffer()!);
            this.gl.bindBuffer(GL2.ARRAY_BUFFER, this.vertexBuffers[index]);
            this.gl.bufferData(GL2.ARRAY_BUFFER, this.vertexData[index], GL2.STATIC_DRAW);
        }

        // Clear CPU memory after copying to GPU
        this.vertexData[index] = null;
    }

    @action clearData = () => {
        this.indexOffsets = [];
        this.vertexData = [];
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
