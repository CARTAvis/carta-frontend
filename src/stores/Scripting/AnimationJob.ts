import {flowResult, makeObservable, observable, reaction, runInAction} from "mobx";

import {AnimationMode, PlayMode} from "enums";
import {FULL_POLARIZATIONS} from "models/PolarizationDefinition/PolarizationDefinition";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {openFrameOf} from "./AnalysisJobs";
import {axisIndicesOf, axisNameOf, sliderAxisOf} from "./ImageAxes";
import {watchConnection} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

const MODES = {channel: AnimationMode.CHANNEL, stokes: AnimationMode.STOKES, image: AnimationMode.FRAME, timeSeries: AnimationMode.TIME_SERIES, axis: AnimationMode.AXIS} as const;
const PLAY_MODES = {forward: PlayMode.FORWARD, backward: PlayMode.BACKWARD, bouncing: PlayMode.BOUNCING, blink: PlayMode.BLINK} as const;

type ModeName = keyof typeof MODES;
type PlayModeName = keyof typeof PLAY_MODES;

/** The settings of an animation. A setting that is left out keeps the value of the animator, which the GUI shows too. */
export interface AnimationSettings {
    /**
     * What changes: the channel, the polarization or another axis of the active image, the active image itself, or the time. The time is that
     * of a time series, or of the active image if it is in none.
     */
    mode?: ModeName;
    /** The name of the axis for the mode "axis", such as "energy". It must have a slider in the animator. */
    axis?: string;
    /** The first and the last channel. For the mode "channel" only. */
    channels?: [number, number];
    step?: number;
    /** The frames per second. */
    frameRate?: number;
    playMode?: PlayModeName;
    /** Whether to go on until something stops the animation. Otherwise it plays the range once, from its start. The default is false. */
    loop?: boolean;
}

/** The animator as a script reads it. */
export interface AnimationState {
    isPlaying: boolean;
    /** Null when the open images have nothing to animate. */
    mode: ModeName | null;
    /** The name of the axis in the mode "axis". */
    axis: string | null;
    playMode: PlayModeName;
    step: number;
    frameRate: number;
    /** The active image, or null. */
    fileId: number | null;
    /** The range of the channels that the mode "channel" plays. */
    channels: [number, number] | null;
    /** The channel that is shown. */
    channel: number | null;
    /** The name of the polarization that is shown, or null when the image has none. */
    stokes: string | null;
    /** The places that are shown on the axes with a slider, by their names. */
    axisIndices: Record<string, number>;
    imageIndex: number;
}

function nameOf<T extends string>(names: Record<T, number>, value: number): T | undefined {
    return (Object.keys(names) as T[]).find(name => names[name] === value);
}

/** Returns the index of a Stokes in the list of the image, where the computed ones come after the stored ones. */
function polarizationIndexOf({polarizations, frameInfo}: FrameStore, stokes: number): number {
    return stokes < (frameInfo.fileInfoExtended.stokes ?? 1) ? stokes : polarizations.indexOf(stokes);
}

export function animationStateOf({animatorStore, activeFrame, activeImageIndex}: AppStore): AnimationState {
    // Give the plane on the screen while an animation plays. Otherwise the image shows the plane that it is set to a moment later.
    const {isAnimationActive} = animatorStore;
    const channel = isAnimationActive ? activeFrame?.shownChannel : activeFrame?.requiredChannel;
    const stokes = isAnimationActive ? activeFrame?.shownStokes : activeFrame?.requiredStokes;
    return {
        isPlaying: isAnimationActive,
        mode: nameOf(MODES, animatorStore.animationMode) ?? null,
        axis: (activeFrame && animatorStore.animatedAxis !== undefined && axisNameOf(activeFrame, animatorStore.animatedAxis)) || null,
        playMode: nameOf(PLAY_MODES, animatorStore.playMode) ?? "forward",
        step: animatorStore.step,
        frameRate: animatorStore.frameRate,
        fileId: activeFrame?.frameInfo.fileId ?? null,
        channels: activeFrame ? [activeFrame.animationChannelRange[0], activeFrame.animationChannelRange[1]] : null,
        channel: channel ?? null,
        stokes: (activeFrame && FULL_POLARIZATIONS.get(activeFrame.polarizations[polarizationIndexOf(activeFrame, stokes ?? 0)])) ?? null,
        axisIndices: activeFrame ? axisIndicesOf(activeFrame, activeFrame.axisPlaces?.shown) : {},
        imageIndex: activeImageIndex
    };
}

