import * as React from "react";
import {Classes, HotkeysProvider, OverlaysProvider, PortalProvider} from "@blueprintjs/core";
import classNames from "classnames";
import {type Action, Actions, type BorderNode, DockLocation, type ITabRenderValues, type ITabSetRenderValues, type Model, type Node as LayoutNode, Orientation, Rect, type TabNode, type TabSetNode} from "flexlayout-react";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";
import {Observer} from "mobx-react";

import {
    AnimatorComponent,
    CatalogOverlayComponent,
    CatalogPlotComponent,
    ChannelMapControlComponent,
    CursorInfoComponent,
    FloatingWidgetComponent,
    HistogramComponent,
    ImageViewComponent,
    LayerListComponent,
    LogComponent,
    PlaceholderComponent,
    PvGeneratorComponent,
    PvPreviewComponent,
    RegionListComponent,
    RenderConfigComponent,
    SpatialProfilerComponent,
    SpectralLineQueryComponent,
    SpectralProfilerComponent,
    StatsComponent,
    StokesAnalysisComponent
} from "components";
import {PopoutConnection} from "components/PopoutConnection";
import {AppToaster, WarningToast} from "components/Shared";
import {CatalogPlotType, HelpType, ImagePanelMode, ImageType, WidgetType, WorkspaceIssueEffect, WorkspaceItemKind} from "enums";
import {
    type ConfigurableStore,
    CreateWidgetButton,
    type DefaultWidgetConfig,
    FlexLayoutDomMarker,
    getWidgetMap,
    type IdentifiedWidgetStore,
    IMAGE_NOT_RESTORED,
    type LayoutPersistence,
    type Persisted,
    REGION_NOT_RESTORED,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceIssue,
    type WorkspaceLayoutConfigurable,
    type WorkspacePlotWidgetConfig
} from "models";
import {canPopoutWidget, hasPopoutButton} from "models/Layout/FlexLayoutModelFactory";
import {AppStore, CatalogStore, HelpStore, LayoutStore} from "stores";
import {
    ACTIVE_FILE_ID,
    type AnimatorWidgetStore,
    type CatalogPlotLayoutSettings,
    CatalogPlotWidgetStore,
    type CatalogPlotWidgetStoreProps,
    type CatalogWidgetLayoutSettings,
    type CatalogWidgetRegularLayoutSettings,
    CatalogWidgetStore,
    type EmptyWidgetStore,
    type HistogramWidgetStore,
    type LayerListWidgetStore,
    type PvGeneratorWidgetStore,
    RegionWidgetStore,
    type RenderConfigWidgetStore,
    type SpatialProfileWidgetStore,
    type SpectralLineQueryWidgetStore,
    type SpectralProfileWidgetStore,
    type StatsWidgetStore,
    type StokesAnalysisWidgetStore
} from "stores/Widgets";
import {acceptPopoutElements, applyPopoutTheme, areOnSameScreen, copyStylesToPopoutWindow, fitPopoutWindow, keepOnScreenOf, openPopoutWindow, POPOUT_BLOCKED_MESSAGE, smoothStepOffset} from "utilities";

export type {DefaultWidgetConfig} from "models";

export class WidgetConfig implements DefaultWidgetConfig {
    private static nextRenderKey = 0;

    id: string;
    /**
     * A key that is unique to this config. A layout replaces each widget and its store, and keeps
     * the same widget ID. A floating widget uses this key, so the widget is mounted again and its
     * component uses the new store.
     */
    readonly renderKey = `${WidgetConfig.nextRenderKey++}`;
    readonly type: string;
    readonly minWidth: number;
    readonly minHeight: number;
    @observable defaultWidth: number;
    @observable defaultHeight: number;
    @observable defaultX?: number;
    @observable defaultY?: number;
    readonly isCloseable: boolean;
    @observable title?: string;
    parentId?: string;
    parentType?: string;
    helpType?: HelpType | HelpType[];
    componentId?: string;

    @action setDefaultPosition = (x: number, y: number) => {
        this.defaultX = x;
        this.defaultY = y;
    };

    @action setDefaultSize = (w: number, h: number) => {
        this.defaultWidth = w;
        this.defaultHeight = h;
    };

    constructor(id: string, defaultConfig: DefaultWidgetConfig) {
        this.id = id;
        this.type = defaultConfig.type;
        this.minWidth = defaultConfig.minWidth;
        this.minHeight = defaultConfig.minHeight;
        this.defaultWidth = defaultConfig.defaultWidth || defaultConfig.minWidth;
        this.defaultHeight = defaultConfig.defaultHeight || defaultConfig.minHeight;
        this.defaultX = defaultConfig.defaultX;
        this.defaultY = defaultConfig.defaultY;
        this.isCloseable = defaultConfig.isCloseable;
        this.title = defaultConfig.title;
        this.parentId = defaultConfig.parentId;
        this.parentType = defaultConfig.parentType;
        this.helpType = defaultConfig.helpType;
        this.componentId = defaultConfig.componentId;
        makeObservable(this);
    }
}

/* eslint-disable @typescript-eslint/naming-convention */
export class WidgetProps {
    id: string;
    docked: boolean;
    floatingSettingsId?: string;
}
/* eslint-enable @typescript-eslint/naming-convention */

interface Disposable {
    dispose(): void;
}

interface PopoutPositionInfo {
    parentTabsetId: string;
    tabIndex: number;
    wasAlone: boolean;
    grandparentId: string;
    tabsetIndexInParent: number;
    /** The sizes in the row of the widget, by node ID, before it popped out. */
    rowWeights: Map<string, number>;
    tabsetWeight: number;
    siblingTabsetId?: string;
    wasBeforeSibling?: boolean;
    grandparentOrientation: string;
}

export class WidgetsStore {
    private static staticInstance: WidgetsStore;

    public static get Instance() {
        if (!WidgetsStore.staticInstance) {
            WidgetsStore.staticInstance = new WidgetsStore();
        }
        return WidgetsStore.staticInstance;
    }

    // Floating widgets
    @observable floatingWidgets: WidgetConfig[] = [];
    // Widget Stores
    @observable renderConfigWidgets: Map<string, RenderConfigWidgetStore> = new Map<string, RenderConfigWidgetStore>();
    @observable spatialProfileWidgets: Map<string, SpatialProfileWidgetStore> = new Map<string, SpatialProfileWidgetStore>();
    @observable spectralProfileWidgets: Map<string, SpectralProfileWidgetStore> = new Map<string, SpectralProfileWidgetStore>();
    @observable statsWidgets: Map<string, StatsWidgetStore> = new Map<string, StatsWidgetStore>();
    @observable histogramWidgets: Map<string, HistogramWidgetStore> = new Map<string, HistogramWidgetStore>();
    @observable layerListWidgets: Map<string, LayerListWidgetStore> = new Map<string, LayerListWidgetStore>();
    @observable logWidgets: Map<string, EmptyWidgetStore> = new Map<string, EmptyWidgetStore>();
    @observable regionListWidgets: Map<string, EmptyWidgetStore> = new Map<string, EmptyWidgetStore>();
    @observable animatorWidgets: Map<string, AnimatorWidgetStore> = new Map<string, AnimatorWidgetStore>();
    @observable channelMapControlWidgets: Map<string, EmptyWidgetStore> = new Map<string, EmptyWidgetStore>();
    @observable stokesAnalysisWidgets: Map<string, StokesAnalysisWidgetStore> = new Map<string, StokesAnalysisWidgetStore>();
    @observable floatingSettingsWidgets: Map<string, string> = new Map<string, string>();
    /** The windows of the settings panels that are popped out, by the ID of the panel. The panels stay in `floatingWidgets`. */
    @observable.shallow settingsPopoutWindows: Map<string, Window> = new Map();
    /** The IDs of the settings panels that have a window only because their widget is on another screen. */
    @observable.shallow settingsBesideOwner: Set<string> = new Set();
    /** The windows of settings panels that are still loading, by the ID of the panel. */
    private settingsRequests: Map<string, {panel: WidgetConfig; result: Promise<boolean>}> = new Map();
    // Widget state is keyed by the catalog overlay component, not by the catalog file.
    @observable catalogWidgets: Map<string, CatalogWidgetStore> = new Map<string, CatalogWidgetStore>();
    @observable catalogPlotWidgets: Map<string, CatalogPlotWidgetStore> = new Map<string, CatalogPlotWidgetStore>();
    @observable spectralLineQueryWidgets: Map<string, SpectralLineQueryWidgetStore> = new Map<string, SpectralLineQueryWidgetStore>();
    @observable cursorInfoWidgets: Map<string, EmptyWidgetStore> = new Map<string, EmptyWidgetStore>();
    @observable pvGeneratorWidgets: Map<string, PvGeneratorWidgetStore> = new Map<string, PvGeneratorWidgetStore>();

    private widgetsMap: Map<string, Map<string, object>>;
    private defaultFloatingWidgetOffset: number;
    /** The table split of each catalog that the regular layout being applied has set the style of, by the file ID. */
    private readonly layoutTableSeparatorPositions = new Map<number, string>();
    /** The catalog widgets of the regular layout being applied that name no catalog, and so show the catalog with the file ID 1. */
    private layoutCatalogWidgetsOnFirstCatalog: CatalogWidgetStore[] = [];
    /** The file IDs of the display stores that a regular layout made for catalogs that were not open. */
    private readonly layoutDisplayStoreFileIds = new Set<number>();
    /** The reactions that keep the tabs of restored widgets named, by the component ID. */
    private readonly tabTitleDisposers = new Map<string, IReactionDisposer>();
    private beingUnpinned: Set<string> = new Set();
    private popoutPositions: Map<string, PopoutPositionInfo> = new Map();
    private floatingOriginPopouts: Map<string, WidgetConfig> = new Map();
    /** The sizes that widgets get in their new windows, by widget ID, until the windows show them. */
    private newPopoutSizes: Map<string, {width: number; height: number}> = new Map();

    private static readonly ShowCogWidgets = ["image-view", "spatial-profiler", "spectral-profiler", "histogram", "render-config", "stokes", "catalog-overlay", "layer-list", "animator"];
    private static readonly ImageViewerRestoredHeightPercent = smoothStepOffset(window.innerHeight, 720, 1080, 65, 75); // modify layoutConfig.ts as well if changing this
    private static readonly HideHelpButtonWidgets = ["pv-preview"];

    public readonly CARTAWidgets = new Map<WidgetType, {isCustomIcon: boolean; icon: string; onClick: () => void; widgetConfig: DefaultWidgetConfig}>([
        [
            WidgetType.Region,
            {
                isCustomIcon: true,
                icon: "regionList",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(RegionListComponent.WidgetConfig.type),
                widgetConfig: RegionListComponent.WidgetConfig
            }
        ],
        [WidgetType.Log, {isCustomIcon: false, icon: "application", onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(LogComponent.WidgetConfig.type), widgetConfig: LogComponent.WidgetConfig}],
        [
            WidgetType.SpatialProfiler,
            {
                isCustomIcon: true,
                icon: "spatialProfiler",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(SpatialProfilerComponent.WidgetConfig.type),
                widgetConfig: SpatialProfilerComponent.WidgetConfig
            }
        ],
        [
            WidgetType.SpectralProfiler,
            {
                isCustomIcon: true,
                icon: "spectralProfiler",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(SpectralProfilerComponent.WidgetConfig.type),
                widgetConfig: SpectralProfilerComponent.WidgetConfig
            }
        ],
        [
            WidgetType.Statistics,
            {
                isCustomIcon: false,
                icon: "calculator",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(StatsComponent.WidgetConfig.type),
                widgetConfig: StatsComponent.WidgetConfig
            }
        ],
        [
            WidgetType.Histogram,
            {
                isCustomIcon: false,
                icon: "timeline-bar-chart",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(HistogramComponent.WidgetConfig.type),
                widgetConfig: HistogramComponent.WidgetConfig
            }
        ],
        [
            WidgetType.Animator,
            {
                isCustomIcon: false,
                icon: "video",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(AnimatorComponent.WidgetConfig.type),
                widgetConfig: AnimatorComponent.WidgetConfig
            }
        ],
        [
            WidgetType.ChannelMapControl,
            {
                isCustomIcon: false,
                icon: "heat-grid",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(ChannelMapControlComponent.WidgetConfig.type),
                widgetConfig: ChannelMapControlComponent.WidgetConfig
            }
        ],
        [
            WidgetType.RenderConfig,
            {
                isCustomIcon: false,
                icon: "style",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(RenderConfigComponent.WidgetConfig.type),
                widgetConfig: RenderConfigComponent.WidgetConfig
            }
        ],
        [
            WidgetType.StokesAnalysis,
            {
                isCustomIcon: true,
                icon: "stokes",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(StokesAnalysisComponent.WidgetConfig.type),
                widgetConfig: StokesAnalysisComponent.WidgetConfig
            }
        ],
        [
            WidgetType.ImageList,
            {
                isCustomIcon: false,
                icon: "layers",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(LayerListComponent.WidgetConfig.type),
                widgetConfig: LayerListComponent.WidgetConfig
            }
        ],
        [
            WidgetType.Catalog,
            {
                isCustomIcon: false,
                icon: "heatmap",
                onClick: () => WidgetsStore.Instance.reloadFloatingCatalogWidget(),
                widgetConfig: CatalogOverlayComponent.WidgetConfig
            }
        ],
        [
            WidgetType.SpectralLineQuery,
            {
                isCustomIcon: true,
                icon: "spectralLineQuery",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(SpectralLineQueryComponent.WidgetConfig.type),
                widgetConfig: SpectralLineQueryComponent.WidgetConfig
            }
        ],
        [
            WidgetType.CursorInfo,
            {
                isCustomIcon: true,
                icon: "cursor",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(CursorInfoComponent.WidgetConfig.type),
                widgetConfig: CursorInfoComponent.WidgetConfig
            }
        ],
        [
            WidgetType.PvGenerator,
            {
                isCustomIcon: true,
                icon: "pv",
                onClick: () => WidgetsStore.Instance.createFloatingWidgetOfType(PvGeneratorComponent.WidgetConfig.type),
                widgetConfig: PvGeneratorComponent.WidgetConfig
            }
        ]
    ]);

