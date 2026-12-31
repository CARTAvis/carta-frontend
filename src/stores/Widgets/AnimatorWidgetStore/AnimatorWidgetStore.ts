import {action, makeObservable, observable} from "mobx";

import {IsoTimePrecision, TimeLabelFormat} from "enums";
import {type ConfigurableStore, type Persisted, type WorkspaceLayoutConfigurable} from "models";

import {DEFAULT_TIME_DISPLAY_CONFIG, isEnumValue, type TimeDisplayConfig, TimeDisplayStore} from "../TimeDisplayStore/TimeDisplayStore";

export interface AnimatorWidgetConfig extends TimeDisplayConfig {
    timeLabelFormat: TimeLabelFormat;
    isoTimePrecision: IsoTimePrecision;
    numericTimePrecision: number | null;
}

/** What the layout copy of a workspace keeps of an Animator widget: the settings of a regular layout, and the own ID of the widget. */
export interface AnimatorWorkspaceLayoutConfig extends AnimatorWidgetConfig {
    widgetId?: string;
}

export const DEFAULT_ANIMATOR_WIDGET_CONFIG: Readonly<AnimatorWidgetConfig> = {
    ...DEFAULT_TIME_DISPLAY_CONFIG,
    timeLabelFormat: TimeLabelFormat.AUTO,
    isoTimePrecision: IsoTimePrecision.AUTO,
    numericTimePrecision: null
};

function isNumericPrecision(value: unknown): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 9;
}

export class AnimatorWidgetStore extends TimeDisplayStore implements AnimatorWidgetConfig, ConfigurableStore<AnimatorWidgetConfig, Persisted<AnimatorWidgetConfig>>, WorkspaceLayoutConfigurable<AnimatorWorkspaceLayoutConfig> {
    /** The own ID of the widget. A workspace finds the widget of a settings panel by this ID. */
    widgetId: string = "";
    @observable timeLabelFormat: TimeLabelFormat = DEFAULT_ANIMATOR_WIDGET_CONFIG.timeLabelFormat;
    @observable isoTimePrecision: IsoTimePrecision = DEFAULT_ANIMATOR_WIDGET_CONFIG.isoTimePrecision;
    @observable numericTimePrecision: number | null = DEFAULT_ANIMATOR_WIDGET_CONFIG.numericTimePrecision;

    @action setTimeLabelFormat = (format: TimeLabelFormat) => {
        this.timeLabelFormat = format;
    };

    @action setIsoTimePrecision = (precision: IsoTimePrecision) => {
        this.isoTimePrecision = precision;
    };

    @action setNumericTimePrecision = (precision: number | null) => {
        this.numericTimePrecision = precision;
    };

    @action applyConfig = (config: Persisted<AnimatorWidgetConfig>) => {
        this.applyTimeDisplayConfig(config);
        if (isEnumValue(TimeLabelFormat, config.timeLabelFormat)) {
            this.timeLabelFormat = config.timeLabelFormat;
        }
        if (isEnumValue(IsoTimePrecision, config.isoTimePrecision)) {
            this.isoTimePrecision = config.isoTimePrecision;
        }
        const numericTimePrecision = config.numericTimePrecision;
        if (numericTimePrecision === null) {
            this.numericTimePrecision = null;
        } else if (isNumericPrecision(numericTimePrecision)) {
            this.numericTimePrecision = numericTimePrecision;
        }
    };

    toConfig = (): AnimatorWidgetConfig => ({
        ...this.toTimeDisplayConfig(),
        timeLabelFormat: this.timeLabelFormat,
        isoTimePrecision: this.isoTimePrecision,
        numericTimePrecision: this.numericTimePrecision
    });

    public toWorkspaceLayoutConfig = (): AnimatorWorkspaceLayoutConfig => ({...this.toConfig(), ...(this.widgetId ? {widgetId: this.widgetId} : {})});

    public applyWorkspaceLayoutConfig = (config: Persisted<AnimatorWorkspaceLayoutConfig>) => {
        this.applyConfig(config ?? {});
        if (typeof config?.widgetId === "string" && config.widgetId) {
            this.widgetId = config.widgetId;
        }
    };

    constructor() {
        super();
        makeObservable(this);
    }
}
