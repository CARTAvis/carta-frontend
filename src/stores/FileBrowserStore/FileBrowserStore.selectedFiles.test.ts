import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure, flowResult, runInAction} from "mobx";

import {BrowserMode} from "enums";
import {BackendService, Deferred} from "services";
import {AppStore, PreferenceStore} from "stores";

import {FileBrowserStore} from "./FileBrowserStore";

configure({safeDescriptors: false});

describe("FileBrowserStore axes of the selected files", () => {
    const fileBrowserStore = FileBrowserStore.Instance;
    let requests: {name: string; answer: Deferred<object>}[];
    let matchLayoutMapping: ReturnType<typeof rs.spyOn>;

    /** A file has a spectral axis if its name says that it is a cube. */
    const answer = ({name, answer}: (typeof requests)[number]) => {
        const types = name.startsWith("cube") ? ["RA---SIN", "DEC--SIN", "FREQ"] : ["RA---SIN", "DEC--SIN"];
        answer.resolve({fileInfo: {name}, fileInfoExtended: {"0": {description: {axes: types.map(type => new CARTA.ImageAxis({type, length: 10}))}}}, hduOrder: ["0"]});
    };
    const select = (...names: string[]) => flowResult(fileBrowserStore.setSelectedFiles(names.map(name => ({fileInfo: {name}, hdu: "", isFile: true}))));
    const settle = () => new Promise(resolve => setTimeout(resolve, 0));
    const names = () => requests.map(({name}) => name);

    beforeEach(() => {
        requests = [];
        runInAction(() => {
            fileBrowserStore.browserMode = BrowserMode.File;
            fileBrowserStore.selectedFilesCtypes = {ctype: [], rank: []};
        });
        rs.spyOn(PreferenceStore.Instance, "isDynamicLayoutEnabled", "get").mockReturnValue(true);
        matchLayoutMapping = rs.spyOn(AppStore.Instance.dynamicLayoutStore, "matchLayoutMapping").mockImplementation(() => {});
        rs.spyOn(BackendService.Instance, "getFileInfo").mockImplementation((_directory, name) => {
            const deferred = new Deferred<object>();
            requests.push({name: name!, answer: deferred});
            return deferred.promise;
        });
    });

    afterEach(() => rs.restoreAllMocks());

    test("are asked for at once, and keep the order of the files", async () => {
        const selected = select("cube.fits", "image.fits", "cube2.fits");
        expect(names()).toEqual(["cube.fits", "image.fits", "cube2.fits"]);

        [2, 0, 1].forEach(i => answer(requests[i]));
        await selected;
        const {ctype, rank} = fileBrowserStore.selectedFilesCtypes;
        expect(ctype).toHaveLength(3);
        expect(rank).toHaveLength(3);
        expect(ctype[0]).toBe(ctype[2]);
        expect(ctype[0].split(",").length).toBeGreaterThan(ctype[1].split(",").length);
        expect(matchLayoutMapping).toHaveBeenCalledTimes(1);
    });

    test("of an older selection are dropped, and its other files are not asked for any more", async () => {
        const many = Array.from({length: 40}, (_, i) => `image${i}.fits`);
        const older = select(...many);
        const numAsked = requests.length;
        expect(numAsked).toBe(16);
        const newer = select("cube.fits");
        answer(requests.at(-1)!);
        await newer;
        const ctypes = fileBrowserStore.selectedFilesCtypes;
        expect(ctypes.ctype).toHaveLength(1);

        requests.slice(0, numAsked).forEach(answer);
        await older;
        await settle();
        expect(requests).toHaveLength(numAsked + 1);
        expect(fileBrowserStore.selectedFilesCtypes).toBe(ctypes);
        expect(matchLayoutMapping).toHaveBeenCalledTimes(1);
    });
});