    @action public removeFrameFromRegionWidgets(fileId: number = ACTIVE_FILE_ID) {
        this.widgetsMap.forEach(widgets => {
            widgets.forEach(widgetStore => {
                if (widgetStore instanceof RegionWidgetStore) {
                    if (fileId === ACTIVE_FILE_ID) {
                        widgetStore.clearRegionMap();
                        widgetStore.setFileId(ACTIVE_FILE_ID);
                    } else {
                        widgetStore.clearFrameEntry(fileId);
                        if (widgetStore.fileId === fileId) {
                            widgetStore.setFileId(ACTIVE_FILE_ID);
                        }
                    }
                }
            });
        });
    }

    @action public removeRegionFromRegionWidgets = (fileId: number, regionId: number) => {
        this.widgetsMap.forEach(widgets => {
            widgets.forEach(widgetStore => {
                if (widgetStore instanceof RegionWidgetStore) {
                    const selectedRegionId = widgetStore.regionIdMap.get(fileId);
                    // remove entry from map if it matches the deleted region
                    if (isFinite(selectedRegionId ?? NaN) && selectedRegionId === regionId) {
                        widgetStore.clearFrameEntry(fileId);
                    }
                }
            });
        });
    };

    @action public removeRegionsFromRegionWidgetsByFrame = (fileId: number) => {
        this.widgetsMap.forEach(widgets => {
            widgets.forEach(widgetStore => {
                if (widgetStore instanceof RegionWidgetStore) {
                    if (widgetStore.regionIdMap.has(fileId)) {
                        widgetStore.clearFrameEntry(fileId);
                    }
                }
            });
        });
    };

    public static resetWidgetPlotXYBounds(storeMap: Map<string, SpatialProfileWidgetStore | SpectralProfileWidgetStore | HistogramWidgetStore | StokesAnalysisWidgetStore>, fileId: number = ACTIVE_FILE_ID) {
        if (fileId === ACTIVE_FILE_ID) {
            storeMap.forEach(widgetStore => widgetStore.clearXYBounds());
        } else {
            storeMap.forEach(widgetStore => {
                if (widgetStore.fileId === fileId) {
                    widgetStore.clearXYBounds();
                }
            });
        }
    }

    private constructor() {
        makeObservable(this);

        this.widgetsMap = new Map<string, Map<string, object>>([
            [SpatialProfilerComponent.WidgetConfig.type, this.spatialProfileWidgets],
            [SpectralProfilerComponent.WidgetConfig.type, this.spectralProfileWidgets],
            [StatsComponent.WidgetConfig.type, this.statsWidgets],
            [HistogramComponent.WidgetConfig.type, this.histogramWidgets],
            [RenderConfigComponent.WidgetConfig.type, this.renderConfigWidgets],
            [AnimatorComponent.WidgetConfig.type, this.animatorWidgets],
            [ChannelMapControlComponent.WidgetConfig.type, this.channelMapControlWidgets],
            [LayerListComponent.WidgetConfig.type, this.layerListWidgets],
            [LogComponent.WidgetConfig.type, this.logWidgets],
            [RegionListComponent.WidgetConfig.type, this.regionListWidgets],
            [StokesAnalysisComponent.WidgetConfig.type, this.stokesAnalysisWidgets],
            [CatalogOverlayComponent.WidgetConfig.type, this.catalogWidgets],
            [CatalogPlotComponent.WidgetConfig.type, this.catalogPlotWidgets],
            [SpectralLineQueryComponent.WidgetConfig.type, this.spectralLineQueryWidgets],
            [CursorInfoComponent.WidgetConfig.type, this.cursorInfoWidgets],
            [PvGeneratorComponent.WidgetConfig.type, this.pvGeneratorWidgets]
        ]);

        this.defaultFloatingWidgetOffset = 100;

        reaction(() => this.imageViewWidgetTitle, this.updateImageWidgetTitle);

        // A settings panel closes with its widget, or with its layout, and its window must not stay.
        reaction(
            () => this.floatingWidgets.map(widget => widget.id),
            ids => [...this.settingsPopoutWindows.keys()].filter(id => !ids.includes(id)).forEach(this.putBackSettings)
        );
        // The main window draws the panels in their windows, so none of them can stay without it.
        window.addEventListener("pagehide", () => this.settingsPopoutWindows.forEach(popoutWindow => popoutWindow.close()));
    }

    private getNextId = (defaultId: string) => {
        const widgets = this.widgetsMap.get(defaultId);
        if (!widgets) {
            return null;
        }

        // Find the next appropriate ID
        let nextIndex = 0;
        while (true) {
            const nextId = `${defaultId}-${nextIndex}`;
            const isRetainedCatalogPlot = defaultId === CatalogPlotComponent.WidgetConfig.type && CatalogStore.Instance.widgetBindings.isWidgetIdReserved(nextId);
            if (!widgets.has(nextId) && !isRetainedCatalogPlot) {
                return nextId;
            }
            nextIndex++;
        }
    };

    // Find the next appropriate ID in array
    private getNextSettingId = (defaultId: string, parentId: string) => {
        const floatingSettingsWidgets = this.floatingSettingsWidgets;
        if (!floatingSettingsWidgets) {
            return null;
        }
        let isSettingShown = false;
        floatingSettingsWidgets.forEach(value => {
            if (value === parentId) {
                isSettingShown = true;
            }
        });
        if (isSettingShown) {
            return null;
        }
        let nextIndex = 0;
        while (true) {
            const nextId = `${parentId}-${defaultId}-${nextIndex}`;
            if (!floatingSettingsWidgets.has(nextId)) {
                return nextId;
            }
            nextIndex++;
        }
    };

    private getFloatingWidgetOffset = (): number => {
        this.defaultFloatingWidgetOffset += 25;
        this.defaultFloatingWidgetOffset = ((this.defaultFloatingWidgetOffset - 100) % 300) + 100;
        return this.defaultFloatingWidgetOffset;
    };

    private static isDisposable = (store: unknown): store is Disposable => {
        return typeof (store as Disposable | undefined)?.dispose === "function";
    };

    private static isIdentified = (store: unknown): store is IdentifiedWidgetStore => {
        return typeof (store as IdentifiedWidgetStore | undefined)?.widgetId === "string";
    };

    /** Returns a widget ID that no other widget uses. Starts from the preferred ID. */
    private uniqueWidgetId(preferredId: string): string {
        const taken = new Set<string>();
        this.widgetsMap.forEach(widgets =>
            widgets.forEach(widgetStore => {
                if (WidgetsStore.isIdentified(widgetStore)) {
                    taken.add(widgetStore.widgetId);
                }
            })
        );
        let widgetId = preferredId;
        for (let index = 1; taken.has(widgetId); index++) {
            widgetId = `${preferredId}-${index}`;
        }
        return widgetId;
    }

    private static isWorkspaceConfigurable = (store: unknown): store is WorkspaceConfigurableWidget<WorkspacePlotWidgetConfig> => {
        return WidgetsStore.isIdentified(store) && typeof (store as Partial<WorkspaceConfigurableWidget<unknown>>).toWorkspaceConfig === "function";
    };

    /** What each profile, analysis and statistics widget shows, by the widget ID. */
    public savedPlotWidgets(ids: WorkspaceIdWriter): Record<string, WorkspacePlotWidgetConfig> {
        const saved: Record<string, WorkspacePlotWidgetConfig> = {};
        this.widgetsMap.forEach((widgets, widgetType) =>
            widgets.forEach(widgetStore => {
                if (WidgetsStore.isWorkspaceConfigurable(widgetStore)) {
                    saved[widgetStore.widgetId] = {...widgetStore.toWorkspaceConfig(ids), type: widgetType} as WorkspacePlotWidgetConfig;
                }
            })
        );
        return saved;
    }

    /**
     * Points each profile, analysis and statistics widget at the image and region that the
     * workspace saved. {@link restorePlotWidgets} applies what the widgets show after they settle.
     */
    @action public restorePlotWidgetBindings(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined, ids: WorkspaceIdReader, only?: (config: WorkspacePlotWidgetConfig) => boolean): WorkspaceIssue[] {
        return this.restorePlotWidgetsBy(plotWidgets, (widgetStore, config) => widgetStore.applyWorkspaceBinding(config, ids), only);
    }

    /** Applies what the workspace saved of what each profile, analysis and statistics widget shows. The last step applies the zoom, and the settings that this step would reset. */
    @action public restorePlotWidgets(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined, ids: WorkspaceIdReader): WorkspaceIssue[] {
        return this.restorePlotWidgetsBy(plotWidgets, (widgetStore, config) => widgetStore.applyWorkspaceConfig(config, ids));
    }

    /**
     * Zooms each profile, analysis and statistics widget to its saved range, after what the widget
     * shows has settled. Also applies the settings that the earlier steps would reset, such as the
     * fitting settings of a spectral profiler.
     */
    @action public restorePlotWidgetViews(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined, ids: WorkspaceIdReader, only?: (config: WorkspacePlotWidgetConfig) => boolean): WorkspaceIssue[] {
        return this.restorePlotWidgetsBy(
            plotWidgets,
            (widgetStore, config) => {
                const problems = widgetStore.applyWorkspaceView(config, ids);
                return Array.isArray(problems) ? problems : [];
            },
            only
        );
    }

    /**
     * Keeps the tab of each restored profile, analysis and statistics widget named after the image
     * and region that it shows, until the widget is removed. A tab that is not shown is not mounted,
     * so its widget cannot name it. The widget, once mounted, sets the same title.
     */
    @action public nameRestoredWidgetTabs(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined): void {
        Object.entries(plotWidgets ?? {}).forEach(([widgetId, config]) => {
            this.widgetsMap.get(config.type)?.forEach((widgetStore, id) => {
                if (WidgetsStore.isWorkspaceConfigurable(widgetStore) && widgetStore.widgetId === widgetId && "tabTitle" in widgetStore) {
                    this.tabTitleDisposers.get(id)?.();
                    this.tabTitleDisposers.set(
                        id,
                        autorun(() => {
                            const title = widgetStore.tabTitle;
                            if (typeof title === "string") {
                                this.setWidgetTitle(id, title);
                            }
                        })
                    );
                }
            });
        });
    }

    /** Fetches again the data that each profile, analysis and statistics widget showed and that the workspace does not save, such as the result of an online query. */
    public async restorePlotWidgetResults(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined, isWanted: () => boolean = () => true): Promise<WorkspaceIssue[]> {
        const pending: Promise<WorkspaceIssue[]>[] = [];
        Object.entries(plotWidgets ?? {}).forEach(([widgetId, config]) => {
            this.widgetsMap.get(config.type)?.forEach(widgetStore => {
                if (WidgetsStore.isWorkspaceConfigurable(widgetStore) && widgetStore.widgetId === widgetId && widgetStore.restoreWorkspaceResult) {
                    pending.push(
                        widgetStore
                            .restoreWorkspaceResult(config, isWanted)
                            .then(problems => problems.map(problem => ({kind: WorkspaceItemKind.PlotWidget, subject: widgetId, message: `Could not fully restore the widget ${widgetId}: ${problem}`})))
                    );
                }
            });
        });
        return (await Promise.all(pending)).flat();
    }

    private restorePlotWidgetsBy(
        plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined,
        apply: (widgetStore: WorkspaceConfigurableWidget<WorkspacePlotWidgetConfig>, config: WorkspacePlotWidgetConfig) => string[],
        only: (config: WorkspacePlotWidgetConfig) => boolean = () => true
    ): WorkspaceIssue[] {
        const issues: WorkspaceIssue[] = [];
        Object.entries(plotWidgets ?? {}).forEach(([widgetId, config]) => {
            if (!only(config)) {
                return;
            }
            this.widgetsMap.get(config.type)?.forEach(widgetStore => {
                if (WidgetsStore.isWorkspaceConfigurable(widgetStore) && widgetStore.widgetId === widgetId) {
                    apply(widgetStore, config).forEach(problem =>
                        issues.push({
                            kind: WorkspaceItemKind.PlotWidget,
                            subject: widgetId,
                            message: `Could not fully restore the widget ${widgetId}: ${problem}`,
                            reason: problem,
                            effect: problem === IMAGE_NOT_RESTORED ? WorkspaceIssueEffect.ActiveImage : problem === REGION_NOT_RESTORED ? WorkspaceIssueEffect.ActiveRegion : undefined
                        })
                    );
                }
            });
        });
        return issues;
    }

    /**
     * Returns the title that a widget shows, such as "X Profile: Cursor", by the stable ID of the
     * widget. Returns the default title of its type when the widget is not open. The type is taken
     * from the start of the ID, such as "catalog-plot" for "catalog-plot-0".
     */
    public titleOfWidget(widgetId: string): string {
        for (const [type, widgets] of this.widgetsMap) {
            for (const [id, widgetStore] of widgets) {
                if ((widgetStore as {widgetId?: unknown} | undefined)?.widgetId === widgetId) {
                    return this.titleOfComponent(id) || (getWidgetMap().get(type)?.config.title ?? type);
                }
            }
        }
        // A catalog plot keeps its stable ID with the catalog binding, not in its store.
        const plotId = CatalogStore.Instance.widgetBindings.shownPlotOf(widgetId);
        const plotTitle = plotId === undefined ? undefined : this.titleOfComponent(plotId);
        if (plotTitle) {
            return plotTitle;
        }
        const type = [...getWidgetMap().keys()].filter(candidate => widgetId.startsWith(`${candidate}-`)).sort((a, b) => b.length - a.length)[0];
        return (type && getWidgetMap().get(type)?.config.title) || widgetId;
    }

    /** Returns the title of a floating widget or of a docked tab, by its component ID. */
    private titleOfComponent(componentId: string): string | undefined {
        return this.floatingWidgets.find(widget => widget.id === componentId)?.title ?? (LayoutStore.Instance.layoutModel?.getNodeById(componentId) as TabNode | undefined)?.getName?.();
    }

    private static isConfigurable = (store: unknown): store is ConfigurableStore<object, Persisted<object>> => {
        const configurable = store as Partial<ConfigurableStore<object, Persisted<object>>> | undefined;
        return typeof configurable?.toConfig === "function" && typeof configurable?.applyConfig === "function";
    };

    private static isWorkspaceLayoutConfigurable = (store: unknown): store is WorkspaceLayoutConfigurable<object> => {
        const configurable = store as Partial<WorkspaceLayoutConfigurable<object>> | undefined;
        return typeof configurable?.toWorkspaceLayoutConfig === "function" && typeof configurable?.applyWorkspaceLayoutConfig === "function";
    };

