import {throttle} from "lodash";
import {action, autorun, computed, makeObservable, observable, reaction} from "mobx";

import {ImageType} from "enums";
import {type ImageViewItem} from "models";
import {NO_CHANNEL, TileService} from "services";
import {AppStore, type FrameStore} from "stores";
import {getTransformedChannelList} from "utilities";

export class ChannelMapStore {
    private static staticInstance: ChannelMapStore;

    public static get Instance() {
        if (!ChannelMapStore.staticInstance) {
            ChannelMapStore.staticInstance = new ChannelMapStore();
        }
        return ChannelMapStore.staticInstance;
    }

    /** The default color used for rendering the channel map label. */
    public static readonly DEFAULT_LABEL_COLOR = "auto-light_gray";
    /** The largest number of columns, and of rows, that a user or a script can set. */
    public static readonly MAX_GRID_SIZE = 10;

    constructor() {
        makeObservable(this);
        ChannelMapStore.staticInstance = this;

        autorun(() => {
            if (this.displayedFrame?.requiredFrameView && this.isChannelMapEnabled) {
                /* eslint-disable @typescript-eslint/no-unused-vars */
                const views = this.mappedFrames.map(frame => [this.channelsOf(frame), frame.requiredTiles, frame.stokes]);
                const lines = [this.streamedFrames, this.contourFrames, this.vectorOverlayFrames];
                const center = this.displayedFrame.center;
                const requiredFrameView = this.displayedFrame.requiredFrameView;
                const zoomLevel = this.displayedFrame.zoomLevel;
                const spatialReference = this.displayedFrame.spatialReference;
                const channel = this.displayedFrame.channel;

                this.throttledRequestChannels();
            }
        });

        reaction(
            () => this.channelArray,
            channelArray => {
                const frame = this.displayedFrame;
                if (this.isChannelMapEnabled && channelArray.length && frame?.requiredChannel !== undefined && !channelArray.includes(frame.requiredChannel)) {
                    this.throttledSetActiveChannel(frame, channelArray[0]);
                } else {
                    this.throttledSetActiveChannel.cancel();
                }
            }
        );

        // Not the shown channel: it comes up to half a second later, and would move the map back to where it was.
        reaction(
            () => this.displayedFrame?.requiredChannel,
            channel => {
                if (channel === undefined) {
                    this.setStartChannel(0);
                } else if (!this.channelArray.includes(channel)) {
                    this.setStartChannel(channel);
                }
            }
        );
    }

    /** The threshold value below which pixels are displayed in grayscale. */
    @observable pixelHighlightValue: number = NaN;
    /** The first channel at the top-left corner. */
    @observable startChannel: number = 0;
    /** The step that the user set. It can be too large for the displayed image. */
    @observable private requestedStep: number = 1;
    /** The number of columns in the image view. */
    @observable numColumns: number = 2;
    /** The number of rows in the image view. */
    @observable numRows: number = 2;
    /** Indicates whether the channel map mode is enabled. */
    @observable isChannelMapEnabled: boolean = false;
    /** Indicates whether to show the channel string. */
    @observable shouldShowChannelString: boolean = false;
    /** Indicates whether to show the frequency string. */
    @observable shouldShowFrequencyString: boolean = false;
    /** Indicates whether to show the velocity string. */
    @observable shouldShowVelocityString: boolean = false;
    /** Indicates whether to show the unit of the frequency string. */
    @observable shouldShowFrequencyStringUnit: boolean = true;
    /** Indicates whether to show the unit of the velocity string. */
    @observable shouldShowVelocityStringUnit: boolean = true;
    /** Font index used for rendering the channel map label. */
    @observable font: number = 0;
    /** Font size in pixels used for rendering the channel map label. */
    @observable fontSize: number = 12;
    /** Indicates whether to use a custom color for rendering the channel map label. */
    @observable hasCustomColor: boolean = false;
    /** The custom color used for rendering the channel map label. */
    @observable color: string = ChannelMapStore.DEFAULT_LABEL_COLOR;

