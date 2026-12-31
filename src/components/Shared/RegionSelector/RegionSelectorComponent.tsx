import * as React from "react";
import {FormGroup, HTMLSelect, type OptionProps} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";

import {RegionId, RegionsType} from "enums";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {ACTIVE_FILE_ID, type RegionWidgetStore} from "stores/Widgets";

import {ImageSelect} from "../ImageSelect/ImageSelect";

import "./RegionSelectorComponent.scss";

@observer
export class RegionSelectorComponent extends React.Component<{widgetStore: RegionWidgetStore; onFrameChanged?: (newFrame: FrameStore) => void}> {
    private handleFrameChanged = (changeEvent: React.ChangeEvent<HTMLSelectElement>) => {
        const appStore = AppStore.Instance;
        const widgetStore = this.props.widgetStore;
        if (appStore.activeFrame) {
            const selectedFileId = parseInt(changeEvent.target.value);
            widgetStore.setFileId(selectedFileId);
            if (widgetStore.effectiveFrame) {
                const fileId = widgetStore.effectiveFrame.frameInfo.fileId;
                if (fileId !== undefined) {
                    widgetStore.setRegionId(fileId, RegionId.ACTIVE);
                    if (this.props.onFrameChanged) {
                        this.props.onFrameChanged(widgetStore.effectiveFrame);
                    }
                }
            }
        }
    };

    private handleRegionChanged = (changeEvent: React.ChangeEvent<HTMLSelectElement>) => {
        const appStore = AppStore.Instance;
        const widgetStore = this.props.widgetStore;
        if (appStore.activeFrame && widgetStore.effectiveFrame) {
            const fileId = widgetStore.effectiveFrame.frameInfo.fileId;
            if (fileId !== undefined) {
                widgetStore.setFileId(fileId);
                widgetStore.setRegionId(fileId, parseInt(changeEvent.target.value));
            }
        }
    };

    public render() {
        const appStore = AppStore.Instance;
        const widgetStore = this.props.widgetStore;

        let isFrameSelectEnabled = false;
        let selectedFrameValue: number = ACTIVE_FILE_ID;
        if (appStore.activeFrame) {
            selectedFrameValue = widgetStore.fileId;
            isFrameSelectEnabled = true;
        }

        let isRegionSelectEnabled = false;
        let selectedValue: number = RegionId.ACTIVE;
        let regionOptions: OptionProps[] = [{value: RegionId.ACTIVE, label: "Active"}];

        if (widgetStore.effectiveFrame && widgetStore.effectiveFrame.regionSet) {
            if (widgetStore.type === RegionsType.CLOSED) {
                regionOptions = regionOptions.concat([{value: RegionId.IMAGE, label: "Image"}]);
            }

            let fiteredRegions: RegionStore[];
            const regions = widgetStore.effectiveFrame.regionSet.regions;

            switch (widgetStore.type) {
                case RegionsType.CLOSED:
                    fiteredRegions = regions.filter(r => !r.isTemporary && r.isClosedRegion);
                    break;
                case RegionsType.CLOSED_AND_POINT:
                    fiteredRegions = regions.filter(r => !r.isTemporary && (r.isClosedRegion || r.regionType === CARTA.RegionType.POINT));
                    break;
                case RegionsType.POINT_AND_LINES:
                    fiteredRegions = regions.filter(r => !r.isTemporary && (r.regionType === CARTA.RegionType.POINT || r.regionType === CARTA.RegionType.LINE || r.regionType === CARTA.RegionType.POLYLINE));
                    break;
                default:
                    fiteredRegions = regions;
            }

            regionOptions = regionOptions.concat(
                fiteredRegions.map(r => {
                    return {value: r.regionId, label: r.nameString};
                })
            );

            if (widgetStore.type === RegionsType.CLOSED_AND_POINT && regionOptions.length === 1) {
                regionOptions = regionOptions.concat([{value: RegionId.CURSOR, label: "Cursor"}]);
            }

            const fileId = widgetStore.effectiveFrame.frameInfo.fileId;
            selectedValue = fileId !== undefined ? (widgetStore.regionIdMap.get(fileId) ?? RegionId.ACTIVE) : RegionId.ACTIVE;
            isRegionSelectEnabled = true;
        }

        let frameClassName = "unlinked-to-selected";
        let regionClassName = "unlinked-to-selected";
        const linkedClass = "linked-to-selected";

        if (widgetStore.isEffectiveFrameEqualToActiveFrame && widgetStore.fileId !== ACTIVE_FILE_ID) {
            frameClassName = AppStore.Instance.isDarkTheme ? `${linkedClass} dark-theme` : linkedClass;
        }

        if (widgetStore.isMatchingSelectedRegion && selectedValue !== undefined && selectedValue !== RegionId.ACTIVE) {
            regionClassName = AppStore.Instance.isDarkTheme ? `${linkedClass} dark-theme` : linkedClass;
        }

        return (
            <React.Fragment>
                <FormGroup label={"Image"} inline={true} disabled={!isFrameSelectEnabled}>
                    <ImageSelect
                        className={frameClassName}
                        value={selectedFrameValue}
                        options={widgetStore.frameOptions}
                        onChange={this.handleFrameChanged}
                        disabled={!isFrameSelectEnabled}
                        style={{width: "100px"}}
                        data-testid="image-dropdown"
                    />
                </FormGroup>
                <FormGroup label={"Region"} inline={true} disabled={!isRegionSelectEnabled}>
                    <HTMLSelect className={regionClassName} value={selectedValue} options={regionOptions} onChange={this.handleRegionChanged} disabled={!isRegionSelectEnabled} data-testid="region-dropdown" />
                </FormGroup>
            </React.Fragment>
        );
    }
}
