import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure, observable, reaction, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {CatalogOverlay, CatalogSystemType, CatalogType, ImageType, SystemType, WorkspaceItemKind} from "enums";
import {type Workspace, WorkspaceConfig} from "models";
import {WORKSPACE_VERSION} from "models/Workspace";
import {ApiService, type RuntimeConfig} from "services";
import {AppStore, CatalogOnlineQueryStore, CatalogProfileStore, FrameStore, PREVIEW_PV_FILEID, scaleZoomForImageRatio, WorkspaceSnapshotter} from "stores";
import {LayerListWidgetStore, PvGeneratorWidgetStore} from "stores/Widgets";
import {CatalogAxisEligibility, isScriptingMap, ScriptingMapKeyCollisionError} from "utilities";

// Without this, the actions of the store are read-only, and a test cannot spy on them.
configure({safeDescriptors: false});

describe("AppStore.handleCatalogFilterStream", () => {
    const appStore = AppStore.Instance;
    const catalogStore = appStore.catalogStore;
    const widgetsStore = appStore.widgetsStore;

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose?.());
        catalogStore.catalogDisplayStores.clear();
        catalogStore.widgetBindings.componentIds().forEach(id => catalogStore.widgetBindings.closeComponent(id));
        catalogStore.catalogImageIds.clear();
        widgetsStore.catalogWidgets.clear();
        widgetsStore.catalogPlotWidgets.clear();
        catalogStore.catalogRequests.forget(1);
        // The responses below all answer request 1 for catalog 1, which is what sending the filter
        // would have recorded.
        catalogStore.catalogRequests.attach(1, 1);
    });

    test("skips coordinate conversion when the selected x axis is CatalogOverlay.NONE", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.ICRS},
            get2DCoordinateData: rs.fn(),
            rows: {
                isLoadingForOverlay: true,
                accept: rs.fn(() => processedData)
            }
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: CatalogOverlay.NONE,
            yAxis: "dec"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 0,
                subsetEndIndex: 0
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(profileStore.rows.accept).toHaveBeenCalledWith(expect.objectContaining({fileId: 1}));
        expect(profileStore.get2DCoordinateData).not.toHaveBeenCalled();
        expect(convertSpy).not.toHaveBeenCalled();
        expect(widgetStore.setPlottedImageOverlayState).not.toHaveBeenCalled();
    });

    test("updates the plotted overlay state after converting view-update coordinates", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.FK5},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [1.1],
                wcsY: [2.2],
                xHeaderInfo: {units: "deg"},
                yHeaderInfo: {units: "deg"}
            })),
            getCoordinateEligibility: rs.fn(() => ({status: CatalogAxisEligibility.Eligible})),
            rows: {
                isLoadingForOverlay: true,
                accept: rs.fn(() => processedData)
            }
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "_RAJ2000",
            yAxis: "_DEJ2000"
        };
        const frame = {isValidWcs: true, wcsInfo: "wcs"} as any;

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 1
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(profileStore.get2DCoordinateData).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", processedData, CatalogSystemType.FK5);
        expect(convertSpy).toHaveBeenCalledWith(1, [1.1], [2.2], "wcs", "deg", "deg", expect.objectContaining({system: CatalogSystemType.FK5}), 1, 1, undefined);
        expect(widgetStore.setPlottedImageOverlayState).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", CatalogSystemType.FK5);
    });

    test("updates Galactic overlays when coordinate columns have no units", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.Galactic},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [150],
                wcsY: [2.476567],
                xHeaderInfo: {units: ""},
                yHeaderInfo: {units: ""}
            })),
            getCoordinateEligibility: rs.fn(() => ({status: CatalogAxisEligibility.Eligible})),
            rows: {
                isLoadingForOverlay: true,
                accept: rs.fn(() => processedData)
            }
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "GLON1",
            yAxis: "GLAT1"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 1
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(convertSpy).toHaveBeenCalledWith(1, [150], [2.476567], "wcs", "", "", expect.objectContaining({system: CatalogSystemType.Galactic}), 1, 1, undefined);
        expect(widgetStore.setPlottedImageOverlayState).toHaveBeenCalledWith("GLON1", "GLAT1", CatalogSystemType.Galactic);
    });

    test("plots streamed rows on the overlay that is drawn, not the plot controls it has been left on", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.Galactic},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [1.1],
                wcsY: [2.2],
                xHeaderInfo: {units: "deg"},
                yHeaderInfo: {units: "deg"}
            })),
            getCoordinateEligibility: rs.fn(() => ({status: CatalogAxisEligibility.Eligible})),
            rows: {
                isLoadingForOverlay: true,
                accept: rs.fn(() => processedData)
            }
        };
        // The widget has been moved on to other columns since the overlay was drawn, which does not
        // take the overlay down.
        const widgetStore = {
            hasPlottedImageOverlay: true,
            plottedImageOverlaySystem: CatalogSystemType.ICRS,
            plottedImageOverlayXAxis: "_RAJ2000",
            plottedImageOverlayYAxis: "_DEJ2000",
            plottedImageOverlayMaxRows: 1,
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "Fmag",
            yAxis: "Bmag"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 1
            } as unknown as CARTA.CatalogFilterResponse
        });

        // The rows are read in the system the overlay is drawn in, not the one the control is on.
        expect(profileStore.get2DCoordinateData).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", processedData, CatalogSystemType.ICRS);
        // Both the axes and the system come from the overlay that is drawn, not from the controls:
        // converting ICRS positions as Galactic would put every source somewhere else.
        expect(convertSpy).toHaveBeenCalledWith(1, [1.1], [2.2], "wcs", "deg", "deg", expect.objectContaining({system: CatalogSystemType.ICRS}), 1, 1, 1);
        expect(widgetStore.setPlottedImageOverlayState).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", CatalogSystemType.ICRS);
    });

    test("ignores a superseded request's rows even when nothing is waiting for an answer", () => {
        // Ordinary filtering does not start a tracked wait, but its responses still have to be
        // checked: the user changed the filter, and the first request's rows arrive afterwards.
        const profileStore = {
            get2DCoordinateData: rs.fn(),
            rows: {
                isLoadingForOverlay: false,
                accept: rs.fn(() => new Map())
            }
        };
        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogRequests.attach(1, 2);
        expect(catalogStore.catalogRequests.isPending(1)).toBe(false);

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {columns: [], fileId: 1, progress: 1, subsetDataSize: 1, subsetEndIndex: 1} as unknown as CARTA.CatalogFilterResponse
        });

        expect(profileStore.rows.accept).not.toHaveBeenCalled();
    });

    test("does not replot for column-update responses", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.FK5},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [1.1],
                wcsY: [2.2],
                xHeaderInfo: {units: "deg"},
                yHeaderInfo: {units: "deg"}
            })),
            rows: {
                isLoadingForOverlay: false,
                accept: rs.fn(() => processedData)
            }
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "RAJ2000",
            yAxis: "_DEJ2000"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 1
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(profileStore.rows.accept).toHaveBeenCalledWith(expect.objectContaining({fileId: 1}));
        expect(profileStore.get2DCoordinateData).not.toHaveBeenCalled();
        expect(convertSpy).not.toHaveBeenCalled();
        expect(widgetStore.setPlottedImageOverlayState).not.toHaveBeenCalled();
    });

    test("backfills the accumulated prefix when a streamed coordinate format becomes known", () => {
        const processedData = new Map<number, unknown>();
        let isFormatKnown = false;
        const accumulatedData = {prefix: "all rows"};
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.Ecliptic, equinox: "B1950.0", epoch: "B1950.0"},
            get2DCoordinateData: rs
                .fn()
                .mockReturnValueOnce({wcsX: [3], wcsY: [4], xHeaderInfo: {units: "deg"}, yHeaderInfo: {units: "deg"}})
                .mockReturnValueOnce({wcsX: [1, 2, 3], wcsY: [4, 5, 6], xHeaderInfo: {units: "deg"}, yHeaderInfo: {units: "deg"}}),
            getCoordinateEligibility: rs.fn(() => ({status: isFormatKnown ? CatalogAxisEligibility.Eligible : CatalogAxisEligibility.Unknown})),
            rows: {
                isLoadingForOverlay: true,
                data: accumulatedData,
                accept: rs.fn(() => {
                    isFormatKnown = true;
                    return processedData;
                })
            }
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "elon",
            yAxis: "elat"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const clearSpy = rs.spyOn(catalogStore, "clearImageCoordsData").mockImplementation(rs.fn());
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 1,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 3
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(clearSpy).toHaveBeenCalledWith(1);
        expect(profileStore.get2DCoordinateData).toHaveBeenNthCalledWith(2, "elon", "elat", accumulatedData, CatalogSystemType.Ecliptic, 3);
        expect(convertSpy).toHaveBeenCalledWith(1, [1, 2, 3], [4, 5, 6], "wcs", "deg", "deg", expect.objectContaining({system: CatalogSystemType.Ecliptic, equinox: "B1950.0", epoch: "B1950.0"}), 0, 0, undefined);
    });

    test("completes a request when its profile store was removed before the final response", () => {
        catalogStore.catalogRequests.start(7);
        catalogStore.catalogRequests.attach(7, 42);

        appStore.handleCatalogFilterStream({
            requestId: 42,
            message: {
                columns: [],
                fileId: 7,
                progress: 1,
                subsetDataSize: 0,
                subsetEndIndex: 0
            } as unknown as CARTA.CatalogFilterResponse
        });

        expect(catalogStore.catalogRequests.accepts(7, 42)).toBe(false);
    });
});

