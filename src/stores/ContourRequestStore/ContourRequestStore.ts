import {CARTA} from "carta-protobuf";
import {throttle} from "lodash";

import {AppStore, type FrameStore} from "stores";
import {transformChannelToFrame} from "utilities";

const CONTOUR_REQUEST_TIMEOUT = 10_000;

interface ContourRequest {
    frame: FrameStore;
    parameters: CARTA.SetContourParameters.$Properties;
    channel: number;
    generation: number;
    /** The Stokes and settings that the contours are requested with. */
    key: string;
}

/** What a channel of a file holds, or is loading: contours for these Stokes and settings, or a failed request for them. */
interface ChannelState {
    key: string;
    failed: boolean;
}

interface ActiveContourRequest extends ContourRequest {
    requestId: number;
}

export class ContourRequestStore {
    private static staticInstance: ContourRequestStore;

    static get Instance() {
        if (!ContourRequestStore.staticInstance) {
            ContourRequestStore.staticInstance = new ContourRequestStore();
        }
        return ContourRequestStore.staticInstance;
    }

    private readonly requestQueues = new Map<number, ContourRequest[]>();
    private readonly activeRequests = new Map<number, ActiveContourRequest>();
    private readonly requestGenerations = new Map<number, number>();
    private readonly channelMapRequestIds = new Set<number>();
    private readonly requestTimeouts = new Map<number, ReturnType<typeof setTimeout>>();
    /** The state of each channel, by file ID and channel. */
    private readonly channelStates = new Map<number, Map<number, ChannelState>>();
    /** The files whose contours were requested in channel map mode. */
    private readonly channelMapFileIds = new Set<number>();
    private nextGeneration = 0;

    private constructor() {
        AppStore.Instance.backendService.channelMapFlowControlStream.subscribe(({eventId, flowControl}) => this.handleFlowControl(eventId, flowControl));
    }

    private getVisibleContourFrames(baseFrame: FrameStore): FrameStore[] {
        return AppStore.Instance.contourFrames.get(baseFrame) ?? [];
    }

    private buildContourParameters(frame: FrameStore): CARTA.SetContourParameters.$Properties {
        const preferenceStore = AppStore.Instance.preferenceStore;
        return {
            fileId: frame.frameInfo.fileId,
            referenceFileId: frame.frameInfo.fileId,
            smoothingMode: frame.contourConfig.smoothingMode,
            smoothingFactor: frame.contourConfig.smoothingFactor,
            levels: frame.contourConfig.levels,
            imageBounds: {
                xMin: 0,
                xMax: frame.frameInfo.fileInfoExtended.width,
                yMin: 0,
                yMax: frame.frameInfo.fileInfoExtended.height
            },
            decimationFactor: preferenceStore.contourDecimation,
            compressionLevel: preferenceStore.contourCompressionLevel,
            contourChunkSize: preferenceStore.contourChunkSize
        };
    }

    /** Identifies the Stokes and settings of a channel's contours. Contours with another key are out of date. */
    private contourKey(frame: FrameStore): string {
        const preferenceStore = AppStore.Instance.preferenceStore;
        const config = frame.contourConfig;
        return [frame.requiredStokes, config.smoothingMode, config.smoothingFactor, config.levels.join(","), preferenceStore.contourDecimation, preferenceStore.contourCompressionLevel, preferenceStore.contourChunkSize].join(";");
    }

    private channelState(fileId: number, channel: number): ChannelState | undefined {
        return this.channelStates.get(fileId)?.get(channel);
    }

    /** Whether the contours of a channel are for the current Stokes and settings of the image. */
    isChannelCurrent(frame: FrameStore, channel: number): boolean {
        return this.channelState(frame.frameInfo.fileId, channel)?.key === this.contourKey(frame);
    }

    /** The progress of a channel's contours for the current Stokes and settings. A failed channel counts as finished. */
    private channelProgress(frame: FrameStore, channel: number): number {
        const state = this.channelState(frame.frameInfo.fileId, channel);
        if (state?.key !== this.contourKey(frame)) {
            return 0;
        }
        if (state.failed) {
            return 1;
        }
        const levels = frame.contourConfig.levels;
        if (!levels.length) {
            return 1;
        }
        return levels.reduce((total, level) => total + (frame.contourStores.get(level)?.progress[channel] ?? 0), 0) / levels.length;
    }

    /** Whether a file's contours are shown in the channel map. */
    isChannelMapContourFile(fileId: number): boolean {
        const channelMapStore = AppStore.Instance.channelMapStore;
        const displayedFrame = channelMapStore?.isChannelMapEnabled ? channelMapStore.displayedFrame : null;
        return !!displayedFrame && this.getVisibleContourFrames(displayedFrame).some(frame => frame.frameInfo.fileId === fileId);
    }

    private channelsForFrame(baseFrame: FrameStore, contourFrame: FrameStore, channels: number[]): number[] {
        const frameChannels = channels.map(channel => transformChannelToFrame(baseFrame, contourFrame, channel, AppStore.Instance.spectralMatchingType));
        return [...new Set(frameChannels.filter(channel => Number.isInteger(channel) && channel >= 0 && channel < contourFrame.numChannels))];
    }

