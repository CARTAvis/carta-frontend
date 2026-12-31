import * as React from "react";
import {AnchorButton, ButtonGroup, FormGroup, Switch, Tooltip} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {StokesAnalysisComponent} from "components";
import {RegionSelectorComponent, ScrollingRow} from "components/Shared";
import {StokesAnalysisSettingsTabs} from "enums";
import {CustomIcon} from "icons/CustomIcons";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {type StokesAnalysisWidgetStore} from "stores/Widgets";

import "./StokesAnalysisToolbarComponent.scss";

@observer
export class StokesAnalysisToolbarComponent extends React.Component<{widgetStore: StokesAnalysisWidgetStore; id: string}> {
    private handleFractionalPolChanged = (changeEvent: React.ChangeEvent<HTMLInputElement>) => {
        this.props.widgetStore.setFractionalPolVisible(changeEvent.target.checked);
    };

    private smoothingShortcutClick = () => {
        this.props.widgetStore.setSettingsTabId(StokesAnalysisSettingsTabs.SMOOTHING);
        AppStore.Instance.widgetsStore.createFloatingSettingsWidget(StokesAnalysisComponent.WidgetConfig.title ?? "", this.props.id, StokesAnalysisComponent.WidgetConfig.type);
    };

    private handleFrameChanged = (newFrame: FrameStore) => {
        if (newFrame && newFrame.regionSet && !(newFrame.frameInfo.fileInfoExtended.stokes > 1)) {
            this.props.widgetStore.setFractionalPolVisible(false);
        }
    };

    public render() {
        const widgetStore = this.props.widgetStore;
        const stokesFiles = widgetStore.effectiveFrame?.stokesFiles;
        let isFractionalPolEnabled = false;

        if (stokesFiles?.length) {
            stokesFiles.forEach(file => {
                if (file.polarizationType === CARTA.PolarizationType.I) {
                    isFractionalPolEnabled = true;
                }
            });
        } else {
            if (widgetStore.effectiveFrame?.regionSet) {
                isFractionalPolEnabled = widgetStore.effectiveFrame.frameInfo.fileInfoExtended.stokes > 1;
            }
        }

        return (
            <ScrollingRow className="stokes-analysis-toolbar" isDraggable={true}>
                <RegionSelectorComponent widgetStore={this.props.widgetStore} onFrameChanged={this.handleFrameChanged} />
                <FormGroup label={"Frac. Pol."} inline={true} disabled={!isFractionalPolEnabled}>
                    <Switch checked={widgetStore.isFractionalPolVisible} onChange={this.handleFractionalPolChanged} disabled={!isFractionalPolEnabled} />
                </FormGroup>
                <ButtonGroup className="profile-buttons">
                    <Tooltip content="Smoothing">
                        <AnchorButton icon={<CustomIcon icon="smoothing" />} onClick={this.smoothingShortcutClick} />
                    </Tooltip>
                </ButtonGroup>
            </ScrollingRow>
        );
    }
}
