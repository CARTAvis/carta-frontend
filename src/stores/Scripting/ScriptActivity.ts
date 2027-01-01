import {action, comparer, type IReactionDisposer, makeObservable, observable, reaction, when} from "mobx";

import {ImageType} from "enums";
import {type AppStore, CatalogStore} from "stores";
import {type FrameStore, RegionStore, TextAnnotationStore} from "stores/Frame";
import {isAddedByScript, markAddedByScript, markChangedByUser} from "stores/Frame/Region/regionOrigin";
import {isAnnulusRegionType} from "utilities/region/region";

import {type ScriptingJob, type ScriptingJobKind} from "./ScriptingJob";

/** The most changes that are kept. Each kind of change of an object is kept once, so this is enough for hundreds of objects. */
const MAX_CHANGES = 1000;
/** How long no change may come before a script that waits gets the changes, in ms. A drag then gives one answer, at its end. */
const QUIET_MS = 200;

/**
 * The changes that are listed. The names are those of the events of snippets. The zoom and the center are left out, because they also change
 * without the user, such as with the size of the window.
 */
export type SessionEvent =
    | "activeImageChanged"
    | "animationStarted"
    | "animationStopped"
    | "biasContrastChanged"
    | "catalogClosed"
    | "catalogLoaded"
    | "catalogSelectionChanged"
    | "channelChanged"
    | "colorMapChanged"
    | "contourConfigApplied"
    | "contoursCleared"
    | "fileClosed"
    | "fileLoaded"
    | "layoutChanged"
    | "rasterScalingMatchChanged"
    | "regionChanged"
    | "regionCreated"
    | "regionRemoved"
    | "regionSelected"
    | "regionStyleChanged"
    | "scalingChanged"
    | "spatialMatchChanged"
    | "spectralAxisChanged"
    | "spectralMatchChanged"
    | "stokesChanged"
    | "themeChanged"
    | "vectorOverlayApplied"
    | "vectorOverlayCleared"
    | "workspaceLoaded";

/**
 * Who made a change: a script when it came during a call of a script, the user when no script did anything, and unknown when it came while
 * a request or a job of a script was running.
 */
export type ChangeSource = "user" | "script" | "unknown";

export interface SessionChange {
    /** The number of the change. A later change has a larger one. */
    id: number;
    /** Seconds since 1970. */
    time: number;
    event: SessionEvent;
    source: ChangeSource;
    /** The image, when the change belongs to one. The regions of matched images belong to their spatial reference. */
    fileId?: number;
    regionId?: number;
    catalogId?: number;
    /** The new state, such as the channel or the name. */
    details: Record<string, unknown>;
}

export interface ChangesOptions {
    /** Leaves out the changes of the others. The default is all. */
    source?: ChangeSource;
    /** Waits this long for a change when there is none, in ms. The default is not to wait. */
    waitMs?: number;
}

export interface SessionChanges {
    /** The number to ask from next time. */
    latest: number;
    /** Whether older changes were dropped, so that the list does not have all of them. */
    isIncomplete: boolean;
    changes: SessionChange[];
}

type Follow = <T>(expression: () => T, effect: (value: T, previous: T) => void) => IReactionDisposer;

/** The requests that change nothing, so that the user can work while they wait. */
const READING_ACTIONS =
    /^(fetchParameter$|get|list|wait|alerts$|describe$|introduce$|screenshot$|exportView$|keepAlertsHidden$|exportWorkspace$|startRegionStatistics|startSpectralProfile|startSpatialProfile|startHistogram|startPhotometry|startLineSearch|startSearchVizierTables|smoothProfile|fitProfile)/;
/** The jobs that change nothing. */
const READING_JOBS: ScriptingJobKind[] = ["regionStatistics", "spectralProfile", "spatialProfile", "histogram", "photometry", "lineSearch", "vizierTableSearch"];

/** Whether a request changes nothing. */
export function isReadingAction(name: string): boolean {
    return READING_ACTIONS.test(name);
}

/**
 * Follows what changes in the session, and what scripts add to it. It starts with the first request of a script, so that it costs nothing
 * without one.
 */
export class ScriptActivity {
    @observable private latestId = 0;
    private changes: SessionChange[] = [];
    private droppedId = 0;
    private isFollowing = false;
    /** Whether the code of a script request is running right now. */
    private isInCall = false;
    private runningRequests = 0;
    private runningJobs = 0;

    /** The images and the color blendings that scripts have added. A closed one leaves by itself. */
    private readonly added = new WeakSet<object>();
    private readonly addedCatalogs = new Set<number>();
    readonly addedWidgets = new Set<string>();
    readonly addedContours = new WeakSet<FrameStore>();
    readonly addedVectorOverlays = new WeakSet<FrameStore>();

