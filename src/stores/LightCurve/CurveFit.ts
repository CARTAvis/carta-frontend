import {type CurveFitAnswer, type CurveFitResult, type CurveModel, resultOfBand, type TogetherRequest} from "analysis_wrapper";
import * as _ from "lodash";
import {action, makeObservable, observable, runInAction} from "mobx";
import type {WorkspaceLightCurveFit} from "models";

import {AnalysisQueue} from "./AnalysisQueue";
import {leastOrderOf, MODELS, type NumberInfo, PERIOD, SPECTRAL_INDEX} from "./fitText";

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
    /** The fit that this band shares with others. It is the same for all of them, also for a band that has too few times for it. */
    joint?: JointInput;
}

/** What several bands of a curve give to one fit */
export interface JointInput extends TogetherRequest {
    /** The keys of the bands, in the order of their numbers */
    bands: string[];
    measured: Float64Array;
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
    return a === b || (a.unit === b.unit && _.isEqual(a.measured, b.measured) && _.isEqual(a.joint, b.joint));
}

/** The model of a curve. Each band has a fit of its own, or all bands have one together. */
export class CurveFit {
    @observable model: CurveModel | undefined = undefined;
    /** Or the number of terms of a sine */
    @observable degree: number = 1;
    @observable isShown: boolean = true;
    /** Whether the user wants one fit for all bands. It only counts for a model with a shape. */
    @observable isTogether: boolean = false;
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

    /** Only a fit that begins anew has the parameters for it, so the caller sets the model before. */
    @action setTogether(isTogether: boolean) {
        this.cancel();
        this.isTogether = isTogether;
    }

    /** Whether the bands have one fit together */
    get isJoint(): boolean {
        return this.isTogether && !!this.model && !!MODELS[this.model].ownCount;
    }

    /** How many times a band needs for the parameters of its own */
    get ownCount(): number {
        return (this.model && MODELS[this.model].ownCount?.(this.degree)) ?? 0;
    }

    /** All parameters that a band can have. Whether there is a spectral index depends on the images. */
    private get infos(): NumberInfo[] {
        const {model, degree, isJoint} = this;
        const infos = model ? MODELS[model].parameters(degree) : [];
        return isJoint && MODELS[model!].needsStart ? [...infos, SPECTRAL_INDEX] : infos;
    }

    /** The parameters of a band */
    infosOf(input: FitInput | undefined): NumberInfo[] {
        return this.infos.filter(info => info !== SPECTRAL_INDEX || input?.joint?.kind === "spectrum");
    }

    /** Whether all bands have the parameter in common */
    isShared(place: number, input: FitInput | undefined): boolean {
        return !!input?.joint && (input.joint.kind === "spectrum" || place >= this.ownCount);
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
        return this.infos.map(({fixedValue}) => (fixedValue === undefined ? {isFixed: false} : {value: fixedValue, isFixed: true}));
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
        const {model, degree, usedStart: startMjdUtc} = this;
        for (const band of Array.from(this.outcomes.keys()).filter(key => !inputs.has(key))) {
            this.forget(band);
        }
        const outdated = new Set(model ? this.outdatedBands(inputs) : []);
        // A new fit of all bands makes the result of each of them old.
        const jobs = Array.from(outdated, band => inputs.get(band)!.joint).some(joint => joint)
            ? [{bands: Array.from(inputs.keys()), joint: inputs.values().next().value!.joint}]
            : Array.from(outdated, band => ({bands: [band], joint: undefined}));
        for (const {bands, joint} of jobs) {
            const members = bands.map(band => {
                const input = inputs.get(band)!;
                const starts = this.startsOf(band, input.unit);
                const running: Outcome = {input, startMjdUtc, starts};
                this.outcomes.set(band, running);
                return {band, input, starts, running, parameters: this.infosOf(input).map((_info, i) => (starts?.parameters ?? this.usualStarts)[i])};
            });
            const settle = (outcomeOf: (band: string) => Partial<Outcome>) => runInAction(() => members.forEach(({band, running}) => this.outcomes.get(band) === running && this.outcomes.set(band, {...running, ...outcomeOf(band)})));
            const all = joint ? members.filter(({band}) => joint.bands.includes(band)) : members;
            if (joint && !all.length) {
                settle(() => ({answer: {refusal: "few-times", least: this.ownCount}}));
                continue;
            }
            const request = {
                model: model!,
                degree,
                measured: (joint ?? members[0].input).measured,
                start: startMjdUtc,
                reference: all.find(({starts}) => starts?.reference !== undefined)?.starts?.reference,
                together: joint && {kind: joint.kind, members: joint.members},
                starts: joint
                    ? this.jointStarts(
                          all.map(({parameters}) => parameters),
                          joint
                      )
                    : members[0].parameters
            };
            AnalysisQueue.Fits.run(this.keyOf(members[0].band), request).then(
                answer => {
                    settle(band => (answer ? {answer: joint ? this.answerOfBand(answer, band, joint) : answer} : {isStopped: true}));
                    for (const {band, input, starts, running, parameters} of members) {
                        const outcome = this.outcomes.get(band);
                        if (outcome?.answer && !("refusal" in outcome.answer) && outcome.input === running.input && outcome.starts === starts) {
                            this.addTrial(band, {model: model!, degree, startMjdUtc, bandStarts: starts, starts: parameters, input, result: outcome.answer});
                        }
                    }
                },
                error => settle(() => ({error: error instanceof Error ? error.message : `${error}`}))
            );
        }
    }