    public removeWidget = (widgetId: string, widgetType: string) => {
        this.tabTitleDisposers.get(widgetId)?.();
        this.tabTitleDisposers.delete(widgetId);
        const widgets = this.widgetsMap.get(widgetType);
        if (widgets) {
            // remove associated floating settings according current widgetId
            this.removeAssociatedFloatingSetting(widgetId);
            const store = widgets.get(widgetId) as unknown;
            if (WidgetsStore.isDisposable(store)) {
                try {
                    store.dispose();
                } catch (err) {
                    console.error(`Failed to dispose widget store (type=${widgetType}, id=${widgetId})`, err);
                }
            }
            this.removeCatalogAssociations(widgetId, widgetType);
            widgets.delete(widgetId);
        }
        // remove floating settings according floating settings Id
        this.floatingSettingsWidgets.delete(widgetId);
    };

    private removeCatalogAssociations = (widgetId: string, widgetType: string) => {
        if (widgetType === CatalogOverlayComponent.WidgetConfig.type) {
            this.deleteCatalogWidget(widgetId);
        } else if (widgetType === CatalogPlotComponent.WidgetConfig.type) {
            CatalogStore.Instance.widgetBindings.closeWidget(widgetId);
        }
    };

    /**
     * Adds the store of a widget that a layout creates, and applies the settings that the layout saved for it.
     *
     * @param persistence - the kind of layout. A regular layout gives a catalog plot no settings.
     */
    private addWidgetByType = (widgetType: string, widgetSettings: object | null, preAssignedId: string | null, persistence: LayoutPersistence): string | null => {
        const isWorkspace = persistence === "workspace";
        switch (widgetType) {
            case ImageViewComponent.WidgetConfig.type:
                return ImageViewComponent.WidgetConfig.id;
            case CatalogOverlayComponent.WidgetConfig.type:
                return this.initializeCatalogOverlayWidget(widgetSettings, preAssignedId, persistence);
            case CatalogPlotType.D2Scatter:
                return this.initializeCatalogPlotWidget({xColumnName: "None", yColumnName: "None", plotType: CatalogPlotType.D2Scatter}, preAssignedId, isWorkspace ? widgetSettings : null);
            case CatalogPlotType.Histogram:
                return this.initializeCatalogPlotWidget({xColumnName: "None", yColumnName: undefined, plotType: CatalogPlotType.Histogram}, preAssignedId, isWorkspace ? widgetSettings : null);
            default:
                if (getWidgetMap().get(widgetType)?.createStore) {
                    return this.addWidget(widgetType, preAssignedId, widgetSettings, persistence);
                }
                // Remove it from the floating widget array, while preserving its store
                if (this.floatingWidgets.find(w => w.id === widgetType)) {
                    this.removeFloatingWidget(widgetType, true);
                }
                return null;
        }
    };

    private initializeCatalogOverlayWidget = (widgetSettings: object | null, preAssignedId: string | null, persistence: LayoutPersistence): string | null => {
        const componentId = preAssignedId || this.getNextComponentId(CatalogOverlayComponent.WidgetConfig);
        const settings = widgetSettings as (CatalogWidgetLayoutSettings & CatalogWidgetRegularLayoutSettings) | null;
        const activeCatalogFileIds = CatalogStore.Instance.activeCatalogFiles;
        const legacyCatalogFileId = settings?.catalogFileId;
        // A regular layout shows the catalog with the saved session file ID, also
        // when no catalog with this file ID is open yet. When the layout names no catalog, it shows
        // the catalog with the file ID 1. A widget from the toolbar has no
        // settings, and shows the first active catalog. The layout copy of a workspace names no
        // catalog. It uses a saved file ID only while that catalog is active, so that an obsolete ID
        // never selects an unrelated catalog. The workspace points the widget at its catalog later.
        const isRegular = persistence !== "workspace" && settings !== null;
        const regularCatalogFileId = WidgetsStore.isLayoutCatalogFileId(legacyCatalogFileId) ? legacyCatalogFileId : 1;
        const selectedCatalogId = isRegular ? regularCatalogFileId : legacyCatalogFileId !== undefined && activeCatalogFileIds.includes(legacyCatalogFileId) ? legacyCatalogFileId : activeCatalogFileIds[0];
        const widgetStore = this.getCatalogWidgetStore(componentId, selectedCatalogId);

        // Settled before the rest of the settings go in, because what they carry is kept per
        // catalog: the widget store may be one that is already on another catalog, and the layout
        // may name one this session never opened.
        CatalogStore.Instance.widgetBindings.initTable(componentId, selectedCatalogId);

        if (persistence === "workspace") {
            widgetStore.applyLayoutSettings(settings, selectedCatalogId);
            this.ensureCatalogWidgetIdUnique(componentId, widgetStore);
        } else {
            this.applyRegularCatalogOverlaySettings(widgetStore, settings);
        }

        // The display state of a catalog may not exist yet when a layout is restored. CatalogStore
        // creates it when the catalog finishes loading.
        if (selectedCatalogId !== undefined && CatalogStore.Instance.catalogProfileStores.has(selectedCatalogId)) {
            CatalogStore.Instance.getOrCreateCatalogDisplayStore(selectedCatalogId);
        }
        return componentId;
    };

    /**
     * Returns the settings that a layout saved for a widget. A catalog widget of a layout gets empty
     * settings when the layout saved none, so that it is told apart from a widget from the toolbar.
     */
    private static layoutSettingsOf = (widgetType: string, widgetSettings: object | null | undefined): object | null => {
        return widgetSettings ?? (widgetType === CatalogOverlayComponent.WidgetConfig.type ? {} : null);
    };

    /** Returns whether a value is a session file ID of a catalog, as a regular layout saves it. */
    private static isLayoutCatalogFileId = (value: unknown): value is number => {
        return typeof value === "number" && Number.isInteger(value) && value >= 1;
    };

    /**
     * Applies what a regular layout keeps for a catalog widget. Nothing is
     * applied when the layout names no catalog. How the sources are drawn belongs to the catalog. So
     * it is written to the display store of the catalog with the saved file ID, and only the settings
     * that the layout has are written. When that catalog is not open yet, the display store is made
     * now. Then the catalog that opens with this file ID is drawn in this way.
     *
     * Only the first widget of a layout that names a catalog applies its settings. A later widget
     * that names the same catalog uses the table split of the first widget. A widget whose layout
     * names no catalog shows the catalog with the file ID 1. So it uses the table split of the
     * widget that names this catalog, in any place in the layout. {@link initWidgets} gives it
     * that split.
     */
    private applyRegularCatalogOverlaySettings = (widgetStore: CatalogWidgetStore, settings: CatalogWidgetRegularLayoutSettings | null) => {
        const catalogFileId = settings?.catalogFileId;
        if (!settings) {
            return;
        }
        if (!WidgetsStore.isLayoutCatalogFileId(catalogFileId)) {
            this.layoutCatalogWidgetsOnFirstCatalog.push(widgetStore);
            return;
        }
        const firstTableSeparatorPosition = this.layoutTableSeparatorPositions.get(catalogFileId);
        if (firstTableSeparatorPosition !== undefined) {
            widgetStore.setTableSeparatorPosition(firstTableSeparatorPosition);
            return;
        }
        if (typeof settings.tableSeparatorPosition === "string") {
            widgetStore.setTableSeparatorPosition(settings.tableSeparatorPosition);
        }
        this.layoutTableSeparatorPositions.set(catalogFileId, widgetStore.tableSeparatorPosition);
        const catalogStore = CatalogStore.Instance;
        if (!catalogStore.catalogProfileStores.has(catalogFileId) && !catalogStore.getCatalogDisplayStore(catalogFileId)) {
            this.layoutDisplayStoreFileIds.add(catalogFileId);
        }
        catalogStore.getOrCreateCatalogDisplayStore(catalogFileId).applyLayoutStyle(settings);
    };

    /**
     * Removes each display store that a regular layout made for a catalog that has not opened since.
     * A catalog that is still being opened gets its display store only when it is loaded, so its
     * store is removed too. Then the catalog is drawn by the defaults.
     */
    @action public removeUnopenedLayoutDisplayStores = () => {
        const catalogStore = CatalogStore.Instance;
        this.layoutDisplayStoreFileIds.forEach(fileId => {
            if (!catalogStore.catalogProfileStores.has(fileId)) {
                catalogStore.removeCatalogDisplayStore(fileId);
            }
        });
        this.layoutDisplayStoreFileIds.clear();
    };

    private initializeCatalogPlotWidget = (props: CatalogPlotWidgetStoreProps, preAssignedId: string | null, widgetSettings: object | null = null): string | null => {
        const itemId = this.addCatalogPlotWidget(props, preAssignedId, widgetSettings);
        if (itemId) {
            const componentId = this.getNextComponentId(CatalogPlotComponent.WidgetConfig);
            CatalogStore.Instance.widgetBindings.registerRestored(componentId, itemId, (widgetSettings as Partial<CatalogPlotLayoutSettings> | null)?.widgetId);
        }
        return itemId;
    };

    public removeFloatingWidgets = () => {
        this.floatingWidgets.slice().forEach(widgetConfig => this.removeFloatingWidget(widgetConfig.id));
    };

    @action public clearDockedWidgets = () => {
        this.widgetsMap.forEach((widgets, widgetType) => {
            const widgetIds = Array.from(widgets.keys());
            widgetIds.forEach(widgetId => this.removeWidget(widgetId, widgetType));
        });
    };

    public clearPopoutPositions = () => {
        this.popoutPositions.clear();
        // A new layout can use the ID of a floating widget again for a docked one.
        this.floatingOriginPopouts.clear();
        this.newPopoutSizes.clear();
    };

    private getNearestSibling = (tabsetNode: TabSetNode) => {
        const grandparent = tabsetNode.getParent();
        if (!grandparent) {
            return null;
        }

        const tabsetIndex = grandparent.getChildren().indexOf(tabsetNode);
        const siblingIndex = tabsetIndex > 0 ? tabsetIndex - 1 : tabsetIndex + 1;
        return grandparent.getChildren()[siblingIndex] ?? null;
    };

    private getPopoutPositionInfo = (tabNode: TabNode, tabsetNode: TabSetNode): PopoutPositionInfo | null => {
        const grandparent = tabsetNode.getParent();
        if (!grandparent) {
            return null;
        }

        const tabsetIndex = grandparent.getChildren().indexOf(tabsetNode);
        const nearestSibling = this.getNearestSibling(tabsetNode);

        return {
            parentTabsetId: tabsetNode.getId(),
            tabIndex: tabsetNode.getChildren().indexOf(tabNode),
            wasAlone: tabsetNode.getChildren().length === 1,
            grandparentId: grandparent.getId(),
            tabsetIndexInParent: tabsetIndex,
            rowWeights: new Map(grandparent.getChildren().map(child => [child.getId(), (child as TabSetNode).getWeight()])),
            tabsetWeight: tabsetNode.getWeight(),
            siblingTabsetId: nearestSibling?.getId(),
            wasBeforeSibling: nearestSibling ? tabsetIndex < grandparent.getChildren().indexOf(nearestSibling) : undefined,
            grandparentOrientation: grandparent.getOrientation().getName()
        };
    };

    /** Gives a widget that docked back in a new tabset, and the rest of its row, the sizes from before it popped out. */
    private restoreRowWeights = (layoutModel: Model, tabId: string, savedPos: PopoutPositionInfo) => {
        const tabset = layoutModel.getNodeById(tabId)?.getParent();
        const row = tabset?.getParent();
        if (!tabset || !row) {
            return;
        }
        row.getChildren().forEach(node => {
            const weight = node === tabset ? savedPos.tabsetWeight : savedPos.rowWeights.get(node.getId());
            if (weight !== undefined) {
                layoutModel.doAction(Actions.updateNodeAttributes(node.getId(), {weight}));
            }
        });
    };

    private savePopoutPosition = (tabNode: TabNode, tabsetNode: TabSetNode) => {
        const popoutPositionInfo = this.getPopoutPositionInfo(tabNode, tabsetNode);
        if (popoutPositionInfo) {
            this.popoutPositions.set(tabNode.getId(), popoutPositionInfo);
        }
    };

    /** Keeps the tabset of the image viewer while the viewer is popped out, so that the widgets around it keep their sizes. */
    private keepImageViewerSpace = (layoutModel: Model, tabNode: TabNode, tabsetNode: TabSetNode) => {
        if (tabNode.getComponent() !== ImageViewComponent.WidgetConfig.type || tabNode.isPoppedOut() || tabsetNode.getChildren().length !== 1) {
            return;
        }
        // An empty maximized tabset would cover the other widgets.
        if (tabsetNode.isMaximized()) {
            layoutModel.doAction(Actions.maximizeToggle(tabsetNode.getId()));
        }
        layoutModel.doAction(Actions.updateNodeAttributes(tabsetNode.getId(), {enableDeleteWhenEmpty: false}));
    };

    /** Lets FlexLayout remove the tabset of the image viewer again when it is empty. */
    private releaseImageViewerSpace = (layoutModel: Model, tabsetId: string) => {
        if (layoutModel.getNodeById(tabsetId)) {
            layoutModel.doAction(Actions.updateNodeAttributes(tabsetId, {enableDeleteWhenEmpty: undefined}));
        }
    };

    /** Fills the space that a popped-out image viewer keeps in the main window. */
    onTabSetPlaceHolder = (tabSetNode: TabSetNode): React.ReactNode => {
        if (this.popoutPositions.get(ImageViewComponent.WidgetConfig.type)?.parentTabsetId !== tabSetNode.getId()) {
            return null;
        }
        return React.createElement("div", {className: classNames("popout-placeholder", Classes.TEXT_MUTED), "data-testid": "image-view-placeholder"}, "The image viewer is in its own window");
    };

