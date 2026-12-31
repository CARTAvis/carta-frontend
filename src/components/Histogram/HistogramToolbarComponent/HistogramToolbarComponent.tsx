import * as React from "react";
import {FormGroup, HTMLSelect} from "@blueprintjs/core";
import {autorun, type IReactionDisposer} from "mobx";
import {observer} from "mobx-react";

import {RegionSelectorComponent, ScrollingRow} from "components/Shared";
import {FULL_POLARIZATIONS} from "models";
import {AppStore} from "stores";
import {type HistogramWidgetStore} from "stores/Widgets";

import "./HistogramToolbarComponent.scss";

@observer
export class HistogramToolbarComponent extends React.Component<{widgetStore: HistogramWidgetStore}> {
    private readonly disposers: IReactionDisposer[] = [];

    private handleCoordinateChanged = (changeEvent: React.ChangeEvent<HTMLSelectElement>) => {
        this.props.widgetStore.setCoordinate(changeEvent.target.value);
    };

    constructor(props: {widgetStore: HistogramWidgetStore}) {
        super(props);
        const widgetStore = this.props.widgetStore;
        // When frame is changed(coordinateOptions changes), coordinate stays unchanged if new frame also supports it, otherwise defaults to 'z'
        this.disposers.push(
            autorun(() => {
                if (widgetStore.effectiveFrame && (!widgetStore.effectiveFrame.coordinateOptionsZ.find(option => option.value === widgetStore.coordinate) || !widgetStore.effectiveFrame.polarizationInfo)) {
                    widgetStore.setCoordinate("z");
                }
            })
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    public render() {
        const widgetStore = this.props.widgetStore;

        let isStokesSelectEnabled = false;
        let stokesClassName = "unlinked-to-selected";
        const coordinateOptions = [{value: "z", label: "Current"}];

        if (widgetStore.effectiveFrame?.regionSet) {
            isStokesSelectEnabled = widgetStore.effectiveFrame.hasStokes;
            coordinateOptions.push(...widgetStore.effectiveFrame.coordinateOptionsZ);

            if (isStokesSelectEnabled && widgetStore.isEffectiveFrameEqualToActiveFrame && widgetStore.coordinate === FULL_POLARIZATIONS.get(widgetStore.effectiveFrame.requiredPolarization) + "z") {
                const linkedClass = "linked-to-selected-stokes";
                stokesClassName = AppStore.Instance.isDarkTheme ? `${linkedClass} dark-theme` : linkedClass;
            }
        }
        return (
            <ScrollingRow className="spectral-profiler-toolbar" isDraggable={true}>
                <RegionSelectorComponent widgetStore={this.props.widgetStore} />
                <FormGroup label={"Polarization"} inline={true} disabled={!isStokesSelectEnabled}>
                    <HTMLSelect className={stokesClassName} value={widgetStore.coordinate} options={coordinateOptions} onChange={this.handleCoordinateChanged} disabled={!isStokesSelectEnabled} data-testid="polarization-dropdown" />
                </FormGroup>
            </ScrollingRow>
        );
    }
}