    /** The parameters of one fit from those of its bands. For what they have in common, the first band with a value counts. */
    private jointStarts(bands: Start[][], {kind}: JointInput): Start[] {
        const ownCount = kind === "bands" ? this.ownCount : 0;
        const shared = bands[0].slice(ownCount).map((start, i) => bands.map(parameters => parameters[ownCount + i]).find(({value}) => value !== undefined) ?? start);
        return [...bands.flatMap(parameters => parameters.slice(0, ownCount)), ...shared];
    }

    private answerOfBand(answer: CurveFitAnswer, band: string, {kind, bands}: JointInput): CurveFitAnswer {
        if (!bands.includes(band)) {
            return {refusal: "few-times", least: kind === "bands" ? this.ownCount : 1};
        }
        return "refusal" in answer || kind === "spectrum" ? answer : resultOfBand(answer, bands.indexOf(band), bands.length, this.ownCount);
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
        return this.isJoint ? `${this.id}` : `${this.id}:${band}`;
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
        return starts.map(({value, isFixed}, i) => ({value: edits?.[i]?.value ?? found?.[i]?.value ?? value, isFixed: edits?.[i]?.isFixed ?? isFixed}));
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

    /** The bands of the same fit, with the band itself */
    private fellowsOf(band: string, input: FitInput | undefined): string[] {
        return Array.from(new Set([band, ...(input?.joint?.bands ?? [])]));
    }

    @action edit(band: string, place: number, change: Partial<Start>, input?: FitInput) {
        for (const other of this.isShared(place, input) ? this.fellowsOf(band, input) : [band]) {
            const edits = Array.from(this.edits.get(other) ?? []);
            edits[place] = {...edits[place], ...change};
            this.edits.set(other, edits);
        }
    }

    /** Fits again, from the values in the table. */
    @action fitFromTable(band: string, input: FitInput) {
        const reference = this.resultOf(band, input)?.reference ?? this.startsOf(band, input.unit)?.reference;
        for (const other of this.fellowsOf(band, input)) {
            const parameters = this.parametersOf(other, other === band ? input : this.outcomes.get(other)?.input).map(({value, isFixed}) => ({value, isFixed: isFixed && value !== undefined}));
            this.starts.set(other, {reference, unit: input.unit, parameters});
            this.edits.delete(other);
        }
    }

    /** Fits again, from values that the curve gives. Fixed parameters keep theirs. */
    @action fitAutomatically(band: string, input: FitInput) {
        for (const other of this.fellowsOf(band, input)) {
            const starts = this.startsOf(other, input.unit);
            this.edits.delete(other);
            const parameters = starts?.parameters.map(start => (start.isFixed ? start : {isFixed: false}));
            if (starts && parameters && !_.isEqual(parameters, this.usualStarts)) {
                this.starts.set(other, {...starts, parameters});
            } else {
                this.starts.delete(other);
            }
            this.forget(other);
        }
    }

    /** What the parameters count from if the user gave them before a fit was done. Undefined if they mean nothing without it */
    private foundReference(band: string): number | undefined {
        const answer = this.outcomes.get(band)?.answer;
        const isNeeded = !!this.model && !!MODELS[this.model].hasReference;
        return answer && !("refusal" in answer) ? answer.reference : (this.usedStart ?? (isNeeded ? undefined : 0));
    }

    toWorkspace(): WorkspaceLightCurveFit | undefined {
        const {model, degree, isShown, isTogether, startMjdUtc, infos} = this;
        if (!model) {
            return undefined;
        }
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
            ...(isTogether ? {bands: "together"} : {}),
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
        this.isTogether = saved?.bands === "together";
        this.startMjdUtc = isFinite(startMjdUtc ?? NaN) ? startMjdUtc : undefined;
        if (!model || !Array.isArray(bandFits)) {
            return;
        }
        for (const {band, referenceMjdUtc, parameters} of bandFits) {
            if (!isFinite(referenceMjdUtc) || !Array.isArray(parameters)) {
                continue;
            }
            const starts = this.infos.map(({label}): Start => {
                const parameter = parameters.find(({name}) => name === label.toLowerCase());
                return parameter && isFinite(parameter.value) ? {value: parameter.value, isFixed: parameter.fixed === true} : {isFixed: false};
            });
            this.starts.set(band, {reference: this.validReference(referenceMjdUtc), unit: unit ?? "", parameters: starts});
        }
    }
}