    private throttledRequestChannels = throttle(() => this.requestChannels(), 100);
    /** At once for the first new page, so that its histogram comes with its tiles. Then at intervals, while the user goes through many pages. */
    private throttledSetActiveChannel = throttle((frame: FrameStore, channel: number) => {
        // The user can switch to another image before a delayed call.
        if (frame === this.displayedFrame && !this.channelArray.includes(frame.requiredChannel)) {
            frame.setChannel(channel);
        }
    }, 200);

    /** Asks for the tiles of the channels in view, of all images that the map shows. */
    requestChannels = () => {
        // A throttled request can run after the map is closed.
        if (!this.isChannelMapEnabled) {
            return;
        }
        const frames = this.mappedFrames;
        const tileService = TileService.Instance;
        tileService.hideChannelMap(frames.map(frame => frame.frameInfo.fileId));
        for (const frame of AppStore.Instance.frames) {
            // A new connection knows no map either.
            if (!tileService.isChannelMapShown(frame.frameInfo.fileId)) {
                frame.mapLines.clear();
            }
        }
        for (const frame of frames) {
            const [tiles, focusPoint] = frame.requiredTiles;
            const channels = this.channelsOf(frame);
            const channelsWith = (frameList: FrameStore[]) => (frameList.includes(frame) ? channels.filter(channel => channel !== NO_CHANNEL) : []);
            const newLines = frame.mapLines.show(frame.stokes, channelsWith(this.contourFrames), channelsWith(this.vectorOverlayFrames));
            const view = {tiles: this.streamedFrames.includes(frame) ? tiles : [], focusPoint, quality: AppStore.Instance.preferenceStore.imageCompressionQuality};
            tileService.requestChannelMapTiles(frame, view, channels, newLines);
        }
    };

    /**
     * Enables or disables the channel map mode.
     * @param isEnabled - Whether to enable the channel map mode.
     */
    @action setChannelMapEnabled = (isEnabled: boolean) => {
        if (isEnabled) {
            // The backend sends the tiles of a map only after an animation, and the button that stops one is off in the map.
            AppStore.Instance.animatorStore.stopAnimation();
        }
        this.isChannelMapEnabled = isEnabled;
        if (!isEnabled) {
            this.throttledSetActiveChannel.cancel();
            TileService.Instance.hideChannelMap();
            AppStore.Instance.frames.forEach(frame => frame.mapLines.clear());
        }
    };

    /**
     * Sets the first channel at the top-left corner. Skips when the channel is out of range.
     * @param startChannel - The first channel at the top-left corner.
     */
    @action setStartChannel(startChannel: number) {
        // Add checks for valid startChannel number for the masterFrame
        if (startChannel < 0 || startChannel > this.totalChannelNum - 1) {
            return;
        }
        this.startChannel = startChannel;
    }

    /** Moves the map back by one step, but not before the first channel. */
    @action setPrevChannel() {
        this.setStartChannel(Math.max(this.startChannel - this.channelStep, 0));
    }

    /** Moves the map forward by one step. */
    @action setNextChannel() {
        this.setStartChannel(this.startChannel + this.channelStep);
    }

    /** Moves to the previous page of channels, but not before the first channel. */
    @action setPrevPage() {
        this.setStartChannel(Math.max(this.startChannel - this.numChannels * this.channelStep, 0));
    }

    /** Moves to the next page of channels. */
    @action setNextPage() {
        this.setStartChannel(this.startChannel + this.numChannels * this.channelStep);
    }

    /**
     * Sets the step between the displayed channels. Skips when the step is not a whole number from 1 to `maxChannelStep`.
     * @param channelStep - 1 displays consecutive channels, and n displays every nth channel.
     */
    @action setChannelStep = (channelStep: number) => {
        if (Number.isInteger(channelStep) && channelStep >= 1 && channelStep <= this.maxChannelStep) {
            this.requestedStep = channelStep;
        }
    };

    /**
     * Returns the channel that is one step before or after a channel, or the channel itself at the ends of the image.
     * @param direction - -1 for the previous channel, 1 for the next channel.
     */
    getAdjacentChannel(channel: number, direction: -1 | 1): number {
        const adjacent = channel + direction * this.channelStep;
        return adjacent >= 0 && adjacent < this.totalChannelNum ? adjacent : channel;
    }

