import type * as AST from "ast_wrapper";

import {CatalogStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {ControlMap} from "./ControlMap";

export class CatalogControlMap extends ControlMap {
    private isBoundaryUpdated: boolean;

    constructor(src: FrameStore, dst: FrameStore, astTransform: AST.FrameSet | null, width: number, height: number) {
        super(src, dst, astTransform, width, height, false);
        this.minPoint = {x: Number.MAX_VALUE, y: Number.MAX_VALUE};
        this.maxPoint = {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE};
        this.isBoundaryUpdated = false;
    }

    updateCatalogBoundary = () => {
        const catalogStore = CatalogStore.Instance;
        const srcMinMax = catalogStore.getFrameMinMaxPoints(this.source.frameInfo.fileId);
        const dstMinMax = catalogStore.getFrameMinMaxPoints(this.destination.frameInfo.fileId);
        const minX = srcMinMax.minX < dstMinMax.minX ? srcMinMax.minX : dstMinMax.minX;
        const minY = srcMinMax.minY < dstMinMax.minY ? srcMinMax.minY : dstMinMax.minY;
        const maxX = srcMinMax.maxX > dstMinMax.maxX ? srcMinMax.maxX : dstMinMax.maxX;
        const maxY = srcMinMax.maxY > dstMinMax.maxY ? srcMinMax.maxY : dstMinMax.maxY;
        if (this.minPoint.x > minX || this.minPoint.y > minY || this.maxPoint.x < maxX || this.maxPoint.y < maxY) {
            this.setMinMaxPoint(minX, minY, maxX, maxY);
            this.isBoundaryUpdated = true;
            this.setGrid();
        }
    };

    getTextureX = (gl: WebGL2RenderingContext) => {
        if (gl !== this.gl || !this.texture || this.isBoundaryUpdated) {
            this.isBoundaryUpdated = false;
            // Context has changed, texture needs to be regenerated
            this.createTexture(gl);
        }
        return this.texture;
    };
}
