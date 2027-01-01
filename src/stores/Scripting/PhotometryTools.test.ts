import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus, ImageType, Polarizations, SpectralType} from "enums";
import {RequestError} from "services";
import {AppStore, type PhotometryResult, ScriptingStore, TimeSeriesStore} from "stores";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {PhotometryMethod} from "stores/Photometry/measurement";
import {PhotometryStore} from "stores/Photometry/PhotometryStore";
import {LightCurveWidgetStore} from "stores/Widgets/LightCurveWidgetStore/LightCurveWidgetStore";
import {PhotometryWidgetStore} from "stores/Widgets/PhotometryWidgetStore/PhotometryWidgetStore";

import {isReadingAction} from "./ScriptActivity";

const {ERROR_NONE, ERROR_UNSUPPORTED, ERROR_INTERNAL} = CARTA.ErrorCode;

function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

const MakeRegion = (regionId: number, regionType: CARTA.RegionType, more = {}) => ({
    regionId,
    regionType,
    controlPoints: [
        {x: 10, y: 20},
        {x: 3, y: 3}
    ],
    rotation: 0,
    center: {x: 10, y: 20},
    isClosedRegion: regionType !== CARTA.RegionType.LINE,
    isAnnotation: false,
    isTemporary: false,
    ...more
});
const REGIONS = [MakeRegion(1, CARTA.RegionType.ELLIPSE), MakeRegion(2, CARTA.RegionType.LINE), MakeRegion(3, CARTA.RegionType.ANNTEXT, {isAnnotation: true})];

/** The chosen plane */
const At = (channel: number, positions: [number, number][] = []) => withPlanes({}, {channel, axisPositions: new Map(positions)});

const MakeFrame = (fileId: number, more: object = {}) => ({
    id: fileId,
    filename: `image${fileId}.fits`,
    frameInfo: {fileId, beamTable: [{majorAxis: 2}], fileInfoExtended: {stokes: 1}},
    isPreview: false,
    ...At(5),
    numChannels: 10,
    hasStokes: false,
    polarizations: [] as number[],
    spatialReference: null,
    spectralSiblings: [] as unknown[],
    getRegion: (regionId: number) => REGIONS.find(region => region.regionId === regionId),
    ...more
});

const WithStokes = (...polarizations: number[]) => ({hasStokes: true, polarizations, requiredPolarization: polarizations[0], frameInfo: undefined as any});

