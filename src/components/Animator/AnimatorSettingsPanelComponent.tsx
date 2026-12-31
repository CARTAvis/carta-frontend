import * as React from "react";
import {FormGroup, HTMLSelect, Tab, Tabs} from "@blueprintjs/core";
import {observer} from "mobx-react";

import {ScrollShadow, TimeSettingsComponent} from "components/Shared";
import {HelpType, TimeLabelFormat} from "enums";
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

                <TimeSettingsComponent
                    store={widgetStore}
                    kind={timeLabelFormat === TimeLabelFormat.AUTO ? "automatic" : timeLabelFormat === TimeLabelFormat.ISO ? "date" : timeLabelFormat === TimeLabelFormat.RELATIVE ? "relative" : "number"}
                    times={elements}
                    hasCollisions={labelResult.hasCollisions}
                    testId="animator"
                />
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
