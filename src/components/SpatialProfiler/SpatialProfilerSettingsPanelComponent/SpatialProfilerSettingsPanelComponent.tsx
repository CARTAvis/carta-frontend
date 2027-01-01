import * as React from "react";
import {FormGroup, Tab, Tabs} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {autorun, type IReactionDisposer} from "mobx";
import {observer} from "mobx-react";

import {LinePlotSettingsPanelComponent, type LinePlotSettingsPanelComponentProps, SafeNumericInput, ScrollShadow, SmoothingSettingsComponent} from "components/Shared";
import {HelpType, RegionId, SpatialProfilerSettingsTabs} from "enums";
import {type LineKey} from "models";
import {AppStore, type DefaultWidgetConfig, type WidgetProps, WidgetsStore} from "stores";
import {LINE_REGION_SAMPLE_WIDTH_MAX, LINE_REGION_SAMPLE_WIDTH_MIN} from "stores/Frame";
import {regionNumberOf} from "stores/Frame/Region/RegionIds";
import {type SpatialProfileWidgetStore} from "stores/Widgets";
import {parseNumber} from "utilities";

import "./SpatialProfilerSettingsPanelComponent.scss";

@observer
export class SpatialProfilerSettingsPanelComponent extends React.Component<WidgetProps> {
    private widgetId: string;
    private floatingSettingsId: string | undefined;
    private cachedWidgetStore: SpatialProfileWidgetStore | null = null;
    private readonly disposers: IReactionDisposer[] = [];

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "spatial-profiler-floating-settings",
            type: "floating-settings",
            minWidth: 280,
            minHeight: 225,
            defaultWidth: 400,
            defaultHeight: 450,
            title: "spatial-profiler-settings",
            isCloseable: true,
            parentId: "spatial-profiler",
            parentType: "spatial-profiler",
            helpType: [HelpType.SPATIAL_PROFILER_SETTINGS_STYLING, HelpType.SPATIAL_PROFILER_SETTINGS_SMOOTHING, HelpType.SPATIAL_PROFILER_SETTINGS_COMPUTATION]
        };
    }

    get widgetStore(): SpatialProfileWidgetStore | null {
        if (!this.cachedWidgetStore) {
            this.cachedWidgetStore = WidgetsStore.Instance.spatialProfileWidgets.get(this.widgetId) ?? null;
        }
        return this.cachedWidgetStore;
    }

    constructor(props: WidgetProps) {
        super(props);
        this.widgetId = props.id;
        this.floatingSettingsId = props.floatingSettingsId;

        const appStore = AppStore.Instance;
        // Update widget title when region or coordinate changes
        this.disposers.push(
            autorun(() => {
                if (this.floatingSettingsId) {
                    if (this.widgetStore) {
                        const coordinate = this.widgetStore.coordinate;
                        if (appStore && coordinate) {
                            const coordinateString = this.widgetStore.isLineOrPolyline ? "" : coordinate.toUpperCase();
                            const regionString = this.widgetStore.effectiveRegionId === RegionId.CURSOR ? "Cursor" : `Region #${regionNumberOf(this.widgetStore.effectiveRegionId)}`;
                            appStore.widgetsStore.setWidgetTitle(this.floatingSettingsId, `${coordinateString} Spatial Profile Settings: ${regionString}`);
                        }
                    } else {
                        appStore.widgetsStore.setWidgetTitle(this.floatingSettingsId, `X Spatial Profile Settings: Cursor`);
                    }
                }
            })
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    handleWcsAxisChanged = (changeEvent: React.ChangeEvent<HTMLInputElement>) => {
        this.widgetStore?.setWcsAxisVisible(changeEvent.target.checked);
    };

    handleMeanRmsChanged = (changeEvent: React.ChangeEvent<HTMLInputElement>) => {
        this.widgetStore?.setMeanRmsVisible(changeEvent.target.checked);
    };

    handleCoordinateChanged = (changeEvent: React.ChangeEvent<HTMLSelectElement>) => {
        this.widgetStore?.setCoordinate(changeEvent.target.value);
    };

    handleXMinChange = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return;
        }

        const minX = parseNumber(widgetStore.minX, widgetStore.linePlotInitXYBoundaries.minXVal);
        const maxX = parseNumber(widgetStore.maxX, widgetStore.linePlotInitXYBoundaries.maxXVal);
        if (minX === undefined || maxX === undefined) {
            return;
        }
        if (isFinite(val) && val !== minX && val < maxX) {
            widgetStore.setXBounds(val, maxX);
        } else {
            ev.currentTarget.value = minX.toString();
        }
    };

    handleXMaxChange = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return;
        }

        const minX = parseNumber(widgetStore.minX, widgetStore.linePlotInitXYBoundaries.minXVal);
        const maxX = parseNumber(widgetStore.maxX, widgetStore.linePlotInitXYBoundaries.maxXVal);
        if (minX === undefined || maxX === undefined) {
            return;
        }
        if (isFinite(val) && val !== maxX && val > minX) {
            widgetStore.setXBounds(minX, val);
        } else {
            ev.currentTarget.value = maxX.toString();
        }
    };

    handleYMinChange = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return;
        }

        const minY = parseNumber(widgetStore.minY, widgetStore.linePlotInitXYBoundaries.minYVal);
        const maxY = parseNumber(widgetStore.maxY, widgetStore.linePlotInitXYBoundaries.maxYVal);
        if (minY === undefined || maxY === undefined) {
            return;
        }
        if (isFinite(val) && val !== minY && val < maxY) {
            widgetStore.setYBounds(val, maxY);
        } else {
            ev.currentTarget.value = minY.toString();
        }
    };

    handleYMaxChange = (ev: React.KeyboardEvent<HTMLInputElement>) => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return;
        }

        const minY = parseNumber(widgetStore.minY, widgetStore.linePlotInitXYBoundaries.minYVal);
        const maxY = parseNumber(widgetStore.maxY, widgetStore.linePlotInitXYBoundaries.maxYVal);
        if (minY === undefined || maxY === undefined) {
            return;
        }
        if (isFinite(val) && val !== maxY && val > minY) {
            widgetStore.setYBounds(minY, val);
        } else {
            ev.currentTarget.value = maxY.toString();
        }
    };

    handleSelectedTabChanged = (newTabId: string | number) => {
        this.widgetStore?.setSettingsTabId(Number.parseInt(newTabId.toString()));
    };

    render() {
        const widgetStore = this.widgetStore;
        if (!widgetStore) {
            return null;
        }

        const lineRegionSampleWidth = widgetStore.effectiveRegion?.lineRegionSampleWidth;
        const profileCoordinateOptions = [
            {
                value: "x",
                label: "X"
            },
            {
                value: "y",
                label: "Y"
            }
        ];

        const lineSettingsProps: LinePlotSettingsPanelComponentProps = {
            lineColorMap: new Map<LineKey, string>([["Primary", widgetStore.primaryLineColor]]),
            lineOptions: [{value: "Primary", label: "Primary"}],
            lineWidth: widgetStore.lineWidth,
            plotType: widgetStore.plotType,
            linePlotPointSize: widgetStore.linePlotPointSize,
            shouldShowWCSAxis: widgetStore.isWcsAxisVisible,
            isShowWCSAxisDisabled: this.widgetStore.effectiveRegion ? this.widgetStore.effectiveRegion.regionType !== CARTA.RegionType.POINT : false,
            setLineColor: (lineKey: LineKey, color: string) => widgetStore.setPrimaryLineColor(color),
            setLineWidth: widgetStore.setLineWidth,
            setLinePlotPointSize: widgetStore.setLinePlotPointSize,
            handleWcsAxisChanged: this.handleWcsAxisChanged,
            setPlotType: widgetStore.setPlotType,
            isMeanRmsVisible: widgetStore.isMeanRmsVisible,
            handleMeanRmsChanged: this.handleMeanRmsChanged,
            isAutoScaledX: widgetStore.isAutoScaledX,
            isAutoScaledY: widgetStore.isAutoScaledY,
            clearXYBounds: widgetStore.clearXYBounds,
            userSelectedCoordinate: widgetStore.coordinate,
            handleCoordinateChanged: this.handleCoordinateChanged,
            profileCoordinateOptions: profileCoordinateOptions,
            xMinVal: parseNumber(widgetStore.minX, widgetStore.linePlotInitXYBoundaries.minXVal),
            handleXMinChange: this.handleXMinChange,
            xMaxVal: parseNumber(widgetStore.maxX, widgetStore.linePlotInitXYBoundaries.maxXVal),
            handleXMaxChange: this.handleXMaxChange,
            yMinVal: parseNumber(widgetStore.minY, widgetStore.linePlotInitXYBoundaries.minYVal),
            handleYMinChange: this.handleYMinChange,
            yMaxVal: parseNumber(widgetStore.maxY, widgetStore.linePlotInitXYBoundaries.maxYVal),
            handleYMaxChange: this.handleYMaxChange
        };
        return (
            <ScrollShadow>
                <div className="spatial-profiler-settings">
                    <Tabs id="spatialSettingTabs" selectedTabId={widgetStore.settingsTabId} onChange={this.handleSelectedTabChanged}>
                        <Tab id={SpatialProfilerSettingsTabs.STYLING} title="Styling" panel={<LinePlotSettingsPanelComponent {...lineSettingsProps} />} />
                        <Tab id={SpatialProfilerSettingsTabs.SMOOTHING} title="Smoothing" panel={<SmoothingSettingsComponent smoothingStore={widgetStore.smoothingStore} />} />
                        <Tab
                            id={SpatialProfilerSettingsTabs.COMPUTATION}
                            title="Computation"
                            data-testid="spatial-profiler-computation-tab"
                            panel={
                                <FormGroup label={"Width"} inline={true}>
                                    <SafeNumericInput
                                        min={LINE_REGION_SAMPLE_WIDTH_MIN}
                                        max={LINE_REGION_SAMPLE_WIDTH_MAX}
                                        stepSize={1}
                                        disabled={!widgetStore.effectiveRegion}
                                        value={lineRegionSampleWidth}
                                        onValueChange={value => widgetStore.setLineRegionSampleWidth(value)}
                                        data-testid="spatial-profiler-line-width-input"
                                    />
                                </FormGroup>
                            }
                        />
                    </Tabs>
                </div>
            </ScrollShadow>
        );
    }
}