    /**
     * Sets the number of columns in the image view.
     * @param numColumns - The number of columns in the image view.
     */
    @action setNumColumns(numColumns: number) {
        if (isFinite(numColumns) && numColumns > 0) {
            this.numColumns = numColumns;
        }
    }

    /**
     * Sets the number of rows in the image view.
     * @param numRows - The number of rows in the image view.
     */
    @action setNumRows(numRows: number) {
        if (isFinite(numRows) && numRows > 0) {
            this.numRows = numRows;
        }
    }

    /**
     * Sets the threshold value below which pixels are displayed in grayscale.
     * @param val - Threshold value.
     */
    @action setPixelHighlightValue = (val: number) => {
        if (!AppStore.Instance.isExportingImage) {
            this.pixelHighlightValue = val;
        }
    };

    /**
     * Show or hide the channel string.
     * @param shouldShow - True to show, false to hide.
     */
    @action setShowChannelString = (shouldShow: boolean) => {
        this.shouldShowChannelString = shouldShow;
    };

    /**
     * Show or hide the frequency string.
     * @param shouldShow - True to show, false to hide.
     */
    @action setShowFrequencyString = (shouldShow: boolean) => {
        this.shouldShowFrequencyString = shouldShow;
    };

    /**
     * Show or hide the velocity string.
     * @param shouldShow - True to show, false to hide.
     */
    @action setShowVelocityString = (shouldShow: boolean) => {
        this.shouldShowVelocityString = shouldShow;
    };

    /**
     * Show or hide the unit of the frequency string.
     * @param shouldShow - True to show, false to hide.
     */
    @action setShowFrequencyStringUnit = (shouldShow: boolean) => {
        this.shouldShowFrequencyStringUnit = shouldShow;
    };

    /**
     * Show or hide the unit of the velocity string.
     * @param shouldShow - True to show, false to hide.
     */
    @action setShowVelocityStringUnit = (shouldShow: boolean) => {
        this.shouldShowVelocityStringUnit = shouldShow;
    };

    /**
     * Sets the font index used for rendering the channel map label.
     * @param font - Font index.
     */
    @action setFont = (font: number) => {
        this.font = font;
    };

    /**
     * Sets the font size in pixels used for rendering the channel map label.
     * @param fontSize - Font size in pixels.
     */
    @action setFontSize = (fontSize: number) => {
        this.fontSize = fontSize;
    };

    /**
     * Sets whether to use a custom color for rendering the channel map label.
     * @param hasCustomColor - True to use a custom color, false to use the default color.
     */
    @action setCustomColor = (hasCustomColor: boolean) => {
        this.hasCustomColor = hasCustomColor;
    };

    /**
     * Sets the color used for rendering the channel map label.
     * @param color - The custom color.
     */
    @action setColor = (color: string) => {
        this.color = color;
    };

    /** The displayed image in the image view. */
    @computed get displayedImage(): ImageViewItem | null {
        const visibleImages = AppStore.Instance.imageViewConfigStore.visibleImages;
        return visibleImages.length > 0 ? visibleImages[0] : null;
    }

    /** The frame of the displayed image in the image view. */
    @computed get displayedFrame(): FrameStore | null {
        if (!this.displayedImage) {
            return null;
        }

        const type = this.displayedImage.type;
        if (type === ImageType.FRAME) {
            return this.displayedImage.store;
        } else if (type === ImageType.COLOR_BLENDING) {
            return this.displayedImage.store.baseFrame;
        }

        return null;
    }

    /** The images whose raster the map draws: the displayed image, or the visible layers of a color blending. */
    @computed get streamedFrames(): FrameStore[] {
        const image = this.displayedImage;
        if (image?.type === ImageType.COLOR_BLENDING) {
            return image.store.isRasterVisible ? image.store.frames.filter(frame => frame.renderConfig.isVisible) : [];
        }
        return this.displayedFrame ? [this.displayedFrame] : [];
    }

    /** The images whose contours the map draws: the displayed one, and those that are spatially matched to it. */
    @computed get contourFrames(): FrameStore[] {
        const image = this.displayedImage;
        const isHidden = image?.type === ImageType.COLOR_BLENDING && !image.store.isContourVisible;
        return this.displayedFrame && !isHidden ? (AppStore.Instance.contourFrames.get(this.displayedFrame) ?? []) : [];
    }

