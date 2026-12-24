import {type Mock, rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {ContourRequestStore} from "./ContourRequestStore";

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            backendService: {
                channelMapFlowControlStream: {subscribe: rs.fn()},
                setContourParameters: rs.fn()
            },
            channelMapStore: {
                channelArray: [1, 3, 5],
                displayedFrame: null,
                isChannelMapEnabled: true
            },
            contourFrames: new Map(),
            getFrame: rs.fn(),
            preferenceStore: {
                contourChunkSize: 100,
                contourCompressionLevel: 1,
                contourDecimation: 4
            },
            spectralMatchingType: 0,
            tileService: {
                hasPendingChannelMapRequests: rs.fn(() => false)
            }
        }
    }
}));

rs.mock("utilities", () => ({
    transformChannelToFrame: rs.fn((_base, _target, channel) => channel)
}));

describe("ContourRequestStore", () => {
    const appStore = rs.requireMock("stores").AppStore.Instance;
    const mockTransformChannelToFrame = rs.requireMock("utilities").transformChannelToFrame as Mock;
    const mockSubscribe = appStore.backendService.channelMapFlowControlStream.subscribe as Mock;
    const mockSetContourParameters = appStore.backendService.setContourParameters as Mock;
    const mockHasPendingChannelMapRequests = appStore.tileService.hasPendingChannelMapRequests as Mock;
    let store: ContourRequestStore;
    let onFlowControl: (event: unknown) => void;
    let firstRequestId = 31;
    const frame = {
        applyContours: rs.fn(),
        contourConfig: {isEnabled: true, levels: [1], smoothingFactor: 1, smoothingMode: 0},
        contourStores: new Map(),
        frameInfo: {fileId: 7, fileInfoExtended: {depth: 8, height: 10, width: 10}},
        numChannels: 8,
        requiredChannel: 3,
        requiredStokes: 1,
        spectralReference: null
    };

    beforeAll(() => {
        store = ContourRequestStore.Instance;
        onFlowControl = mockSubscribe.mock.calls[0][0];
    });

    beforeEach(() => {
        firstRequestId += 10;
        store.reset();
        rs.clearAllMocks();
        mockSetContourParameters.mockReset();
        mockTransformChannelToFrame.mockReset();
        mockHasPendingChannelMapRequests.mockReturnValue(false);
        mockTransformChannelToFrame.mockImplementation((_base, _target, channel) => channel);
        mockSetContourParameters
            .mockReturnValueOnce(firstRequestId)
            .mockReturnValueOnce(firstRequestId + 1)
            .mockReturnValueOnce(firstRequestId + 2);
        store.forget();
        appStore.contourFrames = new Map([[frame, [frame]]]);
        appStore.channelMapStore.channelArray = [1, 3, 5];
        appStore.channelMapStore.displayedFrame = frame;
        appStore.channelMapStore.isChannelMapEnabled = true;
        frame.requiredChannel = 3;
        frame.requiredStokes = 1;
        frame.contourStores = new Map([[1, contourStore()]]);
    });

    /** A contour store of one level, with the progress of each channel. */
    function contourStore() {
        const progress: {[channel: number]: number} = {};
        return {
            progress,
            cleanupChannelsOutsideRange: rs.fn(),
            clearData: rs.fn((channel?: number) => {
                for (const key of Object.keys(progress)) {
                    if (channel === undefined || Number(key) === channel) {
                        delete progress[Number(key)];
                    }
                }
            })
        };
    }

    /** Answers the active request of the frame: its contours arrive in full, then its flow control. */
    function complete(requestId: number, channel: number, status = CARTA.ChannelMapFlowControl.Status.COMPLETED) {
        if (status === CARTA.ChannelMapFlowControl.Status.COMPLETED) {
            expect(store.acceptsContourData(requestId, {fileId: 7, channel, stokes: frame.requiredStokes})).toBe(true);
            frame.contourStores.get(1).progress[channel] = 1;
        }
        onFlowControl({eventId: requestId, flowControl: {fileId: 7, completedChannel: channel, status}});
    }

    test("requests sparse channel-map contours one channel at a time", () => {
        store.requestContours(frame as any);

        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 3, stokes: 1}}));

        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 7, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(2);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 1, stokes: 1}}));

        onFlowControl({eventId: firstRequestId + 1, flowControl: {fileId: 7, completedChannel: 1, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(3);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 5, stokes: 1}}));
        expect(mockSetContourParameters.mock.calls.every(([parameters]) => !("channelRange" in parameters))).toBe(true);
        onFlowControl({eventId: firstRequestId + 2, flowControl: {fileId: 7, completedChannel: 5, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
    });

    test("requests every displayed channel for a spatially matched contour frame", () => {
        const spatialFrame = {
            ...frame,
            frameInfo: {fileId: 8, fileInfoExtended: {depth: 8, height: 10, width: 10}},
            requiredChannel: 2
        };
        appStore.contourFrames = new Map([[frame, [spatialFrame]]]);

        store.requestContours(frame as any);

        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({fileId: 8, channelMapTarget: {channel: 1, stokes: 1}}));

        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 8, completedChannel: 1, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({fileId: 8, channelMapTarget: {channel: 3, stokes: 1}}));

        onFlowControl({eventId: firstRequestId + 1, flowControl: {fileId: 8, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({fileId: 8, channelMapTarget: {channel: 5, stokes: 1}}));
        onFlowControl({eventId: firstRequestId + 2, flowControl: {fileId: 8, completedChannel: 5, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
    });

    test("waits for channel-map raster requests before generating contours", () => {
        const delayedFrame = {
            ...frame,
            frameInfo: {fileId: 9, fileInfoExtended: {depth: 8, height: 10, width: 10}}
        };
        appStore.contourFrames = new Map([[frame, [delayedFrame]]]);
        mockHasPendingChannelMapRequests.mockReturnValue(true);

        store.requestContours(frame as any);
        expect(mockSetContourParameters).not.toHaveBeenCalled();

        mockHasPendingChannelMapRequests.mockReturnValue(false);
        onFlowControl({eventId: 90, flowControl: {fileId: 99, completedChannel: 1, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({fileId: 9, channelMapTarget: {channel: 3, stokes: 1}}));

        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 9, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        onFlowControl({eventId: firstRequestId + 1, flowControl: {fileId: 9, completedChannel: 1, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        onFlowControl({eventId: firstRequestId + 2, flowControl: {fileId: 9, completedChannel: 5, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
    });

    test("ignores stale channels while channel-map mode is active", () => {
        store.requestContours(frame as any);

        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 3, stokes: 1})).toBe(true);
        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 2, stokes: 1})).toBe(false);
        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 3, stokes: 0})).toBe(false);
        expect(store.acceptsContourData(999, {fileId: 7, channel: 3, stokes: 1})).toBe(false);
    });

    test("requests one selected channel for a spatial-only matched frame", () => {
        const spatialFrame = {
            ...frame,
            frameInfo: {fileId: 8, fileInfoExtended: {depth: 8, height: 10, width: 10}},
            requiredChannel: 6
        };
        appStore.contourFrames = new Map([[frame, [spatialFrame]]]);
        mockTransformChannelToFrame.mockImplementation((_base, target) => target.requiredChannel);

        store.requestContours(frame as any);

        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
        expect(mockSetContourParameters).toHaveBeenCalledWith(expect.objectContaining({fileId: 8, channelMapTarget: {channel: 6, stokes: 1}}));
    });

    test("rejects an active response after its request generation is superseded", () => {
        store.requestContours(frame as any);
        appStore.channelMapStore.channelArray = [2, 4, 6];

        store.requestContours(frame as any);

        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 3, stokes: 1})).toBe(false);
        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 7, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(2);
        expect(store.acceptsContourData(firstRequestId + 1, {fileId: 7, channel: 2, stokes: 1})).toBe(true);
    });

    test("resets obsolete requests and rejects their late data outside channel-map mode", () => {
        store.requestContours(frame as any);

        store.reset(7);
        appStore.channelMapStore.isChannelMapEnabled = false;

        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 3, stokes: 1})).toBe(false);
        expect(store.acceptsContourData(99, {fileId: 7, channel: 3, stokes: 1})).toBe(true);
        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 7, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
    });

    test("prunes requests for contours that are no longer visible", () => {
        store.requestContours(frame as any);
        appStore.contourFrames = new Map([[frame, []]]);

        store.requestContours(frame as any);
        onFlowControl({eventId: firstRequestId, flowControl: {fileId: 7, completedChannel: 3, status: CARTA.ChannelMapFlowControl.Status.COMPLETED}});

        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);
    });

    test("continues with the next channel after a rejected request, and counts the rejected channel as finished", () => {
        const warn = rs.spyOn(console, "warn").mockImplementation(() => undefined);
        store.requestContours(frame as any);

        complete(firstRequestId, 3, CARTA.ChannelMapFlowControl.Status.REJECTED);
        expect(mockSetContourParameters).toHaveBeenCalledTimes(2);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 1, stokes: 1}}));
        complete(firstRequestId + 1, 1);
        complete(firstRequestId + 2, 5);

        expect(store.getContourProgress(frame as any)).toBe(1);
        expect(store.areContoursComplete(frame as any)).toBe(true);
        warn.mockRestore();
    });

    test("restarts the timeout on each chunk, and continues with the next channel after a timeout", () => {
        const warn = rs.spyOn(console, "warn").mockImplementation(() => undefined);
        rs.useFakeTimers();
        store.requestContours(frame as any);

        rs.advanceTimersByTime(6_000);
        expect(store.acceptsContourData(firstRequestId, {fileId: 7, channel: 3, stokes: 1})).toBe(true);
        rs.advanceTimersByTime(6_000);
        // The chunk 6 s ago restarted the timeout: the request still runs after 12 s.
        expect(mockSetContourParameters).toHaveBeenCalledTimes(1);

        rs.advanceTimersByTime(4_000);
        expect(mockSetContourParameters).toHaveBeenCalledTimes(2);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 1, stokes: 1}}));
        rs.useRealTimers();
        warn.mockRestore();
    });

    test("requests nothing outside the channel map, where the backend sends the contours of the current channel", () => {
        appStore.channelMapStore.isChannelMapEnabled = false;

        store.requestContours(frame as any);

        expect(mockSetContourParameters).not.toHaveBeenCalled();
    });

    test("asks once for the contours of the current channel when the channel map is turned off", () => {
        store.requestContours(frame as any);
        appStore.channelMapStore.isChannelMapEnabled = false;
        appStore.getFrame.mockImplementation((fileId: number) => (fileId === 7 ? frame : undefined));

        store.leaveChannelMap();
        store.leaveChannelMap();

        expect(frame.applyContours).toHaveBeenCalledTimes(1);
        expect(store.acceptsContourData(500, {fileId: 7, channel: 3, stokes: 1})).toBe(true);
    });

    test("does not request again the channels that are loaded, such as after a click on a panel", () => {
        store.requestContours(frame as any);
        complete(firstRequestId, 3);
        complete(firstRequestId + 1, 1);
        complete(firstRequestId + 2, 5);
        frame.contourStores.get(1).clearData.mockClear();

        frame.requiredChannel = 5;
        store.requestContours(frame as any);

        expect(mockSetContourParameters).toHaveBeenCalledTimes(3);
        expect(frame.contourStores.get(1).clearData).not.toHaveBeenCalled();
        expect(store.getContourProgress(frame as any)).toBe(1);
    });

    test("does not count or draw the contours of the previous Stokes, and requests the channels again", () => {
        store.requestContours(frame as any);
        complete(firstRequestId, 3);
        complete(firstRequestId + 1, 1);
        complete(firstRequestId + 2, 5);
        mockSetContourParameters.mockReturnValueOnce(firstRequestId + 3);

        frame.requiredStokes = 2;

        expect(store.getContourProgress(frame as any)).toBe(0);
        expect(store.isChannelCurrent(frame as any, 3)).toBe(false);
        store.requestContours(frame as any);
        expect(frame.contourStores.get(1).progress).toEqual({});
        expect(mockSetContourParameters).toHaveBeenCalledTimes(4);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 3, stokes: 2}}));
    });

    test("keeps the loaded contours after a change of a contour preference, and uses it for the next request", () => {
        const preferences = appStore.preferenceStore;
        const previousPreferences = {...preferences};
        store.requestContours(frame as any);
        complete(firstRequestId, 3);
        complete(firstRequestId + 1, 1);
        complete(firstRequestId + 2, 5);

        try {
            Object.assign(preferences, {contourChunkSize: 200, contourCompressionLevel: 2, contourDecimation: 8});

            expect(store.getContourProgress(frame as any)).toBe(1);
            expect(store.isChannelCurrent(frame as any, 3)).toBe(true);

            appStore.channelMapStore.channelArray = [3, 5, 7];
            store.requestContours(frame as any);
            expect(mockSetContourParameters).toHaveBeenCalledTimes(4);
            expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 7, stokes: 1}, contourChunkSize: 200, compressionLevel: 2, decimationFactor: 8}));
        } finally {
            Object.assign(preferences, previousPreferences);
        }
    });

    test("keeps the contours of an image outside the channel map", () => {
        store.requestContours(frame as any);

        // Contours that the backend sends by itself, after the channel of a hidden image has changed.
        expect(store.acceptsContourData(500, {fileId: 9, channel: 2, stokes: 0})).toBe(true);
        expect(store.acceptsContourData(500, {fileId: 7, channel: 2, stokes: 1})).toBe(false);
        expect(store.isChannelMapContourFile(9)).toBe(false);
        expect(store.isChannelMapContourFile(7)).toBe(true);
    });

    test("keeps the loaded channels after a reset, such as when the session resumes, and requests only the stopped one", () => {
        store.requestContours(frame as any);
        complete(firstRequestId, 3);
        frame.contourStores.get(1).progress[1] = 0.5;

        store.reset();
        store.resumeChannelMap();

        expect(mockSetContourParameters).toHaveBeenCalledTimes(3);
        expect(mockSetContourParameters).toHaveBeenLastCalledWith(expect.objectContaining({channelMapTarget: {channel: 1, stokes: 1}}));
        expect(frame.contourStores.get(1).progress[1]).toBeUndefined();
    });
});