describe("AppStore.handleErrorStream", () => {
    const appStore = AppStore.Instance;
    const catalogStore = appStore.catalogStore;

    const image = {frameInfo: {fileId: 10, fileInfo: {}}, restFreqStore: {customRestFreq: {}}, isValidWcs: false, wcsInfo: 0};

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogImageIds.clear();
        appStore.setActiveImage({type: ImageType.FRAME, store: image} as any);
        rs.spyOn(appStore, "getFrame").mockImplementation(fileId => (fileId === image.frameInfo.fileId ? image : undefined) as any);
        rs.spyOn(appStore.backendService, "setCatalogFilterRequest").mockReturnValue(1);
    });

    afterEach(() => {
        appStore.setActiveImage(null);
        catalogStore.catalogImageIds.clear();
    });

    function addProfileStore(catalogFileId: number) {
        const profileStore = new CatalogProfileStore({dataSize: 10, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, [], new Map(), CatalogType.FILE);
        catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
        // Rows are only asked for a catalog on an image.
        catalogStore.catalogImageIds.set(catalogFileId, image.frameInfo.fileId);
        return profileStore;
    }

    function startPendingRestore(catalogFileId: number) {
        addProfileStore(catalogFileId);
        return catalogStore.restoreCatalogFromWorkspace(catalogFileId);
    }

    test("does not fail catalog restores for unrelated or non-fatal errors", async () => {
        startPendingRestore(1);

        appStore.handleErrorStream({severity: 2, tags: ["image"], data: "1", message: "image warning"} as any);
        appStore.handleErrorStream({severity: 3, tags: ["image"], data: "1", message: "image error"} as any);
        appStore.handleErrorStream({severity: 3, tags: ["catalog_filter"], data: "", message: "catalog error without an ID"} as any);

        expect(catalogStore.catalogRequests.isPending(1)).toBe(true);
        catalogStore.catalogRequests.failAll("test cleanup");
    });

    test("ends the wait for a vector overlay that failed, if only one is loading", () => {
        const [failed, other] = [1, 2].map(() => ({isLoading: true, stopLoading: rs.fn()}));
        rs.spyOn(appStore, "frames", "get").mockReturnValue([failed, other].map(vectorOverlayStore => ({vectorOverlayStore})) as any);
        const calls = [true, false].map(isLoading => {
            other.isLoading = isLoading;
            appStore.handleErrorStream({severity: 1, tags: ["vector field"], message: "error"} as any);
            return failed.stopLoading.mock.calls.length;
        });
        expect(calls).toEqual([0, 1]);
    });

    test("fails only the identified catalog restore for a fatal catalog error", async () => {
        const firstCompletion = startPendingRestore(7);
        startPendingRestore(8);

        appStore.handleErrorStream({severity: 3, tags: ["catalog_filter"], data: "7", message: "catalog request failed"} as any);

        await expect(firstCompletion).resolves.toEqual({success: false, didStart: true, message: "catalog request failed"});
        expect(catalogStore.catalogRequests.isPending(8)).toBe(true);
        catalogStore.catalogRequests.failAll("test cleanup");
    });

    test("stops a catalog reading as still loading when a request nothing waited for fails", () => {
        // A table or overlay request is sent without a wait, so an error on it used to leave the
        // catalog marked as loading for good: the responses that would have cleared the mark are
        // not read once the request has been given up on.
        const profileStore = addProfileStore(3);
        catalogStore.catalogRequests.attach(3, 12);
        runInAction(() => (profileStore.rows.isStreaming = true));

        appStore.handleErrorStream({severity: 3, tags: ["catalog_filter"], data: "3", message: "catalog request failed"} as any);

        expect(profileStore.isLoadingOntoImage).toBe(false);
        // Which is what saving a workspace looks at before it refuses.
        expect(catalogStore.streamingCatalogNames).toEqual([]);
    });

    test("ignores a response from a restore request that has already failed", async () => {
        const completion = startPendingRestore(9);
        const profileStore = catalogStore.catalogProfileStores.get(9)!;
        catalogStore.catalogRequests.attach(9, 1);
        catalogStore.catalogRequests.finish(9, false, "restore timed out");
        await expect(completion).resolves.toEqual({success: false, didStart: true, message: "restore timed out"});

        const updateSpy = rs.spyOn(profileStore.rows, "accept");
        appStore.handleCatalogFilterStream({
            requestId: 1,
            message: {
                columns: [],
                fileId: 9,
                progress: 1,
                subsetDataSize: 1,
                subsetEndIndex: 1
            }
        } as any);

        expect(updateSpy).not.toHaveBeenCalled();
    });
});

describe("AppStore.handleSpatialProfileStream", () => {
    test("takes the cursor value of the displayed polarization only", () => {
        rs.restoreAllMocks();
        const appStore = AppStore.Instance;
        const frame = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileId: 0}, requiredStokes: 0, setCursorValue: rs.fn()});
        const {imageList} = appStore.imageViewConfigStore as any;
        runInAction(() => imageList.replace([{type: ImageType.FRAME, store: frame}]));

        appStore.handleSpatialProfileStream({fileId: 0, regionId: 0, x: 1, y: 2, channel: 3, stokes: 0, value: 1.25});
        appStore.handleSpatialProfileStream({fileId: 0, regionId: 0, x: 1, y: 2, channel: 3, stokes: 1, value: 2.5});

        expect(frame.setCursorValue.mock.calls).toEqual([[{x: 1, y: 2}, 3, 1.25]]);
        runInAction(() => imageList.clear());
    });
});

describe("AppStore.isOpenFileDisabled", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        appStore.isLoadingWorkspace = false;
        appStore.isResumingSession = false;
    });

    test("turns the file actions off while a workspace is being restored", () => {
        // The keyboard reaches past the progress dialog, so the actions themselves have to refuse:
        // a restore does its own opening and closing and cannot have the user joining in.
        appStore.isLoadingWorkspace = true;

        expect(appStore.isOpenFileDisabled).toBe(true);
        expect(appStore.isAppendFileDisabled).toBe(true);
    });

    test("turns them off while a session is being resumed", () => {
        appStore.isResumingSession = true;

        expect(appStore.isOpenFileDisabled).toBe(true);
    });
});

