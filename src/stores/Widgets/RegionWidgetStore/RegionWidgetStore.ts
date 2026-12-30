import type {OptionProps} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {RegionId, RegionsType} from "enums";
import {IMAGE_NOT_RESTORED, REGION_NOT_RESTORED, type WorkspaceIdReader, type WorkspaceIdWriter, type WorkspaceWidgetBinding} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";

export const ACTIVE_FILE_ID = -1;

/**
 * Returns whether a frame is the PV preview in front, and the workspace makes the preview again.
 * The restore then puts the preview in front again.
 */
export function isSavedActivePvPreview(frame: FrameStore | null | undefined, ids: WorkspaceIdWriter): boolean {
    const appStore = AppStore.Instance;
    return !!frame && frame === appStore.activeFrame && [...(appStore.widgetsStore?.pvGeneratorWidgets?.values() ?? [])].some(generator => generator.previewFrame === frame && generator.isPreviewSaved(ids));
}

export class RegionWidgetStore {
    protected readonly appStore: AppStore;
    @observable fileId: number = ACTIVE_FILE_ID;
    @observable regionIdMap: Map<number, number> = new Map<number, number>();
    @observable type: RegionsType;
    /** Whether a restore pointed the widget at the data that it showed when the workspace was saved. If not, the saved settings for that data do not apply. */
    protected isShowingWorkspaceData = true;

    constructor(type: RegionsType) {
        this.appStore = AppStore.Instance;
        this.type = type;
        makeObservable(this);
    }

    @action clearFrameEntry = (fileId: number) => {
        this.regionIdMap.delete(fileId);
    };

    @action clearRegionMap = () => {
        this.regionIdMap.clear();
    };

    @action setRegionId(fileId: number, regionId: number) {
        this.regionIdMap.set(fileId, regionId);
    }

    @action setFileId = (fileId: number) => {
        this.fileId = fileId;
    };

    /**
     * Returns the image and region that the widget shows, as the workspace names them. When the
     * workspace does not save the image, the image is left out. The restored widget then shows the
     * active image.
     */
    protected toWorkspaceBinding(ids: WorkspaceIdWriter): WorkspaceWidgetBinding {
        const imageIdOf = (fileId: number): number | undefined | null => (fileId === ACTIVE_FILE_ID ? undefined : (ids.imageIdOf(fileId) ?? null));
        const imageId = imageIdOf(this.fileId);
        const regions = Array.from(this.regionIdMap.entries()).flatMap(([fileId, regionId]) => {
            const regionImageId = imageIdOf(fileId);
            return regionImageId === null ? [] : [regionImageId === undefined ? {regionId} : {imageId: regionImageId, regionId}];
        });
        return {...(typeof imageId === "number" ? {imageId} : {}), ...(regions.length ? {regions} : {})};
    }

    /** Whether the widget can show a PV preview, when the preview is the active image. */
    protected readonly canShowPvPreview: boolean = false;

    /**
     * Returns whether a restore shows the image that the widget shows again. Only then can the
     * workspace save what the widget shows of the image. This is an image that the workspace saves,
     * or a PV preview in front that the workspace makes again.
     */
    protected isShowingSavedImage(ids: WorkspaceIdWriter): boolean {
        const frame = this.effectiveFrame;
        if (!frame) {
            return false;
        }
        return ids.imageIdOf(frame.frameInfo.fileId) !== undefined || (this.canShowPvPreview && this.fileId === ACTIVE_FILE_ID && isSavedActivePvPreview(frame, ids));
    }

    /**
     * Points the widget at the image and region that the workspace saved. When the image or region
     * was not restored, the widget shows the active one.
     *
     * @returns the problems, as sentences about the widget.
     */
    @action protected applyWorkspaceBindingOf(binding: WorkspaceWidgetBinding, ids: WorkspaceIdReader): string[] {
        const problems: string[] = [];
        let fileId = ACTIVE_FILE_ID;
        const restoredFileId = binding.imageId === undefined ? undefined : ids.fileIdOf(binding.imageId);
        if (binding.imageId === undefined ? !ids.wasActiveImageRestored() : restoredFileId === undefined) {
            problems.push(IMAGE_NOT_RESTORED);
        } else if (restoredFileId !== undefined) {
            fileId = restoredFileId;
        }
        this.setFileId(fileId);

        this.clearRegionMap();
        for (const saved of binding.regions ?? []) {
            const regionFileId = saved.imageId === undefined ? ACTIVE_FILE_ID : ids.fileIdOf(saved.imageId);
            if (regionFileId === undefined) {
                continue;
            }
            const regionId = ids.regionIdOf(saved.imageId, saved.regionId);
            if (regionId !== undefined) {
                this.setRegionId(regionFileId, regionId);
            } else if (regionFileId === fileId && !problems.length) {
                problems.push(REGION_NOT_RESTORED);
            }
        }
        // The image in front was a PV preview, which the restore makes again later. Apply the saved view once the preview is in front.
        const isWaitingForPvPreview = binding.imageId === undefined && this.canShowPvPreview && ids.isActivePvPreviewPending?.() === true;
        this.isShowingWorkspaceData = problems.length === 0 && !isWaitingForPvPreview;
        return problems;
    }

