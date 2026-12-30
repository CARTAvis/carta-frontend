import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {AppToaster} from "components/Shared";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {ImageRequestCancelledError} from "stores/ImageGeneration/ImageGenerationRequests";

configure({safeDescriptors: false});

describe("AppStore requests that make moment and PV images", () => {
    const appStore = AppStore.Instance;
    const frame = {
        isSpectralAxisNonlinear: false,
        numChannels: 10,
        frameInfo: {fileId: 5, fileInfoExtended: {width: 10, height: 10}},
        getRegion: (regionId: number) =>
            regionId === 1
                ? {
                      regionType: CARTA.RegionType.LINE,
                      controlPoints: [
                          {x: 1, y: 1},
                          {x: 8, y: 8}
                      ]
                  }
                : undefined,
        momentImages: [],
        pvImages: [],
        removeMomentImage: rs.fn(),
        removePvImage: rs.fn(),
        resetMomentRequestState: rs.fn(),
        resetPvRequestState: rs.fn(),
        setIsRequestPVCancelling: rs.fn()
    } as unknown as FrameStore;
    const momentMessage = {fileId: 5, moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM], keep: true};
    const pvMessage = {fileId: 5, regionId: 1};

    beforeEach(() => {
        rs.spyOn(AppToaster, "show").mockImplementation(() => Promise.resolve());
        rs.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("return no images for an error of the backend, unless they are asked to throw it", async () => {
        rs.spyOn(appStore.backendService, "requestMoment").mockRejectedValue("Moment generation failed");
        rs.spyOn(appStore.backendService, "requestPV").mockRejectedValue("PV generation failed");

        await expect(appStore.requestMoment(momentMessage, frame)).resolves.toEqual([]);
        await expect(appStore.requestMoment(momentMessage, frame, {shouldThrow: true})).rejects.toBe("Moment generation failed");

        await expect(appStore.requestPV(pvMessage, frame, true)).resolves.toBeUndefined();
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
        await expect(appStore.requestPV(pvMessage, frame, true, {shouldThrow: true})).rejects.toBe("PV generation failed");
        // A thrown error shows no toast.
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
    });

    test("throw an ImageRequestCancelledError for a cancelled request, only when they are asked to throw", async () => {
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue({success: true, cancel: true} as CARTA.MomentResponse.$Properties);
        rs.spyOn(appStore.backendService, "requestPV").mockResolvedValue({success: true, cancel: true} as CARTA.PvResponse.$Properties);

        await expect(appStore.requestMoment(momentMessage, frame)).resolves.toEqual([]);
        await expect(appStore.requestMoment(momentMessage, frame, {shouldThrow: true})).rejects.toBeInstanceOf(ImageRequestCancelledError);

        await expect(appStore.requestPV(pvMessage, frame, true)).resolves.toBeUndefined();
        await expect(appStore.requestPV(pvMessage, frame, true, {shouldThrow: true})).rejects.toBeInstanceOf(ImageRequestCancelledError);
        expect(AppToaster.show).not.toHaveBeenCalled();
        expect(frame.resetPvRequestState).toHaveBeenCalled();
    });

    test("check the cut of a PV request by the shape that they are given, for a region that only the backend knows", async () => {
        const requestPV = rs.spyOn(appStore.backendService, "requestPV").mockRejectedValue("PV generation failed");
        const regionShape = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 1, y: 8},
                {x: 8, y: 1}
            ],
            rotation: 90
        };

        await expect(appStore.requestPV({fileId: 5, regionId: 2}, frame, true)).rejects.toThrow("The image has no region 2");
        expect(requestPV).not.toHaveBeenCalled();

        await expect(appStore.requestPV({fileId: 5, regionId: 2}, frame, true, {regionShape})).resolves.toBeUndefined();
        expect(requestPV).toHaveBeenCalledWith(expect.objectContaining({regionId: 2}));
    });

    test("record the shape that the cut had when the PV image was asked for, also when the cut changes before the image comes", async () => {
        const cut = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 1, y: 1},
                {x: 8, y: 8}
            ],
            rotation: 45
        };
        const movingFrame = {...frame, getRegion: (regionId: number) => (regionId === 1 ? cut : undefined), addPvImage: rs.fn()} as unknown as FrameStore;
        rs.spyOn(appStore.backendService, "requestPV").mockImplementation(() => {
            // The user rotates the cut while the backend makes the PV image.
            cut.controlPoints = [
                {x: 1, y: 8},
                {x: 8, y: 1}
            ];
            cut.rotation = 135;
            return Promise.resolve({success: true, openFileAck: {fileId: 9}} as CARTA.PvResponse.$Properties);
        });
        const pvImage = {frameInfo: {fileId: 9}} as unknown as FrameStore;
        rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "frames", "get").mockReturnValue([pvImage]);

        await appStore.requestPV(pvMessage, movingFrame, true);

        expect(pvImage.generation?.request).toEqual(
            expect.objectContaining({
                regionShape: {
                    regionType: CARTA.RegionType.LINE,
                    controlPoints: [
                        {x: 1, y: 1},
                        {x: 8, y: 8}
                    ],
                    rotation: 45
                }
            })
        );
    });

    describe("record the plane of the source", () => {
        /** A source on channel 2 and Stokes 1, which shows channel 0 and Stokes 0 once the request is sent. */
        const movingSource = () => Object.assign({}, frame, {requiredChannel: 2, requiredStokes: 1, addMomentImage: rs.fn(), addPvImage: rs.fn(), resetFitting: rs.fn(), addFittingModelImage: rs.fn()}) as unknown as FrameStore;
        const showFirstPlane = (source: FrameStore) => Object.assign(source, {requiredChannel: 0, requiredStokes: 0});

        test.each([
            ["moment", undefined, {channel: 2, stokes: 1}],
            ["PV", undefined, {channel: 2, stokes: 1}],
            ["moment", {channel: 4, stokes: 3}, {channel: 4, stokes: 3}],
            ["PV", {channel: 4, stokes: 3}, {channel: 4, stokes: 3}],
            ["moment", null, undefined],
            ["PV", null, undefined]
        ] as const)("of a %s request with the plane option %p as %p", async (kind, plane, recorded) => {
            const source = movingSource();
            const image = {frameInfo: {fileId: 9}} as unknown as FrameStore;
            rs.spyOn(appStore, "addFrame").mockReturnValue(true);
            rs.spyOn(appStore, "frames", "get").mockReturnValue([image]);
            rs.spyOn(appStore.backendService, "requestMoment").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve({success: true, openFileAcks: [{fileId: 9}]} as CARTA.MomentResponse.$Properties);
            });
            rs.spyOn(appStore.backendService, "requestPV").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve({success: true, openFileAck: {fileId: 9}} as CARTA.PvResponse.$Properties);
            });
            const options = plane === undefined ? {} : {plane: plane && {...plane}};

            if (kind === "moment") {
                await appStore.requestMoment(momentMessage, source, options);
            } else {
                await appStore.requestPV(pvMessage, source, true, options);
            }

            expect(image.generation?.request).toHaveProperty("plane", recorded);
        });

        test.each([
            [undefined, {channel: 2, stokes: 1}],
            [
                {channel: 4, stokes: 3},
                {channel: 4, stokes: 3}
            ],
            [null, undefined]
        ])("of an image fitting with the plane %p as %p", async (plane, recorded) => {
            const source = movingSource();
            const model = {frameInfo: {fileId: 9}} as unknown as FrameStore;
            rs.spyOn(appStore, "getFrame").mockImplementation((fileId: number) => (fileId === 5 ? source : fileId === 9 ? model : undefined) as FrameStore);
            rs.spyOn(appStore, "addFrame").mockReturnValue(true);
            rs.spyOn(appStore.imageFittingStore, "setResultString").mockImplementation(() => {});
            rs.spyOn(appStore.backendService, "requestFitting").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve({success: true, modelImage: {fileId: 9}, resultValues: [], resultErrors: []} as unknown as CARTA.FittingResponse);
            });

            await appStore.requestFitting({fileId: 5, regionId: -1, createModelImage: true}, () => true, plane);

            expect(model.generation?.request).toHaveProperty("plane", recorded);
        });
    });

    test("add moment and PV images with no folder, whatever folder the file browser shows", async () => {
        rs.spyOn(appStore.fileBrowserStore, "startingDirectory", "get").mockReturnValue("some/folder");
        const addFrame = rs.spyOn(appStore, "addFrame").mockReturnValue(false);
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue({success: true, openFileAcks: [{fileId: 8}]} as CARTA.MomentResponse.$Properties);
        rs.spyOn(appStore.backendService, "requestPV").mockResolvedValue({success: true, openFileAck: {fileId: 9}} as CARTA.PvResponse.$Properties);

        await appStore.requestMoment(momentMessage, frame);
        await appStore.requestPV(pvMessage, frame, true);

        expect(addFrame).toHaveBeenCalledTimes(2);
        expect(addFrame.mock.calls.map(call => call[1])).toEqual(["", ""]);
    });

    test.each([
        [false, 1],
        [true, 0]
    ])("match a moment image to the spatial reference that it was made from, unless a workspace restore runs (restoring: %s)", async (isLoadingWorkspace, matchCount) => {
        const momentImage = {frameInfo: {fileId: 8}, setSpatialReference: rs.fn()};
        rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "frames", "get").mockReturnValue([frame, momentImage] as unknown as FrameStore[]);
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue({success: true, openFileAcks: [{fileId: 8}]} as CARTA.MomentResponse.$Properties);
        // A class instance, so that MobX keeps it as it is instead of making an observable copy of it.
        const source = Object.assign(new (class {})(), frame, {addMomentImage: rs.fn()}) as unknown as FrameStore;
        appStore.spatialReference = source;
        appStore.isLoadingWorkspace = isLoadingWorkspace;
        appStore.shouldMatchMoment = true;

        try {
            await appStore.requestMoment(momentMessage, source, {shouldThrow: false});
        } finally {
            appStore.spatialReference = undefined as never;
            appStore.isLoadingWorkspace = false;
        }

        expect(momentImage.setSpatialReference).toHaveBeenCalledTimes(matchCount);
    });

    test("record the query of a HiPS image and return it, also when it has the file ID 0", async () => {
        const hipsImage = {frameInfo: {fileId: 0}} as unknown as FrameStore & {generation?: unknown};
        rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "getFrame").mockImplementation((fileId: number) => (fileId === 0 ? hipsImage : undefined));
        rs.spyOn(appStore.backendService, "requestRemoteFile").mockResolvedValue({success: true, openFileAck: {fileId: 0}} as CARTA.RemoteFileResponse.$Properties);

        const result = await appStore.loadRemoteFile({hips: "CDS/P/DSS2/red", width: 100, height: 80});

        expect(result).toBe(hipsImage);
        expect(hipsImage.generation).toEqual({request: {type: "hips", query: {hips: "CDS/P/DSS2/red", width: 100, height: 80}}});
    });

    describe("a HiPS query with a signal", () => {
        const query = {hips: "CDS/P/DSS2/red", width: 100, height: 80};

        test("throws the reason of the backend, without a message and with the dialog open", async () => {
            const alert = rs.spyOn(appStore.alertStore, "showAlert").mockImplementation(() => {});
            const toast = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
            const hideDialog = rs.spyOn(appStore.dialogStore, "hideDialog");
            rs.spyOn(appStore.backendService, "requestRemoteFile").mockResolvedValue({success: false, message: "Unknown survey"});

            await expect(appStore.loadRemoteFile({...query}, new AbortController().signal)).rejects.toThrow("Unknown survey");
            expect(alert).not.toHaveBeenCalled();
            expect(toast).not.toHaveBeenCalled();
            expect(hideDialog).not.toHaveBeenCalled();
        });

        test("closes an image that arrives after the signal is aborted", async () => {
            const abort = new AbortController();
            const addFrame = rs.spyOn(appStore, "addFrame");
            const closeFile = rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
            const request = rs.spyOn(appStore.backendService, "requestRemoteFile").mockImplementation(async message => {
                abort.abort();
                return {success: true, openFileAck: {fileId: message.fileId}} as CARTA.RemoteFileResponse.$Properties;
            });

            expect(await appStore.loadRemoteFile({...query}, abort.signal)).toBeUndefined();
            expect(addFrame).not.toHaveBeenCalled();
            expect(closeFile).toHaveBeenCalledWith(request.mock.calls[0][0].fileId);
        });
    });

    test("save the folder of an opened image as the last used folder, and not the folder of a generated image", () => {
        const saveFolder = rs.spyOn(appStore.fileBrowserStore, "saveStartingDirectory").mockImplementation(() => {});
        const ack = (fileId: number, name: string) => ({fileId, fileInfo: {name}, fileInfoExtended: {width: 10, height: 10, dimensions: 2, depth: 1, stokes: 1}});

        expect(appStore.addFrame(ack(31, "moment.fits"), "", false, "", true)).toBe(true);
        expect(saveFolder).not.toHaveBeenCalled();

        expect(appStore.addFrame(ack(32, "image.fits"), "some/folder", false, "")).toBe(true);
        expect(saveFolder).toHaveBeenCalledWith("some/folder");

        appStore.imageViewConfigStore.removeAllImages();
    });

    test("throw an ImageRequestCancelledError when the user cancels a PV request that is asked to throw", async () => {
        // The backend answers a cancelled PV request with success false, so the request is rejected with the message.
        const cancellingFrame = frame as unknown as {isRequestPVCancelling: boolean};
        rs.spyOn(appStore.backendService, "requestPV").mockImplementation(() => {
            cancellingFrame.isRequestPVCancelling = true;
            return Promise.reject("PV image generator cancelled.");
        });
        await expect(appStore.requestPV(pvMessage, frame, true, {shouldThrow: true})).rejects.toBeInstanceOf(ImageRequestCancelledError);

        cancellingFrame.isRequestPVCancelling = false;
        rs.spyOn(appStore.backendService, "requestPV").mockRejectedValue("PV generation failed");
        await expect(appStore.requestPV(pvMessage, frame, true, {shouldThrow: true})).rejects.toBe("PV generation failed");
    });
});