describe("AppStore.saveWorkspace", () => {
    const appStore = AppStore.Instance;
    const catalogStore = appStore.catalogStore;

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        CatalogOnlineQueryStore.Instance.setIsQuerying(false);
        appStore.endFileLoading();
    });

    function addCatalog(catalogFileId: number, name: string): CatalogProfileStore {
        const profileStore = new CatalogProfileStore({dataSize: 10, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name})}, [], new Map(), CatalogType.FILE);
        catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
        return profileStore;
    }

    test("refuses to save while a catalog is still streaming", async () => {
        const streaming = addCatalog(1, "streaming.vot");
        runInAction(() => (streaming.rows.isLoading = true));
        addCatalog(2, "loaded.vot");
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.isAlertVisible).toBe(true);
        // The alert names the catalog that is holding the save up, and only that one.
        expect(appStore.alertStore.alertText).toContain("streaming.vot");
        expect(appStore.alertStore.alertText).not.toContain("loaded.vot");
        appStore.alertStore.dismissAlert();
    });

    describe("when the server refuses to save or delete a workspace", () => {
        const httpError = (status: number, data: unknown = "") => Object.assign(new Error(`Request failed with status code ${status}`), {isAxiosError: true, response: {status, data}});
        let flags: number;

        beforeEach(() => {
            flags = appStore.backendService.serverFeatureFlags;
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api", database: "readWrite"};
        });

        afterEach(() => {
            rs.restoreAllMocks();
            ApiService.runtimeConfig = {};
            appStore.alertStore.dismissAlert();
            runInAction(() => (appStore.backendService.serverFeatureFlags = flags));
        });

        test("refuses to save, delete or write back workspaces when the server does not accept changes", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api", database: "readOnly"};
            const axiosInstance = (appStore.apiService as any).axiosInstance;
            const get = rs.spyOn(axiosInstance, "get").mockResolvedValue({data: {success: false}});
            const put = rs.spyOn(axiosInstance, "put").mockResolvedValue({data: {success: false}});
            const remove = rs.spyOn(axiosInstance, "delete").mockResolvedValue({data: {success: false}});

            expect(appStore.isWorkspaceStorageReadOnly).toBe(true);
            expect(appStore.workspaceSaveBlocker).toBe("Cannot save workspace in read-only mode.");
            await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);
            await appStore.deleteWorkspaces(["test-workspace"]);
            await expect(appStore.writeWorkspaceSourceChanges("test-workspace", {images: new Map(), catalogs: new Map()})).resolves.toEqual({state: "failed", reason: "The server is in read-only mode, so it cannot save workspaces."});

            expect(put).not.toHaveBeenCalled();
            expect(remove).not.toHaveBeenCalled();
            expect(get).not.toHaveBeenCalled();
        });

        test("writes back the new locations that still apply, and returns the ones that it skipped", async () => {
            const stored = {
                workspaceVersion: WORKSPACE_VERSION,
                files: [
                    {id: 1, source: {type: "file", filename: "a.fits"}},
                    {id: 2, source: {type: "file", filename: "saved-again.fits"}}
                ]
            } as unknown as Workspace;
            rs.spyOn(WorkspaceConfig, "upgradeForRuntime").mockImplementation(workspace => workspace);
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue(stored);
            const set = rs.spyOn(appStore.apiService, "setWorkspace").mockImplementation(async (_name, workspace) => workspace);
            const to = {type: "file" as const, directory: "/new", filename: "a.fits"};
            const changes = {
                images: new Map([
                    [1, {from: {type: "file" as const, filename: "a.fits"}, to}],
                    [2, {from: {type: "file" as const, filename: "b.fits"}, to: {...to, filename: "b.fits"}}]
                ]),
                catalogs: new Map()
            };

            const result = await appStore.writeWorkspaceSourceChanges("test-workspace", changes);

            expect(set).toHaveBeenCalledWith("test-workspace", expect.objectContaining({files: [{id: 1, source: to}, stored.files![1]]}));
            expect(result.state).toBe("written");
            expect(result.state === "written" && [...(result.skipped?.images.keys() ?? [])]).toEqual([2]);
        });

        test("saves workspaces to a server that accepts changes when the backend does not write files", async () => {
            // A controller keeps the workspaces, and the backend that it starts may be in read-only mode.
            runInAction(() => (appStore.backendService.serverFeatureFlags = CARTA.ServerFeatureFlags.READ_ONLY | CARTA.ServerFeatureFlags.SCRIPTING));
            const put = rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockResolvedValue({data: {success: true}});

            expect(appStore.isReadOnly).toBe(true);
            expect(appStore.isWorkspaceStorageReadOnly).toBe(false);
            expect(appStore.workspaceSaveBlocker).toBeUndefined();
            await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(true);
            expect(put).toHaveBeenCalledTimes(1);
        });

        test.each([
            // A server without the database field gets the changes, and decides. The backend flag does not stop them.
            [{apiAddress: "http://localhost/api"}, true, false],
            [{apiAddress: "http://localhost/api"}, false, false],
            // With the database field, only "readOnly" stops changes. The backend flag is only about the files that the backend writes.
            [{apiAddress: "http://localhost/api", database: "readWrite"}, true, false],
            [{apiAddress: "http://localhost/api", database: "readOnly"}, false, true],
            // Workspaces in the browser's local storage do not depend on the backend.
            [{apiAddress: "http://localhost/api", database: "none"}, true, false],
            [{}, true, false]
        ] as [RuntimeConfig, boolean, boolean][])("for the runtime config %p and a backend that is read-only: %p, workspace storage is read-only: %p", (runtimeConfig, isBackendReadOnly, isStorageReadOnly) => {
            ApiService.runtimeConfig = runtimeConfig;
            runInAction(() => (appStore.backendService.serverFeatureFlags = isBackendReadOnly ? CARTA.ServerFeatureFlags.READ_ONLY : CARTA.ServerFeatureFlags.SERVER_FEATURE_NONE));

            expect(appStore.isWorkspaceStorageReadOnly).toBe(isStorageReadOnly);
            expect(appStore.workspaceSaveBlocker === "Cannot save workspace in read-only mode.").toBe(isStorageReadOnly);
        });

        describe("on a server without the database field and a read-only backend", () => {
            // A controller that does not report the database field may store workspaces for a read-only backend.
            beforeEach(() => {
                ApiService.runtimeConfig = {apiAddress: "http://localhost/api"};
                runInAction(() => (appStore.backendService.serverFeatureFlags = CARTA.ServerFeatureFlags.READ_ONLY));
            });

            test("saves and deletes workspaces, when the server accepts them", async () => {
                const put = rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockResolvedValue({data: {success: true, workspace: {id: "w1", editable: true}}});
                const remove = rs.spyOn((appStore.apiService as any).axiosInstance, "delete").mockResolvedValue({data: {success: true}});

                expect(appStore.workspaceSaveBlocker).toBeUndefined();
                await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(true);
                await appStore.deleteWorkspaces(["test-workspace"]);

                expect(put).toHaveBeenCalledTimes(1);
                expect(remove).toHaveBeenCalledTimes(1);
                expect(appStore.activeWorkspace?.name).toBe("test-workspace");
                expect(appStore.alertStore.isAlertVisible).toBe(false);
            });

            test("says that the server is read-only when it refuses a delete with 400", async () => {
                rs.spyOn((appStore.apiService as any).axiosInstance, "delete").mockRejectedValue(httpError(400));

                await appStore.deleteWorkspaces(["test-workspace"]);

                expect(appStore.alertStore.alertText).toBe("Deleting workspace test-workspace failed! The server is in read-only mode, so it cannot delete workspaces.");
            });

            test("says that the server is read-only when it refuses to write back new locations with 400", async () => {
                const from = {type: "file" as const, filename: "a.fits"};
                const stored = {...new WorkspaceSnapshotter().capture().workspace, files: [{id: 1, source: from}]} as Workspace;
                rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue(stored);
                rs.spyOn(WorkspaceConfig, "upgradeForRuntime").mockImplementation(workspace => workspace);
                const put = rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(400));
                const changes = {images: new Map([[1, {from, to: {...from, directory: "/new"}}]]), catalogs: new Map()};

                await expect(appStore.writeWorkspaceSourceChanges("test-workspace", changes)).resolves.toEqual({
                    state: "failed",
                    reason: "The server is in read-only mode, so it cannot save workspaces."
                });
                expect(put).toHaveBeenCalledTimes(1);
            });
        });

        test("does not blame read-only mode for a 400 from a server without the database field, when the backend is not read-only", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api"};
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(400));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow("The server refused it (HTTP 400).");
        });

        test("says that the server is read-only when a server without the database field refuses a save with 400 and the backend is read-only", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api"};
            runInAction(() => (appStore.backendService.serverFeatureFlags = CARTA.ServerFeatureFlags.READ_ONLY));
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(400));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow("The server is in read-only mode, so it cannot save workspaces.");
        });

        test("says that the server is read-only when it refuses a save with 400 and no message", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api", database: "readOnly"};
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(400));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow("The server is in read-only mode, so it cannot save workspaces.");
        });

        test("passes on the message of a 400 from a read-only server, instead of blaming read-only mode", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api", database: "readOnly"};
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(400, {status: "error", message: "Invalid workspace update"}));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow("The server refused it: Invalid workspace update");
        });

        test("says that a workspace is too large for the server, and how large it is", async () => {
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(413));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow(/^The workspace is too large for the server \(\d+\.\d MB\)\.$/);
        });

        test("passes on the message of the server", async () => {
            rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(403, {status: "error", message: "Too many workspaces"}));
            const {workspace} = new WorkspaceSnapshotter().capture();

            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toThrow("The server refused it: Too many workspaces");
        });
    });

    test.each([
        ["no runtime config", {}],
        ["a server without a database", {apiAddress: "http://localhost/api", database: "none" as const}]
    ])("keeps workspaces in the browser storage in read-only mode, with %s", async (_, runtimeConfig) => {
        const {workspace} = new WorkspaceSnapshotter().capture();
        const flags = appStore.backendService.serverFeatureFlags;
        const put = rs.spyOn((appStore.apiService as any).axiosInstance, "put");
        ApiService.runtimeConfig = runtimeConfig;
        localStorage.setItem("savedWorkspaces", JSON.stringify({stored: workspace}));
        runInAction(() => (appStore.backendService.serverFeatureFlags = CARTA.ServerFeatureFlags.READ_ONLY));
        try {
            expect(appStore.isWorkspaceStorageReadOnly).toBe(false);
            await expect(appStore.apiService.setWorkspace("new", workspace)).resolves.toBeDefined();
            await expect(appStore.apiService.clearWorkspace("stored")).resolves.toBe(true);
            expect(Object.keys(JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}"))).toEqual(["new"]);
            expect(put).not.toHaveBeenCalled();
        } finally {
            put.mockRestore();
            ApiService.runtimeConfig = {};
            localStorage.removeItem("savedWorkspaces");
            runInAction(() => (appStore.backendService.serverFeatureFlags = flags));
        }
    });

    test("refuses to save while a workspace is still being restored", async () => {
        // A restore opens its images and catalogs one after another, so part of it may already be
        // in the session while the rest is still on its way.
        runInAction(() => (appStore.isLoadingWorkspace = true));
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toContain("workspace is still loading");
        appStore.alertStore.dismissAlert();
        runInAction(() => (appStore.isLoadingWorkspace = false));
    });

    test("refuses to save while a file is still being opened", async () => {
        // The image is not a frame yet and the catalog has no profile store yet, so nothing the
        // other two gates look at is holding the save up -- it would just be saved without them.
        appStore.startFileLoading();
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toContain("still loading");
        appStore.alertStore.dismissAlert();
        appStore.endFileLoading();
    });

    test("refuses to save while a catalog is still being opened, after another load has cleared the shared loading flag", async () => {
        let finishOpening!: (profileStore: undefined) => void;
        const opening = catalogStore.open({} as any, () => new Promise(resolve => (finishOpening = resolve)));
        // Some other load or generator, finishing first, clears the flag for everything.
        appStore.endFileLoading();
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toContain("still loading");
        appStore.alertStore.dismissAlert();
        finishOpening(undefined);
        await expect(opening).resolves.toBeUndefined();
        expect(catalogStore.isOpeningCatalog).toBe(false);
    });

    test("refuses to save while an image is still being opened, after another load has cleared the shared loading flag", async () => {
        let failOpening!: (error: Error) => void;
        rs.spyOn(appStore.backendService, "loadFile").mockReturnValue(new Promise((_resolve, reject) => (failOpening = reject)) as any);
        const opening = appStore.loadFile("", "image.fits", "", false);
        appStore.endFileLoading();
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toContain("still loading");
        appStore.alertStore.dismissAlert();
        failOpening(new Error("unreadable image"));
        await expect(opening).rejects.toThrow("unreadable image");
        appStore.alertStore.dismissAlert();
    });

    test("opens an image with the AIPS beam support of a workspace restore in place of the preference, only while a workspace loads", async () => {
        const loadFile = rs.spyOn(appStore.backendService, "loadFile").mockRejectedValue(new Error("unreadable image"));
        const hasPreference = appStore.preferenceStore.hasAipsBeamSupport;
        appStore.preferenceStore.hasAipsBeamSupportForRestore = !hasPreference;

        runInAction(() => (appStore.isLoadingWorkspace = true));
        await expect(appStore.loadFile("", "image.fits", "", false)).rejects.toThrow("unreadable image");
        runInAction(() => (appStore.isLoadingWorkspace = false));
        await expect(appStore.loadFile("", "image.fits", "", false)).rejects.toThrow("unreadable image");
        appStore.preferenceStore.hasAipsBeamSupportForRestore = undefined;
        appStore.alertStore.dismissAlert();

        expect(loadFile.mock.calls.map(call => call[5])).toEqual([!hasPreference, hasPreference]);
    });

    test("tells the Workspace dialog that an image is still being opened, and tells it again when the image is no longer on its way", async () => {
        let failOpening!: (error: Error) => void;
        rs.spyOn(appStore.backendService, "loadFile").mockReturnValue(new Promise((_resolve, reject) => (failOpening = reject)) as any);
        const blockers: (string | undefined)[] = [];
        const dispose = reaction(
            () => appStore.workspaceSaveBlocker,
            blocker => blockers.push(blocker),
            {fireImmediately: true}
        );
        const opening = appStore.loadFile("", "image.fits", "", false);
        // Another load clears the shared loading flag. The image is still on its way.
        appStore.endFileLoading();

        failOpening(new Error("unreadable image"));
        await expect(opening).rejects.toThrow("unreadable image");
        appStore.alertStore.dismissAlert();
        dispose();

        expect(blockers).toStrictEqual([undefined, expect.stringContaining("still loading"), undefined]);
    });

    test.each([
        ["a moment image", {isRequestingMoments: true, isRequestingPV: false}, false],
        ["a PV image", {isRequestingMoments: false, isRequestingPV: true}, false],
        ["a fitting", {isRequestingMoments: false, isRequestingPV: false}, true]
    ])("refuses to save while %s is still being made from the GUI, after another load has cleared the shared loading flag", async (_, frame, isFitting) => {
        // An object with the prototype of a frame counts as an image of the image list.
        const job = Object.assign(Object.create(FrameStore.prototype), frame);
        appStore.imageViewConfigStore.addFrame(job);
        runInAction(() => (appStore.imageFittingStore.isFitting = isFitting));
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toBe("Cannot save workspace while a moment or PV image is still being made or an image fitting is still running. Please wait for it to finish.");
        appStore.alertStore.dismissAlert();
        runInAction(() => (appStore.imageFittingStore.isFitting = false));
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("refuses to save while an animation is playing, and saves again when it stops", async () => {
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);
        runInAction(() => (appStore.animatorStore.isAnimationActive = true));
        try {
            await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

            expect(saveSpy).not.toHaveBeenCalled();
            expect(appStore.alertStore.alertText).toBe("Cannot save workspace while an animation is playing. Please stop it first.");
            appStore.alertStore.dismissAlert();
        } finally {
            runInAction(() => (appStore.animatorStore.isAnimationActive = false));
            saveSpy.mockRestore();
        }
        expect(appStore.workspaceSaveBlocker).toBeUndefined();
    });

    test("asks to turn off the channel map mode first, because its Stop button is disabled there", () => {
        runInAction(() => {
            appStore.animatorStore.isAnimationActive = true;
            appStore.channelMapStore.isChannelMapEnabled = true;
        });
        try {
            expect(appStore.workspaceSaveBlocker).toBe("Cannot save workspace while an animation is playing. Please turn off the channel map mode and stop the animation first.");
        } finally {
            runInAction(() => {
                appStore.animatorStore.isAnimationActive = false;
                appStore.channelMapStore.isChannelMapEnabled = false;
            });
        }
    });

    test("names the animation before a workspace that is still loading", () => {
        runInAction(() => {
            appStore.animatorStore.isAnimationActive = true;
            appStore.isLoadingWorkspace = true;
        });
        try {
            expect(appStore.workspaceSaveBlocker).toBe("Cannot save workspace while an animation is playing. Please stop it first.");
        } finally {
            runInAction(() => {
                appStore.animatorStore.isAnimationActive = false;
                appStore.isLoadingWorkspace = false;
            });
        }
    });

    test("names the image that is still being made, while the shared loading flag is also set", () => {
        const job = Object.assign(Object.create(FrameStore.prototype), {isRequestingMoments: false, isRequestingPV: true});
        appStore.imageViewConfigStore.addFrame(job);
        appStore.startFileLoading();

        expect(appStore.workspaceSaveBlocker).toBe("Cannot save workspace while a moment or PV image is still being made or an image fitting is still running. Please wait for it to finish.");
        appStore.endFileLoading();
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("resets the PV and moment requests of every image when the session resumes, so that a request of an image that is not active does not refuse saves", () => {
        const image = (isActive: boolean) =>
            Object.assign(Object.create(FrameStore.prototype), {
                isRequestingMoments: true,
                isRequestingPV: true,
                isActive,
                resetPvRequestState: rs.fn(),
                setIsRequestPVCancelling: rs.fn(),
                resetMomentRequestState: rs.fn()
            });
        const images = [image(true), image(false)];
        images.forEach(frame => appStore.imageViewConfigStore.addFrame(frame));

        (appStore as any).onSessionResumed();

        images.forEach(frame => {
            expect(frame.resetPvRequestState).toHaveBeenCalledTimes(1);
            expect(frame.resetMomentRequestState).toHaveBeenCalledTimes(1);
        });
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("forgets the images and catalogs that were being opened when the connection dropped, so that they do not refuse saves after the session resumes", () => {
        rs.spyOn(appStore.backendService, "loadFile").mockReturnValue(new Promise(() => {}) as never);
        rs.spyOn(appStore.backendService, "loadCatalogFile").mockReturnValue(new Promise(() => {}) as never);
        const frame = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileId: 0}});
        appStore.imageViewConfigStore.addFrame(frame);
        // The answers never come: the backend service drops the requests when it reconnects.
        appStore.loadFile("folder", "image.fits", "", false).catch(() => {});
        appStore.appendCatalog("folder", "catalog.xml", 50, 0).catch(() => {});
        expect(appStore.workspaceSaveBlocker).toBeDefined();

        (appStore as any).onSessionResumed();

        expect(appStore.workspaceSaveBlocker).toBeUndefined();
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("refuses to save while a script job still makes images, after another load has cleared the shared loading flag", async () => {
        // A job that waits for the region data has not started to load a file yet.
        rs.spyOn(appStore.imageGenerationJobs, "hasRunningJobs").mockReturnValue(true);
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toBe("Cannot save workspace while a moment or PV image is still being made or an image fitting is still running. Please wait for it to finish.");
        appStore.alertStore.dismissAlert();
    });

    test("refuses to save while an online catalog query is still running", async () => {
        // The catalog is not in the session yet, so nothing is streaming: the query itself is what
        // the save has to wait for.
        CatalogOnlineQueryStore.Instance.setIsQuerying(true);
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await expect(appStore.saveWorkspace("test-workspace")).resolves.toBe(false);

        expect(saveSpy).not.toHaveBeenCalled();
        expect(appStore.alertStore.alertText).toContain("online catalog query");
        appStore.alertStore.dismissAlert();
    });

    test("shows one toast for everything the workspace could not be saved with, and logs each", async () => {
        const issues = [
            {kind: WorkspaceItemKind.Catalog, subject: "a.vot", message: "Could not save the catalog a.vot"},
            {kind: WorkspaceItemKind.Catalog, subject: "b.vot", message: "Could not save the catalog b.vot"}
        ];
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {workspaceVersion: 2, frontendVersion: "5.0.0"} as any, issues});
        const addWarning = rs.spyOn(appStore.logStore, "addWarning");
        const showToast = rs.spyOn(AppToaster, "show").mockResolvedValue();
        rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined as any);

        await appStore.saveWorkspace("test-workspace");

        // The test page has no app to take the thumbnail of, so the save also warns that it has no thumbnail.
        expect(addWarning.mock.calls.map(([message]) => message).filter(message => !message.includes("thumbnail"))).toEqual(issues.map(issue => issue.message));
        expect(showToast).toHaveBeenCalledTimes(1);
        expect(JSON.stringify(showToast.mock.calls[0][0])).toContain("2 item(s) could not be saved");
    });

    test("does not report a catalog whose rows have all arrived", () => {
        const profileStore = addCatalog(1, "loaded.vot");
        runInAction(() => (profileStore.rows.isLoading = true));
        runInAction(() => (profileStore.rows.isStreaming = true));
        expect(catalogStore.streamingCatalogNames).toEqual(["loaded.vot"]);

        runInAction(() => (profileStore.rows.isLoading = false));
        runInAction(() => (profileStore.rows.isStreaming = false));

        expect(catalogStore.streamingCatalogNames).toEqual([]);
    });
});

