import type {PhotometrySource} from "stores/Photometry/PhotometrySource";

import {CurveFit} from "./CurveFit";
import {PeriodSearch} from "./PeriodSearch";

/** How the brightness of a source changes in time, with what a widget calculates from it */
export class LightCurve {
    readonly fit = new CurveFit();
    readonly periods = new PeriodSearch();

    constructor(readonly source: PhotometrySource) {}

    /** The number of the source */
    get id(): number {
        return this.source.id;
    }

    get color(): string {
        return this.source.color;
    }

    get name(): string {
        return this.source.name;
    }

    /** Stops what is calculated from the measurement. */
    cancel() {
        this.fit.cancel();
        this.periods.cancel();
    }
}