    constructor(private readonly appStore: AppStore) {
        makeObservable(this);
    }

    /** Runs a request of a script, and marks its changes. */
    async run<T>(actionName: string | null | undefined, execute: () => T | Promise<T>): Promise<T> {
        this.follow();
        const isReading = isReadingAction(actionName ?? "");
        const isNested = this.isInCall;
        let result: T | Promise<T>;
        this.isInCall = !isReading;
        try {
            result = execute();
        } finally {
            this.isInCall = isNested;
        }
        if (isReading) {
            return result;
        }
        this.runningRequests++;
        try {
            const value = await result;
            this.addObjects(value);
            return value;
        } finally {
            this.runningRequests--;
        }
    }

    /** Runs code for a job of a script, so that its changes are those of the script. */
    runCall<T>(execute: () => T): T {
        const isNested = this.isInCall;
        this.isInCall = true;
        try {
            return execute();
        } finally {
            this.isInCall = isNested;
        }
    }

    /** Counts a job as running until it has ended. */
    followJob(job: ScriptingJob, onEnd: () => void) {
        if (READING_JOBS.includes(job.kind)) {
            return;
        }
        this.runningJobs++;
        when(
            () => !job.isRunning,
            () => {
                this.runningJobs--;
                onEnd();
            }
        );
    }

    /** Marks images, regions and color blendings that a request returned as added by a script. */
    private addObjects(value: unknown) {
        for (const item of Array.isArray(value) ? value : [value]) {
            if (item && typeof item === "object" && (this.appStore.frames?.includes(item as FrameStore) || this.isRegion(item) || this.isColorBlending(item))) {
                this.add(item);
            }
        }
    }

    private isRegion(item: object): item is RegionStore {
        return this.appStore.frames.some(frame => frame.regionSet.regions.includes(item as RegionStore));
    }

    private isColorBlending(item: object): boolean {
        return this.appStore.imageViewConfigStore?.colorBlendingImages?.includes(item as never);
    }

    /** Marks an object as added by a script, also in the change that tells about it. */
    add(item: object) {
        if (item instanceof RegionStore) {
            markAddedByScript(item);
        } else {
            this.added.add(item);
        }
        const {regionId, frameInfo} = item as Partial<RegionStore & FrameStore>;
        for (const change of this.changes) {
            if ((change.event === "regionCreated" && change.regionId === regionId) || (change.event === "fileLoaded" && change.fileId === frameInfo?.fileId)) {
                change.source = "script";
            }
        }
    }

    addImages(fileIds: (number | null | undefined)[]) {
        fileIds.forEach(fileId => {
            const frame = this.appStore.frames.find(f => f.frameInfo.fileId === fileId);
            if (frame) {
                this.add(frame);
            }
        });
    }

    addCatalog(catalogId: number) {
        this.addedCatalogs.add(catalogId);
        for (const change of this.changes) {
            if (change.event === "catalogLoaded" && change.catalogId === catalogId) {
                change.source = "script";
            }
        }
    }

    isCatalogAdded(catalogId: number): boolean {
        return this.addedCatalogs.has(catalogId);
    }

    isAdded(item: object): boolean {
        return item instanceof RegionStore ? isAddedByScript(item) : this.added.has(item);
    }

    /** Returns the changes after `since`, and waits for one when there is none and `waitMs` says so. */
    async changesSince(since: number, {source, waitMs = 0}: ChangesOptions = {}): Promise<SessionChanges> {
        const wanted = () => this.changes.filter(change => change.id > since && (!source || change.source === source));
        if (!wanted().length && waitMs > 0) {
            const end = Date.now() + waitMs;
            await when(() => this.latestId > since && wanted().length > 0, {timeout: waitMs}).catch(() => {});
            // Wait for the end of a drag, but not longer than the script wants.
            let seen = -1;
            while (seen !== this.latestId && Date.now() < end) {
                seen = this.latestId;
                await new Promise(resolve => setTimeout(resolve, Math.min(QUIET_MS, Math.max(end - Date.now(), 0))));
            }
        }
        return {latest: this.latestId, isIncomplete: since < this.droppedId, changes: wanted().map(change => ({...change, details: {...change.details}}))};
    }

    private get source(): ChangeSource {
        if (this.isInCall) {
            return "script";
        }
        return this.runningRequests + this.runningJobs > 0 ? "unknown" : "user";
    }