    @computed get effectiveFrame(): FrameStore | null | undefined {
        if (this.appStore.activeFrame && this.appStore.frames?.length > 0) {
            return this.fileId === ACTIVE_FILE_ID || !this.appStore.getFrame(this.fileId) ? this.appStore.activeFrame : this.appStore.getFrame(this.fileId);
        }
        return null;
    }

    @computed get isEffectiveFrameEqualToActiveFrame(): boolean {
        if (!this.effectiveFrame) {
            return false;
        }
        return this.appStore.activeFrame?.frameInfo.fileId === this.effectiveFrame.frameInfo.fileId;
    }

    @computed get effectiveRegionId(): number | null {
        if (this.effectiveFrame) {
            // The region selector saves a region under the ID of its image, also when the widget follows the active image.
            const regionId = this.regionIdMap.get(this.effectiveFrame.frameInfo.fileId) ?? this.regionIdMap.get(this.fileId);
            if (regionId !== RegionId.ACTIVE && regionId !== RegionId.NONE && regionId !== undefined) {
                return regionId;
            } else if (regionId === RegionId.NONE) {
                return null;
            } else {
                const selectedRegion = this.effectiveFrame.regionSet?.focusedRegion;
                // An annotation has no values
                if (selectedRegion && !selectedRegion.isAnnotation) {
                    switch (this.type) {
                        case RegionsType.CLOSED:
                            return selectedRegion.isClosedRegion ? selectedRegion.regionId : this.defaultRegionId();
                        case RegionsType.CLOSED_AND_POINT:
                        case RegionsType.POINT_AND_LINES:
                            return selectedRegion.regionId;
                        case RegionsType.LINE:
                        default:
                            return selectedRegion.regionType === CARTA.RegionType.LINE ? selectedRegion.regionId : this.defaultRegionId();
                    }
                }
            }
        }

        return this.defaultRegionId();
    }

    private defaultRegionId(): number | null {
        switch (this.type) {
            case RegionsType.CLOSED:
                return RegionId.IMAGE;
            case RegionsType.CLOSED_AND_POINT:
            case RegionsType.POINT_AND_LINES:
                return RegionId.CURSOR;
            case RegionsType.LINE:
            default:
                return null;
        }
    }

    @computed get effectiveRegion(): RegionStore | undefined {
        return this.effectiveFrame?.getRegion(this.effectiveRegionId ?? NaN);
    }

    @computed get effectiveRegionInfo(): string | undefined {
        if (this.effectiveFrame) {
            if (this.effectiveRegionId === RegionId.IMAGE) {
                return "Image";
            } else {
                return this.effectiveRegion?.nameString ?? undefined;
            }
        }
        return undefined;
    }

    @computed get isMatchingSelectedRegion(): boolean {
        if (this.isEffectiveFrameEqualToActiveFrame) {
            const focusedRegion = this.appStore.focusedRegion;
            if (this.effectiveRegionId === focusedRegion?.regionId) {
                return true;
            }
            if (focusedRegion?.regionId === RegionId.CURSOR && this.effectiveRegionId === RegionId.IMAGE) {
                return true;
            }
        }
        return false;
    }

    @computed get frameOptions(): OptionProps[] {
        return [{value: ACTIVE_FILE_ID, label: "Active"}, ...(AppStore.Instance.frameNames ?? [])];
    }

    public static calculateRequirementsArray(widgetsMap: Map<string, RegionWidgetStore>) {
        const updatedRequirements = new Map<number, Array<number>>();

        widgetsMap.forEach(widgetStore => {
            const frame = widgetStore.effectiveFrame;
            if (!frame) {
                return;
            }
            const fileId = frame.frameInfo.fileId;
            const regionId = widgetStore.effectiveRegionId;
            const region = frame.getRegion(regionId ?? NaN);
            if (regionId === -1 || region?.isClosedRegion) {
                let frameRequirementsArray = updatedRequirements.get(fileId);
                if (!frameRequirementsArray) {
                    frameRequirementsArray = [];
                    updatedRequirements.set(fileId, frameRequirementsArray);
                }
                if (!frameRequirementsArray.includes(regionId ?? NaN)) {
                    frameRequirementsArray.push(regionId ?? NaN);
                }
            }
        });
        return updatedRequirements;
    }
}