describe("scaleZoomForImageRatio", () => {
    test("preserves independent axis zoom while scaling for image export", () => {
        expect(scaleZoomForImageRatio({effectiveZoomLevel: {x: 2, y: 4}, isAxisZoomable: true, zoomLevel: 4} as any, 2)).toEqual({x: 4, y: 8});
    });
});

describe("AppStore.fetchParameter", () => {
    test("converts a native Map into a marked scripting map object", () => {
        const result = AppStore.Instance.fetchParameter(
            new Map<number, {id: number}>([
                [1, {id: 1}],
                [2, {id: 2}]
            ])
        );

        expect(result).toEqual({"1": {id: 1}, "2": {id: 2}});
        expect(isScriptingMap(result)).toBe(true);
    });

    test("reports duplicate JSON keys when converting a native Map", () => {
        const collidingMap = new Map<number | string, string>([
            [1, "number"],
            ["1", "string"]
        ]);

        expect(() => AppStore.Instance.fetchParameter(collidingMap)).toThrow(ScriptingMapKeyCollisionError);
        expect(() => AppStore.Instance.fetchParameter(collidingMap)).toThrow('Scripting response map contains duplicate JSON key "1"');
    });

    test("returns ObservableMap and non-Map values unchanged", () => {
        const observableMap = observable.map([[1, "a"]]);
        const plainObject = {a: 1};

        expect(AppStore.Instance.fetchParameter(observableMap)).toBe(observableMap);
        expect(AppStore.Instance.fetchParameter(plainObject)).toBe(plainObject);
    });
});