    throttledRequestContours = throttle((frame: FrameStore) => this.requestContours(frame), 100);

    /** Stops the requests of a file, or of all files. The contours already received are kept. */
    reset(fileId?: number) {
        const fileIds = fileId === undefined ? new Set([...this.requestQueues.keys(), ...this.activeRequests.keys(), ...this.requestGenerations.keys()]) : [fileId];
        for (const id of fileIds) {
            const activeRequest = this.activeRequests.get(id);
            if (activeRequest) {
                // Late data of the request stays rejected, because its ID is still a channel map request.
                this.clearRequestTimeout(activeRequest.requestId);
            }
            this.requestQueues.delete(id);
            this.activeRequests.delete(id);
            this.requestGenerations.delete(id);
        }
    }

    /** Forgets the contours of a file, or of all files, so that they are requested again. */
    forget(fileId?: number) {
        this.reset(fileId);
        if (fileId === undefined) {
            this.channelStates.clear();
            this.channelMapFileIds.clear();
        } else {
            this.channelStates.delete(fileId);
            this.channelMapFileIds.delete(fileId);
        }
    }

    /**
     * Stops the channel map requests and asks once for the contours of the current channel of each image that had
     * channel map contours. The backend answers that request even when the settings have not changed.
     */
    leaveChannelMap() {
        const fileIds = [...this.channelMapFileIds];
        this.forget();
        for (const fileId of fileIds) {
            const frame = AppStore.Instance.getFrame(fileId);
            if (frame?.contourConfig.isEnabled && frame.contourConfig.levels.length) {
                frame.applyContours();
            }
        }
    }

    /** Requests the channel map contours that are missing after the session has resumed. */
    resumeChannelMap() {
        const channelMapStore = AppStore.Instance.channelMapStore;
        const displayedFrame = channelMapStore.isChannelMapEnabled ? channelMapStore.displayedFrame : null;
        if (displayedFrame) {
            this.requestContours(displayedFrame);
        }
    }

    /**
     * Requests the channel map contours that are missing or out of date. Outside the channel map, the backend sends
     * the contours of the current channel by itself, so nothing is requested.
     */
    requestContours(baseFrame: FrameStore) {
        if (!AppStore.Instance.channelMapStore.isChannelMapEnabled) {
            return;
        }
        const contourFrames = this.getVisibleContourFrames(baseFrame).filter(frame => frame.contourConfig.isEnabled && frame.contourConfig.levels.length);

        const desiredFileIds = new Set(contourFrames.map(frame => frame.frameInfo.fileId));
        const trackedFileIds = new Set([...this.requestQueues.keys(), ...this.activeRequests.keys(), ...this.requestGenerations.keys()]);
        for (const fileId of trackedFileIds) {
            if (!desiredFileIds.has(fileId)) {
                this.reset(fileId);
            }
        }

        const generation = ++this.nextGeneration;
        for (const frame of contourFrames) {
            const fileId = frame.frameInfo.fileId;
            const key = this.contourKey(frame);
            const baseParameters = this.buildContourParameters(frame);
            const channels = this.channelsForFrame(baseFrame, frame, AppStore.Instance.channelMapStore.channelArray);
            this.channelMapFileIds.add(fileId);
            this.requestGenerations.set(fileId, generation);
            frame.contourStores.forEach(store => store.cleanupChannelsOutsideRange(channels));

            let states = this.channelStates.get(fileId);
            if (!states) {
                states = new Map();
                this.channelStates.set(fileId, states);
            }
            for (const channel of states.keys()) {
                if (!channels.includes(channel)) {
                    states.delete(channel);
                }
            }

            const activeRequest = this.activeRequests.get(fileId);
            const pendingChannels = channels.filter(channel => {
                if (activeRequest?.channel === channel && activeRequest.key === key) {
                    // The channel is loading with the current settings: keep its request.
                    activeRequest.generation = generation;
                    return false;
                }
                return this.channelProgress(frame, channel) < 1;
            });
            for (const channel of pendingChannels) {
                // Remove contours of other settings, or of a request that was stopped, before loading the channel again.
                frame.contourStores.forEach(store => store.clearData(channel));
                states.set(channel, {key, failed: false});
            }

            const requests = pendingChannels.map(channel => ({
                frame,
                channel,
                generation,
                key,
                parameters: {...baseParameters, channelMapTarget: {channel, stokes: frame.requiredStokes}}
            }));
            const activeChannelIndex = requests.findIndex(request => request.channel === frame.requiredChannel);
            if (activeChannelIndex > 0) {
                requests.unshift(requests.splice(activeChannelIndex, 1)[0]);
            }
            this.requestQueues.set(fileId, requests);
            if (!this.activeRequests.has(fileId)) {
                this.sendNext(fileId);
            }
        }
    }

