import type {CurveFitAnswer, CurveFitResult, CurveModel} from "analysis_wrapper";
import * as _ from "lodash";
import {action, makeObservable, observable, runInAction} from "mobx";
import type {WorkspaceLightCurveFit} from "models";

import {AnalysisQueue} from "./AnalysisQueue";
import {leastOrderOf, MODELS, PERIOD} from "./fitText";

/** The value of a parameter before a fit. Undefined for an automatic one */
export interface Start {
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
    /** How many times could be fitted, also those outside of the view */
    total: number;
    /** How many times are not after the start of a power law. They are not in `total`. */
    earlyCount: number;
}

interface Outcome {
    input: FitInput;
    startMjdUtc: number | undefined;
    starts: BandStarts | undefined;
    /** Undefined while the fit runs, and after it was stopped */
    answer?: CurveFitAnswer;
    isStopped?: boolean;
    error?: string;
}

/** A model that the user tried, to compare it with others for the same points */
export interface Trial {
    /** The model with what is fixed. It is the same for all bands. */
    key: string;
    model: CurveModel;
    degree: number;
    startMjdUtc: number | undefined;
    bandStarts: BandStarts | undefined;
    /** For each parameter */
    starts: readonly Start[];
    input: FitInput;
    result: CurveFitResult;
}

/** The oldest one of more trials of a band is forgotten. */
const MAX_TRIALS = 20;

let fitCount = 0;

function isSamePoints(a: FitInput, b: FitInput): boolean {
    return a === b || (a.unit === b.unit && _.isEqual(a.measured, b.measured));
}

/** The model of a curve. Each band has a fit of its own. */
export class CurveFit {
    @observable model: CurveModel | undefined = undefined;
    /** Or the number of terms of a sine */
    @observable degree: number = 1;
    @observable isShown: boolean = true;
    /** When the time of a power law is 0. It stays for the next model. */
    @observable startMjdUtc: number | undefined = undefined;
    /** The values that the user gave, by the key of the band. A fit always starts from them, so the same points give the same result. */
    @observable private readonly starts = observable.map<string, BandStarts>({}, {deep: false});
    /** What the user changed in the table since the last fit, by the key of the band and by the place of the parameter */
    @observable private readonly edits = observable.map<string, readonly Partial<Start>[]>({}, {deep: false});
    @observable private readonly outcomes = observable.map<string, Outcome>({}, {deep: false});
    /** By the key of the band, the oldest ones first */
    @observable private readonly trials = observable.map<string, readonly Trial[]>({}, {deep: false});
    private readonly id = ++fitCount;

    constructor() {
        makeObservable(this);
    }

    @action setModel(model: CurveModel | undefined, degree = model === this.model ? this.degree : leastOrderOf(model)) {
        this.cancel();
        this.model = model;
        this.degree = degree;
        this.isShown = true;
        this.starts.clear();
        this.edits.clear();
    }

    /** Fits a model that repeats to each band, from the periods in days that are known. */
    @action fitPeriodic(model: "sine" | "transit", degree: number, unit: string, periods: ReadonlyMap<string, number>) {
        this.setModel(model, degree);
        for (const [band, period] of Array.from(periods)) {
            this.starts.set(band, {unit, parameters: MODELS[model].parameters(degree).map(({label}) => ({value: label === PERIOD.label ? period : undefined, isFixed: false}))});
        }
    }

    /** Whether the model waits for the start time */
    get isStartMissing(): boolean {
        return !!this.model && !!MODELS[this.model].needsStart && this.startMjdUtc === undefined;
    }

    /** What is fixed stays so. The other values belong to the old start. */
    @action setStart = (mjdUtc: number | undefined) => {
        this.startMjdUtc = mjdUtc;
        this.edits.clear();
        for (const [band, starts] of Array.from(this.starts)) {
            this.starts.set(band, {...starts, reference: this.validReference(starts.reference), parameters: starts.parameters.map(start => (start.isFixed ? start : {isFixed: false}))});
        }
    };

    /** The amplitude of a power law is that at a time after its start. */
    private validReference(reference: number | undefined): number | undefined {
        const {model, startMjdUtc} = this;
        const isEarly = !!model && !!MODELS[model].needsStart && !(reference! > startMjdUtc!);
        return isEarly ? undefined : reference;
    }

    /** What a fit starts from without values of the user */
    private get usualStarts(): Start[] {
        const {model, degree} = this;
        return model ? MODELS[model].parameters(degree).map(({fixedValue}) => (fixedValue === undefined ? {isFixed: false} : {value: fixedValue, isFixed: true})) : [];
    }

    /** The start of the present model. Undefined if it has none */
    private get usedStart(): number | undefined {
        return this.model && MODELS[this.model].needsStart ? this.startMjdUtc : undefined;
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
        const {model, degree, usedStart: startMjdUtc, usualStarts} = this;
        for (const band of Array.from(this.outcomes.keys()).filter(key => !inputs.has(key))) {
            this.forget(band);
        }
        for (const band of model ? this.outdatedBands(inputs) : []) {
            const input = inputs.get(band)!;
            const starts = this.startsOf(band, input.unit);
            const running: Outcome = {input, startMjdUtc, starts};
            this.outcomes.set(band, running);
            const settle = (outcome: Partial<Outcome>) => runInAction(() => this.outcomes.get(band) === running && this.outcomes.set(band, {...running, ...outcome}));
            const parameters = starts?.parameters ?? usualStarts;
            AnalysisQueue.Fits.run(this.keyOf(band), {model: model!, degree, measured: input.measured, start: startMjdUtc, reference: starts?.reference, starts: parameters}).then(
                answer => {
                    settle(answer ? {answer} : {isStopped: true});
                    if (answer && !("refusal" in answer) && this.outcomes.get(band)?.answer === answer) {
                        this.addTrial(band, {model: model!, degree, startMjdUtc, bandStarts: starts, starts: parameters, input, result: answer});
                    }
                },
                error => settle({error: error instanceof Error ? error.message : `${error}`})
            );
        }
    }

