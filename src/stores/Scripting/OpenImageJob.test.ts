import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {AppStore} from "stores";

import {OpenImageJob, type OpenImageSettings} from "./OpenImageJob";

const FILE = {directory: "data", file: "a.fits"};

/** A session whose images open when `arrive` is called. */
function createSession() {
    const frames = observable.array<{frameInfo: {fileId: number}}>([], {deep: false});
    const answers: (() => void)[] = [];
    let nextFileId = 0;
    const open = () =>
        new Promise(resolve =>
            answers.push(() => {
                const frame = {frameInfo: {fileId: nextFileId++}};
                runInAction(() => frames.push(frame));
                resolve(frame);
            })
        );
    const addByUser = () => runInAction(() => frames.push({frameInfo: {fileId: nextFileId++}}));
    const axes = [
        {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---TAN", length: 4},
        {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--TAN", length: 4},
        {kind: CARTA.AxisKind.AXIS_TIME, type: "TIME", length: 3}
    ];
    const appStore = {
        frames,
        isLoadingWorkspace: false,
        openingImageCount: 0,
        backendService: {
            connectionStatus: ConnectionStatus.ACTIVE,
            getFileInfo: rs.fn(async () => ({fileInfoExtended: {"0": {description: {axes, selectedAxes: {x: 0, y: 1}}}}}))
        },
        openFile: rs.fn(() => (runInAction(() => frames.clear()), open())),
        appendFile: rs.fn(open),
        openConcatFile: rs.fn(async () => 5),
        appendConcatFile: rs.fn(async () => (await open(), frames[frames.length - 1].frameInfo.fileId)),
        closeFile: rs.fn((frame: (typeof frames)[number]) => runInAction(() => frames.remove(frame)))
    };
    expect(Object.keys(appStore).every(name => name in AppStore.Instance)).toBe(true);
    const start = (settings: Partial<OpenImageSettings>) => OpenImageJob.start(1, appStore as unknown as AppStore, {...FILE, ...settings}, execute => execute());
    const arrive = () => answers.splice(0).forEach(answer => answer());
    const settle = () => new Promise(resolve => setTimeout(resolve, 0));
    return {appStore, frames, start, arrive, addByUser, settle};
}

describe("opening an image for a script", () => {
    test("is a job that runs until the image is there", async () => {
        const {appStore, start, arrive, settle} = createSession();
        const job = start({append: true, makeActive: false});
        await settle();
        expect(job.status).toBe("running");
        expect(appStore.appendFile).toHaveBeenCalledWith("data", "a.fits", "", false, false, false, undefined);
        arrive();
        await job.ended;
        expect(job.state).toMatchObject({status: "done", result: {fileId: 0}});
    });

    test("is refused when images are open and the script does not say what to do with them", () => {
        const {appStore, start, addByUser} = createSession();
        appStore.openingImageCount = 1;
        expect(() => start({append: null})).toThrow(expect.objectContaining({reason: "images_open"}));
        appStore.openingImageCount = 0;
        addByUser();
        expect(() => start({append: null})).toThrow("1 image is open");
        expect(() => start({})).toThrow(expect.objectContaining({reason: "images_open"}));
        expect(appStore.openFile).not.toHaveBeenCalled();
    });

    test("does not close an image that the user opens while the axes are read", async () => {
        const {appStore, frames, start, addByUser} = createSession();
        const job = start({append: null, axisIndices: {time: 1}});
        addByUser();
        await job.ended;
        expect(job.state).toMatchObject({status: "failed", reason: "images_open"});
        expect(frames).toHaveLength(1);
        expect(appStore.openFile).not.toHaveBeenCalled();
    });

    test("names the argument for axes that cannot be used, and leaves the open images", async () => {
        const {frames, start, addByUser} = createSession();
        addByUser();
        const job = start({append: false, axes: {x: "nothing"}});
        await job.ended;
        expect(job.state).toMatchObject({status: "failed", reason: "invalid_settings", parameter: "settings.axes.x"});
        expect(frames).toHaveLength(1);
    });

    test("closes an image that comes after the job was cancelled", async () => {
        const {frames, start, arrive, settle} = createSession();
        const job = start({append: true});
        await settle();
        job.cancel();
        arrive();
        await settle();
        expect(job.status).toBe("cancelled");
        expect(frames).toHaveLength(0);
    });

    test("opens the files of a hypercube", async () => {
        const {appStore, start, arrive, settle} = createSession();
        const stokesFiles = [{directory: "data", file: "i.fits"}];
        const job = start({append: true, file: undefined, stokesFiles});
        await settle();
        arrive();
        await job.ended;
        expect(appStore.appendConcatFile).toHaveBeenCalledWith(stokesFiles, "data", "");
        expect(job.result).toEqual({fileId: 0});
    });
});
