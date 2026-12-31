import type {CurveFitAnswer, CurveFitResult, CurveModel} from "analysis_wrapper";
import {action, makeObservable, observable, runInAction} from "mobx";
import type {WorkspaceLightCurveFit} from "models";

import {AnalysisQueue} from "./AnalysisQueue";
import {MAX_DEGREE, MIN_DEGREE, MODELS} from "./fitText";

/** The value of a parameter before a fit. Undefined for an automatic one */
interface Start {
    value?: number;
    isFixed: boolean;
}

interface BandStarts {
    /** The time that the parameters count from */
    reference?: number;
    /** The values do not count for a curve in another unit. */
    unit: string;
    parameters: Start[];
}

/** What a band of a curve gives to a fit. The same object means the same points. */
export interface FitInput {
    measured: Float64Array;
    unit: string;
    /** The places of the points on the time axis of the curve */
    indices: number[];
    /** How many times are in the plot, also those outside of the view */
    total: number;
}

interface Outcome {
    input: FitInput;
    starts: BandStarts | undefined;
    /** Undefined while the fit runs, and after it was stopped */
    answer?: CurveFitAnswer;
    isStopped?: boolean;
    error?: string;
}

let fitCount = 0;

/** The model of a curve. Each band has a fit of its own. */
export class CurveFit {
    @observable model: CurveModel | undefined = undefined;
    @observable degree: number = MIN_DEGREE;
    @observable isShown: boolean = true;
    /** The values that the user gave, by the key of the band. A fit always starts from them, so the same points give the same result. */
    @observable private readonly starts = observable.map<string, BandStarts>({}, {deep: false});
    /** What the user changed in the table since the last fit, by the key of the band and by the place of the parameter */
    @observable private readonly edits = observable.map<string, readonly Partial<Start>[]>({}, {deep: false});
    @observable private readonly outcomes = observable.map<string, Outcome>({}, {deep: false});
    private readonly id = ++fitCount;

    constructor() {
        makeObservable(this);
    }

    @action setModel(model: CurveModel | undefined, degree = this.degree) {
        this.cancel();
        this.model = model;
        this.degree = degree;
        this.isShown = true;
        this.starts.clear();
        this.edits.clear();
    }

    @action toggleShown = () => {
        this.isShown = !this.isShown;
    };

    private startsOf(band: string, unit: string): BandStarts | undefined {
        const starts = this.starts.get(band);
        return starts?.unit === unit ? starts : undefined;
    }

    /** The bands whose points or start values are others than in the last fit */
    outdatedBands(inputs: ReadonlyMap<string, FitInput>): string[] {
        return this.model ? Array.from(inputs).flatMap(([band, input]) => (this.outcomeOf(band, input) ? [] : [band])) : [];
    }

    /** Fits what is outdated, and forgets the bands that have no points any more. */
    @action update(inputs: ReadonlyMap<string, FitInput>) {
        const {model, degree} = this;
        for (const band of Array.from(this.outcomes.keys()).filter(key => !inputs.has(key))) {
            this.forget(band);
        }
        for (const band of model ? this.outdatedBands(inputs) : []) {
            const input = inputs.get(band)!;
            const starts = this.startsOf(band, input.unit);
            const running: Outcome = {input, starts};
            this.outcomes.set(band, running);
            const settle = (outcome: Partial<Outcome>) => runInAction(() => this.outcomes.get(band) === running && this.outcomes.set(band, {...running, ...outcome}));
            const parameters = starts?.parameters ?? MODELS[model!].parameters(degree).map(() => ({isFixed: false}));
            AnalysisQueue.Instance.run(this.keyOf(band), {model: model!, degree, measured: input.measured, reference: starts?.reference, starts: parameters}).then(
                answer => settle(answer ? {answer} : {isStopped: true}),
                error => settle({error: error instanceof Error ? error.message : `${error}`})
            );
        }
    }

    private keyOf(band: string): string {
        return `${this.id}:${band}`;
    }

    /** What the last fit found. Undefined if it was for other points than those of `input`. */
    outcomeOf(band: string, input: FitInput | undefined): Outcome | undefined {
        const outcome = this.outcomes.get(band);
        return outcome && outcome.input === input && outcome.starts === this.startsOf(band, input.unit) ? outcome : undefined;
    }

    resultOf(band: string, input: FitInput | undefined): CurveFitResult | undefined {
        const answer = this.outcomeOf(band, input)?.answer;
        return answer && !("refusal" in answer) ? answer : undefined;
    }