    private sendNext(fileId: number) {
        if (AppStore.Instance.tileService.hasPendingChannelMapRequests()) {
            return;
        }
        const request = this.requestQueues.get(fileId)?.shift();
        if (!request) {
            this.requestQueues.delete(fileId);
            return;
        }
        const requestId = AppStore.Instance.backendService.setContourParameters(request.parameters);
        if (requestId === null) {
            this.requestQueues.delete(fileId);
            return;
        }
        this.activeRequests.set(fileId, {...request, requestId});
        this.channelMapRequestIds.add(requestId);
        this.startRequestTimeout(fileId, requestId);
    }

    private resumeQueuedRequests() {
        if (AppStore.Instance.tileService.hasPendingChannelMapRequests()) {
            return;
        }
        this.requestQueues.forEach((_requests, fileId) => {
            if (!this.activeRequests.has(fileId)) {
                this.sendNext(fileId);
            }
        });
    }

    private handleFlowControl(eventId: number, flowControl: CARTA.ChannelMapFlowControl.$Properties) {
        const fileId = flowControl.fileId;
        if (fileId === null || fileId === undefined) {
            return;
        }
        const activeRequest = this.activeRequests.get(fileId);
        if (!activeRequest || activeRequest.requestId !== eventId) {
            if (this.channelMapRequestIds.delete(eventId)) {
                this.clearRequestTimeout(eventId);
            }
            this.resumeQueuedRequests();
            return;
        }
        if (activeRequest.channel !== flowControl.completedChannel) {
            console.warn(`Contour completion mismatch for request ${eventId}: expected channel ${activeRequest.channel}, received ${flowControl.completedChannel}`);
            return;
        }
        this.channelMapRequestIds.delete(eventId);
        this.clearRequestTimeout(eventId);
        this.activeRequests.delete(fileId);
        if (flowControl.status !== CARTA.ChannelMapFlowControl.Status.COMPLETED) {
            console.warn(flowControl.message || `Contour request ${eventId} was not completed`);
            this.markFailed(activeRequest);
        }
        this.sendNext(fileId);
    }

    /** Counts a channel whose request failed as finished, so that the loading can end. The next settings change asks again. */
    private markFailed(request: ContourRequest) {
        const state = this.channelState(request.frame.frameInfo.fileId, request.channel);
        if (state?.key === request.key) {
            state.failed = true;
        }
    }

    acceptsContourData(eventId: number, data: CARTA.ContourImageData.$Properties): boolean {
        const fileId = data.fileId;
        if (fileId == null) {
            return false;
        }
        if (!this.channelMapRequestIds.has(eventId)) {
            // An ordinary request, or contours that the backend sends by itself: keep them unless the image is in the channel map.
            return !this.isChannelMapContourFile(fileId);
        }
        const activeRequest = this.activeRequests.get(fileId);
        const isAccepted =
            AppStore.Instance.channelMapStore.isChannelMapEnabled &&
            activeRequest?.requestId === eventId &&
            activeRequest.generation === this.requestGenerations.get(fileId) &&
            activeRequest.channel === data.channel &&
            activeRequest.parameters.channelMapTarget?.stokes === data.stokes;
        if (isAccepted) {
            // A large image can take longer than the timeout for a channel, but each chunk shows that it is still loading.
            this.clearRequestTimeout(eventId);
            this.startRequestTimeout(fileId, eventId);
        }
        return isAccepted;
    }

    private startRequestTimeout(fileId: number, requestId: number) {
        const timeout = setTimeout(() => {
            this.requestTimeouts.delete(requestId);
            const activeRequest = this.activeRequests.get(fileId);
            if (activeRequest?.requestId === requestId) {
                console.warn(`Contour request ${requestId} timed out for file ${fileId}`);
                this.activeRequests.delete(fileId);
                this.markFailed(activeRequest);
                this.sendNext(fileId);
            }
        }, CONTOUR_REQUEST_TIMEOUT);
        this.requestTimeouts.set(requestId, timeout);
    }

    private clearRequestTimeout(requestId: number) {
        const timeout = this.requestTimeouts.get(requestId);
        if (timeout !== undefined) {
            clearTimeout(timeout);
            this.requestTimeouts.delete(requestId);
        }
    }

    getContourProgress(baseFrame: FrameStore): number {
        if (!AppStore.Instance.channelMapStore.isChannelMapEnabled) {
            return baseFrame.contourProgress;
        }
        const contourFrames = this.getVisibleContourFrames(baseFrame).filter(frame => frame.contourConfig.isEnabled && frame.contourConfig.levels.length);
        if (!contourFrames.length) {
            return -1;
        }

        let total = 0;
        let count = 0;
        for (const frame of contourFrames) {
            for (const channel of this.channelsForFrame(baseFrame, frame, AppStore.Instance.channelMapStore.channelArray)) {
                total += this.channelProgress(frame, channel);
                count++;
            }
        }
        return count ? total / count : -1;
    }

    areContoursComplete(baseFrame: FrameStore): boolean {
        const progress = this.getContourProgress(baseFrame);
        return progress < 0 || progress >= 1;
    }
}
