import {action, computed, makeObservable, observable, reaction, runInAction} from "mobx";
import type {AppStore} from "stores";

import {AppToaster, ErrorToast} from "components/Shared";
import {ImageViewSettingsPanelTabs} from "enums";
import {type FrameStore, type ImageMask, maskProblemOf} from "stores/Frame";

/** A drag that ends so close to the first or the last value of a histogram means no limit there, as a part of the range of the histogram. */
const EDGE_FRACTION = 0.01;

/** What the user enters in the Mask tab of the image view settings. The image changes only when it is applied. */
export class ImageMaskEditorStore {
    @observable private selectedFileId: number | undefined = undefined;
    @observable private selectedStokes: number | undefined = undefined;
    /** The limits as text. An empty one is no limit. */
    @observable min: string = "";
    @observable max: string = "";
    @observable isInsideHidden: boolean = false;
    /** Whether the next drag in a histogram of the image gives the range */
    @observable isSelecting: boolean = false;
    @observable isApplying: boolean = false;

    constructor(private readonly appStore: AppStore) {
        makeObservable(this);
    }

    /** Follows the active image, and shows the mask that the chosen image has. */
    follow() {
        reaction(
            () => this.appStore.activeFrame,
            frame => this.selectImage(frame?.frameInfo.fileId),
            {fireImmediately: true}
        );
        reaction(
            () => [this.frame, this.stokes, this.mask],
            () => this.load(),
            {fireImmediately: true}
        );
    }

    @computed get frame(): FrameStore | undefined {
        return this.selectedFileId === undefined ? undefined : (this.appStore.getFrame(this.selectedFileId) ?? undefined);
    }

    /** The polarization that the user chose, or the one that the image shows */
    @computed get stokes(): number {
        return this.selectedStokes ?? this.frame?.requiredStokes ?? 0;
    }

    @computed get mask(): ImageMask | undefined {
        return this.frame?.maskOf(this.stokes);
    }

    @computed private get draft(): ImageMask {
        const limit = (text: string) => (text.trim() ? Number(text) : undefined);
        return {stokes: this.stokes, min: limit(this.min), max: limit(this.max), isInsideHidden: this.isInsideHidden};
    }

    @computed get problem(): string | undefined {
        return maskProblemOf(this.draft);
    }

    /** Whether there is something to apply */
    @computed get hasChanged(): boolean {
        const {mask, draft} = this;
        return !mask || mask.min !== draft.min || mask.max !== draft.max || mask.isInsideHidden !== draft.isInsideHidden;
    }

    @action selectImage = (fileId: number | undefined) => {
        this.selectedFileId = fileId;
        this.selectedStokes = undefined;
        this.isSelecting = false;
    };

    @action selectStokes = (stokes: number) => {
        this.selectedStokes = stokes;
        this.isSelecting = false;
    };

    @action setMin = (min: string) => {
        this.min = min;
    };

    @action setMax = (max: string) => {
        this.max = max;
    };

    @action setInsideHidden = (isInsideHidden: boolean) => {
        this.isInsideHidden = isInsideHidden;
    };

    /** Starts or stops to take the range from a histogram. The image becomes the active one with this polarization, so that Render Configuration shows its histogram. Its tab comes to the front if there is no other histogram. */
    toggleSelecting = () => {
        const {frame, stokes} = this;
        if (this.isSelecting || !frame) {
            runInAction(() => (this.isSelecting = false));
            return;
        }
        if (this.appStore.activeFrame !== frame) {
            this.appStore.updateActiveImageByFrame(frame);
        }
        if (frame.requiredStokes !== stokes) {
            frame.setStokesByIndex(frame.stokesNumbers.indexOf(stokes));
        }
        const {widgetsStore} = this.appStore;
        if (!widgetsStore.histogramWidgets.size) {
            widgetsStore.selectDockedWidgetTab("render-config");
        }
        // A new active image has reset the choice by now.
        runInAction(() => {
            this.selectedStokes = stokes;
            this.isSelecting = true;
        });
    };

    /**
     * Returns what takes the range of a drag in a histogram, or undefined when the histogram is not of the chosen image and polarization.
     *
     * @param extent - the first and the last value of the histogram
     */
    receiverOf(frame: FrameStore, stokes: number | undefined, extent: {xMin: number; xMax: number} | null | undefined): ((min: number, max: number) => void) | undefined {
        if (!this.isSelecting || frame !== this.frame || stokes !== this.stokes || !extent) {
            return undefined;
        }
        const {xMin, xMax} = extent;
        const margin = (xMax - xMin) * EDGE_FRACTION;
        return action((min: number, max: number) => {
            this.min = min <= xMin + margin ? "" : shorten(min, xMax - xMin);
            this.max = max >= xMax - margin ? "" : shorten(max, xMax - xMin);
            this.isSelecting = false;
        });
    }

    apply = () => {
        if (!this.problem) {
            return this.send([this.draft]);
        }
        return undefined;
    };

    remove = () => this.send([]);

    /** Opens the Mask tab for an image. */
    @action open = (frame: FrameStore) => {
        const {imageViewConfigStore, widgetsStore} = this.appStore;
        imageViewConfigStore.setSettingsTab(ImageViewSettingsPanelTabs.MASK);
        widgetsStore.createFloatingSettingsWidget("Image View", "image-view", "image-view");
        this.selectImage(frame.frameInfo.fileId);
        const {masks} = frame;
        if (masks.length && !frame.maskOf(frame.requiredStokes)) {
            this.selectedStokes = masks[0].stokes;
        }
    };

    @action private load() {
        const {mask} = this;
        this.min = mask?.min?.toString() ?? "";
        this.max = mask?.max?.toString() ?? "";
        this.isInsideHidden = mask?.isInsideHidden ?? false;
    }

    /** Replaces the mask of the chosen polarization, and keeps the others. */
    private async send(masks: ImageMask[]): Promise<void> {
        const {frame, stokes} = this;
        if (!frame || this.isApplying) {
            return;
        }
        runInAction(() => (this.isApplying = true));
        try {
            const others = frame.masks.filter(mask => mask.stokes !== stokes);
            await this.appStore.applyMasks(
                frame,
                [...others, ...masks].sort((a, b) => a.stokes - b.stokes)
            );
        } catch (err) {
            console.error(err);
            AppToaster.show(ErrorToast(`The mask could not be applied: ${err instanceof Error ? err.message : err}`));
        } finally {
            runInAction(() => (this.isApplying = false));
        }
    }
}

/** Writes a value with the digits that a drag can choose, about a thousandth of the range of the histogram. */
function shorten(value: number, range: number): string {
    const decimals = 3 - Math.floor(Math.log10(range || 1));
    return Number(decimals >= 0 && decimals <= 100 ? value.toFixed(decimals) : value.toPrecision(4)).toString();
}
