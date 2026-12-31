export type {CurveFitAnswer, CurveFitRequest, CurveFitResult, CurveModel, FittedNumber, TogetherRequest} from "./curve_fit";
export {curveValues, NUMBERS_PER_TIME, REFERENCE_GHZ, resultOfBand} from "./curve_fit";
export type {Dip, FrequencyGrid, PeakMeaning, PeriodAnswer, PeriodMethod, PeriodPeak, PeriodRequest, PeriodResult} from "./curve_periods";
export {frequencyGridOf} from "./curve_periods";
export {onReady} from "./module";

/** Starts a worker that analyses light curves. It answers in the order of the messages. */
export function startAnalysisWorker(): Worker {
    return new Worker(new URL("./analysisWorker.ts", import.meta.url));
}