    /**
     * Returns the type of the widget to create. A regular layout keeps the type of a catalog plot
     * beside its settings, and only that type is used. The layout copy of a
     * workspace keeps the type in the settings. Any other widget's plotType setting is a line style,
     * as a layout saved by an earlier build may also carry beside its settings, and names no widget
     * to create.
     */
    private widgetTypeToCreate = (widgetType: string, widgetSettings: any, nodePlotType: unknown, persistence: LayoutPersistence): string => {
        if (widgetType !== CatalogPlotComponent.WidgetConfig.type) {
            return widgetType;
        }
        const plotType = persistence === "workspace" ? (widgetSettings?.plotType ?? nodePlotType) : nodePlotType;
        return typeof plotType === "string" && plotType ? plotType : widgetType;
    };

    /**
     * Adds a floating widget that a layout saved.
     *
     * @param persistence - the kind of layout. A regular layout places a widget at a position of 0 by
     *                      the default offset, and adds it without a stacking order.
     */
    createFloatingWidget = (savedConfig: any, persistence: LayoutPersistence) => {
        if (savedConfig.id) {
            const isWorkspace = persistence === "workspace";
            // `addWidgetByType` returns null for a type that creates no store. The widget is still created below, with no ID. An unknown type becomes a placeholder.
            const id = this.addWidgetByType(
                this.widgetTypeToCreate(savedConfig.id, savedConfig.widgetSettings, savedConfig.plotType, persistence),
                WidgetsStore.layoutSettingsOf(savedConfig.id, savedConfig.widgetSettings),
                null,
                persistence
            ) as string;
            const config = new WidgetConfig(id, getWidgetMap().get(savedConfig.id)?.config ?? PlaceholderComponent.WidgetConfig);
            const catalogPlotWidgetStore = this.catalogPlotWidgets.get(id);
            if (catalogPlotWidgetStore) {
                config.helpType = catalogPlotWidgetStore.plotType === CatalogPlotType.Histogram ? HelpType.CATALOG_HISTOGRAM_PLOT : HelpType.CATALOG_SCATTER_PLOT;
            }
            config.setDefaultSize(savedConfig.defaultWidth || config.defaultWidth, savedConfig.defaultHeight || config.defaultHeight);
            if (config.componentId) {
                // A catalog plot of a workspace keeps the component ID that its binding was registered with,
                // so that closing the plot removes that binding.
                const boundComponentId = isWorkspace && catalogPlotWidgetStore ? CatalogStore.Instance.widgetBindings.displayedForWidget(id).componentId : undefined;
                config.componentId = boundComponentId ?? config.id;
            }
            const hasPosition = isWorkspace
                ? typeof savedConfig.defaultX === "number" && typeof savedConfig.defaultY === "number" && savedConfig.defaultX >= 0 && savedConfig.defaultY >= 0
                : savedConfig.defaultX > 0 && savedConfig.defaultY > 0;
            if (hasPosition) {
                config.setDefaultPosition(savedConfig.defaultX, savedConfig.defaultY);
            } else {
                const offset = this.getFloatingWidgetOffset();
                config.setDefaultPosition(offset, offset);
            }
            if (isWorkspace) {
                this.addFloatingWidget(config);
            } else {
                this.floatingWidgets.push(config);
            }
        }
    };

    /**
     * Adds the stores of the widgets that a layout creates.
     *
     * @param persistence - the kind of layout. Only the layout copy of a workspace applies the image
     *                      view settings and the WCS overlay.
     * @returns what could not be applied as the layout saved it.
     */
    public initWidgets = (componentConfigs: any[], floating: any[], persistence: LayoutPersistence): string[] => {
        const problems: string[] = [];
        this.layoutTableSeparatorPositions.clear();
        this.layoutCatalogWidgetsOnFirstCatalog = [];
        this.removeUnopenedLayoutDisplayStores();
        // The image view settings and the WCS overlay belong to the session, not to one widget. Apply
        // them once, from the first image view that saved its settings. A layout copy without an image
        // view sets them back to the defaults, so that they do not stay from the previous session.
        const imageViews = [...componentConfigs, ...floating].filter(config => config?.id === ImageViewComponent.WidgetConfig.type);
        if (persistence === "workspace") {
            const widgetSettings = imageViews.find(config => config.widgetSettings)?.widgetSettings ?? null;
            AppStore.Instance.imageViewConfigStore.applyConfig(widgetSettings);
            problems.push(...AppStore.Instance.overlaySettings.applyConfig(widgetSettings?.wcsOverlay ?? null));
        }

        componentConfigs.forEach(componentConfig => {
            if (componentConfig.id && componentConfig.props) {
                const componentConfigId = this.widgetTypeToCreate(componentConfig.id, componentConfig.widgetSettings, componentConfig.plotType, persistence);
                // Pass the pre-assigned ID from the FlexLayout model so widget store IDs match tab node IDs
                const preAssignedId = componentConfig.props.id || null;
                const itemId = this.addWidgetByType(componentConfigId, WidgetsStore.layoutSettingsOf(componentConfig.id, componentConfig.widgetSettings), preAssignedId, persistence);
                if (itemId) {
                    componentConfig.id = itemId;
                    componentConfig.props.id = itemId;
                }
            }
        });

        // init floating widgets
        floating.forEach(savedConfig => this.createFloatingWidget(savedConfig, persistence));

        const firstCatalogTableSeparatorPosition = this.layoutTableSeparatorPositions.get(1);
        if (firstCatalogTableSeparatorPosition !== undefined) {
            this.layoutCatalogWidgetsOnFirstCatalog.forEach(widgetStore => widgetStore.setTableSeparatorPosition(firstCatalogTableSeparatorPosition));
        }
        this.layoutCatalogWidgetsOnFirstCatalog = [];
        return problems;
    };

    private getWidgetComponentId = (node: TabNode): string => {
        const config = node.getConfig() || {};
        return typeof config.id === "string" && config.id.length > 0 ? config.id : node.getId();
    };

    private getWidgetTestId = (node: TabNode): string => node.getId();

    // FlexLayout callback for App.tsx
    renderWidgetFactory = (node: TabNode): React.ReactNode => {
        const component = node.getComponent();
        if (!component) {
            return null;
        }
        const testId = this.getWidgetTestId(node);
        const config = node.getConfig() || {};

        if (component === PlaceholderComponent.WidgetConfig.type) {
            const placeholderProps = {
                id: this.getWidgetComponentId(node),
                isDocked: true,
                label: typeof config.label === "string" ? config.label : node.getName()
            };
            const element = React.createElement(PlaceholderComponent, placeholderProps);
            return React.createElement(React.Fragment, null, React.createElement(FlexLayoutDomMarker, {nodeId: testId, target: "tab-content"}), element);
        }

        const componentClass = getWidgetMap().get(component)?.component;
        if (!componentClass) {
            return null;
        }
        const componentId = this.getWidgetComponentId(node);
        const props: WidgetProps = {
            id: componentId,
            docked: true,
            floatingSettingsId: config.floatingSettingsId
        };
        const element = React.createElement(componentClass, props);

        // Wrap popped-out tabs with Blueprint providers so overlays render in the popout window
        if (node.isPoppedOut()) {
            const popoutWindow = node.getLayout().getWindow();
            if (popoutWindow) {
                const popoutBody = popoutWindow.document.body;
                applyPopoutTheme(popoutWindow, AppStore.Instance.isDarkTheme);
                copyStylesToPopoutWindow(popoutWindow);
                acceptPopoutElements();
                return React.createElement(
                    PortalProvider,
                    {portalContainer: popoutBody},
                    React.createElement(
                        OverlaysProvider,
                        null,
                        React.createElement(
                            HotkeysProvider,
                            null,
                            React.createElement(PopoutConnection, {popoutWindow, onConnected: () => this.fitNewPopout(node.getId(), popoutWindow)}),
                            React.createElement(FlexLayoutDomMarker, {nodeId: testId, target: "tab-content"}),
                            element
                        )
                    )
                );
            }
        }
        return React.createElement(React.Fragment, null, React.createElement(FlexLayoutDomMarker, {nodeId: testId, target: "tab-content"}), element);
    };

    // FlexLayout callback for App.tsx
    onRenderTab = (node: TabNode, renderValues: ITabRenderValues) => {
        const content = renderValues.content || node.getName();
        renderValues.content = React.createElement(FlexLayoutDomMarker, {nodeId: this.getWidgetTestId(node), target: "tab"}, content);
    };

    // FlexLayout callback for App.tsx
    onRenderTabSet = (tabSetNode: TabSetNode | BorderNode, renderValues: ITabSetRenderValues) => {
        const selectedNode = tabSetNode.getSelectedNode() as TabNode | undefined;
        if (!selectedNode) {
            return;
        }

        const component = selectedNode.getComponent() || "";
        const nodeId = this.getWidgetTestId(selectedNode);
        const isDarkTheme = AppStore.Instance.isDarkTheme;
        const canMaximize = "canMaximize" in tabSetNode && typeof tabSetNode.canMaximize === "function" && tabSetNode.canMaximize();
        const buttons: React.ReactNode[] = [];

        // Button order from left to right: channel-map, previous, multi-panel, next, settings, help, detach or close window
        // (built-in popout and maximize are appended by FlexLayout after these)

        if (component === "image-view") {
            buttons.push(
                React.createElement(Observer, {
                    key: "image-view-controls-" + nodeId,
                    children: () => {
                        const config = AppStore.Instance.imageViewConfigStore;
                        const imagePanelMode = config.imagePanelMode;
                        const hasPrevious = config.currentImagePage > 0;
                        const hasNext = config.imageNum > (config.currentImagePage + 1) * config.imagesPerPage;

                        return React.createElement(
                            React.Fragment,
                            null,
                            CreateWidgetButton({
                                buttonKey: "channel-map-" + nodeId,
                                iconClassName: Classes.iconClass("heat-grid"),
                                isDarkTheme,
                                onClick: () => this.onChannelMapButtonClick(),
                                testId: nodeId + "-header-channel-map-button",
                                title: "Enable/Disable channel map"
                            }),
                            CreateWidgetButton({
                                buttonKey: "prev-page-" + nodeId,
                                iconClassName: Classes.iconClass("step-backward"),
                                isDarkTheme,
                                isDisabled: !hasPrevious,
                                onClick: () => this.onPreviousPageClick(),
                                testId: nodeId + "-header-previous-page-button",
                                title: imagePanelMode === ImagePanelMode.None ? "Previous image" : "Previous page"
                            }),
                            CreateWidgetButton({
                                buttonKey: "image-panel-" + nodeId,
                                iconClassName: this.getImagePanelButtonIcon(imagePanelMode),
                                isDarkTheme,
                                onClick: () => this.onImagePanelButtonClick(),
                                testId: nodeId + "-header-multipanel-view-switch",
                                title: this.getImagePanelButtonTooltip(imagePanelMode)
                            }),
                            CreateWidgetButton({
                                buttonKey: "next-page-" + nodeId,
                                iconClassName: Classes.iconClass("step-forward"),
                                isDarkTheme,
                                isDisabled: !hasNext,
                                onClick: () => this.onNextPageClick(),
                                testId: nodeId + "-header-next-page-button",
                                title: imagePanelMode === ImagePanelMode.None ? "Next image" : "Next page"
                            })
                        );
                    }
                })
            );
        }

        if (WidgetsStore.ShowCogWidgets.includes(component)) {
            if (!(component === RenderConfigComponent.WidgetConfig.type && AppStore.Instance.activeImage?.type === ImageType.COLOR_BLENDING)) {
                buttons.push(
                    CreateWidgetButton({
                        buttonKey: "cog-" + nodeId,
                        iconClassName: Classes.iconClass("cog"),
                        isDarkTheme,
                        onClick: () => this.onCogPinedClick(selectedNode),
                        testId: nodeId + "-header-settings-button",
                        title: "Settings"
                    })
                );
            }
        }

        if (!WidgetsStore.HideHelpButtonWidgets.includes(component)) {
            buttons.push(
                CreateWidgetButton({
                    buttonKey: "help-" + nodeId,
                    iconClassName: Classes.iconClass("help"),
                    isDarkTheme,
                    onClick: event => this.onHelpPinedClick(event, selectedNode),
                    testId: nodeId + "-header-help-button",
                    title: "Help"
                })
            );
        }

        if (component !== "image-view" && !selectedNode.isPoppedOut()) {
            buttons.push(
                CreateWidgetButton({
                    buttonKey: "unpin-" + nodeId,
                    iconClassName: Classes.iconClass("unpin"),
                    isDarkTheme,
                    onClick: () => this.unpinWidget(selectedNode),
                    testId: nodeId + "-header-dock-button",
                    title: "Detach"
                })
            );
        }

        if (selectedNode.isPoppedOut()) {
            buttons.push(
                CreateWidgetButton({
                    buttonKey: "close-popout-" + nodeId,
                    iconClassName: Classes.iconClass("cross"),
                    isDarkTheme,
                    // FlexLayout sees the window close, and `onAction` puts its widgets back.
                    onClick: () => selectedNode.getLayout().getWindow()?.close(),
                    testId: nodeId + "-header-close-popout-button",
                    title: "Close window and put the widget back"
                })
            );
        }

        if (canMaximize) {
            buttons.push(
                React.createElement(FlexLayoutDomMarker, {key: "maximize-marker-" + nodeId, nodeId, target: "tabset-toolbar"}),
                React.createElement(FlexLayoutDomMarker, {key: "tabstrip-marker-" + nodeId, nodeId, target: "tabset-tabstrip"})
            );
        }

        if (buttons.length > 0) {
            renderValues.buttons = [...buttons, ...(renderValues.buttons || [])];
        }
    };

