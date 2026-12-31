import * as React from "react";
import {FormGroup, HTMLSelect, Icon, InputGroup, Intent, Tab, Tabs} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {ScrollShadow, TimeSettingsComponent} from "components/Shared";
import {HelpType, IsoTimePrecision, TimeLabelFormat} from "enums";
import {type AnimatorWidgetStore, AppStore, type DatedElement, type DefaultWidgetConfig, type WidgetProps, WidgetsStore} from "stores";
import {getTimeSeriesTickLabelResult} from "utilities";

import "./AnimatorSettingsPanelComponent.scss";

const TIME_LABEL_FORMAT_OPTIONS = [
    {value: TimeLabelFormat.AUTO, label: "Automatic (compact UTC)"},
    {value: TimeLabelFormat.ISO, label: "ISO 8601"},
    {value: TimeLabelFormat.MJD, label: "Modified Julian Date (MJD)"},
    {value: TimeLabelFormat.JD, label: "Julian Date (JD)"},
    {value: TimeLabelFormat.RELATIVE, label: "Relative"}
];

const ISO_PRECISION_OPTIONS = [
    {value: IsoTimePrecision.AUTO, label: "Automatic"},
    {value: IsoTimePrecision.YEAR, label: "Years"},
    {value: IsoTimePrecision.MONTH, label: "Months"},
    {value: IsoTimePrecision.DAY, label: "Days"},
    {value: IsoTimePrecision.HOUR, label: "Hours"},
    {value: IsoTimePrecision.MINUTE, label: "Minutes"},
    {value: IsoTimePrecision.SECOND, label: "Seconds"},
    {value: IsoTimePrecision.MILLISECOND, label: "Milliseconds"},
    {value: IsoTimePrecision.MICROSECOND, label: "Microseconds"}
];

const NUMERIC_PRECISION_OPTIONS = [{value: "auto", label: "Automatic"}, ...Array.from({length: 10}, (_, value) => ({value: value.toString(), label: value.toString()}))];

@observer
export class AnimatorSettingsPanelComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "animator-settings",
            type: "floating-settings",
            minWidth: 360,
            minHeight: 180,
            defaultWidth: 452,
            defaultHeight: 360,
            title: "animator-settings",
            isCloseable: true,
            parentId: "animator",
            parentType: "animator",
            helpType: HelpType.ANIMATOR
        };
    }

    private get widgetStore(): AnimatorWidgetStore | undefined {
        return WidgetsStore.Instance.animatorWidgets.get(this.props.id);
    }

    private handleNumericPrecisionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.currentTarget.value;
        this.widgetStore?.setNumericTimePrecision(value === "auto" ? null : Number(value));
    };

    render() {
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return null;
        }

        const elements = AppStore.Instance.timeSeriesStore.elements.filter((element): element is DatedElement => element.mjdUtc !== undefined);
        const labelResult = getTimeSeriesTickLabelResult(elements, widgetStore);
        const {timeLabelFormat} = widgetStore;
        const timeSeriesContent = (
            <div>
                <section data-testid="animator-time-format-section">
                    <FormGroup inline={true} label="Format">
                        <HTMLSelect
                            options={TIME_LABEL_FORMAT_OPTIONS}
                            value={widgetStore.timeLabelFormat}
                            onChange={event => widgetStore.setTimeLabelFormat(event.currentTarget.value as TimeLabelFormat)}
                            data-testid="animator-time-label-format"
                        />
                    </FormGroup>
                </section>

                <section data-testid="animator-time-scale-section">
                    {widgetStore.timeLabelFormat === TimeLabelFormat.AUTO && (
                        <FormGroup inline={true} label="Scale">
                            <InputGroup value="UTC" disabled={true} data-testid="animator-compact-time-scale" />
                        </FormGroup>
                    )}

                    {timeLabelFormat !== TimeLabelFormat.AUTO && (
                        <TimeSettingsComponent store={widgetStore} kind={timeLabelFormat === TimeLabelFormat.ISO ? "date" : timeLabelFormat === TimeLabelFormat.RELATIVE ? "relative" : "number"} times={elements} testId="animator" />
                    )}
                </section>

                <section data-testid="animator-precision-section">
                    {widgetStore.timeLabelFormat === TimeLabelFormat.AUTO && (
                        <FormGroup inline={true} label="Precision">
                            <InputGroup value="Automatic" disabled={true} data-testid="animator-compact-precision" />
                        </FormGroup>
                    )}

                    {widgetStore.timeLabelFormat === TimeLabelFormat.ISO && (
                        <FormGroup inline={true} label="Precision">
                            <HTMLSelect
                                options={ISO_PRECISION_OPTIONS}
                                value={widgetStore.isoTimePrecision}
                                onChange={event => widgetStore.setIsoTimePrecision(event.currentTarget.value as IsoTimePrecision)}
                                data-testid="animator-iso-time-precision"
                            />
                        </FormGroup>
                    )}

                    {(widgetStore.timeLabelFormat === TimeLabelFormat.MJD || widgetStore.timeLabelFormat === TimeLabelFormat.JD || widgetStore.timeLabelFormat === TimeLabelFormat.RELATIVE) && (
                        <FormGroup inline={true} label="Decimal places">
                            <HTMLSelect options={NUMERIC_PRECISION_OPTIONS} value={widgetStore.numericTimePrecision?.toString() ?? "auto"} onChange={this.handleNumericPrecisionChange} data-testid="animator-numeric-time-precision" />
                        </FormGroup>
                    )}

                    {labelResult.hasCollisions && (
                        <div className="time-label-warning">
                            <Icon icon="warning-sign" intent={Intent.WARNING} />
                            <span>Some observations share a tick label. Increase the precision.</span>
                        </div>
                    )}
                </section>
            </div>
        );
        return (
            <ScrollShadow>
                <div className="animator-settings-panel">
                    <Tabs id="animatorSettingsTabs">
                        <Tab id="time-series" title="Time" panel={timeSeriesContent} data-testid="animator-time-series-tab" />
                    </Tabs>
                </div>
            </ScrollShadow>
        );
    }
}
