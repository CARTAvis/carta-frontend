import {CARTA} from "carta-protobuf";
import {action, computed, flow, makeObservable, observable} from "mobx";

import {AnimationMode, NumericInputType, PlayMode} from "enums";
import {getNextPlaybackState, type PlaybackDirection} from "models";
import {AppStore, PreferenceStore, TimeSeriesStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {clamp, getTransformedChannelList, mapToObject} from "utilities";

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
            const timeSeriesStore = TimeSeriesStore.Instance;
            if (timeSeriesStore.elements.length < 2) {
                return;
            }
            timeSeriesStore.ensureActiveElement();
        }
        this.animationMode = val;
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
        if (Number.isInteger(val) && val >= this.minStep && val <= this.maxStep) {
            this.step = Math.round(val);
        }
    };

    @action setPlayMode = (playMode: PlayMode) => {
        this.playMode = playMode;
    };

    @action setNumericInputType = (type: NumericInputType) => {
        this.numericInputType = type;
    };

    @flow.bound *startAnimation() {
        const appStore = AppStore.Instance;
        if (this.isAnimationActive || this.shouldStartAnimationDisable || appStore.channelMapStore.isChannelMapEnabled) {
            return;
        }

        const preferenceStore = PreferenceStore.Instance;
        const activeFrame = appStore.activeFrame;

        if (this.isFrontendAnimationMode) {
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
        const [tiles] = activeFrame.requiredTiles;
        const requiredTiles: CARTA.AddRequiredTiles.$Properties = {
            fileId: activeFrame.frameInfo.fileId,
            tiles: tiles.map(tile => tile.encode()),
            compressionType: CARTA.CompressionType.ZFP,
            compressionQuality: preferenceStore.animationCompressionQuality
        };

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
            requiredTiles: requiredTiles,
            looping: true,
            reverse: this.playMode === PlayMode.BOUNCING,
            frameRate: this.frameRate,
            matchedFrames: mapToObject(matchedFrames),
            stokesIndices: activeFrame.polarizations.map((polarization, i) => {
                return i < activeFrame.frameInfo.fileInfoExtended.stokes && i >= 0 ? i : polarization;
            })
        };

        const startRequest = Symbol();
        this.serverAnimationStartRequest = startRequest;
        this.isAnimationActive = true;

        try {
            const ack = (yield appStore.backendService.startAnimation(animationMessage)) as CARTA.StartAnimationAck.$Properties;
            if (this.serverAnimationStartRequest !== startRequest) {
                if (this.serverAnimationStartRequest === undefined) {
                    // Stop again if the backend started after the original stop request.
                    appStore.backendService.stopAnimation({fileId: animationMessage.fileId, endFrame: {channel: activeFrame.channel, stokes: activeFrame.stokes}});
                }
                return;
            }
            if (ack.animationId == null || ack.animationId <= 0) {
                throw new Error("The server did not assign an animation ID");
            }
            appStore.backendService.animationId = ack.animationId;
            appStore.tileService.setAnimationEnabled(true);
            console.log("Animation started successfully");
        } catch (err) {
            if (this.serverAnimationStartRequest !== startRequest) {
                return;
            }
            console.error(err);
            this.serverAnimationStartRequest = undefined;
            this.isAnimationActive = false;
            appStore.tileService.setAnimationEnabled(false);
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
        this.serverAnimationStartRequest = undefined;
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (!frame) {
            return;
        }

        appStore.tileService.setAnimationEnabled(false);
        if (this.isFrontendAnimationMode) {
            if (this.animateHandle !== undefined) {
                clearInterval(this.animateHandle);
                this.animateHandle = undefined;
            }
        } else if (frame) {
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
            // Animation tiles use a lower compression quality than still images.
            for (const update of updates) {
                appStore.tileService.clearGPUCache(update.frame.frameInfo.fileId);
                appStore.tileService.clearCompressedCache(update.frame.frameInfo.fileId);
            }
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
            const nextState = getNextPlaybackState(timeSeriesStore.currentIndex, timeSeriesStore.elements.length, this.step, this.playMode, this.animationDirection);
            this.animationDirection = nextState.direction;
            timeSeriesStore.setIndex(nextState.index);
        }
    };

    private animateHandle: ReturnType<typeof setInterval> | undefined;
    private stopHandle: ReturnType<typeof setTimeout> | undefined;
    private serverAnimationStartRequest: symbol | undefined;
    private animationDirection: PlaybackDirection = 1;

    constructor() {
        makeObservable(this);
        this.animateHandle = undefined;
        this.stopHandle = undefined;
    }

    @computed get frameInterval() {
        return 1000.0 / clamp(this.frameRate, this.minFrameRate, this.maxFrameRate);
    }

    @computed get isServerAnimationActive() {
        return this.isAnimationActive && !this.isFrontendAnimationMode;
    }

    @computed get isServerAnimationStreaming() {
        return this.isServerAnimationActive && AppStore.Instance.backendService.animationId > 0;
    }

    /** Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image. */
    @computed get shouldStartAnimationDisable() {
        const frame = AppStore.Instance.activeFrame;
        if (!frame || this.animationMode === AnimationMode.NONE) {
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
            channel: frame.requiredChannel,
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
                channel: frame.requiredChannel,
                stokes: 0
            };
            lastFrame = {
                channel: frame.requiredChannel,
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
