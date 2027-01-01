import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ConnectionStatus, ImageType, Polarizations, RegionId} from "enums";
import {RequestError} from "services";
import {type AppStore, PreferenceStore, ScriptingStore} from "stores";

const RECTANGLE_REGION = 5;
const LINE_REGION = 6;
const POINT_REGION = 7;

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

/** Returns the error that a call throws. */
function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

function createSession() {
    const region = (regionId: number, regionType: CARTA.RegionType, controlPoints: {x: number; y: number}[]) => ({regionId, regionType, controlPoints, rotation: 0, boundingBoxArea: 400});
    const regions = new Map([
        [
            LINE_REGION,
            region(LINE_REGION, CARTA.RegionType.LINE, [
                {x: 10, y: 10},
                {x: 90, y: 90}
            ])
        ],
        [
            RECTANGLE_REGION,
            region(RECTANGLE_REGION, CARTA.RegionType.RECTANGLE, [
                {x: 50, y: 50},
                {x: 20, y: 20}
            ])
        ],
        [POINT_REGION, region(POINT_REGION, CARTA.RegionType.POINT, [{x: 5, y: 5}])]
    ]);
    const frame = observable(
        {
            frameInfo: {fileId: 1, fileInfoExtended: {width: 100, height: 100, depth: 10, stokes: 2, description: {bytesPerPixel: 4}}},
            numChannels: 10,
            hasStokes: true,
            polarizations: [Polarizations.I, Polarizations.Q],
            requiredPolarization: Polarizations.I,
            chosen: {channel: 4, stokes: 0},
            requested: {pixels: {}},
            isRequestingPV: false,
            isSpectralAxisNonlinear: false,
            getRegion: (regionId: number) => regions.get(regionId)
        },
        {getRegion: false}
    );
    const state = observable({connectionStatus: ConnectionStatus.ACTIVE, activeImageType: ImageType.FRAME as ImageType, isImageOpen: true});
    const previewFrames = observable.map<number, object>();
    const requests: {settings: Record<string, unknown>; show: () => void; fail: (err: unknown) => void}[] = [];
    const makeGenerator = (id: number) =>
        observable({
            previewFrame: null as {frameInfo: object} | null,
            isPreviewUpdating: false,
            previewUpdateCount: 0,
            removePreviewFrame: rs.fn(function (this: {previewFrame: unknown}, previewId: number) {
                runInAction(() => {
                    previewFrames.delete(previewId);
                    this.previewFrame = null;
                });
            }),
            startPreview: rs.fn(function (this: {previewFrame: unknown; isPreviewUpdating: boolean; previewUpdateCount: number}, settings: Record<string, unknown>, _id: string, onFailure: (err: unknown) => void) {
                runInAction(() => (this.isPreviewUpdating = true));
                return new Promise<boolean>(resolve => {
                    const end = (isShown: boolean) => {
                        runInAction(() => (this.isPreviewUpdating = false));
                        resolve(isShown);
                    };
                    requests.push({
                        settings,
                        show: () => {
                            runInAction(() => {
                                this.previewFrame = {frameInfo: {fileInfoExtended: {width: 71, height: 10}}};
                                this.previewUpdateCount++;
                                previewFrames.set(id, this.previewFrame as object);
                                state.activeImageType = ImageType.PV_PREVIEW;
                            });
                            end(true);
                        },
                        fail: err => {
                            onFailure(err);
                            end(false);
                        }
                    });
                });
            })
        });
    const generators = new Map<string, ReturnType<typeof makeGenerator>>();
    const appStore = {
        get frames() {
            return state.isImageOpen ? [frame] : [];
        },
        isLoadingWorkspace: false,
        isImageAvailable: () => true,
        previewFrames,
        get activeImage() {
            return {type: state.activeImageType, store: {id: 1}};
        },
        setActiveImageById: rs.fn(() => runInAction(() => (state.activeImageType = ImageType.FRAME))),
        getFrame: (fileId: number) => (fileId === 1 && state.isImageOpen ? frame : undefined),
        backendService: {
            get connectionStatus() {
                return state.connectionStatus;
            }
        },
        widgetsStore: {
            pvGeneratorWidgets: generators,
            addWidget: rs.fn((_type: string, id: string) => {
                generators.set(id, makeGenerator(parseInt(id.split("-")[2])));
                return id;
            }),
            removeWidget: rs.fn((id: string) => generators.delete(id))
        },
        cancelRequestingPV: rs.fn()
    };
    return {store: new ScriptingStore(appStore as unknown as AppStore), appStore, frame, previewFrames, state, generators, requests};
}