describe("AppStore.updateView", () => {
    const appStore = AppStore.Instance;
    const tiles = [{x: 0, y: 0, layer: 0}] as any[];
    const updateView = (fileId: number) => (appStore as any).updateView(tiles, fileId, 0, 0, {x: 0, y: 0}, "");

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("requests the tiles of an open image", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue({} as any);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).toHaveBeenCalledWith(tiles, 3, 0, 0, {x: 0, y: 0}, expect.any(Number));
    });

    test("does not request tiles for an image that is closed", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(undefined);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).not.toHaveBeenCalled();
    });
});

describe("AppStore.requestCubeHistogram", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("asks only once for a cube histogram that is still being computed", () => {
        const renderConfig = {cubeHistogramProgress: 0, isCubeHistogramRequested: false, markCubeHistogramRequested: rs.fn(() => (renderConfig.isCubeHistogramRequested = true))};
        rs.spyOn(appStore, "getFrame").mockReturnValue({frameInfo: {fileId: 3}, renderConfig} as any);
        const setHistogramRequirements = rs.spyOn(appStore.backendService, "setHistogramRequirements").mockImplementation(() => undefined as any);

        appStore.requestCubeHistogram(3, "Qz");
        appStore.requestCubeHistogram(3);

        expect(setHistogramRequirements).toHaveBeenCalledTimes(1);
        expect(setHistogramRequirements).toHaveBeenCalledWith(expect.objectContaining({fileId: 3, regionId: -2, histograms: [expect.objectContaining({coordinate: "Qz", channel: -2})]}));
    });
});

describe("AppStore channel histogram of an image that no view shows", () => {
    const appStore = AppStore.Instance;
    const histograms = {numBins: 2, binWidth: 1, firstBinCenter: 0.5, bins: [1, 2]};
    const makeFrame = () =>
        ({
            frameInfo: {fileId: 7},
            requiredStokes: 0,
            requiredChannel: 2,
            renderConfig: {setStokesIndex: rs.fn(), setHistChannel: rs.fn(), updateChannelHistogram: rs.fn()}
        }) as any;
    const histogramOf = (channel: number) => ({fileId: 7, regionId: -1, stokes: 0, channel, histograms}) as unknown as CARTA.RegionHistogramData;

    // No image is open, so no view shows the image.
    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => (appStore.contourDataSource = null));
        if (!appStore.isFrameLockedToContour) {
            appStore.toggleFrameContourLock();
        }
    });

    test("applies the histogram of the channel that the image is set to when it arrives", () => {
        const frame = makeFrame();
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);

        appStore.handleRegionHistogramStream(histogramOf(1));
        expect(frame.renderConfig.updateChannelHistogram).not.toHaveBeenCalled();
        appStore.handleRegionHistogramStream(histogramOf(2));

        expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
        expect(frame.channel).toBe(2);
    });

    describe("when the tiles of a channel arrive after the image was set to another channel", () => {
        // The image shows channel 3 and is set to channel 32. The histogram waits for the tiles of its channel.
        const arrive = (histogram: CARTA.RegionHistogramData, channel: number, stokes = 0) => {
            const frame = {...makeFrame(), channel: 3, stokes: 0, requiredChannel: 32, requiredStokes: 0};
            rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
            appStore.handleRegionHistogramStream(histogram);
            appStore.updateHistogram(7, stokes, channel);
            return frame;
        };
        const histogramAt = (channel: number, stokes: number) => ({...histogramOf(channel), stokes}) as unknown as CARTA.RegionHistogramData;

        test.each([
            ["a channel", 0, 0],
            ["a Stokes", 32, 1],
            ["the shown channel with the Stokes it is set to", 3, 1]
        ])("skips the histogram of %s that the image has left, and keeps its channel", (_name, channel, stokes) => {
            const frame = arrive(histogramAt(channel, stokes), channel, stokes);
            expect(frame.renderConfig.updateChannelHistogram).not.toHaveBeenCalled();
            expect(frame.renderConfig.setHistChannel).not.toHaveBeenCalled();
            expect([frame.channel, frame.stokes]).toEqual([3, 0]);
        });

        test("drops a skipped histogram, so that it is not applied when the image returns to its channel", () => {
            const frame = arrive(histogramOf(0), 0);
            Object.assign(frame, {channel: 0, requiredChannel: 0});
            appStore.updateHistogram(7, 0, 0);
            expect(frame.renderConfig.updateChannelHistogram).not.toHaveBeenCalled();
        });

        test("applies the histogram of the channel that the image shows, such as a channel passed while dragging the slider", () => {
            expect(arrive(histogramOf(3), 3).renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
        });

        test("applies the histogram of the channel that the image is set to", () => {
            const frame = arrive(histogramOf(32), 32);
            expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
            expect(frame.channel).toBe(32);
        });

        test("applies the histogram of a computed polarization that the image is set to", () => {
            const frame = {...makeFrame(), channel: 3, stokes: 0, requiredChannel: 32, requiredStokes: 17, polarizations: [17]};
            rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
            appStore.handleRegionHistogramStream(histogramAt(32, 17));
            appStore.updateHistogram(7, 17, 32);
            expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
        });

        test("applies every histogram during an animation, so that a matched image follows the active image", () => {
            runInAction(() => (appStore.animatorStore.isAnimationActive = true));
            try {
                expect(appStore.animatorStore.isServerAnimationActive).toBe(true);
                expect(arrive(histogramOf(40), 40).channel).toBe(40);
            } finally {
                runInAction(() => (appStore.animatorStore.isAnimationActive = false));
            }
        });

        test("applies every histogram in the channel map", () => {
            runInAction(() => (appStore.channelMapStore.isChannelMapEnabled = true));
            try {
                expect(arrive(histogramOf(40), 40).renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
            } finally {
                runInAction(() => (appStore.channelMapStore.isChannelMapEnabled = false));
            }
        });
    });

    test("applies a waiting histogram when the Contour dialog is set to the image", () => {
        const frame = makeFrame();
        // The image is not known yet when its histogram arrives, so the histogram waits.
        const getFrame = rs.spyOn(appStore, "getFrame").mockReturnValue(undefined);
        appStore.handleRegionHistogramStream(histogramOf(2));
        getFrame.mockReturnValue(frame);

        appStore.setContourDataSourceUnlocked(frame);

        expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalledWith(histograms);
    });
});

