import {runInAction} from "mobx";

import {type AppStore} from "stores";

import {imageOf} from "./ImageSettings";
import {ScriptingError} from "./ScriptingJob";

/** A time of the time series */
export interface TimeSeriesStep {
    fileId: number;
    /** The place on the time axis of the image, from 0. Null for an image without one. */
    timeIndex: number | null;
    /** The time as MJD in UTC */
    mjdUtc: number;
}

export interface TimeSeriesState {
    /** The images, sorted by their first time */
    fileIds: number[];
    /** The times of all images, in the order in which they are played */
    steps: TimeSeriesStep[];
}

export function getTimeSeries({timeSeriesStore}: AppStore): TimeSeriesState {
    const steps = timeSeriesStore.seriesElements.map(({frame, timeIndex, mjdUtc}) => ({fileId: frame.frameInfo.fileId, timeIndex: timeIndex ?? null, mjdUtc}));
    return {fileIds: Array.from(new Set(steps.map(({fileId}) => fileId))), steps};
}

/**
 * Makes these images the time series, in place of the present one. An empty list ends it. The order of the images does not matter.
 *
 * @throws A `ScriptingError` when an image is not open or has no time, while a workspace loads, or while an animation plays. Then nothing
 *         has changed.
 */
export function setTimeSeries(appStore: AppStore, fileIds: number[]): TimeSeriesState {
    const {animatorStore, timeSeriesStore} = appStore;
    if (!Array.isArray(fileIds)) {
        throw new ScriptingError("invalid_settings", "Give the images as a list of file IDs", "fileIds");
    }
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    if (animatorStore.isAnimationActive) {
        throw new ScriptingError("animation_running", "An animation is playing. Stop it first");
    }
    const frames = fileIds.map(fileId => imageOf(appStore, fileId));
    for (const frame of frames) {
        if (!timeSeriesStore.canBeMember(frame)) {
            const problem = timeSeriesStore.memberProblemOf(frame) ?? "A preview cannot be in a time series";
            throw new ScriptingError("invalid_settings", `${frame.filename} cannot be in a time series. ${problem}`, "fileIds");
        }
    }
    runInAction(() => {
        timeSeriesStore.setMembers(
            timeSeriesStore.members.filter(frame => !frames.includes(frame)),
            false
        );
        timeSeriesStore.setMembers(frames, true);
    });
    return getTimeSeries(appStore);
}
