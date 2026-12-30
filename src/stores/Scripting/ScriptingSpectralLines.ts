import {type AppStore, LINE_QUERY_VELOCITY_CONVENTION, type SpectralLine, type SpectralProfileWidgetStore} from "stores";
import {isValidRedshift, isValidVelocity, observedFrequencyFactorFromRedshift, observedFrequencyFactorFromVelocity} from "utilities";

import {ScriptingError} from "./ScriptingJob";

/** A spectral line to label. */
export interface SpectralLineSettings {
    label: string;
    /** The rest frequency, in MHz, as in the Spectral Line Query widget. */
    restFrequency: number;
}

export interface SpectralLinesOptions {
    /** The radial velocity of the source, in km/s, in the radio convention and the spectral system of the axis. */
    velocity?: number;
    /** The redshift of the source. Give the velocity or the redshift, not both. The default is no shift. */
    redshift?: number;
    /** Whether the lines that are already there stay. The default is false. */
    keep?: boolean;
}

/** How many of the given lines are in the range of the plot. */
export interface SpectralLinesResult {
    shown: number;
    outOfRange: number;
}

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns the factor from a rest frequency to a frequency on the axis, or throws a `ScriptingError`. */
function frequencyFactorOf(widgetStore: SpectralProfileWidgetStore, {velocity, redshift}: SpectralLinesOptions): number {
    if (velocity === undefined && redshift === undefined) {
        return 1;
    }
    if (velocity !== undefined && redshift !== undefined) {
        throw invalid("Give the velocity or the redshift, not both");
    }
    if (widgetStore.isXAxisRestFrameActive) {
        throw invalid("The axis already shows the rest frame, so give no velocity or redshift");
    }
    if (velocity !== undefined) {
        if (typeof velocity !== "number" || !isValidVelocity(velocity, LINE_QUERY_VELOCITY_CONVENTION)) {
            throw invalid("The velocity must be a number of km/s below the speed of light");
        }
        return observedFrequencyFactorFromVelocity(velocity, LINE_QUERY_VELOCITY_CONVENTION);
    }
    if (typeof redshift !== "number" || !isValidRedshift(redshift)) {
        throw invalid("The redshift must be a number above -1");
    }
    return observedFrequencyFactorFromRedshift(redshift);
}

/** The labels of spectral lines in the Spectral Profilers, as scripts show and clear them. */
export class ScriptingSpectralLines {
    constructor(private readonly appStore: AppStore) {}

    show = (widgetId: string, lines: SpectralLineSettings[], options?: SpectralLinesOptions): SpectralLinesResult => {
        const widgetStore = this.widgetStoreOf(widgetId);
        if (!Array.isArray(lines) || !lines.length) {
            throw invalid("Give the lines as a list of {label, restFrequency}");
        }
        for (const line of lines) {
            if (typeof line?.label !== "string" || !Number.isFinite(line.restFrequency) || line.restFrequency <= 0) {
                throw invalid("Give each line a label and a restFrequency in MHz, larger than 0");
            }
        }
        const factor = frequencyFactorOf(widgetStore, options ?? {});
        if (widgetStore.spectralLinesProblem) {
            throw new ScriptingError("lines_not_shown", `The Spectral Profiler cannot show lines, because ${widgetStore.spectralLinesProblem}`);
        }
        if (!widgetStore.shownXRange) {
            throw new ScriptingError("lines_not_shown", "The Spectral Profiler shows no profile yet");
        }
        const shiftedLines: SpectralLine[] = lines.map(({label, restFrequency}) => ({species: label, value: restFrequency * factor, qn: ""}));
        const displayedLines = widgetStore.toDisplayedLines(shiftedLines);
        if (!displayedLines.length) {
            throw new ScriptingError("lines_not_shown", "CARTA cannot convert frequencies to the axis of the Spectral Profiler");
        }
        widgetStore.addSpectralLines(shiftedLines, options?.keep === true);
        const shown = displayedLines.filter(widgetStore.isInShownRange).length;
        return {shown, outOfRange: lines.length - shown};
    };

    clear = (widgetId: string) => this.widgetStoreOf(widgetId).clearSpectralLines();

    private widgetStoreOf(widgetId: string): SpectralProfileWidgetStore {
        if (this.appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const {widgetsStore} = this.appStore;
        const widgetStore = widgetsStore.getSpectralWidgetStoreByID(widgetId);
        if (!widgetStore) {
            const ids = Array.from(widgetsStore.spectralProfileWidgets.keys());
            throw new ScriptingError("unknown_widget", `There is no Spectral Profiler with the ID ${widgetId}. ${ids.length ? `The open ones are: ${ids.join(", ")}` : "None is open"}`);
        }
        return widgetStore;
    }
}