describe("AppStore.removeAllFrames", () => {
    test("does not move the regions and the cursor to the matched images, because it closes them next", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        // An image of the image list, with only what closing all images uses.
        const frame = Object.assign(Object.create(FrameStore.prototype), {
            frameInfo: {fileId: 7},
            clearSpatialReference: rs.fn(),
            clearSpectralReference: rs.fn(),
            clearRasterScalingReference: rs.fn(),
            dispose: rs.fn(),
            clearContours: rs.fn()
        });
        runInAction(() => (appStore.imageViewConfigStore as any).imageList.push({type: ImageType.FRAME, store: frame}));

        appStore.removeAllFrames();

        expect(frame.clearSpatialReference).toHaveBeenCalledWith(false);
        rs.restoreAllMocks();
    });

    test("clears the active image after it closes the PV previews, which make the first image of the image view active", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.backendService, "closePvPreview").mockReturnValue(true);
        runInAction(() => appStore.previewFrames.set(5, {dispose: rs.fn()} as never));

        appStore.removeAllFrames();

        // Closing the preview makes the first image of the image view active. This test has no such image.
        expect(appStore.previewFrames.size).toBe(0);
        expect(appStore.activeImage).toBeNull();
        rs.restoreAllMocks();
    });

    test("forgets the image under the mouse, so that Cursor Info shows the next active image and not a closed one", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        const closed = {frameInfo: {fileId: 3}} as FrameStore;
        runInAction(() => (appStore.hoveredFrame = closed));

        appStore.removeAllFrames();

        expect(appStore.hoveredFrame).toBeNull();
        rs.restoreAllMocks();
    });

    test("forgets the image that the contour dialog uses", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        runInAction(() => (appStore.contourDataSource = {frameInfo: {fileId: 3}} as FrameStore));

        appStore.removeAllFrames();

        expect(appStore.contourDataSource).toBeNull();
        rs.restoreAllMocks();
    });

    test("keeps the image under the mouse when the backend does not close the images", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(false);
        const open = {frameInfo: {fileId: 3}} as FrameStore;
        runInAction(() => (appStore.hoveredFrame = open));

        appStore.removeAllFrames();

        expect(appStore.hoveredFrame?.frameInfo.fileId).toBe(3);
        runInAction(() => (appStore.hoveredFrame = null));
        rs.restoreAllMocks();
    });
});

describe("AppStore closing the image that the overlay takes its system from", () => {
    test.each(["one image", "all images"])("clears the system with %s", closedImages => {
        const appStore = AppStore.Instance;
        const {overlaySettings} = appStore;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const frame = Object.assign(Object.create(FrameStore.prototype), {
            frameInfo: {fileId: 8, fileInfoExtended: {depth: 1}},
            isValidWcs: true,
            defaultWcsSystem: SystemType.FK5,
            secondarySpatialImages: [],
            secondarySpectralImages: [],
            updateWcsSystem: rs.fn(),
            clearSpatialReference: rs.fn(),
            clearSpectralReference: rs.fn(),
            clearRasterScalingReference: rs.fn(),
            clearContours: rs.fn(),
            dispose: rs.fn()
        }) as FrameStore;
        runInAction(() => (appStore.imageViewConfigStore as any).imageList.push({type: ImageType.FRAME, store: frame}));
        overlaySettings.setDefaultsFromFrame(frame);
        expect(overlaySettings.global.explicitSystem).toBe(SystemType.FK5);

        if (closedImages === "one image") {
            (appStore as any).removeFrame(frame);
        } else {
            appStore.removeAllFrames();
        }

        expect(overlaySettings.global.explicitSystem).toBeUndefined();
        rs.restoreAllMocks();
    });
});

