import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {Polarizations, RegionId, RegionsType} from "enums";
import {type Persisted, VALID_COORDINATES, type WorkspaceConfigurableWidget, type WorkspaceIdReader, type WorkspaceIdWriter, type WorkspaceLayoutConfigurable, type WorkspaceStatsWidgetConfig} from "models";
import {AppStore} from "stores";
import {type RequirementsMap, requirementsOfRegion, type StatsConfig} from "stores/RegionAnalysis/RegionRequirements";
import {RegionWidgetStore} from "stores/Widgets";

/** The settings that a statistics widget saves in the layout copy of a workspace. A regular layout saves no settings for it. */
export interface StatsWidgetConfig {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
}

export class StatsWidgetStore extends RegionWidgetStore implements WorkspaceLayoutConfigurable<StatsWidgetConfig>, WorkspaceConfigurableWidget<WorkspaceStatsWidgetConfig> {
    widgetId: string = "";
    @observable coordinate: string = "z";

    @computed get tabTitle(): string {
        if (!this.effectiveFrame) {
            return "Statistics";
        }
        const selectedString = this.isMatchingSelectedRegion ? "(Active)" : "";
        return `Statistics: ${this.effectiveRegionInfo ?? "Unknown"} ${selectedString}`;
    }

    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceStatsWidgetConfig => ({...this.toWorkspaceBinding(ids), coordinate: this.coordinate});

    public applyWorkspaceBinding = (config: WorkspaceStatsWidgetConfig, ids: WorkspaceIdReader): string[] => this.applyWorkspaceBindingOf(config, ids);

    public applyWorkspaceView = (): void => {};

    public applyWorkspaceConfig = (config: WorkspaceStatsWidgetConfig): string[] => {
        if (config.coordinate === undefined || config.coordinate === this.coordinate) {
            return [];
        }
        if (!VALID_COORDINATES.includes(config.coordinate)) {
            return [`it cannot be taken in the Stokes ${config.coordinate}`];
        }
        this.setCoordinate(config.coordinate);
        return [];
    };

    @action setCoordinate = (coordinate: string) => {
        // Check coordinate validity
        if (VALID_COORDINATES.indexOf(coordinate) !== -1) {
            this.coordinate = coordinate;
        }
    };

    @computed get effectivePolarization(): Polarizations | undefined {
        if (this.coordinate === "z") {
            return this.effectiveFrame?.requiredPolarization;
        } else {
            return Polarizations[this.coordinate.substring(0, this.coordinate.length - 1)];
        }
    }

    constructor() {
        super(RegionsType.CLOSED);
        makeObservable(this);
    }

    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<StatsWidgetConfig>): void => {
        if (typeof widgetSettings?.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
    };

    public toWorkspaceLayoutConfig = (): StatsWidgetConfig => ({widgetId: this.widgetId});

    /** The statistics that the widgets show of each region */
    public static calculateRequirementsMap(widgetsMap: Map<string, StatsWidgetStore>): RequirementsMap<StatsConfig[]> {
        const requirements: RequirementsMap<StatsConfig[]> = new Map();
        const statsTypes = AppStore.Instance.preferenceStore.statistics.filter(type => typeof type === "number") as CARTA.StatsType[];

        widgetsMap.forEach(({effectiveFrame, effectiveRegionId, coordinate}) => {
            const region = effectiveFrame?.regionSet?.regions.find(r => r.regionId === effectiveRegionId);
            if (effectiveFrame?.regionSet && effectiveRegionId !== null && (effectiveRegionId === RegionId.IMAGE || region?.isClosedRegion)) {
                const configs = requirementsOfRegion(requirements, effectiveFrame.frameInfo.fileId, effectiveRegionId);
                if (!configs.some(config => config.coordinate === coordinate)) {
                    configs.push({coordinate, statsTypes: [...statsTypes]});
                }
            }
        });
        return requirements;
    }
}
