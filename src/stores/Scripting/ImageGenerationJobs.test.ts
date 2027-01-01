import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ConnectionStatus, Polarizations, RegionId, SpectralSystem, SpectralType, SpectralUnit} from "enums";
import {type AppStore, channelRangeOf, type ImageGenerationResult, ScriptingStore} from "stores";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {ImageRequestCancelledError, type ImageRequestOptions, type MomentImageRequest, PV_DEFAULT_WIDTH, type PvImageRequest} from "stores/ImageGeneration/ImageGenerationRequests";
import {PreferenceStore} from "stores/PreferenceStore/PreferenceStore";

/** A promise that the test settles by hand. */
function deferred<T>() {
    let resolve: (value: T) => void = () => {};
    let reject: (reason: unknown) => void = () => {};
    const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return {promise, resolve, reject};
}

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

const CLOSED_REGION = 5;
const LINE_REGION = 6;

function createSession() {
    const regions = observable.map<number, {regionType: CARTA.RegionType; isClosedRegion: boolean; rotation: number; controlPoints: {x: number; y: number}[]}>(
        [
            [
                CLOSED_REGION,
                {
                    regionType: CARTA.RegionType.RECTANGLE,
                    isClosedRegion: true,
                    rotation: 0,
                    controlPoints: [
                        {x: 50, y: 50},
                        {x: 10, y: 10}
                    ]
                }
            ],
            [
                LINE_REGION,
                {
                    regionType: CARTA.RegionType.LINE,
                    isClosedRegion: false,
                    rotation: 0,
                    controlPoints: [
                        {x: 10, y: 10},
                        {x: 90, y: 90}
                    ]
                }
            ]
        ],
        {deep: false}
    );
    const frame = withPlanes(
        observable(
            {
                frameInfo: {fileId: 1, fileInfoExtended: {width: 100, height: 100, stokes: 2}},
                numChannels: 10,
                hasStokes: true,
                polarizations: [Polarizations.I, Polarizations.Q],
                requiredPolarization: Polarizations.I,
                isRequestingMoments: false,
                isRequestingPV: false,
                requestingMomentsProgress: 0,
                requestingPVProgress: 0,
                isSpectralAxisNonlinear: false,
                restFreqStore: undefined,
                spectralType: SpectralType.FREQ,
                spectralUnit: SpectralUnit.GHZ,
                spectralSystem: SpectralSystem.LSRK,
                spectralCoordsSupported: new Map([
                    ["Frequency (GHz)", {type: SpectralType.FREQ, unit: SpectralUnit.GHZ}],
                    ["Radio velocity (km/s)", {type: SpectralType.VRAD, unit: SpectralUnit.KMS}]
                ]),
                spectralSystemsSupported: [SpectralSystem.LSRK, SpectralSystem.BARY],
                getRegion: (regionId: number) => regions.get(regionId),
                findChannelPositionInCoordinate: rs.fn((value: number, _type?: unknown, _unit?: unknown, _system?: unknown): number | undefined => value),
                resetMomentRequestState: rs.fn(),
                setIsRequestingMoments: rs.fn(),
                resetPvRequestState: rs.fn(),
                setIsRequestingPV: rs.fn(),
                setIsRequestPVCancelling: rs.fn()
            },
            {
                getRegion: false,
                findChannelPositionInCoordinate: false,
                resetMomentRequestState: false,
                setIsRequestingMoments: false,
                resetPvRequestState: false,
                setIsRequestingPV: false,
                setIsRequestPVCancelling: false,
                spectralCoordsSupported: false,
                spectralSystemsSupported: false
            }
        ),
        {channel: 4}
    );
    const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, isAnimationActive: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
    const moments = deferred<unknown[]>();
    const pv = deferred<unknown>();
    const appStore = {
        get frames() {
            return state.frames;
        },
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        isImageAvailable: () => true,
        animatorStore: {
            get isAnimationActive() {
                return state.isAnimationActive;
            }
        },
        backendService: {
            get connectionStatus() {
                return state.connectionStatus;
            }
        },
        requestMoment: rs.fn((_message: MomentImageRequest, _frame: unknown, _options: ImageRequestOptions) => moments.promise),
        requestPV: rs.fn((_message: PvImageRequest, _frame: unknown, _shouldKeep: boolean, _options: ImageRequestOptions) => pv.promise),
        cancelRequestingMoment: rs.fn(),
        cancelRequestingPV: rs.fn(),
        endFileLoading: rs.fn()
    };
    const store = new ScriptingStore(appStore as unknown as AppStore);
    const madeImage = (fileId: number, moment?: CARTA.Moment) => ({frameInfo: {fileId}, generation: {moment}});
    return {store, appStore, state, frame, regions, moments, pv, madeImage};
}

