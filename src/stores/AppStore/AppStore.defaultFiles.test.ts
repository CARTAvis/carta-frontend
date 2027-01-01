import {rs} from "@rstest/core";
import {configure, flowResult} from "mobx";

import {Deferred} from "services";
import {AlertStore, AppStore} from "stores";

configure({safeDescriptors: false});

describe("AppStore files of the URL", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
        window.history.replaceState(null, "", "/");
    });

    test("opens the files after one that cannot be opened", async () => {
        window.history.replaceState(null, "", "/?folder=data&files=[cube.fits,absent.fits,single.fits]");
        rs.spyOn(console, "error").mockImplementation(() => {});
        const loadFile = rs.spyOn(appStore, "loadFile").mockImplementation(((_path: string, filename: string) => {
            expect(appStore.isLoadingMultipleFiles).toBe(true);
            return filename === "absent.fits" ? Promise.reject(new Error("File does not exist")) : Promise.resolve();
        }) as any);

        await flowResult(appStore.loadDefaultFiles());

        expect(loadFile.mock.calls.map(([path, filename]) => [path, filename])).toEqual([
            ["data", "cube.fits"],
            ["data", "absent.fits"],
            ["data", "single.fits"]
        ]);
        expect(appStore.isLoadingMultipleFiles).toBe(false);
    });
});

describe("AppStore files of the URL that open at once", () => {
    const appStore = AppStore.Instance;
    const files = ["a.fits", "b.fits", "c.fits"];
    /** What the backend has been asked for, in order */
    let requests: {filename: string; fileId: number; answer: Deferred<object>}[];
    let alerts: string[];

    const open = ({filename, fileId, answer}: (typeof requests)[number]) => answer.resolve({fileId, fileInfo: {name: filename}, fileInfoExtended: {width: 10, height: 10, depth: 1, stokes: 1}});
    const namesOf = (frames: {filename: string}[]) => frames.map(({filename}) => filename);
    const settle = () => new Promise(resolve => setTimeout(resolve, 50));
    /** Starts CARTA with files in the address, until it has asked for what it can. */
    const start = async (names: string[]) => {
        window.history.replaceState(null, "", `/?folder=data&files=[${names.join()}]`);
        const loading = flowResult(appStore.loadDefaultFiles());
        await settle();
        return {loading};
    };

    beforeEach(() => {
        requests = [];
        alerts = [];
        rs.spyOn(console, "error").mockImplementation(() => {});
        // There is no WebGL here, so there is no cache of tiles.
        rs.spyOn(appStore.tileService, "setCache").mockImplementation(() => {});
        rs.spyOn(appStore.tileService, "clearCompressedCache").mockImplementation(() => {});
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(() => {});
        rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});
        rs.spyOn(appStore.lastSessionStore, "start").mockResolvedValue(false);
        rs.spyOn(AlertStore.Instance, "showAlert").mockImplementation(text => void alerts.push(text));
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.backendService, "loadFile").mockImplementation((_directory, filename, _hdu, fileId) => {
            const answer = new Deferred<object>();
            requests.push({filename, fileId, answer});
            return answer.promise;
        });
    });

    afterEach(() => {
        appStore.removeAllFrames();
        rs.restoreAllMocks();
        window.history.replaceState(null, "", "/");
    });

    test("asks for all files at once, and adds them in the order of the list", async () => {
        const {loading} = await start(files);
        expect(namesOf(requests)).toEqual(["a.fits", "b.fits", "c.fits"]);

        open(requests[2]);
        open(requests[1]);
        await settle();
        expect(appStore.frames).toHaveLength(0);
        expect([appStore.isFileLoading, appStore.isLoadingMultipleFiles]).toEqual([true, true]);

        open(requests[0]);
        await loading;
        expect(namesOf(appStore.frames)).toEqual(["a.fits", "b.fits", "c.fits"]);
        expect(appStore.activeFrame?.filename).toBe("c.fits");
        expect([appStore.isFileLoading, appStore.isLoadingMultipleFiles, appStore.openingImageCount]).toEqual([false, false, 0]);
    });

    test("still counts as loading while a later file is on its way", async () => {
        const {loading} = await start(files);
        open(requests[0]);
        await settle();
        expect(namesOf(appStore.frames)).toEqual(["a.fits"]);
        expect(appStore.isFileLoading).toBe(true);
        requests.slice(1).forEach(open);
        await loading;
        expect(appStore.isFileLoading).toBe(false);
    });

    test("opens the others when one fails, and shows the errors in the order of the list", async () => {
        const {loading} = await start(files);
        requests[2].answer.reject("third");
        requests[0].answer.reject("first");
        await settle();
        expect(alerts).toEqual(["Error loading file: first"]);

        open(requests[1]);
        await loading;
        expect(namesOf(appStore.frames)).toEqual(["b.fits"]);
        expect(alerts).toEqual(["Error loading file: first", "Error loading file: third"]);
        expect([appStore.isFileLoading, appStore.openingImageCount]).toEqual([false, 0]);
    });

    test.each([
        ["all images were closed", "The file was closed.", () => appStore.removeAllFrames()],
        ["the connection was lost", "The connection to the server was lost", () => void appStore.backendService.connectionNumber++]
    ])("does not add a file that waited for its turn when %s", async (_name, message, interrupt) => {
        const {loading} = await start(files.slice(0, 2));
        open(requests[1]);
        await settle();
        interrupt();
        requests[0].answer.reject(message);
        await loading;
        expect(appStore.frames).toHaveLength(0);
        expect(alerts).toEqual([`Error loading file: ${message}`, `Error loading file: Error: ${message}`]);
    });
});