/** @throws A `ScriptingError` when the name is not one of the choices. */
function choiceOf<T extends string>(names: Record<T, number>, name: unknown, parameter: string): number {
    if (typeof name !== "string" || !Object.hasOwn(names, name)) {
        throw new ScriptingError("invalid_settings", `The ${parameter} must be one of: ${Object.keys(names).join(", ")}`, `settings.${parameter}`);
    }
    return names[name as T];
}

/** @throws A `ScriptingError` when the value is not a whole number from `min` to `max`. */
function wholeNumberOf(value: unknown, parameter: string, min: number, max: number): number {
    if (!Number.isInteger(value) || (value as number) < min || (value as number) > max) {
        throw new ScriptingError("invalid_settings", `The ${parameter} must be a whole number from ${min} to ${max}`, `settings.${parameter}`);
    }
    return value as number;
}

/** Whether the image of the chosen time is active and has the pixels of that time. An image goes to its time before it becomes active. */
function isAtChosenTime({activeFrame, timeSeriesStore}: AppStore): boolean {
    const {frame, timeIndex} = timeSeriesStore.elements[timeSeriesStore.currentIndex] ?? {};
    if (!frame || frame !== activeFrame) {
        return false;
    }
    const {timeAxis} = frame;
    if (!timeAxis || timeIndex === undefined) {
        return true;
    }
    return timeIndex === (timeAxis.isChannelAxis ? frame.shownChannel : frame.axisPlaces.shown.get(timeAxis.axis));
}

/** Follows the positions of an animation that plays its range once, and tells when it is at the end. */
class OneRound {
    /** The positions that must still come, in this order. */
    private readonly ends: number[];
    private readonly start: number;

    constructor(first: number, last: number, step: number, playMode: PlayMode) {
        const steps = Math.floor((last - first) / step) * step;
        switch (playMode) {
            case PlayMode.BACKWARD:
                [this.start, this.ends] = [last, [last - steps]];
                break;
            case PlayMode.BOUNCING:
                [this.start, this.ends] = [first, [first + steps, first]];
                break;
            case PlayMode.BLINK:
                [this.start, this.ends] = [first, [last]];
                break;
            default:
                [this.start, this.ends] = [first, [first + steps]];
        }
    }

    get startPosition(): number {
        return this.start;
    }

    /** Whether the animation has shown its last position. */
    isOverAt(position: number): boolean {
        if (position === this.ends[0]) {
            this.ends.shift();
        }
        return !this.ends.length;
    }
}

/**
 * A job that plays an animation with the animator, as the play button does. It is done when the range was played once. An animation that
 * loops goes on until the user or a script stops it, and then the job is done. Cancelling the job stops the animation.
 */
export class AnimationJob extends ScriptingJob {
    @observable.ref private resultValue: AnimationState | null = null;
    private readonly disposers: (() => void)[] = [];

    private constructor(
        id: number,
        private readonly appStore: AppStore,
        readonly settings: Required<Omit<AnimationSettings, "channels" | "axis">> & {channels: [number, number] | null; axis: string | null}
    ) {
        super(id, "animation");
        makeObservable(this);
    }

    /**
     * Starts an animation.
     *
     * @throws A `ScriptingError` when no image is open, when an animation plays, when the channel map is shown, when there is nothing to
     *         animate, or when the settings are not valid. Then the animator has not changed.
     */
    static start(id: number, appStore: AppStore, settings: AnimationSettings = {}): AnimationJob {
        const {animatorStore, activeFrame, channelMapStore, imageViewConfigStore, timeSeriesStore} = appStore;
        if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
            throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
        }
        if (!activeFrame) {
            throw new ScriptingError("image_not_open", "No image is open");
        }
        const frame = openFrameOf(appStore, activeFrame.frameInfo.fileId);
        if (animatorStore.isAnimationActive) {
            throw new ScriptingError("animation_running", "An animation is playing. Stop it first");
        }
        if (channelMapStore.isChannelMapEnabled) {
            throw new ScriptingError("channel_map_shown", "The channel map cannot be animated. Hide it first");
        }
        const {mode, axis} = AnimationJob.modeOf(appStore, frame, settings);
        const slider = axis === undefined ? undefined : frame.sliderAxes.find(other => other.axis === axis);
        const playMode = settings.playMode === undefined ? animatorStore.playMode : choiceOf(PLAY_MODES, settings.playMode, "playMode");
        const step = wholeNumberOf(settings.step ?? animatorStore.step, "step", animatorStore.minStep, animatorStore.maxStep);
        const frameRate = wholeNumberOf(settings.frameRate ?? animatorStore.frameRate, "frameRate", animatorStore.minFrameRate, animatorStore.maxFrameRate);
        const shouldLoop = settings.loop ?? false;
        if (typeof shouldLoop !== "boolean") {
            throw new ScriptingError("invalid_settings", "loop must be true or false", "settings.loop");
        }

