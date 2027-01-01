import {CARTA} from "carta-protobuf";
import {action, computed, flow, makeObservable, observable} from "mobx";

import {AnimationMode, NumericInputType, PlayMode} from "enums";
import {type FrameView, getNextPlaybackState, type PlaybackDirection, type Point2D} from "models";
import {AppStore, PreferenceStore, TimeSeriesStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {clamp, GetRequiredTiles, getTransformedChannels, mapToObject} from "utilities";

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
    /** The name of the axis that the axis mode plays, such as "ENERGY". */
    @observable animatedAxisName: string = "";
    @observable isAnimationActive: boolean = false;
    @observable playMode: PlayMode = PlayMode.FORWARD;
    /** The setting that the animator shows beside the playback buttons: the frame rate or the step. */
    @observable numericInputType: NumericInputType = NumericInputType.FrameRate;

    /** Whether the current mode is driven by the frontend, stepping through images rather than asking the backend for frames. */
    get isFrontendAnimationMode(): boolean {
        return [AnimationMode.FRAME, AnimationMode.TIME_SERIES, AnimationMode.AXIS].includes(this.animationMode);
    }

    /** The slider axis of the active image that is played, or undefined in the other modes. */
    @computed private get animatedSlider() {
        return this.animationMode === AnimationMode.AXIS ? this.findSlider(this.animatedAxisName) : undefined;
    }

    /** The number of the axis that is played, from 0, or undefined in the other modes. */
    get animatedAxis(): number | undefined {
        return this.animatedSlider?.axis;
    }

    private findSlider(name: string) {
        return AppStore.Instance.activeFrame?.sliderAxes?.find(slider => slider.name === name);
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

    /** Chooses what to play. `axisName` is only for the axis mode. A mode that the active image does not have is not chosen. */
    @action setAnimationMode = (val: AnimationMode, axisName: string = "") => {
        // Prevent animation mode changes during playback
        if (this.isAnimationActive || !this.hasMode(val, axisName)) {
            return;
        }
        this.modeToReturnTo = undefined;
        this.animationMode = val;
        this.animatedAxisName = axisName;
    };

    private hasMode(mode: AnimationMode, axisName: string): boolean {
        switch (mode) {
            case AnimationMode.TIME_SERIES:
                return TimeSeriesStore.Instance.elements.length > 1;
            case AnimationMode.AXIS:
                return !!this.findSlider(axisName);
            default:
                return true;
        }
    }

    /** What the playback of the times or of another axis belongs to: the time series, or an image */
    private playedSource: unknown = undefined;

    private get sliderSource(): unknown {
        return this.animationMode === AnimationMode.TIME_SERIES ? TimeSeriesStore.Instance.source : AppStore.Instance.activeFrame;
    }

    /** The mode that the user chose, if it ended only because the active image does not have it. */
    private modeToReturnTo: {mode: AnimationMode; axisName: string} | undefined;

    /**
     * Follows the sliders of the times and the other axes when another image becomes active, or when the time series changes. Their
     * playback stops, because it belongs to another image now. If the image does not have the mode, the animator goes to one that it
     * has, and comes back with the slider, unless the user chooses a mode in between.
     */
    @action followSliders = () => {
        const [mode, axisName] = [this.animationMode, this.animatedAxisName];
        const isSliderMode = mode === AnimationMode.TIME_SERIES || mode === AnimationMode.AXIS;
        if (isSliderMode && (this.sliderSource !== this.playedSource || !this.hasMode(mode, axisName))) {
            this.stopAnimation();
        }
        if (isSliderMode && !this.hasMode(mode, axisName)) {
            this.selectFirstAvailableAnimationMode();
            this.modeToReturnTo = {mode, axisName};
        } else if (this.modeToReturnTo && this.hasMode(this.modeToReturnTo.mode, this.modeToReturnTo.axisName)) {
            this.setAnimationMode(this.modeToReturnTo.mode, this.modeToReturnTo.axisName);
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
            {mode: AnimationMode.TIME_SERIES, isAvailable: TimeSeriesStore.Instance.elements.length > 1},
            {mode: AnimationMode.AXIS, isAvailable: !!frame?.sliderAxes?.length, axisName: frame?.sliderAxes?.[0]?.name}
        ].find(({isAvailable}) => isAvailable);

        if (!candidate) {
            this.animationMode = AnimationMode.NONE;
            return false;
        }

        this.setAnimationMode(candidate.mode, candidate.axisName);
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
            this.playedSource = this.sliderSource;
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
        const firstChannel = animationFrames.firstFrame.channel ?? 0;
        const lastChannel = animationFrames.lastFrame.channel ?? 0;
        const channels = Array.from({length: lastChannel - firstChannel + 1}, (_, i) => firstChannel + i);
        for (const sibling of activeFrame.spectralSiblings) {
            const frameNumbers = getTransformedChannels(activeFrame.wcsInfo3D, sibling.wcsInfo3D, appStore.spectralMatchingType, channels);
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
        this.serverAnimatedFrames = activeFrame.spectralGroup;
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
            const {channel, stokes} = frame.requested;
            const endFrame: CARTA.AnimationFrame.$Properties = {channel, stokes};

            const stopMessage: CARTA.StopAnimation.$Properties = {
                fileId: frame.frameInfo.fileId,
                endFrame
            };
            appStore.backendService.stopAnimation(stopMessage);

            frame.setChannels(frame.requested.channel, frame.requested.stokes, true);
            // The backend can be some steps ahead, also for an image that is not matched any more.
            const animated = this.serverAnimatedFrames.filter(image => appStore.frames.includes(image));
            appStore.planeRequests.sendNow([...new Set([...frame.spectralGroup, ...animated])]);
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
        } else if (this.animatedSlider) {
            const appStore = AppStore.Instance;
            const frame = appStore.activeFrame;
            const {axis, length} = this.animatedSlider;
            if (!frame || !frame.isChosenPlaneShown) {
                return;
            }
            const nextState = getNextPlaybackState(frame.chosen.pixels.axisPositions.get(axis) ?? 0, length, this.step, this.playMode, this.animationDirection);
            this.animationDirection = nextState.direction;
            void appStore.goToAxisPosition(frame, axis, nextState.index);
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

        // While the session is restored, the steps would come without the masks of the image.
        if (!this.isFrontendAnimationMode && frame.spectralGroup.some(image => !AppStore.Instance.isImageAvailable(image))) {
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

        return this.animationMode === AnimationMode.AXIS && !this.animatedSlider;
    }

    private genAnimationFrames = (frame: FrameStore): AnimationFrames | undefined => {
        const startFrame: CARTA.AnimationFrame.$Properties = {
            channel: frame.chosen.channel,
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
                channel: frame.chosen.channel,
                stokes: 0
            };
            lastFrame = {
                channel: frame.chosen.channel,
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