    /** Stops the fit of a band that takes too long. */
    stop(band: string) {
        AnalysisQueue.Instance.cancel(this.keyOf(band));
    }

    @action private forget(band: string) {
        this.stop(band);
        this.outcomes.delete(band);
    }

    /** Stops all fits, and forgets their results. */
    @action cancel() {
        Array.from(this.outcomes.keys()).forEach(band => this.forget(band));
    }

    /** The parameters in the table: what the user changed, or else what the last fit found */
    parametersOf(band: string, input: FitInput | undefined): Start[] {
        const {model, degree} = this;
        const edits = this.edits.get(band);
        const found = this.resultOf(band, input)?.parameters;
        const starts = input && this.startsOf(band, input.unit)?.parameters;
        return model ? MODELS[model].parameters(degree).map((_, i) => ({value: edits?.[i]?.value ?? found?.[i].value ?? starts?.[i].value, isFixed: edits?.[i]?.isFixed ?? starts?.[i].isFixed ?? false})) : [];
    }

    /** Whether the table has changes that the next fit will use */
    hasEdits(band: string): boolean {
        return this.edits.has(band);
    }

    /** Whether the user gave start values, or fixed a parameter */
    hasStarts(band: string): boolean {
        return this.starts.has(band) || this.edits.has(band);
    }

    isEdited(band: string, place: number): boolean {
        return this.edits.get(band)?.[place]?.value !== undefined;
    }

    @action edit(band: string, place: number, change: Partial<Start>) {
        const edits = Array.from(this.edits.get(band) ?? []);
        edits[place] = {...edits[place], ...change};
        this.edits.set(band, edits);
    }

    /** Fits again, from the values in the table. */
    @action fitFromTable(band: string, input: FitInput) {
        const reference = this.resultOf(band, input)?.reference ?? this.startsOf(band, input.unit)?.reference;
        const parameters = this.parametersOf(band, input).map(({value, isFixed}) => ({value, isFixed: isFixed && value !== undefined}));
        this.starts.set(band, {reference, unit: input.unit, parameters});
        this.edits.delete(band);
    }

    /** Fits again, from values that the curve gives. Fixed parameters keep theirs. */
    @action fitAutomatically(band: string, input: FitInput) {
        const starts = this.startsOf(band, input.unit);
        this.edits.delete(band);
        if (starts?.parameters.some(({isFixed}) => isFixed)) {
            this.starts.set(band, {...starts, parameters: starts.parameters.map(start => (start.isFixed ? start : {isFixed: false}))});
        } else {
            this.starts.delete(band);
        }
        this.forget(band);
    }

    toWorkspace(): WorkspaceLightCurveFit | undefined {
        const {model, degree, isShown} = this;
        if (!model) {
            return undefined;
        }
        const infos = MODELS[model].parameters(degree);
        const bandFits = Array.from(this.starts).flatMap(([band, {reference, parameters}]) =>
            reference === undefined
                ? []
                : [{band, referenceMjdUtc: reference, parameters: parameters.flatMap(({value, isFixed}, i) => (value === undefined ? [] : [{name: infos[i].label.toLowerCase(), value, ...(isFixed ? {fixed: true} : {})}]))}]
        );
        const unit = this.starts.values().next().value?.unit;
        return {model, ...(model === "polynomial" ? {degree} : {}), ...(isShown ? {} : {visible: false}), ...(bandFits.length ? {unit, bandFits} : {})};
    }

    /** A model that this version does not have is left out. */
    @action applyWorkspace(saved: WorkspaceLightCurveFit | undefined) {
        const model = saved && Object.hasOwn(MODELS, saved.model) ? (saved.model as CurveModel) : undefined;
        const {degree, visible: isVisible, unit, bandFits} = saved ?? {};
        this.setModel(model, Number.isInteger(degree) && degree! >= MIN_DEGREE && degree! <= MAX_DEGREE ? degree : MIN_DEGREE);
        this.isShown = isVisible !== false;
        if (!model || !Array.isArray(bandFits)) {
            return;
        }
        for (const {band, referenceMjdUtc, parameters} of bandFits) {
            if (!isFinite(referenceMjdUtc) || !Array.isArray(parameters)) {
                continue;
            }
            const starts = MODELS[model].parameters(this.degree).map(({label}): Start => {
                const parameter = parameters.find(({name}) => name === label.toLowerCase());
                return parameter && isFinite(parameter.value) ? {value: parameter.value, isFixed: parameter.fixed === true} : {isFixed: false};
            });
            this.starts.set(band, {reference: referenceMjdUtc, unit: unit ?? "", parameters: starts});
        }
    }
}
