import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus, ImageType, RegionId} from "enums";
import {type AppStore, PreferenceStore, ScriptingStore} from "stores";

const LINE_REGION = 6;
const RECTANGLE_REGION = 5;
const POINT_REGION = 7;

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

function createSession() {
    const line = observable({
        regionId: LINE_REGION,
        regionType: CARTA.RegionType.LINE,
        isValid: true,
        rotation: 0,
        controlPoints: [
            {x: 10, y: 10},
            {x: 90, y: 90}
        ]
    });
    const regions = new Map<number, {regionType: CARTA.RegionType; controlPoints: {x: number; y: number}[]; boundingBoxArea?: number; regionId: number}>([
        [LINE_REGION, line],
        [RECTANGLE_REGION, {regionId: RECTANGLE_REGION, regionType: CARTA.RegionType.RECTANGLE, controlPoints: [{x: 50, y: 50}], boundingBoxArea: 400}],
        [POINT_REGION, {regionId: POINT_REGION, regionType: CARTA.RegionType.POINT, controlPoints: [{x: 5, y: 5}]}]
    ]);
    const frame = observable(
        {
            frameInfo: {fileId: 1, fileInfoExtended: {width: 100, height: 100, depth: 10, headerEntries: [{name: "BITPIX", numericValue: -32}]}},
            numChannels: 10,
            isRequestingPV: false,
            isSpectralAxisNonlinear: false,
            getRegion: (regionId: number) => regions.get(regionId),
            resetPvRequestState: rs.fn(),
            setIsRequestingPV: rs.fn()
        },
        {getRegion: false, resetPvRequestState: false, setIsRequestingPV: false}
    );
    const previewFrame = observable({frameInfo: {fileInfoExtended: {width: 71, height: 10}}, isUpdatingPreview: true, previewUpdateCount: 0});
    const generators = new Map<string, {previewFrame: typeof previewFrame | null; removePreviewFrame: ReturnType<typeof rs.fn>}>();
    const state = observable({connectionStatus: ConnectionStatus.ACTIVE, activeImageType: ImageType.FRAME as ImageType, isImageOpen: true});
    const previewFrames = observable.map<number, typeof previewFrame>();
    let answer: () => void = () => {};
    const appStore = {
        frames: [frame],
        isLoadingWorkspace: false,
        previewFrames,
        get activeImage() {
            return {type: state.activeImageType, store: {id: 1}};
        },
        setActiveImageById: rs.fn(() => runInAction(() => (state.activeImageType = ImageType.FRAME))),
        getFrame: (fileId: number) => (fileId === 1 && state.isImageOpen ? frame : undefined),
        backendService: {
            get connectionStatus() {
                return state.connectionStatus;
            },
            closePvPreview: rs.fn(),
            setRegionStream: new Subject<{fileId: number; regionId: number; response: Promise<CARTA.SetRegionAck.$Properties>}>(),
            pvPreviewStream: new Subject<CARTA.PvPreviewData>()
        },
        widgetsStore: {
            pvGeneratorWidgets: generators,
            addWidget: rs.fn((_type: string, id: string) => {
                generators.set(id, {
                    previewFrame: null,
                    removePreviewFrame: rs.fn((previewId: number) => runInAction(() => previewFrames.delete(previewId)))
                });
                return id;
            }),
            removeWidget: rs.fn((id: string) => generators.delete(id))
        },
        cancelRequestingPV: rs.fn(),
        requestPreviewPV: rs.fn(
            (_message: CARTA.PvRequest.$Properties, _frame: unknown, generatorId: string) =>
                new Promise<void>(resolve => {
                    answer = () => {
                        const generator = generators.get(generatorId);
                        if (generator) {
                            generator.previewFrame = previewFrame;
                            runInAction(() => {
                                previewFrames.set(parseInt(generatorId.split("-")[2]), previewFrame);
                                state.activeImageType = ImageType.PV_PREVIEW;
                            });
                        }
                        resolve();
                    };
                })
        )
    };
    return {store: new ScriptingStore(appStore as unknown as AppStore), appStore, frame, line, regions, previewFrame, previewFrames, state, generators, answer: () => answer()};
}

