import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {AppToaster} from "components/Shared";
import {RequestError} from "services";
import {AppStore, WidgetsStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {ImageRequestCancelledError} from "stores/ImageGeneration/ImageGenerationRequests";
import {PvGeneratorWidgetStore} from "stores/Widgets";

configure({safeDescriptors: false});

describe("AppStore requests that make moment and PV images", () => {
    const appStore = AppStore.Instance;
    const frame = withPlanes({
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
        setIsRequestPVCancelling: rs.fn(),
        unitOf: () => "K"
    }) as unknown as FrameStore;
    const momentMessage = {fileId: 5, regionId: -1, moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM], spectralRange: {min: 0, max: 9}, mask: CARTA.MomentMask.None, pixelRange: {min: 0, max: 0}, keep: true};
    const pvMessage = {fileId: 5, regionId: 1, width: 3, reverse: false, keep: true};
    const fitMessage = {
        fileId: 5,
        regionId: -1,
        initialValues: [],
        fixedParams: [],
        offset: 0,
        solver: CARTA.FittingSolverType.Qr,
        createModelImage: true,
        createResidualImage: false
    };
    const momentAnswer = (...fileIds: number[]) => ({outcome: {}, images: fileIds.map(fileId => ({output: {moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId}, outcome: {}, image: {fileId}}))});
    const cancelled = new RequestError("Cancelled", CARTA.ErrorCode.ERROR_CANCELLED);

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
        expect(AppToaster.show).toHaveBeenLastCalledWith(expect.objectContaining({message: "Moment images failed: Moment generation failed"}));
        await expect(appStore.requestMoment(momentMessage, frame, {shouldThrow: true})).rejects.toBe("Moment generation failed");
        expect(AppToaster.show).toHaveBeenCalledTimes(1);

        await expect(appStore.requestPV(pvMessage, frame, true)).resolves.toBeUndefined();
        expect(AppToaster.show).toHaveBeenCalledTimes(2);
        await expect(appStore.requestPV(pvMessage, frame, true, {shouldThrow: true})).rejects.toBe("PV generation failed");
        // A thrown error shows no toast.
        expect(AppToaster.show).toHaveBeenCalledTimes(2);
    });

    test("throw an ImageRequestCancelledError for a cancelled request, only when they are asked to throw", async () => {
        rs.spyOn(appStore.backendService, "requestMoment").mockRejectedValue(cancelled);
        rs.spyOn(appStore.backendService, "requestPV").mockRejectedValue(cancelled);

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

        await expect(appStore.requestPV({...pvMessage, regionId: 2}, frame, true)).rejects.toThrow("The image has no region 2");
        expect(requestPV).not.toHaveBeenCalled();

        await expect(appStore.requestPV({...pvMessage, regionId: 2}, frame, true, {input: {region: {shape: regionShape, owner: frame}}})).resolves.toBeUndefined();
        expect(requestPV.mock.calls[0][0].selection?.region).toEqual({regionType: CARTA.RegionType.LINE, controlPoints: regionShape.controlPoints, rotationDegrees: 90, referenceFileId: 5});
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
            return Promise.resolve({outcome: {}, image: {fileId: 9}});
        });
        const pvImage = {frameInfo: {fileId: 9}} as unknown as FrameStore;
        rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "frames", "get").mockReturnValue([pvImage]);

        await appStore.requestPV(pvMessage, movingFrame, true);

        expect(pvImage.generation?.request).toEqual(
            expect.objectContaining({
                input: expect.objectContaining({
                    region: {
                        shape: {
                            regionType: CARTA.RegionType.LINE,
                            controlPoints: [
                                {x: 1, y: 1},
                                {x: 8, y: 8}
                            ],
                            rotation: 45
                        },
                        owner: movingFrame
                    }
                })
            })
        );
    });

    describe("record the plane of the source", () => {
        /** A source on channel 2 and Stokes 1, which shows channel 0 and Stokes 0 once the request is sent. */
        const movingSource = () => withPlanes(Object.assign({}, frame, {addMomentImage: rs.fn(), addPvImage: rs.fn(), resetFitting: rs.fn(), addFittingModelImage: rs.fn()}), {channel: 2, stokes: 1}) as unknown as FrameStore;
        const showFirstPlane = (source: FrameStore) => Object.assign(source, {chosen: {channel: 0, stokes: 0}});

        test.each([
            ["moment", undefined, {channel: 2, stokes: 1}],
            ["PV", undefined, {channel: 2, stokes: 1}],
            ["moment", {channel: 4, stokes: 3}, {channel: 4, stokes: 3}],
            ["PV", {channel: 4, stokes: 3}, {channel: 4, stokes: 3}]
        ] as const)("of a %s request with the plane option %p as %p", async (kind, plane, recorded) => {
            const source = movingSource();
            const image = {frameInfo: {fileId: 9}} as unknown as FrameStore;
            rs.spyOn(appStore, "addFrame").mockReturnValue(true);
            rs.spyOn(appStore, "frames", "get").mockReturnValue([image]);
            rs.spyOn(appStore.backendService, "requestMoment").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve(momentAnswer(9));
            });
            rs.spyOn(appStore.backendService, "requestPV").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve({outcome: {}, image: {fileId: 9}});
            });
            const options = {input: plane && {plane: planeToSend(source, plane)}};

            if (kind === "moment") {
                await appStore.requestMoment(momentMessage, source, options);
            } else {
                await appStore.requestPV(pvMessage, source, true, options);
            }

            expect(image.generation?.request).toMatchObject({input: {plane: recorded}});
        });

        test.each([
            [undefined, {channel: 2, stokes: 1}],
            [
                {channel: 4, stokes: 3},
                {channel: 4, stokes: 3}
            ]
        ])("of an image fitting with the plane %p as %p", async (plane, recorded) => {
            const source = movingSource();
            const model = {frameInfo: {fileId: 9}} as unknown as FrameStore;
            rs.spyOn(appStore, "getFrame").mockImplementation((fileId: number) => (fileId === 5 ? source : fileId === 9 ? model : undefined) as FrameStore);
            rs.spyOn(appStore, "addFrame").mockReturnValue(true);
            rs.spyOn(appStore.imageFittingStore, "setResultString").mockImplementation(() => {});
            rs.spyOn(appStore.backendService, "requestFitting").mockImplementation(() => {
                showFirstPlane(source);
                return Promise.resolve({outcome: {}, modelImage: {fileId: 9}});
            });

            await appStore.requestFitting(fitMessage, {input: plane && {plane: planeToSend(source, plane)}});

            expect(model.generation?.request).toMatchObject({input: {plane: recorded}});
        });
    });

    test("add moment and PV images with no folder, whatever folder the file browser shows", async () => {
        rs.spyOn(appStore.fileBrowserStore, "startingDirectory", "get").mockReturnValue("some/folder");
        const addFrame = rs.spyOn(appStore, "addFrame").mockReturnValue(false);
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue(momentAnswer(8));
        rs.spyOn(appStore.backendService, "requestPV").mockResolvedValue({outcome: {}, image: {fileId: 9}});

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
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue(momentAnswer(8));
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

    test("open a HiPS image for a script only while it is wanted, and leave the errors to the script", async () => {
        const hipsImage = {frameInfo: {fileId: 0}} as unknown as FrameStore;
        const added = rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "getFrame").mockReturnValue(hipsImage);
        const closed = rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        const alerted = rs.spyOn(appStore.alertStore, "showAlert");
        const requested = rs.spyOn(appStore.backendService, "requestRemoteFile").mockResolvedValue({success: true, openFileAck: {fileId: 7}} as CARTA.RemoteFileResponse.$Properties);

        expect(await appStore.loadRemoteFile({}, () => true)).toBe(hipsImage);
        added.mockClear();
        expect(await appStore.loadRemoteFile({}, () => false)).toBeUndefined();
        expect(added).not.toHaveBeenCalled();
        expect(closed).toHaveBeenCalledWith(7);

        requested.mockRejectedValue(new Error("No such survey"));
        await expect(appStore.loadRemoteFile({}, () => true)).rejects.toThrow("No such survey");
        expect(alerted).not.toHaveBeenCalled();
        await expect(appStore.loadRemoteFile({})).rejects.toThrow("No such survey");
        expect(alerted).toHaveBeenCalledTimes(1);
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

    test("reserve a file ID for each new image before they ask for it", async () => {
        const sent = rs.spyOn(appStore.backendService, "requestMoment").mockRejectedValue(cancelled);
        const sentPv = rs.spyOn(appStore.backendService, "requestPV").mockRejectedValue(cancelled);
        await appStore.requestMoment({...momentMessage, moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM, CARTA.Moment.MEDIAN_COORDINATE]}, frame);
        await appStore.requestPV(pvMessage, frame, true);

        const outputs = sent.mock.calls[0][0].outputs!;
        const first = outputs[0].fileId!;
        expect(outputs).toEqual([
            {moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId: first},
            {moment: CARTA.Moment.MEDIAN_COORDINATE, fileId: first + 1}
        ]);
        expect(sentPv.mock.calls[0][0].outputFileId).toBe(first + 2);
    });

    test("give each image its own moment, and say which moment has none", async () => {
        const maximum = {frameInfo: {fileId: 8}} as unknown as FrameStore;
        rs.spyOn(appStore, "addFrame").mockReturnValue(true);
        rs.spyOn(appStore, "frames", "get").mockReturnValue([maximum]);
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue({
            outcome: {},
            images: [
                {output: {moment: CARTA.Moment.MEDIAN_COORDINATE, fileId: 7}, outcome: {code: CARTA.ErrorCode.ERROR_INVALID_REQUEST, message: "It needs a mask"}},
                {output: {moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId: 8}, outcome: {}, image: {fileId: 8}}
            ]
        });
        const source = {...frame, addMomentImage: rs.fn()} as unknown as FrameStore;

        await expect(appStore.requestMoment(momentMessage, source)).resolves.toEqual([maximum]);

        expect(maximum.generation?.moment).toBe(CARTA.Moment.MAX_OF_THE_SPECTRUM);
        expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({message: "Median coordinate: It needs a mask"}));
    });

    test("close the images that are no longer wanted", async () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue({...frame, resetFitting: rs.fn()} as unknown as FrameStore);
        const addFrame = rs.spyOn(appStore, "addFrame");
        const closeFile = rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.backendService, "requestMoment").mockResolvedValue(momentAnswer(8, 9));
        rs.spyOn(appStore.backendService, "requestPV").mockResolvedValue({outcome: {}, image: {fileId: 10}});
        rs.spyOn(appStore.backendService, "requestFitting").mockResolvedValue({outcome: {}, modelImage: {fileId: 11}});
        const options = {isStillWanted: () => false};

        await appStore.requestMoment(momentMessage, frame, options);
        await appStore.requestPV(pvMessage, frame, true, options);
        await appStore.requestFitting(fitMessage, options);

        expect(closeFile.mock.calls.map(([fileId]) => fileId)).toEqual([8, 9, 10, 11]);
        expect(addFrame).not.toHaveBeenCalled();
    });

    test("show no error for a fit that the user cancels", async () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue({...frame, resetFitting: rs.fn()} as unknown as FrameStore);
        rs.spyOn(appStore.backendService, "requestFitting").mockRejectedValue(cancelled);
        await expect(appStore.requestFitting(fitMessage)).resolves.toEqual([]);
        expect(AppToaster.show).not.toHaveBeenCalled();
    });
});

