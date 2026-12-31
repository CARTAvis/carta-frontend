import type {PhotometrySample} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {TimeSeriesStore} from "stores/TimeSeriesStore/TimeSeriesStore";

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

    /** The source is also measured in a single image, but that is no curve. */
    private get hasTimes(): boolean {
        return TimeSeriesStore.Instance.measurableElements.length > 0;
    }

    get samples(): PhotometrySample[] {
        return this.hasTimes ? this.source.samples : [];
    }

    /** Why there is no curve, for the user */
    get error(): string | undefined {
        return this.hasTimes ? this.source.error : "Open an image with a time axis, or add images to the time series in the Animator.";
    }

    /** Stops what is calculated from the measurement. */
    cancel() {
        this.fit.cancel();
        this.periods.cancel();
    }
}