/** Starts a preview, and lets the backend answer and the data be shown. */
async function showPreview(session: ReturnType<typeof createSession>) {
    const started = await session.store.startPvPreview(1, {regionId: LINE_REGION});
    session.answer();
    runInAction(() => {
        session.previewFrame.isUpdatingPreview = false;
        session.previewFrame.previewUpdateCount++;
    });
    await settle();
    return started;
}

/** Moves the line, as the region store does: the region changes, and its SetRegion message is sent. */
function moveLine(session: ReturnType<typeof createSession>, ack: Promise<CARTA.SetRegionAck.$Properties> = new Promise(() => {})) {
    runInAction(() => (session.line.controlPoints = [session.line.controlPoints[0], {x: 50, y: 80}]));
    session.appStore.backendService.setRegionStream.next({fileId: 1, regionId: LINE_REGION, response: ack});
}

/** The backend sends new data of a preview, and the viewer shows it. */
function sendData(session: ReturnType<typeof createSession>, previewId = 1000) {
    runInAction(() => (session.previewFrame.isUpdatingPreview = true));
    session.appStore.backendService.pvPreviewStream.next({previewId} as CARTA.PvPreviewData);
    runInAction(() => {
        session.previewFrame.isUpdatingPreview = false;
        session.previewFrame.previewUpdateCount++;
    });
}