/** Starts a preview, and shows its first image. */
async function showPreview({store, requests}: ReturnType<typeof createSession>) {
    const started = await store.startPvPreview(1, {regionId: LINE_REGION});
    requests.at(-1)!.show();
    await settle();
    return started;
}

describe("PV preview scripting", () => {
    test("starts a preview without the PV generator widget, and keeps the active image", async () => {
        const {store, appStore, requests} = createSession();
        const started = await store.startPvPreview(1, {regionId: LINE_REGION, channels: {min: 2, max: 8}, width: 5, stokes: "Q", previewRegionId: RECTANGLE_REGION, xyRebin: 2, zRebin: 3});
        expect(started).toMatchObject({kind: "pvPreview", status: "running"});
        expect(store.getPvPreview(1000)).toMatchObject({isRunning: false, isUpdating: true, width: null});
        expect(requests[0].settings).toEqual({
            fileId: 1,
            regionId: LINE_REGION,
            width: 5,
            spectralRange: {min: 2, max: 8},
            reverse: false,
            previewRegionId: RECTANGLE_REGION,
            xyRebin: 2,
            zRebin: 3,
            plane: {channel: 4, stokes: 1, pixels: {}}
        });

        requests[0].show();
        await settle();
        const job = store.getJob(started.id);
        expect(job).toMatchObject({
            status: "done",
            result: {previewId: 1000, fileId: 1, regionId: LINE_REGION, isRunning: true, isUpdating: false, updateCount: 1, width: 71, height: 10, settings: {stokes: "Q", channelRange: {min: 2, max: 8}}}
        });
        expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
        expect(store.listPvPreviews().map(preview => preview.previewId)).toEqual([1000]);
        expect(JSON.parse(JSON.stringify(job))).toEqual(job);
    });

    test("stops a preview that is shown, and never uses its ID again", async () => {
        const session = createSession();
        const {store, appStore, previewFrames} = session;
        const shown = await showPreview(session);
        store.stopPvPreview(1000);
        expect(previewFrames.has(1000)).toBe(false);
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        expect(errorOf(() => store.getPvPreview(1000))).toMatchObject({reason: "unknown_preview"});
        expect(store.getJob(shown.id).status).toBe("done");

        await store.startPvPreview(1, {regionId: LINE_REGION});
        expect(store.listPvPreviews().map(preview => preview.previewId)).toEqual([1001]);
    });

    test.each(["stop", "cancel"])("forgets a preview that a %s ends before the backend answers", async way => {
        const {store, appStore, requests} = createSession();
        const {id} = await store.startPvPreview(1, {regionId: LINE_REGION});
        if (way === "stop") {
            store.stopPvPreview(1000);
        } else {
            store.cancelJob(id);
        }
        expect(store.getJob(id).status).toBe("cancelled");
        expect(appStore.cancelRequestingPV).toHaveBeenCalledWith(1, 1000);
        expect(appStore.widgetsStore.removeWidget).toHaveBeenCalledWith("pv-generator-1000", "pv-generator");
        requests[0].fail(new RequestError("Cancelled", CARTA.ErrorCode.ERROR_CANCELLED));
        await settle();
        expect(store.getJob(id).status).toBe("cancelled");
        expect(store.listPvPreviews()).toEqual([]);
    });

    test("fails with the error of the backend, a lost connection or a closed image, and cleans up", async () => {
        const refused = createSession();
        const {id} = await refused.store.startPvPreview(1, {regionId: LINE_REGION});
        refused.requests[0].fail(new RequestError("Not enough memory.", CARTA.ErrorCode.ERROR_OUT_OF_MEMORY));
        await settle();
        expect(refused.store.getJob(id)).toMatchObject({status: "failed", error: "Not enough memory", code: "ERROR_OUT_OF_MEMORY"});
        expect(refused.store.listPvPreviews()).toEqual([]);

        const lost = createSession();
        const lostJob = await lost.store.startPvPreview(1, {regionId: LINE_REGION});
        runInAction(() => (lost.state.connectionStatus = ConnectionStatus.CLOSED));
        expect(lost.store.getJob(lostJob.id).reason).toBe("connection_lost");
        expect(lost.generators.size).toBe(0);

        const closed = createSession();
        const closedJob = await closed.store.startPvPreview(1, {regionId: LINE_REGION});
        runInAction(() => (closed.state.isImageOpen = false));
        expect(closed.store.getJob(closedJob.id).reason).toBe("image_closed");
        expect(closed.generators.size).toBe(0);
    });

    test("ends a shown preview when its viewer or its image closes", async () => {
        const session = createSession();
        const {store, generators, previewFrames, state} = session;
        await showPreview(session);
        runInAction(() => previewFrames.delete(1000));
        expect(generators.size).toBe(0);
        expect(store.getPvPreview(1000)).toMatchObject({isRunning: false, isUpdating: false, updateCount: 1});
        // Only the description is kept, not the image.
        const {previews} = (store as unknown as {pvPreviews: {previews: Map<number, unknown>}}).pvPreviews;
        expect(previews.size).toBe(0);
        expect(store.listPvPreviews()).toHaveLength(1);

        await showPreview(session);
        runInAction(() => (state.isImageOpen = false));
        expect(generators.size).toBe(0);
        expect(store.getPvPreview(1001).isRunning).toBe(false);
    });

    test("tells whether an image is on its way after a move of the line", async () => {
        const session = createSession();
        await showPreview(session);
        const generator = session.generators.get("pv-generator-1000")!;
        runInAction(() => (generator.isPreviewUpdating = true));
        expect(session.store.getPvPreview(1000)).toMatchObject({isRunning: true, isUpdating: true, updateCount: 1});
    });

    test("refuses a preview that is not valid", () => {
        const {store, frame, appStore} = createSession();
        const reasonOf = (fileId: number, settings: object) => (errorOf(() => store.startPvPreview(fileId, {regionId: LINE_REGION, ...settings})) as {reason: string}).reason;
        expect(reasonOf(2, {})).toBe("image_not_open");
        expect(reasonOf(1, {regionId: POINT_REGION})).toBe("unsupported_region");
        expect(reasonOf(1, {previewRegionId: POINT_REGION})).toBe("unsupported_region");
        expect(reasonOf(1, {xyRebin: 0})).toBe("invalid_settings");
        expect(reasonOf(1, {stokes: "V"})).toBe("invalid_settings");
        // 100000 by 100000 pixels of 4 bytes in 10 channels is 400 GB.
        runInAction(() => Object.assign(frame.frameInfo.fileInfoExtended, {width: 100000, height: 100000}));
        const {pvPreviewCubeSizeLimit} = PreferenceStore.Instance;
        expect(errorOf(() => store.startPvPreview(1, {regionId: LINE_REGION, previewRegionId: RegionId.IMAGE}))).toMatchObject({message: expect.stringContaining(`would read 400 GB, more than the limit of ${pvPreviewCubeSizeLimit} GB`)});
        runInAction(() => (frame.isRequestingPV = true));
        expect(reasonOf(1, {})).toBe("image_busy");
        expect(appStore.widgetsStore.addWidget).not.toHaveBeenCalled();
    });
});