/** The state of a job together with its result. */
function imagesOf(store: ScriptingStore, jobId: number) {
    const state = store.getJob(jobId);
    return {...(state.result as ImageGenerationResult), ...state};
}

describe("ImageGenerationJobs", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    describe("moment jobs", () => {
        test("make moment images over the whole image, and report the images by moment", async () => {
            const {store, appStore, frame, moments, madeImage} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, CARTA.Moment.MAX_OF_THE_SPECTRUM]})).id;
            await settle();

            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({id: jobId, kind: "moment", status: "running", images: []}));
            expect(frame.setIsRequestingMoments).toHaveBeenCalledWith(true);
            const [message, source, options] = appStore.requestMoment.mock.calls[0];
            expect(message).toEqual(
                expect.objectContaining({fileId: 1, regionId: RegionId.IMAGE, spectralRange: {min: 0, max: 9}, mask: CARTA.MomentMask.None, keep: false, moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, CARTA.Moment.MAX_OF_THE_SPECTRUM]})
            );
            expect(source).toBe(frame);
            expect(options.shouldThrow).toBe(true);

            runInAction(() => (frame.requestingMomentsProgress = 0.4));
            expect(store.getJob(jobId).progress).toBe(0.4);

            moments.resolve([madeImage(11, CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM), madeImage(12, CARTA.Moment.MAX_OF_THE_SPECTRUM)]);
            await settle();
            expect(imagesOf(store, jobId)).toEqual(
                expect.objectContaining({
                    status: "done",
                    progress: 1,
                    images: [
                        {fileId: 11, moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM},
                        {fileId: 12, moment: CARTA.Moment.MAX_OF_THE_SPECTRUM}
                    ]
                })
            );
        });

        test("keep no image of the session after they end, only the file IDs", async () => {
            const {store, frame, moments, pv, madeImage} = createSession();
            const momentJobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            const made = madeImage(11, CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM);
            moments.resolve([made]);
            const pvJobId = (await store.startPv(1, {regionId: LINE_REGION})).id;
            await settle();
            store.cancelJob(pvJobId);
            pv.reject(new ImageRequestCancelledError());
            await settle();

            const jobs = (store as unknown as {jobs: Map<number, object>}).jobs;
            for (const job of jobs.values()) {
                const held = Object.values(job).flatMap(value => (Array.isArray(value) ? value : [value]));
                expect(held).not.toContain(frame);
                expect(held).not.toContain(made);
            }
            expect(imagesOf(store, momentJobId)).toEqual(expect.objectContaining({status: "done", images: [{fileId: 11, moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM}], isImageBusy: false}));
            expect(imagesOf(store, pvJobId)).toEqual(expect.objectContaining({status: "cancelled", images: [], isImageBusy: false}));
        });

        test("need the pixel range of a mask, and make no job without it", () => {
            const {store, appStore} = createSession();
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], mask: CARTA.MomentMask.Include})).toThrow("Give the pixel range of the mask");
            expect(() => store.getJob(1)).toThrow("There is no job with the ID 1");
            expect(appStore.requestMoment).not.toHaveBeenCalled();
        });

        test("are refused while an animation plays, as in the GUI", () => {
            const {store, state} = createSession();
            runInAction(() => (state.isAnimationActive = true));
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).toThrow("Stop the animation first");
            expect(() => store.startPv(1, {regionId: LINE_REGION})).toThrow("Stop the animation first");
        });

        test("report the error of the backend", async () => {
            const {store, moments} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            moments.reject("Moment generation failed.");
            await settle();
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({status: "failed", error: "Moment generation failed", images: []}));
        });

        test("use the Stokes parameter of the script, and say which moments have no image", async () => {
            const {store, appStore, moments, madeImage} = createSession();
            const {id, settings} = await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, CARTA.Moment.MAX_OF_THE_SPECTRUM], stokes: "Q"});
            expect(settings).toMatchObject({stokes: "Q"});
            const options = appStore.requestMoment.mock.calls[0][2];
            expect(options.input.plane).toMatchObject({channel: 4, stokes: 1});
            options.onAnswer?.({
                outcome: {notes: ["The rest frequency is not known."]},
                images: [
                    {output: {moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM}, outcome: {}},
                    {output: {moment: CARTA.Moment.MAX_OF_THE_SPECTRUM}, outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "There is not enough memory."}}
                ]
            });
            moments.resolve([madeImage(11, CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM)]);
            await settle();
            const state = store.getJob(id);
            expect(state).toMatchObject({
                status: "done",
                result: {images: [{fileId: 11}], failedMoments: [{moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, error: "There is not enough memory.", code: "ERROR_OUT_OF_MEMORY"}]}
            });
            expect(state.notes).toEqual(["The rest frequency is not known.", expect.stringContaining("There is not enough memory.")]);
        });

        test("are cancelled by the script, and do not keep images that still come", async () => {
            const {store, appStore, moments} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();

            store.cancelJob(jobId);
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({status: "cancelled", isImageBusy: true}));
            expect(appStore.cancelRequestingMoment).toHaveBeenCalledWith(1);
            expect(appStore.requestMoment.mock.calls[0][2].isStillWanted?.()).toBe(false);

            moments.reject(new ImageRequestCancelledError());
            await settle();
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({status: "cancelled", isImageBusy: false}));
        });

        test("are cancelled when the user cancels the request in the GUI", async () => {
            const {store, moments} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            moments.reject(new ImageRequestCancelledError());
            await settle();
            expect(store.getJob(jobId)).toEqual(expect.objectContaining({status: "cancelled", error: null, code: "ERROR_CANCELLED"}));
        });

        test("fail when the image is closed or a workspace loads", async () => {
            const session = createSession();
            const closedJob = (await session.store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            runInAction(() => session.state.frames.splice(0, 1));
            expect(session.store.getJob(closedJob)).toEqual(expect.objectContaining({status: "failed", error: "the image was closed"}));

            const workspaceSession = createSession();
            const workspaceJob = (await workspaceSession.store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            runInAction(() => (workspaceSession.state.isLoadingWorkspace = true));
            expect(workspaceSession.store.getJob(workspaceJob)).toEqual(expect.objectContaining({status: "failed", error: "a workspace was loaded"}));
            expect(workspaceSession.appStore.cancelRequestingMoment).toHaveBeenCalledWith(1);
            expect(() => workspaceSession.store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).toThrow("A workspace is loading");
        });

        test("fail at once when the connection to the backend is lost, although the backend never answers", async () => {
            const {store, appStore, state, frame} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
            await settle();
            expect(store.getJob(jobId)).toEqual(expect.objectContaining({status: "failed", error: "the connection to the backend was lost"}));
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(2);
            // The file operations of the GUI work again.
            expect(appStore.endFileLoading).toHaveBeenCalledTimes(1);
        });

        test("clear the request state of the image when the connection is lost after a cancel that the backend never answers", async () => {
            const {store, appStore, state, frame} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            store.cancelJob(jobId);
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(1);

            expect(imagesOf(store, jobId).isImageBusy).toBe(true);
            runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({status: "cancelled", isImageBusy: false}));
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(2);
            expect(appStore.endFileLoading).toHaveBeenCalledTimes(1);
        });

        test("clear the request state of the image when the image closes before the backend answers", async () => {
            const {store, appStore, state, frame} = createSession();
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).id;
            await settle();
            runInAction(() => state.frames.splice(0, 1));
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({status: "failed", error: "the image was closed", isImageBusy: false}));
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(2);
            expect(appStore.endFileLoading).toHaveBeenCalledTimes(1);
        });

        test("stop watching the connection when the backend answers the request", async () => {
            const {store, appStore, state, frame, moments} = createSession();
            void store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]});
            moments.resolve([]);
            await settle();
            runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(1);
            expect(appStore.endFileLoading).not.toHaveBeenCalled();
        });

        test("are reported as running until they end", async () => {
            const {store} = createSession();
            expect(store.hasRunningImageJobs()).toBe(false);
            const jobId = (await store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], regionId: CLOSED_REGION})).id;
            expect(store.hasRunningImageJobs()).toBe(true);
            store.cancelJob(jobId);
            expect(store.hasRunningImageJobs()).toBe(false);
        });

        test("report the settings that they used, while they run, after a cancel and after they are done", async () => {
            const {store, moments, madeImage} = createSession();
            const given = [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM];
            const jobId = (await store.startMoments(1, {moments: given})).id;
            given.push(CARTA.Moment.MAX_OF_THE_SPECTRUM);
            const expected = {
                fileId: 1,
                regionId: RegionId.IMAGE,
                moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM],
                channelRange: {min: 0, max: 9},
                mask: CARTA.MomentMask.None,
                pixelRange: {min: 0, max: 0},
                stokes: "I",
                axisIndices: {},
                masks: [],
                shape: null,
                restFreq: null,
                keep: false
            };
            expect(store.getJob(jobId).settings).toEqual(expected);
            moments.resolve([madeImage(11, CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM)]);
            await settle();
            expect(store.getJob(jobId).status).toBe("done");
            expect(store.getJob(jobId).settings).toEqual(expected);

            const settings = {moments: [CARTA.Moment.MEAN_OF_THE_SPECTRUM], regionId: CLOSED_REGION, channels: {min: 7, max: 3}, mask: CARTA.MomentMask.Include, pixelRange: {min: 2, max: 0.5}, keep: false};
            const cancelledJob = (await store.startMoments(1, settings)).id;
            const expectedCancelled = {
                fileId: 1,
                regionId: CLOSED_REGION,
                moments: [CARTA.Moment.MEAN_OF_THE_SPECTRUM],
                channelRange: {min: 3, max: 7},
                mask: CARTA.MomentMask.Include,
                pixelRange: {min: 0.5, max: 2},
                stokes: "I",
                axisIndices: {},
                masks: [],
                shape: {
                    regionType: CARTA.RegionType.RECTANGLE,
                    controlPoints: [
                        {x: 50, y: 50},
                        {x: 10, y: 10}
                    ],
                    rotation: 0,
                    fileId: 1
                },
                restFreq: null,
                keep: false
            };
            expect(store.getJob(cancelledJob).settings).toEqual(expectedCancelled);
            store.cancelJob(cancelledJob);
            const state = store.getJob(cancelledJob);
            expect(state.status).toBe("cancelled");
            expect(state.settings).toEqual(expectedCancelled);
            expect(JSON.parse(JSON.stringify(state)).settings).toEqual(expectedCancelled);

            (state.settings as {moments: CARTA.Moment[]}).moments.push(CARTA.Moment.MAX_OF_THE_SPECTRUM);
            expect(store.getJob(cancelledJob).settings).toEqual(expectedCancelled);
        });

        test("run one at a time for each image", () => {
            const {store} = createSession();
            void store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]});
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).toThrow("Image 1 already makes moment images");
            // A PV job of the same image can run at the same time.
            expect(() => store.startPv(1, {regionId: LINE_REGION})).not.toThrow();
        });

        test("refuse settings that are not valid", () => {
            const {store} = createSession();
            expect(() => store.startMoments(2, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).toThrow("No image with the file ID 2 is open");
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], regionId: LINE_REGION})).toThrow("Image 1 has no closed region with the ID 6");
            expect(() => store.startMoments(1, {moments: []})).toThrow("The moment settings are not valid");
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], channels: {min: 0, max: 10}})).toThrow("The channels must be from 0 to 9");
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], channels: {min: 0, max: 2}, spectralRange: {min: 0, max: 2}})).toThrow("Give either channels or a spectral range, not both");
            expect(() => store.getJob(9)).toThrow("There is no job with the ID 9");
        });

        test("refuse an image with one channel, and make no job", () => {
            const {store, appStore, frame} = createSession();
            runInAction(() => (frame.numChannels = 1));
            expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM]})).toThrow("The image has only one channel");
            expect(() => store.getJob(1)).toThrow("There is no job with the ID 1");
            expect(store.hasRunningImageJobs()).toBe(false);
            expect(frame.setIsRequestingMoments).not.toHaveBeenCalled();
            expect(appStore.requestMoment).not.toHaveBeenCalled();
        });
    });

    describe("the channel range", () => {
        test("is given as channel indices, with the smaller index first", () => {
            const {frame} = createSession();
            expect(channelRangeOf(frame as never, {channels: {min: 7, max: 2}})).toEqual({min: 2, max: 7});
            expect(channelRangeOf(frame as never, {})).toBeUndefined();
        });

        test("is converted from spectral values in the given coordinate, or in the coordinate the image shows", () => {
            const {frame} = createSession();
            expect(channelRangeOf(frame as never, {spectralRange: {min: 8.2, max: 3.4, type: SpectralType.VRAD, system: SpectralSystem.BARY}})).toEqual({min: 3, max: 8});
            expect(frame.findChannelPositionInCoordinate).toHaveBeenCalledWith(8.2, SpectralType.VRAD, SpectralUnit.KMS, SpectralSystem.BARY);

            channelRangeOf(frame as never, {spectralRange: {min: 1, max: 2}});
            expect(frame.findChannelPositionInCoordinate).toHaveBeenLastCalledWith(2, SpectralType.FREQ, SpectralUnit.GHZ, SpectralSystem.LSRK);
        });

        test("refuses spectral values that cannot be converted to channels", () => {
            const {frame} = createSession();
            frame.findChannelPositionInCoordinate.mockReturnValue(undefined);
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: 1, max: 2}})).toThrow("The spectral range cannot be converted to channels");
        });

        test("uses the channels that a spectral range covers, and refuses a range outside the channels", () => {
            const {frame} = createSession();
            expect(channelRangeOf(frame as never, {spectralRange: {min: -20, max: 4.4}})).toEqual({min: 0, max: 4});
            expect(channelRangeOf(frame as never, {spectralRange: {min: -3, max: 30}})).toEqual({min: 0, max: 9});
            expect(channelRangeOf(frame as never, {spectralRange: {min: 9.4, max: 12}})).toEqual({min: 9, max: 9});
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: 12, max: 9.6}})).toThrow("The spectral range is outside the channels of the image, which are from 0 to 9");
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: -5, max: -1}})).toThrow("outside the channels");
        });

        test("refuses a coordinate that the image does not support", () => {
            const {frame} = createSession();
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: 1, max: 2, type: SpectralType.WAVE}})).toThrow("The image does not support the spectral type WAVE");
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: 1, max: 2, unit: SpectralUnit.KMS}})).toThrow("The image does not support the spectral type FREQ with the unit km/s");
            expect(() => channelRangeOf(frame as never, {spectralRange: {min: 1, max: 2, system: SpectralSystem.TOPO}})).toThrow("The image does not support the spectral system TOPOCENT");
        });
    });

    describe("PV jobs", () => {
        test("make a PV image along a line region", async () => {
            const {store, appStore, frame, pv, madeImage} = createSession();
            const jobId = (await store.startPv(1, {regionId: LINE_REGION, width: 3, channels: {min: 2, max: 6}, reverse: true})).id;
            await settle();

            expect(frame.setIsRequestingPV).toHaveBeenCalledWith(true);
            const [message, , shouldKeep, options] = appStore.requestPV.mock.calls[0];
            expect(message).toEqual(expect.objectContaining({fileId: 1, regionId: LINE_REGION, width: 3, spectralRange: {min: 2, max: 6}, reverse: true, keep: false}));
            expect(shouldKeep).toBe(false);
            expect(options.shouldThrow).toBe(true);

            pv.resolve(madeImage(21));
            await settle();
            expect(imagesOf(store, jobId)).toEqual(expect.objectContaining({kind: "pv", status: "done", images: [{fileId: 21}], isImageBusy: false}));
        });

        test("go on when the cut is deleted, because the request has its shape", async () => {
            const {store, appStore, regions, pv, madeImage} = createSession();
            const jobId = (await store.startPv(1, {regionId: LINE_REGION})).id;
            await settle();
            runInAction(() => regions.delete(LINE_REGION));
            expect(store.getJob(jobId).status).toBe("running");
            expect(appStore.cancelRequestingPV).not.toHaveBeenCalled();
            pv.resolve(madeImage(11));
            await settle();
            expect(store.getJob(jobId).status).toBe("done");
        });

        test("need a line or polyline region", () => {
            const {store} = createSession();
            expect(() => store.startPv(1, {regionId: CLOSED_REGION})).toThrow("Image 1 has no line or polyline region with the ID 5");
            expect(() => store.startPv(1, {regionId: LINE_REGION, width: 0})).toThrow("The PV settings are not valid");
        });

        test("refuse a line that the PV image cannot be made along, and make no job", () => {
            const {store, appStore, frame, regions} = createSession();
            const line = regions.get(LINE_REGION)!;
            line.controlPoints = [
                {x: 110, y: 10},
                {x: 150, y: 90}
            ];
            expect(() => store.startPv(1, {regionId: LINE_REGION})).toThrow("The line does not cross the image");
            line.controlPoints = [
                {x: 10.2, y: 10.1},
                {x: 9.8, y: 10.3}
            ];
            expect(() => store.startPv(1, {regionId: LINE_REGION})).toThrow("The line starts and ends in the same pixel");
            expect(() => store.getJob(1)).toThrow("There is no job with the ID 1");
            expect(frame.setIsRequestingPV).not.toHaveBeenCalled();
            expect(appStore.requestPV).not.toHaveBeenCalled();
        });

        test("use the width of the GUI when no width is given", () => {
            const {store, appStore} = createSession();
            void store.startPv(1, {regionId: LINE_REGION});
            expect(appStore.requestPV.mock.calls[0][0]).toEqual(expect.objectContaining({width: PV_DEFAULT_WIDTH}));
        });

        test.each([true, false])("draw the position axis as the user preference says when no order is given (preference %s)", async isReverse => {
            rs.spyOn(PreferenceStore, "Instance", "get").mockReturnValue({isPVAxesOrderReverse: isReverse} as unknown as PreferenceStore);
            const {store, appStore} = createSession();
            const jobId = (await store.startPv(1, {regionId: LINE_REGION})).id;
            expect(appStore.requestPV.mock.calls[0][0]).toEqual(expect.objectContaining({reverse: isReverse}));
            expect(store.getJob(jobId).settings).toEqual(expect.objectContaining({reverse: isReverse}));
            store.cancelJob(jobId);

            void store.startPv(1, {regionId: LINE_REGION, reverse: !isReverse});
            expect(appStore.requestPV.mock.calls[1][0]).toEqual(expect.objectContaining({reverse: !isReverse}));
        });

        test("report the settings that they used, while they run and after they fail", async () => {
            rs.spyOn(PreferenceStore, "Instance", "get").mockReturnValue({isPVAxesOrderReverse: true} as unknown as PreferenceStore);
            const {store, pv} = createSession();
            const wholeAxisJob = (await store.startPv(1, {regionId: LINE_REGION})).id;
            const expected = {
                fileId: 1,
                regionId: LINE_REGION,
                width: PV_DEFAULT_WIDTH,
                channelRange: null,
                reverse: true,
                stokes: "I",
                axisIndices: {},
                masks: [],
                shape: {
                    regionType: CARTA.RegionType.LINE,
                    controlPoints: [
                        {x: 10, y: 10},
                        {x: 90, y: 90}
                    ],
                    rotation: 0,
                    fileId: 1
                },
                keep: false
            };
            expect(store.getJob(wholeAxisJob).settings).toEqual(expected);
            pv.reject("PV generation failed.");
            await settle();
            const state = store.getJob(wholeAxisJob);
            expect(state.status).toBe("failed");
            expect(state.settings).toEqual(expected);
            expect(JSON.parse(JSON.stringify(state)).settings).toEqual(expected);

            const rangeJob = (await store.startPv(1, {regionId: LINE_REGION, width: 5, spectralRange: {min: 6.4, max: 1.8}, reverse: false, keep: false})).id;
            expect(store.getJob(rangeJob).settings).toEqual(expect.objectContaining({regionId: LINE_REGION, width: 5, channelRange: {min: 2, max: 6}, reverse: false, keep: false}));
        });

        test("refuse a channel range of one channel, and make no job", () => {
            const {store, appStore, frame} = createSession();
            expect(() => store.startPv(1, {regionId: LINE_REGION, channels: {min: 3, max: 3}})).toThrow("The channel range has fewer than two channels");
            expect(() => store.startPv(1, {regionId: LINE_REGION, spectralRange: {min: 4.2, max: 3.9}})).toThrow("The channel range has fewer than two channels");
            expect(() => store.getJob(1)).toThrow("There is no job with the ID 1");
            expect(frame.setIsRequestingPV).not.toHaveBeenCalled();
            expect(appStore.requestPV).not.toHaveBeenCalled();
        });
    });
});
