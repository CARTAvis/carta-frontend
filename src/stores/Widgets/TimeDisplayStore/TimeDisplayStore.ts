import {action, makeObservable, observable} from "mobx";
import type {Persisted} from "models";

import {IsoTimePrecision, RelativeTimeReference, RelativeTimeUnit, TimeScale, TimeZoneMode} from "enums";

/** How times are written, apart from the format itself */
export interface TimeDisplayConfig {
    timeZoneMode: TimeZoneMode;
    ianaTimeZone: string | null;
    timeScale: TimeScale;
    /** The last part of dates that is written */
    isoTimePrecision: IsoTimePrecision;
    /** The decimal places of times that are numbers. Null is automatic. */
    numericTimePrecision: number | null;
    relativeTimeReference: RelativeTimeReference;
    relativeReferenceMjdUtc: number | null;
    relativeTimeUnit: RelativeTimeUnit;
}

export const DEFAULT_TIME_DISPLAY_CONFIG: Readonly<TimeDisplayConfig> = {
    timeZoneMode: TimeZoneMode.UTC,
    ianaTimeZone: null,
    timeScale: TimeScale.UTC,
    isoTimePrecision: IsoTimePrecision.AUTO,
    numericTimePrecision: null,
    relativeTimeReference: RelativeTimeReference.FIRST,
    relativeReferenceMjdUtc: null,
    relativeTimeUnit: RelativeTimeUnit.AUTO
};

export function isEnumValue<T extends string>(enumeration: Record<string, T>, value: unknown): value is T {
    return typeof value === "string" && Object.values(enumeration).includes(value as T);
}

function isNumericPrecision(value: unknown): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 9;
}

/** The settings of times that the widgets with times share. `TimeSettingsComponent` shows them. */
export class TimeDisplayStore implements TimeDisplayConfig {
    @observable timeZoneMode: TimeZoneMode = DEFAULT_TIME_DISPLAY_CONFIG.timeZoneMode;
    @observable ianaTimeZone: string | null = DEFAULT_TIME_DISPLAY_CONFIG.ianaTimeZone;
    @observable timeScale: TimeScale = DEFAULT_TIME_DISPLAY_CONFIG.timeScale;
    @observable isoTimePrecision: IsoTimePrecision = DEFAULT_TIME_DISPLAY_CONFIG.isoTimePrecision;
    @observable numericTimePrecision: number | null = DEFAULT_TIME_DISPLAY_CONFIG.numericTimePrecision;
    @observable relativeTimeReference: RelativeTimeReference = DEFAULT_TIME_DISPLAY_CONFIG.relativeTimeReference;
    @observable relativeReferenceMjdUtc: number | null = DEFAULT_TIME_DISPLAY_CONFIG.relativeReferenceMjdUtc;
    @observable relativeTimeUnit: RelativeTimeUnit = DEFAULT_TIME_DISPLAY_CONFIG.relativeTimeUnit;

    constructor() {
        makeObservable(this);
    }

    @action setTimeZoneMode = (mode: TimeZoneMode) => {
        this.timeZoneMode = mode;
    };

    @action setIanaTimeZone = (timeZone: string) => {
        this.ianaTimeZone = timeZone;
    };

    @action setIanaTimeZoneIfUnset = (timeZone: string) => {
        if (this.ianaTimeZone === null) {
            this.ianaTimeZone = timeZone;
        }
    };

    @action setTimeScale = (scale: TimeScale) => {
        this.timeScale = scale;
    };

    @action setIsoTimePrecision = (precision: IsoTimePrecision) => {
        this.isoTimePrecision = precision;
    };

    @action setNumericTimePrecision = (precision: number | null) => {
        this.numericTimePrecision = precision;
    };

    @action setRelativeTimeReference = (reference: RelativeTimeReference) => {
        this.relativeTimeReference = reference;
    };

    @action setRelativeReferenceMjdUtc = (mjdUtc: number | null) => {
        this.relativeReferenceMjdUtc = mjdUtc;
    };

    @action setRelativeTimeUnit = (unit: RelativeTimeUnit) => {
        this.relativeTimeUnit = unit;
    };

    protected toTimeDisplayConfig(): TimeDisplayConfig {
        const {timeZoneMode, ianaTimeZone, timeScale, isoTimePrecision, numericTimePrecision, relativeTimeReference, relativeReferenceMjdUtc, relativeTimeUnit} = this;
        return {timeZoneMode, ianaTimeZone, timeScale, isoTimePrecision, numericTimePrecision, relativeTimeReference, relativeReferenceMjdUtc, relativeTimeUnit};
    }

    /** Takes the values that are valid, and leaves the others as they are. */
    @action protected applyTimeDisplayConfig(config: Persisted<TimeDisplayConfig>) {
        const {timeZoneMode, ianaTimeZone, timeScale, isoTimePrecision, numericTimePrecision, relativeTimeReference, relativeReferenceMjdUtc, relativeTimeUnit} = config;
        if (isEnumValue(TimeZoneMode, timeZoneMode)) {
            this.timeZoneMode = timeZoneMode;
        }
        if (ianaTimeZone === null || (typeof ianaTimeZone === "string" && ianaTimeZone.trim())) {
            this.ianaTimeZone = ianaTimeZone;
        }
        if (isEnumValue(TimeScale, timeScale)) {
            this.timeScale = timeScale;
        }
        if (isEnumValue(IsoTimePrecision, isoTimePrecision)) {
            this.isoTimePrecision = isoTimePrecision;
        }
        if (numericTimePrecision === null || isNumericPrecision(numericTimePrecision)) {
            this.numericTimePrecision = numericTimePrecision;
        }
        if (isEnumValue(RelativeTimeReference, relativeTimeReference)) {
            this.relativeTimeReference = relativeTimeReference;
        }
        if (relativeReferenceMjdUtc === null || (typeof relativeReferenceMjdUtc === "number" && isFinite(relativeReferenceMjdUtc))) {
            this.relativeReferenceMjdUtc = relativeReferenceMjdUtc;
        }
        if (isEnumValue(RelativeTimeUnit, relativeTimeUnit)) {
            this.relativeTimeUnit = relativeTimeUnit;
        }
    }
}