    @action private addTrial(band: string, trial: Omit<Trial, "key">) {
        const key = JSON.stringify([trial.model, trial.degree, trial.startMjdUtc, trial.starts.map(({value, isFixed}) => (isFixed ? value : null))]);
        const others = (this.trials.get(band) ?? []).filter(other => other.key !== key || !isSamePoints(other.input, trial.input));
        this.trials.set(band, [...others, {...trial, key}].slice(-MAX_TRIALS));
    }

    /** The models that were fitted to the present points of a band, the best one first */
    trialsOf(band: string, input: FitInput | undefined): Trial[] {
        const trials = input ? (this.trials.get(band) ?? []) : [];
        return trials.filter(trial => isSamePoints(trial.input, input!)).sort((a, b) => a.result.bic - b.result.bic);
    }

    /** Goes back to a model that was tried, in all bands. */
    @action chooseTrial({key, model, degree, startMjdUtc}: Trial, inputs: ReadonlyMap<string, FitInput>) {
        this.setModel(model, degree);
        this.startMjdUtc = startMjdUtc ?? this.startMjdUtc;
        for (const [band, input] of Array.from(inputs)) {
            const starts = this.trialsOf(band, input).find(trial => trial.key === key)?.bandStarts;
            if (starts) {
                this.starts.set(band, starts);
            }
        }
    }

    private keyOf(band: string): string {
        return `${this.id}:${band}`;
    }

    /** What the last fit found. Undefined if it was for other points than those of `input`. */
    outcomeOf(band: string, input: FitInput | undefined): Outcome | undefined {
        const outcome = this.outcomes.get(band);
        return outcome && outcome.input === input && outcome.startMjdUtc === this.usedStart && outcome.starts === this.startsOf(band, input.unit) ? outcome : undefined;
    }

    resultOf(band: string, input: FitInput | undefined): CurveFitResult | undefined {
        const answer = this.outcomeOf(band, input)?.answer;
        return answer && !("refusal" in answer) ? answer : undefined;
    }

    /** Stops the fit of a band that takes too long. */
    stop(band: string) {
        AnalysisQueue.Fits.cancel(this.keyOf(band));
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
        const edits = this.edits.get(band);
        const found = this.resultOf(band, input)?.parameters;
        const starts = (input && this.startsOf(band, input.unit)?.parameters) ?? this.usualStarts;
        return starts.map(({value, isFixed}, i) => ({value: edits?.[i]?.value ?? found?.[i].value ?? value, isFixed: edits?.[i]?.isFixed ?? isFixed}));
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
        const parameters = starts?.parameters.map(start => (start.isFixed ? start : {isFixed: false}));
        if (starts && parameters && !_.isEqual(parameters, this.usualStarts)) {
            this.starts.set(band, {...starts, parameters});
        } else {
            this.starts.delete(band);
        }
        this.forget(band);
    }

    /** What the parameters count from if the user gave them before a fit was done. Undefined if they mean nothing without it */
    private foundReference(band: string): number | undefined {
        const answer = this.outcomes.get(band)?.answer;
        const isNeeded = !!this.model && !!MODELS[this.model].hasReference;
        return answer && !("refusal" in answer) ? answer.reference : (this.usedStart ?? (isNeeded ? undefined : 0));
    }

    toWorkspace(): WorkspaceLightCurveFit | undefined {
        const {model, degree, isShown, startMjdUtc} = this;
        if (!model) {
            return undefined;
        }
        const infos = MODELS[model].parameters(degree);
        const bandFits = Array.from(this.starts).flatMap(([band, {reference, parameters}]) => {
            const referenceMjdUtc = reference ?? this.foundReference(band);
            return referenceMjdUtc === undefined
                ? []
                : [{band, referenceMjdUtc, parameters: parameters.flatMap(({value, isFixed}, i) => (value === undefined ? [] : [{name: infos[i].label.toLowerCase(), value, ...(isFixed ? {fixed: true} : {})}]))}];
        });
        const unit = this.starts.values().next().value?.unit;
        return {
            model,
            ...(model === "polynomial" ? {degree} : model === "sine" ? {terms: degree} : {}),
            ...(startMjdUtc === undefined ? {} : {startMjdUtc}),
            ...(isShown ? {} : {visible: false}),
            ...(bandFits.length ? {unit, bandFits} : {})
        };
    }

    /** A model that this version does not have is left out. */
    @action applyWorkspace(saved: WorkspaceLightCurveFit | undefined) {
        const model = saved && Object.hasOwn(MODELS, saved.model) ? (saved.model as CurveModel) : undefined;
        const {degree, terms, startMjdUtc, visible: isVisible, unit, bandFits} = saved ?? {};
        const {min = 1, max = 1} = (model && MODELS[model].order) ?? {};
        const order = (model === "sine" ? terms : degree) ?? min;
        this.setModel(model, Number.isInteger(order) && order >= min && order <= max ? order : min);
        this.isShown = isVisible !== false;
        this.startMjdUtc = isFinite(startMjdUtc ?? NaN) ? startMjdUtc : undefined;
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
            this.starts.set(band, {reference: this.validReference(referenceMjdUtc), unit: unit ?? "", parameters: starts});
        }
    }
}