describe("AppStore PV previews", () => {
    const appStore = AppStore.Instance;
    const id = "pv-generator-4";
    const frame = withPlanes({frameInfo: {fileId: 5}, resetPvRequestState: rs.fn(), setIsRequestPVCancelling: rs.fn()}) as unknown as FrameStore;
    const pixels = new Float32Array([1]);
    const answer = {previewId: 4, outcome: {}, pixels: {width: 1, height: 1}};
    // A class instance, so that MobX keeps it as it is instead of making an observable copy of it.
    const makePreviewFrame = () => Object.assign(new (class {})(), {updatePreviewData: rs.fn()}) as unknown as FrameStore;

    const createGenerator = () => {
        const generator = new PvGeneratorWidgetStore();
        WidgetsStore.Instance.pvGeneratorWidgets.set(id, generator);
        return generator;
    };

    beforeEach(() => {
        rs.spyOn(AppToaster, "show").mockImplementation(() => Promise.resolve());
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(appStore.tileService, "decompressPreview").mockResolvedValue(pixels);
    });

    afterEach(() => {
        WidgetsStore.Instance.pvGeneratorWidgets.delete(id);
        rs.restoreAllMocks();
    });

    test("open a window with the first image, and use it for the next one", async () => {
        const generator = createGenerator();
        const previewFrame = makePreviewFrame();
        const addPreviewFrame = rs.spyOn(appStore, "addPreviewFrame").mockReturnValue(previewFrame);
        const openViewer = rs.spyOn(WidgetsStore.Instance, "openPvPreviewViewer").mockImplementation(() => {});
        rs.spyOn(appStore.backendService, "requestPvPreview").mockResolvedValue(answer);

        expect(await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 2)).toBe(true);
        expect(addPreviewFrame).toHaveBeenCalledWith(answer, pixels, 5, generator);
        expect(generator.pvCutRegionId).toBe(2);
        await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 3);

        expect(openViewer).toHaveBeenCalledTimes(1);
        expect(generator.previewFrame?.updatePreviewData).toHaveBeenCalledWith(answer, pixels);
        expect(generator.pvCutRegionId).toBe(3);
    });

    test("are made with the masks of an earlier request, and the image gets its own back", async () => {
        const generator = createGenerator();
        rs.spyOn(appStore, "addPreviewFrame").mockReturnValue(makePreviewFrame());
        rs.spyOn(WidgetsStore.Instance, "openPvPreviewViewer").mockImplementation(() => {});
        const order: unknown[] = [];
        rs.spyOn(appStore, "sendMasks").mockImplementation(async (_frame, masks) => void order.push(masks) as never);
        rs.spyOn(appStore.backendService, "requestPvPreview").mockImplementation(async () => void order.push("preview") ?? (answer as never));
        const masks = [{stokes: 0, min: 1, max: undefined, isInsideHidden: false}];
        const masked = frame.pixelChanges.of({masks, axisPositions: new Map()});
        await appStore.requestPreviewPV({previewId: 4}, masked, id, 2);
        expect(order).toEqual([masks, "preview", []]);
        await appStore.updatePreviewPV({previewId: 4}, generator, masked);
        expect(order).toEqual([masks, "preview", [], masks, "preview", []]);
    });

    test("stay as they are after a failure, which is shown, and after a cancel, which is not", async () => {
        const generator = createGenerator();
        generator.setPreviewFrame(makePreviewFrame());
        generator.setPvCutRegionId(2);
        const request = rs.spyOn(appStore.backendService, "requestPvPreview").mockRejectedValue(new RequestError("Too large", CARTA.ErrorCode.ERROR_OUT_OF_MEMORY));

        expect(await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 3)).toBe(false);
        expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({message: "Could not make the PV preview: Too large"}));
        request.mockRejectedValue(new RequestError("", CARTA.ErrorCode.ERROR_CANCELLED));
        await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 3);

        expect(AppToaster.show).toHaveBeenCalledTimes(1);
        expect(generator.previewFrame).not.toBeNull();
        expect(generator.pvCutRegionId).toBe(2);
    });

    test("do not go back to an older image that is decompressed later", async () => {
        const generator = createGenerator();
        generator.setPreviewFrame(makePreviewFrame());
        rs.spyOn(appStore.backendService, "requestPvPreview").mockResolvedValue(answer);
        let finishFirst = (_pixels: Float32Array) => {};
        const [older, newer] = [new Float32Array([1]), new Float32Array([2])];
        rs.spyOn(appStore.tileService, "decompressPreview")
            .mockReturnValueOnce(new Promise(resolve => (finishFirst = resolve)))
            .mockResolvedValueOnce(newer);

        const first = appStore.updatePreviewPV({previewId: 4, isDraft: true}, generator);
        await appStore.updatePreviewPV({previewId: 4, isDraft: false}, generator);
        finishFirst(older);
        await first;

        expect((generator.previewFrame?.updatePreviewData as ReturnType<typeof rs.fn>).mock.calls).toEqual([[answer, newer]]);
    });

    test("give the error to a script in place of a message for the user", async () => {
        createGenerator();
        const error = new RequestError("Too large", CARTA.ErrorCode.ERROR_OUT_OF_MEMORY);
        rs.spyOn(appStore.backendService, "requestPvPreview").mockRejectedValue(error);
        const onFailure = rs.fn();

        expect(await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 3, onFailure)).toBe(false);
        expect(onFailure).toHaveBeenCalledWith(error);
        expect(AppToaster.show).not.toHaveBeenCalled();
    });

    test("are updating until the newest request has ended, and count the images that they show", async () => {
        const generator = createGenerator();
        generator.setPreviewFrame(makePreviewFrame());
        const answers: ((image: typeof answer) => void)[] = [];
        rs.spyOn(appStore.backendService, "requestPvPreview").mockImplementation(() => new Promise(resolve => answers.push(resolve)));

        const first = appStore.updatePreviewPV({previewId: 4}, generator);
        const second = appStore.updatePreviewPV({previewId: 4}, generator);
        answers[0](answer);
        await first;
        expect([generator.isPreviewUpdating, generator.previewUpdateCount]).toEqual([true, 1]);
        expect(appStore.pendingDrawing).toEqual(["pvPreview"]);
        answers[1](answer);
        await second;
        expect([generator.isPreviewUpdating, generator.previewUpdateCount]).toEqual([false, 2]);

        rs.spyOn(appStore.backendService, "requestPvPreview").mockRejectedValue(new RequestError("The line is outside"));
        await appStore.updatePreviewPV({previewId: 4}, generator);
        expect([generator.isPreviewUpdating, generator.previewUpdateCount]).toEqual([false, 2]);
    });

    test("tell about a failure when the line stays, not while the user moves it", async () => {
        const generator = createGenerator();
        generator.setPreviewFrame(makePreviewFrame());
        rs.spyOn(appStore.backendService, "requestPvPreview").mockRejectedValue(new RequestError("The line is outside"));
        await appStore.updatePreviewPV({previewId: 4, isDraft: true}, generator);
        expect(AppToaster.show).not.toHaveBeenCalled();
        await appStore.updatePreviewPV({previewId: 4, isDraft: false}, generator);
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
    });

    test("close the small cube when the widget is closed first", async () => {
        createGenerator();
        const close = rs.spyOn(appStore.backendService, "closePvPreview").mockReturnValue(true);
        rs.spyOn(appStore.backendService, "requestPvPreview").mockImplementation(() => {
            WidgetsStore.Instance.pvGeneratorWidgets.delete(id);
            return Promise.resolve(answer);
        });
        expect(await appStore.requestPreviewPV({previewId: 4}, frame.requested.pixels, id, 2)).toBe(false);
        expect(close).toHaveBeenCalledWith(4);
    });
});
