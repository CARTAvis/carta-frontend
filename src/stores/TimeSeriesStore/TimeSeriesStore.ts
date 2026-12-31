import {action, computed, makeObservable, observable, runInAction} from "mobx";

import {ImageType} from "enums";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {formatMjdUtcAsIso} from "utilities";

/** An element of the virtual time-series axis: an image, or one time of an image with a time axis. */
export interface TimeSeriesElement {
    /** The image the element belongs to. */
    frame: FrameStore;
    /** The place on the time axis of the image, from 0. Left out for an image without one. */
    timeIndex?: number;
    /** The time as MJD in UTC. Left out if the file does not say when its times begin. */
    mjdUtc?: number;
    /** The time as an ISO-8601 string in UTC. Empty without `mjdUtc`. */
    isoUtc: string;
    /** The time as the file has it, such as "30 s". It is only for elements without `mjdUtc`. */
    label?: string;
}

/** An element whose date is known */
export type DatedElement = TimeSeriesElement & {mjdUtc: number};

function elementOf(frame: FrameStore, mjdUtc: number | undefined, timeIndex?: number): TimeSeriesElement {
    return {frame, mjdUtc, isoUtc: mjdUtc === undefined ? "" : formatMjdUtcAsIso(mjdUtc, 6), ...(timeIndex === undefined ? {} : {timeIndex})};
}

/** The times of an image with a time axis */
function timesOf(frame: FrameStore): TimeSeriesElement[] {
    const {times, unit} = frame.timeAxis!;
    return times.map(({value, mjdUtc}, i) => {
        const element = elementOf(frame, mjdUtc, i);
        return mjdUtc === undefined ? {...element, label: value === undefined ? `${i}` : `${Number(value.toPrecision(12))}${unit ? ` ${unit}` : ""}`} : element;
    });
}

/** The times that an image adds to a series: one, or one for each place on its time axis */
export function elementsOf(frame: FrameStore): TimeSeriesElement[] {
    return frame.timeAxis ? timesOf(frame) : [elementOf(frame, frame.obsTimeMjdUtc)];
}

/** The times of all images, sorted by date. Equal dates have the order in which the images were opened. */
export function seriesOf(frames: readonly FrameStore[]): DatedElement[] {
    return frames
        .flatMap(elementsOf)
        .filter((element): element is DatedElement => element.mjdUtc !== undefined)
        .sort((a, b) => a.mjdUtc - b.mjdUtc || a.frame.id - b.frame.id || (a.timeIndex ?? 0) - (b.timeIndex ?? 0));
}

export function haveDates(elements: TimeSeriesElement[]): elements is DatedElement[] {
    return elements.every(({mjdUtc}) => mjdUtc !== undefined);
}

/**
 * Manages the virtual time-series axis: an ordered mapping over explicitly selected
 * member images, sorted by observation time. An image with a time axis has an element for each of its times.
 */
export class TimeSeriesStore {
    private static staticInstance: TimeSeriesStore;
    private readonly memberFrames = observable.set<FrameStore>([], {deep: false});

    public static get Instance(): TimeSeriesStore {
        if (!TimeSeriesStore.staticInstance) {
            TimeSeriesStore.staticInstance = new TimeSeriesStore();
        }
        return TimeSeriesStore.staticInstance;
    }

    /** Images explicitly selected as members of the time series. */
    @computed get members(): FrameStore[] {
        return Array.from(this.memberFrames);
    }

    isMember = (frame: FrameStore): boolean => {
        return this.memberFrames.has(frame);
    };

    canBeMember = (frame: FrameStore): boolean => {
        return !!frame && !frame.isPreview && !this.memberProblemOf(frame);
    };

    /** Returns why an image cannot be a member, for the user, or undefined if its times are known. */
    memberProblemOf = (frame: FrameStore): string | undefined => {
        if (frame.timeAxis) {
            return frame.timeAxis.times.every(({mjdUtc}) => mjdUtc !== undefined) ? undefined : "The file does not say on which date its times begin";
        }
        return frame.obsTimeMjdUtc === undefined ? "A valid DATE-OBS or MJD-OBS is required" : undefined;
    };

