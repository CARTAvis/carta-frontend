import type {OptionProps} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, computed, type IReactionDisposer, makeObservable, observable, reaction, runInAction} from "mobx";

import {AppToaster, ErrorToast} from "components/Shared";
import {PreferenceKeys, RegionId, RegionsType, type SpectralSystem, TelemetryAction} from "enums";
import {
    type Persisted,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceImagePlane,
    type WorkspaceLayoutConfigurable,
    type WorkspacePvGeneratorWidgetConfig,
    type WorkspacePvPreview,
    type WorkspacePvPreviewRequest
} from "models";
import {TelemetryService} from "services";
import {AppStore, PreferenceStore, restoreWorkspaceZoom, scaleFrameZoom} from "stores";
import {type FrameStore, pixelsOf, type PixelState, type RegionStore, savedPixelsOf} from "stores/Frame";
import {PV_DEFAULT_WIDTH, pvPreviewRequestOf, type PvPreviewSettings, pvProblemOf, requestPlaneOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {regionShapeMessageOf} from "stores/ImageGeneration/ImageSelections";
import {getFieldOfViewScale, isValidImageViewSize} from "stores/Workspace/WorkspaceFieldOfView";
import {length2D, toFixed} from "utilities";

import {ACTIVE_FILE_ID, RegionWidgetStore} from "../RegionWidgetStore/RegionWidgetStore";

/** The settings of a PV request, by the IDs of this session. */
interface PvRequestSettings extends PvPreviewSettings, Partial<PixelState> {
    fileId: number;
}

/** The settings that a PV generator widget saves in the layout copy of a workspace. A regular layout saves no settings for it. */
export interface PvGeneratorWidgetConfig {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
}

/** The largest rebin factor that a restore reads. */
const MAX_WORKSPACE_REBIN = 1000;
/**
 * How long, in milliseconds, the viewer of a restored preview keeps one size before the saved view
 * stops waiting. A later resize fits the zoom again, as it does for a preview that was not restored.
 */
const PREVIEW_VIEW_SETTLE_MS = 1000;

function isPositiveInteger(value: unknown, max: number): value is number {
    return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= max;
}

export class PvGeneratorWidgetStore extends RegionWidgetStore implements WorkspaceLayoutConfigurable<PvGeneratorWidgetConfig>, WorkspaceConfigurableWidget<WorkspacePvGeneratorWidgetConfig> {
    widgetId: string = "";
    @observable width: number = PV_DEFAULT_WIDTH;
    @observable isReverse: boolean = PreferenceStore.Instance.isPVAxesOrderReverse;
    @observable shouldKeep: boolean = false;
    @observable range: CARTA.IntBounds.$Properties = {min: this.effectiveFrame?.channelValueBounds?.min, max: this.effectiveFrame?.channelValueBounds?.max};
    @observable xyRebin: number = 1;
    @observable zRebin: number = 1;
    @observable previewRegionId: number = RegionId.NONE;
    @observable previewFrame: FrameStore | null = null;
    @observable pvCutRegionId: number | null = null;
    @observable previewFullViewWidth: number = 1;
    @observable previewFullViewHeight: number = 1;

    private readonly disposers: IReactionDisposer[] = [];
    /**
     * The image that the spectral range was chosen on. A PV image has no spectral axis. When a new
     * PV image becomes the active image, the widget keeps the range of the image that the cut was
     * made on.
     */
    private rangeFrame: FrameStore | null = null;
    /** Whether the image that the saved spectral range was chosen on was not restored. The range is then not applied. */
    private isRangeImageMissing = false;

    @computed get regionOptions(): OptionProps[] {
        const appStore = AppStore.Instance;
        let regionOptions: OptionProps[] = [{value: RegionId.NONE, label: "None"}];
        if (appStore.frames) {
            const selectedFrame = appStore.getFrame(this.fileId);
            if (selectedFrame?.regionSet) {
                const validRegionOptions = selectedFrame.regionSet.regions
                    ?.filter(r => !r.isTemporary && (r.regionType === CARTA.RegionType.LINE || r.regionType === CARTA.RegionType.POLYLINE))
                    ?.map(region => {
                        return {value: region?.regionId, label: region?.nameString};
                    });
                if (validRegionOptions) {
                    regionOptions = regionOptions.concat(validRegionOptions);
                }
            }
        }
        return regionOptions;
    }

    @computed get previewRegionOptions(): OptionProps[] {
        const appStore = AppStore.Instance;
        let previewRegionOptions: OptionProps[] = [{value: RegionId.IMAGE, label: "Image"}];
        if (appStore.frames) {
            const selectedFrame = appStore.getFrame(this.fileId);
            if (selectedFrame?.regionSet) {
                const validRegionOptions = selectedFrame.regionSet.regions
                    ?.filter(r => !r.isTemporary && r.regionType === CARTA.RegionType.RECTANGLE)
                    ?.map(region => {
                        return {value: region?.regionId, label: region?.nameString};
                    });
                if (validRegionOptions) {
                    previewRegionOptions = previewRegionOptions.concat(validRegionOptions);
                }
            }
        }
        return previewRegionOptions;
    }

    @computed get effectivePreviewRegionId(): number {
        if (this.effectiveFrame) {
            const regionId = this.previewRegionId;
            if (regionId !== RegionId.IMAGE && regionId !== undefined && this.effectiveFrame.getRegion(regionId)) {
                return regionId;
            }
        }
        return RegionId.IMAGE;
    }

    /** Returns the size of the cube that a preview with the settings of the widget reads, in GB, or nothing when it cannot be estimated. */
    @computed get estimatedCubeSize(): number | undefined {
        const frame = this.effectiveFrame;
        if (!frame) {
            return undefined;
        }
        const channelIndexMin = frame.findChannelIndexByValue(this.range.min);
        const channelIndexMax = frame.findChannelIndexByValue(this.range.max);
        if (channelIndexMin === undefined || channelIndexMax === undefined) {
            return undefined;
        }
        return PvGeneratorWidgetStore.estimateCubeSize(frame, channelIndexMin, channelIndexMax, this.effectivePreviewRegionId, this.xyRebin, this.zRebin);
    }

    /** Returns the size of the cube that the shown preview read, in GB, or nothing when it cannot be estimated. */
    @computed get previewCubeSize(): number | undefined {
        const request = this.previewRequest;
        const frame = request ? AppStore.Instance.getFrame(request.fileId) : undefined;
        return request && frame
            ? PvGeneratorWidgetStore.estimateCubeSize(frame, request.spectralRange?.min ?? 0, request.spectralRange?.max ?? (frame.frameInfo.fileInfoExtended?.depth ?? 1) - 1, request.previewRegionId, request.xyRebin, request.zRebin)
            : undefined;
    }

    /** Returns the size of the cube that a preview of these settings reads, in GB, or nothing when it cannot be estimated. */
    static estimateCubeSize(frame: FrameStore, channelIndexMin: number, channelIndexMax: number, previewRegionId: number, xyRebin: number, zRebin: number): number | undefined {
        if (!frame.frameInfo.fileInfoExtended) {
            return undefined;
        }

        // Find percentage of selected channel range
        const imageDepth = frame.frameInfo.fileInfoExtended.depth;
        const channelRangePercentage = (Math.abs(channelIndexMax - channelIndexMin) + 1) / imageDepth;

        // Find byte per image pixel
        const bytePix = frame.frameInfo.fileInfoExtended.description?.bytesPerPixel;
        if (!bytePix) {
            return undefined;
        }

        // Get rectangular region if exists
        const region = frame.getRegion(previewRegionId);
        const fileInfoExtended = frame.frameInfo.fileInfoExtended;

        // Get size of entire cube
        const imageSize = fileInfoExtended.width * fileInfoExtended.height * fileInfoExtended.depth * bytePix;

        // Get size of pixels bounded by the rectangular region
        const regionBoundSize = region?.regionId === -1 ? null : (region?.boundingBoxArea ?? 0) * bytePix * imageDepth;

        // Calculate estimated size using selected range of channels and rebin values
        const estimatedSize = ((regionBoundSize || imageSize) * channelRangePercentage) / (xyRebin * xyRebin * zRebin);

        if (region?.regionType !== CARTA.RegionType.RECTANGLE && !estimatedSize) {
            return undefined;
        }

        // Return estimated size in GB to be consistent with PreferenceStore.Instance.pvPreviewCubeSizeLimit
        return parseFloat(toFixed(estimatedSize / 1e9, 2));
    }

    @computed get isCubeSizeBelowLimit(): boolean {
        return (this.estimatedCubeSize ?? 0) <= PreferenceStore.Instance.pvPreviewCubeSizeLimit;
    }

    /** @returns the request of a preview, which ends when the preview is shown or the request fails. */
    @action requestPV = (isPreview: boolean = false, pvGeneratorId?: string): Promise<boolean> | undefined => {
        const frame = this.effectiveFrame;
        // An image with one channel has no spectral range to cut, as an image without a spectral axis.
        if (!frame || frame.isSpectralAxisNonlinear || frame.numChannels <= 1) {
            return undefined;
        }

        let channelIndexMin = frame.findChannelIndexByValue(this.range.min);
        let channelIndexMax = frame.findChannelIndexByValue(this.range.max);

        if (channelIndexMin === undefined || channelIndexMax === undefined) {
            return undefined;
        }

        if (channelIndexMin > channelIndexMax) {
            const holder = channelIndexMax;
            channelIndexMax = channelIndexMin;
            channelIndexMin = holder;
        }
        if (channelIndexMin >= channelIndexMax) {
            if (channelIndexMax === 0) {
                channelIndexMax++;
            }
            channelIndexMin = channelIndexMax - 1;
        }
        if (frame && this.effectiveRegion) {
            const settings: PvRequestSettings = {
                fileId: frame.frameInfo.fileId,
                regionId: this.effectiveRegionId ?? this.effectiveRegion.regionId,
                width: this.width,
                spectralRange: isFinite(channelIndexMin) && isFinite(channelIndexMax) ? {min: channelIndexMin, max: channelIndexMax} : null,
                reverse: this.isReverse,
                previewRegionId: this.effectivePreviewRegionId,
                xyRebin: this.xyRebin,
                zRebin: this.zRebin,
                plane: requestPlaneOf(frame)
            };
            return this.sendRequest(frame, settings, isPreview, pvGeneratorId, channelIndexMax - channelIndexMin + 1);
        }
        return undefined;
    };

    /** The settings of the last preview request. A workspace saves them with the preview. */
    @observable.ref private previewRequest: PvRequestSettings | undefined = undefined;
    /** The saved preview request by the IDs of this session, or why it cannot be made. A restore makes the preview with it. */
    private restoredPreviewRequest: PvRequestSettings | string | undefined = undefined;
    /** The saved view that a restore puts back on the preview, with the preview and its size in pixels when the restore made it. */
    private pendingPreviewView: {frame: FrameStore; view: NonNullable<WorkspacePvPreview["view"]>; width: number; height: number} | undefined = undefined;
    private pendingPreviewViewTimer: ReturnType<typeof setTimeout> | undefined = undefined;

    /** Returns the saved preview request by the IDs of this session, or why it cannot be made. */
    private static restoredRequestOf(saved: Persisted<WorkspacePvPreviewRequest> | undefined, ids: WorkspaceIdReader): PvRequestSettings | string | undefined {
        const isInteger = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value);
        if (!saved || typeof saved !== "object" || !isInteger(saved.imageId) || !isInteger(saved.regionId) || !isInteger(saved.previewRegionId)) {
            return undefined;
        }
        const fileId = ids.fileIdOf(saved.imageId);
        const regionId = fileId === undefined ? undefined : ids.regionIdOf(saved.imageId, saved.regionId);
        if (fileId === undefined || regionId === undefined) {
            return "the image or the line region that the PV preview was made from was not restored, so the preview was not made again";
        }
        const isWholeImage = saved.previewRegionId === RegionId.IMAGE || saved.previewRegionId === RegionId.NONE;
        const previewRegionId = isWholeImage ? RegionId.IMAGE : ids.regionIdOf(saved.imageId, saved.previewRegionId);
        if (previewRegionId === undefined) {
            return "the region that the PV preview showed was not restored, so the preview was not made again";
        }
        const frame = AppStore.Instance.getFrame(fileId);
        const channels = saved.channels;
        const plane = saved.plane as Partial<WorkspaceImagePlane> | undefined;
        const hasChannels = Array.isArray(channels) && channels.length === 2 && channels.every(channel => isInteger(channel) && channel >= 0) && channels[0] <= channels[1];
        return {
            fileId,
            regionId,
            width: isPositiveInteger(saved.width, Number.MAX_SAFE_INTEGER) ? saved.width : PV_DEFAULT_WIDTH,
            spectralRange: hasChannels ? {min: channels[0], max: channels[1]} : null,
            reverse: saved.reverse === true,
            previewRegionId,
            xyRebin: isPositiveInteger(saved.xyRebin, MAX_WORKSPACE_REBIN) ? saved.xyRebin : 1,
            zRebin: isPositiveInteger(saved.zRebin, MAX_WORKSPACE_REBIN) ? saved.zRebin : 1,
            // Keep the saved plane, so that the next save keeps it too. Do not take the plane that the cube shows now.
            ...(plane && isInteger(plane.channel) && plane.channel >= 0 && isInteger(plane.stokes) ? {plane: {channel: plane.channel, stokes: plane.stokes}} : {}),
            ...(frame ? pixelsOf(saved, frame) : {})
        };
    }

    /**
     * Asks the backend for a PV image or a preview with these settings.
     *
     * @param depth - the number of channels, for the telemetry of a PV image.
     * @returns the request of a preview, which ends when the preview is shown or the request fails.
     */
    @action private sendRequest(frame: FrameStore, settings: PvRequestSettings, isPreview: boolean, pvGeneratorId: string | undefined, depth: number): Promise<boolean> | undefined {
        {
            let previewRequest: Promise<boolean> | undefined;
            if (isPreview && pvGeneratorId) {
                try {
                    const message = pvPreviewRequestOf(settings, frame, parseInt(pvGeneratorId.split("-")[2]), PreferenceStore.Instance.imageCompressionQuality ?? 11);
                    previewRequest = this.requestPreview(frame, settings, pvGeneratorId, message);
                } catch (err) {
                    AppToaster.show(ErrorToast(`Cannot make the PV preview: ${(err as Error).message}.`));
                    return undefined;
                }
            } else {
                // Check the request first, as AppStore.requestPV does. A request that cannot be made shows no progress dialog.
                const problem = pvProblemOf(frame, settings.regionId, settings.spectralRange ?? undefined);
                if (problem) {
                    AppToaster.show(ErrorToast(`Cannot make the PV image: ${problem}.`));
                    return undefined;
                }
                AppStore.Instance.requestPV({fileId: settings.fileId, regionId: settings.regionId, width: settings.width, spectralRange: settings.spectralRange, reverse: settings.reverse, keep: this.shouldKeep}, frame, this.shouldKeep);
                const region = frame.getRegion(settings.regionId);
                if (region) {
                    TelemetryService.Instance.addTelemetryEntry(TelemetryAction.PvGeneration, {regionId: region.regionId, regionType: region.regionType, length: length2D(region.size), depth});
                }
            }
            frame.resetPvRequestState();
            frame.setIsRequestingPV(true);
            return previewRequest;
        }
    }

    /** The message that the shown preview was made with. The backend has its small cube. */
    private previewMessage: CARTA.PvPreviewRequest.$Properties | undefined = undefined;
    /** Counts the requests for images of the preview, the newest one that has ended, and the one that is shown. */
    @observable private previewNumber = 0;
    @observable private endedPreviewNumber = 0;
    private shownPreviewNumber = 0;
    /** How many images the preview has shown. */
    @observable previewUpdateCount = 0;

    /** Whether the newest image of the preview is still on its way, such as after its line has moved. */
    @computed get isPreviewUpdating(): boolean {
        return this.endedPreviewNumber < this.previewNumber;
    }

    /**
     * Makes and shows a preview with settings that are not those of the widget, for a script.
     *
     * @param onFailure - called with the error in place of the message for the user.
     * @returns whether the preview is shown.
     */
    public startPreview = (frame: FrameStore, settings: PvRequestSettings, pvGeneratorId: string, onFailure: (err: unknown) => void): Promise<boolean> => {
        const message = pvPreviewRequestOf(settings, frame, parseInt(pvGeneratorId.split("-")[2]), PreferenceStore.Instance.imageCompressionQuality ?? 11);
        const shown = this.requestPreview(frame, settings, pvGeneratorId, message, onFailure);
        frame.resetPvRequestState();
        frame.setIsRequestingPV(true);
        return shown;
    };

    private requestPreview = async (frame: FrameStore, chosen: PvRequestSettings, pvGeneratorId: string, message: CARTA.PvPreviewRequest.$Properties, onFailure?: (err: unknown) => void): Promise<boolean> => {
        const pixels = {masks: chosen.masks ?? frame.masks, axisPositions: chosen.axisPositions ?? frame.requested.pixels.axisPositions};
        const settings = {...chosen, ...pixels};
        const shownRequest = this.previewRequest;
        runInAction(() => (this.previewRequest = settings));
        // A flow is typed as the generator that it was written as, but it returns a promise.
        const isMade = (await AppStore.Instance.requestPreviewPV(message, frame, pvGeneratorId, settings.regionId, onFailure, pixels)) as unknown as boolean;
        if (isMade) {
            this.previewMessage = message;
        } else {
            // The earlier preview is still there.
            runInAction(() => (this.previewRequest = shownRequest));
        }
        return isMade;
    };

    /**
     * Makes the preview again after the line that it is made along has moved.
     * @param isDraft - whether the user still moves the line.
     */
    public updatePreview = (line: RegionStore, isDraft: boolean): void => {
        if (!this.previewFrame || !this.previewMessage || this.pvCutRegionId !== line.regionId) {
            return;
        }
        const {imageCompressionQuality, animationCompressionQuality} = PreferenceStore.Instance;
        const message = {
            ...this.previewMessage,
            line: {...regionShapeMessageOf(line), referenceFileId: this.previewMessage.line?.referenceFileId},
            isDraft,
            compressionQuality: isDraft ? (animationCompressionQuality ?? 9) : (imageCompressionQuality ?? 11)
        };
        void AppStore.Instance.updatePreviewPV(message, this);
    };

    /** The images that the shown preview is made from, or none without a preview. */
    public get previewFileIds(): number[] {
        const message = this.previewFrame ? this.previewMessage : undefined;
        return [message?.cube?.fileId, message?.cube?.region?.referenceFileId, message?.line?.referenceFileId].filter(fileId => typeof fileId === "number");
    }

    /** Makes the shown preview again, along its line as it is now, after the backend has lost the small cube. */
    public remakePreview = (): Promise<void> => {
        const message = this.previewMessage;
        if (!message) {
            return Promise.resolve();
        }
        const frame = AppStore.Instance.getFrame(message.cube?.fileId ?? NaN);
        const line = this.pvCutRegionId === null ? undefined : frame?.getRegion(this.pvCutRegionId);
        const current = line ? {...message, line: {...regionShapeMessageOf(line), referenceFileId: message.line?.referenceFileId}} : message;
        return AppStore.Instance.updatePreviewPV(current, this, frame ? {frame, pixels: this.previewRequest ?? {}} : undefined);
    };

    /** Returns the number of the next request for an image of the preview. */
    @action takePreviewNumber = (): number => ++this.previewNumber;

    /** Marks that the request with this number has ended, also after a failure. */
    @action endPreviewRequest = (requestNumber: number) => {
        this.endedPreviewNumber = Math.max(this.endedPreviewNumber, requestNumber);
    };

    /** Returns whether an image of the preview is newer than the shown one, and then counts it as shown. */
    @action acceptPreview = (requestNumber: number): boolean => {
        if (requestNumber <= this.shownPreviewNumber) {
            return false;
        }
        this.shownPreviewNumber = requestNumber;
        this.previewUpdateCount++;
        return true;
    };

    @action requestingPVCancelled = (pvGeneratorId: string) => {
        return () => {
            const frame = this.effectiveFrame;
            if (frame) {
                AppStore.Instance.cancelRequestingPV(frame.frameInfo.fileId, parseInt(pvGeneratorId.split("-")[2]));
                frame.setIsRequestPVCancelling(true);
            }
        };
    };

    @action setSpectralCoordinate = (coordStr: string) => {
        this.effectiveFrame?.setSpectralCoordinate(coordStr);
    };

    @action setSpectralSystem = (specsys: SpectralSystem) => {
        this.effectiveFrame?.setSpectralSystem(specsys);
    };

    @action setWidth = (val: number) => {
        this.width = val;
    };

    @action setReverse = (isReverse: boolean) => {
        this.isReverse = isReverse;
        PreferenceStore.Instance.setPreference(PreferenceKeys.SILENT_PV_AXES_ORDER_REVERSE, isReverse);
    };

    @action setKeep = (shouldKeep: boolean) => {
        this.shouldKeep = shouldKeep;
    };

    @action setSpectralRange = (range: CARTA.IntBounds.$Properties) => {
        if (isFinite(range.min ?? NaN) && isFinite(range.max ?? NaN)) {
            this.range = range;
        }
    };

    @action setXYRebin = (val: number) => {
        this.xyRebin = val;
    };

    @action setZRebin = (val: number) => {
        this.zRebin = val;
    };

    @action setPreviewRegionId = (regionId: number) => {
        this.previewRegionId = regionId;
    };

    @action setPreviewFrame = (frame: FrameStore | null) => {
        if (this.previewFrame !== frame) {
            this.clearPendingPreviewView();
        }
        this.previewFrame = frame;
    };

    @action setPvCutRegionId = (regionId: number | null) => {
        this.pvCutRegionId = regionId;
    };

    @action removePreviewFrame = (id: number) => {
        AppStore.Instance.removePreviewFrame(id);
        this.setPreviewFrame(null);
        this.pvCutRegionId = null;
        this.previewRequest = undefined;
        this.previewMessage = undefined;
    };

    @action onResizePreviewWidget = (width: number, height: number) => {
        if (width > 0 && height > 0) {
            this.previewFullViewWidth = width;
            this.previewFullViewHeight = height;
            if (this.applyPendingPreviewView()) {
                this.settlePendingPreviewView();
            } else {
                this.previewFrame?.fitZoom();
            }
        }
    };

    constructor() {
        super(RegionsType.LINE);
        makeObservable(this);

        this.regionIdMap.set(ACTIVE_FILE_ID, RegionId.NONE);
        this.rangeFrame = this.effectiveFrame?.channelValueBounds ? this.effectiveFrame : null;

        this.disposers.push(
            reaction(
                () => this.effectiveFrame?.channelValueBounds,
                channelValueBounds => {
                    if (channelValueBounds) {
                        this.rangeFrame = this.effectiveFrame ?? null;
                        this.setSpectralRange(channelValueBounds);
                    }
                }
            )
        );
    }

    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<PvGeneratorWidgetConfig>): void => {
        if (typeof widgetSettings?.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
    };

    public toWorkspaceLayoutConfig = (): PvGeneratorWidgetConfig => ({widgetId: this.widgetId});

    /** Returns the image that the spectral range was chosen on, or nothing when that image was closed. */
    private get spectralFrame(): FrameStore | null | undefined {
        return this.rangeFrame && !this.rangeFrame.isDisposed ? this.rangeFrame : this.effectiveFrame;
    }

    /** Returns the name of the spectral coordinate of the range, such as "Frequency (GHz), LSRK". A restore applies the range only in the same coordinate. */
    private get channelUnit(): string {
        const frame = this.spectralFrame;
        return [frame?.spectralCoordinate, frame?.spectralSystem].filter(Boolean).join(", ");
    }

    /**
     * Returns the settings that a workspace saves. Leaves out a range of the whole spectral axis, so
     * that a restore in another spectral coordinate does not report a range that the user did not
     * choose. When the range was chosen on an image that is not the image of the widget, such as
     * the image of a PV cut while the PV image is active, saves that image with the range.
     */
    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspacePvGeneratorWidgetConfig => {
        const frame = this.spectralFrame;
        const bounds = frame?.channelValueBounds;
        const {min, max} = this.range;
        const isWholeAxis = !bounds || (min === bounds.min && max === bounds.max);
        const rangeImageId = frame && frame !== this.effectiveFrame ? ids.imageIdOf(frame.frameInfo.fileId) : undefined;
        const isRangeImageSaved = !frame || frame === this.effectiveFrame || rangeImageId !== undefined;
        const hasRange = !isWholeAxis && isRangeImageSaved && typeof min === "number" && typeof max === "number";
        return {
            ...this.toWorkspaceBinding(ids),
            width: this.width,
            reverse: this.isReverse,
            keep: this.shouldKeep,
            xyRebin: this.xyRebin,
            zRebin: this.zRebin,
            ...(hasRange ? {channelRange: [min, max] as [number, number], channelUnit: this.channelUnit} : {}),
            ...(hasRange && rangeImageId !== undefined ? {channelRangeImageId: rangeImageId} : {}),
            previewRegionId: this.previewRegionId,
            ...(this.previewFrame ? {preview: this.workspacePreviewOf(ids)} : {})
        };
    };

    /** Returns the key of the widget in the widgets store. The preview is made and shown by this key. */
    private get layoutId(): string | undefined {
        return [...AppStore.Instance.widgetsStore.pvGeneratorWidgets.entries()].find(([, widgetStore]) => widgetStore === this)?.[0];
    }

    /** Returns the floating PV Preview Viewer of the widget. The viewer is a floating widget of the type "pv-preview". */
    private get previewPanel() {
        const layoutId = this.layoutId;
        return layoutId === undefined ? undefined : AppStore.Instance.widgetsStore.floatingWidgets.find(config => config.type === "pv-preview" && config.parentId === layoutId);
    }

    /** Returns whether the workspace saves the request of the preview that is shown. A restore then makes the preview again. */
    public isPreviewSaved(ids: WorkspaceIdWriter): boolean {
        return !!this.previewFrame && this.previewRequest !== undefined && ids.imageIdOf(this.previewRequest.fileId) !== undefined;
    }

    /** Returns the preview that a workspace saves: the request that made it, how it is drawn and where its viewer is. */
    private workspacePreviewOf(ids: WorkspaceIdWriter): WorkspacePvPreview {
        const panel = this.previewPanel;
        const isPlaced = [panel?.defaultX, panel?.defaultY, panel?.defaultWidth, panel?.defaultHeight].every(value => typeof value === "number" && Number.isFinite(value));
        const request = this.previewRequest;
        const imageId = request ? ids.imageIdOf(request.fileId) : undefined;
        const source = request && AppStore.Instance.getFrame(request.fileId);
        // A restored preview behind another tab has no render size until the user selects it.
        const frame = this.previewFrame;
        const view = frame && frame.renderWidth > 1 && frame.renderHeight > 1 ? PvGeneratorWidgetStore.workspaceViewOf(frame) : this.pendingViewForCurrentPreview();
        return {
            ...(request && imageId !== undefined
                ? {
                      request: {
                          imageId,
                          regionId: request.regionId,
                          width: request.width,
                          ...(request.spectralRange ? {channels: [request.spectralRange.min, request.spectralRange.max] as [number, number]} : {}),
                          reverse: request.reverse,
                          previewRegionId: request.previewRegionId,
                          xyRebin: request.xyRebin,
                          zRebin: request.zRebin,
                          ...(request.plane ? {plane: {channel: request.plane.channel, stokes: request.plane.stokes}} : {}),
                          ...savedPixelsOf(request, {masks: source?.masks, axisPositions: source?.chosen.pixels.axisPositions})
                      }
                  }
                : {}),
            ...(this.previewFrame ? {renderConfig: this.previewFrame.renderConfig.toConfig()} : {}),
            ...(this.previewFrame && AppStore.Instance.activeFrame === this.previewFrame ? {isActive: true} : {}),
            ...(view ? {view} : {}),
            // The size of the preview that is shown, which the widget settings can differ from.
            ...(typeof (this.previewCubeSize ?? this.estimatedCubeSize) === "number" ? {cubeSize: this.previewCubeSize ?? this.estimatedCubeSize} : {}),
            ...(panel && isPlaced ? {panel: {x: panel.defaultX as number, y: panel.defaultY as number, width: panel.defaultWidth as number, height: panel.defaultHeight as number, ...PvGeneratorWidgetStore.widgetsBelowOf(panel)}} : {})
        };
    }

    /** Returns the zoom and the center of a preview, and the size of the area that it is drawn in. Call it only for a preview that is shown. */
    private static workspaceViewOf(frame: FrameStore): NonNullable<WorkspacePvPreview["view"]> {
        return {
            center: {x: frame.center.x, y: frame.center.y},
            zoomLevel: frame.zoomLevel,
            ...(frame.isAxisZoomable ? {axisZoomLevel: {...frame.effectiveZoomLevel}, zoomAxis: frame.zoomAxis} : {}),
            viewSize: {width: frame.renderWidth, height: frame.renderHeight, devicePixelRatio: AppStore.Instance.devicePixelRatio}
        };
    }

    /**
     * Returns how many other floating widgets are below the viewer panel. Settings panels are not
     * counted, because they save their own place in the stack. A floating widget is stacked by its
     * component ID when it has one, such as a catalog plot.
     */
    private static widgetsBelowOf(panel: (typeof AppStore.Instance.widgetsStore.floatingWidgets)[number]): {widgetsBelow?: number} {
        const {floatingWidgets} = AppStore.Instance.widgetsStore;
        const zIndexManager = AppStore.Instance.zIndexManager;
        const others = floatingWidgets.filter(config => config !== panel && !(config.type === "floating-settings" && config.parentId && config.parentType)).map(config => config.componentId || config.id);
        if (!zIndexManager || !others.length) {
            return {};
        }
        const index = zIndexManager.findIndex(panel.componentId || panel.id) ?? 0;
        return {widgetsBelow: others.filter(id => (zIndexManager.findIndex(id) ?? 0) < index).length};
    }

    /**
     * Asks the backend for the saved PV preview again, and draws it and places its viewer panel as
     * they were. A preview larger than the PV preview cube size limit of the preferences is not
     * made again. When the preview is not made again, closes a docked viewer that the layout copy
     * opened for it.
     *
     * @returns the problems, as sentences about the widget.
     */
    public restoreWorkspaceResult = async (config: WorkspacePvGeneratorWidgetConfig, isWanted: () => boolean = () => true): Promise<string[]> => {
        const problems = await this.remakeWorkspacePreview(config, isWanted);
        const layoutId = this.layoutId;
        if (isWanted() && !this.previewFrame && layoutId !== undefined) {
            AppStore.Instance.widgetsStore.closePvPreviewViewer(layoutId);
        }
        return problems;
    };

    private remakeWorkspacePreview = async (config: WorkspacePvGeneratorWidgetConfig, isWanted: () => boolean): Promise<string[]> => {
        const preview = config.preview;
        const layoutId = this.layoutId;
        const request = this.restoredPreviewRequest;
        this.restoredPreviewRequest = undefined;
        if (!preview || typeof preview !== "object" || layoutId === undefined) {
            return [];
        }
        if (typeof request === "string") {
            return [request];
        }
        // A preview saved without its request is made with the settings of the widget.
        const frame = request ? AppStore.Instance.getFrame(request.fileId) : this.effectiveFrame;
        const cubeSize =
            request && frame
                ? PvGeneratorWidgetStore.estimateCubeSize(frame, request.spectralRange?.min ?? 0, request.spectralRange?.max ?? (frame.frameInfo.fileInfoExtended?.depth ?? 1) - 1, request.previewRegionId, request.xyRebin, request.zRebin)
                : this.estimatedCubeSize;
        const limit = PreferenceStore.Instance.pvPreviewCubeSizeLimit;
        if ((cubeSize ?? 0) > limit) {
            return [`the PV preview needs about ${cubeSize} GB, more than the PV preview cube size limit of ${limit} GB, so it was not made again. Raise the limit in Preferences > Performance to make it`];
        }
        const cut = request ? frame?.getRegion(request.regionId) : this.effectiveRegion;
        if (!frame || (cut?.regionType !== CARTA.RegionType.LINE && cut?.regionType !== CARTA.RegionType.POLYLINE)) {
            return ["the line region of the PV preview was not restored, so the preview was not made again"];
        }
        if (request) {
            await this.sendRequest(frame, request, true, layoutId, 0);
        } else {
            await this.requestPV(true, layoutId);
        }
        // The preview came after the restore stopped waiting. It shows without the saved render settings and place.
        if (!isWanted()) {
            return [];
        }
        if (!this.previewFrame) {
            return ["could not make the PV preview again"];
        }
        if (preview.renderConfig && typeof preview.renderConfig === "object") {
            this.previewFrame.renderConfig.applyConfig(preview.renderConfig);
        }
        const panel = this.previewPanel;
        const saved = preview.panel;
        const isPlaced = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value >= 0;
        if (panel && saved && isPlaced(saved.x) && isPlaced(saved.y) && isPlaced(saved.width) && isPlaced(saved.height) && saved.width > 0 && saved.height > 0) {
            panel.setDefaultPosition(saved.x, saved.y);
            panel.setDefaultSize(saved.width, saved.height);
        }
        this.restorePreviewView(preview.view);
        return [];
    };

    /**
     * Puts back the zoom and the center of the preview. The viewer fits the zoom to its size each
     * time it is resized, and a restore resizes it. So the saved view waits on the store, and each
     * resize applies it instead of the fitted zoom. The view stops waiting once the viewer keeps one
     * size for `PREVIEW_VIEW_SETTLE_MS` in a tab that is shown.
     */
    private restorePreviewView = (view: WorkspacePvPreview["view"]): void => {
        const frame = this.previewFrame;
        this.clearPendingPreviewView();
        if (!frame || !view || typeof view !== "object" || !isValidImageViewSize(view.viewSize)) {
            return;
        }
        const {width, height} = frame.frameInfo.fileInfoExtended;
        this.pendingPreviewView = {frame, view, width, height};
        this.applyPendingPreviewView();
        this.settlePendingPreviewView();
    };

    private clearPendingPreviewView(): void {
        this.pendingPreviewView = undefined;
        this.cancelPreviewViewTimer();
    }

    private cancelPreviewViewTimer(): void {
        clearTimeout(this.pendingPreviewViewTimer);
        document.removeEventListener("visibilitychange", this.onPreviewTabShown);
    }

    private pendingViewForCurrentPreview(): WorkspacePvPreview["view"] {
        const pending = this.pendingPreviewView;
        if (!pending || this.previewFrame !== pending.frame) {
            return undefined;
        }
        const size = pending.frame.frameInfo.fileInfoExtended;
        return size.width === pending.width && size.height === pending.height ? pending.view : undefined;
    }

    /**
     * Applies the saved view of the preview, scaled by how the size of the viewer changed, as for an
     * image. A new preview of another size, such as one from a moved cut, drops the saved view.
     *
     * @returns whether the view was applied.
     */
    private applyPendingPreviewView(): boolean {
        if (!this.pendingPreviewView) {
            return false;
        }
        const frame = this.previewFrame;
        const view = this.pendingViewForCurrentPreview();
        if (!frame || !view) {
            this.clearPendingPreviewView();
            return false;
        }
        // A size of 1 or less means that the viewer is not shown yet.
        if (!(frame.renderWidth > 1 && frame.renderHeight > 1)) {
            return false;
        }
        restoreWorkspaceZoom(frame, view);
        const scale = getFieldOfViewScale(view.viewSize, {width: frame.renderWidth, height: frame.renderHeight}, AppStore.Instance.devicePixelRatio, frame.isStretchedToView);
        if (isFinite(scale) && scale > 0 && Math.abs(scale - 1) > 1e-6) {
            scaleFrameZoom(frame, scale);
        }
        const center = view.center;
        if (center && Number.isFinite(center.x) && Number.isFinite(center.y)) {
            frame.setCenter(center.x, center.y);
        }
        return true;
    }

    /**
     * Stops the saved view from waiting after the viewer keeps one size for `PREVIEW_VIEW_SETTLE_MS`.
     * A tab in the background reports no sizes, so the time starts when the tab is shown.
     */
    private settlePendingPreviewView(): void {
        this.cancelPreviewViewTimer();
        const frame = this.pendingPreviewView?.frame;
        if (!frame || !(frame.renderWidth > 1 && frame.renderHeight > 1)) {
            return;
        }
        if (document.hidden) {
            document.addEventListener("visibilitychange", this.onPreviewTabShown);
            return;
        }
        this.pendingPreviewViewTimer = setTimeout(() => {
            this.pendingPreviewView = undefined;
        }, PREVIEW_VIEW_SETTLE_MS);
    }

    private onPreviewTabShown = () => {
        if (!document.hidden) {
            this.settlePendingPreviewView();
        }
    };

    public applyWorkspaceBinding = (config: WorkspacePvGeneratorWidgetConfig, ids: WorkspaceIdReader): string[] => this.applyWorkspaceBindingOf(config, ids);

    /** Applies the saved settings. A value that is not valid keeps its default. The reverse setting does not change the preference. */
    @action public applyWorkspaceConfig = (config: WorkspacePvGeneratorWidgetConfig, ids: WorkspaceIdReader): string[] => {
        if (isPositiveInteger(config.width, Number.MAX_SAFE_INTEGER)) {
            this.setWidth(config.width);
        }
        if (typeof config.reverse === "boolean") {
            this.isReverse = config.reverse;
        }
        this.setKeep(config.keep === true);
        if (isPositiveInteger(config.xyRebin, MAX_WORKSPACE_REBIN)) {
            this.setXYRebin(config.xyRebin);
        }
        if (isPositiveInteger(config.zRebin, MAX_WORKSPACE_REBIN)) {
            this.setZRebin(config.zRebin);
        }
        const problems: string[] = [];
        this.restoredPreviewRequest = PvGeneratorWidgetStore.restoredRequestOf(config.preview?.request, ids);
        this.isRangeImageMissing = false;
        if (typeof config.channelRangeImageId === "number") {
            const fileId = ids.fileIdOf(config.channelRangeImageId);
            const frame = fileId !== undefined ? AppStore.Instance.getFrame(fileId) : undefined;
            if (frame) {
                this.rangeFrame = frame;
            } else {
                this.isRangeImageMissing = true;
                problems.push("the image that its spectral range was chosen on was not restored, so the range is the whole spectral axis");
            }
        }
        if (typeof config.previewRegionId === "number" && config.previewRegionId !== RegionId.IMAGE && config.previewRegionId !== RegionId.NONE) {
            const imageId = config.imageId;
            const regionId = ids.regionIdOf(imageId, config.previewRegionId);
            if (regionId !== undefined) {
                this.setPreviewRegionId(regionId);
            } else {
                problems.push("the region that its preview showed was not restored, so the preview shows the whole image");
            }
        }
        return problems;
    };

    /**
     * Applies the saved spectral range. Apply it last. A change of the image or of its spectral
     * coordinate resets the range to the whole spectral axis. The range is not applied when the
     * image that it was chosen on was not restored, because it would land on another image.
     */
    @action public applyWorkspaceView = (config: WorkspacePvGeneratorWidgetConfig): void => {
        const range = config.channelRange;
        if (this.isRangeImageMissing || !this.isShowingWorkspaceData || !Array.isArray(range) || range.length !== 2 || !range.every(value => typeof value === "number" && isFinite(value))) {
            return;
        }
        if (config.channelUnit === this.channelUnit) {
            this.setSpectralRange({min: range[0], max: range[1]});
        }
    };

    public dispose = () => {
        this.clearPendingPreviewView();
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    };
}
