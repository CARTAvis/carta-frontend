import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction, when} from "mobx";

import {AnimationMode, BrowserMode, FrameScaling, PreferenceKeys, SpectralType, SpectralUnit} from "enums";
import {ApiService} from "services";
import {AppStore, HookStore, PreferenceStore} from "stores";

describe("AppStore curated file hooks", () => {
    beforeEach(() => {
        HookStore.Instance.clear();
        rs.restoreAllMocks();
    });

    test("cursorFrozenToggled fires for each change, however it is made", () => {
        const appStore = AppStore.Instance;
        appStore.setCursorFrozen(false);
        const frozen: boolean[] = [];
        HookStore.Instance.set("h", "cursorFrozenToggled", payload => frozen.push(payload.frozen));
        appStore.setCursorFrozen(true);
        appStore.setCursorFrozen(true);
        appStore.toggleCursorFrozen();
        expect(frozen).toEqual([true, false]);
    });

    test("handleSpectralProfileStream fires spectralProfileUpdated", () => {
        const handler = rs.fn();
        HookStore.Instance.set("h", "spectralProfileUpdated", handler);
        AppStore.Instance.handleSpectralProfileStream({fileId: 3, regionId: 1} as any);
        expect(handler).toHaveBeenCalledWith(expect.objectContaining({fileId: 3, regionId: 1}));
    });

    test("histogramUpdated and statsUpdated fire when the stores have the new data", () => {
        const appStore = AppStore.Instance;
        const seen: unknown[] = [];
        HookStore.Instance.set("histogram", "histogramUpdated", () => seen.push(appStore.regionHistograms.get(3)?.get(1)?.has(0)));
        HookStore.Instance.set("stats", "statsUpdated", () => seen.push(appStore.regionStats.get(3)?.get(1)?.has(0)));
        appStore.handleRegionHistogramStream({fileId: 3, regionId: 1, stokes: 0} as any);
        appStore.handleRegionStatsStream({fileId: 3, regionId: 1, stokes: 0} as any);
        expect(seen).toEqual([true, true]);
    });

    test("workspaceClosed fires when a workspace is left, not when it is replaced", () => {
        const closed: string[] = [];
        HookStore.Instance.set("closed", "workspaceClosed", ({name}) => closed.push(name));
        const setWorkspace = (name?: string) => runInAction(() => (AppStore.Instance.activeWorkspace = name ? ({name} as any) : undefined));
        setWorkspace("a");
        setWorkspace("b");
        expect(closed).toEqual([]);
        setWorkspace();
        expect(closed).toEqual(["b"]);
    });

    test("fileSelected fires once per click, with the HDU that its information gives, and for another HDU", async () => {
        const store = AppStore.Instance.fileBrowserStore;
        runInAction(() => {
            store.browserMode = BrowserMode.File;
            store.fileList = {directory: "data"};
        });
        rs.spyOn(AppStore.Instance.backendService, "getFileInfo").mockImplementation(async (_directory, name) => ({success: true, fileInfo: {name}, fileInfoExtended: {"1": {}, "2": {}}}) as any);
        const selected: unknown[] = [];
        HookStore.Instance.set("selected", "fileSelected", ({mode, directory, filename, hdu}) => selected.push([mode, directory, filename, hdu]));
        store.selectFile({fileInfo: {name: "a.fits"}, hdu: "0"});
        expect(selected).toEqual([]);
        await when(() => !store.isLoadingInfo);
        store.selectHDU("2");
        expect(selected).toEqual([
            ["File", "data", "a.fits", "1"],
            ["File", "data", "a.fits", "2"]
        ]);
    });

    test("taskFailed fires when an image cannot be opened", async () => {
        const failed = rs.fn();
        HookStore.Instance.set("failed", "taskFailed", failed);
        rs.spyOn(AppStore.Instance.backendService, "loadFile").mockRejectedValue("File a.fits does not exist.");
        await expect(AppStore.Instance.loadFile("", "a.fits", "", false)).rejects.toBeDefined();
        expect(failed.mock.calls).toEqual([[{task: "imageLoad", fileId: undefined, message: "Error loading file: File a.fits does not exist."}]]);
    });

    test("preferenceChanged names each preference whose value in effect changed", () => {
        const preferences = PreferenceStore.Instance;
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        rs.spyOn(ApiService.Instance, "clearPreferences").mockResolvedValue(true);
        preferences.setPreference(PreferenceKeys.CONTOUR_CONFIG_COLOR, "#123456");
        const changed: unknown[] = [];
        HookStore.Instance.set("preference", "preferenceChanged", ({key, value}) => changed.push([key, value]));
        preferences.setPreference(PreferenceKeys.CONTOUR_CONFIG_THICKNESS, 7);
        preferences.setPreference(PreferenceKeys.CONTOUR_CONFIG_THICKNESS, 7);
        // A workspace has its own value for the session
        runInAction(() => preferences.sessionPreferences.set(PreferenceKeys.CONTOUR_CONFIG_THICKNESS, 8));
        preferences.clearPreferences([PreferenceKeys.CONTOUR_CONFIG_THICKNESS]);
        preferences.clearPreferences([PreferenceKeys.CONTOUR_CONFIG_COLOR]);
        changed.pop();
        expect(changed).toEqual([7, 8, undefined].map(value => [PreferenceKeys.CONTOUR_CONFIG_THICKNESS, value]));
    });

    describe("with two images", () => {
        const openImage = (fileId: number, depth: number = 1) => {
            const fileInfoExtended = {width: 2, height: 2, depth, stokes: 1, dimensions: 2, axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 0, depth: 0}, headerEntries: []};
            AppStore.Instance.addFrame({success: true, fileId, fileInfo: {name: `${fileId}.fits`, type: CARTA.FileType.FITS, HDUList: [""]}, fileInfoExtended} as any, "", false, "", true);
        };

        beforeEach(() => {
            rs.spyOn(AppStore.Instance.backendService, "closeFile").mockReturnValue(true);
            rs.spyOn(AppStore.Instance.tileService, "handleFileClosed").mockImplementation(() => {});
            rs.spyOn(AppStore.Instance.tileService, "requestTiles").mockImplementation(() => {});
            // A channel change is sent after a delay, when the test may have closed the image
            rs.spyOn(AppStore.Instance.tileService, "updateHiddenFileChannels").mockImplementation(() => {});
        });

        // An image that stays open requests its tiles after the test has ended
        afterEach(() => AppStore.Instance.removeAllFrames());

        test("fileLoaded says which image was appended, and fileClosed fires after the image is gone", () => {
            const appended: boolean[] = [];
            const openCounts: number[] = [];
            HookStore.Instance.set("load", "fileLoaded", ({isAppend}) => appended.push(isAppend));
            HookStore.Instance.set("close", "fileClosed", () => openCounts.push(AppStore.Instance.frames.length));
            openImage(1);
            openImage(2);
            expect(appended).toEqual([false, true]);

            AppStore.Instance.closeFile(AppStore.Instance.frames[1], false);
            expect(openCounts).toEqual([1]);
        });

        test("activeImageChanged fires only for another image, so that a hook can pick the image", () => {
            openImage(1);
            openImage(2);
            const appStore = AppStore.Instance;
            appStore.setActiveImageByIndex(1);
            const changed: unknown[] = [];
            HookStore.Instance.set("active", "activeImageChanged", ({fileId}) => {
                changed.push(fileId);
                if (changed.length < 5) {
                    appStore.setActiveImageByIndex(0);
                }
            });
            appStore.setActiveImageByIndex(1);
            expect(changed).toEqual([]);
            appStore.setActiveImageByIndex(0);
            expect(changed).toEqual([1]);
        });

        test("allFilesClosed fires once the last image is gone, after fileClosed for each image", () => {
            const closed: unknown[] = [];
            HookStore.Instance.set("close", "fileClosed", ({fileId}) => closed.push(fileId));
            HookStore.Instance.set("all", "allFilesClosed", () => closed.push("all"));
            AppStore.Instance.removeAllFrames();
            expect(closed).toEqual([]);

            openImage(1);
            openImage(2);
            AppStore.Instance.removeAllFrames();
            expect(closed).toEqual([1, 2, "all"]);

            openImage(3);
            AppStore.Instance.closeFile(AppStore.Instance.frames[0], false);
            expect(closed).toEqual([1, 2, "all", 3, "all"]);
        });

        test("allRegionsDeleted fires only when regions were there and none is left", () => {
            openImage(1);
            const deleted = rs.fn();
            HookStore.Instance.set("deleted", "allRegionsDeleted", deleted);
            const {regionSet} = AppStore.Instance.frames[0];
            AppStore.Instance.deleteAllRegions();
            const region = regionSet.addRectangularRegion({x: 1, y: 1}, 1, 1, true);
            region.setRegionId(1);
            region.setLocked(true);
            AppStore.Instance.deleteAllRegions();
            expect(deleted).not.toHaveBeenCalled();

            region.setLocked(false);
            AppStore.Instance.deleteAllRegions();
            expect(deleted.mock.calls).toEqual([[{fileId: 1}]]);
        });

        test("cursorMoved fires once for each move, and cursorValueChanged when the backend has sent the value of that pixel", () => {
            openImage(1);
            const frame = AppStore.Instance.frames[0];
            const seen: unknown[] = [];
            HookStore.Instance.set("cursor", "cursorMoved", ({posImage}) => seen.push(["moved", posImage.x]));
            HookStore.Instance.set("value", "cursorValueChanged", ({posImage, value}) => seen.push(["value", posImage.x, value]));
            const moveTo = (x: number) => frame.setCursorPosition({x, y: 0});
            const sendValue = (x: number, value: number) => frame.setCursorValue({x, y: 0}, 0, value);
            moveTo(0);
            sendValue(0, 5);
            moveTo(1);
            // An answer for the previous pixel
            sendValue(0, 5);
            sendValue(1, 6);
            sendValue(1, 6);
            // The channel or polarization has changed under a cursor that stays where it is
            sendValue(1, 7);
            expect(seen).toEqual([
                ["moved", 0],
                ["value", 0, 5],
                ["moved", 1],
                ["value", 1, 6],
                ["value", 1, 7]
            ]);
        });

        test("pvPreviewUpdated fires when the frame has the new data", () => {
            openImage(1);
            const frame = AppStore.Instance.frames[0];
            runInAction(() => (frame.frameInfo = {...frame.frameInfo, previewSourceFileId: 7}));
            const data = new Float32Array(4);
            const seen: unknown[] = [];
            HookStore.Instance.set("preview", "pvPreviewUpdated", ({fileId}) => seen.push([fileId, frame.previewPVRasterData === data]));
            frame.setPreviewPVRasterData(data, true);
            expect(seen).toEqual([[7, true]]);
        });

        test("matching and unmatching an image fire the match hooks", () => {
            openImage(1);
            openImage(2);
            const matched: number[][] = [];
            HookStore.Instance.set("match", "rasterScalingMatchChanged", ({matchedFileIds}) => matched.push(matchedFileIds));
            AppStore.Instance.setRasterScalingMatchingEnabled(AppStore.Instance.frames[1], true);
            AppStore.Instance.setRasterScalingMatchingEnabled(AppStore.Instance.frames[1], false);
            expect(matched).toEqual([[2], []]);
        });

        test("closing a matched image fires the match hook", () => {
            openImage(1);
            openImage(2);
            AppStore.Instance.setRasterScalingMatchingEnabled(AppStore.Instance.frames[1], true);
            const matched: number[][] = [];
            HookStore.Instance.set("match", "rasterScalingMatchChanged", ({matchedFileIds}) => matched.push(matchedFileIds));
            AppStore.Instance.closeFile(AppStore.Instance.frames[1], false);
            expect(matched).toEqual([[]]);
        });

        test("the render hooks fire for the pad, reset, inverting and scaling parameters, once per change", () => {
            openImage(1);
            const renderConfig = AppStore.Instance.frames[0].renderConfig;
            const log: unknown[] = [];
            HookStore.Instance.set("bias", "biasContrastChanged", ({bias, contrast}) => log.push([bias, contrast]));
            HookStore.Instance.set("color", "colorMapChanged", ({isInverted}) => log.push(isInverted));
            HookStore.Instance.set("scaling", "scalingChanged", ({scaling, parameter}) => log.push([scaling, parameter]));
            renderConfig.setBiasContrast(0.5, 1.5);
            renderConfig.setBiasContrast(0.5, 1.5);
            renderConfig.resetBias();
            renderConfig.setInverted(!renderConfig.isInverted);
            renderConfig.setScaling(FrameScaling.GAMMA);
            renderConfig.setScalingParameter(FrameScaling.GAMMA, 2);
            expect(log).toEqual([[0.5, 1.5], [0, 1.5], renderConfig.isInverted, [FrameScaling.GAMMA, expect.any(Number)], [FrameScaling.GAMMA, 2]]);
        });

        test("the render hooks also fire for the images that follow a matched one", () => {
            openImage(1);
            openImage(2);
            const [first, second] = AppStore.Instance.frames;
            AppStore.Instance.setRasterScalingMatchingEnabled(second, true);
            const changed: number[] = [];
            HookStore.Instance.set("range", "renderRangeChanged", ({fileId}) => changed.push(fileId));
            first.renderConfig.setCustomScale(3, 4);
            expect(changed.sort()).toEqual([1, 2]);
        });

        test("channelChanged fires when an animation moves the image", () => {
            openImage(1, 5);
            const channels: number[] = [];
            HookStore.Instance.set("channel", "channelChanged", ({channel}) => channels.push(channel));
            const animatorStore = AppStore.Instance.animatorStore;
            animatorStore.setAnimationMode(AnimationMode.CHANNEL);
            runInAction(() => (animatorStore.isAnimationActive = true));
            AppStore.Instance.handleTileStream({fileId: 1, channel: 3, stokes: 0, tileCount: 1, flush: true});
            runInAction(() => (animatorStore.isAnimationActive = false));
            expect(channels).toEqual([3]);
        });

        test("spectralAxisChanged fires once when the coordinate changes", () => {
            openImage(1);
            const changed = rs.fn();
            HookStore.Instance.set("axis", "spectralAxisChanged", changed);
            const frame = AppStore.Instance.frames[0];
            runInAction(() => {
                frame.spectralType = SpectralType.VRAD;
                frame.spectralUnit = SpectralUnit.KMS;
            });
            expect(changed).toHaveBeenCalledTimes(1);
            expect(changed).toHaveBeenCalledWith(expect.objectContaining({fileId: 1, coordinate: frame.spectralCoordinate}));
        });

        test("contourStyleChanged fires when the look of the contours changes, not their levels", () => {
            openImage(1);
            const config = AppStore.Instance.frames[0].contourConfig;
            const changed = rs.fn();
            HookStore.Instance.set("style", "contourStyleChanged", changed);
            config.setThickness(config.thickness + 1);
            config.setColor("#123456");
            config.setColor("#123456");
            config.toggleVisibility();
            config.setContourConfiguration([1], CARTA.SmoothingMode.NoSmoothing, 1);
            expect(changed).toHaveBeenCalledTimes(3);
            expect(changed).toHaveBeenLastCalledWith(expect.objectContaining({fileId: 1, thickness: config.thickness, isVisible: false}));
        });

        describe("contours", () => {
            const sendLevel = (level: number, channel: number, progress: number = 1) => AppStore.Instance.handleContourImageStream(new CARTA.ContourImageData({fileId: 1, channel, stokes: 0, progress, contourSets: [{level}]}));

            beforeEach(() => {
                rs.spyOn(AppStore.Instance.backendService, "setContourParameters").mockReturnValue(true);
                openImage(1, 5);
                AppStore.Instance.frames[0].contourConfig.setContourConfiguration([1, 2], CARTA.SmoothingMode.NoSmoothing, 1);
                AppStore.Instance.frames[0].applyContours();
            });

            test("contoursLoaded fires once per plane, when its last level is complete", () => {
                const loaded: number[] = [];
                HookStore.Instance.set("loaded", "contoursLoaded", ({channel}) => loaded.push(channel));
                sendLevel(1, 0);
                sendLevel(2, 0, 0.5);
                expect(loaded).toEqual([]);
                sendLevel(2, 0);
                expect(loaded).toEqual([0]);
                sendLevel(1, 1);
                expect(loaded).toEqual([0]);
                sendLevel(2, 1);
                expect(loaded).toEqual([0, 1]);
            });

            test("contoursLoaded still fires after the same contours are applied again", () => {
                const loaded = rs.fn();
                sendLevel(1, 0);
                // The backend sends nothing for settings that it already has
                AppStore.Instance.frames[0].applyContours();
                HookStore.Instance.set("loaded", "contoursLoaded", loaded);
                sendLevel(2, 0);
                expect(loaded).toHaveBeenCalledTimes(1);
            });

            test("contoursCleared fires when the user clears them, not when the image closes", () => {
                const cleared = rs.fn();
                HookStore.Instance.set("cleared", "contoursCleared", cleared);
                const frame = AppStore.Instance.frames[0];
                frame.clearContours();
                frame.clearContours();
                expect(cleared.mock.calls).toEqual([[{fileId: 1}]]);

                frame.applyContours();
                AppStore.Instance.closeFile(frame, false);
                expect(cleared).toHaveBeenCalledTimes(1);
            });
        });

        describe("imageRendered", () => {
            const draw = () => {
                AppStore.Instance.setCanvasUpdated();
                rs.runAllTimers();
            };

            beforeEach(() => {
                rs.useFakeTimers();
            });
            afterEach(() => {
                rs.useRealTimers();
            });

            test("fires once per plane, so that a hook that exports the image does not run forever", () => {
                openImage(1, 5);
                const frame = AppStore.Instance.frames[0];
                rs.runAllTimers();
                const channels: number[] = [];
                HookStore.Instance.set("rendered", "imageRendered", ({images}) => channels.push(images[0].channel));
                runInAction(() => (frame.requiredChannel = 1));
                draw();
                expect(channels).toEqual([]);
                runInAction(() => (frame.channel = 1));
                draw();
                draw();
                expect(channels).toEqual([1]);
            });

            test("waits for the contours of the new channel", () => {
                openImage(1, 5);
                const frame = AppStore.Instance.frames[0];
                rs.spyOn(AppStore.Instance.backendService, "setContourParameters").mockReturnValue(true);
                const sendContours = (channel: number) => AppStore.Instance.handleContourImageStream(new CARTA.ContourImageData({fileId: 1, channel, stokes: 0, progress: 1, contourSets: [{level: 1}]}));
                frame.contourConfig.setContourConfiguration([1], CARTA.SmoothingMode.NoSmoothing, 1);
                frame.applyContours();
                sendContours(0);
                rs.runAllTimers();
                const rendered = rs.fn();
                HookStore.Instance.set("rendered", "imageRendered", rendered);
                runInAction(() => (frame.requiredChannel = frame.channel = 1));
                draw();
                expect(rendered).not.toHaveBeenCalled();
                sendContours(1);
                rs.runAllTimers();
                expect(rendered).toHaveBeenCalledTimes(1);
            });

            test("does not wait for contours when there are no levels", () => {
                openImage(1, 5);
                const frame = AppStore.Instance.frames[0];
                rs.spyOn(AppStore.Instance.backendService, "setContourParameters").mockReturnValue(true);
                frame.contourConfig.setContourConfiguration([], CARTA.SmoothingMode.NoSmoothing, 1);
                frame.applyContours();
                rs.runAllTimers();
                const rendered = rs.fn();
                HookStore.Instance.set("rendered", "imageRendered", rendered);
                runInAction(() => (frame.requiredChannel = frame.channel = 1));
                draw();
                expect(rendered).toHaveBeenCalledTimes(1);
            });
        });

        test("taskFailed fires when a fit fails, but not when the user cancelled it", async () => {
            openImage(1);
            const failed = rs.fn();
            HookStore.Instance.set("failed", "taskFailed", failed);
            const fit = rs.spyOn(AppStore.Instance.backendService, "requestFitting");
            fit.mockRejectedValue(new Error("no convergence"));
            await AppStore.Instance.requestFitting({fileId: 1});
            expect(failed.mock.calls).toEqual([[{task: "imageFit", fileId: 1, message: "no convergence"}]]);

            AppStore.Instance.imageFittingStore.setIsCancelling(true);
            await AppStore.Instance.requestFitting({fileId: 1});
            expect(failed).toHaveBeenCalledTimes(1);
        });

        test("imageFitCompleted fires when another fit can start", async () => {
            openImage(1);
            const {imageFittingStore, backendService} = AppStore.Instance;
            rs.spyOn(backendService, "requestFitting").mockResolvedValue({success: true, resultValues: [], resultErrors: [], integratedFluxValues: [], integratedFluxErrors: [], log: ""} as any);
            const seen: boolean[] = [];
            HookStore.Instance.set("fit", "imageFitCompleted", () => seen.push(imageFittingStore.isFitting));
            imageFittingStore.setIsFitting(true);
            await AppStore.Instance.requestFitting({fileId: 1});
            expect(seen).toEqual([false]);
        });

        test("animationStopped fires when the animation has stopped", () => {
            openImage(1);
            const {animatorStore, tileService} = AppStore.Instance;
            const setEnabled = rs.spyOn(tileService, "setAnimationEnabled").mockImplementation(() => {});
            const seen: unknown[] = [];
            HookStore.Instance.set("stop", "animationStopped", () => seen.push([animatorStore.isAnimationActive, setEnabled.mock.lastCall]));
            runInAction(() => {
                animatorStore.animationMode = AnimationMode.FRAME;
                animatorStore.isAnimationActive = true;
            });
            animatorStore.stopAnimation();
            expect(seen).toEqual([[false, [false]]]);
        });

        test("hooks that link the zoom and pan of images settle", () => {
            [1, 2, 3].forEach(fileId => openImage(fileId));
            const others = (fileId: number) => AppStore.Instance.frames.filter(f => f.frameInfo.fileId !== fileId);
            const zoomed = rs.fn(({fileId, zoom}) => others(fileId).forEach(f => f.setZoom(zoom)));
            const panned = rs.fn(({fileId, center}) => others(fileId).forEach(f => f.setCenter(center.x, center.y)));
            HookStore.Instance.set("zoom", "zoomChanged", zoomed);
            HookStore.Instance.set("pan", "panChanged", panned);
            AppStore.Instance.frames[0].setZoom(3);
            AppStore.Instance.frames[0].setCenter(1, 0.5);
            expect(AppStore.Instance.frames.map(f => [f.zoomLevel, f.center.x, f.center.y])).toEqual([1, 2, 3].map(() => [3, 1, 0.5]));
            expect(zoomed).toHaveBeenCalledTimes(3);
            expect(panned).toHaveBeenCalledTimes(3);
        });

        test("an image export does not fire zoomChanged", () => {
            openImage(1);
            AppStore.Instance.frames[0].setZoom(0.3);
            const zoomed = rs.fn();
            HookStore.Instance.set("zoom", "zoomChanged", zoomed);
            AppStore.Instance.setImageRatio(3);
            AppStore.Instance.setImageRatio(1);
            expect(zoomed).not.toHaveBeenCalled();
        });

        test("zoom to fit fires zoomChanged and panChanged", () => {
            openImage(1);
            AppStore.Instance.frames[0].setZoom(3);
            AppStore.Instance.frames[0].setCenter(0, 0);
            const zoomed = rs.fn();
            const panned = rs.fn();
            HookStore.Instance.set("zoom", "zoomChanged", zoomed);
            HookStore.Instance.set("pan", "panChanged", panned);
            const zoom = AppStore.Instance.frames[0].fitZoom();
            expect(zoomed).toHaveBeenCalledWith({fileId: 1, zoom});
            expect(panned).toHaveBeenCalledTimes(1);
        });
    });
});
