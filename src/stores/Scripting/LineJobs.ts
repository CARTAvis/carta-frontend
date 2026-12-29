import {CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction} from "mobx";

import {SpectralLineHeaders} from "enums";
import {SplatalogueService} from "services";

import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The widest frequency range of one search, in MHz, as in the Spectral Line Query widget. */
const FREQUENCY_RANGE_LIMIT = 2 * 1e4;

/** The default largest number of rows that a search returns. */
const DEFAULT_MAX_ROWS = 10000;

/** The settings of a line search. */
export interface LineSearchSettings {
    /** The lowest rest frequency, in MHz. */
    frequencyMin: number;
    /** The highest rest frequency, in MHz. It is at most 20000 MHz above `frequencyMin`. */
    frequencyMax: number;
    /** The lowest CDMS/JPL intensity, as log10. The default, null, searches the lines of every intensity and of every line list. */
    intensityLimit?: number | null;
    /** The largest number of rows to return. The default is 10000. */
    maxRows?: number;
}

/** One column of a search result. */
export interface LineSearchColumn {
    /** The key of the column in each row. */
    key: string;
    /** The name that the Spectral Line Query widget shows. */
    name: string;
    /** The unit of the values, or "" when they have none. */
    unit: string;
    type: "string" | "number";
}

/** What a line search returns. */
export interface LineSearchResult {
    columns: LineSearchColumn[];
    /** One object for each line, with a value for each column key. A number is null when Splatalogue gives none. */
    rows: Record<string, string | number | null>[];
    numRows: number;
    /** Whether Splatalogue found more lines than `maxRows`. */
    truncated: boolean;
}

/**
 * The columns that a search returns, by the header name of the service. The shifted frequency is
 * left out: a search has no redshift, so it equals the rest frequency.
 */
const COLUMNS = new Map<string, Omit<LineSearchColumn, "name" | "type">>([
    [SpectralLineHeaders.Species, {key: "species", unit: ""}],
    [SpectralLineHeaders.ChemicalName, {key: "chemicalName", unit: ""}],
    [SpectralLineHeaders.RestFrequency, {key: "restFrequency", unit: "MHz"}],
    [SpectralLineHeaders.RestFrequencyErr, {key: "restFrequencyError", unit: "MHz"}],
    [SpectralLineHeaders.MeasuredFrequency, {key: "measuredFrequency", unit: "MHz"}],
    [SpectralLineHeaders.MeasuredFrequencyErr, {key: "measuredFrequencyError", unit: "MHz"}],
    [SpectralLineHeaders.ResolvedQN, {key: "resolvedQNs", unit: ""}],
    [SpectralLineHeaders.UnresolvedQN, {key: "unresolvedQNs", unit: ""}],
    [SpectralLineHeaders.IntensityCDMS, {key: "intensityCdmsJpl", unit: "log10(nm^2 MHz)"}],
    [SpectralLineHeaders.IntensitySijm2, {key: "sijMu2", unit: "Debye^2"}],
    [SpectralLineHeaders.IntensitySij, {key: "sij", unit: ""}],
    [SpectralLineHeaders.IntensityAij, {key: "log10Aij", unit: "log10(s^-1)"}],
    [SpectralLineHeaders.IntensityLovas, {key: "intensityLovasAst", unit: ""}],
    [SpectralLineHeaders.EnergyLowerCM, {key: "energyLowerCm", unit: "cm^-1"}],
    [SpectralLineHeaders.EnergyLowerK, {key: "energyLowerK", unit: "K"}],
    [SpectralLineHeaders.EnergyUpperCM, {key: "energyUpperCm", unit: "cm^-1"}],
    [SpectralLineHeaders.EnergyUpperK, {key: "energyUpperK", unit: "K"}],
    [SpectralLineHeaders.LineList, {key: "lineList", unit: ""}]
]);

/** Returns whether the browser says that it is offline. */
function isOffline(): boolean {
    return typeof navigator !== "undefined" && navigator.onLine === false;
}

/**
 * A job that searches Splatalogue for the spectral lines in a range of rest frequencies. It does not
 * open the Spectral Line Query widget or change it. Cancelling the job aborts the request.
 */
export class LineSearchJob extends ScriptingJob {
    @observable private resultValue: LineSearchResult | null = null;
    private readonly controller = new AbortController();