    @action private record(event: SessionEvent, target: Pick<SessionChange, "fileId" | "regionId" | "catalogId">, details: Record<string, unknown> = {}, region?: RegionStore, source: ChangeSource = this.source) {
        // What cannot be told apart counts as a change of the user.
        if (region && source !== "script") {
            markChangedByUser(region);
        }
        const change: SessionChange = {id: this.latestId + 1, time: Date.now() / 1000, event, source, ...target, details};
        // Keep only the last change of a kind, such as the last place of a region that is dragged.
        const isSame = (other: SessionChange) => other.event === event && other.source === source && other.fileId === target.fileId && other.regionId === target.regionId && other.catalogId === target.catalogId;
        this.changes = [...this.changes.filter(other => !isSame(other)), change];
        if (this.changes.length > MAX_CHANGES) {
            this.droppedId = this.changes[this.changes.length - MAX_CHANGES - 1].id;
            this.changes = this.changes.slice(-MAX_CHANGES);
        }
        this.latestId = change.id;
    }

    /** Starts to follow the session. The state at this moment is no change. */
    private follow() {
        if (this.isFollowing) {
            return;
        }
        this.isFollowing = true;
        const {appStore} = this;
        const quiet: Follow = <T>(expression: () => T, effect: (value: T, previous: T) => void) =>
            reaction(
                expression,
                (value, previous) => {
                    // Opening a workspace is one change.
                    if (!appStore.isLoadingWorkspace) {
                        effect(value, previous as T);
                    }
                },
                {equals: comparer.structural}
            );
        quiet(
            () => {
                const image = appStore.activeImage;
                return image && {type: ImageType[image.type], id: (image.store as {id?: number}).id};
            },
            image => this.record("activeImageChanged", image?.type === ImageType[ImageType.FRAME] ? {fileId: image.id} : {}, image ? {...image} : {})
        );
        quiet(
            () => appStore.animatorStore.isAnimationActive,
            // An animation also stops by itself.
            isActive => this.record(isActive ? "animationStarted" : "animationStopped", {}, {}, undefined, isActive || this.isInCall ? this.source : "unknown")
        );
        quiet(
            () => appStore.layoutStore.currentLayoutName,
            name => this.record("layoutChanged", {}, {name})
        );
        quiet(
            () => appStore.isDarkTheme,
            isDark => this.record("themeChanged", {}, {isDark})
        );
        reaction(
            () => appStore.isLoadingWorkspace,
            isLoading => !isLoading && this.record("workspaceLoaded", {}, {name: appStore.activeWorkspace?.name ?? null})
        );
        this.followItems(
            () => Array.from(CatalogStore.Instance.catalogProfileStores.keys()),
            catalogId => {
                this.record("catalogLoaded", {catalogId});
                const catalog = CatalogStore.Instance.catalogProfileStores.get(catalogId);
                return [
                    quiet(
                        () => catalog?.selectedPointIndices ?? [],
                        indices => this.record("catalogSelectionChanged", {catalogId}, {numRows: indices.length})
                    )
                ];
            },
            catalogId => {
                this.addedCatalogs.delete(catalogId);
                this.record("catalogClosed", {catalogId});
            }
        );
        this.followItems(
            () => appStore.frames.slice(),
            (frame, isNew) => {
                if (isNew) {
                    this.record("fileLoaded", {fileId: frame.frameInfo.fileId}, {name: frame.filename});
                }
                return this.followFrame(frame, quiet);
            },
            frame => this.record("fileClosed", {fileId: frame.frameInfo.fileId}, {name: frame.filename})
        );
        this.followItems(
            () => appStore.frames.filter(frame => !frame.spatialReference),
            frame => this.followRegions(frame, quiet),
            () => {}
        );
    }

    /** Follows a list: calls `onAdd` for each new item, and `onRemove` for each that is gone. */
    private followItems<T>(items: () => T[], onAdd: (item: T, isNew: boolean) => IReactionDisposer[], onRemove: (item: T) => void): IReactionDisposer {
        const followed = new Map<T, IReactionDisposer[]>();
        let isFirst = true;
        const dispose = reaction(
            items,
            now => {
                const current = new Set(now);
                for (const [item, disposers] of Array.from(followed)) {
                    if (!current.has(item)) {
                        followed.delete(item);
                        disposers.forEach(d => d());
                        if (!this.appStore.isLoadingWorkspace) {
                            onRemove(item);
                        }
                    }
                }
                now.filter(item => !followed.has(item)).forEach(item => followed.set(item, onAdd(item, !isFirst && !this.appStore.isLoadingWorkspace)));
                isFirst = false;
            },
            {fireImmediately: true, equals: comparer.shallow}
        );
        return (() => {
            dispose();
            followed.forEach(disposers => disposers.forEach(d => d()));
        }) as IReactionDisposer;
    }