describe("photometry of scripts", () => {
    const late = MakeFrame(1, {obsTimeMjdUtc: 12});
    const cube = MakeFrame(2, {timeAxis: {axis: 3, unit: "d", times: [{mjdUtc: 11}, {mjdUtc: 13}]}, ...At(5, [[3, 1]])});
    const early = MakeFrame(3, {obsTimeMjdUtc: 10});
    const single = MakeFrame(4);
    const undated = MakeFrame(5, {timeAxis: {axis: 2, isChannelAxis: true, unit: "s", times: [{value: 0}, {value: 60}]}});
    const makeStokes = (fileId: number, ...polarizations: number[]) => MakeFrame(fileId, {...WithStokes(...polarizations), obsTimeMjdUtc: 20 + fileId, frameInfo: {fileId, fileInfoExtended: {stokes: polarizations.length}}});
    const stokesIQ = makeStokes(6, Polarizations.I, Polarizations.Q);
    const stokesQ = makeStokes(7, Polarizations.Q, Polarizations.V);
    const all = [late, cube, early, single, undated, stokesIQ, stokesQ];

    let state: {frames: unknown[]; isLoadingWorkspace: boolean; connectionStatus: ConnectionStatus};
    let backendService: any;
    let appStore: any;
    let scripting: ScriptingStore;
    let answers: {finish: () => void; fail: (error: unknown) => void}[];

    beforeEach(() => {
        answers = [];
        state = observable({frames: all as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.ref});
        backendService = {
            get connectionStatus() {
                return state.connectionStatus;
            },
            lightCurvePositionStream: new Subject(),
            lightCurveInfoStream: new Subject(),
            lightCurvePointsStream: new Subject(),
            progressStream: new Subject(),
            cancelRequest: rs.fn(),
            requestLightCurve: rs.fn((message: CARTA.LightCurveCalculation.$Properties) => {
                // The message must fit the protocol.
                CARTA.LightCurveCalculation.encode(message).finish();
                const answer = new Promise((resolve, reject) => answers.push({finish: () => resolve({}), fail: reject}));
                return {requestId: answers.length, answer};
            })
        };
        // The names are those of the store.
        expect(AppStore.Instance.timeSeriesStore).toBe(TimeSeriesStore.Instance);
        appStore = {
            get frames() {
                return state.frames;
            },
            get isLoadingWorkspace() {
                return state.isLoadingWorkspace;
            },
            activeImage: {type: ImageType.FRAME, store: single},
            activeFrame: single,
            isImageAvailable: () => true,
            backendService,
            timeSeriesStore: TimeSeriesStore.Instance,
            widgetsStore: {},
            logStore: {addError: rs.fn()},
            setActiveImageById: rs.fn()
        };
        scripting = new ScriptingStore(appStore);
    });

    afterEach(() => {
        TimeSeriesStore.Instance.clearMembers();
        rs.restoreAllMocks();
    });

    const start = (settings: object, fileId = 1, regionId = 1) => scripting.startPhotometry(fileId, regionId, settings as never);
    const refusalOf = (call: () => unknown) => {
        try {
            call();
        } catch (error) {
            return error;
        }
        return undefined;
    };
    const sendInfo = (requestId: number, image: number, more = {}) => backendService.lightCurveInfoStream.next({requestId, message: {image, imageUnit: "mJy/beam", fluxUnit: "Jy", frequencyHz: 1e11, outcome: {code: ERROR_NONE}, ...more}});
    const sendPoint = (requestId: number, image: number, timeIndex: number, flux: number, more = {}) =>
        backendService.lightCurvePointsStream.next({requestId, message: {image, points: [{timeIndex, outcome: {code: ERROR_NONE}, pointSource: {flux, fluxError: 0.1, peak: flux, peakError: 0.1, rms: 0.1, residualRatio: 1}, ...more}]}});
    const sentImages = () => backendService.requestLightCurve.mock.calls[0][0].images;

    test("take the regions near a source, which must be others of the image", async () => {
        expect(refusalOf(() => start({method: "pointSource", nearbyRegionIds: [1]}))).toMatchObject({parameter: "settings.nearbyRegionIds"});
        expect(refusalOf(() => start({method: "pointSource", nearbyRegionIds: [77]}))).toMatchObject({parameter: "settings.nearbyRegionIds"});
        expect(refusalOf(() => start({method: "statistics", nearbyRegionIds: []}))).toMatchObject({parameter: "settings.nearbyRegionIds"});
    });

    test("measure given images, which are no time series, and return the points in the order of time", async () => {
        const {id, kind, status} = await start({method: "pointSource", isBackgroundFitted: true, fileIds: [1, 2, 3, 3]});
        expect([kind, status]).toEqual(["photometry", "running"]);
        const [message] = backendService.requestLightCurve.mock.calls[0];
        expect(message.region).toMatchObject({regionType: CARTA.RegionType.ELLIPSE, referenceFileId: 1});
        expect(message.pointSource).toEqual({fitRadius: 1.5, noiseRing: {min: 2, max: 5}, isBackgroundFitted: true, isPositionFitted: true, nearbyRegions: []});
        backendService.lightCurvePositionStream.next({requestId: 9, message: {position: {x: 1, y: 1}, usedCount: 1}});
        backendService.lightCurvePositionStream.next({requestId: 1, message: {position: {x: 11, y: 22}, usedCount: 3}});
        expect(message.images.map(({plane}: any) => plane.fileId)).toEqual([3, 2, 1]);

        backendService.progressStream.next({requestId: 1, progress: {progress: 0.5}});
        backendService.progressStream.next({requestId: 9, progress: {progress: 0.9}});
        expect(scripting.getJob(id).progress).toBe(0.5);
        sendInfo(1, 0);
        sendInfo(1, 1, {frequencyHz: 2e11});
        sendInfo(1, 2);
        sendPoint(1, 0, 0, 1);
        sendPoint(9, 0, 0, 100);
        sendPoint(1, 1, 1, -4);
        sendPoint(1, 1, 0, 2);
        sendPoint(1, 2, 0, NaN, {pointSource: undefined, outcome: {code: ERROR_INTERNAL, message: "The source is outside the image"}});
        answers[0].finish();
        await settle();

        const job = scripting.getJob(id);
        expect(job.status).toBe("done");
        const result = job.result as PhotometryResult;
        expect(result).toMatchObject({
            fileId: 1,
            regionId: 1,
            method: "pointSource",
            statistic: null,
            stokes: null,
            isBackgroundFitted: true,
            position: {x: 11, y: 22},
            numPositionTimes: 3,
            shape: {regionType: CARTA.RegionType.ELLIPSE, rotation: 0, fileId: 1}
        });
        expect(result.points).toEqual([
            {fileId: 3, fileName: "image3.fits", timeIndex: null, mjdUtc: 10, channel: 5, frequencyHz: 1e11, value: 1, error: 0.1, unit: "Jy", problem: null, masks: []},
            {fileId: 2, fileName: "image2.fits", timeIndex: 0, mjdUtc: 11, channel: 5, frequencyHz: 2e11, value: 2, error: 0.1, unit: "Jy", problem: null, masks: []},
            {fileId: 1, fileName: "image1.fits", timeIndex: null, mjdUtc: 12, channel: 5, frequencyHz: 1e11, value: null, error: null, unit: "", problem: "The source is outside the image", masks: []},
            {fileId: 2, fileName: "image2.fits", timeIndex: 1, mjdUtc: 13, channel: 5, frequencyHz: 2e11, value: -4, error: 0.1, unit: "Jy", problem: null, masks: []}
        ]);
        // Each point says its own problem.
        expect(job.notes).toEqual(["The images have different frequencies. A source can be brighter at one frequency than at another, even if it does not change in time."]);
        expect(backendService.cancelRequest).not.toHaveBeenCalled();
        // The state goes to the script as JSON.
        expect(JSON.parse(JSON.stringify(job.result))).toEqual(result);
    });

    test("use the time series of the image, or its own times", async () => {
        TimeSeriesStore.Instance.setMembers([late, early] as any, true);
        await start({method: "pointSource"});
        expect(sentImages().map(({plane}: any) => plane.fileId)).toEqual([3, 1]);

        backendService.requestLightCurve.mockClear();
        await start({method: "statistics"}, 5);
        expect(sentImages()).toEqual([{plane: {fileId: 5, channel: 0, stokes: {index: 0}}, positions: [], times: {axis: 2, bounds: {min: 0, max: 1}}}]);
    });

    test("measure one image without a time, and give one value", async () => {
        for (const settings of [{method: "statistics"}, {method: "statistics", fileIds: [4]}]) {
            const {id} = await start(settings, 4);
            const requestId = answers.length;
            expect(sentImages().map(({plane}: any) => plane.fileId)).toEqual([4]);
            sendInfo(requestId, 0);
            sendPoint(requestId, 0, 0, 0, {pointSource: undefined, statistics: {validPixelCount: 4, regionPixelCount: 4, sum: 8, squares: 16, min: 1, max: 3}});
            answers[requestId - 1].finish();
            await settle();
            expect((scripting.getJob(id).result as PhotometryResult).points).toMatchObject([{fileId: 4, timeIndex: null, mjdUtc: null, value: 0.002, unit: "Jy/beam"}]);
            backendService.requestLightCurve.mockClear();
        }
    });

    test("the times without a date have none, and the channel of a cube whose channels are its times is null", async () => {
        const {id} = await start({method: "statistics", statistic: "Mean"}, 5);
        const statistics = {validPixelCount: 4, regionPixelCount: 4, sum: 8, squares: 16, min: 1, max: 3, fluxFactor: 0.5};
        sendInfo(1, 0);
        sendPoint(1, 0, 0, 0, {pointSource: undefined, statistics});
        answers[0].finish();
        await settle();
        const {statistic, points} = scripting.getJob(id).result as PhotometryResult;
        expect(statistic).toBe("Mean");
        expect(points).toEqual([
            {fileId: 5, fileName: "image5.fits", timeIndex: 0, mjdUtc: null, channel: null, frequencyHz: 1e11, value: 0.002, error: null, unit: "Jy/beam", problem: null, masks: []},
            {fileId: 5, fileName: "image5.fits", timeIndex: 1, mjdUtc: null, channel: null, frequencyHz: null, value: null, error: null, unit: "", problem: "It could not be measured", masks: []}
        ]);
    });

    test("measure the polarization of the image of the region in all images, by its name", async () => {
        const {id} = await start({method: "pointSource", fileIds: [1, 6, 7]}, 7);
        expect(sentImages().map(({plane}: any) => [plane.fileId, plane.stokes])).toEqual([
            [6, {index: 1}],
            [7, {index: 0}]
        ]);
        answers[0].finish();
        await settle();
        const {stokes, points} = scripting.getJob(id).result as PhotometryResult;
        expect(stokes).toBe("Q");
        expect(points[0]).toMatchObject({fileId: 1, value: null, problem: "The image does not have this polarization"});
        expect(refusalOf(() => start({method: "pointSource", stokes: "U", fileIds: [1, 6]}))).toMatchObject({parameter: "settings.stokes"});
    });

    test("use the matching channel in images that are matched in the spectrum, and the shown one in the others", async () => {
        const matched = MakeFrame(11, {obsTimeMjdUtc: 1});
        const short = MakeFrame(12, {obsTimeMjdUtc: 2, numChannels: 4, ...At(1)});
        const other = MakeFrame(13, {obsTimeMjdUtc: 3, ...At(2)});
        const source = MakeFrame(10, {obsTimeMjdUtc: 0, spectralSiblings: [matched, short]});
        appStore.spectralMatchingType = SpectralType.CHANNEL;
        state.frames = [source, matched, short, other];
        const {settings} = await start({method: "statistics", channel: 7, fileIds: [10, 11, 12, 13]}, 10);
        expect(sentImages().map(({plane}: any) => [plane.fileId, plane.channel])).toEqual([
            [10, 7],
            [11, 7],
            [12, 3],
            [13, 2]
        ]);
        expect(settings).toMatchObject({channel: 7, fileIds: [10, 11, 12, 13]});
    });

    test("fail when no image can be measured, with the reason of the backend", async () => {
        const {id} = await start({method: "pointSource", fileIds: [1, 3]});
        const outcome = {code: ERROR_UNSUPPORTED, message: "The noise of a computed polarization is never below 0"};
        sendInfo(1, 0, {outcome});
        sendInfo(1, 1, {outcome});
        answers[0].finish();
        await settle();
        expect(scripting.getJob(id)).toMatchObject({status: "failed", reason: "request_failed", code: "ERROR_UNSUPPORTED", error: outcome.message, result: null});

        const other = await start({method: "pointSource", fileIds: [1, 3]});
        answers[1].fail(new RequestError("No memory", ERROR_INTERNAL));
        await settle();
        expect(scripting.getJob(other.id)).toMatchObject({status: "failed", code: "ERROR_INTERNAL", error: "No memory"});
    });

    test("stop the request when they are cancelled, or when one of the images is closed", async () => {
        const first = await start({method: "pointSource", fileIds: [1, 3]});
        scripting.cancelJob(first.id);
        expect(scripting.getJob(first.id).status).toBe("cancelled");
        expect(backendService.cancelRequest).toHaveBeenCalledWith(1);
        const second = await start({method: "pointSource", fileIds: [1, 3]});
        runInAction(() => (state.frames = all.filter(frame => frame !== early)));
        expect(scripting.getJob(second.id)).toMatchObject({status: "failed", reason: "image_closed"});
        expect(backendService.cancelRequest).toHaveBeenCalledWith(2);
    });

    test.each([
        [{}, 1, 1, "invalid_settings", "settings.method"],
        [undefined, 1, 1, "invalid_settings", "settings"],
        [{method: "photometry"}, 1, 1, "invalid_settings", "settings.method"],
        [{method: "aperture", statistic: "Mean"}, 1, 1, "invalid_settings", "settings.statistic"],
        [{method: "statistics", statistic: "Sum"}, 1, 1, "invalid_settings", "settings.statistic"],
        [{method: "aperture", background: "annulus", fileIds: [1, 3]}, 1, 1, "invalid_settings", "settings.background"],
        [{method: "aperture", backgroundRing: [0.5, 2], fileIds: [1, 3]}, 1, 1, "invalid_settings", "settings.backgroundRing"],
        [{method: "aperture", background: "region", fileIds: [1, 3]}, 1, 1, "invalid_settings", "settings.backgroundRegionId"],
        [{method: "aperture", backgroundStatistic: "mode", fileIds: [1, 3]}, 1, 1, "invalid_settings", "settings.backgroundStatistic"],
        [{method: "aperture", gain: 0, fileIds: [1, 3]}, 1, 1, "invalid_settings", "settings.gain"],
        [{method: "pointSource", gain: 2}, 1, 1, "invalid_settings", "settings.gain"],
        [{method: "pointSource", statistic: "Mean"}, 1, 1, "invalid_settings", "settings.statistic"],
        [{method: "statistics", statistic: "RMS"}, 1, 1, "invalid_settings", "settings.statistic"],
        [{method: "statistics", isBackgroundFitted: true}, 1, 1, "invalid_settings", "settings.isBackgroundFitted"],
        [{method: "statistics", isPositionFitted: true}, 1, 1, "invalid_settings", "settings.isPositionFitted"],
        [{method: "pointSource", isPositionFitted: "yes"}, 1, 1, "invalid_settings", "settings.isPositionFitted"],
        [{method: "pointSource", channel: 10, fileIds: [1]}, 1, 1, "invalid_settings", "settings.channel"],
        [{method: "pointSource", fileIds: []}, 1, 1, "invalid_settings", "settings.fileIds"],
        [{method: "pointSource", fileIds: [1, 4]}, 1, 1, "invalid_settings", "settings.fileIds"],
        [{method: "pointSource", fileIds: [1, 5]}, 1, 1, "invalid_settings", "settings.fileIds"],
        [{method: "pointSource", fileIds: [1, 99]}, 1, 1, "image_not_open", undefined],
        [{method: "pointSource"}, 1, 2, "unsupported_region", "regionId"],
        [{method: "pointSource"}, 1, 3, "unsupported_region", "regionId"],
        [{method: "pointSource"}, 1, 9, "unsupported_region", undefined]
    ])("refuse %o for image %d and region %d", (settings, fileId, regionId, reason, parameter) => {
        const error = refusalOf(() => start(settings as never, fileId, regionId));
        expect(error).toMatchObject({reason});
        expect((error as {parameter?: string}).parameter).toBe(parameter);
        expect(backendService.requestLightCurve).not.toHaveBeenCalled();
    });

    test("of an aperture have its background and its warnings", async () => {
        const {id} = await start({method: "aperture", backgroundRing: [2, 3], backgroundStatistic: "mean", gain: 5, fileIds: [1, 3]});
        const [message] = backendService.requestLightCurve.mock.calls[0];
        expect(message.aperture).toMatchObject({backgroundRing: {min: 2, max: 3}, backgroundStatistic: 1, isBackgroundSubtracted: false, isPositionFitted: true, gain: 5});
        sendInfo(1, 0);
        sendInfo(1, 1);
        backendService.lightCurvePointsStream.next({requestId: 1, message: {image: 0, points: [{timeIndex: 0, outcome: {}, aperture: {flux: 3, fluxError: 0.5, sum: 1, background: 4, backgroundError: 1, coverage: 1}}]}});
        answers[0].finish();
        await settle();
        const result = scripting.getJob(id).result as PhotometryResult;
        expect(result).toMatchObject({method: "aperture", statistic: null, aperture: {background: "none", backgroundRing: [2, 3], backgroundRegionId: null, backgroundStatistic: "mean", gain: 5}});
        expect(result.points.map(({value, error, unit}) => [value, error, unit])).toContainEqual([3, 0.5, "Jy"]);
        expect(result.notes.join()).toContain("the level around the aperture is above 0");
    });

    test("count as reading, so the user can work meanwhile", () => {
        expect(isReadingAction("startPhotometry")).toBe(true);
        expect(isReadingAction("showLightCurve")).toBe(false);
        expect(isReadingAction("showPhotometry")).toBe(false);
    });

    describe("in a widget", () => {
        let widget: LightCurveWidgetStore;
        let photometryWidget: PhotometryWidgetStore;

        beforeEach(() => {
            PhotometryStore.Instance.reset();
            widget = new LightCurveWidgetStore();
            photometryWidget = new PhotometryWidgetStore();
            const lightCurveWidgets = new Map<string, LightCurveWidgetStore>();
            const photometryWidgets = new Map<string, PhotometryWidgetStore>();
            // Opens the widget as the real store does.
            const floatingWidgets: {id: string; type: string; title: string}[] = [];
            const CARTAWidgets = new Map([
                [
                    "Photometry",
                    {
                        widgetConfig: {type: "photometry"},
                        onClick: () => {
                            photometryWidgets.set("photometry-0", photometryWidget);
                            floatingWidgets.push({id: "photometry-0", type: "photometry", title: "Photometry"});
                        }
                    }
                ],
                [
                    "Light Curve",
                    {
                        widgetConfig: {type: "light-curve"},
                        onClick: () => {
                            lightCurveWidgets.set("light-curve-0", widget);
                            floatingWidgets.push({id: "light-curve-0", type: "light-curve", title: "Light Curve"});
                        }
                    }
                ]
            ]);
            Object.assign(appStore, {layoutStore: {layoutModel: undefined}, widgetsStore: {floatingWidgets, CARTAWidgets, lightCurveWidgets, photometryWidgets}, zIndexManager: {updateIndexOnSelect: rs.fn()}});
        });

        const show = (settings: object, fileId = 1) => scripting.showLightCurve(fileId, 1, {isFloating: true, ...settings} as never);

        test("show the time series, and make one of its images active", () => {
            TimeSeriesStore.Instance.setMembers([late, stokesIQ] as any, true);
            expect(show({method: "statistics", statistic: "Max", fileIds: [6, 1]}, 6)).toMatchObject({id: "light-curve-0", place: "floating"});
            expect(widget.curves).toHaveLength(1);
            expect(widget.selectedCurve.source).toMatchObject({regionId: 1, method: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Max, coordinate: "Iz", isBackgroundFitted: false});
            expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 6);
        });

        test("leave the curves of other widgets alone", () => {
            TimeSeriesStore.Instance.setMembers([late, early] as any, true);
            const other = new LightCurveWidgetStore();
            appStore.widgetsStore.lightCurveWidgets.set("light-curve-1", other);
            show({method: "statistics", statistic: "Mean"});
            expect([widget.curves.length, other.curves.length]).toEqual([1, 2]);
            expect(other.curves.map(({source}) => source.method)).toEqual([PhotometryMethod.PointSource, PhotometryMethod.Statistics]);
            while (widget.photometry.addSource({}));
            expect(refusalOf(() => show({method: "pointSource"}))).toMatchObject({reason: "request_failed"});
        });

        test("take the only source if nobody set it, and else one of their own", () => {
            TimeSeriesStore.Instance.setMembers([late, early] as any, true);
            show({method: "pointSource"});
            expect(widget.photometry.sources).toHaveLength(1);
            appStore.widgetsStore.lightCurveWidgets.clear();
            appStore.widgetsStore.floatingWidgets.length = 0;
            show({method: "statistics", statistic: "Mean"});
            expect(widget.photometry.sources.map(({method}) => method)).toEqual([PhotometryMethod.PointSource, PhotometryMethod.Statistics]);
        });

        test("leave the active image alone when it is one of them", () => {
            TimeSeriesStore.Instance.setMembers([late, early] as any, true);
            appStore.activeImage = {type: ImageType.FRAME, store: early};
            show({method: "pointSource"});
            expect(appStore.setActiveImageById).not.toHaveBeenCalled();
        });

        test("show the times of one cube", () => {
            show({method: "pointSource"}, 2);
            expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 2);
        });

        const showPhotometry = (settings: object, fileId = 1) => scripting.showPhotometry(fileId, 1, {isFloating: true, ...settings} as never);

        test("show one image in the photometry widget, and a time series with all of its images", () => {
            expect(showPhotometry({method: "aperture", background: "ring", gain: 2}, 4)).toMatchObject({id: "photometry-0", place: "floating"});
            const {photometry} = photometryWidget;
            expect(photometryWidget.view).toBe("sources");
            expect(photometry.sources).toHaveLength(1);
            expect(photometryWidget.source).toMatchObject({regionId: 1, method: PhotometryMethod.Aperture, chosenBackground: "ring", gain: 2});
            expect(appStore.setActiveImageById).not.toHaveBeenCalled();

            TimeSeriesStore.Instance.setMembers([late, early] as any, true);
            showPhotometry({method: "pointSource"});
            // The open widget has the new source too.
            expect(appStore.widgetsStore.floatingWidgets).toHaveLength(1);
            expect(photometryWidget.view).toBe("images");
            expect(photometry.sources.map(({method}) => method)).toEqual([PhotometryMethod.Aperture, PhotometryMethod.PointSource]);
            expect(photometryWidget.source).toBe(photometry.sources[1]);
            expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
        });

        test("the light curve of a source that is shown does not add it again", () => {
            TimeSeriesStore.Instance.setMembers([late, early] as any, true);
            showPhotometry({method: "pointSource"});
            show({method: "pointSource"});
            expect(widget.photometry.sources).toHaveLength(1);
            expect(widget.selectedCurve.source).toBe(photometryWidget.source);
            // The test can open only one light curve widget at a time.
            appStore.widgetsStore.lightCurveWidgets.clear();
            appStore.widgetsStore.floatingWidgets.length = 0;
            show({method: "pointSource", isPositionFitted: false});
            expect(widget.photometry.sources).toHaveLength(2);
        });

        test("refuse several images that are not the time series, and open nothing", () => {
            TimeSeriesStore.Instance.setMembers([late, early, cube] as any, true);
            expect(refusalOf(() => showPhotometry({method: "pointSource", fileIds: [1, 3]}))).toMatchObject({reason: "invalid_settings", parameter: "settings.fileIds"});
            expect(appStore.widgetsStore.floatingWidgets).toHaveLength(0);
            expect(PhotometryStore.Instance.isUntouched).toBe(true);
        });

        test("a light curve needs several times", () => {
            expect(refusalOf(() => show({method: "pointSource"}, 4))).toMatchObject({reason: "invalid_settings", parameter: "settings.fileIds"});
            expect(appStore.widgetsStore.floatingWidgets).toHaveLength(0);
        });

        test("refuse images that the widget would not show, and open nothing", () => {
            TimeSeriesStore.Instance.setMembers([late, early, cube] as any, true);
            for (const fileIds of [[1, 3], [2], [1, 6]]) {
                expect(refusalOf(() => show({method: "pointSource", fileIds}))).toMatchObject({reason: "invalid_settings", parameter: "settings.fileIds"});
            }
            expect(appStore.widgetsStore.floatingWidgets).toHaveLength(0);
            expect(appStore.setActiveImageById).not.toHaveBeenCalled();
        });
    });
});