        const counts = new Map<AnimationMode, number>([
            [AnimationMode.CHANNEL, frame.numChannels],
            [AnimationMode.STOKES, (frame.frameInfo.fileInfoExtended.stokes ?? 1) > 1 ? frame.polarizations.length : 1],
            [AnimationMode.FRAME, imageViewConfigStore.imageNum],
            // A script can play the series also when another image is active.
            [AnimationMode.TIME_SERIES, Math.max(timeSeriesStore.elements.length, timeSeriesStore.source ? 0 : timeSeriesStore.seriesElements.length)],
            [AnimationMode.AXIS, slider?.length ?? 1]
        ]);
        const count = counts.get(mode) ?? 0;
        if (count < 2) {
            const [name, message] = [nameOf(MODES, mode), "There is nothing to animate"];
            if (settings.axis !== undefined) {
                throw new ScriptingError("nothing_to_animate", `The axis ${settings.axis} has only one place`, "settings.axis");
            }
            throw settings.mode === undefined ? new ScriptingError("nothing_to_animate", message) : new ScriptingError("nothing_to_animate", `${message} in the mode ${name}`, "settings.mode");
        }
        let [first, last] = [0, count - 1];
        if (settings.channels !== undefined && mode !== AnimationMode.CHANNEL) {
            throw new ScriptingError("invalid_settings", "The channels are for the mode channel only", "settings.channels");
        }
        if (mode === AnimationMode.CHANNEL) {
            [first, last] = AnimationJob.channelRangeOf(settings.channels ?? frame.animationChannelRange, last);
        }
        if (!shouldLoop && playMode !== PlayMode.BLINK && step > last - first) {
            throw new ScriptingError("invalid_settings", `The step must be at most ${last - first}, the length of the range`, "settings.step");
        }