describe("PV preview scripting", () => {
    test("starts a preview without the PV generator widget, waits until it is shown, and keeps the active image", async () => {
        const session = createSession();
        const {store, appStore, previewFrame} = session;

        const started = await store.startPvPreview(1, {regionId: LINE_REGION, channels: {min: 2, max: 8}, width: 5, previewRegionId: RECTANGLE_REGION, xyRebin: 2, zRebin: 3});
        const [message, , generatorId] = appStore.requestPreviewPV.mock.calls[0];

        expect(generatorId).toBe("pv-generator-1000");
        expect(message).toEqual(
            expect.objectContaining({
                fileId: 1,
                regionId: LINE_REGION,
                width: 5,
                spectralRange: {min: 2, max: 8},
                keep: false,
                previewSettings: expect.objectContaining({previewId: 1000, regionId: RECTANGLE_REGION, rebinXy: 2, rebinZ: 3, compressionType: CARTA.CompressionType.ZFP})
            })
        );
        expect(started).toEqual(expect.objectContaining({kind: "pvPreview", status: "running"}));

        session.answer();
        await settle();
        expect(store.getJob(started.id).status).toBe("running");
        runInAction(() => (previewFrame.isUpdatingPreview = false));
        await settle();

        const job = store.getJob(started.id);
        expect(job).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({previewId: 1000, fileId: 1, regionId: LINE_REGION, isRunning: true, isUpdating: false, width: 71, height: 10})}));
        expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
        expect(store.listPvPreviews().map(preview => preview.previewId)).toEqual([1000]);
        expect(JSON.parse(JSON.stringify(job))).toEqual(job);
    });

    test("stops a preview that is shown, and never uses its ID again", async () => {
        const session = createSession();
        const {store, appStore, generators} = session;
        const shown = await showPreview(session);
        const generator = generators.get("pv-generator-1000");

        store.stopPvPreview(1000);

        expect(generator?.removePreviewFrame).toHaveBeenCalledWith(1000);
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        expect(() => store.getPvPreview(1000)).toThrow("[unknown_preview]");
        expect(store.getJob(shown.id).status).toBe("done");

        const next = await store.startPvPreview(1, {regionId: LINE_REGION});
        expect(appStore.requestPreviewPV.mock.calls[1][2]).toBe("pv-generator-1001");
        store.cancelJob(next.id);
    });

    test("cancels the job and the request when a preview stops before the backend answers", async () => {
        const session = createSession();
        const {store, appStore} = session;
        const job = await store.startPvPreview(1, {regionId: LINE_REGION});
        runInAction(() => (session.frame.isRequestingPV = true));

        store.stopPvPreview(1000);

        expect(store.getJob(job.id).status).toBe("cancelled");
        expect(appStore.cancelRequestingPV).toHaveBeenCalledWith(1, 1000);
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        // The backend still answers. The preview has no PV generator, so the job asks the backend to close it.
        session.answer();
        await settle();
        expect(appStore.backendService.closePvPreview).toHaveBeenCalledWith(1000);
        expect(store.listPvPreviews()).toEqual([]);
    });

    test("forgets a preview whose job was cancelled", async () => {
        const session = createSession();
        const {store, appStore} = session;
        const job = await store.startPvPreview(1, {regionId: LINE_REGION});

        store.cancelJob(job.id);
        session.answer();
        await settle();

        expect(appStore.backendService.closePvPreview).toHaveBeenCalledWith(1000);
        expect(store.listPvPreviews()).toEqual([]);
    });

    test("fails and cleans up when the connection is lost", async () => {
        const session = createSession();
        const {store, appStore} = session;
        const job = await store.startPvPreview(1, {regionId: LINE_REGION});

        runInAction(() => (session.state.connectionStatus = ConnectionStatus.CLOSED));

        expect(store.getJob(job.id).code).toBe("connection_lost");
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        expect(store.listPvPreviews()).toEqual([]);
    });

    test("fails when the image closes before the preview is shown", async () => {
        const session = createSession();
        const {store, appStore} = session;
        const job = await store.startPvPreview(1, {regionId: LINE_REGION});

        runInAction(() => (session.state.isImageOpen = false));

        expect(store.getJob(job.id).code).toBe("image_closed");
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
    });

    test("ends a shown preview when its image or its viewer closes", async () => {
        const session = createSession();
        const {store, appStore, generators, previewFrames} = session;
        await showPreview(session);

        // The user closes the viewer.
        runInAction(() => previewFrames.delete(1000));

        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        expect(store.getPvPreview(1000)).toEqual(expect.objectContaining({isRunning: false, isUpdating: false}));

        generators.clear();
        session.previewFrame.isUpdatingPreview = true;
        await showPreview(session);
        runInAction(() => (session.state.isImageOpen = false));
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1001", "pv-generator");
        expect(store.getPvPreview(1001).isRunning).toBe(false);
    });

    test("waits for a preview viewer to draw its data", async () => {
        const session = createSession();
        const {store, appStore, previewFrames} = session;
        (appStore as unknown as {waitForImageData: () => Promise<string[]>}).waitForImageData = async () => [];
        runInAction(() => previewFrames.set(3, observable({frameInfo: {fileInfoExtended: {width: 1, height: 1}}, isUpdatingPreview: true})));

        expect(await store.waitForDrawn({timeoutMs: 10})).toEqual({isComplete: false, pending: ["pvPreview"]});
        runInAction(() => (previewFrames.get(3)!.isUpdatingPreview = false));
        expect(await store.waitForDrawn({timeoutMs: 10})).toEqual({isComplete: true, pending: []});
    });

    test("is updating from a move of the line until the data of the move is shown, and counts the shown images", async () => {
        const session = createSession();
        const {store, line} = session;
        await showPreview(session);
        expect(store.getPvPreview(1000)).toEqual(expect.objectContaining({isUpdating: false, updateCount: 1}));

        // The region store has not sent the move yet.
        runInAction(() => (line.controlPoints = [line.controlPoints[0], {x: 50, y: 80}]));
        expect(store.getPvPreview(1000).isUpdating).toBe(true);
        // The move is sent. The data is on its way.
        session.appStore.backendService.setRegionStream.next({fileId: 1, regionId: LINE_REGION, response: new Promise(() => {})});
        expect(store.getPvPreview(1000).isUpdating).toBe(true);
        sendData(session);
        expect(store.getPvPreview(1000)).toEqual(expect.objectContaining({isUpdating: false, updateCount: 2}));

        // Two moves get two answers. The first answer does not end the wait.
        moveLine(session);
        moveLine(session);
        sendData(session);
        expect(store.getPvPreview(1000).isUpdating).toBe(true);
        sendData(session);
        expect(store.getPvPreview(1000)).toEqual(expect.objectContaining({isUpdating: false, updateCount: 4}));
    });

    test("does not count data that came before a move, nor the moves of other regions", async () => {
        const session = createSession();
        const {store, appStore} = session;
        await showPreview(session);

        // Data for a move before the preview was shown.
        appStore.backendService.pvPreviewStream.next({previewId: 1000} as CARTA.PvPreviewData);
        appStore.backendService.setRegionStream.next({fileId: 1, regionId: RECTANGLE_REGION, response: new Promise(() => {})});
        expect(store.getPvPreview(1000).isUpdating).toBe(false);
        moveLine(session);
        appStore.backendService.pvPreviewStream.next({previewId: 1001} as CARTA.PvPreviewData);
        expect(store.getPvPreview(1000).isUpdating).toBe(true);
    });

    test("stops updating when the backend refuses the move, the line is deleted or the preview ends", async () => {
        const session = createSession();
        const {store, regions} = session;
        await showPreview(session);

        moveLine(session, Promise.resolve({success: false} as CARTA.SetRegionAck.$Properties));
        await settle();
        expect(store.getPvPreview(1000).isUpdating).toBe(false);

        moveLine(session);
        regions.delete(LINE_REGION);
        expect(store.getPvPreview(1000).isUpdating).toBe(false);
        regions.set(LINE_REGION, session.line);
        expect(store.getPvPreview(1000).isUpdating).toBe(true);

        runInAction(() => session.previewFrames.delete(1000));
        expect(store.getPvPreview(1000)).toEqual(expect.objectContaining({isRunning: false, isUpdating: false, updateCount: 1}));
    });

    test("waits to draw until the data of a move of the line is shown", async () => {
        const session = createSession();
        const {store, appStore} = session;
        (appStore as unknown as {waitForImageData: () => Promise<string[]>}).waitForImageData = async () => [];
        await showPreview(session);
        moveLine(session);

        expect(await store.waitForDrawn({timeoutMs: 10})).toEqual({isComplete: false, pending: ["pvPreview"]});
        const drawn = store.waitForDrawn({timeoutMs: 1000});
        sendData(session);
        expect(await drawn).toEqual({isComplete: true, pending: []});
    });

    test("refuses a preview that is not valid", () => {
        const session = createSession();
        const {store, appStore} = session;
        expect(() => store.startPvPreview(2, {regionId: LINE_REGION})).toThrow("[image_not_open]");
        expect(() => store.startPvPreview(1, {regionId: POINT_REGION})).toThrow("[unsupported_region]");
        expect(() => store.startPvPreview(1, {regionId: LINE_REGION, previewRegionId: POINT_REGION})).toThrow("[unsupported_region] Image 1 has no rectangle region with the ID 7");
        expect(() => store.startPvPreview(1, {regionId: LINE_REGION, xyRebin: 0})).toThrow("[invalid_settings] xyRebin and zRebin");
        // 100000 by 100000 pixels of 4 bytes in 10 channels is 400 GB, above the default limit of 1 GB.
        runInAction(() => Object.assign(session.frame.frameInfo.fileInfoExtended, {width: 100000, height: 100000}));
        expect(() => store.startPvPreview(1, {regionId: LINE_REGION, previewRegionId: RegionId.IMAGE})).toThrow(
            `[invalid_settings] The preview would read 400 GB, more than the limit of ${PreferenceStore.Instance.pvPreviewCubeSizeLimit} GB`
        );
        runInAction(() => (session.frame.isRequestingPV = true));
        expect(() => store.startPvPreview(1, {regionId: LINE_REGION})).toThrow("[image_busy]");
        expect(appStore.widgetsStore.addWidget).not.toHaveBeenCalled();
    });
});
