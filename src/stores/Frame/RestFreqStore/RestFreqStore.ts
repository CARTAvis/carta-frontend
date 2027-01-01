import {action, computed, makeObservable, observable} from "mobx";

import {type FrequencyUnit} from "enums";
import {Freq} from "models";

export class RestFreqStore {
    readonly headerRestFreq: Freq;
    @observable customRestFreq: Freq;

    @computed get restFreqInHz(): number | undefined {
        if (this.isInvalidInput) {
            return undefined;
        }
        return Freq.convertUnitToHz(this.customRestFreq);
    }

    /** Whether the rest frequency is not a positive number. */
    @computed get isInvalidInput(): boolean {
        return !isFinite(this.customRestFreq.value) || this.customRestFreq.value <= 0;
    }

    @computed get isResetDisabled(): boolean {
        return !isFinite(this.headerRestFreq.value);
    }

    @computed get defaultInfo(): string | undefined {
        return isFinite(this.headerRestFreq.value) ? `Header: ${this.headerRestFreq.value} ${this.headerRestFreq.unit}` : undefined;
    }

    constructor(headerRestFreq: number) {
        const defaultRestFreq = Freq.convertUnitFromHz(headerRestFreq);
        this.headerRestFreq = defaultRestFreq;
        this.customRestFreq = defaultRestFreq;
        makeObservable(this);
    }

    /**
     * Customize the rest frequency value. Set unit using {@link setCustomUnit}.
     * @param val - Value of rest frequency.
     */
    @action setCustomVal = (val: number) => {
        this.customRestFreq.value = val;
    };

    /**
     * Set the unit of the rest frequency. Customize the rest frequency value using {@link setCustomVal}.
     * @param val - Unit of rest frequency in {@link FrequencyUnit}.
     */
    @action setCustomUnit = (val: FrequencyUnit) => {
        this.customRestFreq.unit = val;
    };

    /** Sets the value and the unit in one step, so that nothing is computed with the new value in the old unit. */
    @action setCustomRestFreq = (value: number, unit: FrequencyUnit) => {
        this.customRestFreq = {value, unit};
    };

    /**
     * Reset the rest frequency to the value and unit of the header.
     */
    @action restoreDefaults = () => {
        this.customRestFreq = this.headerRestFreq;
    };
}
