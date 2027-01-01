import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {ConnectionStatus} from "enums";
import {Deferred, RequestError} from "services";
import type {AppStore} from "stores/AppStore/AppStore";
import {axisPositionMessagesOf, type AxisPositions, type FrameStore, type ImageGeneration, type ImageMask} from "stores/Frame";
import {inputOf, withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import type {CalculationInput, ChannelRange} from "stores/ImageGeneration/CalculationInput";
import {type WorkspaceFileLocation, WorkspaceRecoveryAction, type WorkspaceRecoveryChoice} from "stores/Workspace/WorkspaceRecoveryStore";

import {SessionRestoreStore, withClosedSources} from "./SessionRestoreStore";

const LINE = {
    regionType: CARTA.RegionType.LINE,
    controlPoints: [
        {x: 1, y: 2},
        {x: 3, y: 4}
    ],
    rotation: 0
};

function makeFrame(fileId: number, name: string, settings: object = {}): FrameStore {
    const {description, masks, ...others} = settings as {description?: CARTA.ImageDescription.$Properties; masks?: ImageMask[]};
    const frame = {
        frameInfo: {fileId, directory: "data", hdu: "", lelExpr: false, renderMode: 0, generated: false, fileInfo: {name}, fileInfoExtended: {width: 10, height: 20, depth: 5, stokes: 1}},
        stokesFiles: [],
        hasAipsBeamSupport: false,
        setFile: rs.fn(),
        get axesSelection() {
            return description && {...description.selectedAxes, positions: axisPositionMessagesOf(frame.chosen.pixels.axisPositions)};
        },
        ...others
    } as unknown as FrameStore;
    return withPlanes(frame, {description, masks});
}

function makeGenerated(fileId: number, name: string, generation: ImageGeneration): FrameStore {
    const frame = makeFrame(fileId, name, {generation});
    frame.frameInfo.generated = true;
    // The message that made the image
    const request = generation?.request;
    if (request?.type === "moment") {
        request.message.outputs?.push({moment: generation.moment, fileId});
    } else if (request?.type === "pv") {
        request.message.outputFileId = fileId;
    } else if (request?.type === "fitting") {
        request.message[generation.fittingImage === "model" ? "modelFileId" : "residualFileId"] = fileId;
    }
    return frame;
}

const MomentRequest = (source: FrameStore, changes: object = {}) => ({
    type: "moment" as const,
    message: {selection: {fileId: source.frameInfo.fileId, channels: {min: 1, max: 3}}, outputs: [] as CARTA.MomentOutput.$Properties[], restFreq: 1.4e9, keep: false},
    input: {...inputOf(source, {channel: 2, channels: {min: 1, max: 3}, ...changes})} as CalculationInput & {channels: ChannelRange},
    regionId: -1,
    moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, CARTA.Moment.MAX_OF_THE_SPECTRUM],
    mask: CARTA.MomentMask.None,
    pixelRange: {min: 0, max: 0},
    restFreq: 1.4e9
});
const FitRequest = (source: FrameStore) => ({
    type: "fitting" as const,
    message: {plane: {fileId: source.frameInfo.fileId}} as CARTA.FittingCalculation.$Properties,
    input: inputOf(source),
    regionId: -1,
    initialValues: [],
    fixedParams: [],
    offset: 0,
    solver: CARTA.FittingSolverType.Cholesky
});
const PvRequest = (source: FrameStore, regionShapeOwner: FrameStore) => ({
    type: "pv" as const,
    message: {selection: {fileId: source.frameInfo.fileId, region: {referenceFileId: regionShapeOwner.frameInfo.fileId}}, keep: false} as CARTA.PvCalculation.$Properties,
    input: inputOf(source, {region: {shape: LINE, owner: regionShapeOwner}}),
    regionId: 1,
    width: 3,
    reverse: false
});