        const job = new AnimationJob(id, appStore, {
            mode: nameOf(MODES, mode) ?? "channel",
            axis: (axis !== undefined && axisNameOf(frame, axis)) || null,
            playMode: nameOf(PLAY_MODES, playMode) ?? "forward",
            channels: mode === AnimationMode.CHANNEL ? [first, last] : null,
            step,
            frameRate,
            loop: shouldLoop
        });
        runInAction(() => {
            if (mode === AnimationMode.TIME_SERIES && !timeSeriesStore.source) {
                timeSeriesStore.ensureActiveElement();
            }
            animatorStore.setAnimationMode(mode, slider?.name);
            animatorStore.setPlayMode(playMode);
            animatorStore.setStep(step);
            animatorStore.setFrameRate(frameRate);
            if (mode === AnimationMode.CHANNEL) {
                frame.setAnimationRange([first, last]);
            }
        });
        const round = new OneRound(first, last, step, playMode);
        void job.run(frame, mode, axis, round.startPosition, shouldLoop ? undefined : round);
        return job;
    }

    /**
     * Returns the mode, and the number of the axis for the mode of an axis. The time of an image has its own mode.
     *
     * @throws A `ScriptingError` when the image has no slider for the axis.
     */
    private static modeOf({animatorStore, timeSeriesStore}: AppStore, frame: FrameStore, settings: AnimationSettings): {mode: AnimationMode; axis?: number} {
        const mode: AnimationMode = settings.mode === undefined ? animatorStore.animationMode : choiceOf(MODES, settings.mode, "mode");
        if (settings.axis !== undefined && settings.mode !== "axis") {
            throw new ScriptingError("invalid_settings", "The axis is for the mode axis only", "settings.axis");
        }
        if (mode !== AnimationMode.AXIS) {
            return {mode};
        }
        if (settings.mode === undefined) {
            return {mode, axis: animatorStore.animatedAxis};
        }
        const axis = sliderAxisOf(frame, settings.axis, "settings.axis");
        if (axis !== frame.timeAxis?.axis) {
            return {mode, axis};
        }
        if (timeSeriesStore.source === "series") {
            throw new ScriptingError("invalid_settings", "The image belongs to a time series, which has the slider of the time. Use the mode of the time series", "settings.axis");
        }
        return {mode: AnimationMode.TIME_SERIES};
    }

    /** @throws A `ScriptingError` when the range does not have two channels of the image. */
    private static channelRangeOf(range: unknown, lastChannel: number): [number, number] {
        const isValid = Array.isArray(range) && range.length === 2 && range.every(channel => Number.isInteger(channel) && channel >= 0 && channel <= lastChannel) && range[0] < range[1];
        if (!isValid) {
            throw new ScriptingError("invalid_settings", `Give the channels as [first, last], from 0 to ${lastChannel}, with the first before the last`, "settings.channels");
        }
        return [range[0], range[1]];
    }

    private async run(frame: FrameStore, mode: AnimationMode, axis: number | undefined, start: number, round: OneRound | undefined) {
        const {appStore} = this;
        const {animatorStore, timeSeriesStore} = appStore;
        const position = () => {
            // The first plane of the range was asked for, but the old one can still be on the screen. It can be the end of the range.
            switch (mode) {
                case AnimationMode.CHANNEL:
                    return frame.channel;
                case AnimationMode.STOKES:
                    return polarizationIndexOf(frame, frame.stokes);
                case AnimationMode.FRAME:
                    return appStore.activeImageIndex;
                case AnimationMode.AXIS:
                    return frame.axisPlaces.shown.get(axis ?? -1) ?? 0;
                default:
                    // The index is the time that was chosen. The image has it a moment later.
                    return isAtChosenTime(appStore) ? timeSeriesStore.currentIndex : -1;
            }
        };
        this.disposers.push(watchConnection(appStore, (reason, message) => this.fail(reason, message)));
        if (round) {
            if (mode === AnimationMode.AXIS && axis !== undefined) {
                // Wait for the place. The old one can be the end of the range.
                try {
                    await appStore.setAxisPositions(frame, new Map([[axis, start]]));
                } catch (err) {
                    this.failRequest(err);
                }
                if (!this.isRunning) {
                    return;
                }
            } else {
                this.goTo(frame, mode, start);
            }
            if (animatorStore.isFrontendAnimationMode) {
                // The animator leaves the present image at once, so show it for the time of a frame first.
                await new Promise(resolve => setTimeout(resolve, animatorStore.frameInterval));
                if (!this.isRunning) {
                    return;
                }
            }
            round.isOverAt(start);
        } else if (mode === AnimationMode.CHANNEL) {
            // A loop goes on from the channel that the image is set to, which it may not show yet.
            const [first, last] = frame.animationChannelRange;
            const {requiredChannel} = frame;
            this.goTo(frame, mode, requiredChannel >= first && requiredChannel <= last ? requiredChannel : start);
        }
        const started = flowResult(animatorStore.startAnimation());
        this.disposers.push(
            reaction(
                () => animatorStore.isAnimationActive,
                isActive => !isActive && this.onStop(round),
                {fireImmediately: false}
            )
        );
        if (round) {
            this.disposers.push(reaction(position, now => round.isOverAt(now) && this.finish(), {fireImmediately: true}));
        }
        if (!this.isRunning) {
            this.onEnd();
        } else if (!animatorStore.isAnimationActive) {
            this.fail("request_failed", "The animation did not start");
        }
        try {
            await started;
        } catch (err) {
            this.failRequest(err);
        }
    }

    /** Shows the first position of the range. */
    private goTo(frame: FrameStore, mode: AnimationMode, position: number) {
        const {appStore} = this;
        if (mode === AnimationMode.FRAME) {
            appStore.setActiveImageByIndex(position);
        } else if (mode === AnimationMode.TIME_SERIES) {
            appStore.timeSeriesStore.setIndex(position);
        } else {
            const isStored = position < (frame.frameInfo.fileInfoExtended.stokes ?? 1);
            const [channel, stokes] = mode === AnimationMode.CHANNEL ? [position, frame.requiredStokes] : [frame.requiredChannel, isStored ? position : frame.polarizations[position]];
            frame.setChannels(channel, stokes, true);
            // The animation starts at the shown channel, so do not wait for the throttled update.
            appStore.updateChannels([frame, ...frame.spectralSiblings].map(image => ({frame: image, channel: image.requiredChannel, stokes: image.requiredStokes})));
        }
    }

    private finish() {
        this.appStore.animatorStore.stopAnimation();
        this.complete();
    }

    private complete() {
        if (this.isRunning) {
            runInAction(() => (this.resultValue = animationStateOf(this.appStore)));
            this.end("done");
        }
    }

    /** The backend refused the animation, or the user, another script or the animator stopped it. */
    private onStop(round: OneRound | undefined) {
        const {startError} = this.appStore.animatorStore;
        if (startError) {
            this.failRequest(startError);
        } else if (round) {
            this.end("cancelled");
        } else {
            this.complete();
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): AnimationState | null {
        return this.resultValue;
    }

    cancel() {
        if (this.isRunning) {
            this.end("cancelled");
            this.appStore.animatorStore.stopAnimation();
        }
    }

    protected onEnd() {
        this.disposers.splice(0).forEach(dispose => dispose());
    }
}