    /** Adds or removes an image from the time series. Invalid-time and preview images cannot be added. */
    @action setMember = (frame: FrameStore, isMember: boolean): boolean => {
        if (!frame || (isMember && !this.canBeMember(frame))) {
            return false;
        }

        if (isMember) {
            if (this.memberFrames.has(frame)) {
                return false;
            }
            this.memberFrames.add(frame);
            return true;
        } else {
            return this.memberFrames.delete(frame);
        }
    };

    @action toggleMember = (frame: FrameStore): boolean => {
        return this.setMember(frame, !this.isMember(frame));
    };

    /** Adds or removes multiple images in a single action and returns the number changed. */
    @action setMembers = (frames: readonly FrameStore[], isMember: boolean): number => {
        return frames.reduce((count, frame) => count + (this.setMember(frame, isMember) ? 1 : 0), 0);
    };

    @action clearMembers = () => {
        this.memberFrames.clear();
    };

    /** The times of all members, sorted by date. Equal dates have the order in which the images were opened. */
    @computed get seriesElements(): DatedElement[] {
        return seriesOf(this.members);
    }

    private get activeFrame(): FrameStore | undefined {
        const activeImage = AppStore.Instance.activeImage;
        return activeImage?.type === ImageType.FRAME ? activeImage.store : undefined;
    }

    /**
     * What the time slider shows: the series if the active image is a member, or else the active image itself if it has a time axis that is
     * not its channel axis. Undefined if there is no slider.
     */
    @computed get source(): "series" | FrameStore | undefined {
        const frame = this.activeFrame;
        if (frame && this.isMember(frame)) {
            return "series";
        }
        return frame?.timeAxis && !frame.timeAxis.isChannelAxis && !frame.isPreview ? frame : undefined;
    }

    /** The times that a light curve has: those of the time slider, and also those that are the channels of the active image. */
    @computed get measurableElements(): TimeSeriesElement[] {
        const {activeFrame, elements} = this;
        return !elements.length && activeFrame?.timeAxis && !activeFrame.isPreview ? timesOf(activeFrame) : elements;
    }

    /** What is measured in a region: `measurableElements`, or the active image alone if there are none */
    @computed get measuredElements(): TimeSeriesElement[] {
        const {activeFrame, measurableElements} = this;
        return !measurableElements.length && activeFrame && !activeFrame.isPreview ? elementsOf(activeFrame) : measurableElements;
    }

    /** The times that the user can go to from the active image, in the order of the time slider. */
    @computed get elements(): TimeSeriesElement[] {
        const {source} = this;
        if (source === undefined || source === "series") {
            return source ? this.seriesElements : [];
        }
        return timesOf(source);
    }

    /** An element of another image, which goes to its time first. `from` is the image that is active until then. */
    @observable.ref private coming: {element: TimeSeriesElement; from: FrameStore | undefined} | undefined = undefined;

    /** The index that was chosen last. It is ahead of `currentIndex` while the image of the chosen time is not active yet. */
    private get chosenIndex(): number {
        const {coming, elements} = this;
        return coming && coming.from === this.activeFrame ? elements.findIndex(({frame, timeIndex}) => frame === coming.element.frame && timeIndex === coming.element.timeIndex) : this.currentIndex;
    }

    /** The index of the active image at the time that was chosen for it, or -1 when the active item is not in the series. */
    @computed get currentIndex(): number {
        const frame = this.activeFrame;
        return this.elements.findIndex(element => element.frame === frame && (element.timeIndex === undefined || element.timeIndex === frame.requiredTimeIndex));
    }

    /** The element matching the active image. */
    @computed get currentElement(): TimeSeriesElement | undefined {
        return this.elements[this.currentIndex];
    }