    onAction = (action: any) => {
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (!layoutModel) {
            return action;
        }

        if (action.type === Actions.POPOUT_TAB) {
            const nodeId = action.data?.node;
            if (nodeId) {
                const node = layoutModel.getNodeById(nodeId);
                if (node && node.getType() === "tab") {
                    const tabNode = node as TabNode;
                    if (!canPopoutWidget(tabNode.getComponent() || "")) {
                        return undefined;
                    }
                    // A widget that was docked since it floated goes back to its docked place.
                    this.floatingOriginPopouts.delete(nodeId);
                    const parent = tabNode.getParent();
                    if (parent && parent.getType() === "tabset") {
                        this.savePopoutPosition(tabNode, parent as TabSetNode);
                        this.keepImageViewerSpace(layoutModel, tabNode, parent as TabSetNode);
                    }
                }
            }
        }

        if (action.type === Actions.POPOUT_TABSET) {
            const nodeId = action.data?.node;
            if (nodeId) {
                const node = layoutModel.getNodeById(nodeId);
                if (node && node.getType() === "tabset") {
                    const tabsetNode = node as TabSetNode;
                    const childTabs = tabsetNode.getChildren() as TabNode[];
                    if (!childTabs.every(child => canPopoutWidget(child.getComponent() || ""))) {
                        return undefined;
                    }
                    for (const child of childTabs) {
                        this.savePopoutPosition(child as TabNode, tabsetNode);
                    }
                }
            }
        }

        if (action.type === Actions.MOVE_NODE) {
            // The user drags the image viewer from its window to a place in the main window.
            const viewer = layoutModel.getNodeById(ImageViewComponent.WidgetConfig.type) as TabNode | undefined;
            const savedPos = this.popoutPositions.get(ImageViewComponent.WidgetConfig.type);
            const target = layoutModel.getNodeById(action.data?.toNode) as TabSetNode | undefined;
            if (savedPos && viewer?.isPoppedOut() && target?.getLayout().isMainLayout()) {
                let node: LayoutNode | undefined = viewer;
                while (node && node.getId() !== action.data.fromNode) {
                    node = node.getParent();
                }
                if (node) {
                    this.releaseImageViewerSpace(layoutModel, savedPos.parentTabsetId);
                    this.popoutPositions.delete(viewer.getId());
                }
            }
        }

        if (action.type === Actions.CLOSE_POPOUT) {
            const layoutId = action.data?.layoutId;
            const layoutsMap = layoutModel.getLayouts();
            const closingWindow = layoutsMap.get(layoutId);
            if (closingWindow) {
                const tabNodes: TabNode[] = [];
                closingWindow.visitNodes((node, _level) => {
                    if (node.getType() === "tab") {
                        tabNodes.push(node as TabNode);
                    }
                });

                // Restore tabs that originated from floating widgets back to floating state
                const floatingTabs = tabNodes.filter(t => this.floatingOriginPopouts.has(t.getId()));
                if (floatingTabs.length > 0) {
                    for (const tabNode of floatingTabs) {
                        const tabId = tabNode.getId();
                        const savedConfig = this.floatingOriginPopouts.get(tabId)!;
                        this.beingUnpinned.add(tabId);
                        layoutModel.doAction(Actions.deleteTab(tabId));
                        this.beingUnpinned.delete(tabId);
                        // The title can change while the widget is popped out.
                        savedConfig.title = tabNode.getName();
                        this.addFloatingWidget(savedConfig);
                        this.floatingOriginPopouts.delete(tabId);
                        this.popoutPositions.delete(tabId);
                    }
                    // If all tabs were floating-origin, skip the normal restore logic
                    if (floatingTabs.length === tabNodes.length) {
                        return undefined;
                    }
                }

                const remainingTabs = tabNodes.filter(t => !floatingTabs.includes(t));
                const haveAllPositions = remainingTabs.length > 0 && remainingTabs.every(t => this.popoutPositions.has(t.getId()));
                if (haveAllPositions) {
                    // Sort tabs by tabIndex so multi-tab tabsets restore in original order
                    remainingTabs.sort((a, b) => {
                        const posA = this.popoutPositions.get(a.getId())!;
                        const posB = this.popoutPositions.get(b.getId())!;
                        return posA.tabIndex - posB.tabIndex;
                    });

                    // Track newly-created tabsets for popped-out multi-tab tabsets
                    // Maps original parentTabsetId → new tabset ID after first tab is restored
                    const recreatedTabsets = new Map<string, string>();
                    // The positions of the tabs that got a new tabset, by tab ID
                    const newTabsetPositions = new Map<string, PopoutPositionInfo>();

                    for (const tabNode of remainingTabs) {
                        const tabId = tabNode.getId();
                        const savedPos = this.popoutPositions.get(tabId)!;

                        // The image viewer goes back to the space that was kept for it.
                        if (tabId === ImageViewComponent.WidgetConfig.type && savedPos.wasAlone && layoutModel.getNodeById(savedPos.parentTabsetId)) {
                            layoutModel.doAction(Actions.moveNode(tabId, savedPos.parentTabsetId, DockLocation.CENTER, 0));
                            this.releaseImageViewerSpace(layoutModel, savedPos.parentTabsetId);
                            this.popoutPositions.delete(tabId);
                            continue;
                        }

                        if (!savedPos.wasAlone) {
                            // Check if another tab from the same tabset already recreated it
                            const newTabsetId = recreatedTabsets.get(savedPos.parentTabsetId);
                            if (newTabsetId) {
                                const newTabset = layoutModel.getNodeById(newTabsetId);
                                if (newTabset) {
                                    const clampedIndex = Math.min(savedPos.tabIndex, newTabset.getChildren().length);
                                    layoutModel.doAction(Actions.moveNode(tabId, newTabsetId, DockLocation.CENTER, clampedIndex));
                                    this.popoutPositions.delete(tabId);
                                    continue;
                                }
                            }

                            const originalTabset = layoutModel.getNodeById(savedPos.parentTabsetId);
                            if (originalTabset) {
                                const clampedIndex = Math.min(savedPos.tabIndex, originalTabset.getChildren().length);
                                layoutModel.doAction(Actions.moveNode(tabId, savedPos.parentTabsetId, DockLocation.CENTER, clampedIndex));
                                this.popoutPositions.delete(tabId);
                                continue;
                            }
                        }

                        newTabsetPositions.set(tabId, savedPos);
                        const grandparentRow = layoutModel.getNodeById(savedPos.grandparentId);
                        if (grandparentRow) {
                            const clampedIndex = Math.min(savedPos.tabsetIndexInParent, grandparentRow.getChildren().length);
                            layoutModel.doAction(Actions.moveNode(tabId, savedPos.grandparentId, DockLocation.CENTER, clampedIndex));
                            // Track the new tabset so sibling tabs from the same popped-out tabset rejoin it
                            if (!savedPos.wasAlone) {
                                const restoredTab = layoutModel.getNodeById(tabId);
                                const parentId = restoredTab?.getParent()?.getId();
                                if (parentId) {
                                    recreatedTabsets.set(savedPos.parentTabsetId, parentId);
                                }
                            }
                            this.popoutPositions.delete(tabId);
                            continue;
                        }

                        // Sibling fallback: grandparent row was tidied away, find sibling and place next to it
                        if (savedPos.siblingTabsetId) {
                            const siblingNode = layoutModel.getNodeById(savedPos.siblingTabsetId);
                            if (siblingNode) {
                                const isVertical = savedPos.grandparentOrientation === Orientation.VERT.getName();
                                let location: DockLocation;
                                if (isVertical) {
                                    location = savedPos.wasBeforeSibling ? DockLocation.TOP : DockLocation.BOTTOM;
                                } else {
                                    location = savedPos.wasBeforeSibling ? DockLocation.LEFT : DockLocation.RIGHT;
                                }
                                layoutModel.doAction(Actions.moveNode(tabId, savedPos.siblingTabsetId, location, -1));
                                // Track new tabset for sibling tabs
                                if (!savedPos.wasAlone) {
                                    const restoredTab = layoutModel.getNodeById(tabId);
                                    const parentId = restoredTab?.getParent()?.getId();
                                    if (parentId) {
                                        recreatedTabsets.set(savedPos.parentTabsetId, parentId);
                                    }
                                }
                                this.popoutPositions.delete(tabId);
                                continue;
                            }
                        }

                        // Fallback: move to root
                        const root = layoutModel.getRootRow();
                        if (root) {
                            layoutModel.doAction(Actions.moveNode(tabId, root.getId(), DockLocation.CENTER, -1));
                            if (!savedPos.wasAlone) {
                                const restoredTab = layoutModel.getNodeById(tabId);
                                const parentId = restoredTab?.getParent()?.getId();
                                if (parentId) {
                                    recreatedTabsets.set(savedPos.parentTabsetId, parentId);
                                }
                            }
                        }
                        this.popoutPositions.delete(tabId);
                    }

                    newTabsetPositions.forEach((savedPos, tabId) => this.restoreRowWeights(layoutModel, tabId, savedPos));

                    // Ensure image-view tabset occupies 68% of its parent row when it returns in a new tabset
                    const imageViewNode = layoutModel.getNodeById(ImageViewComponent.WidgetConfig.type);
                    if (imageViewNode && newTabsetPositions.has(imageViewNode.getId())) {
                        const imageTabset = imageViewNode.getParent();
                        if (imageTabset && imageTabset.getType() === "tabset") {
                            const row = imageTabset.getParent();
                            if (row && row.getType() === "row" && row.getChildren().length > 1) {
                                let otherWeightSum = 0;
                                for (const child of row.getChildren()) {
                                    if (child.getId() !== imageTabset.getId()) {
                                        otherWeightSum += (child as TabSetNode).getWeight();
                                    }
                                }
                                if (otherWeightSum > 0) {
                                    const pct = WidgetsStore.ImageViewerRestoredHeightPercent;
                                    const imageWeight = (pct / (100 - pct)) * otherWeightSum;
                                    layoutModel.doAction(Actions.updateNodeAttributes(imageTabset.getId(), {weight: imageWeight}));
                                }
                            }
                        }
                    }

                    return undefined;
                }
            }
        }

        if (action.type === Actions.DELETE_TAB) {
            const nodeId = action.data?.node;
            if (nodeId) {
                this.popoutPositions.delete(nodeId);
                this.floatingOriginPopouts.delete(nodeId);

                const node = layoutModel.getNodeById(nodeId);
                if (node && node.getType() === "tab") {
                    const tabNode = node as TabNode;
                    const component = tabNode.getComponent() || "";
                    const id = tabNode.getId();

                    if (!this.beingUnpinned.has(id)) {
                        const isCatalogTable = component === CatalogOverlayComponent.WidgetConfig.type;
                        const isCatalogPlot = component === CatalogPlotComponent.WidgetConfig.type;
                        const isPvPreview = component === PvPreviewComponent.WidgetConfig.type;

                        if (!isCatalogTable && !isCatalogPlot) {
                            this.removeWidget(id, component);
                        }
                        if (isCatalogTable) {
                            this.deleteCatalogWidget(id);
                            this.removeAssociatedFloatingSetting(id);
                        }
                        if (isCatalogPlot) {
                            CatalogStore.Instance.widgetBindings.closeWidget(id);
                        }
                        if (isPvPreview) {
                            const regexPattern = /pv-generator-(\d+)/;
                            const pvGeneratorId = id.match(regexPattern);
                            this.pvGeneratorWidgets.get(pvGeneratorId?.[0] ?? "")?.removePreviewFrame(parseInt(id.split("-")[2]));
                        }
                    }
                }
            }
        }
        return action;
    };

    /**
     * Returns the settings that a layout saves for a widget.
     *
     * @param persistence - the kind of layout. The layout copy of a workspace also keeps the own ID
     *                      of the widget and the settings that only a workspace needs. It names none
     *                      of the catalogs.
     */
    public toWidgetSettingsConfig = (widgetType: string, widgetID: string | undefined, persistence: LayoutPersistence) => {
        if (!widgetType || !widgetID) {
            return null;
        }

        const isWorkspace = persistence === "workspace";
        switch (widgetType) {
            case ImageViewComponent.WidgetConfig.type:
                return isWorkspace ? {...AppStore.Instance.imageViewConfigStore.toConfig(), wcsOverlay: AppStore.Instance.overlaySettings.toConfig()} : undefined;
            case CatalogOverlayComponent.WidgetConfig.type: {
                const widgetStore = this.catalogWidgets.get(widgetID);
                const catalogFileId = CatalogStore.Instance.widgetBindings.catalogOf(widgetID);
                if (isWorkspace) {
                    return widgetStore?.toLayoutSettings(catalogFileId);
                }
                return widgetStore?.toRegularLayoutSettings(catalogFileId, catalogFileId === undefined ? undefined : CatalogStore.Instance.getCatalogDisplayStore(catalogFileId));
            }
            case CatalogPlotComponent.WidgetConfig.type:
                // A regular layout keeps the type of a catalog plot beside its settings, not in them.
                return isWorkspace ? CatalogStore.Instance.widgetBindings.layoutSettingsFor(widgetID) : undefined;
            case PvPreviewComponent.WidgetConfig.type:
                // `widgetID` is the layout ID of the PV generator that the viewer shows. Save the viewer
                // only while it shows a preview.
                return isWorkspace && this.pvGeneratorWidgets.get(widgetID)?.previewFrame ? {pvGeneratorId: this.workspaceIdOf(PvGeneratorComponent.WidgetConfig.type, widgetID)} : undefined;
            default: {
                const widgetStore = this.widgetsMap.get(widgetType)?.get(widgetID);
                if (isWorkspace && WidgetsStore.isWorkspaceLayoutConfigurable(widgetStore)) {
                    return widgetStore.toWorkspaceLayoutConfig();
                }
                return WidgetsStore.isConfigurable(widgetStore) ? widgetStore.toConfig() : undefined;
            }
        }
    };

    /** Brings the window of a popped-out widget to the front. Returns whether there is one. */
    focusPoppedOutWidget = (componentType: string): boolean => {
        let popoutWindow: Window | undefined;
        LayoutStore.Instance.layoutModel?.visitNodes(node => {
            if (node.getType() === "tab" && (node as TabNode).getComponent() === componentType && (node as TabNode).isPoppedOut()) {
                popoutWindow ??= (node as TabNode).getLayout().getWindow();
            }
        });
        popoutWindow?.focus();
        return popoutWindow !== undefined;
    };

    /** Selects an existing docked widget tab, preferring the canonical component id when multiple instances exist. */
    @action selectDockedWidgetTab = (componentType: string): boolean => {
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (!layoutModel) {
            return false;
        }

        let canonicalTab: TabNode | undefined;
        let firstTab: TabNode | undefined;
        layoutModel.visitNodes(node => {
            if (node.getType() !== "tab") {
                return;
            }
            const tabNode = node as TabNode;
            if (tabNode.getComponent() !== componentType || tabNode.isPoppedOut()) {
                return;
            }
            if (!firstTab) {
                firstTab = tabNode;
            }
            if (tabNode.getId() === componentType) {
                canonicalTab = tabNode;
            }
        });

        const tab = canonicalTab ?? firstTab;
        if (!tab) {
            return false;
        }
        layoutModel.doAction(Actions.selectTab(tab.getId()));
        return true;
    };

