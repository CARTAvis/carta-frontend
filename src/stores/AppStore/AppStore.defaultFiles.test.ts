import {rs} from "@rstest/core";
import {configure, flowResult} from "mobx";

import {AppStore} from "stores";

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
