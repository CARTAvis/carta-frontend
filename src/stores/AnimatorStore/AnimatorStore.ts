import {CARTA} from "carta-protobuf";
import {action, computed, flow, makeObservable, observable} from "mobx";

import {AnimationMode, NumericInputType, PlayMode} from "enums";
import {type FrameView, getNextPlaybackState, type PlaybackDirection, type Point2D} from "models";
import {AppStore, PreferenceStore, TimeSeriesStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {clamp, GetRequiredTiles, getTransformedChannelList, mapToObject} from "utilities";

type AnimationFrames = {
    startFrame: CARTA.AnimationFrame.$Properties;
    firstFrame: CARTA.AnimationFrame.$Properties;
    lastFrame: CARTA.AnimationFrame.$Properties;
    deltaFrame: CARTA.AnimationFrame.$Properties;
};

export class AnimatorStore {
    private static staticInstance: AnimatorStore;

    public static get Instance() {
        if (!AnimatorStore.staticInstance) {
            AnimatorStore.staticInstance = new AnimatorStore();
        }
        return AnimatorStore.staticInstance;
    }

    @observable frameRate: number = 5;
    @observable maxFrameRate: number = 15;
    @observable minFrameRate: number = 1;
    @observable step: number = 1;
    @observable maxStep: number = 50;
    @observable minStep: number = 1;
    @observable animationMode: AnimationMode = AnimationMode.CHANNEL;
    @observable isAnimationActive: boolean = false;
    @observable playMode: PlayMode = PlayMode.FORWARD;
    /** The setting that the animator shows beside the playback buttons: the frame rate or the step. */
    @observable numericInputType: NumericInputType = NumericInputType.FrameRate;

    /** Whether the current mode is driven by the frontend, stepping through images rather than asking the backend for frames. */
    get isFrontendAnimationMode(): boolean {
        return this.animationMode === AnimationMode.FRAME || this.animationMode === AnimationMode.TIME_SERIES;
    }

    /**
     * Sets the frame rate, the step, the play mode and the setting beside the buttons back to their defaults.
     * The animation mode stays as the opened images set it.
     */
    @action resetSettings = () => {
        this.setFrameRate(5);
        this.setStep(1);
        this.setPlayMode(PlayMode.FORWARD);
        this.setNumericInputType(NumericInputType.FrameRate);
    };

    @action setAnimationMode = (val: AnimationMode) => {
        // Prevent animation mode changes during playback
        if (this.isAnimationActive) {
            return;
        }

        if (val === AnimationMode.TIME_SERIES) {
            if (TimeSeriesStore.Instance.elements.length < 2) {
                return;
            }
        }
        this.shouldReturnToTimes = false;
        this.animationMode = val;
    };

    /** Whether the time mode was chosen, and ended only because the active image has no times. */
    private shouldReturnToTimes = false;

    /**
     * Follows the time slider when another image becomes active, or when the time series changes. A playback of its times stops,
     * because the slider has other times now. Without a slider, the animator goes to a mode that the image has, and comes back
     * to the time mode with the slider, unless the user chooses a mode in between.
     */
    @action followTimeSlider = () => {
        const isTimeMode = this.animationMode === AnimationMode.TIME_SERIES;
        if (isTimeMode) {
            this.stopAnimation();
        }
        const hasSlider = TimeSeriesStore.Instance.elements.length > 1;
        if (isTimeMode && !hasSlider) {
            this.selectFirstAvailableAnimationMode();
            this.shouldReturnToTimes = true;
        } else if (hasSlider && this.shouldReturnToTimes) {
            this.setAnimationMode(AnimationMode.TIME_SERIES);
        }
    };

    /** Selects the first available Animator control, following the order shown in the widget. */
    @action selectFirstAvailableAnimationMode = (): boolean => {
        if (this.isAnimationActive) {
            return false;
        }

        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        const fileInfo = frame?.frameInfo.fileInfoExtended;
        const candidate = [
            {mode: AnimationMode.FRAME, isAvailable: appStore.imageViewConfigStore.imageNum > 1 && appStore.activeImageIndex !== -1},
            {mode: AnimationMode.CHANNEL, isAvailable: (fileInfo?.depth ?? 0) > 1},
            {mode: AnimationMode.STOKES, isAvailable: (fileInfo?.stokes ?? 0) > 1},
            {mode: AnimationMode.TIME_SERIES, isAvailable: TimeSeriesStore.Instance.elements.length > 1}
        ].find(({isAvailable}) => isAvailable);

        if (!candidate) {
            this.animationMode = AnimationMode.NONE;
            return false;
        }

        this.setAnimationMode(candidate.mode);
        return this.animationMode === candidate.mode;
    };

    /** Sets the frame rate, as a whole number of frames per second. */
    @action setFrameRate = (val: number) => {
        if (Number.isFinite(val)) {
            this.frameRate = Math.round(val);
        }
    };

    /** Sets the step, as a whole number of channels. */
    @action setStep = (val: number) => {
        if (Number.isFinite(val)) {
            this.step = Math.round(val);
        }
    };

    @action setPlayMode = (playMode: PlayMode) => {
        this.playMode = playMode;
    };

    @action setNumericInputType = (type: NumericInputType) => {
        this.numericInputType = type;
    };

    /** Why the backend refused the last start, for a caller that waits for the animation. */
    startError: unknown = undefined;

    @flow.bound *startAnimation() {
        this.startError = undefined;
        if (this.shouldStartAnimationDisable) {
            return;
        }

        const appStore = AppStore.Instance;
        const preferenceStore = PreferenceStore.Instance;
        const activeFrame = appStore.activeFrame;

        if (this.isFrontendAnimationMode) {
            this.lastPlaybackId++;
            if (this.animateHandle !== undefined) {
                clearInterval(this.animateHandle);
                this.animateHandle = undefined;
            }
            this.animationDirection = 1;
            this.isAnimationActive = true;
            this.animate();
            this.animateHandle = setInterval(this.animate, this.frameInterval);
            return;
        }

        if (!activeFrame) {
            console.warn("No active frame to start animation.");
            return;
        }

        const animationFrames = this.genAnimationFrames(activeFrame);
        if (!animationFrames) {
            return;
        }
        // Calculate new required frame view (cropped to file size)
        const reqView = activeFrame.requiredFrameView;

        const croppedReq: FrameView = {
            xMin: Math.max(-0.5, reqView.xMin),
            xMax: Math.min(activeFrame.frameInfo.fileInfoExtended.width - 0.5, reqView.xMax),
            yMin: Math.max(-0.5, reqView.yMin),
            yMax: Math.min(activeFrame.frameInfo.fileInfoExtended.height - 0.5, reqView.yMax),
            mip: reqView.mip
        };
        const imageSize: Point2D = {x: activeFrame.frameInfo.fileInfoExtended.width, y: activeFrame.frameInfo.fileInfoExtended.height};
        const visibleTiles = GetRequiredTiles(croppedReq, imageSize, {x: 256, y: 256}).map(tile => tile.encode());

        // Calculate matched frames for the animation range
        const matchedFrames = new Map<number, CARTA.MatchedFrameList.$Properties>();
        for (const sibling of activeFrame.spectralSiblings) {
            const firstChannel = animationFrames.firstFrame.channel ?? 0;
            const lastChannel = animationFrames.lastFrame.channel ?? 0;
            const frameNumbers = getTransformedChannelList(activeFrame.wcsInfo3D, sibling.wcsInfo3D, appStore.spectralMatchingType, firstChannel, lastChannel);
            matchedFrames.set(sibling.frameInfo.fileId, {frameNumbers});
        }

        const animationMessage: CARTA.StartAnimation.$Properties = {
            fileId: activeFrame.frameInfo.fileId,
            startFrame: animationFrames.startFrame,
            firstFrame: animationFrames.firstFrame,
            lastFrame: animationFrames.lastFrame,
            deltaFrame: animationFrames.deltaFrame,
            visibleTiles,
            compression: {type: CARTA.CompressionType.ZFP, quality: preferenceStore.animationCompressionQuality},
            looping: true,
            reverse: this.playMode === PlayMode.BOUNCING,
            frameRate: this.frameRate,
            matchedFrames: mapToObject(matchedFrames),
            stokesIndices: activeFrame.polarizations.map((polarization, i) => {
                return i < activeFrame.frameInfo.fileInfoExtended.stokes && i >= 0 ? i : polarization;
            })
        };

        this.isAnimationActive = true;
        this.serverAnimatedFrames = [activeFrame, ...activeFrame.spectralSiblings];
        const playbackId = ++this.lastPlaybackId;
        // The user can stop the animation, and start another one, before the backend answers.
        const isStale = () => !this.isAnimationActive || playbackId !== this.lastPlaybackId;

        try {
            yield appStore.backendService.startAnimation(animationMessage);
            if (isStale()) {
                return;
            }
            console.log("Animation started successfully");
        } catch (err) {
            console.error(err);
            if (!isStale()) {
                this.startError = err;
                this.isAnimationActive = false;
            }
            return;
        }
        clearTimeout(this.stopHandle);
        this.stopHandle = undefined;
        this.stopHandle = setTimeout(this.stopAnimation, 1000 * 60 * preferenceStore.stopAnimationPlaybackMinutes);
    }

    @action stopAnimation = () => {
        clearTimeout(this.stopHandle);
        this.stopHandle = undefined;

        // Ignore stop when not playing
        if (!this.isAnimationActive) {
            return;
        }

        // Clear the flag even without an active image, so that it cannot keep blocking a workspace save.
        this.isAnimationActive = false;
        this.lastPlaybackId++;
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (!frame) {
            return;
        }

        if (this.isFrontendAnimationMode) {
            if (this.animateHandle !== undefined) {
                clearInterval(this.animateHandle);
                this.animateHandle = undefined;
            }
        } else {
            const endFrame: CARTA.AnimationFrame.$Properties = {
                channel: frame.channel,
                stokes: frame.stokes
            };

            const stopMessage: CARTA.StopAnimation.$Properties = {
                fileId: frame.frameInfo.fileId,
                endFrame
            };
            appStore.backendService.stopAnimation(stopMessage);

            frame.setChannels(frame.channel, frame.stokes, true);

            const updates = [{frame, channel: frame.requiredChannel, stokes: frame.requiredStokes}];
            // Update any sibling channels
            frame.spectralSiblings.forEach(siblingFrame => {
                updates.push({frame: siblingFrame, channel: siblingFrame.requiredChannel, stokes: siblingFrame.requiredStokes});
            });
            appStore.updateChannels(updates);
        }
    };

    @action animate = () => {
        if (!this.isAnimationActive) {
            return;
        }
        if (this.animationMode === AnimationMode.FRAME) {
            const appStore = AppStore.Instance;
            const nextState = getNextPlaybackState(appStore.activeImageIndex, appStore.imageViewConfigStore.imageNum, this.step, this.playMode, this.animationDirection);
            this.animationDirection = nextState.direction;
            appStore.setActiveImageByIndex(nextState.index);
        } else if (this.animationMode === AnimationMode.TIME_SERIES) {
            const timeSeriesStore = TimeSeriesStore.Instance;
            // A slow backend makes the playback slower. It does not get more requests than it can answer.
            if (!timeSeriesStore.isCurrentShown) {
                return;
            }
            const nextState = getNextPlaybackState(timeSeriesStore.currentIndex, timeSeriesStore.elements.length, this.step, this.playMode, this.animationDirection);
            this.animationDirection = nextState.direction;
            timeSeriesStore.setIndex(nextState.index);
        }
    };

    private animateHandle: ReturnType<typeof setInterval> | undefined;
    private stopHandle: ReturnType<typeof setTimeout> | undefined;
    private lastPlaybackId: number = 0;
    private animationDirection: PlaybackDirection = 1;

    constructor() {
        makeObservable(this);
        this.animateHandle = undefined;
        this.stopHandle = undefined;
    }

    @computed get frameInterval() {
        return 1000.0 / clamp(this.frameRate, this.minFrameRate, this.maxFrameRate);
    }

    /** The images that the last animation of the server moves */
    private serverAnimatedFrames: FrameStore[] = [];

    /** Whether the server moves an image now. Other images can be shown at the same time. */
    isAnimatedByServer(frame: FrameStore): boolean {
        return this.isServerAnimationActive && this.serverAnimatedFrames.includes(frame);
    }

    @computed get isServerAnimationActive() {
        return this.isAnimationActive && !this.isFrontendAnimationMode;
    }

    /** Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image. */
    @computed get shouldStartAnimationDisable() {
        const frame = AppStore.Instance.activeFrame;
        if (!frame || this.animationMode === AnimationMode.NONE) {
            return true;
        }

        // An image export waits for the canvas to be still, which it never is while an animation plays.
        if (AppStore.Instance.isExportingImage) {
            return true;
        }

        if (this.animationMode === AnimationMode.FRAME && (frame.isPreview || AppStore.Instance.imageViewConfigStore.imageNum <= 1)) {
            return true;
        }

        if (this.animationMode === AnimationMode.CHANNEL && frame.frameInfo.fileInfoExtended.depth <= 1) {
            return true;
        }

        if (this.animationMode === AnimationMode.STOKES && frame.frameInfo.fileInfoExtended.stokes <= 1) {
            return true;
        }

        if (this.animationMode === AnimationMode.TIME_SERIES && TimeSeriesStore.Instance.elements.length <= 1) {
            return true;
        }

        return false;
    }

    private genAnimationFrames = (frame: FrameStore): AnimationFrames | undefined => {
        const startFrame: CARTA.AnimationFrame.$Properties = {
            channel: frame.channel,
            stokes: frame.requiredPolarizationIndex
        };
        let firstFrame: CARTA.AnimationFrame.$Properties;
        let lastFrame: CARTA.AnimationFrame.$Properties;
        let deltaFrame: CARTA.AnimationFrame.$Properties;
        let valueKey: "channel" | "stokes";

        if (this.animationMode === AnimationMode.CHANNEL) {
            valueKey = "channel";
            firstFrame = {
                channel: frame.animationChannelRange[0],
                stokes: frame.requiredPolarizationIndex
            };
            lastFrame = {
                channel: frame.animationChannelRange[1],
                stokes: frame.requiredPolarizationIndex
            };
            deltaFrame = {
                channel: this.step,
                stokes: 0
            };
        } else if (this.animationMode === AnimationMode.STOKES) {
            valueKey = "stokes";
            firstFrame = {
                channel: frame.channel,
                stokes: 0
            };
            lastFrame = {
                channel: frame.channel,
                stokes: frame.polarizations.length - 1
            };
            deltaFrame = {
                channel: 0,
                stokes: this.step
            };
        } else {
            return undefined;
        }

        const getFrameValue = (animationFrame: CARTA.AnimationFrame.$Properties): number | null | undefined => animationFrame[valueKey];
        const setFrameValue = (animationFrame: CARTA.AnimationFrame.$Properties, value: number): void => {
            animationFrame[valueKey] = value;
        };
        const startValue = getFrameValue(startFrame);
        const firstValue = getFrameValue(firstFrame);
        const lastValue = getFrameValue(lastFrame);
        if (startValue === undefined || startValue === null || firstValue === undefined || firstValue === null || lastValue === undefined || lastValue === null) {
            return undefined;
        }

        switch (this.playMode) {
            case PlayMode.FORWARD:
            case PlayMode.BOUNCING:
            default:
                if (startValue < firstValue || startValue > lastValue) {
                    setFrameValue(startFrame, firstValue);
                }
                break;
            case PlayMode.BACKWARD:
                if (startValue < firstValue || startValue > lastValue) {
                    setFrameValue(startFrame, lastValue);
                }
                setFrameValue(deltaFrame, -this.step);
                break;
            case PlayMode.BLINK:
                setFrameValue(startFrame, firstValue);
                setFrameValue(deltaFrame, Math.abs(firstValue - lastValue));
                break;
        }

        return {startFrame, firstFrame, lastFrame, deltaFrame};
    };
}