    @action onCogPinedClick = (node: TabNode) => {
        const parentId = node.getId();
        const parentType = node.getComponent() || "";
        const parentTitle = node.getName();
        // apply for image viewer, stokes, spectral profiler, spatial profiler, Render Config, Histogram, Catalog Overlay, Layer List
        const floatingSettingsAppliedWidgets = [
            ImageViewComponent.WidgetConfig.type,
            StokesAnalysisComponent.WidgetConfig.type,
            SpectralProfilerComponent.WidgetConfig.type,
            SpatialProfilerComponent.WidgetConfig.type,
            RenderConfigComponent.WidgetConfig.type,
            HistogramComponent.WidgetConfig.type,
            CatalogOverlayComponent.WidgetConfig.type,
            LayerListComponent.WidgetConfig.type,
            AnimatorComponent.WidgetConfig.type
        ];
        if (floatingSettingsAppliedWidgets.indexOf(parentType) === -1) {
            return;
        }
        this.createFloatingSettingsWidget(parentType === "image-view" ? "Image View" : parentTitle, parentId, parentType);
    };

    @action unpinWidget = (node: TabNode) => {
        const id = node.getId();
        const type = node.getComponent() || "";
        const title = node.getName();

        // Avoid floating ImageViewComponent
        if (type === ImageViewComponent.WidgetConfig.type) {
            return;
        }

        // Get widget type from config
        const widgetConfig = new WidgetConfig(id, getWidgetMap().get(type)?.config ?? PlaceholderComponent.WidgetConfig);
        widgetConfig.title = title;

        if (type === CatalogOverlayComponent.WidgetConfig.type) {
            widgetConfig.componentId = id;
        }

        if (type === PvPreviewComponent.WidgetConfig.type) {
            const nodeConfig = node.getConfig() || {};
            widgetConfig.parentId = nodeConfig.id || id;
            widgetConfig.parentType = PvPreviewComponent.WidgetConfig.parentType;
        }

        const catalogPlotWidgetStore = this.catalogPlotWidgets.get(id);
        if (catalogPlotWidgetStore) {
            widgetConfig.helpType = catalogPlotWidgetStore.plotType === CatalogPlotType.Histogram ? HelpType.CATALOG_HISTOGRAM_PLOT : HelpType.CATALOG_SCATTER_PLOT;
        }

        // Set default size and position from the existing item
        const rect = node.getRect();
        if (rect && rect.width && rect.height) {
            widgetConfig.setDefaultSize(Math.round(rect.width / 25.0) * 25, Math.round(rect.height / 25.0) * 25);
            // Snap position to grid and adjust for title and container offset
            widgetConfig.setDefaultPosition(Math.round(rect.x / 25.0) * 25 + 5, Math.round(rect.y / 25.0) * 25 - 25);
        }

        this.addFloatingWidget(widgetConfig);
        this.beingUnpinned.add(id);
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (layoutModel) {
            layoutModel.doAction(Actions.deleteTab(id));
        }
        this.beingUnpinned.delete(id);
    };

    /** Finds an open widget by its ID, or else the first one of a type: the tab of a docked one, or the config of a floating one. */
    private findOpenWidget = (idOrType: string): TabNode | WidgetConfig | undefined => {
        const tabs: TabNode[] = [];
        LayoutStore.Instance.layoutModel?.visitNodes(node => {
            if (node.getType() === "tab") {
                tabs.push(node as TabNode);
            }
        });
        return tabs.find(tab => tab.getId() === idOrType) ?? this.floatingWidgets.find(config => config.id === idOrType) ?? tabs.find(tab => tab.getComponent() === idOrType) ?? this.floatingWidgets.find(config => config.type === idOrType);
    };

    /**
     * Shows the settings of an open widget in their own browser window, or brings that window to the front. Closing the
     * window puts the settings back in the main window. The user interface has no button for it: code snippets and
     * scripts call this function by name, so keep the name.
     *
     * @param idOrType - the ID of the widget, such as "spectral-profiler-0", or its type, as for `popOutWidget`
     * @returns whether the settings are in their own window
     */
    popOutSettings = async (idOrType: string): Promise<boolean> => {
        const widget = this.findOpenWidget(idOrType);
        if (!widget) {
            return false;
        }
        const isFloating = widget instanceof WidgetConfig;
        const parentId = isFloating ? widget.id : widget.getId();
        const parentType = (isFloating ? widget.type : widget.getComponent()) ?? "";
        // The same widgets that show the button of the settings
        if (!WidgetsStore.ShowCogWidgets.includes(parentType) || (parentType === RenderConfigComponent.WidgetConfig.type && AppStore.Instance.activeImage?.type === ImageType.COLOR_BLENDING)) {
            return false;
        }
        const title = isFloating ? widget.title : widget.getName();
        this.createFloatingSettingsWidget(parentType === ImageViewComponent.WidgetConfig.type ? "Image View" : (title ?? ""), parentId, parentType);

        const panel = this.floatingWidgets.find(config => config.parentId === parentId && this.floatingSettingsWidgets.has(config.id));
        if (!panel) {
            return false;
        }
        return this.settingsPopoutWindows.has(panel.id) || this.openSettingsWindow(panel);
    };

    /** Opens the window of a settings panel, or waits for the one that is loading. */
    private openSettingsWindow = (panel: WidgetConfig): Promise<boolean> => {
        const request = this.settingsRequests.get(panel.id);
        if (request?.panel === panel) {
            return request.result;
        }
        const result = this.loadSettingsWindow(panel).finally(() => {
            if (this.settingsRequests.get(panel.id)?.result === result) {
                this.settingsRequests.delete(panel.id);
            }
        });
        this.settingsRequests.set(panel.id, {panel, result});
        return result;
    };

    private loadSettingsWindow = async (panel: WidgetConfig): Promise<boolean> => {
        const {id} = panel;
        const ownerWindow = this.getOwnerWindowOnOtherScreen(panel);
        const popoutWindow = await openPopoutWindow(
            () => document.querySelector(`[data-testid="${id}-content"]`)?.closest<HTMLElement>(".floating-widget"),
            () => this.floatingWidgets.includes(panel),
            ownerWindow && {window: ownerWindow, width: panel.defaultWidth, height: panel.defaultHeight + FloatingWidgetComponent.HEADER_HEIGHT}
        );
        if (popoutWindow === null || !this.floatingWidgets.includes(panel)) {
            popoutWindow?.close();
            return false;
        }
        if (!popoutWindow) {
            AppToaster.show(WarningToast(POPOUT_BLOCKED_MESSAGE));
            return false;
        }
        // The widget can go back to the main window while the window of its settings loads.
        if (ownerWindow?.closed) {
            popoutWindow.close();
            return false;
        }
        this.showSettingsInPopoutWindow(id, popoutWindow, ownerWindow !== undefined);
        return this.settingsPopoutWindows.has(id);
    };

    /** Returns the pop-out window of the widget of a settings panel, when it is not on the screen of the main window. */
    private getOwnerWindowOnOtherScreen = (panel: WidgetConfig): Window | undefined => {
        const owner = panel.parentId ? LayoutStore.Instance.layoutModel?.getNodeById(panel.parentId) : undefined;
        if (owner?.getType() !== "tab" || !(owner as TabNode).isPoppedOut()) {
            return undefined;
        }
        const ownerWindow = (owner as TabNode).getLayout().getWindow();
        return ownerWindow && !ownerWindow.closed && !areOnSameScreen(ownerWindow, window) ? ownerWindow : undefined;
    };

    /** Shows the settings of a widget on the screen where the widget is. */
    private moveSettingsToOwner = (parentId: string) => {
        const panel = this.floatingWidgets.find(config => config.parentId === parentId && config.type === "floating-settings");
        if (!panel) {
            return;
        }
        const ownerWindow = this.getOwnerWindowOnOtherScreen(panel);
        const settingsWindow = this.settingsPopoutWindows.get(panel.id);
        if (!ownerWindow) {
            if (this.settingsBesideOwner.has(panel.id)) {
                this.putBackSettings(panel.id);
            }
            return;
        }
        if (settingsWindow && areOnSameScreen(settingsWindow, ownerWindow)) {
            return;
        }
        // A browser does not let a page move a window to another screen, so another window opens there.
        if (settingsWindow) {
            this.putBackSettings(panel.id);
        }
        this.openSettingsWindow(panel);
    };

    /** FlexLayout callback for App.tsx, after each change of the layout and before it is drawn. */
    onModelChange = (model: Model, {type}: Action) => {
        if (type === Actions.POPOUT_TAB || type === Actions.POPOUT_TABSET) {
            model.getLayouts().forEach(layout => {
                if (!layout.isMainLayout() && !layout.getWindow()) {
                    const {x, y, width, height} = keepOnScreenOf(window, layout.getRect());
                    layout.setRect(new Rect(x, y, width, height));
                }
            });
        }
        // The settings go back to the main window with their widget.
        this.floatingWidgets.forEach(({id, parentId}) => {
            if (parentId && this.settingsBesideOwner.has(id) && !(model.getNodeById(parentId) as TabNode | undefined)?.isPoppedOut()) {
                this.putBackSettings(id);
            }
        });
    };

    @action private showSettingsInPopoutWindow = (id: string, popoutWindow: Window, isBesideOwner: boolean) => {
        // While the window loads, it or the panel can close, or a second call can open another window.
        if (popoutWindow.closed || this.settingsPopoutWindows.has(id)) {
            popoutWindow.close();
            return;
        }
        this.settingsPopoutWindows.set(id, popoutWindow);
        if (isBesideOwner) {
            this.settingsBesideOwner.add(id);
        }
        popoutWindow.addEventListener("pagehide", () => {
            if (this.settingsPopoutWindows.get(id) !== popoutWindow) {
                return;
            }
            const shouldClosePanel = this.settingsBesideOwner.has(id);
            this.putBackSettings(id);
            // A panel beside its widget was not in the main window before, so it closes like a floating one.
            if (shouldClosePanel) {
                this.layerListWidgets.get(this.floatingSettingsWidgets.get(id) ?? "")?.resetSelectedFrameIndex();
                this.removeFloatingWidget(id);
            }
        });
    };

    /** Moves a popped-out settings panel back to the main window, where it was before. */
    @action putBackSettings = (id: string) => {
        const popoutWindow = this.settingsPopoutWindows.get(id);
        this.settingsPopoutWindows.delete(id);
        this.settingsBesideOwner.delete(id);
        popoutWindow?.close();
    };

    /**
     * Moves an open widget to its own browser window, or brings its window to the front. Only the image viewer has a
     * button for it: code snippets and scripts call this function by name for the other widgets, so keep the name.
     *
     * @param idOrType - the ID of a widget, such as "stats-0", or a type, such as "stats", for the first widget of it
     * @returns whether the widget is in its own window
     */
    @action popOutWidget = (idOrType: string): boolean => {
        const layoutModel = LayoutStore.Instance.layoutModel;
        const widget = this.findOpenWidget(idOrType);
        if (!layoutModel || !widget) {
            return false;
        }
        if (widget instanceof WidgetConfig) {
            this.popoutFloatingWidget(widget);
            return (layoutModel.getNodeById(widget.id) as TabNode | undefined)?.isPoppedOut() ?? false;
        }
        if (widget.isPoppedOut()) {
            widget.getLayout().getWindow()?.focus();
            return true;
        }
        // The same path as the button of FlexLayout, which keeps the place of the widget.
        const popoutAction = this.onAction(Actions.popoutTab(widget.getId()));
        if (popoutAction) {
            layoutModel.doAction(popoutAction);
            // The image viewer never floats, so its window keeps the shape of its docked place.
            if (widget.getComponent() !== ImageViewComponent.WidgetConfig.type) {
                this.setNewPopoutSize(widget, new WidgetConfig(widget.getId(), getWidgetMap().get(widget.getComponent() ?? "")?.config ?? PlaceholderComponent.WidgetConfig));
            }
        }
        return widget.isPoppedOut();
    };

    /** Gives the window that is about to open for a widget the size of the floating widget, instead of the size of a tab set. */
    private setNewPopoutSize = (tabNode: TabNode, {defaultWidth: width, defaultHeight: height}: WidgetConfig) => {
        const layout = tabNode.getLayout();
        if (layout.isMainLayout()) {
            return;
        }
        const {x, y} = layout.getRect();
        const area = keepOnScreenOf(window, {x, y, width, height});
        layout.setRect(new Rect(area.x, area.y, area.width, area.height));
        this.newPopoutSizes.set(tabNode.getId(), {width, height});
    };

    private fitNewPopout = (id: string, popoutWindow: Window) => {
        const size = this.newPopoutSizes.get(id);
        if (size) {
            this.newPopoutSizes.delete(id);
            fitPopoutWindow(popoutWindow, () => popoutWindow.document.querySelector<HTMLElement>(".flexlayout__tab"), size);
        }
    };

    @action popoutFloatingWidget = (widgetConfig: WidgetConfig) => {
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (!layoutModel) {
            return;
        }
        if (!canPopoutWidget(widgetConfig.type)) {
            return;
        }

        const id = widgetConfig.id;
        const tabJson: any = {
            type: "tab",
            component: widgetConfig.type,
            name: widgetConfig.title || widgetConfig.type,
            id,
            enablePopout: true,
            enablePopoutIcon: hasPopoutButton(widgetConfig.type)
        };

        if (widgetConfig.type === PlaceholderComponent.WidgetConfig.type) {
            tabJson.config = {id, label: widgetConfig.title};
        } else if (widgetConfig.type === PvPreviewComponent.WidgetConfig.type) {
            tabJson.config = {id: widgetConfig.parentId};
        } else {
            tabJson.config = {id};
        }

        const firstTabSet = layoutModel.getFirstTabSet();
        this.floatingOriginPopouts.set(id, widgetConfig);
        this.beingUnpinned.add(id);
        layoutModel.doAction(Actions.addTab(tabJson, firstTabSet.getId(), DockLocation.CENTER, -1, false));
        layoutModel.doAction(Actions.popoutTab(id));
        this.setNewPopoutSize(layoutModel.getNodeById(id) as TabNode, widgetConfig);
        this.removeFloatingWidget(id, true);
        this.beingUnpinned.delete(id);
    };

