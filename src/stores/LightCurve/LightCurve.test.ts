import {rs} from "@rstest/core";
import Ajv from "ajv";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {ConnectionStatus, ImageType, IsoTimePrecision, Polarizations, RegionId, RelativeTimeReference, RelativeTimeUnit, TimeScale, TimeZoneMode} from "enums";
import {BackendService, RequestError} from "services";
import {AppStore, PhotometryStore, TimeSeriesStore} from "stores";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {PhotometryMethod, withoutJanskyPrefix} from "stores/Photometry/measurement";
import {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {BelowLimitStyle, LightCurveScale, LightCurveTimeFormat, LightCurveWidgetStore} from "stores/Widgets/LightCurveWidgetStore/LightCurveWidgetStore";
import {PhotometryWidgetStore} from "stores/Widgets/PhotometryWidgetStore/PhotometryWidgetStore";

import {BandMode, MAX_BANDS} from "./bands";

const {ERROR_NONE, ERROR_NOT_FOUND} = CARTA.ErrorCode;

const MakeRegion = (regionId = 1, regionType = CARTA.RegionType.ELLIPSE) => ({
    regionId,
    regionType,
    controlPoints: [
        {x: 10, y: 20},
        {x: 3, y: 3}
    ],
    rotation: 0,
    isClosedRegion: regionType === CARTA.RegionType.ELLIPSE,
    isTemporary: false,
    isValid: true,
    isCreating: false,
    nameString: `Region ${regionId}`
});

/** An image, or a cube with the times of `times` */
const MakeFrame = (
    id: number,
    mjd: number,
    {regions = [MakeRegion()] as ReturnType<typeof MakeRegion>[], times = undefined as number[] | undefined, isChannelAxis = false, polarizations = [] as number[], hasBeam = true, header = {} as Record<string, string>} = {}
) =>
    withPlanes(
        {
            id,
            filename: `image${id}.fits`,
            isPreview: false,
            frameInfo: {fileId: id, beamTable: hasBeam ? [{majorAxis: 2, minorAxis: 1, pa: 0}] : [], fileInfoExtended: {stokes: polarizations.length || 1, headerEntries: Object.entries(header).map(([name, value]) => ({name, value}))}},
            obsTimeMjdUtc: mjd,
            timeAxis: times && {axis: 3, isChannelAxis, unit: "d", times: times.map(value => ({value, mjdUtc: mjd + value}))},
            requiredTimeIndex: times && 0,
            hasStokes: polarizations.length > 0,
            polarizations,
            requiredPolarization: polarizations[0],
            coordinateOptionsZ: polarizations.map(polarization => ({value: `${CARTA.PolarizationType[polarization]}z`, label: `Stokes ${CARTA.PolarizationType[polarization]}`})),
            regionSet: {focusedRegion: regions[0] ?? {...MakeRegion(RegionId.CURSOR, CARTA.RegionType.POINT)}, regions},
            spatialReference: null,
            getRegion: (regionId: number) => regions.find(region => region.regionId === regionId),
            getRegionProperties: () => ["circle"]
        },
        {
            channel: 5,
            axisPositions: new Map(
                times && !isChannelAxis
                    ? [
                          [3, 0],
                          [4, 2]
                      ]
                    : []
            )
        }
    );

type TestFrame = ReturnType<typeof MakeFrame>;

/** Returns the problems of a value with a definition of a schema, or null */
function validate(schema: string, definition: string, value: unknown) {
    const {definitions} = require(`carta-schemas/${schema}.json`);
    const check = new Ajv({strict: false}).compile({definitions, $ref: `#/definitions/${definition}`});
    return check(value) ? null : check.errors;
}

describe("LightCurve", () => {
    let answers: {finish: () => void; fail: (error: Error) => void}[];
    let request: ReturnType<typeof rs.spyOn>;
    let cancel: ReturnType<typeof rs.spyOn>;
    let activeFrame: TestFrame;
    let isAvailable: boolean;

    const show = (frames: TestFrame[], isSeries = true) => {
        [activeFrame] = frames;
        TimeSeriesStore.Instance.clearMembers();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            activeImage: {type: ImageType.FRAME, store: activeFrame},
            activeFrame,
            frames,
            isImageAvailable: () => isAvailable,
            getFrame: (fileId: number) => frames.find(({id}) => id === fileId)
        } as any);
        if (isSeries) {
            TimeSeriesStore.Instance.setMembers(frames as any, true);
        }
    };

    const source = (flux: number, fluxError: number | undefined = 0.1, more = {}) => ({outcome: {code: ERROR_NONE}, pointSource: {flux, fluxError, peak: flux, peakError: fluxError, rms: 0.1, residualRatio: 1, ...more}});

    beforeEach(() => {
        answers = [];
        isAvailable = true;
        runInAction(() => (BackendService.Instance.connectionStatus = ConnectionStatus.ACTIVE));
        request = rs.spyOn(BackendService.prototype, "requestLightCurve").mockImplementation(() => {
            let settle!: (typeof answers)[number];
            const answer = new Promise<any>((resolve, reject) => (settle = {finish: () => resolve({}), fail: reject}));
            answers.push(settle);
            return {requestId: answers.length, answer};
        });
        cancel = rs.spyOn(BackendService.prototype, "cancelRequest").mockImplementation(() => {});
        PhotometryStore.Instance.reset();
    });

    afterEach(() => {
        TimeSeriesStore.Instance.clearMembers();
        rs.restoreAllMocks();
    });

    test("measures the images of a series and the times of a cube in one request, with the region in the pixels of its image", () => {
        const cube = MakeFrame(2, 59000, {times: [0, 2]});
        show([MakeFrame(1, 59001), cube]);
        const curve = new PhotometrySource(1, "auto-blue");
        curve.update();
        expect(request).toHaveBeenCalledTimes(1);
        const [message] = request.mock.calls[0] as any[];
        expect(message.region).toMatchObject({regionType: CARTA.RegionType.ELLIPSE, referenceFileId: 1});
        expect(message.pointSource).toEqual({fitRadius: 1.5, noiseRing: {min: 2, max: 5}, isBackgroundFitted: false, isPositionFitted: true, nearbyRegions: []});
        // In the order of time. The place on the time axis is not sent as a fixed one.
        expect(message.images).toEqual([
            {plane: {fileId: 2, channel: 5, stokes: {index: 0}}, positions: [{axis: 4, index: 2}], times: {axis: 3, bounds: {min: 0, max: 1}}},
            {plane: {fileId: 1, channel: 5, stokes: {index: 0}}, positions: []}
        ]);

        curve.handleInfo(1, {image: 0, outcome: {code: ERROR_NONE}, imageUnit: "Jy/beam"});
        curve.handlePoints(1, {image: 0, points: [{timeIndex: 1, ...source(3)}]});
        curve.handlePoints(1, {image: 1, points: [{timeIndex: 0, ...source(-0.2)}]});
        expect(curve.samples.map(({element, value}) => [element.frame.id, element.timeIndex, value])).toEqual([
            [2, 0, undefined],
            [1, undefined, -0.2],
            [2, 1, 3]
        ]);
    });

    test("tells in the tables which masks and places the measurements are of", async () => {
        const frames = [1, 2].map(id => Object.assign(MakeFrame(id, 59000 + id), {stokesNumbers: [0], unitOf: () => "Jy/beam"}));
        const setMask = (frame: (typeof frames)[number], min: number) => {
            const {requested, pixelChanges} = frame;
            frame.requested = {...requested, pixels: pixelChanges.of({masks: [{stokes: 0, min, isInsideHidden: false}], axisPositions: requested.pixels.axisPositions})};
        };
        // The curve runs along the axis TIME.
        const cube = Object.assign(MakeFrame(3, 59005, {times: [0, 1]}), {
            stokesNumbers: [0],
            placeAxes: [
                {axis: 3, name: "TIME"},
                {axis: 4, name: "BEAM"}
            ]
        });
        setMask(frames[1], 0.5);
        show([...frames, cube]);
        const photometry = new PhotometryWidgetStore();
        const curves = new LightCurveWidgetStore();
        const masksInTables = () => [photometry.table, curves.tableOf(curves.selectedCurve)].map(table => table.split("\n").filter(line => /masked|TIME|BEAM/.test(line)));
        const {source: measured} = photometry;
        const answer = (requestId: number) => [0, 1, 2].forEach(image => measured.handlePoints(requestId, {image, points: [{timeIndex: 0, ...source(1)}]}));
        measured.update();
        answer(1);
        const line = (min: number) => [`# masked pixels of image2.fits: below ${min} Jy/beam`, "# BEAM of image3.fits: 2"];
        expect(masksInTables()).toEqual([line(0.5), line(0.5)]);

        // The values are those of the old mask until the source is measured again.
        setMask(frames[1], 0.7);
        expect(masksInTables()).toEqual([line(0.5), line(0.5)]);
        measured.update();
        answer(2);
        expect(masksInTables()).toEqual([line(0.7), line(0.7)]);
        answers[1].finish();
        await Promise.resolve();
    });

    test("asks again only when something that it measures has changed, and does not take late results", async () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new PhotometrySource(1, "auto-blue");
        curve.update();
        curve.handlePoints(1, {image: 0, points: [{timeIndex: 0, ...source(1)}]});
        curve.handlePoints(1, {image: 1, points: [{timeIndex: 0, ...source(2)}]});
        answers[0].finish();
        await Promise.resolve();
        curve.update();
        expect([request.mock.calls.length, curve.progress]).toEqual([1, undefined]);

        // The old points stay until the new ones come.
        curve.set({fitRadius: 2});
        curve.update();
        expect(cancel).not.toHaveBeenCalled();
        expect(curve.samples.map(({value}) => value)).toEqual([1, 2]);
        curve.set({fitRadius: 1});
        curve.update();
        expect(cancel).toHaveBeenCalledWith(2);
        curve.handlePoints(2, {image: 0, points: [{timeIndex: 0, ...source(9)}]});
        curve.handlePoints(3, {image: 0, points: [{timeIndex: 0, ...source(5)}]});
        expect(curve.samples.map(({value}) => value)).toEqual([5, 2]);
        // What the last answer does not have was measured in another way.
        answers[2].finish();
        await Promise.resolve();
        expect(curve.samples.map(({value}) => value)).toEqual([5, undefined]);
    });

    test("says why there is no curve, or why a point has no value", async () => {
        const alone = new PhotometrySource(1, "auto-blue");
        show([], false);
        alone.update();
        expect(alone.error).toBe("Open an image.");
        show([MakeFrame(1, 59000, {regions: [MakeRegion(1, CARTA.RegionType.LINE)]})]);
        const line = new PhotometrySource(2, "auto-blue");
        line.update();
        expect(line.error).toBe("Select a region.");
        line.set({regionId: 7});
        line.update();
        expect(line.error).toMatch(/does not exist/);
        expect(request).not.toHaveBeenCalled();

        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const failing = new PhotometrySource(3, "auto-blue");
        failing.update();
        failing.handleInfo(1, {image: 0, outcome: {code: ERROR_NOT_FOUND, message: "The image has no beam"}});
        failing.handlePoints(1, {image: 1, points: [{timeIndex: 0, outcome: {code: ERROR_NOT_FOUND, message: "Outside of the image"}}]});
        expect(failing.samples.map(({problem}) => problem)).toEqual(["The image has no beam", "Outside of the image"]);
        answers[0].fail(new Error("An image was closed"));
        await Promise.resolve();
        await Promise.resolve();
        expect([failing.error, failing.samples[0].problem]).toEqual(["An image was closed", undefined]);
    });

    test("measures the named polarization of each image, and one without polarizations as Stokes I", () => {
        const {I: stokesI, Q: stokesQ} = CARTA.PolarizationType;
        show([MakeFrame(1, 59000, {polarizations: [stokesQ, stokesI]}), MakeFrame(2, 59001)]);
        const curve = new PhotometrySource(1, "auto-blue", {coordinate: "Iz"});
        curve.update();
        expect((request.mock.calls[0] as any[])[0].images.map(({plane}) => plane.stokes)).toEqual([{index: 1}, {index: 0}]);
        curve.set({coordinate: "Qz"});
        curve.update();
        expect((request.mock.calls[1] as any[])[0].images).toHaveLength(1);
        expect(curve.samples[1].problem).toBe("The image does not have this polarization");
    });

    test("is measured again after the connection was lost, and keeps its points until then", async () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new PhotometrySource(1, "auto-blue");
        curve.update();
        curve.handlePoints(1, {image: 0, points: [{timeIndex: 0, ...source(1)}]});
        runInAction(() => (BackendService.Instance.connectionStatus = ConnectionStatus.CLOSED));
        answers[0].fail(new RequestError("The connection was lost"));
        await Promise.resolve();
        await Promise.resolve();
        curve.update();
        expect([curve.samples[0].value, curve.samples[0].isOutdated, curve.error, curve.progress]).toEqual([1, true, undefined, undefined]);
        expect(request).toHaveBeenCalledTimes(1);

        // The images come back later than the connection.
        isAvailable = false;
        runInAction(() => (BackendService.Instance.connectionStatus = ConnectionStatus.ACTIVE));
        curve.update();
        expect(request).toHaveBeenCalledTimes(1);
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        isAvailable = true;
        const again = new PhotometrySource(2, "auto-blue");
        again.update();
        expect(request).toHaveBeenCalledTimes(2);
        // An image was closed.
        again.handlePoints(2, {image: 1, points: [{timeIndex: 0, ...source(2)}]});
        answers[1].fail(new RequestError("Cancelled", CARTA.ErrorCode.ERROR_CANCELLED));
        await Promise.resolve();
        await Promise.resolve();
        expect([again.samples[1].value, again.error]).toEqual([2, undefined]);
        again.update();
        expect(request).toHaveBeenCalledTimes(3);
    });

    test("is measured again when a file has other pixels after a reconnect", async () => {
        const frames = [MakeFrame(1, 59000), MakeFrame(2, 59001)];
        show(frames);
        const curve = new PhotometrySource(1, "auto-blue");
        curve.update();
        answers[0].finish();
        await Promise.resolve();
        frames[1].pixelChanges.renew();
        expect(curve.isUpdateNeeded).toBe(false);
        frames[1].pixelChanges.renewFile();
        expect(curve.isUpdateNeeded).toBe(true);
        curve.update();
        expect(request).toHaveBeenCalledTimes(2);
    });

    test("keeps its region while an image without it is active", () => {
        const [first, second] = [MakeFrame(1, 59000), MakeFrame(2, 59001, {regions: []})];
        show([first, second]);
        const [active, fixed] = [new PhotometrySource(1, "auto-blue"), new PhotometrySource(2, "auto-blue", {regionId: 1})];
        const curves = [active, fixed];
        curves.forEach(curve => curve.update());
        show([second, first]);
        curves.forEach(curve => curve.update());
        expect(curves.map(({regionName, error}) => [regionName, error])).toEqual([
            ["Region 1", undefined],
            ["Region 1", undefined]
        ]);
        expect(request).toHaveBeenCalledTimes(2);

        // Without the image of the region
        show([second, MakeFrame(3, 59002, {regions: []})]);
        curves.forEach(curve => curve.update());
        expect(curves.map(({error}) => error)).toEqual(["Select a region.", "The region does not exist any more."]);
    });

    test("does not show the points of another method, polarization or region under the new name", () => {
        const {I: stokesI, Q: stokesQ} = CARTA.PolarizationType;
        for (const change of [{chosenMethod: PhotometryMethod.Statistics}, {coordinate: "Qz"}, {regionId: 2}]) {
            show([MakeFrame(1, 59000, {polarizations: [stokesI, stokesQ], regions: [MakeRegion(1), {...MakeRegion(2), rotation: 30}]}), MakeFrame(2, 59001)]);
            const curve = new PhotometrySource(1, "auto-blue");
            curve.update();
            curve.handlePoints(answers.length, {image: 0, points: [{timeIndex: 0, ...source(1)}]});
            expect(curve.samples[0].value).toBe(1);
            curve.set(change);
            // At once, and not only after the request
            expect(curve.samples[0].value).toBeUndefined();
            curve.update();
            expect([change, curve.samples[0].value, curve.error]).toEqual([change, undefined, undefined]);
        }
    });

    test("an angle and a fraction have their own units, and the mean angle is that of the mean Q and U", () => {
        const statistics = {validPixelCount: 2, regionPixelCount: 2, sum: 2, squares: 0, min: -89, max: 89, polarizationOfMeans: 90};
        const measure = (coordinate: string, polarization: number) => {
            show([MakeFrame(1, 59000, {polarizations: [polarization]}), MakeFrame(2, 59001)]);
            const curve = new PhotometrySource(1, "auto-blue", {coordinate, chosenMethod: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Mean});
            curve.update();
            curve.handleInfo(answers.length, {image: 0, outcome: {}, imageUnit: "Jy/beam"});
            curve.handlePoints(answers.length, {image: 0, points: [{timeIndex: 0, outcome: {}, statistics}]});
            return [curve.samples[0].value, curve.samples[0].unit];
        };
        expect(measure("Panglez", Polarizations.Pangle)).toEqual([90, "degree"]);
        expect(measure("PFlinearz", Polarizations.PFlinear)).toEqual([1, "%"]);
        expect(measure("Iz", Polarizations.I)).toEqual([1, "Jy/beam"]);
    });

    test("has a polarization also while an image without polarizations is active", () => {
        const {I: stokesI, Q: stokesQ} = CARTA.PolarizationType;
        show([MakeFrame(1, 59000), MakeFrame(2, 59001, {polarizations: [stokesI, stokesQ]})]);
        const curve = new PhotometrySource(1, "auto-blue", {coordinate: "Qz"});
        expect([curve.polarizationName, curve.polarizationOptions?.length]).toEqual(["Stokes Q", 2]);
        curve.set({coordinate: "z"});
        expect(curve.polarizationName).toBe("Stokes I");
    });

    test("a new curve takes the polarization on the screen by its name, unless the user or a workspace chose another", () => {
        const {I: stokesI, Q: stokesQ} = CARTA.PolarizationType;
        show([MakeFrame(1, 59000)]);
        const [curve, current] = [new PhotometrySource(1, "auto-blue"), new PhotometrySource(2, "auto-blue", {coordinate: "z"})];
        curve.update();
        expect(curve.coordinate).toBe("z");
        show([MakeFrame(2, 59000, {polarizations: [stokesQ, stokesI]})]);
        [curve, current].forEach(each => each.update());
        expect([curve.coordinate, current.coordinate]).toEqual(["Qz", "z"]);
    });

    test("the times of a cube can be its channels", () => {
        show([MakeFrame(1, 59000, {times: [0, 1, 2], isChannelAxis: true})], false);
        const curve = new PhotometrySource(1, "auto-blue");
        curve.update();
        expect((request.mock.calls[0] as any[])[0].images[0]).toMatchObject({plane: {channel: 0}, times: {axis: 3, bounds: {min: 0, max: 2}}});
        expect(curve.samples).toHaveLength(3);
    });

    test("draws all statistics of a region from one request, and brings mJy and Jy together", () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new PhotometrySource(1, "auto-blue", {chosenMethod: PhotometryMethod.Statistics});
        curve.update();
        const statistics = (sum: number) => ({validPixelCount: 10, regionPixelCount: 12, sum, squares: 0, min: 0, max: sum / 2, fluxFactor: 0.5});
        curve.handleInfo(1, {image: 0, outcome: {code: ERROR_NONE}, imageUnit: "Jy/beam", fluxUnit: "Jy"});
        curve.handleInfo(1, {image: 1, outcome: {code: ERROR_NONE}, imageUnit: "mJy/beam", fluxUnit: "mJy"});
        curve.handlePoints(1, {image: 0, points: [{timeIndex: 0, outcome: {}, statistics: statistics(2)}]});
        curve.handlePoints(1, {image: 1, points: [{timeIndex: 0, outcome: {}, statistics: statistics(3000)}]});
        expect(curve.samples.map(({value, unit}) => [value, unit])).toEqual([
            [0.2, "Jy/beam"],
            [0.3, "Jy/beam"]
        ]);
        curve.set({statistic: CARTA.StatsType.Max});
        curve.update();
        expect(request).toHaveBeenCalledTimes(1);
        expect(curve.samples.map(({value, unit}) => [value, unit])).toEqual([
            [1, "Jy/beam"],
            [1.5, "Jy/beam"]
        ]);
    });

    describe("an aperture", () => {
        const aperture = (sum: number, more: CARTA.ApertureMeasurement.$Properties = {}) => ({
            timeIndex: 0,
            outcome: {code: ERROR_NONE},
            aperture: {sum, sumError: 2, background: 10, backgroundError: 0.5, rms: 3, backgroundPixels: 100, backgroundRing: {min: 1.5, max: 2.5}, area: 28.3, position: {x: 11, y: 20}, coverage: 1, ...more}
        });
        const lastRequest = () => request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties;
        const warningsOf = (measured: PhotometrySource) => {
            const widget = new PhotometryWidgetStore();
            widget.photometry.selectSource(measured);
            return widget.warnings.join("\n");
        };
        /** Opens images and measures the first source. */
        const measure = (points: ReturnType<typeof aperture>[], {hasBeam = false, settings = {}, info = {}} = {}) => {
            show(points.map((_, i) => MakeFrame(i + 1, 59000 + i, {hasBeam})));
            const measured = PhotometryStore.Instance.selectedSource;
            measured.set(settings);
            measured.update();
            points.forEach((point, image) => {
                measured.handleInfo(answers.length, {image, outcome: {}, imageUnit: "DN", ...info});
                measured.handlePoints(answers.length, {image, points: [point]});
            });
            return measured;
        };

        test("is the automatic method if an image has no beam, with a ring as the background", () => {
            show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
            const measured = PhotometryStore.Instance.selectedSource;
            expect([measured.method, measured.background]).toEqual([PhotometryMethod.PointSource, "none"]);
            measured.set({chosenMethod: PhotometryMethod.Aperture});
            measured.update();
            expect(lastRequest().aperture).toEqual({backgroundStatistic: 0, isBackgroundSubtracted: false, isPositionFitted: true, leftOutRegions: []});

            show([MakeFrame(1, 59000), MakeFrame(2, 59001, {hasBeam: false})]);
            measured.set({chosenMethod: "automatic"});
            measured.update();
            expect([measured.method, measured.background, measured.name]).toEqual([PhotometryMethod.Aperture, "ring", "Region 1, Aperture"]);
            expect(lastRequest().aperture?.isBackgroundSubtracted).toBe(true);
            measured.set({chosenBackground: "none"});
            measured.update();
            expect(lastRequest().aperture?.isBackgroundSubtracted).toBe(false);
        });

        test("sends the ring, the statistic and the gain that the user chose, and leaves out only areas", () => {
            show([MakeFrame(1, 59000, {hasBeam: false, regions: [MakeRegion(1), MakeRegion(2), MakeRegion(3, CARTA.RegionType.POINT)]})]);
            const measured = PhotometryStore.Instance.selectedSource;
            measured.set({regionId: 1, backgroundRing: [2, 4], backgroundStatistic: CARTA.BackgroundStatistic.BACKGROUND_MEAN, gain: 6.2, nearbyRegionIds: [2, 3], isPositionFitted: false});
            measured.update();
            const message = lastRequest().aperture!;
            expect(message).toMatchObject({backgroundRing: {min: 2, max: 4}, backgroundStatistic: 1, gain: 6.2, isPositionFitted: false});
            expect(message.leftOutRegions).toHaveLength(1);
            expect(CARTA.LightCurveCalculation.verify(lastRequest())).toBeNull();
        });

        test("can have a region as the background, which is not the source while it is active", () => {
            show([MakeFrame(1, 59000, {hasBeam: false})]);
            const {regionSet} = activeFrame;
            const measured = PhotometryStore.Instance.selectedSource;
            measured.update();
            regionSet.regions.push(MakeRegion(2));
            measured.set({chosenBackground: "region"});
            measured.update();
            expect(measured.error).toBe("Choose the region of the background in the settings.");
            regionSet.focusedRegion = regionSet.regions[1];
            measured.set({regionId: 1, backgroundRegionId: 2});
            measured.update();
            expect(lastRequest().aperture).toMatchObject({backgroundRegion: {referenceFileId: 1}, isBackgroundSubtracted: true});
            expect(lastRequest().aperture).not.toHaveProperty("backgroundRing");
            expect(measured.region?.region.regionId).toBe(1);
        });

        test("has a flux density if the unit allows it, and else the sum in the unit of the image", () => {
            const measured = measure([aperture(1000), aperture(2000, {flux: 0.5, fluxError: 0.01})], {info: {imageUnit: "mJy/beam"}});
            expect(measured.samples.map(({value, error, unit}) => [value, error, unit])).toEqual([
                [1, 0.002, "Jy/beam"],
                [0.5, 0.01, "Jy"]
            ]);
            const widget = new PhotometryWidgetStore();
            const [names, row] = widget.table
                .trimEnd()
                .split("\n")
                .filter(line => line.includes("\t"))
                .map(line => line.replace("# ", "").split("\t"));
            expect(["sum", "background", "background_pixels", "ring_outer", "area_pixels", "x_pixel"].map(name => row[names.indexOf(name)])).toEqual(["1000", "10", "100", "2.5", "28.3", "11"]);
        });

        test("warns of missing pixels, of one value in most of the ring, and of errors without the noise of photons", () => {
            const measured = measure([aperture(1, {coverage: 0.9}), aperture(1, {hasSameValues: true})]);
            expect(warningsOf(measured)).toMatch(/^At 1 time \([^)]*\), a part of the aperture is outside/m);
            expect(warningsOf(measured)).toMatch(/^At 1 time \([^)]*\), most pixels of the background have the same value/m);
            expect(warningsOf(measured)).toContain("Without a gain");
            // The level was taken out.
            expect(warningsOf(measured)).not.toContain("the level around");
            measured.set({gain: 2, backgroundStatistic: CARTA.BackgroundStatistic.BACKGROUND_MEAN});
            expect(warningsOf(measured)).not.toContain("Without a gain");
            expect(warningsOf(measured)).not.toContain("the same value");
        });

        test.each([
            [10, "is above 0"],
            [-10, "is below 0"],
            [1.4, undefined]
        ])("with a level of %d and an error of 0.5 that stays in the sum", (background, text) => {
            const point = {...aperture(1, {background}), beam: {majorAxis: 2, minorAxis: 1, pa: 0}};
            const measured = measure([point], {hasBeam: true, settings: {chosenMethod: PhotometryMethod.Aperture}});
            const warnings = warningsOf(measured);
            expect(warnings.includes("the level around the aperture")).toBe(!!text);
            expect(warnings).toContain(text ?? "");
            // The noise of an image with a beam is not that of photons.
            expect(warnings).not.toContain("gain");
            measured.set({chosenBackground: "ring"});
            expect(warningsOf(measured)).not.toContain("the level around the aperture");
        });

        test.each([1, 2])("warns of pixels in place of the sky only if there is another image, for %d", count => {
            const measured = measure(
                Array.from({length: count}, () => aperture(1)),
                {info: {isPlacedByPixels: true}}
            );
            expect(warningsOf(measured).includes("The same pixels are measured")).toBe(count > 1);
        });

        test("without any value, only the reason is a warning, and not the position", () => {
            show([MakeFrame(1, 59000)]);
            const measured = PhotometryStore.Instance.selectedSource;
            measured.set({chosenMethod: PhotometryMethod.Aperture});
            measured.update();
            measured.handlePosition(1, {position: {x: 1, y: 2}, usedCount: 0});
            measured.handleInfo(1, {image: 0, outcome: {code: CARTA.ErrorCode.ERROR_UNSUPPORTED, message: "Measure Q and U instead."}});
            expect(warningsOf(measured)).toMatch(/^1 time [^\n]*Measure Q and U instead\.$/);
        });

        test("says how it is measured, and what the errors assume", () => {
            const measured = measure([aperture(1)]);
            const details = () => Object.fromEntries(new PhotometryWidgetStore().details);
            expect(details()).toMatchObject({Measured: "Aperture: the sum in Region 1", Background: "Taken out: the median without pixels more than 3 sigma away in a ring of 1.5 to 2.5 times the region."});
            expect(details().Edge).toContain("Statistics widget");
            expect(details().Errors).toContain("each pixel has noise of its own");
            expect(details().Errors).toContain("0.7 to 1.4 times");
            expect(details().Errors).toContain("photons of the source is not included");
            measured.set({gain: 6.2, chosenBackground: "none"});
            expect(details().Errors).toContain("with a gain of 6.2");
            expect(details().Background).toContain("Not taken out. Its level is");
        });

        test("a workspace keeps its settings, and leaves out those that are as usual", () => {
            show([MakeFrame(1, 59000, {hasBeam: false, regions: [MakeRegion(1), MakeRegion(2)]})]);
            const photometry = PhotometryStore.Instance;
            const ids = {imageIdOf: (id: number) => id, fileIdOf: (id: number) => id, regionIdInSession: (id: number) => id, wasActiveImageRestored: () => true};
            expect(Object.keys(photometry.toWorkspace(ids).sources[0])).not.toContain("background");
            expect(photometry.toWorkspace(ids).sources[0].method).toBe("automatic");
            photometry.selectedSource.set({
                regionId: 1,
                chosenMethod: PhotometryMethod.Aperture,
                chosenBackground: "region",
                backgroundRegionId: 2,
                backgroundRing: [2, 4],
                backgroundStatistic: CARTA.BackgroundStatistic.BACKGROUND_MEAN,
                gain: 6.2
            });
            const {settings} = photometry.selectedSource;
            const saved = photometry.toWorkspace(ids);
            expect(saved.sources[0]).toMatchObject({method: "aperture", background: "region", backgroundRegionId: 2, backgroundRing: [2, 4], backgroundStatistic: "mean", gain: 6.2});
            expect(validate("workspace_schema_100", "photometry", saved)).toBeNull();
            photometry.reset();
            expect(photometry.applyWorkspace(saved, ids)).toBe(0);
            expect(photometry.selectedSource.settings).toEqual(settings);
            expect(photometry.applyWorkspace({sources: [{...saved.sources[0], backgroundRing: [4, 2], gain: -1}]}, ids)).toBe(0);
            expect(photometry.selectedSource).toMatchObject({backgroundRing: [1.5, 2.5], gain: undefined});
            expect(photometry.applyWorkspace(saved, {...ids, regionIdInSession: (id: number) => (id === 2 ? undefined : id)})).toBe(1);
        });
    });

    test.each([
        [2, "mJy/beam", 0.002, "Jy/beam"],
        [3, "uJy", 3e-6, "Jy"],
        [3, "MJy/sr", 3e6, "Jy/sr"],
        [4, "K", 4, "K"],
        [4, "Jykk", 4, "Jykk"]
    ])("%s %s is %s %s", (value, unit, scaled, base) => {
        const result = withoutJanskyPrefix(value, unit);
        expect(result.value).toBeCloseTo(scaled, 12);
        expect(result.unit).toBe(base);
    });

    describe("in the widget", () => {
        /** A text of the description of the measurement */
        const detail = (widget: LightCurveWidgetStore, name: string) => widget.details.find(row => row[0] === name)?.[1];

        const open = (values: ReturnType<typeof source>[], infos: CARTA.LightCurveImageInfo.$Properties[] = []) => {
            show(values.map((_, i) => MakeFrame(i + 1, 59000 + 100 * i)));
            const widget = new LightCurveWidgetStore();
            const [curve] = widget.curves;
            const {source: measured} = curve;
            measured.update();
            values.forEach((value, image) => {
                measured.handleInfo(answers.length, {image, outcome: {}, imageUnit: "Jy/beam", frequencyHz: 230e9, ...infos[image]});
                measured.handlePoints(answers.length, {image, points: [{timeIndex: 0, ...value}]});
            });
            return {widget, curve, photometry: widget.photometry};
        };

        /** Opens a new widget as a workspace does, with the same sources. */
        const reopen = () => {
            const ids = {imageIdOf: (id: number) => id, fileIdOf: (id: number) => id, regionIdInSession: (id: number) => id, wasActiveImageRestored: () => true};
            const sources = PhotometryStore.Instance.toWorkspace(ids);
            const widget = new LightCurveWidgetStore();
            widget.photometry.applyWorkspace(sources, ids);
            return widget;
        };

        test("draws negative values and marks what is not above the noise. A time that is not used stays in the table", () => {
            const {widget, curve} = open([source(1), source(-0.1), source(0.2)]);
            expect(widget.pointsOf(curve).map(({x, y, isDetected}) => [x, y, isDetected])).toEqual([
                [59000, 1, true],
                [59100, -0.1, false],
                [59200, 0.2, false]
            ]);
            widget.photometry.toggleUsed(curve.source.samples[1]);
            expect(widget.pointsOf(curve)).toHaveLength(2);
            const rows = widget
                .tableOf(curve)
                .split("\n")
                .filter(line => line && !line.startsWith("#"))
                .map(line => line.split("\t"));
            expect(rows.map(row => [row[1], row[5], row[11]])).toEqual([
                ["image1.fits", "1", "1"],
                ["image2.fits", "-0.1", "0"],
                ["image3.fits", "0.2", "1"]
            ]);
        });

        test("warns of what can look like a change in time", () => {
            const {widget} = open([source(1), source(1, null as any), source(1, 0.1, {residualRatio: 20})], [{}, {frequencyHz: 240e9, hasValueMask: true}, {isPlacedByPixels: true}]);
            const text = widget.warnings.join("\n");
            for (const part of [/different frequencies/, /mask by value/, /without coordinates/, /At 1 time \([\d-]+ [\d:]+\), the source does not look like a single point/, /without an error/]) {
                expect(text).toMatch(part);
            }
            // The errors of the beam of a bright source are more than the noise, but a small part of it.
            expect(open([source(1000, 0.1, {residualRatio: 20})]).widget.warnings).toEqual([]);
        });

        test("names the times of a warning, but only the first ones of many", () => {
            const doubtful = source(1, 0.1, {residualRatio: 20});
            const {widget, curve} = open([source(1), doubtful, source(1)]);
            const time = curve.source.samples[1].element.isoUtc.replace("T", " ").split(".")[0];
            expect(widget.warnings).toEqual([expect.stringContaining(`At 1 time (${time}), `)]);
            const [warning] = open([doubtful, doubtful, doubtful, doubtful, doubtful]).widget.warnings;
            expect(warning).toMatch(/^At 5 times \([^,]+, [^,]+, [^,]+, and 2 more\), /);
        });

        test("says peak, and not flux density, for a point source without one", () => {
            const {widget} = open([source(null as any, undefined, {peak: 3, peakError: 0.1})], [{imageUnit: "K"}]);
            expect([widget.unit, widget.valueLabel]).toEqual(["K", "Peak"]);
            expect(open([source(1)]).widget.valueLabel).toBe("Flux density");
        });

        test("marks what is from before the last change, and leaves it out of the table", () => {
            const {widget, curve} = open([source(1), source(2)]);
            curve.source.set({fitRadius: 2});
            curve.source.update();
            curve.source.handlePoints(2, {image: 1, points: [{timeIndex: 0, ...source(5)}]});
            expect(widget.warnings[0]).toMatch(/^1 time \([^)]+\) still from before the last change/);
            const rows = widget
                .tableOf(curve)
                .split("\n")
                .filter(line => line && !line.startsWith("#"))
                .map(line => line.split("\t")[5]);
            expect(rows).toEqual(["N/A", "5"]);
        });

        test("forgets the zoomed values when they become others, but not when only the fit changes", () => {
            const {widget, curve, photometry} = open([source(1)]);
            widget.setZoom({xMin: 1, xMax: 2, yMin: 3, yMax: 4});
            const stop = widget.followSources();
            curve.source.set({fitRadius: 2});
            photometry.addSource({});
            expect(widget.zoom.yMin).toBe(3);
            curve.source.set({chosenMethod: PhotometryMethod.Statistics});
            expect(widget.zoom).toEqual({xMin: 1, xMax: 2, yMin: undefined, yMax: undefined});
            const cancelFit = rs.spyOn(curve, "cancel");
            widget.toggleSource(curve.source);
            expect(cancelFit).toHaveBeenCalled();
            stop();
        });

        test("says where the source was found, or that the center of the region is used", () => {
            const {widget, curve} = open([source(1), source(2)]);
            expect(detail(widget, "Position")).toMatch(/^The center of /);
            curve.source.handlePosition(1, {position: {x: 12, y: 20}, usedCount: 2, otherCount: 0, offset: 0.4669});
            expect(detail(widget, "Position")).toBe("Automatic: one position for all times, from 2 times");
            expect(widget.warnings).toEqual([]);
            curve.source.handlePosition(1, {position: {x: 12, y: 20}, usedCount: 1, otherCount: 1, offset: 90});
            expect(detail(widget, "Position")).toMatch(/from 1 time$/);
            expect(widget.warnings).toEqual([expect.stringMatching(/^1 time with the brightest source at another place/)]);
            // Of another request
            curve.source.handlePosition(7, {usedCount: 9});
            expect(curve.source.position?.usedCount).toBe(1);
            curve.source.handlePosition(1, {position: {x: 10, y: 20}, usedCount: 0, otherCount: 0, offset: 0});
            expect(detail(widget, "Position")).toMatch(/^The center of /);
            expect(widget.warnings).toEqual([expect.stringMatching(/^No source in the region is bright enough/)]);

            curve.source.set({isPositionFitted: false});
            curve.source.update();
            expect((request.mock.calls.at(-1) as any[])[0].pointSource.isPositionFitted).toBe(false);
            expect(curve.source.position).toBeUndefined();
            expect(widget.warnings.join()).not.toMatch(/bright enough/);
        });

        test("says how many times are below the detection limit, and how they are drawn", () => {
            const {widget} = open([source(1), source(0.2)]);
            expect(detail(widget, "Times")).toBe("2 of 2 have a value. 1 is below 3 sigma (pale).");
            widget.setBelowLimitStyle(BelowLimitStyle.Arrows);
            expect(detail(widget, "Times")).toBe("2 of 2 have a value. 1 is below 3 sigma (arrow from 3 sigma).");
            widget.photometry.toggleUsed(widget.selectedCurve.source.samples[1]);
            expect(detail(widget, "Times")).toBe("2 of 2 have a value. 1 is not used, and not in the plot, the mean, the scatter and η.");
            expect(detail(open([source(1)]).widget, "Times")).toBe("1 of 1 have a value.");
        });

        test("a value below the detection limit is a pale point, or an arrow from a level above 0", () => {
            const {widget, curve} = open([source(1), source(-0.2), source(0.35)]);
            const drawn = () => widget.pointsOf(curve).map(({y, error, isDetected, isUpperLimit}) => [Number(y.toFixed(3)), error, isDetected, isUpperLimit]);
            expect(drawn()).toEqual([
                [1, 0.1, true, false],
                [-0.2, 0.1, false, false],
                [0.35, 0.1, true, false]
            ]);
            widget.setDetectionLimit(5);
            widget.setUpperLimitLevel(4);
            widget.setBelowLimitStyle(BelowLimitStyle.Arrows);
            const arrows = [
                [1, 0.1, true, false],
                [0.4, undefined, false, true],
                [0.4, undefined, false, true]
            ];
            expect(drawn()).toEqual(arrows);
            // A logarithmic axis has no place for negative values, so it has arrows with each choice.
            widget.setBelowLimitStyle(BelowLimitStyle.PalePoints);
            widget.setValueScale(LightCurveScale.Logarithmic);
            expect(drawn()).toEqual(arrows);
        });

        test("the mean, the scatter and η leave out times that are not used, and keep the measured value of an arrow", () => {
            const {widget, curve} = open([source(1), source(3), source(-0.2), source(50)]);
            widget.photometry.toggleUsed(curve.source.samples[3]);
            widget.setValueScale(LightCurveScale.Logarithmic);
            const {count, mean} = widget.variabilityOf(curve, widget.bands[0])!;
            expect([count, mean]).toEqual([3, 3.8 / 3]);
            const before = widget.variabilityOf(curve, widget.bands[0])!.eta!;
            widget.photometry.setCalibrationPercent(50);
            expect(widget.variabilityOf(curve, widget.bands[0])!.eta).toBeLessThan(before);
        });

        test("small values are drawn in mJy, and saved in Jy", () => {
            const {widget, curve} = open([source(0.0123, 0.001), source(0.05, 0.001)]);
            expect([widget.unit, widget.displayUnit]).toEqual(["Jy", {unit: "mJy", factor: 1000}]);
            expect(widget.tableOf(curve)).toContain("\t0.0123\t");
        });

        test("a hidden band is not drawn, but its mean stays, and the last band cannot be hidden", () => {
            const {widget, curve} = open([source(1), source(3), source(0.02)], [{frequencyHz: 97e9}, {frequencyHz: 98e9}, {frequencyHz: 345e9}]);
            expect(widget.bands.map(({key}) => key)).toEqual(["frequency:67", "frequency:275"]);
            const [low, high] = widget.bands;
            expect([low, high].map(band => widget.variabilityOf(curve, band)!.mean)).toEqual([2, 0.02]);
            expect(widget.unit + widget.displayUnit.unit).toBe("JyJy");
            widget.toggleBand(low);
            expect(widget.pointsOf(curve).map(({bandKey}) => bandKey)).toEqual(["frequency:275"]);
            // Only what is drawn counts for the unit.
            expect(widget.displayUnit.unit).toBe("mJy");
            expect(widget.variabilityOf(curve, low)!.mean).toBe(2);
            expect(detail(widget, "Bands")).toBe("2, from 97 to 345 GHz. The limits between bands are fixed. 1 is hidden.");
            widget.toggleBand(low);
            expect(widget.pointsOf(curve)).toHaveLength(3);
            widget.toggleBand(low);
            widget.setBandMode(BandMode.None);
            expect([widget.hiddenBands.size, widget.pointsOf(curve).length, detail(widget, "Bands")]).toEqual([0, 3, undefined]);
            widget.toggleBand(widget.bands[0]);
            expect(widget.pointsOf(curve)).toHaveLength(3);
        });

        test("a keyword that differs in too many images does not divide the curve, and the widget says why", () => {
            const divide = (count: number) => {
                const {widget, curve} = open(Array.from({length: count}, () => source(1)));
                curve.source.samples.forEach(({element}, i) => Object.assign(element.frame.frameInfo.fileInfoExtended, {headerEntries: [{name: "DATE-OBS", value: `day ${i}`}]}));
                widget.setBandMode(BandMode.Keyword);
                widget.setBandKeyword("DATE-OBS");
                return widget;
            };
            const few = divide(MAX_BANDS);
            expect([few.bands.length, few.bandProblem]).toEqual([MAX_BANDS, undefined]);
            const many = divide(MAX_BANDS + 1);
            const problem = "DATE-OBS has 25 different values, so the curve is not divided. The limit is 24 bands.";
            expect([many.bands.map(({key}) => key), many.bandProblem]).toEqual([["all"], problem]);
            expect(many.warnings).toContain(problem);
            expect(many.pointsOf(many.selectedCurve)).toHaveLength(MAX_BANDS + 1);
            expect(many.variabilityOf(many.selectedCurve, many.bands[0])!.count).toBe(MAX_BANDS + 1);
            // The mode of the user stays, for when images are closed.
            expect(many.bandMode).toBe(BandMode.Keyword);
        });

        test("warns of different frequencies in one band, and not between bands", () => {
            const values = [source(1), source(1), source(1)];
            expect(open(values, [{frequencyHz: 97e9}, {frequencyHz: 97.1e9}, {frequencyHz: 345e9}]).widget.warnings).toEqual([]);
            expect(open(values, [{frequencyHz: 92e9}, {frequencyHz: 108e9}, {frequencyHz: 345e9}]).widget.warnings).toEqual([expect.stringMatching(/^92–108 GHz: the images have different frequencies/)]);
        });

        test("typed limits count for their unit, and only if the axis can have them", () => {
            const {widget, curve} = open([source(1)]);
            widget.setZoom({xMin: 1, xMax: 2, yMin: 3, yMax: 4});
            widget.setLimits({min: -1, max: 5});
            expect(widget.zoom).toEqual({xMin: 1, xMax: 2, yMin: undefined, yMax: undefined});
            expect(widget.limits).toEqual({min: -1, max: 5});
            widget.setValueScale(LightCurveScale.Logarithmic);
            expect(widget.limits).toEqual({min: undefined, max: 5});
            widget.setValueScale(LightCurveScale.Linear);
            curve.source.handleInfo(answers.length, {image: 0, outcome: {}, imageUnit: "K"});
            curve.source.handlePoints(answers.length, {image: 0, points: [{timeIndex: 0, ...source(null as any, undefined, {peak: 3, peakError: 0.1})}]});
            expect([widget.unit, widget.limits]).toEqual(["K", {min: undefined, max: undefined}]);
            widget.setLimits({});
            expect(widget.typedLimits).toBeUndefined();
        });

        test("a logarithmic axis forgets a zoom that goes to 0 or below", () => {
            const {widget} = open([source(1)]);
            widget.setZoom({yMin: 0.5, yMax: 4});
            widget.setValueScale(LightCurveScale.Logarithmic);
            expect(widget.zoom).toEqual({yMin: 0.5, yMax: 4});
            widget.setValueScale(LightCurveScale.Linear);
            widget.setZoom({yMin: -1, yMax: 4});
            widget.setValueScale(LightCurveScale.Logarithmic);
            expect(widget.zoom.yMax).toBeUndefined();
        });

        test("shows all times again if none is left in the zoomed range", () => {
            const {widget} = open([source(1), source(2)]);
            widget.setZoom({xMin: 58990, xMax: 59010, yMin: 1, yMax: 2});
            widget.dropEmptyZoom();
            expect(widget.zoom.xMin).toBe(58990);
            show([MakeFrame(5, 60000)]);
            widget.dropEmptyZoom();
            expect(widget.zoom).toEqual({xMin: undefined, xMax: undefined, yMin: 1, yMax: 2});
        });

        test("shows the times as dates, days since the first one, or numbers", () => {
            const {widget, curve} = open([source(1), source(2), source(3)]);
            expect([widget.timeLabel, !!widget.getTimeTicks]).toEqual(["Time (UTC)", true]);
            const places = (format: LightCurveTimeFormat) => {
                widget.setTimeFormat(format);
                return widget.pointsOf(curve).map(({x}) => x);
            };
            expect(places(LightCurveTimeFormat.Relative)).toEqual([0, 100, 200]);
            expect(widget.timeLabel).toMatch(/^Time since .*\(d\)$/);
            expect(places(LightCurveTimeFormat.Jd)[0]).toBe(2459000.5);
            expect(places(LightCurveTimeFormat.Index)).toEqual([0, 1, 2]);
        });

        test("writes the times relative to a time of the user, and in a time zone", () => {
            const {widget, curve} = open([source(1), source(2)]);
            const places = () => widget.pointsOf(curve).map(({x}) => x);
            const texts = () => curve.source.samples.map(({element}) => widget.timeTextOf(element));

            widget.setTimeFormat(LightCurveTimeFormat.Relative);
            const {axisKey} = widget;
            widget.setRelativeTimeReference(RelativeTimeReference.CUSTOM);
            widget.setRelativeReferenceMjdUtc(59010);
            expect(widget.axisKey).not.toBe(axisKey);
            expect([places(), texts()]).toEqual([
                [-10, 90],
                ["-10.000 d", "+90.000 d"]
            ]);
            widget.setRelativeTimeUnit(RelativeTimeUnit.HOUR);
            expect(places()).toEqual([-240, 2160]);
            expect(widget.timeLabel).toMatch(/^Time since .* UTC \(h\)$/);

            widget.setTimeFormat(LightCurveTimeFormat.Date);
            widget.setIanaTimeZone("Asia/Taipei");
            widget.setTimeZoneMode(TimeZoneMode.IANA);
            expect([widget.timeLabel, places()[0]]).toEqual(["Time (Asia/Taipei)", 59000]);
            widget.setIanaTimeZone("Asia/Tai");
            expect(widget.timeLabel).toBe("Time (UTC)");
        });

        test("writes the times with the digits that tell them apart, or that the user chose", () => {
            rs.spyOn(AST, "formatMJDToDate").mockImplementation((mjd: number, _scale: string, digits: number) =>
                new Date(Math.round((mjd - 40587) * 86400000))
                    .toISOString()
                    .slice(0, 23)
                    .padEnd(20 + digits, "0")
            );
            const {widget} = open([source(1)]);
            const second = 1 / 86400;
            const texts = (days: number[]) => {
                show([MakeFrame(1, 59000, {times: days})]);
                return TimeSeriesStore.Instance.measurableElements.map(widget.timeTextOf);
            };
            const seconds = [0, 10 * second];
            expect(widget.timeFormat).toBe(LightCurveTimeFormat.Auto);
            expect(texts(seconds)).toEqual(["2020-05-31 00:00:00", "2020-05-31 00:00:10"]);
            expect(texts([0, 0.25 * second])).toEqual(["2020-05-31 00:00:00.000", "2020-05-31 00:00:00.250"]);
            // The time zone belongs to ISO 8601.
            widget.setIanaTimeZone("Asia/Taipei");
            widget.setTimeZoneMode(TimeZoneMode.IANA);
            expect([texts(seconds)[1], widget.timeName]).toEqual(["2020-05-31 00:00:10", "Time (UTC)"]);

            widget.setTimeFormat(LightCurveTimeFormat.Date);
            expect([texts(seconds)[1], widget.timeName, widget.hasTimeCollisions]).toEqual(["2020-05-31T08:00:10+08:00", "Time (Asia/Taipei)", false]);
            widget.setIsoTimePrecision(IsoTimePrecision.MINUTE);
            expect([texts(seconds)[1], widget.hasTimeCollisions]).toEqual(["2020-05-31T08:00+08:00", true]);

            widget.setTimeFormat(LightCurveTimeFormat.Mjd);
            expect([texts(seconds)[1], widget.hasTimeCollisions]).toEqual(["59000.00012", false]);
            widget.setNumericTimePrecision(2);
            expect([texts(seconds)[1], widget.hasTimeCollisions]).toEqual(["59000.00", true]);
        });

        test("goes back to the region that was active before when the active one is near the source", () => {
            const {widget, curve} = open([source(1)]);
            const {regionSet} = activeFrame;
            const {regions} = regionSet;
            regions.push(MakeRegion(2, CARTA.RegionType.POINT), MakeRegion(3));
            const activate = (index: number) => {
                regionSet.focusedRegion = regions[index];
                curve.source.update();
            };
            activate(0);
            expect(curve.source.region?.region.regionId).toBe(1);
            expect(curve.source.hasEarlierRegion).toBe(false);
            activate(1);
            expect(curve.source.region?.region.regionId).toBe(2);
            expect(curve.source.hasEarlierRegion).toBe(true);
            curve.source.set({nearbyRegionIds: [2, 3, 99]});
            curve.source.update();
            expect(curve.source.region?.region.regionId).toBe(1);
            const {pointSource} = request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties;
            expect(pointSource?.nearbyRegions?.map(({regionType}) => regionType)).toEqual([CARTA.RegionType.POINT, CARTA.RegionType.ELLIPSE]);
            expect(detail(widget, "Nearby")).toBe("1 source fitted too, 1 region left out");
            curve.source.handlePosition(answers.length, {position: {x: 1, y: 2}, usedCount: 1, nearbySources: [{usedCount: 0}]});
            expect(widget.warnings.join()).toContain("A nearby source is too faint to be found. Its point is used.");
            // Those near a known point are found too.
            curve.source.set({regionId: 2, nearbyRegionIds: [3]});
            curve.source.update();
            expect((request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties).pointSource?.isPositionFitted).toBe(false);
            regions.push(MakeRegion(4, CARTA.RegionType.POINT));
            curve.source.set({nearbyRegionIds: [4]});
            curve.source.update();
            expect((request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties).pointSource?.isPositionFitted).toBe(true);
            curve.source.handlePosition(answers.length, {nearbySources: [{usedCount: 1}]});
            expect(widget.warnings.join()).not.toContain("bright enough");
        });

        test("the error of the calibration is added to that of the noise, but does not count for a detection", () => {
            const {widget, curve} = open([source(10), source(10), source(0.5)]);
            const errors = () => widget.pointsOf(curve).map(({error}) => Number(error?.toFixed(4)));
            expect(errors()).toEqual([0.1, 0.1, 0.1]);
            expect(detail(widget, "Errors")).toContain("The calibration error is not included.");
            widget.photometry.setCalibrationPercent(5);
            expect(errors()).toEqual([0.5099, 0.5099, 0.1031]);
            expect(detail(widget, "Errors")).toContain("and 5% for the calibration");
            const [, {element}] = curve.source.samples;
            widget.photometry.setImageCalibration(element.frame, 50);
            expect(errors()[1]).toBe(5.001);
            expect(detail(widget, "Errors")).toContain("and 5 to 50% for the calibration");
            expect(widget.pointsOf(curve).every(({isDetected}) => isDetected)).toBe(true);
            const names = widget
                .tableOf(curve)
                .split("\n")
                .findLast(line => line.startsWith("#"))!
                .slice(2)
                .split("\t");
            const row = widget.tableOf(curve).trimEnd().split("\n").at(-2)!.split("\t");
            expect(["error", "calibration_percent", "snr"].map(name => Number(row[names.indexOf(name)]))).toEqual([0.1, 50, 100]);
            // An image can be without an error, also if the others have one.
            widget.photometry.setImageCalibration(element.frame, 0);
            expect(errors()[1]).toBe(0.1);
            widget.photometry.setImageCalibration(element.frame, undefined);
            expect(errors()[1]).toBe(0.5099);
        });

        test("a workspace saves what is measured, by the IDs of the workspace, and a layout only the look", () => {
            const {widget, curve, photometry} = open([source(1), source(2)]);
            widget.setLimits({max: 7});
            curve.source.set({regionId: 1, chosenMethod: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Mean, coordinate: "Iz"});
            photometry.addSource(curve.source.settings);
            widget.selectedCurve.source.set({chosenMethod: PhotometryMethod.PointSource, regionId: RegionId.ACTIVE, fitRadius: 2, noiseRing: [3, 6], nearbyRegionIds: [1], isBackgroundFitted: true, isPositionFitted: false});
            widget.photometry.toggleUsed(curve.source.samples[1]);
            widget.photometry.setCalibrationPercent(5);
            widget.photometry.setImageCalibration(curve.source.samples[1].element.frame, 10);
            widget.setZoom({xMin: 1, xMax: 2});
            widget.setTimeFormat(LightCurveTimeFormat.Mjd);
            widget.setTimeScale(TimeScale.TAI);
            widget.setZoom({yMin: 1, yMax: 2});
            widget.setValueScale(LightCurveScale.Logarithmic);
            widget.setBandMode(BandMode.Keyword);
            widget.setBandKeyword("TELESCOP");
            widget.hiddenBands.add("value:ALMA");
            widget.setDetectionLimit(5);
            widget.setBelowLimitStyle(BelowLimitStyle.Arrows);
            widget.setUpperLimitLevel(2);
            const ids = {imageIdOf: (fileId: number) => fileId + 10, fileIdOf: (imageId: number) => imageId - 10, regionIdInSession: (regionId: number) => regionId, wasActiveImageRestored: () => true};
            const sources = photometry.toWorkspace(ids);
            const [first, second] = widget.curves.map(({id}) => id);
            expect(sources).toEqual({
                sources: [
                    {id: first, regionId: 1, method: "mean", coordinate: "Iz", fitRadius: 1.5, noiseRing: [2, 5], backgroundFitted: false, positionFitted: true},
                    {id: second, method: "point-source", coordinate: "Iz", fitRadius: 2, noiseRing: [3, 6], nearbyRegionIds: [1], backgroundFitted: true, positionFitted: false}
                ],
                selectedSource: second,
                unusedTimes: [{imageId: 12, timeIndex: 0}],
                calibrationPercent: 5,
                imageCalibrations: [{imageId: 12, percent: 10}]
            });
            const saved = widget.toWorkspaceConfig();
            expect(saved).toEqual({
                curves: [{sourceId: first}, {sourceId: second}],
                valueLimits: {max: 7, unit: "Jy"},
                bandMode: "keyword",
                bandKeyword: "TELESCOP",
                hiddenBands: ["value:ALMA"],
                minY: 1,
                maxY: 2
            });
            const layout = widget.toConfig();
            expect(layout).toEqual({
                timeZoneMode: "utc",
                ianaTimeZone: null,
                timeScale: "TAI",
                isoTimePrecision: "auto",
                numericTimePrecision: null,
                relativeTimeReference: "first",
                relativeReferenceMjdUtc: null,
                relativeTimeUnit: "auto",
                timeFormat: "mjd",
                plotType: "Points",
                linePlotPointSize: 3,
                lineWidth: 1,
                valueScale: "logarithmic",
                timeAxisScale: "linear",
                detectionLimit: 5,
                belowLimitStyle: "arrows",
                upperLimitLevel: 2,
                phaseCycles: 2
            });
            expect(validate("layout_schema_2", "light-curve", {type: "component", id: "light-curve", widgetSettings: layout})).toBeNull();
            expect(validate("workspace_schema_100", "layout-light-curve", {type: "component", id: "light-curve", widgetSettings: {...widget.toWorkspaceLayoutConfig(), widgetId: "a"}})).toBeNull();
            expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();
            expect(validate("workspace_schema_100", "photometry", sources)).toBeNull();

            photometry.reset();
            const restored = new LightCurveWidgetStore();
            expect(photometry.applyWorkspace(sources, ids)).toBe(0);
            restored.applyConfig({...layout, linePlotPointSize: 1000, detectionLimit: 0});
            expect([restored.timeFormat, restored.timeScale, restored.pointSize, restored.detectionLimit]).toEqual(["mjd", "TAI", 3, 3]);
            expect([restored.valueScale, restored.belowLimitStyle, restored.upperLimitLevel]).toEqual(["logarithmic", "arrows", 2]);
            expect([restored.applyWorkspaceBinding(saved), restored.applyWorkspaceConfig(saved)]).toEqual([[], []]);
            restored.applyWorkspaceView(saved);
            expect([photometry.toWorkspace(ids), restored.toWorkspaceConfig()]).toEqual([sources, saved]);
            expect(photometry.applyWorkspace(sources, {...ids, regionIdInSession: () => undefined})).toBe(2);
        });

        describe("with a model", () => {
            /** A Gaussian on a constant. The numbers beside it are not random, but as large as the errors. */
            const gaussian = Array.from({length: 24}, (_, i) => 0.002 + 0.01 * Math.exp(-4 * Math.LN2 * ((i - 11) / 6) ** 2) + 0.0002 * [1, -1, 0.5, -0.8, 0.9, -0.4][i % 6]);
            const openFit = async (values = gaussian) => {
                const opened = open(values.map(value => source(value, 0.0002)));
                await finish();
                return opened;
            };
            const finish = async () => {
                answers.at(-1)!.finish();
                await new Promise(resolve => setTimeout(resolve));
            };
            const fitted = async (widget: LightCurveWidgetStore) => {
                expect(widget.isFitNeeded).toBe(true);
                widget.updateFits();
                await rs.waitFor(() => expect(widget.fitOf(widget.selectedCurve, widget.bands[0])).toBeDefined());
                return widget.fitOf(widget.selectedCurve, widget.bands[0])!;
            };
            const rowsOf = (widget: LightCurveWidgetStore) =>
                widget
                    .tableOf(widget.selectedCurve)
                    .split("\n")
                    .filter(line => line && !line.startsWith("# Fitted model") && !/^# [^\t]*$/.test(line))
                    .map(line => line.replace("# ", "").split("\t"));

            test("finds the peak, and saves the model and what is left with the table", async () => {
                const {widget, curve} = await openFit();
                expect([widget.isFitNeeded, widget.modelLines, widget.hasModel]).toEqual([false, [], false]);
                curve.fit.setModel("gaussian");
                const {parameters, count, freeCount} = await fitted(widget);
                const start = curve.source.samples[0].element.mjdUtc!;
                expect((parameters[2].value - start) / 100).toBeCloseTo(11, 1);
                expect(parameters[3].value / 100).toBeCloseTo(6, 0);
                expect([count, freeCount]).toEqual([24, 4]);
                expect(detail(widget, "Model")).toMatch(/^Gaussian\. 24 times/);

                const [{points}] = widget.modelLines;
                expect([points[0].x, points.at(-1)!.x]).toEqual([start, start + 2300]);
                expect(Math.max(...points.map(({y}) => y))).toBeCloseTo(0.012, 3);
                const rows = rowsOf(widget);
                const [model, residual, value] = ["model", "residual", "value"].map(name => rows[0].indexOf(name));
                expect(Number(rows[12][model]) + Number(rows[12][residual])).toBeCloseTo(Number(rows[12][value]), 12);
                expect(Math.abs(Number(rows[12][residual]))).toBeLessThan(0.0005);
                expect(widget.residuals[0].points.map(({y}) => y)).toEqual(rows.slice(1).map(row => Number(row[residual])));
                expect(widget.tableOf(curve)).toContain("# Fitted model: Gaussian\n# Fitted model: Constant (Jy): 0.0020");
                widget.setValueScale(LightCurveScale.Logarithmic);
                expect(widget.residuals[0].points[11].y).toBeCloseTo(1, 1);
            });

            test("never shows a result of other points, and uses only the times in the view", async () => {
                const {widget, curve} = await openFit();
                const [band] = widget.bands;
                curve.fit.setModel("constant");
                const all = await fitted(widget);
                // The old result is gone at once, not after the next fit.
                widget.photometry.toggleUsed(curve.source.samples[11]);
                expect([widget.fitOf(curve, band), widget.modelLines]).toEqual([undefined, []]);
                expect((await fitted(widget)).count).toBe(23);
                const start = curve.source.samples[0].element.mjdUtc!;
                widget.setZoom({xMin: start - 50, xMax: start + 450});
                expect(widget.fitOf(curve, band)).toBeUndefined();
                const some = await fitted(widget);
                expect([some.count, widget.fitInputOf(curve, band)?.total]).toEqual([5, 23]);
                expect(some.parameters[0].value).toBeLessThan(all.parameters[0].value);
                widget.setZoom({xMin: start - 50, xMax: start + 150});
                widget.updateFits();
                await rs.waitFor(() => expect(widget.fitWarningsOf(curve, band)).toEqual(["This model needs at least 3 times. The curve has 2 in the view."]));
                // The vertical zoom and the look of the points change nothing.
                widget.setZoom({});
                await fitted(widget);
                widget.setZoom({yMin: 0, yMax: 1});
                widget.setPointSize(5);
                expect(widget.isFitNeeded).toBe(false);
                // While the curve is measured again, there is no model.
                curve.source.set({fitRadius: 2});
                curve.source.update();
                expect([widget.fitOf(curve, band), widget.isFitNeeded]).toEqual([undefined, false]);
            });

            describe("of all bands together", () => {
                const frequencies = [50, 230, 345];
                /** The images take turns in three bands, but the last band has only the first `lastCount` of its images. */
                const openBands = async (valueAt: (day: number, band: number) => number, lastCount = 8) => {
                    const images = Array.from({length: 24}, (_, i) => i).filter(i => i % 3 < 2 || i < 3 * lastCount);
                    const opened = open(
                        images.map((i, place) => source(valueAt(100 * place, i % 3), 0.0002)),
                        images.map(i => ({frequencyHz: frequencies[i % 3] * 1e9}))
                    );
                    await finish();
                    return opened;
                };
                const peakAt = (day: number, band: number) => 0.01 * band + (0.02 + 0.01 * band) * Math.exp(-4 * Math.LN2 * ((day - 1100) / 600) ** 2);

                test("the bands share the peak and its width, and keep their own brightness", async () => {
                    const {widget, curve} = await openBands(peakAt);
                    const {fit} = curve;
                    fit.setModel("gaussian");
                    const alone = await fitted(widget);
                    expect([alone.isTogether, alone.count]).toEqual([false, 8]);
                    widget.setFitTogether(curve, true);
                    expect(widget.fitOf(curve, widget.bands[1])).toBeUndefined();
                    await fitted(widget);
                    const results = widget.bands.map(band => widget.fitOf(curve, band)!);
                    const start = curve.source.samples[0].element.mjdUtc!;
                    results.forEach(({parameters, count, freeCount, isTogether, reference}, band) => {
                        expect(parameters.map(({value}) => value)).toEqual([expect.closeTo(0.01 * band, 5), expect.closeTo(0.02 + 0.01 * band, 5), expect.closeTo(start + 1100, 2), expect.closeTo(600, 1)]);
                        expect([count, freeCount, isTogether, reference]).toEqual([24, 8, true, results[0].reference]);
                    });
                    expect(widget.modelLines).toHaveLength(3);
                    expect(detail(widget, "Model")).toMatch(/^Gaussian\. All bands together: 24 times\. An error/);
                    // The table has the value of the model of each image.
                    expect(Number(rowsOf(widget)[12][rowsOf(widget)[0].indexOf("residual")])).toBeCloseTo(0, 6);

                    // The width belongs to all bands, and the constant to one.
                    const [first, second] = widget.bands;
                    const inputOf = (band: (typeof widget.bands)[number]) => widget.fitInputOf(curve, band)!;
                    fit.edit(first.key, 3, {value: 500, isFixed: true}, inputOf(first));
                    fit.edit(first.key, 0, {value: 0.001, isFixed: true}, inputOf(first));
                    expect([fit.parametersOf(second.key, inputOf(second))[3], fit.isEdited(second.key, 0)]).toEqual([{value: 500, isFixed: true}, false]);
                    fit.fitFromTable(first.key, inputOf(first));
                    // The old result of another band is gone too.
                    expect(widget.fitOf(curve, second)).toBeUndefined();
                    await fitted(widget);
                    expect(widget.fitOf(curve, second)!.parameters.map(({state}) => state)).toEqual(["free", "free", "free", "fixed"]);
                    expect(widget.fitOf(curve, second)!.freeCount).toBe(6);
                    expect(widget.fitOf(curve, first)!.parameters[0].value).toBe(0.001);
                    // Another image of one band changes the fit of all.
                    widget.photometry.toggleUsed(curve.source.samples[0]);
                    expect(widget.fitOf(curve, second)).toBeUndefined();
                    expect((await fitted(widget)).count).toBe(23);
                    fit.fitAutomatically(first.key, inputOf(first));
                    // What is fixed stays.
                    expect((await fitted(widget)).freeCount).toBe(6);
                    widget.setFitTogether(curve, false);
                    expect((await fitted(widget)).isTogether).toBe(false);
                });

                test("a power law has the frequency of each image", async () => {
                    const law = (day: number, band: number) => 0.02 * ((day + 100) / 1000) ** -1.2 * (frequencies[band] / 100) ** -0.7;
                    const {widget, curve} = await openBands(law, 1);
                    curve.fit.setModel("power-law");
                    widget.setFitStart(curve, curve.source.samples[0].element.mjdUtc! - 100);
                    widget.setFitTogether(curve, true);
                    const {parameters, reference, start} = await fitted(widget);
                    expect(parameters.map(({value}) => value)).toEqual([0, expect.closeTo(0.02 * ((reference - start!) / 1000) ** -1.2, 6), expect.closeTo(-1.2, 4), expect.closeTo(-0.7, 4)]);
                    // A band with one image is enough here.
                    expect(widget.fitOf(curve, widget.bands[2])!.parameters).toEqual(parameters);
                    expect(widget.residuals.flatMap(({points}) => points.map(({y}) => Math.abs(y) < 1e-6))).toEqual(Array(17).fill(true));
                    const [low, , high] = widget.modelLines.map(({points}) => points.at(-1)!);
                    expect([low.x > high.x, low.y < 0.02 * 2 ** 0.7]).toEqual([true, true]);
                    expect(widget.tableOf(curve)).toContain("Spectral index: -0.700");

                    // Both survive in a workspace.
                    const [band] = widget.bands;
                    curve.fit.edit(band.key, 3, {value: -0.5, isFixed: true}, widget.fitInputOf(curve, band));
                    curve.fit.fitFromTable(band.key, widget.fitInputOf(curve, band)!);
                    const refitted = await fitted(widget);
                    expect(refitted.parameters[3]).toEqual({value: -0.5, state: "fixed"});
                    const saved = widget.toWorkspaceConfig();
                    expect(saved.curves![0].fit).toMatchObject({bands: "together", bandFits: [{parameters: expect.arrayContaining([{name: "spectral index", value: -0.5, fixed: true}])}, {}, {}]});
                    expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();
                    curve.fit.setModel("line");
                    curve.fit.applyWorkspace(saved.curves![0].fit);
                    const again = await fitted(widget);
                    expect(again.parameters[3].value).toBe(-0.5);
                    expect(again.chiSquared).toBeCloseTo(refitted.chiSquared, 6);
                });

                test("a band with too few times is left out, and a line has no fit together", async () => {
                    const {widget, curve} = await openBands(peakAt, 1);
                    curve.fit.setModel("gaussian");
                    widget.setFitTogether(curve, true);
                    expect((await fitted(widget)).count).toBe(16);
                    expect(widget.fitOf(curve, widget.bands[2])).toBeUndefined();
                    expect(widget.warnings.filter(warning => warning.includes("model") || warning.includes("Model"))).toEqual([
                        "Model: The points are closer to the model than their errors allow. The errors may be too large.",
                        "No model of 345 GHz: it needs at least 2 times."
                    ]);
                    widget.setModel(curve, "line");
                    expect((await fitted(widget)).isTogether).toBe(false);
                    // The choice stays for the next model.
                    widget.setModel(curve, "flare");
                    expect((await fitted(widget)).isTogether).toBe(true);
                });

                test("bands with one image each have too few times together", async () => {
                    const {widget, curve} = open(
                        frequencies.map((_, i) => source(0.01 * (i + 1), 0.0002)),
                        frequencies.map(frequency => ({frequencyHz: frequency * 1e9}))
                    );
                    await finish();
                    curve.fit.setModel("gaussian");
                    widget.setFitTogether(curve, true);
                    widget.updateFits();
                    await rs.waitFor(() => expect(widget.warnings).toContain("No model of 50 GHz, 230 GHz, 345 GHz: it needs at least 2 times."));
                    expect(widget.bands.map(band => widget.fitOf(curve, band))).toEqual([undefined, undefined, undefined]);
                });
            });

            describe("periods", () => {
                /** The images are 100 days apart. */
                const period = 370;
                const valueAt = (day: number) => 0.01 + 0.004 * Math.cos((2 * Math.PI * (day - 150)) / period);
                const openPeriodic = () => openFit(Array.from({length: 24}, (_, i) => valueAt(100 * i)));
                const found = async (widget: LightCurveWidgetStore, curve: LightCurve) => {
                    const input = widget.searchInputOf(curve)!;
                    curve.periods.find(input);
                    await rs.waitFor(() => expect(curve.periods.outcomeOf(input)?.answer).toBeDefined());
                    return curve.periods.resultOf(input);
                };

                test("finds the period, and forgets it with the points", async () => {
                    const {widget, curve} = await openPeriodic();
                    const {periods} = curve;
                    const result = await found(widget, curve);
                    expect(result!.peaks[0].period).toBeCloseTo(period, 1);
                    expect(result!.peaks[0].power).toBeCloseTo(1, 5);
                    expect(result!.grid.automatic).toEqual([200, 2300]);
                    const input = widget.searchInputOf(curve);
                    expect(periods.periodOf(input)).toBe(result!.peaks[0].period);
                    // Another range searches again by itself, because there was a search.
                    periods.change({shortest: 500}, input);
                    expect(periods.resultOf(input)).toBeUndefined();
                    await rs.waitFor(() => expect(periods.resultOf(input)).toBeDefined());
                    expect(periods.resultOf(input)!.grid.count).toBeLessThan(result!.grid.count);
                    widget.photometry.toggleUsed(curve.source.samples[3]);
                    expect(periods.resultOf(widget.searchInputOf(curve))).toBeUndefined();
                    expect(periods.isOutdated(widget.searchInputOf(curve))).toBe(true);
                    periods.change({shortest: undefined, terms: 6}, widget.searchInputOf(curve));
                    expect(periods.outcomeOf(widget.searchInputOf(curve))).toBeUndefined();
                });

                test("folds the curve, and takes the maximum of a sine as phase 0", async () => {
                    const {widget, curve} = await openPeriodic();
                    const start = curve.source.samples[0].element.mjdUtc!;
                    widget.setTimeFormat(LightCurveTimeFormat.Phase);
                    // Without a period, such as from a layout, the axis has dates, and the format waits.
                    expect([widget.isFolded, widget.positionOf(start, 0), widget.timeLabel, widget.toConfig().timeFormat]).toEqual([false, start, "Time (UTC)", "phase"]);
                    widget.foldAt(period);
                    // Day 700 is in the second cycle.
                    expect(widget.positionOf(start + 700, 7)).toBeCloseTo(330 / 370, 6);
                    expect(widget.phaseTextOf(start + 700)).toBe("phase 0.892");
                    const points = widget.drawnPointsOf(curve);
                    expect([points.length, points[1].x - points[0].x, widget.timePositions.length]).toEqual([48, 1, 48]);
                    widget.setPhaseCycles(1);
                    expect(widget.drawnPointsOf(curve)).toHaveLength(24);
                    // A part of the phases does not choose times.
                    expect(widget.isPhaseZoomed).toBe(false);
                    widget.setZoom({xMin: 0.2, xMax: 0.3});
                    expect([widget.isPhaseZoomed, widget.searchInputOf(curve)!.indices.length]).toEqual([true, 24]);

                    widget.fitPeriodTo(curve, 372);
                    const result = await fitted(widget);
                    const [mean, , , fittedPeriod] = result.parameters;
                    expect(fittedPeriod.value).toBeCloseTo(period, 3);
                    expect(mean.value).toBeCloseTo(0.01, 6);
                    const maximum = result.derived[1].value;
                    const cycles = (maximum - start - 150) / period;
                    expect(cycles).toBeCloseTo(Math.round(cycles), 4);
                    expect(widget.isFoldedAt(fittedPeriod.value, maximum)).toBe(false);
                    widget.foldAt(fittedPeriod.value, maximum);
                    expect(widget.isFoldedAt(fittedPeriod.value, maximum + 3 * fittedPeriod.value)).toBe(true);
                    const [{points: line}] = widget.modelLines;
                    expect([line[0].x, line.at(-1)!.x, line[0].y]).toEqual([0, 1, expect.closeTo(0.014, 6)]);
                    expect(Math.min(...line.map(({y}) => y))).toBeCloseTo(0.006, 5);
                    const rows = rowsOf(widget);
                    expect(Number(rows[2][rows[0].indexOf("phase")])).toBeCloseTo(1 - 50 / 370, 4);

                    // A model that does not repeat with the period has no line, but it stays at half of the cycles.
                    widget.foldAt(2 * fittedPeriod.value);
                    expect(widget.canDraw(curve, result)).toBe(true);
                    widget.foldAt(500);
                    expect([widget.canDraw(curve, result), widget.modelLines]).toEqual([false, []]);

                    // A line has no value for a phase, but what is left of it is drawn in both cycles.
                    curve.fit.setModel("line");
                    await fitted(widget);
                    widget.setPhaseCycles(2);
                    expect(widget.modelLines).toEqual([]);
                    const [{points: left}] = widget.residuals;
                    expect([left.length, left[1].x - left[0].x, left[1].y - left[0].y]).toEqual([48, 1, 0]);
                });

                test("finds dips with a box, and fits a transit to them", async () => {
                    // A dip of 3 mJy, two images long, in every eighth one
                    const {widget, curve} = await openFit(Array.from({length: 24}, (_, i) => 0.01 - ([1, 2].includes(i % 8) ? 0.003 : 0) + 1e-5 * Math.sin(7 * i)));
                    const {periods} = curve;
                    await found(widget, curve);
                    periods.change({method: "box", shortest: 500, longest: 1150}, widget.searchInputOf(curve));
                    await rs.waitFor(() => expect(periods.resultOf(widget.searchInputOf(curve))?.dip).toBeDefined());
                    const {peaks, dip, falseAlarm} = periods.resultOf(widget.searchInputOf(curve))!;
                    expect(Math.abs(peaks[0].period / 800 - 1)).toBeLessThan(0.05);
                    expect([dip!.depth, falseAlarm]).toEqual([expect.closeTo(0.003, 4), undefined]);
                    expect(dip!.signal).toBeGreaterThan(100);

                    widget.fitPeriodTo(curve, 800);
                    expect(curve.fit.model).toBe("transit");
                    const result = await fitted(widget);
                    // The slopes of a dip have no image, so its depth stays that of the images.
                    expect([result.parameters[0].value, result.parameters[1].value]).toEqual([expect.closeTo(0.01, 4), expect.closeTo(0.003, 4)]);
                    expect(result.derived[0].value).toBeCloseTo(0.3, 2);
                    // Each dip has its bottom in the line, also between the steps.
                    const lowest = () => Math.min(...widget.modelLines[0].points.map(({y}) => y));
                    expect(lowest()).toBeCloseTo(0.007, 4);
                    widget.foldAt(result.parameters[5].value, result.parameters[2].value);
                    expect(widget.canDraw(curve, result)).toBe(true);
                    expect(lowest()).toBeCloseTo(0.007, 4);
                    expect(widget.modelLines[0].points.every(({x}, i, points) => !i || x >= points[i - 1].x)).toBe(true);

                    periods.change({method: "phase-dispersion"}, undefined);
                    expect(widget.toWorkspaceConfig()).toMatchObject({curves: [{fit: {model: "transit"}, periodSearch: {method: "phase-dispersion"}}]});
                    periods.applyWorkspace({method: "box"});
                    expect(periods.settings.method).toBe("box");
                    periods.applyWorkspace({method: "another"});
                    expect(periods.settings.method).toBe("lomb-scargle");
                });

                test("the scatter of the phases finds the period too", async () => {
                    const {widget, curve} = await openPeriodic();
                    curve.periods.change({method: "phase-dispersion", shortest: 300, longest: 1000}, undefined);
                    const result = await found(widget, curve);
                    expect(Math.abs(result!.peaks[0].period / period - 1)).toBeLessThan(0.05);
                    expect([result!.dip, result!.falseAlarm]).toEqual([undefined, undefined]);
                    widget.fitPeriodTo(curve, result!.peaks[0].period);
                    expect([curve.fit.model, curve.fit.degree]).toEqual(["sine", 1]);
                });

                test("another number of terms starts from the fitted period", async () => {
                    const {widget, curve} = await openPeriodic();
                    widget.fitPeriodTo(curve, 365);
                    await fitted(widget);
                    widget.setModel(curve, "sine", 3);
                    const {parameters} = await fitted(widget);
                    expect(parameters).toHaveLength(8);
                    expect(parameters.at(-1)!.value).toBeCloseTo(period, 1);
                    widget.setModel(curve, "polynomial");
                    expect(curve.fit.degree).toBe(2);
                });

                test("a workspace saves the search, the sine and the period of the axis", async () => {
                    const {widget, curve} = await openPeriodic();
                    curve.periods.change({shortest: 250, longest: 1000, terms: 2}, undefined);
                    curve.periods.choosePeriod(period);
                    widget.fitPeriodTo(curve, period);
                    widget.foldAt(period, 59000);
                    widget.setFoldPeriodUnit(RelativeTimeUnit.HOUR);
                    const saved = widget.toWorkspaceConfig();
                    expect(saved).toMatchObject({
                        curves: [{fit: {model: "sine", terms: 2}, periodSearch: {shortestDays: 250, longestDays: 1000, terms: 2, periodDays: period}}],
                        foldPeriodDays: period,
                        foldPeriodUnit: "hour",
                        foldEpochMjdUtc: 59000
                    });
                    expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();
                    expect(validate("layout_schema_2", "light-curve", {type: "component", id: "light-curve", widgetSettings: widget.toConfig()})).toBeNull();
                    const other = reopen();
                    other.applyConfig(widget.toConfig());
                    other.applyWorkspaceBinding(saved);
                    other.applyWorkspaceConfig(saved);
                    expect([other.isFolded, other.toWorkspaceConfig()]).toEqual([true, saved]);
                    curve.periods.applyWorkspace({shortestDays: 20, longestDays: 10, terms: 9, periodDays: -1});
                    expect(curve.periods.toWorkspace()).toBeUndefined();
                });
            });

            test("a late answer for old points is dropped", async () => {
                const {widget, curve} = await openFit();
                curve.fit.setModel("constant");
                widget.updateFits();
                widget.photometry.toggleUsed(curve.source.samples[11]);
                widget.updateFits();
                await rs.waitFor(() => expect(widget.fitOf(curve, widget.bands[0])?.count).toBe(23));
            });

            test("starts from the table, keeps fixed values, and goes back to automatic ones", async () => {
                const {widget, curve} = await openFit();
                const {fit} = curve;
                const [{key}] = widget.bands;
                const input = () => widget.fitInputOf(curve, widget.bands[0]);
                fit.setModel("gaussian");
                const free = await fitted(widget);
                fit.edit(key, 0, {value: 0.001, isFixed: true});
                expect([fit.hasEdits(key), fit.parametersOf(key, input())[0], widget.isFitNeeded]).toEqual([true, {value: 0.001, isFixed: true}, false]);
                fit.fitFromTable(key, input()!);
                const fixed = await fitted(widget);
                expect([fixed.parameters[0], fixed.freeCount, fit.hasEdits(key)]).toEqual([{value: 0.001, error: undefined, state: "fixed"}, 3, false]);
                expect(fixed.parameters[3].value).toBeGreaterThan(free.parameters[3].value);

                const saved = widget.toWorkspaceConfig();
                expect(saved.curves![0].fit).toMatchObject({model: "gaussian", unit: "Jy", bandFits: [{band: key, parameters: [{name: "constant", value: 0.001, fixed: true}, {name: "amplitude"}, {name: "center"}, {name: "fwhm"}]}]});
                expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();

                fit.fitAutomatically(key, input()!);
                expect((await fitted(widget)).parameters[0].state).toBe("fixed");
                fit.edit(key, 0, {isFixed: false});
                fit.fitFromTable(key, input()!);
                await fitted(widget);
                fit.fitAutomatically(key, input()!);
                expect(await fitted(widget)).toEqual(free);
            });

            test("a workspace brings back the model with the same result", async () => {
                const {widget, curve} = await openFit();
                const [{key}] = widget.bands;
                curve.fit.setModel("polynomial", 3);
                await fitted(widget);
                curve.fit.edit(key, 1, {value: 0, isFixed: true});
                curve.fit.fitFromTable(key, widget.fitInputOf(curve, widget.bands[0])!);
                const result = await fitted(widget);
                curve.fit.toggleShown();
                widget.setHasResiduals(false);
                const measuredInput = {...widget.fitInputOf(curve, widget.bands[0])!};
                const saved = widget.toWorkspaceConfig();
                expect(saved).toMatchObject({residualsVisible: false, curves: [{fit: {model: "polynomial", degree: 3, visible: false}}]});
                expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();

                const restored = reopen();
                restored.applyWorkspaceBinding(saved);
                restored.applyWorkspaceConfig(saved);
                expect(restored.toWorkspaceConfig()).toEqual(saved);
                const [copy] = restored.curves;
                copy.fit.update(new Map([[key, measuredInput]]));
                const input = (copy.fit as any).outcomes.get(key).input;
                await rs.waitFor(() => expect(copy.fit.resultOf(key, input)).toEqual(result));
                // The values mean nothing in another unit, also the fixed one.
                const other = {...input, unit: "K"};
                expect(copy.fit.parametersOf(key, other)).toEqual(Array(4).fill({value: undefined, isFixed: false}));
                copy.fit.update(new Map([[key, other]]));
                await rs.waitFor(() => expect(copy.fit.resultOf(key, other)?.freeCount).toBe(4));
                expect(result.freeCount).toBe(3);
                // A model of a later version
                copy.fit.applyWorkspace({model: "another"});
                expect(copy.fit.model).toBeUndefined();
            });

            test("a workspace has the values that the user fixed before the first fit was done", async () => {
                const {widget, curve} = await openFit();
                const [{key}] = widget.bands;
                const saved = () => widget.toWorkspaceConfig().curves![0].fit!.bandFits;
                curve.fit.setModel("line");
                widget.updateFits();
                curve.fit.edit(key, 1, {value: 0, isFixed: true});
                curve.fit.fitFromTable(key, widget.fitInputOf(curve, widget.bands[0])!);
                const {reference, freeCount} = await fitted(widget);
                expect(freeCount).toBe(1);
                expect(saved()).toEqual([{band: key, referenceMjdUtc: reference, parameters: [{name: "slope", value: 0, fixed: true}]}]);
            });

            describe("that is a power law", () => {
                /** The first two times are before the start. */
                const startDay = 150;
                const falling = Array.from({length: 24}, (_, i) => 0.01 * (Math.max(100 * i - startDay, 1) / 800) ** -1.5 + 0.0001 * [1, -1, 0.5, -0.8, 0.9, -0.4][i % 6]);
                const openFalling = async () => {
                    const opened = await openFit(falling);
                    const first = opened.curve.source.samples[0].element.mjdUtc!;
                    return {...opened, first, start: first + startDay, key: opened.widget.bands[0].key};
                };

                test("needs a start time, and uses only the times after it", async () => {
                    const {widget, curve, start, key} = await openFalling();
                    const [band] = widget.bands;
                    curve.fit.setModel("power-law");
                    expect([widget.isFitNeeded, widget.fitWarningsOf(curve, band)]).toEqual([false, ["Enter the start time, for example the time of the explosion."]]);
                    widget.setFitStart(curve, start);
                    const {parameters, count, freeCount} = await fitted(widget);
                    expect([count, freeCount, widget.fitInputOf(curve, band)?.earlyCount, parameters[0]]).toEqual([22, 2, 2, {value: 0, error: undefined, state: "fixed"}]);
                    expect(parameters[2].value).toBeCloseTo(-1.5, 1);
                    // Another start is another fit.
                    widget.setFitStart(curve, start - 40);
                    expect(widget.fitOf(curve, band)).toBeUndefined();
                    expect((await fitted(widget)).parameters[2].value).not.toBeCloseTo(-1.5, 1);
                    // It stays for the next model, and other models use all times.
                    curve.fit.setModel("constant");
                    expect([(await fitted(widget)).count, curve.fit.startMjdUtc]).toEqual([24, start - 40]);
                    expect(curve.fit.parametersOf(key, widget.fitInputOf(curve, band))[0].isFixed).toBe(false);
                });

                test("the usual sharpness is fixed until the user frees it, also after a workspace is loaded", async () => {
                    const {widget, curve, start, key} = await openFalling();
                    const input = () => widget.fitInputOf(curve, widget.bands[0])!;
                    const sharpness = () => curve.fit.parametersOf(key, input())[5];
                    widget.setFitStart(curve, start);
                    curve.fit.setModel("broken-power-law");
                    expect(sharpness()).toEqual({value: 5, isFixed: true});
                    expect((await fitted(widget)).freeCount).toBe(4);
                    curve.fit.edit(key, 5, {isFixed: false});
                    curve.fit.fitFromTable(key, input());
                    expect((await fitted(widget)).freeCount).toBe(5);
                    curve.fit.fitAutomatically(key, input());
                    const free = await fitted(widget);
                    expect([free.freeCount, sharpness().isFixed]).toEqual([5, false]);

                    const saved = widget.toWorkspaceConfig();
                    expect(saved.curves![0].fit).toMatchObject({model: "broken-power-law", startMjdUtc: start});
                    expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();
                    curve.fit.setModel(undefined);
                    curve.fit.applyWorkspace(saved.curves![0].fit);
                    expect(await fitted(widget)).toEqual(free);

                    // The user goes back to the usual model through its fixed value.
                    curve.fit.edit(key, 5, {value: 5, isFixed: true});
                    curve.fit.fitFromTable(key, input());
                    await fitted(widget);
                    curve.fit.fitAutomatically(key, input());
                    expect(curve.fit.hasStarts(key)).toBe(false);
                });

                test("lists the models that were tried for the same points, and goes back to one", async () => {
                    const {widget, curve, start, key} = await openFalling();
                    const input = () => widget.fitInputOf(curve, widget.bands[0])!;
                    const names = () => curve.fit.trialsOf(key, input()).map(({model, starts}) => `${model} ${starts.filter(({isFixed}) => isFixed).length}`);
                    widget.setFitStart(curve, start);
                    curve.fit.setModel("power-law");
                    const power = await fitted(widget);
                    curve.fit.setModel("broken-power-law");
                    await fitted(widget);
                    curve.fit.edit(key, 5, {isFixed: false});
                    curve.fit.fitFromTable(key, input());
                    const free = await fitted(widget);
                    // One law is enough for these points.
                    expect(names()[0]).toBe("power-law 1");
                    expect(names().sort()).toEqual(["broken-power-law 1", "broken-power-law 2", "power-law 1"]);
                    // A model with other points cannot be compared.
                    curve.fit.setModel("constant");
                    await fitted(widget);
                    expect(names()).toEqual(["constant 0"]);
                    curve.fit.setModel("power-law");
                    expect(await fitted(widget)).toEqual(power);
                    expect(names()).toHaveLength(3);
                    widget.photometry.toggleUsed(curve.source.samples[11]);
                    expect(names()).toEqual([]);
                    widget.photometry.toggleUsed(curve.source.samples[11]);

                    curve.fit.chooseTrial(
                        curve.fit.trialsOf(key, input()).find(({result}) => result === free)!,
                        widget.fitInputs.get(curve)!
                    );
                    expect(await fitted(widget)).toEqual(free);
                    expect(names()).toHaveLength(3);
                });

                test("is a straight line on logarithmic axes, which follow the start time", async () => {
                    const {widget, curve, start, first} = await openFalling();
                    widget.setFitStart(curve, start);
                    curve.fit.setModel("power-law");
                    widget.showPowerLaws(start);
                    const {parameters} = await fitted(widget);
                    expect(widget.pointsOf(curve)).toHaveLength(22);
                    expect(widget.pointsOf(curve)[0].x).toBeCloseTo(Math.log10(200 - startDay), 6);
                    expect(widget.timeTextOf(curve.source.samples[0].element)).toMatch(/^-150\.0+ d$/);
                    expect(widget.getTimeTicks!(1.9, 3.1).map(({label}) => label)).toEqual(["100", "200", "500", "1000"]);
                    expect(detail(widget, "Times")).toContain("2 are not after the reference time");
                    const [{points}] = widget.modelLines;
                    const slopes = [1, 500, 999].map(i => Math.log10(points[i + 1].y / points[i].y) / (points[i + 1].x - points[i].x));
                    slopes.forEach(slope => expect(slope).toBeCloseTo(parameters[2].value, 6));

                    widget.setFitStart(curve, first - 100);
                    expect([widget.pointsOf(curve).length, widget.showsPowerLaws(first - 100)]).toEqual([24, true]);
                    // Other formats of the time have a linear axis.
                    const copy = new LightCurveWidgetStore();
                    copy.applyConfig(widget.toConfig());
                    expect(copy.isTimeLogarithmic).toBe(true);
                    copy.setTimeFormat(LightCurveTimeFormat.Mjd);
                    expect(copy.isTimeLogarithmic).toBe(false);
                });
            });

            test("values without errors have the errors of the parameters from their scatter", async () => {
                const values = gaussian.map(value => source(value, null as any));
                const {widget, curve} = open(values);
                await finish();
                curve.fit.setModel("gaussian");
                const {chance, parameters} = await fitted(widget);
                expect([chance, parameters[1].error! > 0]).toEqual([undefined, true]);
            });
        });

        test("a short name of a curve has the region, and what differs from the other curves", () => {
            const {widget, curve, photometry} = open([source(1)]);
            photometry.addSource(curve.source.settings);
            expect(curve.name).toMatch(/, Point source$/);
            expect(widget.shortNameOf(curve)).toBe(curve.source.regionName);
            widget.selectedCurve.source.set({chosenMethod: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Max});
            expect(widget.curves.map(each => widget.shortNameOf(each))).toEqual([`${curve.source.regionName}, Point source`, `${curve.source.regionName}, Maximum`]);
        });

        test("there are one to ten sources, each with a color of its own", () => {
            const {widget, curve, photometry} = open([source(1)]);
            photometry.removeSource(curve.source);
            expect(widget.curves).toHaveLength(1);
            for (let i = 0; i < 12; i++) {
                photometry.addSource({chosenMethod: PhotometryMethod.Statistics, regionId: 1});
            }
            expect(widget.curves).toHaveLength(10);
            expect(new Set(widget.curves.map(({color}) => color)).size).toBe(10);
            expect(widget.selectedCurve.source).toMatchObject({method: PhotometryMethod.Statistics, regionId: 1});
            photometry.removeSource(widget.selectedCurve.source);
            expect([widget.curves.length, widget.curves.includes(widget.selectedCurve)]).toEqual([9, true]);
            expect(new PhotometrySource(1, "auto-blue").regionId).toBe(RegionId.ACTIVE);
        });

        test("all widgets show the same sources, times and calibration, and each has its own fits", () => {
            const {widget, photometry} = open([source(1), source(2)]);
            const other = new LightCurveWidgetStore();
            photometry.addSource({});
            const sourcesOf = ({curves}: LightCurveWidgetStore) => curves.map(curve => curve.source);
            expect(sourcesOf(other)).toEqual(photometry.sources);
            expect([other.curves.length, other.selectedCurve.source]).toEqual([2, widget.selectedCurve.source]);
            other.curves[0].fit.setModel("line");
            expect(widget.curves[0].fit.model).toBeUndefined();
            photometry.toggleUsed(widget.curves[0].source.samples[0]);
            expect([widget, other].map(each => each.pointsOf(each.curves[0]).length)).toEqual([1, 1]);

            // A widget with a choice of its own does not show the sources that are added later.
            const [first, second] = photometry.sources;
            other.toggleSource(first);
            const third = photometry.addSource({})!;
            expect([sourcesOf(widget).length, sourcesOf(other)]).toEqual([3, [second]]);
            other.toggleSource(second);
            expect(sourcesOf(other)).toEqual([second]);
            other.toggleSource(third);
            expect(sourcesOf(other)).toEqual([second, third]);
            const restored = new LightCurveWidgetStore();
            restored.applyWorkspaceBinding(other.toWorkspaceConfig());
            expect(sourcesOf(restored)).toEqual(sourcesOf(other));
            restored.applyWorkspaceBinding(widget.toWorkspaceConfig());
            photometry.addSource({});
            expect(sourcesOf(restored)).toEqual(photometry.sources);

            // The selected one is not in the widget.
            photometry.selectSource(first);
            expect(other.selectedCurve.source).toBe(second);
            // With all of them again, the widget shows also the next one.
            sourcesOf(widget)
                .filter(each => !other.isShown(each))
                .forEach(other.toggleSource);
            photometry.addSource({});
            expect(sourcesOf(other)).toEqual(photometry.sources);
        });

        test("without a widget the sources stay, but not those whose regions were closed", () => {
            const {photometry} = open([source(1)]);
            photometry.setCalibrationPercent(5);
            const kept = photometry.addSource({regionId: 1});
            photometry.addSource({regionId: 7});
            photometry.keepMeasured()();
            expect([photometry.sources.length, photometry.sources[1] === kept, photometry.calibrationPercent]).toEqual([2, true, 5]);
        });

        test("the photometry widget tells about the chosen source in all images, and about all sources in the current one", () => {
            const {curve, photometry} = open([source(1), source(2)], [{}, {frequencyHz: 345e9}]);
            const widget = new PhotometryWidgetStore();
            const other = photometry.addSource({chosenMethod: PhotometryMethod.Statistics, regionId: 7})!;
            expect(widget.source).toBe(other);
            photometry.selectSource(curve.source);
            photometry.toggleUsed(curve.source.samples[1]);
            expect(widget.countText).toBe("2 of 2 images have a value, 1 is not used");
            expect(widget.currentSampleOf(curve.source)?.value).toBe(1);
            expect(widget.currentSampleOf(other)?.value).toBeUndefined();
            expect(widget.bands.map(({label}) => label)).toEqual(["230", "345"]);
            expect(widget.details.map(([name]) => name)).toEqual(["Measured", "Position", "Beam", "Fit", "Errors", "Frequency", "Images"]);
            const [names, ...rows] = widget.table
                .trimEnd()
                .split("\n")
                .filter(line => line.includes("\t"))
                .map(line => line.replace("# ", "").split("\t"));
            const read = (name: string) => rows.map(row => row[names.indexOf(name)]);
            expect([read("value"), read("used"), read("band")]).toEqual([
                ["1", "2"],
                ["1", "0"],
                ["230 GHz", "345 GHz"]
            ]);
        });

        test("a workspace keeps the view of the photometry widget", () => {
            const {photometry} = open([source(1)]);
            const widget = new PhotometryWidgetStore();
            widget.widgetId = "photometry-0";
            widget.setView("images");
            const saved = widget.toWorkspaceLayoutConfig();
            expect(validate("workspace_schema_100", "layout-photometry", {type: "component", id: "photometry", widgetSettings: saved})).toBeNull();
            expect(validate("layout_schema_2", "basic-widget", {type: "component", id: "photometry"})).toBeNull();
            const restored = new PhotometryWidgetStore();
            restored.applyWorkspaceLayoutConfig(saved);
            expect([restored.view, restored.widgetId, restored.source]).toEqual(["images", "photometry-0", photometry.selectedSource]);
            restored.applyWorkspaceLayoutConfig({view: "other"} as any);
            expect(restored.view).toBe("sources");
        });

        test("one image without a series has measurements but no curve", () => {
            const {photometry} = open([source(1)]);
            show([MakeFrame(9, 59000)], false);
            const [only] = photometry.sources;
            only.update();
            only.handlePoints(answers.length, {image: 0, points: [{timeIndex: 0, ...source(3)}]});
            expect(only.samples.map(({value}) => value)).toEqual([3]);
            const widget = new LightCurveWidgetStore();
            expect([widget.curves[0].samples, widget.curves[0].error, widget.unit]).toEqual([[], expect.stringMatching(/time series in the Animator/), ""]);
        });

        test("the sources are measured until the last widget is closed", () => {
            const {photometry} = open([source(1)]);
            photometry.reset();
            request.mockClear();
            cancel.mockClear();
            const [first, second] = [photometry.keepMeasured(), photometry.keepMeasured()];
            expect(request).toHaveBeenCalledTimes(1);
            const id = answers.length;
            const {lightCurveInfoStream, lightCurvePointsStream} = BackendService.Instance;
            lightCurveInfoStream.next({requestId: id, message: {image: 0, outcome: {}} as any});
            lightCurvePointsStream.next({requestId: id, message: {image: 0, points: [{timeIndex: 0, ...source(4)}]} as any});
            expect(photometry.sources[0].samples[0].value).toBe(4);
            first();
            first();
            expect(cancel).not.toHaveBeenCalled();
            second();
            expect(cancel).toHaveBeenCalledWith(id);
            lightCurvePointsStream.next({requestId: id, message: {image: 0, points: [{timeIndex: 0, ...source(9)}]} as any});
            expect(photometry.sources[0].samples[0].value).toBe(4);
        });
    });
});