    private constructor(
        id: number,
        private readonly searchSettings: Required<LineSearchSettings>
    ) {
        super(id, "lineSearch");
        makeObservable(this);
    }

    /**
     * Starts a search.
     *
     * @throws A `ScriptingError` when the settings are not valid, or when the browser is offline.
     */
    static start(id: number, settings: LineSearchSettings): LineSearchJob {
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the search settings as an object", "settings");
        }
        const {frequencyMin, frequencyMax} = settings;
        if (!Number.isFinite(frequencyMin) || !Number.isFinite(frequencyMax) || frequencyMin < 0 || frequencyMin >= frequencyMax) {
            throw new ScriptingError(
                "invalid_settings",
                "Give frequencyMin and frequencyMax in MHz, from 0 up, with frequencyMin below frequencyMax",
                Number.isFinite(frequencyMin) && frequencyMin >= 0 ? "settings.frequencyMax" : "settings.frequencyMin"
            );
        }
        if (frequencyMax - frequencyMin > FREQUENCY_RANGE_LIMIT) {
            throw new ScriptingError("invalid_settings", `The frequency range must be at most ${FREQUENCY_RANGE_LIMIT} MHz wide`, "settings.frequencyMax");
        }
        const intensityLimit = settings.intensityLimit ?? null;
        if (intensityLimit !== null && !Number.isFinite(intensityLimit)) {
            throw new ScriptingError("invalid_settings", "The intensity limit must be a number or null", "settings.intensityLimit");
        }
        const maxRows = settings.maxRows ?? DEFAULT_MAX_ROWS;
        if (!Number.isInteger(maxRows) || maxRows < 1) {
            throw new ScriptingError("invalid_settings", "maxRows must be a whole number of at least 1", "settings.maxRows");
        }
        if (isOffline()) {
            throw new ScriptingError("offline", "The browser is offline, so it cannot reach Splatalogue");
        }
        const job = new LineSearchJob(id, {frequencyMin, frequencyMax, intensityLimit, maxRows});
        void job.run();
        return job;
    }

    private async run() {
        const {frequencyMin, frequencyMax, intensityLimit, maxRows} = this.searchSettings;
        try {
            const response = await SplatalogueService.Instance.query(frequencyMin, frequencyMax, intensityLimit ?? undefined, this.controller.signal);
            if (!this.isRunning) {
                return;
            }
            const columns: LineSearchColumn[] = [];
            const sources: {key: string; isNumber: boolean; values: string[]}[] = [];
            for (const header of response.headers) {
                const column = COLUMNS.get(header.name ?? "");
                if (!column) {
                    continue;
                }
                const isNumber = header.dataType === CARTA.ColumnType.Double;
                columns.push({key: column.key, name: header.name ?? "", unit: column.unit, type: isNumber ? "number" : "string"});
                sources.push({key: column.key, isNumber, values: response.spectralLineData[header.columnIndex ?? -1]?.stringData ?? []});
            }
            const numRows = Math.min(response.dataSize, maxRows);
            const rows: Record<string, string | number | null>[] = [];
            for (let i = 0; i < numRows; i++) {
                const row: Record<string, string | number | null> = {};
                for (const source of sources) {
                    const text = source.values[i] ?? "";
                    const value = text.trim() === "" ? NaN : Number(text);
                    row[source.key] = source.isNumber ? (Number.isFinite(value) ? value : null) : text;
                }
                rows.push(row);
            }
            runInAction(() => {
                this.resultValue = {columns, rows, numRows, truncated: response.dataSize > maxRows};
            });
            this.end("done");
        } catch (err) {
            if (!this.isRunning) {
                return;
            }
            if (isOffline()) {
                this.fail("offline", "the browser went offline, so it could not reach Splatalogue");
                return;
            }
            const message = (err instanceof Error ? err.message : String(err ?? "")).trim() || "the Splatalogue query failed";
            this.fail("request_failed", `Splatalogue: ${message}`);
        }
    }

    protected onEnd() {
        this.controller.abort();
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): LineSearchResult | null {
        return this.resultValue;
    }

    get settings() {
        return {...this.searchSettings};
    }

    cancel() {
        this.end("cancelled");
    }
}