    @action onHelpPinedClick = (ev: React.MouseEvent, node: TabNode) => {
        const type = node.getComponent() || "";
        const widgetConfig = getWidgetMap().get(type)?.config ?? PlaceholderComponent.WidgetConfig;
        const rect = node.getRect();
        let centerX = 0;
        if (rect && rect.width) {
            centerX = ev.currentTarget.getBoundingClientRect().right + 36 - rect.width * 0.5; // 36(px) is the length between help button and right border of widget
        }
        const containerWidth = (ev.currentTarget as Element).ownerDocument.body.clientWidth;
        const helpStore = HelpStore.Instance;
        const toggleOrShow = (helpType: HelpType) => {
            if (helpStore.isHelpVisible && helpStore.type === helpType) {
                helpStore.hideHelpDrawer();
            } else {
                helpStore.showHelpDrawer(helpType, centerX, containerWidth);
            }
        };
        if (widgetConfig.helpType && !Array.isArray(widgetConfig.helpType)) {
            toggleOrShow(widgetConfig.helpType);
        } else {
            const id = node.getId();
            const catalogPlotWidgetStore = this.catalogPlotWidgets.get(id);
            if (catalogPlotWidgetStore) {
                toggleOrShow(catalogPlotWidgetStore.plotType === CatalogPlotType.Histogram ? HelpType.CATALOG_HISTOGRAM_PLOT : HelpType.CATALOG_SCATTER_PLOT);
            }

            const renderConfigWidgetStore = this.renderConfigWidgets.get(id);
            if (renderConfigWidgetStore) {
                toggleOrShow(AppStore.Instance.activeImage?.type === ImageType.COLOR_BLENDING ? HelpType.RENDER_CONFIG_COLOR_BLENDING : HelpType.RENDER_CONFIG);
            }
        }
    };

    onImagePanelButtonClick = () => {
        const channelMapStore = AppStore.Instance.channelMapStore;
        if (channelMapStore.isChannelMapEnabled) {
            channelMapStore.setChannelMapEnabled(false);
        } else {
            const imageViewConfig = AppStore.Instance.imageViewConfigStore;
            imageViewConfig.setMultiPanelEnabled(!imageViewConfig.isMultiPanelEnabled);
        }
    };

    onChannelMapButtonClick = () => {
        AppStore.Instance.channelMapStore.setChannelMapEnabled(!AppStore.Instance.channelMapStore.isChannelMapEnabled);
    };

    private getImagePanelButtonTooltip = (imagePanelMode: ImagePanelMode) => {
        return imagePanelMode === ImagePanelMode.None ? "Switch to multi-panel" : "Switch to single panel";
    };

    private getImagePanelButtonIcon = (imagePanelMode: ImagePanelMode) => {
        return imagePanelMode === ImagePanelMode.None ? Classes.iconClass("square") : Classes.iconClass("grid-view");
    };

    onNextPageClick = () => {
        const appStore = AppStore.Instance;
        const config = appStore.imageViewConfigStore;
        const firstIndexInNextPage = (config.currentImagePage + 1) * config.imagesPerPage;
        if (config.imageNum > firstIndexInNextPage) {
            appStore.setActiveImageByIndex(firstIndexInNextPage);
        }
    };

    onPreviousPageClick = () => {
        const appStore = AppStore.Instance;
        const config = appStore.imageViewConfigStore;
        if (config.currentImagePage > 0) {
            appStore.setActiveImageByIndex((config.currentImagePage - 1) * config.imagesPerPage);
        }
    };

    // endregion

    /** The title of the image view widget, which is the file name of the active image. If the active image is a PV preview, the title is the file name of the first image on the page. */
    @computed get imageViewWidgetTitle() {
        const activeImage = AppStore.Instance.activeImage;
        const visibleImages = AppStore.Instance.imageViewConfigStore.visibleImages;
        // The Image List keeps its own copy of each item, so the active image is found by its type and store.
        const isActiveVisible = activeImage?.type !== ImageType.PV_PREVIEW && visibleImages.some(image => AppStore.Instance.isActiveImage(image));
        const titleImage = isActiveVisible ? activeImage : visibleImages[0];
        return titleImage ? (titleImage?.store?.filename ?? "") : "No image loaded";
    }

    /** Updates the title of the image view widget using {@link imageViewWidgetTitle}. */
    @action updateImageWidgetTitle = () => {
        const layoutModel = LayoutStore.Instance.layoutModel;
        const newTitle = this.imageViewWidgetTitle;
        if (layoutModel) {
            layoutModel.visitNodes(node => {
                if (node.getType() === "tab") {
                    const tabNode = node as TabNode;
                    if (tabNode.getComponent() === ImageViewComponent.WidgetConfig.type && tabNode.getName() !== newTitle) {
                        layoutModel.doAction(Actions.renameTab(tabNode.getId(), newTitle));
                    }
                }
            });
        }

        // Update floating window title
        const imageViewWidget = this.floatingWidgets.find(w => w.type === ImageViewComponent.WidgetConfig.type);
        if (imageViewWidget && imageViewWidget.title !== newTitle) {
            this.setWidgetTitle(imageViewWidget.id, newTitle);
        }
    };

    @action setWidgetTitle(id: string, title: string) {
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (layoutModel) {
            const node = layoutModel.getNodeById(id);
            if (node && node.getType() === "tab") {
                layoutModel.doAction(Actions.renameTab(id, title));
            }
        }

        const widget = this.floatingWidgets.find(w => w.id === id);
        if (widget) {
            widget.title = title;
        }
    }

    @action setWidgetComponentTitle(componentId: string, title: string) {
        const layoutModel = LayoutStore.Instance.layoutModel;
        if (layoutModel) {
            const node = layoutModel.getNodeById(componentId);
            if (node && node.getType() === "tab") {
                layoutModel.doAction(Actions.renameTab(componentId, title));
            }
        }

        const widgetComponent = this.floatingWidgets.find(w => w.componentId === componentId);
        if (widgetComponent) {
            widgetComponent.title = title;
        }
    }

    @action changeWidgetId(id: string, newId: string) {
        const widget = this.floatingWidgets.find(w => w.id === id);
        if (widget) {
            widget.id = newId;
        }
    }

    // region Widgets created from the registration table
    /**
     * Adds a store for a widget whose registration has `createStore`, and applies the settings that a
     * layout saved for it. Returns the ID that the layout uses for the widget, or null when no store
     * is created. This ID is not the `widgetId` of the widget.
     *
     * @param persistence - the kind of layout that saved the settings.
     */
    @action addWidget(widgetType: string, id: string | null = null, widgetSettings: object | null = null, persistence: LayoutPersistence = "regular"): string | null {
        const widgets = this.widgetsMap.get(widgetType);
        const createStore = getWidgetMap().get(widgetType)?.createStore;
        if (!widgets || !createStore) {
            return null;
        }

        if (!id) {
            id = this.getNextId(widgetType);
        }

        if (id) {
            const widgetStore = createStore();
            if (widgetSettings) {
                if (persistence === "workspace" && WidgetsStore.isWorkspaceLayoutConfigurable(widgetStore)) {
                    widgetStore.applyWorkspaceLayoutConfig(widgetSettings);
                } else if (WidgetsStore.isConfigurable(widgetStore)) {
                    widgetStore.applyConfig(widgetSettings);
                }
            }
            if (WidgetsStore.isIdentified(widgetStore)) {
                widgetStore.widgetId = this.uniqueWidgetId(widgetStore.widgetId || id);
            }
            widgets.set(id, widgetStore);
        }
        return id;
    }

    createFloatingWidgetOfType = (widgetType: string) => {
        const defaultConfig = getWidgetMap().get(widgetType)?.config;
        const id = this.addWidget(widgetType);
        if (defaultConfig && id !== null) {
            this.addFloatingWidget(new WidgetConfig(id, defaultConfig));
        }
    };

    // Each of these methods opens a floating widget of one type, as a short form of
    // `createFloatingWidgetOfType`. Code snippets and the tutorials call them by name, so keep them.
    createFloatingSpatialProfilerWidget = () => this.createFloatingWidgetOfType(SpatialProfilerComponent.WidgetConfig.type);
    createFloatingSpectralProfilerWidget = () => this.createFloatingWidgetOfType(SpectralProfilerComponent.WidgetConfig.type);
    createFloatingStokesWidget = () => this.createFloatingWidgetOfType(StokesAnalysisComponent.WidgetConfig.type);
    createFloatingSpectralLineQueryWidget = () => this.createFloatingWidgetOfType(SpectralLineQueryComponent.WidgetConfig.type);
    createFloatingStatsWidget = () => this.createFloatingWidgetOfType(StatsComponent.WidgetConfig.type);
    createFloatingHistogramWidget = () => this.createFloatingWidgetOfType(HistogramComponent.WidgetConfig.type);
    createFloatingRenderWidget = () => this.createFloatingWidgetOfType(RenderConfigComponent.WidgetConfig.type);
    createFloatingLogWidget = () => this.createFloatingWidgetOfType(LogComponent.WidgetConfig.type);
    createFloatingAnimatorWidget = () => this.createFloatingWidgetOfType(AnimatorComponent.WidgetConfig.type);
    createFloatingChannelMapControlWidget = () => this.createFloatingWidgetOfType(ChannelMapControlComponent.WidgetConfig.type);
    createFloatingRegionListWidget = () => this.createFloatingWidgetOfType(RegionListComponent.WidgetConfig.type);
    createFloatingLayerListWidget = () => this.createFloatingWidgetOfType(LayerListComponent.WidgetConfig.type);
    createFloatingCursorInfoWidget = () => this.createFloatingWidgetOfType(CursorInfoComponent.WidgetConfig.type);
    createFloatingPvGeneratorWidget = () => this.createFloatingWidgetOfType(PvGeneratorComponent.WidgetConfig.type);

    // endregion

    // region Spectral Profile Widgets

    @computed get spectralProfilerList(): string[] {
        return Array.from(this.spectralProfileWidgets.keys());
    }

    @computed get hasSpectralProfiler(): boolean {
        return this.spectralProfileWidgets && this.spectralProfileWidgets.size > 0;
    }

    // check whether any spectral widget is streaming data
    @computed get isSpectralWidgetStreamingData(): boolean {
        let isStreamingData = false;
        this.spectralProfileWidgets.forEach(widgetStore => {
            isStreamingData = isStreamingData || widgetStore.isStreamingData;
        });
        return isStreamingData;
    }

    public getSpectralWidgetStoreByID = (id: string): SpectralProfileWidgetStore | undefined => this.spectralProfileWidgets.get(id);

    // endregion

    // region Catalog Overlay Widgets
    private getUniqueCatalogWidgetId = (preferredWidgetId: string, componentId: string): string => {
        const usedWidgetIds = new Set<string>();
        this.catalogWidgets.forEach((widgetStore, existingComponentId) => {
            if (existingComponentId !== componentId && widgetStore.widgetId) {
                usedWidgetIds.add(widgetStore.widgetId);
            }
        });
        if (preferredWidgetId && !usedWidgetIds.has(preferredWidgetId)) {
            return preferredWidgetId;
        }
        if (!usedWidgetIds.has(componentId)) {
            return componentId;
        }

        let suffix = 0;
        let widgetId = `${componentId}-${suffix}`;
        while (usedWidgetIds.has(widgetId)) {
            suffix++;
            widgetId = `${componentId}-${suffix}`;
        }
        return widgetId;
    };

    private ensureCatalogWidgetIdUnique = (componentId: string, widgetStore: CatalogWidgetStore) => {
        const uniqueWidgetId = this.getUniqueCatalogWidgetId(widgetStore.widgetId, componentId);
        if (widgetStore.widgetId !== uniqueWidgetId) {
            widgetStore.setWidgetId(uniqueWidgetId);
        }
    };

    private getNextComponentId = (config: DefaultWidgetConfig) => {
        // Find the next appropriate ID
        let nextIndex = 0;
        const componentIds = new Set<string>();

        if (config.type === CatalogPlotComponent.WidgetConfig.type) {
            CatalogStore.Instance.widgetBindings.componentIds().forEach(componentId => componentIds.add(componentId));
        } else if (config.type === CatalogOverlayComponent.WidgetConfig.type) {
            this.catalogWidgets.forEach((_value, componentId) => componentIds.add(componentId));
        }

        while (true) {
            const nextId = `${config.componentId}-${nextIndex}`;
            if (!componentIds.has(nextId)) {
                return nextId;
            }
            nextIndex++;
        }
    };

    private createFloatingCatalogWidgetInstance = (selectedCatalogId: number | undefined, widgetId?: string): string => {
        const widgetComponentId = this.getNextComponentId(CatalogOverlayComponent.WidgetConfig);
        const widgetStore = this.getCatalogWidgetStore(widgetComponentId, selectedCatalogId);
        if (widgetId) {
            widgetStore.setWidgetId(widgetId);
            this.ensureCatalogWidgetIdUnique(widgetComponentId, widgetStore);
        }
        const config = new WidgetConfig(widgetComponentId, CatalogOverlayComponent.WidgetConfig);
        config.componentId = widgetComponentId;
        this.addFloatingWidget(config);
        return widgetComponentId;
    };

    createFloatingCatalogWidget = (catalogFileId: number): string => {
        CatalogStore.Instance.getOrCreateCatalogDisplayStore(catalogFileId);
        return this.createFloatingCatalogWidgetInstance(catalogFileId);
    };

    @action restoreCatalogWidgets = (widgetIds: string[]) => {
        const existingWidgetIds = new Set<string>();
        this.catalogWidgets.forEach(widgetStore => {
            if (widgetStore.widgetId) {
                existingWidgetIds.add(widgetStore.widgetId);
            }
        });

        for (const widgetId of widgetIds) {
            if (widgetId && !existingWidgetIds.has(widgetId)) {
                const widgetComponentId = this.createFloatingCatalogWidgetInstance(undefined, widgetId);
                const restoredWidgetId = this.catalogWidgets.get(widgetComponentId)?.widgetId;
                if (restoredWidgetId) {
                    existingWidgetIds.add(restoredWidgetId);
                }
            }
        }
    };