    private followFrame(frame: FrameStore, follow: Follow): IReactionDisposer[] {
        const {appStore} = this;
        const target = {fileId: frame.frameInfo.fileId};
        const {renderConfig} = frame;
        const on = (event: SessionEvent, details: () => Record<string, unknown>) => follow(details, now => this.record(event, target, now));
        const isAnimated = () => appStore.animatorStore.isAnimationActive;
        return [
            follow(
                () => frame.requiredChannel,
                channel => !isAnimated() && this.record("channelChanged", target, {channel})
            ),
            follow(
                () => frame.requiredStokes,
                stokes => !isAnimated() && this.record("stokesChanged", target, {stokes})
            ),
            on("colorMapChanged", () => ({colorMap: renderConfig.colorMap, isInverted: renderConfig.isInverted})),
            on("scalingChanged", () => ({scaling: renderConfig.scaling, percentile: renderConfig.clipRule ? -1 : renderConfig.selectedPercentileVal, clipRule: renderConfig.clipRule, clipRegionId: renderConfig.clipRegionId})),
            on("biasContrastChanged", () => ({bias: renderConfig.bias, contrast: renderConfig.contrast})),
            on("spectralAxisChanged", () => ({type: frame.spectralType, unit: frame.spectralUnit, system: frame.spectralSystem})),
            on("spatialMatchChanged", () => ({referenceId: frame.spatialReference?.frameInfo.fileId ?? null})),
            on("spectralMatchChanged", () => ({referenceId: frame.spectralReference?.frameInfo.fileId ?? null})),
            on("rasterScalingMatchChanged", () => ({referenceId: frame.rasterScalingReference?.frameInfo.fileId ?? null})),
            follow(
                () => (frame.contourConfig.isEnabled ? frame.contourConfig.levels.slice() : null),
                levels => {
                    this.followOverlay(this.addedContours, frame, !!levels);
                    this.record(levels ? "contourConfigApplied" : "contoursCleared", target, levels ? {levels} : {});
                }
            ),
            follow(
                () => frame.contourConfig.toConfig(),
                config => this.followOverlay(this.addedContours, frame, !!config)
            ),
            follow(
                () => frame.vectorOverlayConfig.toConfig(),
                config => this.followOverlay(this.addedVectorOverlays, frame, !!config)
            ),
            follow(
                () => frame.vectorOverlayConfig.isEnabled,
                isEnabled => {
                    this.followOverlay(this.addedVectorOverlays, frame, isEnabled);
                    this.record(isEnabled ? "vectorOverlayApplied" : "vectorOverlayCleared", target);
                }
            )
        ];
    }

    /** Follows the regions of an image that has its own. A matched image has those of its reference. */
    private followRegions(frame: FrameStore, follow: Follow): IReactionDisposer[] {
        const {regionSet} = frame;
        const target = {fileId: frame.frameInfo.fileId};
        return [
            follow(
                () => Array.from(regionSet.selectedRegionIds),
                regionIds => this.record("regionSelected", target, {regionIds})
            ),
            this.followItems(
                () => regionSet.editableRegionsList,
                (region, isNew) => {
                    const regionTarget = {...target, regionId: region.regionId};
                    if (isNew) {
                        this.record("regionCreated", regionTarget, {name: region.name, regionType: region.regionType});
                    }
                    return [
                        follow(
                            () => ({controlPoints: region.controlPoints.map(({x, y}) => ({x, y})), rotation: region.rotation}),
                            () =>
                                this.record(
                                    "regionChanged",
                                    regionTarget,
                                    {center: {...region.center}, size: {...region.size}, ...(isAnnulusRegionType(region.regionType) ? {innerSize: {...region.innerSize}} : {}), rotation: region.rotation},
                                    region
                                )
                        ),
                        follow(
                            () => ({name: region.name, color: region.color, lineWidth: region.lineWidth, dashLength: region.dashLength, ...(region instanceof TextAnnotationStore ? {text: region.text} : {})}),
                            now => this.record("regionStyleChanged", regionTarget, now, region)
                        )
                    ];
                },
                region => this.record("regionRemoved", {...target, regionId: region.regionId}, {name: region.name})
            )
        ];
    }

    /** An overlay belongs to a script when the script has drawn it on an image that had none, and nobody else can have changed it since. */
    private followOverlay(overlays: WeakSet<FrameStore>, frame: FrameStore, isShown: boolean) {
        if (!isShown || this.source !== "script") {
            overlays.delete(frame);
        }
    }
}