    /** Whether the image view shows the time that was chosen last. An ordinary image counts as shown. */
    get isCurrentShown(): boolean {
        if (this.coming && this.coming.from === this.activeFrame) {
            return false;
        }
        const {currentElement} = this;
        return currentElement?.timeIndex === undefined || currentElement.frame.isChosenPlaneShown;
    }

    /** Switches the active image, and its time, to the given element of the series. */
    @action setIndex = (index: number) => {
        const element = this.elements[index];
        if (!element) {
            return;
        }
        const {frame, timeIndex} = element;
        this.coming = undefined;
        if (timeIndex !== undefined && timeIndex !== frame.requiredTimeIndex) {
            this.goToTime(frame, timeIndex);
        }
        if (this.activeFrame === frame) {
            return;
        }
        if (timeIndex === undefined) {
            AppStore.Instance.setActiveImageById(ImageType.FRAME, frame.id);
        } else {
            this.activateWhenShown(element);
        }
    };

    /** Goes to an element of `measurableElements`. */
    goToElement = (element: TimeSeriesElement) => {
        const isMeant = ({frame, timeIndex}: TimeSeriesElement) => frame === element.frame && timeIndex === element.timeIndex;
        const index = this.elements.findIndex(isMeant);
        if (index >= 0) {
            this.setIndex(index);
        } else if (element.timeIndex !== undefined && this.measurableElements.some(isMeant)) {
            this.goToTime(element.frame, element.timeIndex);
        }
    };

    /** The element of `measuredElements` that the active image shows */
    @computed get currentMeasuredIndex(): number {
        const {activeFrame} = this;
        return this.measuredElements.findIndex(({frame, timeIndex}) => frame === activeFrame && (timeIndex === undefined || timeIndex === frame.requiredTimeIndex));
    }

    /** Makes an image active when it has the plane of its new time. Otherwise the slider would tell this time while the picture is of the last one. */
    private activateWhenShown(element: TimeSeriesElement) {
        const coming = {element, from: this.activeFrame};
        this.coming = coming;
        const {tileService} = AppStore.Instance;
        const activate = action(() => {
            if (this.coming === coming && coming.from === this.activeFrame && !element.frame.isChosenPlaneShown) {
                return false;
            }
            if (this.coming === coming) {
                this.coming = undefined;
                if (coming.from === this.activeFrame) {
                    AppStore.Instance.setActiveImageById(ImageType.FRAME, element.frame.id);
                }
            }
            return true;
        });
        if (!activate()) {
            const subscription = tileService.frameStream.subscribe(() => activate() && subscription.unsubscribe());
        }
    }

    private goToTime(frame: FrameStore, timeIndex: number) {
        const appStore = AppStore.Instance;
        const {axis, isChannelAxis} = frame.timeAxis!;
        if (isChannelAxis) {
            frame.setChannel(timeIndex);
            // Without the delay of the channel slider, so that a playback has its frame rate
            appStore.planeRequests.sendNow(frame.spectralGroup);
            return;
        }
        void appStore.goToAxisPosition(frame, axis, timeIndex).then(isThere => {
            if (!isThere) {
                runInAction(() => (this.coming = undefined));
            }
        });
    }

    /** Goes to the first element of the series when the active image is not a member. */
    @action ensureActiveElement = () => {
        const [first] = this.seriesElements;
        if (first && this.source !== "series") {
            AppStore.Instance.setActiveImageById(ImageType.FRAME, first.frame.id);
            this.first();
        }
    };

    @action next = () => {
        const count = this.elements.length;
        if (count > 0) {
            this.setIndex((this.chosenIndex + 1) % count);
        }
    };

    @action prev = () => {
        const count = this.elements.length;
        if (count > 0) {
            const index = this.chosenIndex <= 0 ? count - 1 : this.chosenIndex - 1;
            this.setIndex(index);
        }
    };

    @action first = () => {
        this.setIndex(0);
    };

    @action last = () => {
        this.setIndex(this.elements.length - 1);
    };

    private constructor() {
        makeObservable(this);
    }
}