    /** The images whose vectors the map draws. */
    @computed get vectorOverlayFrames(): FrameStore[] {
        const image = this.displayedImage;
        const isHidden = image?.type === ImageType.COLOR_BLENDING && !image.store.isVectorOverlayVisible;
        return this.displayedFrame && !isHidden ? (AppStore.Instance.vectorOverlayFrames.get(this.displayedFrame) ?? []) : [];
    }

    /** All images that the map draws something of. */
    @computed get mappedFrames(): FrameStore[] {
        return Array.from(new Set([...this.streamedFrames, ...this.contourFrames, ...this.vectorOverlayFrames]));
    }

    /**
     * Whether the clip range of a shown image will change for the channels in view, because the histogram of its new channel or the
     * quantiles for its clip rule are not here yet. All panels have one range, which follows the channel of the image.
     */
    @computed get isWaitingForRange(): boolean {
        const channel = this.displayedFrame?.requiredChannel;
        const isPageNew = channel !== undefined && !this.channelArray.includes(channel);
        return this.isChannelMapEnabled && this.streamedFrames.some(({requiredChannel, renderConfig}) => renderConfig.isRangeOfChannel && (isPageNew || renderConfig.histChannel !== requiredChannel || renderConfig.isClipRulePending));
    }

    @computed private get matchedChannels(): Map<FrameStore, number[]> {
        const base = this.displayedFrame;
        const channels = this.channelArray;
        const matched = new Map<FrameStore, number[]>();
        const matchingType = AppStore.Instance.spectralMatchingType;
        for (const frame of base?.spectralSiblings ?? []) {
            const {depth} = frame.frameInfo.fileInfoExtended;
            // The list is empty when the images are matched by the number of the channel.
            const transformed = getTransformedChannelList(base!.wcsInfo3D, frame.wcsInfo3D, matchingType, this.startChannel, this.endChannel);
            matched.set(
                frame,
                channels.map(channel => {
                    const nearest = Math.round(transformed.length ? transformed[channel - this.startChannel] : channel);
                    // -0.4 is rounded to -0, which is not the 0 of other channels in every comparison.
                    return nearest >= 0 && nearest < depth ? Math.abs(nearest) : NO_CHANNEL;
                })
            );
        }
        return matched;
    }

    /**
     * Returns the channel of an image in each panel. An image that is spectrally matched to the displayed one has its nearest channel, or
     * `NO_CHANNEL` in a panel outside of its range. Any other image has its own channel in all panels.
     */
    channelsOf(frame: FrameStore): number[] {
        if (frame === this.displayedFrame) {
            return this.channelArray;
        }
        return this.matchedChannels.get(frame) ?? this.channelArray.map(() => frame.requiredChannel);
    }

    /** The number of channels of the displayed image. Returns 1 if the information is unavailable. */
    @computed get totalChannelNum(): number {
        return this.displayedFrame?.frameInfo?.fileInfoExtended?.depth ?? 1;
    }

    /** The number of panels in the image view. */
    @computed get numChannels(): number {
        return this.numColumns * this.numRows;
    }

    /** The largest step between the displayed channels: from the first channel of the image to the last one. */
    @computed get maxChannelStep(): number {
        return Math.max(this.totalChannelNum - 1, 1);
    }

    /** The step between the displayed channels. The animator has its own step. */
    @computed get channelStep(): number {
        return Math.min(this.requestedStep, this.maxChannelStep);
    }

    /** The last channel in the image view. */
    @computed get endChannel(): number {
        const lastPanel = Math.min(this.numChannels - 1, Math.floor((this.totalChannelNum - 1 - this.startChannel) / this.channelStep));
        return this.startChannel + lastPanel * this.channelStep;
    }

    /** The displayed channels in the image view. */
    @computed get channelArray(): number[] {
        return Array.from({length: (this.endChannel - this.startChannel) / this.channelStep + 1}, (_, i) => this.startChannel + i * this.channelStep);
    }
}