describe("SessionRestoreStore", () => {
    let frames: FrameStore[];
    let store: SessionRestoreStore;
    let log: string[];
    let failingFiles: Set<string>;
    let appStore: ReturnType<typeof makeAppStore>;
    /** The answers that a test holds back, by the name of the request. */
    let held: Map<string, Deferred<unknown>>;

    const flush = async () => {
        for (let i = 0; i < 20; i++) {
            await Promise.resolve();
        }
        await new Promise(resolve => setTimeout(resolve, 0));
        await new Promise(resolve => setTimeout(resolve, 0));
    };

    function makeAppStore() {
        const answer = (name: string, result: unknown = {}) => {
            log.push(name);
            const deferred = held.get(name);
            return deferred ? deferred.promise.then(() => result) : Promise.resolve(result);
        };
        const open = (name: string, fileId: number) =>
            failingFiles.has(name)
                ? (log.push(`open ${fileId}`), Promise.reject(new RequestError("File not found", CARTA.ErrorCode.ERROR_NOT_FOUND)))
                : answer(`open ${fileId}`, {fileInfoExtended: {width: 10, height: 20, depth: 5, stokes: 1}});
        return {
            get frames() {
                return frames;
            },
            backendService: {
                connectionNumber: 1,
                connectionStatus: ConnectionStatus.ACTIVE,
                loadFile: rs.fn((_directory: string, name: string, _hdu: string, fileId: number, _isExpression?: boolean): Promise<object> => open(name, fileId)),
                loadStokeFiles: rs.fn((_files: unknown, fileId: number) => open("", fileId).then(openFileAck => ({openFileAck}))),
                loadCatalogFile: rs.fn((_directory: string, name: string, fileId: number) => (failingFiles.has(name) ? Promise.reject(new RequestError("File not found")) : answer(`catalog ${fileId}`))),
                requestRemoteFile: rs.fn((message: CARTA.RemoteFileRequest.$Properties) => answer(`remote ${message.fileId}`)),
                requestMoment: rs.fn(
                    (message: CARTA.MomentCalculation.$Properties): Promise<CARTA.MomentCalculationAck.$Properties> =>
                        answer(`moment ${message.outputs?.map(({fileId}) => fileId)} of ${message.selection?.fileId}`, {images: []}) as Promise<object>
                ),
                requestPV: rs.fn((message: CARTA.PvCalculation.$Properties) => answer(`pv ${message.outputFileId} of ${message.selection?.fileId} on ${message.selection?.region?.referenceFileId}`)),
                requestFitting: rs.fn((message: CARTA.FittingCalculation.$Properties) => answer(`fit ${message.modelFileId},${message.residualFileId} of ${message.plane?.fileId}`)),
                closeFile: rs.fn((fileId: number) => log.push(`close ${fileId}`)),
                closeCatalogFile: rs.fn((fileId: number) => log.push(`close catalog ${fileId}`)),
                cancelMessages: rs.fn()
            },
            catalogStore: {
                catalogProfileStores: new Map<number, object>(),
                requestInterruptedRows: rs.fn((fileId: number) => log.push(`rows ${fileId}`)),
                reloadRows: rs.fn((fileId: number) => log.push(`reload ${fileId}`)),
                imageIdOf: rs.fn((_fileId: number) => 0),
                close: rs.fn((fileId: number) => appStore.catalogStore.catalogProfileStores.delete(fileId))
            },
            fileBrowserStore: {cancelFilePick: rs.fn()},
            widgetsStore: {pvGeneratorWidgets: new Map<string, object>()},
            sendMasks: rs.fn((frame: FrameStore, masks: readonly {min?: number}[]) => answer(`mask ${frame.frameInfo.fileId} from ${masks.map(({min}: {min?: number}) => min)}`)),
            sendWith: rs.fn(({masks, axisPositions}: {masks: readonly ImageMask[]; axisPositions: AxisPositions}, send: () => Promise<unknown>) => {
                if (masks.length) {
                    log.push(`with mask from ${masks.map(({min}) => min)}`);
                }
                if (axisPositions.size) {
                    log.push(`at ${Array.from(axisPositions)}`);
                }
                return send();
            }),
            showRestoredImage: rs.fn((frame: FrameStore, _hasChanged: boolean) => log.push(`show ${frame.frameInfo.fileId}`)),
            closeFile: rs.fn((frame: FrameStore) => (frames = frames.filter(other => other !== frame))),
            showRestoreFailure: rs.fn()
        };
    }

    const lose = () => {
        appStore.backendService.connectionStatus = ConnectionStatus.CLOSED;
        store.suspend();
    };
    const reconnect = () => {
        appStore.backendService.connectionStatus = ConnectionStatus.ACTIVE;
        appStore.backendService.connectionNumber++;
        return store.restore();
    };

    const retry: WorkspaceRecoveryChoice = {action: WorkspaceRecoveryAction.Retry};
    const skip: WorkspaceRecoveryChoice = {action: WorkspaceRecoveryAction.Skip};
    const repoint = (filename: string, directory = "moved"): WorkspaceRecoveryChoice => ({action: WorkspaceRecoveryAction.Repoint, location: {directory, filename} satisfies WorkspaceFileLocation});

    /** Waits for the question about what failed, answers it, and returns what it said. */
    const choose = async (...choices: WorkspaceRecoveryChoice[]) => {
        await flush();
        const recovery = store.recovery!;
        expect(recovery.items).toHaveLength(choices.length);
        choices.forEach((choice, index) => recovery.setChoice(index, choice));
        recovery.continue();
        await flush();
        return recovery.items;
    };

    beforeEach(() => {
        frames = [];
        log = [];
        failingFiles = new Set();
        held = new Map();
        appStore = makeAppStore();
        store = new SessionRestoreStore(appStore as unknown as AppStore);
    });

    test("opens files, expressions and Stokes files again with their file IDs, before anything else", async () => {
        const complex = makeFrame(4, "AMPLITUDE(vis.image)");
        complex.frameInfo.openedFilename = "vis.image";
        const expression = makeFrame(7, "2 * 'a.fits'");
        expression.frameInfo.lelExpr = true;
        const stokes = makeFrame(9, "a_IQ.fits", {stokesFiles: [{file: "a_I.fits"}, {file: "a_Q.fits"}]});
        const remote = makeGenerated(2, "remote_file1.fits", {request: {type: "hips", query: {hips: "CDS/P/DSS2"}}});
        frames = [remote, complex, expression, stokes];
        lose();
        await reconnect();

        expect(appStore.backendService.loadFile.mock.calls).toEqual([
            ["data", "vis.image", "", 4, false, false, undefined],
            ["data", "2 * 'a.fits'", "", 7, true, false, undefined]
        ]);
        expect(appStore.backendService.loadStokeFiles).toHaveBeenCalledWith(stokes.stokesFiles, 9, 0);
        expect(appStore.backendService.requestRemoteFile).toHaveBeenCalledWith({hips: "CDS/P/DSS2", fileId: 2});
        expect(remote.frameInfo.fileInfo.name).toBe("remote_file1.fits");
        expect(log.slice(0, 4)).toEqual(["open 4", "open 7", "open 9", "remote 2"]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
        expect([store.isRunning, appStore.showRestoredImage.mock.calls.length, appStore.showRestoreFailure.mock.calls.length]).toEqual([false, 4, 0]);
    });

    test("no image is available from the loss of the connection until it is there again", async () => {
        const [a, b] = [makeFrame(0, "a.fits"), makeFrame(1, "b.fits")];
        frames = [a, b];
        held.set("open 1", new Deferred());
        expect(store.isAvailable(a)).toBe(true);
        lose();
        expect([a, b].map(frame => store.isAvailable(frame))).toEqual([false, false]);

        const restored = reconnect();
        await flush();
        expect([a, b].map(frame => store.isAvailable(frame))).toEqual([true, false]);
        expect([store.isRunning, store.progress]).toEqual([true, 0.5]);
        held.get("open 1")!.resolve(undefined);
        await restored;
        expect([store.isAvailable(b), store.isRunning]).toEqual([true, false]);
    });

    test("makes only the images that are still open, with their own file IDs", async () => {
        const cube = makeFrame(0, "cube.fits");
        // The mask was converted from another unit with the beams of the time of the request.
        const request = MomentRequest(cube, {mask: CARTA.MomentMask.Include, pixelRange: {min: 5, max: 9}, pixelRangeUnit: "K"});
        Object.assign(request.message, {mask: CARTA.MomentMask.Include, pixelRanges: [{min: 0.5, max: 0.9}]});
        // The other moment image was closed.
        request.message.outputs.push({moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, fileId: 5});
        const max = makeGenerated(6, "max", {request, moment: CARTA.Moment.MAX_OF_THE_SPECTRUM});
        const residual = makeGenerated(9, "residual", {request: FitRequest(max), fittingImage: "residual"});
        const model = makeGenerated(8, "model", {request: residual.generation!.request, fittingImage: "model"});
        frames = [residual, max, cube, model];
        lose();
        await reconnect();

        expect(appStore.backendService.requestMoment.mock.calls[0][0]).toEqual({
            outputs: [{moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId: 6}],
            selection: {fileId: 0, channels: {min: 1, max: 3}},
            restFreq: 1.4e9,
            mask: CARTA.MomentMask.Include,
            pixelRanges: [{min: 0.5, max: 0.9}],
            keep: true
        });
        expect(log.filter(entry => !entry.startsWith("show"))).toEqual(["open 0", "moment 6 of 0", "fit 8,9 of 6"]);
        expect(frames).toHaveLength(4);
    });

    test("opens closed sources in the background, in the order of what is made from them, and closes them at the end", async () => {
        const expression = makeFrame(0, "2 * 'a.fits'");
        const moment = makeGenerated(3, "moment", {request: MomentRequest(expression), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(5, "fit", {request: FitRequest(moment), fittingImage: "model"});
        const cube = makeFrame(1, "cube.fits");
        const other = makeFrame(2, "other.fits");
        const pv = makeGenerated(6, "pv", {request: PvRequest(cube, other)});
        // The expression, the moment image and the image with the line were closed.
        frames = [cube, fit, pv];
        expect(withClosedSources(frames)).toHaveLength(6);
        held.set("moment 3 of 0", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        expect(log).not.toContain("fit 5,undefined of 3");
        expect(log).toContain("pv 6 of 1 on 2");
        expect(log.filter(entry => entry.startsWith("close"))).toEqual([]);
        expect(store.task).toContain("pv");

        held.get("moment 3 of 0")!.resolve(undefined);
        await restored;
        expect(log).toContain("fit 5,undefined of 3");
        expect(log.slice(-3).sort()).toEqual(["close 0", "close 2", "close 3"]);
        // Nothing asks for the view of a closed image.
        expect(appStore.showRestoredImage.mock.calls.map(([frame]) => frame.frameInfo.fileId).sort()).toEqual([1, 5, 6]);
    });

    test("asks about an image whose file is gone, and a skip closes it with what was made from it", async () => {
        const [gone, there] = [makeFrame(0, "gone.fits"), makeFrame(1, "there.fits")];
        const moment = makeGenerated(2, "moment", {request: MomentRequest(gone), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(3, "fit", {request: FitRequest(moment), fittingImage: "model"});
        const pv = makeGenerated(4, "pv", {request: PvRequest(there, there)});
        frames = [gone, there, moment, fit, pv];
        appStore.catalogStore.catalogProfileStores.set(1, {isFileBasedCatalog: false, catalogInfo: {fileInfo: {name: "VizieR"}}});
        failingFiles.add("gone.fits");
        lose();
        const restored = reconnect();
        await flush();
        // The question comes when all others are there. Nothing is closed yet.
        expect([store.isRunning, frames.length, store.isAvailable(pv)]).toEqual([true, 5, true]);
        const [item] = await choose(skip);
        expect(item).toMatchObject({subject: "gone.fits", label: "The image gone.fits", reason: "File not found", repointKind: "image", canRetry: true, dependents: ["moment", "fit", "the catalog VizieR"]});

        await restored;
        expect(frames).toEqual([there, pv]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
        expect(appStore.backendService.requestMoment).not.toHaveBeenCalled();
        // The user has chosen it, so no message follows.
        expect([store.isRunning, store.recovery, appStore.showRestoreFailure.mock.calls.length]).toEqual([false, undefined, 0]);
    });

    test("a retry opens the file again, and then makes what was made from it", async () => {
        const gone = makeFrame(0, "gone.fits");
        const there = makeFrame(1, "there.fits");
        const moment = makeGenerated(2, "moment", {request: MomentRequest(gone), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [gone, there, moment];
        failingFiles.add("gone.fits");
        lose();
        const restored = reconnect();
        // The file is still not there the first time, so the question comes again.
        await choose(retry);
        failingFiles.clear();
        await choose(retry);
        await restored;
        expect(log.filter(entry => !entry.startsWith("show"))).toEqual(["open 0", "open 1", "open 0", "open 0", "moment 2 of 0"]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
        expect(frames).toHaveLength(3);
    });

    test("opens the file that the user chose, and refuses one of another size, coordinates or unit", async () => {
        const gone = makeFrame(0, "gone.fits");
        gone.frameInfo.hdu = "2";
        gone.frameInfo.openedFilename = "gone.fits";
        Object.assign(gone.frameInfo.fileInfoExtended, {astFrameSet: "ast", description: {unit: "Jy/beam"}});
        const moment = makeGenerated(2, "moment", {request: MomentRequest(gone), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [gone, moment];
        failingFiles.add("gone.fits");
        const same = {width: 10, height: 20, depth: 5, stokes: 1, astFrameSet: "ast", description: {unit: "Jy/beam"}};
        const openAs = (fileInfoExtended: object) => appStore.backendService.loadFile.mockImplementationOnce((_directory, name) => Promise.resolve({fileInfo: {name}, fileInfoExtended}));
        lose();
        const restored = reconnect();
        await flush();

        openAs({...same, depth: 6});
        await choose(repoint("size.fits"));
        openAs({...same, astFrameSet: "other"});
        const [size] = await choose(repoint("sky.fits"));
        openAs({...same, description: {unit: "K"}});
        const [sky] = await choose(repoint("unit.fits"));
        openAs(same);
        const [unit] = await choose(repoint("moved.fits"));
        await restored;

        expect(size).toMatchObject({label: "The image gone.fits from size.fits", reason: "size.fits has another size"});
        expect([sky.reason, unit.reason]).toEqual(["sky.fits has other coordinates or another unit", "unit.fits has other coordinates or another unit"]);
        expect(log.filter(entry => entry === "close 0")).toHaveLength(3);
        expect(appStore.backendService.loadFile.mock.calls.at(-1)).toEqual(["moved", "moved.fits", "", 0, false, false, undefined]);
        expect((gone.setFile as ReturnType<typeof rs.fn>).mock.calls).toEqual([[{directory: "moved", filename: "moved.fits", hdu: ""}, {name: "moved.fits"}, same, []]]);
        expect(log.at(-2)).toBe("moment 2 of 0");
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
    });

    test.each([
        ["a FITS image with another size", CARTA.FileType.FITS, 101, 5, true],
        ["a Zarr image with another size, which is an estimate", 7, 101, 5, false],
        ["a Zarr image with another date", 7, 100, 6, true]
    ])("%s", async (_name, type, size, date, hasChanged) => {
        const frame = makeFrame(0, "sky");
        Object.assign(frame.frameInfo.fileInfo, {type, size: 100, date: 5});
        frames = [frame];
        const shape = {width: 10, height: 20, depth: 5, stokes: 1};
        appStore.backendService.loadFile.mockResolvedValueOnce({fileInfo: {name: "sky", type, size, date}, fileInfoExtended: shape});
        lose();
        await reconnect();
        expect(appStore.showRestoredImage.mock.calls).toEqual([[frame, hasChanged]]);
    });

    test("an image of a file that was written again has new pixels, and so has what was made from it", async () => {
        const [same, written, moved] = [makeFrame(0, "same.fits"), makeFrame(1, "written.fits"), makeFrame(3, "moved.fits")];
        [same, written, moved].forEach(({frameInfo}) => Object.assign(frameInfo.fileInfo, {size: 100, date: 5}));
        const moment = makeGenerated(2, "moment", {request: MomentRequest(written), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [same, written, moment, moved];
        const shape = {width: 10, height: 20, depth: 5, stokes: 1};
        appStore.backendService.loadFile.mockImplementation((_directory, name) =>
            Promise.resolve({fileInfo: {name, size: 100, date: name === "same.fits" ? 5 : 6}, fileInfoExtended: {...shape, astFrameSet: name === "moved.fits" ? "other" : undefined}, beamTable: [{majorAxis: 1}]})
        );
        lose();
        const restored = reconnect();
        const [{reason}] = await choose(skip);
        await restored;
        expect(reason).toBe("the file has other coordinates or another unit now");
        expect(new Map(appStore.showRestoredImage.mock.calls.map(([frame, hasChanged]) => [frame.frameInfo.fileId, hasChanged]))).toEqual(
            new Map([
                [0, false],
                [1, true],
                [2, true]
            ])
        );
        expect(written.setFile).toHaveBeenCalledTimes(1);
        expect(same.setFile).not.toHaveBeenCalled();
    });

    test("an image has new pixels also if the connection was lost again before it was made", async () => {
        const written = makeFrame(1, "written.fits");
        const {fileInfo} = written.frameInfo;
        Object.assign(fileInfo, {size: 100, date: 5});
        // The image takes over what the file is now, so the next connection sees no difference.
        written.setFile = rs.fn((_source, info) => Object.assign(fileInfo, info));
        const moment = makeGenerated(2, "moment", {request: MomentRequest(written), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(3, "fit", {request: FitRequest(moment), fittingImage: "model"});
        frames = [written, moment, fit];
        appStore.backendService.loadFile.mockResolvedValue({fileInfo: {name: "written.fits", size: 100, date: 6}, fileInfoExtended: {width: 10, height: 20, depth: 5, stokes: 1}});
        held.set("moment 2 of 1", new Deferred());
        const shown = () => appStore.showRestoredImage.mock.calls.map(([frame, hasChanged]) => [frame.frameInfo.fileId, hasChanged]);
        lose();
        void reconnect();
        await flush();
        expect(shown()).toEqual([[1, true]]);

        lose();
        held.clear();
        appStore.showRestoredImage.mockClear();
        await reconnect();
        expect(shown()).toEqual([
            [1, false],
            [2, true],
            [3, true]
        ]);
        // Nothing has changed the next time.
        lose();
        appStore.showRestoredImage.mockClear();
        await reconnect();
        expect(shown().every(([, hasChanged]) => !hasChanged)).toBe(true);
    });

    test("asks about a closed source, and a skip closes only what was made from it", async () => {
        const [gone, there] = [makeFrame(0, "gone.fits"), makeFrame(1, "there.fits")];
        const moment = makeGenerated(2, "moment", {request: MomentRequest(gone), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [there, moment];
        failingFiles.add("gone.fits");
        lose();
        const restored = reconnect();
        expect((await choose(skip))[0].dependents).toEqual(["moment"]);
        await restored;
        expect(frames).toEqual([there]);
    });

    test("a loss of the connection ends the question, and closes nothing", async () => {
        const gone = makeFrame(0, "gone.fits");
        frames = [gone];
        failingFiles.add("gone.fits");
        lose();
        const restored = reconnect();
        await flush();
        expect(store.recovery).toBeDefined();
        lose();
        await restored;
        expect([store.recovery, frames.length, appStore.fileBrowserStore.cancelFilePick.mock.calls.length]).toEqual([undefined, 1, 1]);

        failingFiles.clear();
        await reconnect();
        expect(store.isAvailable(gone)).toBe(true);
    });

    test("does not take a file that has another size now", async () => {
        const frame = makeFrame(0, "a.fits");
        frame.frameInfo.fileInfoExtended.depth = 8;
        frames = [frame];
        lose();
        const restored = reconnect();
        const [{reason}] = await choose(skip);
        await restored;
        expect(log.slice(0, 2)).toEqual(["open 0", "close 0"]);
        expect(reason).toBe("the file has another size now");
        expect(frames).toEqual([]);
    });

    test("one moment that cannot be made again does not take the others with it, and a retry makes only that one", async () => {
        const cube = makeFrame(0, "cube.fits");
        const request = MomentRequest(cube);
        const [sum, max] = [makeGenerated(1, "sum", {request, moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM}), makeGenerated(2, "max", {request, moment: CARTA.Moment.MAX_OF_THE_SPECTRUM})];
        frames = [cube, sum, max];
        appStore.backendService.requestMoment.mockResolvedValue({images: [{output: {fileId: 1}}, {output: {fileId: 2}, outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "no memory"}}]});
        lose();
        const restored = reconnect();
        expect((await choose(retry))[0]).toMatchObject({subject: "max", reason: "no memory", repointKind: undefined, canRetry: true});
        await choose(skip);
        await restored;
        expect(appStore.backendService.requestMoment.mock.calls.map(([message]) => message.outputs?.map(({fileId}) => fileId))).toEqual([[1, 2], [2]]);
        expect(frames).toEqual([cube, sum]);
    });

    test("a second loss in the middle changes nothing, and the next connection starts from the same state", async () => {
        const cube = makeFrame(0, "cube.fits");
        const moment = makeGenerated(2, "moment", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(3, "fit", {request: FitRequest(moment), fittingImage: "model"});
        frames = [cube, moment, fit];
        held.set("moment 2 of 0", new Deferred());
        lose();
        const first = reconnect();
        await flush();
        lose();
        held.get("moment 2 of 0")!.reject(new RequestError("The connection to the server was lost"));
        await first;
        expect([frames.length, store.isRunning, store.isAvailable(cube)]).toEqual([3, false, false]);
        expect(appStore.showRestoreFailure).not.toHaveBeenCalled();
        expect(log.some(entry => entry.startsWith("fit") || entry.startsWith("close"))).toBe(false);

        held.clear();
        log.length = 0;
        await reconnect();
        expect(log.filter(entry => !entry.startsWith("show"))).toEqual(["open 0", "moment 2 of 0", "fit 3,undefined of 2"]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
    });

    test("an answer that comes with the old connection sends nothing on the new one", async () => {
        const cube = makeFrame(0, "cube.fits");
        const moment = makeGenerated(2, "moment", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [cube, moment];
        const opened = new Deferred();
        held.set("open 0", opened);
        lose();
        const first = reconnect();
        await flush();
        lose();
        opened.resolve(undefined);
        const second = reconnect();
        await Promise.all([first, second]);
        expect(log.filter(entry => entry.startsWith("moment"))).toHaveLength(1);
        expect(log.filter(entry => entry === "show 0")).toHaveLength(1);
    });

    test("a cancel keeps what is there, stops the rest, and says so without an alarm", async () => {
        const cube = makeFrame(0, "cube.fits");
        const done = makeGenerated(1, "done", {request: PvRequest(cube, cube)});
        const slow = makeGenerated(2, "slow", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const later = makeGenerated(3, "later", {request: FitRequest(slow), fittingImage: "model"});
        frames = [cube, done, slow, later];
        held.set("moment 2 of 0", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        const message = appStore.backendService.requestMoment.mock.calls[0][0];
        expect(store.noteProgress(message, 0.5)).toBe(true);
        expect(store.noteProgress({}, 0.5)).toBe(false);
        expect(store.progress).toBeCloseTo(2.5 / 4);

        store.cancel();
        const isMeant = appStore.backendService.cancelMessages.mock.calls[0][0];
        expect([isMeant(message), isMeant({})]).toEqual([true, false]);
        await restored;
        expect(frames).toEqual([cube, done]);
        expect(store.isRunning).toBe(false);
        const [text, isCancelled] = appStore.showRestoreFailure.mock.calls[0];
        expect([isCancelled, text.includes("slow (cancelled), later (cancelled)")]).toEqual([true, true]);

        // The backend had already made it: the image is closed and stays closed.
        held.get("moment 2 of 0")!.resolve(undefined);
        await flush();
        expect(log).not.toContain("show 2");
        expect(log).not.toContain("fit 3,undefined of 2");
    });

    test("masks the images before others are made from them, with the masks that they had then", async () => {
        const mask = (min: number) => [{stokes: 0, min, isInsideHidden: false}];
        const source = makeFrame(0, "cube.fits", {masks: mask(3)});
        const moment = makeGenerated(6, "max", {request: MomentRequest(source, {masks: mask(1)}), moment: CARTA.Moment.MAX_OF_THE_SPECTRUM});
        withPlanes(moment, {masks: mask(5)});
        frames = [source, moment];
        lose();
        await reconnect();
        expect(log).toEqual(["open 0", "mask 0 from 3", "show 0", "with mask from 1", "moment 6 of 0", "mask 6 from 5", "show 6"]);
    });

    test("opens an image at the places that the user chose last, and makes others from it at the places that they had then", async () => {
        const selectedAxes = {x: 0, y: 1, channel: 2, positions: [{axis: 3, index: 1}]};
        const source = makeFrame(0, "times.fits", {description: {axes: [10, 20, 5, 4].map(length => ({length})), selectedAxes}});
        const moment = makeGenerated(6, "max", {request: MomentRequest(source, {axisPositions: new Map([[3, 0]])}), moment: CARTA.Moment.MAX_OF_THE_SPECTRUM});
        frames = [source, moment];
        lose();
        // While the connection is lost, only the image keeps the place.
        const send = rs.fn();
        source.pixelChanges.choose({axisPositions: new Map([[3, 2]])});
        await source.pixelChanges.send("axisPositions", {send, show: rs.fn(), isAvailable: () => store.isAvailable(source)});
        const beamTable = [{majorAxis: 7}];
        appStore.backendService.loadFile.mockImplementationOnce((_directory, _name, _hdu, fileId) => {
            log.push(`open ${fileId}`);
            return Promise.resolve({beamTable});
        });
        await reconnect();

        expect(send).not.toHaveBeenCalled();
        expect(appStore.backendService.loadFile.mock.calls[0][6]).toEqual({...selectedAxes, positions: [{axis: 3, index: 2}]});
        expect([source.isChangingPixels, source.backendPixels.axisPositions.get(3)]).toEqual([false, 2]);
        expect(log).toEqual(["open 0", "show 0", "at 3,0", "moment 6 of 0", "show 6"]);
        expect(appStore.showRestoredImage).toHaveBeenCalledWith(source, true);
        expect(source.frameInfo.beamTable).toEqual(beamTable);
    });

    test("sends the axes of an image only if they are not the usual ones, and says so if another file does not have them", async () => {
        const description = {axes: [10, 20, 5].map(length => ({length})), selectedAxes: {x: 1, y: 2, channel: 0}};
        const [usual, turned] = [makeFrame(0, "usual.fits", {description}), makeFrame(1, "turned.fits", {description, hasChosenAxes: true})];
        frames = [usual, turned];
        failingFiles.add("turned.fits");
        lose();
        const restored = reconnect();
        await flush();
        expect(appStore.backendService.loadFile.mock.calls.map(call => call[6])).toEqual([undefined, {...description.selectedAxes, positions: []}]);
        appStore.backendService.loadFile.mockRejectedValueOnce(new RequestError("The image has no axis 3."));
        await choose(repoint("small.fits"));
        expect(store.recovery?.items[0].reason).toBe("small.fits cannot be shown with the axes of this image: The image has no axis 3.");
        await choose(skip);
        await restored;
    });

    test("a cancel does not wait for a file that still opens, and shows it when it comes", async () => {
        const [slow, bad] = [makeFrame(0, "slow.fits"), makeFrame(1, "bad.fits")];
        frames = [slow, bad];
        held.set("open 0", new Deferred());
        held.set("open 1", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        store.cancel();
        await restored;
        expect([frames.length, store.isRunning, appStore.showRestoreFailure.mock.calls.length]).toEqual([2, false, 0]);

        held.get("open 0")!.resolve(undefined);
        held.get("open 1")!.reject(new RequestError("File not found"));
        await flush();
        expect([store.isAvailable(slow), store.isAvailable(bad), store.isRunning]).toEqual([true, false, true]);
        await choose(skip);
        expect([frames.length, store.isRunning]).toEqual([1, false]);
    });

    test("what the user asks for again after a cancel is waited for, but not what was cancelled", async () => {
        const [slow, gone] = [makeFrame(0, "slow.fits"), makeFrame(1, "gone.fits")];
        frames = [slow, gone];
        held.set("open 0", new Deferred());
        failingFiles.add("gone.fits");
        lose();
        const restored = reconnect();
        await flush();
        store.cancel();
        failingFiles.clear();
        held.set("open 1", new Deferred());
        await choose(retry);
        expect([store.isRunning, store.recovery]).toEqual([true, undefined]);
        held.get("open 1")!.resolve(undefined);
        await restored;
        expect([store.isRunning, store.isAvailable(gone), store.isAvailable(slow)]).toEqual([false, true, false]);
    });

    test("opens the catalogs that come from files, and asks for the rows that were interrupted", async () => {
        const {catalogProfileStores} = appStore.catalogStore;
        const headers = [{columnIndex: 0, name: "RA", dataType: CARTA.ColumnType.Double, units: "deg"}];
        const catalogOf = (name: string) => ({isFileBasedCatalog: true, catalogInfo: {directory: "data", dataSize: 3, fileInfo: {name}}, catalogHeader: headers});
        const [, , gone] = [catalogOf("a.xml"), {isFileBasedCatalog: false, catalogInfo: {directory: "", fileInfo: {name: "VizieR"}}}, catalogOf("gone.xml"), catalogOf("lost.xml")].map((catalog, index) => {
            catalogProfileStores.set(index + 1, catalog);
            return catalog;
        });
        failingFiles.add("gone.xml").add("lost.xml");
        frames = [makeFrame(0, "a.fits")];
        lose();
        const restored = reconnect();
        await flush();
        const loadCatalogFile = appStore.backendService.loadCatalogFile;
        loadCatalogFile.mockResolvedValueOnce({dataSize: 4, headers});
        const [item] = await choose(repoint("rows.xml"), skip);
        loadCatalogFile.mockResolvedValueOnce({dataSize: 3, headers, fileInfo: {name: "moved.xml"}});
        const [again] = await choose(repoint("moved.xml"));
        await restored;

        expect(item).toMatchObject({label: "The catalog gone.xml", reason: "File not found", repointKind: "catalog"});
        expect(again).toMatchObject({label: "The catalog gone.xml from rows.xml", reason: "rows.xml has other columns or another number of rows"});
        expect(loadCatalogFile.mock.calls.map(call => call.slice(0, 3))).toEqual([
            ["data", "a.xml", 1],
            ["data", "gone.xml", 3],
            ["data", "lost.xml", 4],
            ["moved", "rows.xml", 3],
            ["moved", "moved.xml", 3]
        ]);
        expect(log.filter(entry => /rows|close/.test(entry))).toEqual(["rows 1", "close catalog 3"]);
        expect(log.filter(entry => entry.startsWith("reload"))).toEqual(["reload 3"]);
        expect(gone.catalogInfo).toMatchObject({directory: "moved", fileInfo: {name: "moved.xml"}});
        expect(Array.from(catalogProfileStores.keys())).toEqual([1, 2, 3]);
    });

    test("makes a PV preview again when its images are there, and leaves one alone whose image is gone", async () => {
        const [cube, gone] = [makeFrame(0, "cube.fits"), makeFrame(1, "gone.fits")];
        frames = [cube, gone];
        failingFiles.add("gone.fits");
        held.set("open 0", new Deferred());
        const generators = [[0, 0], [1], [5], []].map(previewFileIds => ({previewFileIds, remakePreview: rs.fn(() => Promise.resolve())}));
        generators.forEach((generator, index) => appStore.widgetsStore.pvGeneratorWidgets.set(`pv-${index}`, generator));
        lose();
        const restored = reconnect();
        await flush();
        expect(generators[0].remakePreview).not.toHaveBeenCalled();
        held.get("open 0")!.resolve(undefined);
        await choose(skip);
        await restored;
        expect(generators.map(({remakePreview}) => remakePreview.mock.calls.length)).toEqual([1, 0, 0, 0]);
    });

    test("an image that a request does not explain is closed", async () => {
        const unknown = makeGenerated(3, "unknown", undefined as unknown as ImageGeneration);
        frames = [unknown];
        lose();
        const restored = reconnect();
        const [item] = await choose(skip);
        await restored;
        expect(item).toMatchObject({reason: "it is not known how the image was made", canRetry: false});
        expect(frames).toEqual([]);
    });
});
