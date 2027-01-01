import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure, observable, reaction, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {CatalogOverlay, CatalogSystemType, CatalogType, ConnectionStatus, ImageType, SystemType, WorkspaceItemKind} from "enums";
import {type Workspace, WorkspaceConfig} from "models";
import {WORKSPACE_VERSION, WorkspaceExistsError} from "models/Workspace";
import {ApiService, Deferred, type RuntimeConfig} from "services";
import {AppStore, CatalogOnlineQueryStore, CatalogProfileStore, FrameStore, NoticeLog, PREVIEW_PV_FILEID, scaleZoomForImageRatio, WorkspaceSnapshotter} from "stores";
import type {ImageMask} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {LayerListWidgetStore} from "stores/Widgets";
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

    test("forgets the results in the cache when another program has changed the file, and keeps what the image shows", () => {
        const forgetResults = rs.spyOn(appStore.regionAnalyses, "forgetResults").mockImplementation(() => {});
        const sendNow = rs.spyOn(appStore.planeRequests, "sendNow").mockImplementation(() => {});
        appStore.handleErrorStream({severity: 1, tags: ["image", "file_changed"], data: "10", message: "Another program has changed this file"} as any);
        expect(forgetResults).toHaveBeenCalledWith(10);
        expect(sendNow).not.toHaveBeenCalled();
    });

    test("does not fail catalog restores for unrelated or non-fatal errors", async () => {
        startPendingRestore(1);

        appStore.handleErrorStream({severity: 2, tags: ["image"], data: "1", message: "image warning"} as any);
        appStore.handleErrorStream({severity: 3, tags: ["image"], data: "1", message: "image error"} as any);
        appStore.handleErrorStream({severity: 3, tags: ["catalog_filter"], data: "1", message: "catalog error"} as any);

        expect(catalogStore.catalogRequests.isPending(1)).toBe(true);
        catalogStore.catalogRequests.failAll("test cleanup");
    });

    /** The answer of the backend to a request for rows that failed. */
    const failedRows = (fileId: number, requestId: number) => ({
        requestId,
        message: new CARTA.CatalogFilterResponse({fileId, outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "catalog request failed"}})
    });

    test("fails only the restore of the catalog whose request failed", async () => {
        const firstCompletion = startPendingRestore(7);
        startPendingRestore(8);

        catalogStore.handleFilterStream(failedRows(7, 1));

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

        // The failure of an earlier request does not end this one.
        catalogStore.handleFilterStream(failedRows(3, 11));
        expect(profileStore.isLoadingOntoImage).toBe(true);

        catalogStore.handleFilterStream(failedRows(3, 12));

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

describe("AppStore.isOpenFileDisabled", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        appStore.isLoadingWorkspace = false;
        appStore.sessionRestore.suspend();
    });

    test("turns the file actions off while a workspace is being restored", () => {
        // The keyboard reaches past the progress dialog, so the actions themselves have to refuse:
        // a restore does its own opening and closing and cannot have the user joining in.
        appStore.isLoadingWorkspace = true;

        expect(appStore.isOpenFileDisabled).toBe(true);
        expect(appStore.isAppendFileDisabled).toBe(true);
    });

    test("turns them off while a session is being resumed", () => {
        runInAction(() => (appStore.sessionRestore.isRunning = true));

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

    test("refuses a setting that a workspace cannot have, unless the user agrees to save without it", async () => {
        const issue = {kind: WorkspaceItemKind.Setting, subject: "border.width", message: "border.width is 40, and must be <= 30"};
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockImplementation(() => ({workspace: {} as Workspace, issues: [issue]}));
        const saveSpy = rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue({} as Workspace);

        await expect(appStore.saveWorkspace("test-workspace")).rejects.toThrow("A workspace cannot have this value: border.width is 40, and must be <= 30.");
        expect(saveSpy).not.toHaveBeenCalled();

        await expect(appStore.saveWorkspace("test-workspace", {shouldLeaveOutInvalid: true})).resolves.toBe(true);
        expect(saveSpy).toHaveBeenCalledTimes(1);
    });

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

            expect(set).toHaveBeenCalledWith("test-workspace", expect.objectContaining({files: [{id: 1, source: to}, stored.files![1]]}), true);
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

        test("asks the server to keep a workspace with the same name, and says that there is one", async () => {
            ApiService.runtimeConfig = {apiAddress: "http://localhost/api"};
            const put = rs.spyOn((appStore.apiService as any).axiosInstance, "put").mockRejectedValueOnce(httpError(409, {message: "It exists"}));
            const {workspace} = new WorkspaceSnapshotter().capture();
            await expect(appStore.apiService.setWorkspace("test-workspace", workspace)).rejects.toEqual(new WorkspaceExistsError("test-workspace", "It exists"));

            put.mockResolvedValueOnce({data: {}});
            await appStore.apiService.setWorkspace("test-workspace", workspace, true);
            const body = {workspaceName: "test-workspace", workspace};
            expect(put.mock.calls.map(([, sent]) => sent)).toEqual([
                {...body, overwrite: false},
                {...body, overwrite: true}
            ]);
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

    test.each([
        ["", "C:\\data\\a.fits"],
        ["/other", "C:/data/a.fits"],
        ["C:\\data", "a.fits"]
    ])("opens an image with a path of Windows by its folder and its name: %s %s", async (folder, file) => {
        const loadFile = rs.spyOn(appStore.backendService, "loadFile").mockRejectedValue(new Error("unreadable image"));
        await expect(appStore.loadFile(folder, file, "", false)).rejects.toThrow("unreadable image");
        expect(loadFile.mock.calls[0].slice(0, 2)).toEqual(["C:/data", "a.fits"]);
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

        (appStore as any).forgetLostRequests();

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

        (appStore as any).forgetLostRequests();

        expect(appStore.workspaceSaveBlocker).toBeUndefined();
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("refuses to save while a script job still makes images, after another load has cleared the shared loading flag", async () => {
        // A job that waits for the region data has not started to load a file yet.
        rs.spyOn(appStore.scripting, "hasRunningImageJobs").mockReturnValue(true);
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

describe("AppStore.updateViews", () => {
    const appStore = AppStore.Instance;
    const tiles = [{x: 0, y: 0, layer: 0}] as any[];
    const focusPoint = {x: 0, y: 0};
    const frame = {frameInfo: {fileId: 3}, headerUnit: "km/s"} as any;
    const updateViews = () => (appStore as any).updateViews([{frame, tiles, focusPoint}]);
    let requestTiles: any;

    beforeEach(() => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});
    });

    afterEach(() => {
        runInAction(() => {
            appStore.animatorStore.isAnimationActive = false;
            appStore.channelMapStore.isChannelMapEnabled = false;
        });
        rs.restoreAllMocks();
    });

    test("requests the tiles of an open image, with the precision of the preferences", () => {
        updateViews();
        expect(requestTiles.mock.calls).toEqual([[frame, {tiles, focusPoint, quality: appStore.preferenceStore.imageCompressionQuality}]]);
    });

    test.each([
        ["closed", undefined],
        ["closed and its ID is used again", {frameInfo: {fileId: 3}}]
    ])("does not request tiles for an image that is %s", (_name, found) => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(found as any);
        updateViews();
        expect(requestTiles).not.toHaveBeenCalled();
    });

    test("only tells an animation which tiles are in view", () => {
        const setAnimationView = rs.spyOn(appStore.tileService, "setAnimationView").mockImplementation(() => {});
        runInAction(() => (appStore.animatorStore.isAnimationActive = true));
        const isAnimated = rs.spyOn(appStore.animatorStore, "isAnimatedByServer").mockReturnValue(true);
        updateViews();
        expect(setAnimationView.mock.calls).toEqual([[3, tiles, appStore.preferenceStore.animationCompressionQuality]]);
        expect(requestTiles).not.toHaveBeenCalled();

        // Another image can be next to the one that plays.
        isAnimated.mockReturnValue(false);
        updateViews();
        expect([setAnimationView.mock.calls.length, requestTiles.mock.calls.length]).toEqual([1, 1]);
    });

    test("asks for the histogram of an image that opens in a channel map, but not for its tiles", () => {
        runInAction(() => (appStore.channelMapStore.isChannelMapEnabled = true));
        updateViews();
        expect(requestTiles.mock.calls).toEqual([[frame, {tiles: [], focusPoint, quality: appStore.preferenceStore.imageCompressionQuality}]]);

        rs.spyOn(appStore.tileService, "hasPlane").mockReturnValue(true);
        updateViews();
        expect(requestTiles).toHaveBeenCalledTimes(1);
    });
});

describe("AppStore.showAdjacentChannel", () => {
    test.each([
        ["goes to the next panel of a channel map with a step", true, 5, [["setChannel", 9]]],
        ["goes to the next channel of a channel map without a step", true, 1, [["incrementChannels", 1, 0]]],
        ["goes to the next channel without a channel map, whose step stays set", false, 5, [["incrementChannels", 1, 0]]]
    ])("%s", (_name, isChannelMapEnabled, channelStep, expected) => {
        const appStore = AppStore.Instance;
        const calls: unknown[] = [];
        const frame = {chosen: {channel: 4, stokes: 0}, setChannel: (channel: number) => calls.push(["setChannel", channel]), incrementChannels: (...deltas: number[]) => calls.push(["incrementChannels", ...deltas])};
        rs.spyOn(appStore, "activeFrame", "get").mockReturnValue(frame as unknown as FrameStore);
        rs.spyOn(appStore.channelMapStore, "channelStep", "get").mockReturnValue(channelStep);
        rs.spyOn(appStore.channelMapStore, "totalChannelNum", "get").mockReturnValue(20);
        runInAction(() => (appStore.channelMapStore.isChannelMapEnabled = isChannelMapEnabled));
        try {
            appStore.showAdjacentChannel(1);
        } finally {
            runInAction(() => (appStore.channelMapStore.isChannelMapEnabled = false));
            rs.restoreAllMocks();
        }
        expect(calls).toEqual(expected);
    });
});

describe("AppStore.requestCubeHistogram", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("asks only once for a cube histogram that is still being computed", () => {
        const renderConfig = {cubeHistogramProgress: 0, isCubeHistogramRequested: false, markCubeHistogramRequested: rs.fn(() => (renderConfig.isCubeHistogramRequested = true))};
        const frame = {frameInfo: {fileId: 3, fileInfoExtended: {stokes: 4}}, polarizations: [1, 2, 3, 4], chosen: {channel: 0, stokes: 0}, renderConfig} as any;
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        const request = rs.spyOn(appStore.regionAnalyses, "requestCubeHistogram").mockImplementation(() => {});

        appStore.requestCubeHistogram(3, "Qz");
        appStore.requestCubeHistogram(3);

        expect(request.mock.calls).toEqual([[frame, 1]]);
    });
});

describe("AppStore.handleFrameStream", () => {
    const appStore = AppStore.Instance;
    const histogram = {binWidth: 1, firstBinCenter: 0.5, bins: [1, 2], statistics: {validPixelCount: 3, sum: 6, squares: 8}};
    const shown = {binWidth: 1, firstBinCenter: 0.5, bins: [1, 2], numBins: 2, mean: 2, stdDev: 2};
    const animationRequest = 9;
    const showHeld = rs.fn();
    let show: any;

    const makeFrame = (properties: object = {}) => {
        const frame = {
            frameInfo: {fileId: 7},
            filename: "a.fits",
            requested: {channel: 3, stokes: 0},
            chosen: {channel: 32, stokes: 0},
            setChannels: rs.fn((channel: number, stokes: number) => Object.assign(frame, {chosen: {channel, stokes}})),
            show: rs.fn(({channel, stokes}: {channel: number; stokes: number}) => Object.assign(frame, {requested: {channel, stokes}})),
            ...properties
        };
        return frame as any;
    };
    const arrive = (planes: object[], requestId = 1) => appStore.handleFrameStream({frame: {frameId: 1, requestId, planes: planes.map(plane => ({fileId: 7, stokes: 0, ...plane})) as any}, showHeld});

    beforeEach(() => {
        showHeld.mockClear();
        appStore.backendService.animationRequestId = animationRequest;
        show = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
    });

    afterEach(() => {
        appStore.backendService.animationRequestId = undefined;
        rs.restoreAllMocks();
    });

    test("shows the histogram of the channel of the image", () => {
        const frame = makeFrame();
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        arrive([{channel: 3, histogram}]);
        expect(frame.show.mock.calls).toEqual([[{channel: 3, stokes: 0, histogram: shown, hasFailed: false, isPartial: undefined}]]);
        expect(showHeld).toHaveBeenCalledTimes(1);
    });

    // The image would keep the histogram of the last channel, because it does not ask for a channel that it already has.
    test.each([
        ["a channel that the image has left", {channel: 0}],
        ["a Stokes that the image has left", {channel: 32, stokes: 1}],
        ["the shown channel with another Stokes", {channel: 3, stokes: 1}],
        ["a panel of the channel map with the channel that the image has not asked for yet", {channel: 32}]
    ])("skips the frame of %s", (_name, plane) => {
        const frame = makeFrame();
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        arrive([plane]);
        expect(frame.show).not.toHaveBeenCalled();
        expect(showHeld).not.toHaveBeenCalled();
        expect(frame.requested).toEqual({channel: 3, stokes: 0});
    });

    test("moves all images of an animation together, also a hidden one, and not those of a stopped animation", () => {
        const frames = [makeFrame(), makeFrame()];
        rs.spyOn(appStore, "getFrame").mockImplementation(fileId => frames[(fileId ?? 0) - 7]);
        const planes = [
            {channel: 40, histogram},
            {fileId: 8, channel: 41, histogram}
        ];
        arrive(planes, animationRequest - 1);
        expect(frames.map(({requested}) => requested.channel)).toEqual([3, 3]);
        arrive(planes, animationRequest);
        expect(frames.map(({requested, chosen}) => [requested.channel, chosen.channel])).toEqual([
            [40, 40],
            [41, 41]
        ]);
    });

    test("says why a plane has no pixels, and does not keep the old histogram", () => {
        const frame = makeFrame({requested: {channel: 32, stokes: 0}});
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        const addError = rs.spyOn(appStore.logStore, "addError").mockImplementation(() => {});
        const failure = {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is cut off"};

        arrive([{channel: 32, failure}]);
        expect(frame.show.mock.calls).toEqual([[{channel: 32, stokes: 0, histogram: undefined, hasFailed: true, isPartial: undefined}]]);
        const message = "Channel 32 of a.fits cannot be shown: The file is cut off";
        expect(addError).toHaveBeenCalledWith(message, ["server-sent"]);
        expect(show.mock.calls).toEqual([[expect.objectContaining({message})]]);

        // Only some tiles are missing.
        arrive([{channel: 32, failure, isPartial: true}]);
        expect(frame.show.mock.lastCall).toEqual([{channel: 32, stokes: 0, histogram: undefined, hasFailed: false, isPartial: true}]);
        expect(show).toHaveBeenLastCalledWith(expect.objectContaining({message: "A part of channel 32 of a.fits cannot be shown: The file is cut off"}));

        // An animation only writes it into the log.
        arrive([{channel: 33, failure}], animationRequest);
        expect(addError).toHaveBeenCalledTimes(3);
        expect(show).toHaveBeenCalledTimes(2);
    });

    test("does not move an image to a plane that was dropped", () => {
        const frame = makeFrame();
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        arrive([{channel: 40, failure: {code: CARTA.ErrorCode.ERROR_CANCELLED}}], animationRequest);
        expect(frame.requested.channel).toBe(3);
        expect(show).not.toHaveBeenCalled();
    });
});

describe("AppStore contours and vectors", () => {
    const appStore = AppStore.Instance;
    const frame = {filename: "a.fits", updateFromContourData: rs.fn(), updateFromVectorOverlayData: rs.fn(), contourConfig: {}} as any;
    const contours = (part: CARTA.PartOfResult.$Properties) => ({fileId: 7, contourSets: [{level: 1, part}]}) as unknown as CARTA.ContourImageData;

    beforeEach(() => {
        frame.updateFromContourData.mockClear();
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
    });

    afterEach(() => rs.restoreAllMocks());

    test("are shown at once without an animation, and with the tiles of their frame in one", () => {
        let show = () => {};
        const hold = rs.spyOn(appStore.tileService, "holdForFrame").mockImplementation((_frameId, showLater) => {
            show = showLater;
            return true;
        });
        appStore.handleContourImageStream(contours({}));
        expect(hold).not.toHaveBeenCalled();
        expect(frame.updateFromContourData).toHaveBeenCalledTimes(1);

        appStore.handleContourImageStream(contours({frameId: 4}));
        appStore.handleVectorTileStream({fileId: 7, part: {frameId: 4}} as any);
        expect(hold.mock.calls.map(([frameId]) => frameId)).toEqual([4, 4]);
        expect(frame.updateFromContourData).toHaveBeenCalledTimes(1);
        show();
        expect(frame.updateFromVectorOverlayData).toHaveBeenCalledTimes(1);
    });

    test("say why they failed, but not when they were only cancelled", () => {
        const addError = rs.spyOn(appStore.logStore, "addError").mockImplementation(() => {});
        appStore.handleContourImageStream(contours({outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "Too many lines"}}));
        appStore.handleContourImageStream(contours({outcome: {code: CARTA.ErrorCode.ERROR_CANCELLED}}));
        expect(addError.mock.calls).toEqual([["The contours of a.fits failed: Too many lines", ["server-sent"]]]);
    });

    test("tell the user why they are missing, once for each reason and setting, also for the channels of a map", () => {
        const showToast = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        rs.spyOn(appStore.logStore, "addError").mockImplementation(() => {});
        const failed = contours({outcome: {code: CARTA.ErrorCode.ERROR_UNSUPPORTED, message: "Level 0 has too many points. Use a higher level."}});
        const failingFrame = {...frame, contourConfig: {smoothingMode: 0, smoothingFactor: 4}, mapLines: {addContours: rs.fn()}};
        rs.spyOn(appStore, "getFrame").mockReturnValue(failingFrame);
        appStore.handleContourImageStream(failed);
        rs.spyOn(appStore.tileService, "isMapped").mockReturnValue(true);
        appStore.handleContourImageStream(failed);
        expect(showToast).toHaveBeenCalledTimes(1);
        expect(showToast.mock.calls[0][0]).toMatchObject({message: "The contours of a.fits are not complete. Level 0 has too many points. Use a higher level."});

        failingFrame.contourConfig.smoothingFactor = 8;
        appStore.handleContourImageStream(failed);
        appStore.handleContourImageStream(contours({outcome: {code: CARTA.ErrorCode.ERROR_CANCELLED}}));
        expect(showToast).toHaveBeenCalledTimes(2);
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
    });

    test("copies no regions of the reference to a matched image that closes", () => {
        const frame = frameOf(4);
        closeWith(frame, frame, true);
        expect(frame.clearSpatialReference).toHaveBeenCalledWith(false);
    });

    test("keeps the image under the mouse when another image closes, or when the backend does not close the image", () => {
        expect(closeWith(frameOf(4), frameOf(5), true)).toBe(5);
        const frame = frameOf(4);
        expect(closeWith(frame, frame, false)).toBe(4);
    });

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

    describe("raster scaling in different units", () => {
        /** Gives a frame a factor from the reference to its unit. */
        function createFrames(factors: (number | undefined)[]) {
            const appStore = AppStore.Instance;
            const frames = factors.map((factor, i) => {
                const frame = rasterFrameOf(21 + i);
                const observedFactor = observable.box(factor);
                Object.assign(frame, {getIntensityFactorFrom: () => observedFactor.get()});
                return Object.assign(frame, {setFactor: (value: number | undefined) => runInAction(() => observedFactor.set(value))});
            });
            runInAction(() => (appStore.imageViewConfigStore as any).imageList.replace(frames.map(store => ({type: ImageType.FRAME, store}))));
            appStore.setRasterScalingReference(frames[0]);
            frames[0].renderConfig.setCustomScale(-1, 2);
            const rangeOf = ({renderConfig}: FrameStore) => [renderConfig.scaleMinVal, renderConfig.scaleMaxVal];
            return {appStore, frames, rangeOf};
        }

        afterEach(() => {
            AppStore.Instance.clearRasterScalingReference();
            runInAction(() => (AppStore.Instance.imageViewConfigStore as any).imageList.clear());
            rs.restoreAllMocks();
        });

        test("converts the range both ways, and again for a channel with another factor", () => {
            const {appStore, frames, rangeOf} = createFrames([1, 10]);
            appStore.setRasterScalingMatchingEnabled(frames[1], true);
            expect(rangeOf(frames[1])).toEqual([-10, 20]);
            frames[1].renderConfig.setCustomScale(-20, 40);
            expect(rangeOf(frames[0])).toEqual([-2, 4]);
            frames[1].setFactor(5);
            expect(rangeOf(frames[1])).toEqual([-10, 20]);
            expect(rangeOf(frames[0])).toEqual([-2, 4]);
            appStore.setRasterScalingMatchingEnabled(frames[1], false);
            frames[1].setFactor(1);
            expect(rangeOf(frames[1])).toEqual([-10, 20]);
        });

        test("refuses an image without a conversion, and leaves it out when all images are matched", () => {
            const {appStore, frames, rangeOf} = createFrames([1, 10, undefined]);
            const before = rangeOf(frames[2]);
            expect(() => appStore.setRasterScalingMatchingEnabled(frames[2], true)).toThrow(/cannot be matched to .*there is no conversion/);
            appStore.matchAllRasterScaling();
            expect(frames.map(frame => frame.rasterScalingReference)).toEqual([null, frames[0], null]);
            expect(rangeOf(frames[2])).toEqual(before);
        });

        test("a new reference keeps only the images that can be converted to it", () => {
            const {appStore, frames, rangeOf} = createFrames([1, 10, 100]);
            appStore.matchAllRasterScaling();
            const warning = rs.spyOn(appStore.logStore, "addWarning");
            frames[0].setFactor(0.1);
            frames[2].setFactor(undefined);
            appStore.setRasterScalingReference(frames[1]);
            expect(frames.map(frame => frame.rasterScalingReference)).toEqual([frames[1], null, null]);
            expect(rangeOf(frames[1])).toEqual([-10, 20]);
            expect(rangeOf(frames[0])).toEqual([-1, 2]);
            expect(warning).toHaveBeenCalledTimes(1);
        });
    });

    test.each(["a matched image", "the reference"])("removes %s from the images that share a color scale", closedImage => {
        const appStore = AppStore.Instance;
        rs.spyOn(appStore.backendService, "closeFile").mockReturnValue(true);
        rs.spyOn(appStore.tileService, "handleFileClosed").mockImplementation(rs.fn());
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

describe("AppStore.waitForImageData", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    /** Shows an image that has reached its channel, and returns it. */
    function showImage() {
        const frame = withPlanes(observable({frameInfo: {fileId: 99}, isChosenPlaneShown: true, isWaitingForContours: false, isWaitingForVectorOverlay: false}));
        rs.spyOn(appStore.imageViewConfigStore, "visibleFrames", "get").mockReturnValue([frame] as never);
        return frame;
    }

    test("tells what the shown images still wait for", () => {
        const frame = showImage();
        expect(appStore.pendingDrawing).toEqual([]);
        runInAction(() => {
            frame.isChosenPlaneShown = false;
            frame.pixelChanges.choose({axisPositions: new Map([[3, 1]])});
            frame.isWaitingForContours = true;
            frame.isWaitingForVectorOverlay = true;
        });
        expect(appStore.pendingDrawing).toEqual(["channel", "axisPositions", "contours", "vectorOverlay"]);
        runInAction(() => {
            frame.isChosenPlaneShown = true;
            frame.pixelChanges.confirm(frame.chosen.pixels);
            frame.isWaitingForContours = false;
            frame.isWaitingForVectorOverlay = false;
        });
        expect(appStore.pendingDrawing).toEqual([]);

        // The plane of an image that the backend does not have cannot come.
        rs.spyOn(appStore, "isImageAvailable").mockReturnValue(false);
        runInAction(() => (frame.isChosenPlaneShown = false));
        expect(appStore.pendingDrawing).toEqual([]);
    });

    test("gives an error for an image view that the browser cannot draw or encode", () => {
        showImage();
        rs.spyOn(appStore, "activeFrame", "get").mockReturnValue({overlayStore: {padding: {}}} as never);
        const show = rs.spyOn(AppToaster, "show").mockImplementation(async () => {});
        const size = rs.spyOn(appStore, "fullViewWidth", "get").mockReturnValue(0);
        rs.spyOn(appStore, "fullViewHeight", "get").mockReturnValue(600);
        expect(() => appStore.getImageDataUrl("white")).toThrow("The image view is empty");

        size.mockReturnValue(9000);
        appStore.decreaseImageRatio();
        appStore.decreaseImageRatio();
        expect(show).toHaveBeenCalledTimes(1);
        expect(() => appStore.getImageDataUrl("white")).toThrow("The image view is too large for this browser");
        appStore.setIsImageViewTooLarge(false);
    });

    test("returns when the canvas has redrawn", async () => {
        rs.spyOn(appStore, "setCanvasUpdated").mockImplementation(() => appStore.setIsCanvasUpdated(true));
        await expect(appStore.waitForImageData(5000)).resolves.toEqual([]);
    });

    test("stops waiting for a channel that never comes, and for a canvas that keeps redrawing", async () => {
        runInAction(() => (showImage().isChosenPlaneShown = false));
        rs.spyOn(appStore, "setCanvasUpdated").mockImplementation(rs.fn());
        await expect(appStore.waitForImageData(1100)).resolves.toEqual(["channel", "canvas"]);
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

describe("AppStore after a reconnect", () => {
    const appStore = AppStore.Instance;
    const {backendService, tileService} = appStore;
    const createFrame = (fileId: number, {masks, ...properties}: {masks?: ImageMask[]; [name: string]: unknown} = {}, description?: CARTA.ImageDescription.$Properties) => {
        const frame = withPlanes(Object.create(FrameStore.prototype), {channel: 4, description, masks});
        frame.requested = {...frame.requested, channel: 1};
        return Object.assign(frame, {
            frameInfo: {fileId, directory: "data", lelExpr: false, hdu: "", generated: false, fileInfo: {name: `image${fileId}.fits`}, fileInfoExtended: {width: 10, height: 10, depth: 9, stokes: 1}},
            contourConfig: {isEnabled: false},
            vectorOverlayConfig: {isEnabled: false},
            applyContours: rs.fn(),
            applyVectorOverlay: rs.fn(),
            ...properties
        }) as FrameStore;
    };
    const openImages = (...frames: FrameStore[]) => runInAction(() => (appStore.imageViewConfigStore as any).imageList.replace(frames.map(store => ({type: ImageType.FRAME, store}))));
    const setStatus = (status: ConnectionStatus) => runInAction(() => (backendService.connectionStatus = status));
    let connect: MockInstance;
    let requestTiles: MockInstance;

    beforeEach(() => {
        rs.restoreAllMocks();
        rs.spyOn(console, "log").mockImplementation(() => {});
        rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        rs.spyOn(FrameStore.prototype, "requiredTiles", "get").mockReturnValue([[], {x: 0, y: 0}]);
        // Other tests leave catalogs open.
        runInAction(() => appStore.catalogStore.catalogProfileStores.clear());
        rs.spyOn(appStore.regionAnalyses, "resume").mockImplementation(() => {});
        rs.spyOn(appStore.animatorStore, "stopAnimation").mockImplementation(() => {});
        requestTiles = rs.spyOn(tileService, "requestTiles").mockImplementation(() => {});
        connect = rs.spyOn(backendService, "connect").mockImplementation(async () => {
            setStatus(ConnectionStatus.ACTIVE);
            return {sessionId: 5};
        });
        rs.spyOn(backendService, "loadFile").mockImplementation(async (_directory, _file, _hdu, fileId) => ({fileId, fileInfoExtended: {width: 10, height: 10, depth: 9, stokes: 1}}));
    });

    afterEach(() => {
        openImages();
        setStatus(ConnectionStatus.CLOSED);
        appStore.alertStore.dismissAlert();
        appStore.sessionRestore.suspend();
        rs.restoreAllMocks();
    });

    test("sends the images and all that they show to the new connection, and keeps their stores", async () => {
        const [plain, drawn] = [createFrame(0), createFrame(3, {contourConfig: {isEnabled: true}, vectorOverlayConfig: {isEnabled: true}})];
        openImages(plain, drawn);
        const forgetConnection = rs.spyOn(tileService, "forgetConnection");
        const reset = rs.spyOn(appStore.regionAnalyses, "reset");

        await appStore.onReconnectAlertClosed();

        expect(connect).toHaveBeenCalledTimes(1);
        expect([forgetConnection.mock.calls.length, reset.mock.calls.length]).toEqual([1, 1]);
        expect(appStore.frames).toEqual([plain, drawn]);
        // Each image tells its plane again, at the channel that the user chose last.
        expect(requestTiles.mock.calls.map(([frame, , isNewPlane]) => [frame, isNewPlane])).toEqual([
            [plain, true],
            [drawn, true]
        ]);
        expect(plain.requested.channel).toBe(4);
        expect([plain, drawn].map(({applyContours, applyVectorOverlay}) => [applyContours, applyVectorOverlay].map(apply => (apply as unknown as MockInstance).mock.calls.length))).toEqual([
            [0, 0],
            [1, 1]
        ]);
    });

    describe("with another mask", () => {
        const mask = {stokes: 0, min: 0.5, isInsideHidden: false};
        const createMaskedFrame = (properties: object = {}) =>
            createFrame(0, {
                renderConfig: {updateCubeHistogram: rs.fn(), isUsingCubeHistogram: false, isUsingCubeHistogramContours: false},
                contourStores: new Map([[1, {expectNew: rs.fn()}]]),
                vectorOverlayStore: {expectNew: rs.fn()},
                mapLines: {expectNew: rs.fn()},
                ...properties
            });
        let setImageMask: MockInstance<typeof backendService.setImageMask>;
        let changeMask: MockInstance;

        beforeEach(() => {
            setStatus(ConnectionStatus.ACTIVE);
            setImageMask = rs.spyOn(backendService, "setImageMask").mockResolvedValue({outcome: {}});
            changeMask = rs.spyOn(tileService, "changeMask").mockImplementation(() => {});
            rs.spyOn(appStore.regionAnalyses, "changePixels").mockImplementation(() => {});
        });

        test.each([true, false])("an image forgets what it has, and asks for its tiles again. Its plane is shown: %s", async isPlaneShown => {
            const frame = createMaskedFrame();
            openImages(frame);
            rs.spyOn(tileService, "isPlaneShown").mockReturnValue(isPlaneShown);
            rs.spyOn(appStore.imageViewConfigStore, "visibleFrames", "get").mockReturnValue([frame]);

            const newestRequestId = rs.spyOn(backendService, "newestRequestId", "get").mockReturnValue(7);
            const applied = appStore.applyMasks(frame, [mask]);
            newestRequestId.mockReturnValue(9);
            await applied;

            expect(setImageMask).toHaveBeenCalledWith(0, [{stokes: {index: 0}, min: 0.5, isInsideHidden: false}]);
            expect(frame.backendPixels.masks).toEqual([mask]);
            // What was asked for after the mask still comes.
            expect(changeMask).toHaveBeenCalledWith(frame, 7);
            expect(appStore.regionAnalyses.changePixels).toHaveBeenCalledWith(frame);
            expect(frame.contourStores.get(1)?.expectNew).toHaveBeenCalled();
            // The backend sends the histogram of the shown plane by itself.
            expect(requestTiles.mock.calls.map(([, , isNewPlane]) => !!isNewPlane)).toEqual([!isPlaneShown]);
        });

        test("an image has a new mask at once, and goes back to its own one when the backend refuses it", async () => {
            const frame = createMaskedFrame();
            openImages(frame);
            setImageMask.mockRejectedValue(new Error("no memory"));
            const applied = appStore.applyMasks(frame, [mask]);
            expect([frame.isMasked, frame.chosen.pixels.masks, frame.backendPixels.masks]).toEqual([true, [mask], []]);
            await expect(applied).rejects.toThrow("no memory");
            expect([frame.isMasked, frame.chosen.pixels.masks, changeMask.mock.calls]).toEqual([false, [], []]);
        });

        test("two changes at the same time come one after the other, and keep each other", async () => {
            const frame = createMaskedFrame();
            openImages(frame);
            const other = {...mask, stokes: 1, min: 10};
            const add = (added: typeof mask) => appStore.applyMasks(frame, masks => [...masks, added]);
            const changes = [add(mask), add(other)];
            await Promise.all(changes);
            expect(frame.backendPixels.masks).toEqual([mask, other]);
            expect(setImageMask.mock.calls.map(([, ranges]) => ranges.length)).toEqual([1, 2]);

            // One that fails does not hold up the next one.
            setImageMask.mockRejectedValueOnce(new Error("no memory"));
            const failing = appStore.applyMasks(frame, []);
            const last = appStore.applyMasks(frame, [other]);
            await Promise.all([failing, last]);
            expect(frame.backendPixels.masks).toEqual([other]);
        });

        test("a mask waits until the backend has the image again", async () => {
            const frame = createMaskedFrame({masks: [{...mask, min: 0.25}]});
            openImages(frame);
            const isOpened = new Deferred<any>();
            rs.spyOn(backendService, "loadFile").mockReturnValue(isOpened.promise);
            const restored = appStore.onReconnectAlertClosed();
            await rs.waitFor(() => expect(backendService.loadFile).toHaveBeenCalled());

            const applied = appStore.applyMasks(frame, [mask]);
            await Promise.resolve();
            expect(setImageMask).not.toHaveBeenCalled();
            isOpened.resolve({fileId: 0, fileInfoExtended: {width: 10, height: 10, depth: 9, stokes: 1}});
            await Promise.all([restored, applied]);
            expect(setImageMask.mock.calls.map(([, ranges]) => ranges[0].min)).toEqual([0.5]);
            expect(frame.isChangingPixels).toBe(false);
        });

        test("a moment of an earlier mask is made with it, and the image gets its own mask back", async () => {
            const frame = createMaskedFrame({masks: [mask]});
            openImages(frame);
            const sent: unknown[] = [];
            setImageMask.mockImplementation(async (_fileId, ranges) => {
                sent.push(ranges.map(({min}) => min));
                return {};
            });
            const send = async () => sent.push("moment");
            await appStore.sendWith(frame.pixelChanges.of({masks: [], axisPositions: new Map()}), send);
            expect(sent).toEqual([[], "moment", [0.5]]);
            expect(changeMask).toHaveBeenCalledTimes(1);

            sent.length = 0;
            await appStore.sendWith(frame.pixelChanges.of({masks: [{...mask}], axisPositions: new Map()}), send);
            expect(sent).toEqual(["moment"]);
        });
    });

    describe("at another place of an axis that is not shown", () => {
        const description = {axes: [10, 10, 9, 4].map(length => ({length})), selectedAxes: {x: 0, y: 1, channel: 2}};
        const createTimeCube = () =>
            createFrame(
                0,
                {
                    renderConfig: {updateCubeHistogram: rs.fn(), isUsingCubeHistogram: false, isUsingCubeHistogramContours: false},
                    contourStores: new Map([[1, {expectNew: rs.fn()}]]),
                    mapLines: {expectNew: rs.fn()}
                },
                description
            );
        let changeMask: MockInstance;
        let setAxisPositions: MockInstance<typeof backendService.setAxisPositions>;

        beforeEach(() => {
            setStatus(ConnectionStatus.ACTIVE);
            changeMask = rs.spyOn(tileService, "changeMask").mockImplementation(() => {});
            rs.spyOn(appStore.regionAnalyses, "changePixels").mockImplementation(() => {});
            setAxisPositions = rs.spyOn(backendService, "setAxisPositions").mockResolvedValue({beamTable: [{majorAxis: 2}]});
        });

        test("an image has the new beam, forgets its old results but no tiles, and goes to its plane again", async () => {
            const frame = createTimeCube();
            openImages(frame);
            const moved = appStore.setAxisPositions(frame, new Map([[3, 2]]));
            expect(requestTiles).not.toHaveBeenCalled();
            await moved;

            expect(setAxisPositions.mock.calls).toEqual([[0, [{axis: 3, index: 2}]]]);
            expect(frame.frameInfo.beamTable).toEqual([{majorAxis: 2}]);
            expect(frame.contourStores.get(1)?.expectNew).toHaveBeenCalledTimes(1);
            expect(appStore.regionAnalyses.changePixels).toHaveBeenCalledWith(frame);
            expect(changeMask).not.toHaveBeenCalled();
            expect(requestTiles.mock.calls.map(([image, , isNewPlane]) => [Array.from(image.backendPixels.axisPositions), isNewPlane])).toEqual([[[[3, 2]], true]]);
        });

        test("tells once on the screen that the coordinates stay those of the first place, if they depend on it", async () => {
            const frame = createTimeCube();
            Object.defineProperty(frame, "hasCoordinatesOfOnePlace", {value: true});
            openImages(frame);
            await appStore.setAxisPositions(frame, new Map([[3, 2]]));
            await appStore.setAxisPositions(frame, new Map([[3, 1]]));
            const texts = rs.mocked(AppToaster.show).mock.calls.map(([{message}]) => message);
            expect(texts.filter(text => `${text}`.includes("coordinates"))).toEqual([expect.stringContaining("The coordinates of image0.fits change along an axis that is not shown")]);
        });

        test("stops the playback and tells the user when the backend refuses a place", async () => {
            const frame = createTimeCube();
            openImages(frame);
            setAxisPositions.mockRejectedValue(new Error("the file is gone"));
            expect(await appStore.goToAxisPosition(frame, 3, 2)).toBe(false);
            expect(appStore.animatorStore.stopAnimation).toHaveBeenCalledTimes(1);
            expect(rs.mocked(AppToaster.show).mock.lastCall?.[0].message).toBe("Could not go to another place of image0.fits: the file is gone");
            expect(frame.isChangingPixels).toBe(false);
        });

        test("a moment of an earlier place is made there, and the image goes back and asks for its tiles again", async () => {
            const frame = createTimeCube();
            openImages(frame);
            const sent: unknown[] = [];
            setAxisPositions.mockImplementation(async (_fileId, positions) => {
                sent.push(positions.map(({index}) => index));
                return {};
            });
            await appStore.sendWith(frame.pixelChanges.of({masks: [], axisPositions: new Map([[3, 1]])}), async () => sent.push("moment"));
            expect(sent).toEqual([[1], "moment", [0]]);
            expect(changeMask).toHaveBeenCalledTimes(1);
        });

        test("a place that was chosen while the image was opened again is sent when it is there", () => {
            const frame = createTimeCube();
            openImages(frame);
            frame.pixelChanges.choose({axisPositions: new Map([[3, 1]])});
            appStore.showRestoredImage(frame, false);
            expect(setAxisPositions.mock.calls).toEqual([[0, [{axis: 3, index: 1}]]]);
        });
    });

    test("asks for no view of an image that is not there again", async () => {
        const frame = createFrame(0);
        openImages(frame);
        setStatus(ConnectionStatus.ACTIVE);
        runInAction(() => (frame.chosen = {...frame.chosen, channel: 2}));
        appStore.planeRequests.sendNow([frame]);
        expect(requestTiles).toHaveBeenCalledTimes(1);

        setStatus(ConnectionStatus.CLOSED);
        expect(appStore.isImageAvailable(frame)).toBe(false);
        runInAction(() => (frame.chosen = {...frame.chosen, channel: 3}));
        appStore.planeRequests.sendNow([frame]);
        expect(requestTiles).toHaveBeenCalledTimes(1);
        // The restored image takes the last channel.
        expect(frame.requested.channel).toBe(3);
    });

    test.each([
        [true, 1],
        [false, 0]
    ])("with alerts shown: %s, a lost connection is tried again %i time(s)", async (areAlertsShown, count) => {
        connect.mockRejectedValue("no server");
        rs.spyOn(console, "error").mockImplementation(() => {});
        setStatus(ConnectionStatus.ACTIVE);
        NoticeLog.Instance.areAlertsShown = areAlertsShown;
        try {
            setStatus(ConnectionStatus.CLOSED);
            // The user closes the alert, if there is one.
            appStore.alertStore.handleInteractiveAlertClosed(false);
            await new Promise(resolve => setTimeout(resolve));
            expect(connect).toHaveBeenCalledTimes(count);
        } finally {
            NoticeLog.Instance.areAlertsShown = true;
        }
    });

    test("restores nothing when the connection fails", async () => {
        openImages(createFrame(0));
        connect.mockRejectedValue("no server");
        rs.spyOn(console, "error").mockImplementation(() => {});
        await appStore.onReconnectAlertClosed();
        expect(backendService.loadFile).not.toHaveBeenCalled();
    });

    test("closes the images that an interrupted workspace restore had open in the background", async () => {
        const [shown, background] = [createFrame(0), createFrame(1)];
        openImages(shown, background);
        appStore.addBackgroundImage(background);
        const removed: FrameStore[] = [];
        rs.spyOn(appStore as any, "removeFrame").mockImplementation((...args: unknown[]) => {
            removed.push(args[0] as FrameStore);
            openImages(shown);
        });
        await appStore.onReconnectAlertClosed();
        expect(removed).toEqual([background]);
        expect(rs.mocked(backendService.loadFile).mock.calls.map(call => call[3])).toEqual([0]);
    });

    test("names failures in one alert, and a cancel only in a toast", () => {
        const {alertStore} = appStore;
        appStore.showRestoreFailure("Could not restore a.fits", false);
        expect([alertStore.isAlertVisible, alertStore.alertText, rs.mocked(AppToaster.show).mock.calls.length]).toEqual([true, "Could not restore a.fits", 0]);
        alertStore.dismissAlert();
        appStore.showRestoreFailure("Not restored: b.fits", true);
        expect([alertStore.isAlertVisible, rs.mocked(AppToaster.show).mock.calls.length]).toEqual([false, 1]);
    });
});

describe("AppStore.handleScriptingRequest", () => {
    test.each([
        ["sends the response on the same connection", 0, 1],
        ["sends no response to the server of another connection", 1, 0]
    ])("%s", async (_name, newConnections, sent) => {
        const {backendService, scriptingService} = AppStore.Instance;
        let finish = (_response: CARTA.ScriptingResponse.$Properties) => {};
        rs.spyOn(scriptingService, "handleScriptingRequest").mockReturnValue(new Promise(resolve => (finish = resolve)));
        const send = rs.spyOn(backendService, "sendScriptingResponse").mockReturnValue(true);

        AppStore.Instance.handleScriptingRequest({scriptingRequestId: 1});
        backendService.connectionNumber += newConnections;
        finish({scriptingRequestId: 1, success: true});
        await Promise.resolve();
        await Promise.resolve();

        expect(send).toHaveBeenCalledTimes(sent);
        rs.restoreAllMocks();
    });

    test("sends the notes of the requests that the call made", async () => {
        const {backendService, scriptingService} = AppStore.Instance;
        rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        rs.spyOn(scriptingService, "handleScriptingRequest").mockImplementation(async () => {
            backendService.noteStream.next(["Line 2 was left out."]);
            return {scriptingRequestId: 1, success: true, outcome: {}};
        });
        const send = rs.spyOn(backendService, "sendScriptingResponse").mockReturnValue(true);

        AppStore.Instance.handleScriptingRequest({scriptingRequestId: 1});
        await Promise.resolve();
        await Promise.resolve();
        // A later note is not of this call.
        backendService.noteStream.next(["Line 5 was left out."]);

        expect(send).toHaveBeenCalledWith({scriptingRequestId: 1, success: true, outcome: {notes: ["Line 2 was left out."]}});
        rs.restoreAllMocks();
    });
});

describe("AppStore.handleProgressStream", () => {
    const appStore = AppStore.Instance;
    const progress = CARTA.RequestProgress.create({progress: 0.5, checkedCount: 3, totalCount: 6});

    afterEach(() => rs.restoreAllMocks());

    test("gives the progress to the image, the fitting or the file list of its request", () => {
        const frame = {updateRequestingMomentsProgress: rs.fn(), updateRequestingPvProgress: rs.fn()};
        rs.spyOn(appStore, "getFrame").mockImplementation(fileId => (fileId === 4 ? frame : undefined) as any);
        const setFittingProgress = rs.spyOn(appStore.imageFittingStore, "setProgress");
        const updateList = rs.spyOn(appStore.fileBrowserStore, "updateLoadingState");
        rs.spyOn(appStore.fileBrowserStore, "showLoadingDialog").mockImplementation(() => {});

        appStore.handleProgressStream({eventType: CARTA.EventType.MOMENT_CALCULATION, request: {selection: {fileId: 4}}, progress});
        appStore.handleProgressStream({eventType: CARTA.EventType.PV_CALCULATION, request: {selection: {fileId: 4}}, progress});
        const fit = {plane: {fileId: 4}};
        appStore.imageFittingStore.sentRequest = fit;
        appStore.handleProgressStream({eventType: CARTA.EventType.FITTING_CALCULATION, request: fit, progress});
        // The fit of a script
        appStore.handleProgressStream({eventType: CARTA.EventType.FITTING_CALCULATION, request: {plane: {fileId: 4}}, progress});
        // The widget shows it. The file browser would hide the regions.
        appStore.handleProgressStream({eventType: CARTA.EventType.LIGHT_CURVE_CALCULATION, request: {}, progress});
        appStore.handleProgressStream({eventType: CARTA.EventType.CATALOG_LIST_REQUEST, request: {}, progress});

        expect(frame.updateRequestingMomentsProgress.mock.calls).toEqual([[0.5]]);
        expect(frame.updateRequestingPvProgress.mock.calls).toEqual([[0.5]]);
        expect(setFittingProgress.mock.calls).toEqual([[0.5]]);
        expect(updateList.mock.calls).toEqual([[0.5, 3, 6]]);
    });

    test("shows the notes of a request that worked, and keeps them in the log", () => {
        const show = rs.spyOn(AppToaster, "show").mockImplementation(() => "");
        const addWarning = rs.spyOn(appStore.logStore, "addWarning");

        appStore.handleNoteStream(["Line 2 was left out.", "Line 5 was left out."]);

        expect(show).toHaveBeenCalledWith(expect.objectContaining({message: "Line 2 was left out. Line 5 was left out."}));
        expect(addWarning).toHaveBeenCalledTimes(2);
    });
});
