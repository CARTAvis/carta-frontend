import {flowResult, runInAction, when} from "mobx";

import {AnimationMode, ConnectionStatus, PlayMode} from "enums";
import {type AppStore} from "stores";

import {ScriptingError} from "./ScriptingJob";

const MODES = {channel: AnimationMode.CHANNEL, stokes: AnimationMode.STOKES, image: AnimationMode.FRAME, timeSeries: AnimationMode.TIME_SERIES} as const;
const PLAY_MODES = {forward: PlayMode.FORWARD, backward: PlayMode.BACKWARD, bouncing: PlayMode.BOUNCING, blink: PlayMode.BLINK} as const;

/** What the animation steps through. */
export type ScriptingAnimationMode = keyof typeof MODES;
export type ScriptingPlayMode = keyof typeof PLAY_MODES;

/** The settings of the animation. A setting that is left out keeps the value that the Animator has. */
export interface AnimationSettings {
    mode?: ScriptingAnimationMode;
    /** The first and last channel to play, from 0. Only the channel mode uses it. */
    range?: {min: number; max: number};
    /** The frame rate, as a whole number of frames per second. */
    frameRate?: number;
    /** How many channels, Stokes parameters or images to move in each frame. */
    step?: number;
    playMode?: ScriptingPlayMode;
}

/** The animation as a script reads it. */
export interface AnimationState {
    isPlaying: boolean;
    /** It is null when there is nothing to animate. */
    mode: ScriptingAnimationMode | null;
    /** The channel range of the active image, or null when it has only one channel. */
    range: {min: number; max: number} | null;
    frameRate: number;
    step: number;
    playMode: ScriptingPlayMode;
}

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns the enum value for a name that a script gave, or throws a `ScriptingError`. */
function valueOf<T extends object>(values: T, name: unknown, what: string): T[keyof T] {
    if (typeof name !== "string" || !Object.hasOwn(values, name)) {
        throw invalid(`Give the ${what} as one of: ${Object.keys(values).join(", ")}`);
    }
    return values[name as keyof T];
}

function nameOf<T extends object>(values: T, value: unknown): keyof T | undefined {
    return (Object.keys(values) as (keyof T)[]).find(name => values[name] === value);
}

function checkInteger(value: number, min: number, max: number, what: string) {
    if (!Number.isInteger(value) || value < min || value > max) {
        throw invalid(`The ${what} must be a whole number from ${min} to ${max}`);
    }
}

/** The animation, as scripts start, stop and read it. */
export class ScriptingAnimation {
    constructor(private readonly appStore: AppStore) {}

    get state(): AnimationState {
        const {isAnimationActive, animationMode, frameRate, step, playMode} = this.appStore.animatorStore;
        const frame = this.appStore.activeFrame;
        const [min, max] = frame?.animationChannelRange ?? [0, 0];
        return {
            isPlaying: isAnimationActive,
            mode: nameOf(MODES, animationMode) ?? null,
            range: frame && frame.frameInfo.fileInfoExtended.depth > 1 ? {min, max} : null,
            frameRate,
            step,
            playMode: nameOf(PLAY_MODES, playMode) ?? "forward"
        };
    }

    start = async (settings?: AnimationSettings): Promise<AnimationState> => {
        const {animatorStore, backendService} = this.appStore;
        this.apply(settings ?? {});

        let dispose: (() => void) | undefined;
        const lost = new Promise<false>(resolve => {
            // The backend sends no answer after the connection is lost.
            dispose = when(
                () => backendService.connectionStatus !== ConnectionStatus.ACTIVE,
                () => resolve(false)
            );
        });
        try {
            const isStarted = await Promise.race([flowResult(animatorStore.startAnimation()), lost]);
            if (backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
                animatorStore.stopAnimation();
                throw new ScriptingError("connection_lost", "The connection to the backend was lost");
            }
            if (!isStarted) {
                throw new ScriptingError("request_failed", "The backend did not start the animation");
            }
        } finally {
            dispose?.();
        }
        return this.state;
    };

    stop = () => this.appStore.animatorStore.stopAnimation();

    /** Checks all settings and then sets them, so that settings that are not valid change nothing. */
    private apply(settings: AnimationSettings) {
        const {animatorStore, activeFrame, backendService, channelMapStore, isLoadingWorkspace} = this.appStore;
        if (isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        if (animatorStore.isAnimationActive) {
            throw new ScriptingError("animation_running", "An animation already plays. Stop it first");
        }
        if (channelMapStore.isChannelMapEnabled) {
            throw new ScriptingError("nothing_to_animate", "The channel map cannot be animated. Turn it off first");
        }
        if (backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
            throw new ScriptingError("connection_lost", "CARTA is not connected to the backend");
        }
        const {range, frameRate, step} = settings;
        const mode = settings.mode === undefined ? animatorStore.animationMode : valueOf(MODES, settings.mode, "mode");
        const playMode = settings.playMode === undefined ? animatorStore.playMode : valueOf(PLAY_MODES, settings.playMode, "play mode");
        if (frameRate !== undefined) {
            checkInteger(frameRate, animatorStore.minFrameRate, animatorStore.maxFrameRate, "frame rate");
        }
        if (step !== undefined) {
            checkInteger(step, animatorStore.minStep, animatorStore.maxStep, "step");
        }
        if (!activeFrame || !animatorStore.canAnimate(mode)) {
            throw new ScriptingError("nothing_to_animate", activeFrame ? `There is only one ${nameOf(MODES, mode) ?? "image"} to show` : "No image is open");
        }
        if (range !== undefined) {
            if (mode !== AnimationMode.CHANNEL) {
                throw invalid("Only the channel mode has a range");
            }
            const last = activeFrame.frameInfo.fileInfoExtended.depth - 1;
            checkInteger(range?.min, 0, last, "min of the range");
            checkInteger(range?.max, 0, last, "max of the range");
            if (range.min >= range.max) {
                throw invalid("The min of the range must be below its max");
            }
        }
        runInAction(() => {
            animatorStore.setAnimationMode(mode);
            animatorStore.setPlayMode(playMode);
            if (frameRate !== undefined) {
                animatorStore.setFrameRate(frameRate);
            }
            if (step !== undefined) {
                animatorStore.setStep(step);
            }
            if (range !== undefined) {
                activeFrame.setAnimationRange([range.min, range.max]);
            }
        });
    }
}
