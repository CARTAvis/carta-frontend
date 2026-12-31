import {type FrequencyGrid, frequencyGridOf, onReady, type PeriodAnswer, type PeriodResult} from "analysis_wrapper";
import {action, makeObservable, observable, runInAction} from "mobx";
import type {WorkspaceLightCurvePeriodSearch} from "models";

import {AnalysisQueue} from "./AnalysisQueue";
import type {FitInput} from "./CurveFit";

export const MAX_TERMS = 6;

/** The settings of a search. The same object means the same settings. */
export interface PeriodSettings {
    /** In days. Undefined for an automatic value */
    readonly shortest?: number;
    readonly longest?: number;
    readonly terms: number;
}

interface Outcome {
    input: FitInput;
    settings: PeriodSettings;
    /** From 0 to 1 */
    progress: number;
    /** Undefined while the search runs */
    answer?: PeriodAnswer;
    error?: string;
}

let searchCount = 0;

function isPeriod(value: unknown): value is number {
    return typeof value === "number" && isFinite(value) && value > 0;
}

/** The search for periods in a band of a curve */
export class PeriodSearch {
    @observable.ref settings: PeriodSettings = {terms: 1};
    /** The key of the band. Undefined for the first one */
    @observable band: string | undefined = undefined;
    /** The period that the user chose, in days. Undefined for that of the highest peak */
    @observable chosenPeriod: number | undefined = undefined;
    @observable.ref private outcome: Outcome | undefined = undefined;
    @observable private isReady: boolean = false;
    private readonly key = `${++searchCount}`;

    constructor() {
        makeObservable(this);
        onReady.then(
            () => runInAction(() => (this.isReady = true)),
            () => {}
        );
    }

    /** Which periods can be searched without a range from the user. Undefined if all times are the same */
    gridOf({measured}: FitInput, settings: Omit<PeriodSettings, "terms"> = {}): FrequencyGrid | undefined {
        return this.isReady ? frequencyGridOf(measured, settings.shortest, settings.longest) : undefined;
    }

    /** What the last search found. Undefined if it was for other points or settings */
    outcomeOf(input: FitInput | undefined): Outcome | undefined {
        return this.outcome && this.outcome.input === input && this.outcome.settings === this.settings ? this.outcome : undefined;
    }

    resultOf(input: FitInput | undefined): PeriodResult | undefined {
        const answer = this.outcomeOf(input)?.answer;
        return answer && !("refusal" in answer) ? answer : undefined;
    }

    /** Whether there was a search for other points than the present ones */
    isOutdated(input: FitInput | undefined): boolean {
        return !!this.outcome && this.outcome.input !== input;
    }

    periodOf(input: FitInput | undefined): number | undefined {
        return this.chosenPeriod ?? this.resultOf(input)?.peaks.at(0)?.period;
    }

    @action choosePeriod = (period: number | undefined) => {
        this.chosenPeriod = period;
    };

    @action setBand = (band: string) => {
        this.band = band;
        this.chosenPeriod = undefined;
    };

    /** Searches again if there was a search. */
    @action change(settings: Partial<PeriodSettings>, input: FitInput | undefined) {
        const hasSearched = !!this.outcomeOf(input);
        this.settings = {...this.settings, ...settings};
        if (hasSearched && input) {
            this.find(input);
        }
    }

    @action find(input: FitInput) {
        const {settings} = this;
        const running: Outcome = {input, settings, progress: 0};
        const set = (change: Partial<Outcome>) => runInAction(() => this.isNow(input, settings) && (this.outcome = {...running, ...change}));
        this.outcome = running;
        this.chosenPeriod = undefined;
        AnalysisQueue.Periods.run(this.key, {measured: input.measured, ...settings}, progress => set({progress})).then(
            answer => answer && set({answer}),
            error => set({error: error instanceof Error ? error.message : `${error}`})
        );
    }

    private isNow(input: FitInput, settings: PeriodSettings): boolean {
        return this.outcome?.input === input && this.outcome.settings === settings;
    }

    /** Stops the search, and forgets its result. */
    @action cancel = () => {
        this.outcome = undefined;
        AnalysisQueue.Periods.cancel(this.key);
    };

    /** Undefined if all is automatic */
    toWorkspace(): WorkspaceLightCurvePeriodSearch | undefined {
        const {settings, band, chosenPeriod} = this;
        const {shortest, longest, terms} = settings;
        const saved: WorkspaceLightCurvePeriodSearch = {
            ...(band === undefined ? {} : {band}),
            ...(shortest === undefined ? {} : {shortestDays: shortest}),
            ...(longest === undefined ? {} : {longestDays: longest}),
            ...(terms === 1 ? {} : {terms}),
            ...(chosenPeriod === undefined ? {} : {periodDays: chosenPeriod})
        };
        return Object.keys(saved).length ? saved : undefined;
    }

    @action applyWorkspace(saved: WorkspaceLightCurvePeriodSearch | undefined) {
        const {band, shortestDays, longestDays, terms = 1, periodDays} = saved ?? {};
        const [shortest, longest] = [shortestDays, longestDays].map(days => (isPeriod(days) ? days : undefined));
        this.cancel();
        const isInOrder = shortest === undefined || longest === undefined || shortest < longest;
        this.settings = {...(isInOrder ? {shortest, longest} : {}), terms: Number.isInteger(terms) && terms >= 1 && terms <= MAX_TERMS ? terms : 1};
        this.band = typeof band === "string" ? band : undefined;
        this.chosenPeriod = isPeriod(periodDays) ? periodDays : undefined;
    }
}