describe("AppStore closing one image", () => {
    const frameOf = (fileId: number) =>
        Object.assign(Object.create(FrameStore.prototype), {
            frameInfo: {fileId, fileInfoExtended: {depth: 1}},
            secondarySpatialImages: [],
            secondarySpectralImages: [],
            clearSpatialReference: rs.fn(),
            clearSpectralReference: rs.fn(),
            clearContours: rs.fn()
        }) as FrameStore;

    const closeWith = (closed: FrameStore, hovered: FrameStore, isClosedByBackend: boolean) => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(isClosedByBackend);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const imageList = (appStore.imageViewConfigStore as any).imageList;
        runInAction(() => {
            new Set([closed, hovered]).forEach(frame => imageList.push({type: ImageType.FRAME, store: frame}));
            appStore.hoveredFrame = hovered;
        });
        (appStore as any).removeFrame(closed);
        const hoveredFileId = appStore.hoveredFrame?.frameInfo.fileId;
        runInAction(() => {
            appStore.hoveredFrame = null;
            imageList.replace(imageList.filter((image: {store: FrameStore}) => image.store !== closed && image.store !== hovered));
        });
        rs.restoreAllMocks();
        return hoveredFileId;
    };

    test.each([
        ["the selected image", 2, -1],
        ["an image before the selected one", 0, 1]
    ])("updates the image of the rest frequency panel when %s closes", (_name, closedIndex, expected) => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const frames = [0, 1, 2].map(fileId => Object.assign(frameOf(fileId), {updateWcsSystem: rs.fn()}));
        const layerList = new LayerListWidgetStore();
        layerList.setSelectedFrameIndex(2);
        runInAction(() => {
            (appStore.imageViewConfigStore as any).imageList.replace(frames.map(store => ({type: ImageType.FRAME, store})));
            appStore.widgetsStore.layerListWidgets.set("rest-freq-test", layerList);
        });

        (appStore as any).removeFrame(frames[closedIndex]);

        expect(layerList.selectedFrameIndex).toBe(expected);
        runInAction(() => {
            (appStore.imageViewConfigStore as any).imageList.clear();
            appStore.widgetsStore.layerListWidgets.delete("rest-freq-test");
        });
    });

    test("forgets the image under the mouse when that image closes", () => {
        const frame = frameOf(4);
        expect(closeWith(frame, frame, true)).toBeUndefined();
        expect(frame.clearSpatialReference).toHaveBeenCalledWith(false);
    });

    test("keeps the image under the mouse when another image closes, or when the backend does not close the image", () => {
        expect(closeWith(frameOf(4), frameOf(5), true)).toBe(5);
        const frame = frameOf(4);
        expect(closeWith(frame, frame, false)).toBe(4);
    });

    test.each(["a matched image", "the reference"])("removes %s from the images that share a color scale", closedImage => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const rasterFrameOf = (fileId: number) =>
            new FrameStore({
                fileId,
                directory: "",
                hdu: "",
                fileInfo: {} as any,
                fileInfoExtended: {depth: 1, axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 0, depth: 0}, headerEntries: []} as any,
                fileFeatureFlags: 0,
                renderMode: 0,
                beamTable: [],
                lelExpr: false,
                generated: false
            });
        const [reference, second, third] = [rasterFrameOf(11), rasterFrameOf(12), rasterFrameOf(13)];
        const imageList = (appStore.imageViewConfigStore as any).imageList;
        runInAction(() => imageList.replace([reference, second, third].map(store => ({type: ImageType.FRAME, store}))));
        appStore.setRasterScalingReference(reference);
        second.setRasterScalingReference(reference);
        third.setRasterScalingReference(reference);

        const isReferenceClosed = closedImage === "the reference";
        (appStore as any).removeFrame(isReferenceClosed ? reference : second);

        const newReference = isReferenceClosed ? second : reference;
        expect(appStore.rasterScalingReference).toBe(newReference);
        expect(newReference.secondaryRasterScalingImages).toEqual([third]);
        expect(third.rasterScalingReference).toBe(newReference);

        runInAction(() => imageList.clear());
        appStore.clearRasterScalingReference();
        rs.restoreAllMocks();
    });

    test("forgets a PV preview under the mouse when the preview closes", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closePvPreview").mockReturnValue(true);
        const preview = {dispose: rs.fn()} as unknown as FrameStore;
        runInAction(() => {
            appStore.previewFrames.set(6, preview as never);
            appStore.hoveredFrame = appStore.previewFrames.get(6) as never;
        });

        appStore.removePreviewFrame(6);

        expect(appStore.hoveredFrame).toBeNull();
        rs.restoreAllMocks();
    });

    test("a reused PV preview follows the cube of the successful request", async () => {
        const app = AppStore.Instance;
        const id = "pv-generator-0";
        const generator = new PvGeneratorWidgetStore();
        const preview = {
            frameInfo: {previewSourceFileId: 1},
            setFrameInfo(this: FrameStore, info: FrameStore["frameInfo"]) {
                this.frameInfo = info;
            },
            updatePreviewData: () => ({next: rs.fn()})
        } as unknown as FrameStore;
        const source = Object.assign(frameOf(2), {resetPvRequestState: rs.fn(), setIsRequestPVCancelling: rs.fn()});
        rs.spyOn(app.backendService, "requestPV").mockResolvedValue({previewData: {previewId: 0}});
        runInAction(() => {
            app.widgetsStore.pvGeneratorWidgets.set(id, generator);
            generator.setPreviewFrame(preview);
            (app.imageViewConfigStore as any).imageList.push({type: ImageType.FRAME, store: source});
        });
        try {
            await app.requestPreviewPV({fileId: 2, regionId: 3}, source, id);
            expect(generator.previewFrame?.frameInfo.previewSourceFileId).toBe(2);
        } finally {
            runInAction(() => {
                (app.imageViewConfigStore as any).imageList.clear();
                app.widgetsStore.pvGeneratorWidgets.delete(id);
            });
            rs.restoreAllMocks();
        }
    });

    test.each([
        ["closes its preview on the backend", false, 2, true],
        ["closes the older preview of the generator, which has lost its data on the backend", true, 2, true],
        ["keeps the preview for a newer request of another image", true, 3, false]
    ])("a PV preview that comes after its image is closed %s", async (_case, hasPreview, lastRequestedFileId, isPreviewClosed) => {
        const app = AppStore.Instance;
        const id = "pv-generator-0";
        const generator = new PvGeneratorWidgetStore();
        const preview = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileId: PREVIEW_PV_FILEID, previewSourceFileId: 1}, dispose: rs.fn()}) as FrameStore;
        const source = Object.assign(frameOf(2), {resetPvRequestState: rs.fn(), setIsRequestPVCancelling: rs.fn()});
        rs.spyOn(app.backendService, "requestPV").mockResolvedValue({previewData: {previewId: 0}});
        const closePvPreview = rs.spyOn(app.backendService, "closePvPreview").mockReturnValue(true);
        const openViewer = rs.spyOn(app.widgetsStore, "openPvPreviewViewer").mockImplementation(rs.fn());
        const showToast = rs.spyOn(AppToaster, "show").mockResolvedValue();
        runInAction(() => {
            (generator as any).previewRequest = {fileId: lastRequestedFileId};
            app.widgetsStore.pvGeneratorWidgets.set(id, generator);
            if (hasPreview) {
                app.previewFrames.set(0, preview);
                generator.setPreviewFrame(preview);
            }
        });
        try {
            await app.requestPreviewPV({fileId: 2, regionId: 3, previewSettings: {previewId: 0}}, source, id);
            expect(openViewer).not.toHaveBeenCalled();
            expect(showToast).not.toHaveBeenCalled();
            expect(closePvPreview.mock.calls).toEqual(isPreviewClosed ? [[0]] : []);
            expect(generator.previewFrame).toBe(isPreviewClosed ? null : preview);
            expect(app.previewFrames.size).toBe(isPreviewClosed ? 0 : 1);
            expect(source.resetPvRequestState).toHaveBeenCalled();
        } finally {
            runInAction(() => {
                app.previewFrames.clear();
                app.widgetsStore.pvGeneratorWidgets.delete(id);
            });
            rs.restoreAllMocks();
        }
    });

    test.each([
        ["keeps another image active", false],
        ["makes the first image active when the preview was active", true]
    ])("closing a PV preview %s", (_case, isPreviewActive) => {
        const app = AppStore.Instance;
        rs.spyOn(app.backendService, "closePvPreview").mockReturnValue(true);
        const imageList = (app.imageViewConfigStore as any).imageList;
        const frames = [0, 1, 2].map(frameOf);
        const preview = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileId: PREVIEW_PV_FILEID, previewSourceFileId: 1}, dispose: rs.fn()}) as FrameStore;
        runInAction(() => {
            frames.forEach(frame => imageList.push({type: ImageType.FRAME, store: frame}));
            app.previewFrames.set(0, preview);
            app.setActiveImage(isPreviewActive ? {type: ImageType.PV_PREVIEW, store: preview} : {type: ImageType.FRAME, store: frames[2]});
        });
        try {
            app.removePreviewFrame(0);
            expect(app.activeImage?.store).toBe(frames[isPreviewActive ? 0 : 2]);
        } finally {
            runInAction(() => {
                app.setActiveImage(null);
                imageList.clear();
                app.previewFrames.clear();
            });
            rs.restoreAllMocks();
        }
    });

    // An image and a preview can have the same ID, because each kind counts from 0
    test.each([
        ["keeps the PV preview of another image with the same ID as the preview", 0, 1, true],
        ["closes the PV preview that was made from it", 1, 1, false]
    ])("%s", (_case, closedFileId, sourceFileId, isPreviewKept) => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const closePvPreview = rs.spyOn(appStore.backendService, "closePvPreview").mockReturnValue(true);
        const imageList = (appStore.imageViewConfigStore as any).imageList;
        const frames = [0, 1].map(frameOf);
        const preview = Object.assign(Object.create(FrameStore.prototype), {frameInfo: {fileId: PREVIEW_PV_FILEID, previewSourceFileId: sourceFileId}, dispose: rs.fn()}) as FrameStore;
        const widgetStore = new PvGeneratorWidgetStore();
        runInAction(() => {
            frames.forEach(frame => imageList.push({type: ImageType.FRAME, store: frame}));
            appStore.previewFrames.set(0, preview);
            appStore.widgetsStore.pvGeneratorWidgets.set("pv-generator-0", widgetStore);
            widgetStore.setPreviewFrame(preview);
        });

        try {
            (appStore as any).removeFrame(frames[closedFileId]);

            expect(appStore.previewFrames.has(0)).toBe(isPreviewKept);
            expect(widgetStore.previewFrame).toBe(isPreviewKept ? preview : null);
            expect(closePvPreview.mock.calls).toEqual(isPreviewKept ? [] : [[0]]);
        } finally {
            runInAction(() => {
                imageList.clear();
                appStore.previewFrames.clear();
                appStore.widgetsStore.pvGeneratorWidgets.delete("pv-generator-0");
            });
            rs.restoreAllMocks();
        }
    });

    test("resets layer list rest-frequency frame selection when removing all frames", () => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
        const resetSelectedFrameIndex = rs.fn();
        appStore.widgetsStore.layerListWidgets.set("layer-list-test", {resetSelectedFrameIndex} as any);

        try {
            appStore.removeAllFrames();
            expect(resetSelectedFrameIndex).toHaveBeenCalledOnce();
        } finally {
            appStore.widgetsStore.layerListWidgets.delete("layer-list-test");
            rs.restoreAllMocks();
        }
    });
});

describe("AppStore cursor", () => {
    const appStore = AppStore.Instance;
    const previewOf = (x: number) =>
        Object.assign(Object.create(FrameStore.prototype), {
            frameInfo: {fileId: PREVIEW_PV_FILEID, fileFeatureFlags: 0, preview: true},
            cursorInfo: observable({posImageSpace: {x, y: 4}}),
            updateCursorRegion: rs.fn()
        }) as FrameStore;

    afterEach(() => {
        runInAction(() => {
            appStore.hoveredFrame = null;
            appStore.previewFrames.delete(6);
            appStore.previewFrames.delete(7);
        });
    });

    test("moves the cursor region of the PV preview under the cursor, though every preview has the same file id and none is in the image list", () => {
        const first = previewOf(1);
        const second = previewOf(2);
        runInAction(() => {
            appStore.previewFrames.set(6, first);
            appStore.previewFrames.set(7, second);
            appStore.hoveredFrame = second;
        });

        expect(second.updateCursorRegion).toHaveBeenCalledWith({x: 2, y: 4});
        expect(first.updateCursorRegion).not.toHaveBeenCalled();
    });

    test("keeps the last pixel of each preview when switching between them within one throttle interval", () => {
        const first = previewOf(1);
        const second = previewOf(2);
        runInAction(() => {
            appStore.previewFrames.set(6, first);
            appStore.previewFrames.set(7, second);
            appStore.hoveredFrame = first;
        });
        runInAction(() => (first.cursorInfo!.posImageSpace = {x: 3, y: 4}));
        appStore.setHoveredFrame(second);

        expect(first.updateCursorRegion).toHaveBeenLastCalledWith({x: 3, y: 4});
        expect(second.updateCursorRegion).toHaveBeenLastCalledWith({x: 2, y: 4});
    });

    test("does not move the cursor region of an image that closed before the throttled call", () => {
        const closed = previewOf(1);

        (appStore as any).setCursor(closed, {x: 1, y: 4});

        expect(closed.updateCursorRegion).not.toHaveBeenCalled();
    });
});

describe("AppStore.startingWorkspace", () => {
    afterEach(() => {
        window.history.replaceState(null, "", "/");
    });

    test("asks to check the size of the window when the address says so, for a workspace name or a key", () => {
        window.history.replaceState(null, "", "/?workspace=view&checkWindowSize=true");
        expect(AppStore.startingWorkspace()).toEqual({name: "view", isKey: false, checkWindowSize: true});

        window.history.replaceState(null, "", "/?key=abc&checkWindowSize=true");
        expect(AppStore.startingWorkspace()).toEqual({name: "abc", isKey: true, checkWindowSize: true});

        window.history.replaceState(null, "", "/?workspace=view");
        expect(AppStore.startingWorkspace()).toEqual({name: "view", isKey: false, checkWindowSize: false});
    });
});

