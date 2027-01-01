import {type IdentifiedWidgetStore} from "../Config/ConfigurableStore";
import {
    type WorkspaceCatalogOverlayConfig,
    type WorkspaceCatalogPlotConfig,
    type WorkspaceHistogramWidgetConfig,
    type WorkspaceLightCurveWidgetConfig,
    type WorkspacePvGeneratorWidgetConfig,
    type WorkspaceRenderConfigWidgetConfig,
    type WorkspaceSpatialProfileWidgetConfig,
    type WorkspaceSpectralLineQueryWidgetConfig,
    type WorkspaceSpectralProfileWidgetConfig,
    type WorkspaceStatsWidgetConfig,
    type WorkspaceStokesAnalysisWidgetConfig
} from "../Workspace";

/**
 * The Widget Config that a workspace saves for each kind of widget, by the type in the widget's
 * registration. To give another kind of widget a Widget Config, add an entry here. Its store
 * implements `WorkspaceConfigurableWidget`, and its registration has `createStore`. The save and
 * the restore then need no new branch.
 */
export interface WidgetWorkspaceConfigs {
    "catalog-overlay": WorkspaceCatalogOverlayConfig;
    "catalog-plot": WorkspaceCatalogPlotConfig;
    "render-config": WorkspaceRenderConfigWidgetConfig;
    "spatial-profiler": WorkspaceSpatialProfileWidgetConfig;
    "spectral-profiler": WorkspaceSpectralProfileWidgetConfig;
    histogram: WorkspaceHistogramWidgetConfig;
    "light-curve": WorkspaceLightCurveWidgetConfig;
    "pv-generator": WorkspacePvGeneratorWidgetConfig;
    "spectral-line-query": WorkspaceSpectralLineQueryWidgetConfig;
    stats: WorkspaceStatsWidgetConfig;
    stokes: WorkspaceStokesAnalysisWidgetConfig;
}

export type WidgetWorkspaceType = keyof WidgetWorkspaceConfigs;

/** The Widget Config of one widget, with the kind of the widget in `type`. A restore needs the kind to create the widget again when the layout does not have it. */
export type WidgetWorkspaceConfig<TType extends WidgetWorkspaceType = WidgetWorkspaceType> = {[K in TType]: {type: K} & WidgetWorkspaceConfigs[K]}[TType];

export function isWidgetWorkspaceConfigOf<TType extends WidgetWorkspaceType>(config: WidgetWorkspaceConfig, type: TType): config is Extract<WidgetWorkspaceConfig, {type: TType}> {
    return config.type === type;
}

/** The problem that a widget reports when its saved image was not restored. The restore report names the image as the cause. */
export const IMAGE_NOT_RESTORED = "the image it showed was not restored, so it shows the active image";

/** The problem that a widget reports when its saved region was not restored. */
export const REGION_NOT_RESTORED = "the region it showed was not restored, so it shows the active region";

/** The problem that a spectral profiler reports when some of the images whose profiles it showed were not restored. */
export const SOME_IMAGES_NOT_RESTORED = "some of the images whose profiles it showed were not restored";

/** Gives the workspace IDs of the data that a widget shows, while a workspace is saved. */
export interface WorkspaceIdWriter {
    /** Returns the workspace ID of an image, or nothing when the workspace does not save the image. */
    imageIdOf(fileId: number): number | undefined;
}

/** Gives the IDs in this session of the data that a widget showed, while a workspace is restored. */
export interface WorkspaceIdReader {
    /** Returns the file ID that a workspace image has in this session, or nothing when the image was not restored. */
    fileIdOf(workspaceImageId: number): number | undefined;
    /**
     * Returns the ID that a saved region has in this session, or nothing when the region was not
     * restored.
     *
     * @param workspaceImageId - the workspace ID of the image that the region was saved on. Leave
     *                           it out for the image that was in front.
     */
    regionIdOf(workspaceImageId: number | undefined, savedRegionId: number): number | undefined;
    /** Returns whether the image that was in front when the workspace was saved was restored. A widget that follows the active image showed this image. */
    wasActiveImageRestored(): boolean;
    /**
     * Returns whether the image in front was a PV preview that the restore makes again later. A
     * widget that follows the image in front then applies its saved view once the preview is in front.
     */
    isActivePvPreviewPending?(): boolean;
    /** Returns whether the restore put the cursor back where it was saved on the image with this file ID. */
    wasCursorRestoredOn?(fileId: number): boolean;
}

/** For what belongs to the session, and not to an image */
export interface WorkspaceSessionIdReader extends WorkspaceIdReader {
    /** Returns the ID that a saved region of any image has in this session. No two regions of a session have the same ID. */
    regionIdInSession(savedRegionId: number): number | undefined;
}

/**
 * A widget store that saves a Widget Config in a workspace.
 *
 * A restore applies the config in three steps:
 * 1. Point the widget at its image and region.
 * 2. Apply what the widget shows of them.
 * 3. Zoom the widget to its saved range.
 *
 * Each step can reset the result of a later step, so the widget settles between the steps. Each
 * step returns the problems as sentences about the widget. The third step can return nothing when
 * it has no problems. When the first step has problems, the third step does not apply the zoom
 * range. A widget can also skip the zoom when the second step has problems.
 */
export interface WorkspaceConfigurableWidget<TConfig> extends IdentifiedWidgetStore {
    /**
     * The title of the widget's tab, when it depends on the image or region that the widget shows.
     * A tab that is not shown is not mounted, so the restore names it from this title.
     */
    readonly tabTitle?: string;
    toWorkspaceConfig(ids: WorkspaceIdWriter): TConfig;
    applyWorkspaceBinding(config: TConfig, ids: WorkspaceIdReader): string[];
    applyWorkspaceConfig(config: TConfig, ids: WorkspaceIdReader): string[];
    applyWorkspaceView(config: TConfig, ids: WorkspaceIdReader): string[] | void;
    /**
     * Fetches again the data that the widget showed and that the workspace does not save, such as
     * the result of an online query. Runs after the other steps.
     *
     * @param isWanted - returns false when the restore no longer waits for the result, because the
     *                   user skipped the wait or another workspace started to load. The widget then
     *                   does not apply the saved settings of the result.
     * @returns the problems, as sentences about the widget.
     */
    restoreWorkspaceResult?(config: TConfig, isWanted?: () => boolean): Promise<string[]>;
}