    reloadFloatingCatalogWidget = () => {
        // Show a catalog that is loaded, preferring one on the active image: file IDs are not
        // contiguous once a catalog has been closed, so the number of catalogs is not one of them.
        const catalogStore = CatalogStore.Instance;
        const catalogFileId = catalogStore.activeCatalogFiles.find(fileId => catalogStore.catalogProfileStores.has(fileId)) ?? catalogStore.catalogProfileStores.keys().next().value;
        const componentId = this.getNextComponentId(CatalogOverlayComponent.WidgetConfig);
        const config = new WidgetConfig(componentId, CatalogOverlayComponent.WidgetConfig);
        config.componentId = componentId;
        if (catalogFileId !== undefined) {
            this.getCatalogWidgetStore(componentId, catalogFileId);
        }
        this.addFloatingWidget(config);
    };

    /** Drop a catalog widget's state. */
    @action deleteCatalogWidget = (componentId: string) => {
        CatalogStore.Instance.widgetBindings.removeTable(componentId);
        this.catalogWidgets.delete(componentId);
    };

    /** The widget-scoped state one catalog overlay component holds, if it has been given any. */
    public catalogWidgetStore = (componentId: string): CatalogWidgetStore | undefined => {
        return this.catalogWidgets.get(componentId);
    };

    /** Get or create the widget-scoped state for one catalog overlay component. */
    @action getCatalogWidgetStore = (componentId: string, selectedCatalogId?: number): CatalogWidgetStore => {
        let widgetStore = this.catalogWidgets.get(componentId);
        if (!widgetStore) {
            widgetStore = new CatalogWidgetStore(this.getUniqueCatalogWidgetId(componentId, componentId));
            this.catalogWidgets.set(componentId, widgetStore);
            CatalogStore.Instance.widgetBindings.initTable(componentId, selectedCatalogId);
        }
        return widgetStore;
    };

    // endregion

    // region Catalog Plot Widgets
    createFloatingCatalogPlotWidget = (props: CatalogPlotWidgetStoreProps): {widgetStoreId: string | null; widgetComponentId: string} => {
        const defaultConfig = CatalogPlotComponent.WidgetConfig;
        const widgetStoreId = this.addCatalogPlotWidget(props);
        const widgetComponentId = this.getNextComponentId(defaultConfig);
        if (widgetStoreId !== null) {
            const config = new WidgetConfig(widgetStoreId, defaultConfig);
            config.id = widgetStoreId;
            config.componentId = widgetComponentId;
            config.helpType = props.plotType === CatalogPlotType.Histogram ? HelpType.CATALOG_HISTOGRAM_PLOT : HelpType.CATALOG_SCATTER_PLOT;
            this.addFloatingWidget(config);
        }
        return {widgetStoreId, widgetComponentId};
    };

    @action addCatalogPlotWidget(props: CatalogPlotWidgetStoreProps, id: string | null = null, widgetSettings: object | null = null) {
        // Generate new id if none passed in
        if (!id) {
            id = this.getNextId(CatalogPlotComponent.WidgetConfig.type);
        }

        if (id) {
            if (this.catalogPlotWidgets.has(id)) {
                CatalogStore.Instance.widgetBindings.deletePlot(id);
            }
            const widgetStore = new CatalogPlotWidgetStore(props);
            this.catalogPlotWidgets.set(id, widgetStore);
            if (widgetSettings) {
                widgetStore.applyLayoutSettings(widgetSettings as Partial<CatalogPlotLayoutSettings>);
            }
        }
        return id;
    }

    // endregion

    // region Floating Settings
    createFloatingSettingsWidget = (title: string, parentId: string, parentType: string) => {
        if (this.showSettingsWidgetOf(parentId)) {
            this.moveSettingsToOwner(parentId);
            return;
        }
        const defaultConfig = getWidgetMap().get(parentType)?.settingsConfig ?? PlaceholderComponent.WidgetConfig;
        const id = this.addFloatingSettingsWidget(null, parentId, defaultConfig.type);
        if (id !== null) {
            const config = new WidgetConfig(id, defaultConfig);
            config.title = parentType === PvGeneratorComponent.WidgetConfig.type ? title : title + " Settings";
            config.parentId = parentId;
            config.parentType = parentType;
            if (config.id) {
                this.addFloatingWidget(config);
                this.moveSettingsToOwner(parentId);
            }
        }
    };

    /**
     * Shows the settings widget that is already open for the widget `parentId`: brings it above the
     * other floating widgets, or selects its tab when it is docked. Returns false when none is open.
     */
    @action private showSettingsWidgetOf = (parentId: string): boolean => {
        const settingsId = [...this.floatingSettingsWidgets].find(([, id]) => id === parentId)?.[0];
        if (!settingsId) {
            return false;
        }
        const floatingWidget = this.floatingWidgets.find(w => w.id === settingsId);
        if (floatingWidget) {
            this.settingsPopoutWindows.get(settingsId)?.focus();
            AppStore.Instance.zIndexManager.updateIndexOnSelect(floatingWidget.componentId || floatingWidget.id);
            return true;
        }
        const layoutModel = LayoutStore.Instance.layoutModel;
        const tabNode = layoutModel?.getNodeById(settingsId) as TabNode | undefined;
        if (layoutModel && tabNode?.getType() === "tab" && !tabNode.isSelected()) {
            layoutModel.doAction(Actions.selectTab(settingsId));
        }
        return true;
    };

    /**
     * Returns the ID that a workspace saves for a widget: the `widgetId` of its store when it has
     * one, and otherwise the ID that the layout uses for it. The `widgetId` stays the same when a
     * layout adds the widget again, and the layout ID can change.
     */
    workspaceIdOf = (widgetType: string, id: string): string => {
        const store = this.widgetsMap.get(widgetType)?.get(id);
        return WidgetsStore.isIdentified(store) && store.widgetId ? store.widgetId : id;
    };

    /**
     * Returns the ID that the layout uses for the widget that a workspace saved as `workspaceId`.
     * Returns undefined when no such widget is open.
     */
    layoutIdOf = (widgetType: string, workspaceId: string): string | undefined => {
        const widgets = this.widgetsMap.get(widgetType);
        if (widgets) {
            return [...widgets.keys()].find(id => this.workspaceIdOf(widgetType, id) === workspaceId);
        }
        // A widget without a store, such as the image view. The image view uses its type as its ID.
        const isOpen = workspaceId === widgetType || this.floatingWidgets.some(w => w.id === workspaceId) || !!LayoutStore.Instance.layoutModel?.getNodeById(workspaceId);
        return isOpen ? workspaceId : undefined;
    };

    @action addFloatingSettingsWidget(id: string | null = null, parentId: string, type: string) {
        // Generate new id if none passed in
        if (!id) {
            id = this.getNextSettingId(type, parentId);
        }
        if (id) {
            this.floatingSettingsWidgets.set(id, parentId);
        }
        return id;
    }

    // endregion

    // region Floating Widgets
    @action selectFloatingWidget = (id: string) => {
        const selectedWidgetIndex = this.floatingWidgets.findIndex(w => w.id === id);
        const N = this.floatingWidgets.length;
        // Only rearrange floatingWidgets if the id is found and the widget isn't already selected.
        if (N > 1 && selectedWidgetIndex >= 0 && selectedWidgetIndex < N - 1) {
            const selectedWidget = this.floatingWidgets[selectedWidgetIndex];
            for (let i = 0; i < N - 1; i++) {
                if (i >= selectedWidgetIndex) {
                    this.floatingWidgets[i] = this.floatingWidgets[i + 1];
                }
            }
            this.floatingWidgets[N - 1] = selectedWidget;
        }
    };

    @action addFloatingWidget = (widget: WidgetConfig) => {
        if (widget.defaultX === undefined || widget.defaultY === undefined || !(widget.defaultX >= 0 && widget.defaultY >= 0)) {
            const offset = this.getFloatingWidgetOffset();
            if (widget.type === "floating-settings" && widget.parentType === SpectralProfilerComponent.WidgetConfig.type) {
                // Move the Moments panel up before shrinking it so Generate stays reachable on shorter screens.
                const bottom = window.innerHeight - FloatingWidgetComponent.HEADER_HEIGHT;
                const top = FloatingWidgetComponent.ROOT_MENU_HEIGHT;
                const height = Math.max(widget.minHeight, Math.min(widget.defaultHeight, bottom - top));
                widget.setDefaultSize(widget.defaultWidth, height);
                widget.setDefaultPosition(offset, Math.max(top, Math.min(offset, bottom - height)));
            } else {
                widget.setDefaultPosition(offset, offset);
            }
        }
        this.floatingWidgets.push(widget);

        const zIndexManager = AppStore.Instance.zIndexManager;
        const id = widget.componentId ? widget.componentId : widget.id;
        zIndexManager.assignIndex(id);
    };

    // Removes a widget from the floating widget array, optionally removing the widget's associated store
    @action removeFloatingWidget = (id: string, shouldPreserveStore: boolean = false) => {
        const widget = this.floatingWidgets.find(w => w.id === id);
        const zIndexManager = AppStore.Instance.zIndexManager;

        if (widget) {
            // The stack holds a widget by its component ID when it has one, such as a catalog plot.
            zIndexManager.updateIndexOnRemove(widget.componentId || id);
            this.floatingWidgets = this.floatingWidgets.filter(w => w.id !== id);
            if (shouldPreserveStore) {
                return;
            }

            this.removeWidget(id, widget.type);
        }
    };
    // endregion

    // remove a widget component by componentId
    @action removeFloatingWidgetComponent = (componentId: string) => {
        const widget = this.floatingWidgets.find(w => w.componentId === componentId);
        const zIndexManager = AppStore.Instance.zIndexManager;

        if (widget) {
            zIndexManager.updateIndexOnRemove(componentId);
            this.floatingWidgets = this.floatingWidgets.filter(w => w.componentId !== componentId);
            this.removeAssociatedFloatingSetting(componentId);
        }
    };

    /**
     * Shows each docked PV Preview Viewer of the layout copy of a workspace in its PV generator again.
     * Call this after the widgets are made, and before the layout is made from `modelJson`. The
     * viewer gets the ID that docking a floating viewer gives it. Then the preview is shown in it when
     * the restore makes the preview again, and closing the viewer closes the preview.
     *
     * @returns the IDs of the viewers whose PV generator was not restored. Delete them from the layout.
     */
    @action public attachDockedPvPreviews = (modelJson: {layout?: unknown}): string[] => {
        const orphans: string[] = [];
        const visit = (node: any) => {
            if (!node || typeof node !== "object") {
                return;
            }
            if (node.type === "tab" && node.component === PvPreviewComponent.WidgetConfig.type) {
                const savedId = node.config?.widgetSettings?.pvGeneratorId;
                const generatorId = typeof savedId === "string" ? this.layoutIdOf(PvGeneratorComponent.WidgetConfig.type, savedId) : undefined;
                const isTaken = generatorId !== undefined && [...this.floatingSettingsWidgets.values()].includes(generatorId);
                if (generatorId === undefined || isTaken) {
                    orphans.push(node.id);
                } else {
                    node.id = `${generatorId}-${PvPreviewComponent.WidgetConfig.type}-0`;
                    node.name = PvPreviewComponent.WidgetConfig.title;
                    node.config = {id: generatorId};
                    this.floatingSettingsWidgets.set(node.id, generatorId);
                }
            }
            (Array.isArray(node.children) ? node.children : []).forEach(visit);
        };
        visit(modelJson.layout);
        return orphans;
    };

    /**
     * Opens the PV Preview Viewer of the PV generator with this layout ID, and fits a new preview to
     * the viewer. A viewer that is open already, such as a docked viewer that a workspace restored,
     * keeps its size. A new floating viewer starts at the default size.
     */
    public openPvPreviewViewer = (generatorId: string, generator: PvGeneratorWidgetStore) => {
        const hasViewer = [...this.floatingSettingsWidgets.values()].includes(generatorId);
        if (hasViewer) {
            // A workspace may have restored this viewer behind another tab. Keep the saved selection.
            generator.onResizePreviewWidget(generator.previewFullViewWidth, generator.previewFullViewHeight);
        } else {
            this.createFloatingSettingsWidget("PV Preview Viewer", generatorId, PvGeneratorComponent.WidgetConfig.type);
            generator.onResizePreviewWidget(PvGeneratorComponent.WidgetConfig.defaultWidth, PvGeneratorComponent.WidgetConfig.defaultHeight);
        }
    };

    /** Closes the PV Preview Viewer of the PV generator with this layout ID, docked or floating. */
    public closePvPreviewViewer = (generatorId: string) => this.removeAssociatedFloatingSetting(generatorId);

    private removeAssociatedFloatingSetting = (widgetId: string) => {
        if (this.floatingSettingsWidgets?.size) {
            let associatedFloatingSettingsId: string | null = null;
            this.floatingSettingsWidgets.forEach((value, key) => {
                if (value === widgetId) {
                    associatedFloatingSettingsId = key;
                }
            });

            const layoutModel = LayoutStore.Instance.layoutModel;
            if (layoutModel && associatedFloatingSettingsId) {
                const node = layoutModel.getNodeById(associatedFloatingSettingsId);
                if (node) {
                    layoutModel.doAction(Actions.deleteTab(associatedFloatingSettingsId));
                }
            }

            if (associatedFloatingSettingsId) {
                this.removeFloatingWidget(associatedFloatingSettingsId, true);
                this.floatingSettingsWidgets.delete(associatedFloatingSettingsId);
            }
        }
    };

    handleToolbarWidgetDragStart = (e: React.DragEvent, widgetConfig: DefaultWidgetConfig) => {
        const layoutRef = LayoutStore.Instance.layoutRef;
        if (!layoutRef?.current) {
            return;
        }

        // A widget that is dragged from the toolbar gets no saved settings.
        const id = this.addWidgetByType(widgetConfig.type, null, null, "regular");
        if (!id) {
            return;
        }

        const tabJson: any = {
            type: "tab",
            component: widgetConfig.type,
            name: widgetConfig.title || widgetConfig.type,
            id,
            config: {id}
        };

        let isDropped = false;
        layoutRef.current.addTabWithDragAndDrop(e.nativeEvent, tabJson, (node: TabNode | undefined) => {
            if (node) {
                isDropped = true;
            }
        });

        // Clean up widget store if drag was cancelled (no drop)
        const target = e.currentTarget;
        const onDragEnd = () => {
            target.removeEventListener("dragend", onDragEnd);
            if (!isDropped) {
                this.removeWidget(id, widgetConfig.type);
            }
        };
        target.addEventListener("dragend", onDragEnd);
    };
}