describe("AppStore.resumeSession", () => {
    const appStore = AppStore.Instance;
    const createFrame = (fileId: number, properties: object = {}) =>
        Object.assign(Object.create(FrameStore.prototype), {
            frameInfo: {fileId, directory: "data", lelExpr: false, hdu: "", fileInfo: {name: `image${fileId}.fits`}, fileInfoExtended: {width: 10, height: 10}},
            frameRegionSet: {regions: []},
            contourConfig: {isEnabled: false},
            vectorOverlayConfig: {isEnabled: false},
            ...properties
        }) as FrameStore;

    const resume = async (frames: FrameStore[], reply: Promise<unknown>) => {
        const resumeSession = rs.spyOn(appStore.backendService, "resumeSession").mockReturnValue(reply as any);
        runInAction(() => (appStore.imageViewConfigStore as any).imageList.replace(frames.map(store => ({type: ImageType.FRAME, store}))));
        await (appStore as any).resumeSession();
        return resumeSession;
    };

    beforeEach(() => {
        rs.restoreAllMocks();
        rs.spyOn(appStore, "onSessionResumed" as any).mockImplementation(() => {});
    });

    afterEach(() => {
        runInAction(() => {
            (appStore.imageViewConfigStore as any).imageList.clear();
            appStore.isResumingSession = false;
        });
        rs.restoreAllMocks();
    });

    test("opens a complex image again by its file name, not by the expression of its amplitude", async () => {
        rs.spyOn(appStore.backendService, "loadFile").mockResolvedValue({fileId: 0} as any);
        const frame = createFrame(0);
        frame.frameInfo.fileInfo.name = "AMPLITUDE(vis.image)";
        rs.spyOn(appStore, "addFrame").mockImplementation(() => {
            runInAction(() => (appStore.imageViewConfigStore as any).imageList.replace([{type: ImageType.FRAME, store: frame}]));
            return true;
        });
        await appStore.loadFile("data", "vis.image", "", false);

        const resumeSession = await resume([frame], Promise.resolve());

        expect(resumeSession.mock.calls[0][0].images?.[0]).toMatchObject({file: "vis.image", directory: "data", lelExpr: false});
    });

    test("resumes hidden regions on the matched image without repeating the reference regions", async () => {
        const point = (regionId: number) => ({regionId, regionType: CARTA.RegionType.POINT, controlPoints: [{x: 10, y: 32}], rotation: 0});
        const reference = createFrame(0, {frameRegionSet: {regions: [point(1)]}});
        const matched = createFrame(1, {spatialReference: reference, frameRegionSet: {regions: [point(0), point(2)]}});
        const resumeSession = await resume([reference, matched], Promise.resolve());

        expect(resumeSession.mock.calls[0][0].images?.map(image => Object.keys(image.regions ?? {}))).toEqual([["1"], ["2"]]);
    });

    test("names the image without a vector overlay, so that the overlay of file 0 stays", async () => {
        const resumeSession = await resume([createFrame(0), createFrame(3)], Promise.resolve());

        const settings = resumeSession.mock.calls[0][0].images?.map(image => {
            const {fileId, stokesIntensity, stokesAngle} = CARTA.ImageProperties.decode(CARTA.ImageProperties.encode(image).finish()).vectorOverlaySettings;
            return {fileId, stokesIntensity, stokesAngle};
        });
        expect(settings).toEqual([
            {fileId: 0, stokesIntensity: -1, stokesAngle: -1},
            {fileId: 3, stokesIntensity: -1, stokesAngle: -1}
        ]);
    });

    test("closes the progress dialog when it fails, and tries again when the user wants to", async () => {
        const isResumingStates: boolean[] = [];
        const ask = rs
            .spyOn(appStore.alertStore, "showInteractiveAlert")
            .mockImplementationOnce(() => {
                isResumingStates.push(appStore.isResumingSession);
                return Promise.resolve(true);
            })
            .mockImplementationOnce(() => {
                isResumingStates.push(appStore.isResumingSession);
                return Promise.resolve(false);
            });

        const resumeSession = await resume([], Promise.reject(new Error("Problem loading files: 0")));

        expect(isResumingStates).toEqual([false, false]);
        expect(ask).toHaveBeenCalledTimes(2);
        expect(resumeSession).toHaveBeenCalledTimes(2);
        expect(appStore.isResumingSession).toBe(false);
    });
});

describe("AppStore.cancelRequestingPV", () => {
    const appStore = AppStore.Instance;

    afterEach(() => rs.restoreAllMocks());

    test.each([
        ["the first preview", 0, [[0]]],
        ["a later preview", 2, [[2]]],
        ["a PV image", undefined, []]
    ])("stops %s", (_name, previewId, stopped) => {
        const frame = {requestingPVProgress: 0.5, resetPvRequestState: rs.fn()};
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        rs.spyOn(appStore.backendService, "cancelRequestingPV").mockReturnValue(true);
        const stopPvPreview = rs.spyOn(appStore.backendService, "stopPvPreview").mockReturnValue(true);

        appStore.cancelRequestingPV(1, previewId);

        expect(stopPvPreview.mock.calls).toEqual(stopped);
        expect(frame.resetPvRequestState).toHaveBeenCalledTimes(stopped.length);
    });
});

describe("AppStore.waitForImageData", () => {
    beforeEach(() => void rs.useFakeTimers());
    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    const startWaiting = () => {
        const appStore = AppStore.Instance;
        const makeFrame = (isLoading: boolean) => ({contourProgress: 1, vectorOverlayStore: Object.assign(observable({isLoading}, {}, {proxy: false}), {stopLoading: rs.fn()})});
        const [shown, matched] = [makeFrame(false), makeFrame(true)];
        rs.spyOn(appStore.imageViewConfigStore, "visibleFrames", "get").mockReturnValue([shown] as any);
        rs.spyOn(appStore, "vectorOverlayFrames", "get").mockReturnValue(new Map([[shown, [shown, matched]]]) as any);
        const onReady = rs.fn();
        appStore.waitForImageData().then(onReady);
        return {matched, onReady};
    };

    test("waits for the vector overlay of a matched image and its repaint", async () => {
        const {matched, onReady} = startWaiting();
        await rs.advanceTimersByTimeAsync(5000);
        expect(onReady).not.toHaveBeenCalled();

        runInAction(() => (matched.vectorOverlayStore.isLoading = false));
        await rs.advanceTimersByTimeAsync(400);
        expect(onReady).not.toHaveBeenCalled();
        await rs.advanceTimersByTimeAsync(200);
        expect(onReady).toHaveBeenCalledTimes(1);
    });

    test("stops waiting for a vector overlay that never comes", async () => {
        const warn = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        const {matched, onReady} = startWaiting();
        await rs.advanceTimersByTimeAsync(62000);
        expect(onReady).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledTimes(1);
        expect(matched.vectorOverlayStore.stopLoading).toHaveBeenCalledTimes(1);
    });
});

describe("AppStore.exportImage", () => {
    afterEach(() => rs.restoreAllMocks());

    test("restores the image ratio and the zoom level when the export ends", async () => {
        const appStore = AppStore.Instance;
        const frame = {
            zoomLevel: 1,
            effectiveZoomLevel: {x: 1, y: 1},
            setZoom: rs.fn((zoom: number) => {
                frame.zoomLevel = zoom;
            })
        };
        rs.spyOn(appStore, "waitForImageData").mockResolvedValue(undefined);
        rs.spyOn(appStore, "frames", "get").mockReturnValue([frame] as any);
        rs.spyOn(appStore.imageViewConfigStore, "visibleFrames", "get").mockReturnValue([frame] as any);
        rs.spyOn(appStore, "activeFrame", "get")
            .mockReturnValueOnce(frame as any)
            .mockReturnValueOnce(frame as any)
            .mockReturnValue(undefined as any);

        appStore.exportImage(2);
        expect(appStore.imageRatio).toBe(2);
        expect(frame.setZoom).toHaveBeenCalledWith(2, true);
        await new Promise<void>(resolve => setTimeout(resolve, 0));

        expect(appStore.isExportingImage).toBe(false);
        expect(appStore.imageRatio).toBe(1);
        expect(frame.setZoom).toHaveBeenLastCalledWith(1, true);
        expect(frame.zoomLevel).toBe(1);
    });

    test("restores the image ratio and exporting state when waiting for image data fails", async () => {
        const appStore = AppStore.Instance;
        const errorSpy = rs.spyOn(console, "error").mockImplementation(() => {});
        const frame = {
            zoomLevel: 1,
            effectiveZoomLevel: {x: 1, y: 1},
            setZoom: rs.fn((zoom: number) => {
                frame.zoomLevel = zoom;
            })
        };
        rs.spyOn(appStore, "waitForImageData").mockRejectedValue(new Error("boom"));
        rs.spyOn(appStore, "frames", "get").mockReturnValue([frame] as any);
        rs.spyOn(appStore.imageViewConfigStore, "visibleFrames", "get").mockReturnValue([frame] as any);
        rs.spyOn(appStore, "activeFrame", "get").mockReturnValue(frame as any);

        appStore.exportImage(2);
        expect(appStore.imageRatio).toBe(2);
        await new Promise<void>(resolve => setTimeout(resolve, 0));

        expect(appStore.isExportingImage).toBe(false);
        expect(appStore.imageRatio).toBe(1);
        expect(frame.zoomLevel).toBe(1);
        expect(errorSpy).toHaveBeenCalledTimes(1);
    });
});
