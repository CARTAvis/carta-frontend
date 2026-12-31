import {rs} from "@rstest/core";
import Ajv from "ajv";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {ConnectionStatus, ImageType, IsoTimePrecision, Polarizations, RegionId, RelativeTimeReference, RelativeTimeUnit, TimeScale, TimeZoneMode} from "enums";
import {BackendService, RequestError} from "services";
import {AppStore, TimeSeriesStore} from "stores";
import {LightCurveTimeFormat, LightCurveWidgetStore} from "stores/Widgets/LightCurveWidgetStore/LightCurveWidgetStore";

import {LightCurve} from "./LightCurve";
import {LightCurveMethod, withoutJanskyPrefix} from "./measurement";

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
const MakeFrame = (id: number, mjd: number, {regions = [MakeRegion()] as ReturnType<typeof MakeRegion>[], times = undefined as number[] | undefined, isChannelAxis = false, polarizations = [] as number[]} = {}) => ({
    id,
    filename: `image${id}.fits`,
    isPreview: false,
    frameInfo: {fileId: id, fileInfoExtended: {stokes: polarizations.length || 1}},
    obsTimeMjdUtc: mjd,
    timeAxis: times && {axis: 3, isChannelAxis, unit: "d", times: times.map(value => ({value, mjdUtc: mjd + value}))},
    requiredTimeIndex: times && 0,
    requiredChannel: 5,
    axisPlaces: {
        required: new Map(
            times && !isChannelAxis
                ? [
                      [3, 0],
                      [4, 2]
                  ]
                : []
        )
    },
    masks: [],
    hasStokes: polarizations.length > 0,
    polarizations,
    requiredPolarization: polarizations[0],
    coordinateOptionsZ: polarizations.map(polarization => ({value: `${CARTA.PolarizationType[polarization]}z`, label: `Stokes ${CARTA.PolarizationType[polarization]}`})),
    regionSet: {focusedRegion: regions[0] ?? {...MakeRegion(RegionId.CURSOR, CARTA.RegionType.POINT)}, regions},
    spatialReference: null,
    getRegion: (regionId: number) => regions.find(region => region.regionId === regionId),
    getRegionProperties: () => ["circle"]
});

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
    });

    afterEach(() => {
        TimeSeriesStore.Instance.clearMembers();
        rs.restoreAllMocks();
    });

    test("measures the images of a series and the times of a cube in one request, with the region in the pixels of its image", () => {
        const cube = MakeFrame(2, 59000, {times: [0, 2]});
        show([MakeFrame(1, 59001), cube]);
        const curve = new LightCurve(1, "auto-blue");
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

    test("asks again only when something that it measures has changed, and does not take late results", async () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new LightCurve(1, "auto-blue");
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
        show([MakeFrame(1, 59000)], false);
        const curve = new LightCurve(1, "auto-blue");
        curve.update();
        expect(curve.error).toMatch(/time series/);
        show([MakeFrame(1, 59000, {regions: [MakeRegion(1, CARTA.RegionType.LINE)]})]);
        const line = new LightCurve(2, "auto-blue");
        line.update();
        expect(line.error).toBe("Select a region.");
        line.set({regionId: 7});
        line.update();
        expect(line.error).toMatch(/does not exist/);
        expect(request).not.toHaveBeenCalled();

        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const failing = new LightCurve(3, "auto-blue");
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
        const curve = new LightCurve(1, "auto-blue", {coordinate: "Iz"});
        curve.update();
        expect((request.mock.calls[0] as any[])[0].images.map(({plane}) => plane.stokes)).toEqual([{index: 1}, {index: 0}]);
        curve.set({coordinate: "Qz"});
        curve.update();
        expect((request.mock.calls[1] as any[])[0].images).toHaveLength(1);
        expect(curve.samples[1].problem).toBe("The image does not have this polarization");
    });

    test("is measured again after the connection was lost, and keeps its points until then", async () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new LightCurve(1, "auto-blue");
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
        const again = new LightCurve(2, "auto-blue");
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
        const curve = new LightCurve(1, "auto-blue");
        curve.update();
        answers[0].finish();
        await Promise.resolve();
        curve.forget(MakeFrame(3, 59002) as any);
        expect(curve.isUpdateNeeded).toBe(false);
        curve.forget(frames[1] as any);
        expect(curve.isUpdateNeeded).toBe(true);
        curve.update();
        expect(request).toHaveBeenCalledTimes(2);
    });

    test("keeps its region while an image without it is active", () => {
        const [first, second] = [MakeFrame(1, 59000), MakeFrame(2, 59001, {regions: []})];
        show([first, second]);
        const [active, fixed] = [new LightCurve(1, "auto-blue"), new LightCurve(2, "auto-blue", {regionId: 1})];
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
        for (const change of [{method: LightCurveMethod.Statistics}, {coordinate: "Qz"}, {regionId: 2}]) {
            show([MakeFrame(1, 59000, {polarizations: [stokesI, stokesQ], regions: [MakeRegion(1), {...MakeRegion(2), rotation: 30}]}), MakeFrame(2, 59001)]);
            const curve = new LightCurve(1, "auto-blue");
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
            const curve = new LightCurve(1, "auto-blue", {coordinate, method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Mean});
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
        const curve = new LightCurve(1, "auto-blue", {coordinate: "Qz"});
        expect([curve.polarizationName, curve.polarizationOptions?.length]).toEqual(["Stokes Q", 2]);
        curve.set({coordinate: "z"});
        expect(curve.polarizationName).toBe("Stokes I");
    });

    test("a new curve takes the polarization on the screen by its name, unless the user or a workspace chose another", () => {
        const {I: stokesI, Q: stokesQ} = CARTA.PolarizationType;
        show([MakeFrame(1, 59000)]);
        const [curve, current] = [new LightCurve(1, "auto-blue"), new LightCurve(2, "auto-blue", {coordinate: "z"})];
        curve.update();
        expect(curve.coordinate).toBe("z");
        show([MakeFrame(2, 59000, {polarizations: [stokesQ, stokesI]})]);
        [curve, current].forEach(each => each.update());
        expect([curve.coordinate, current.coordinate]).toEqual(["Qz", "z"]);
    });

    test("the times of a cube can be its channels", () => {
        show([MakeFrame(1, 59000, {times: [0, 1, 2], isChannelAxis: true})], false);
        const curve = new LightCurve(1, "auto-blue");
        curve.update();
        expect((request.mock.calls[0] as any[])[0].images[0]).toMatchObject({plane: {channel: 0}, times: {axis: 3, bounds: {min: 0, max: 2}}});
        expect(curve.samples).toHaveLength(3);
    });

    test("draws all statistics of a region from one request, and brings mJy and Jy together", () => {
        show([MakeFrame(1, 59000), MakeFrame(2, 59001)]);
        const curve = new LightCurve(1, "auto-blue", {method: LightCurveMethod.Statistics});
        curve.update();
        const statistics = (sum: number) => ({validPixelCount: 10, regionPixelCount: 12, sum, squares: 0, min: 0, max: sum / 5, fluxFactor: 0.5});
        curve.handleInfo(1, {image: 0, outcome: {code: ERROR_NONE}, imageUnit: "Jy/beam", fluxUnit: "Jy"});
        curve.handleInfo(1, {image: 1, outcome: {code: ERROR_NONE}, imageUnit: "mJy/beam", fluxUnit: "mJy"});
        curve.handlePoints(1, {image: 0, points: [{timeIndex: 0, outcome: {}, statistics: statistics(2)}]});
        curve.handlePoints(1, {image: 1, points: [{timeIndex: 0, outcome: {}, statistics: statistics(3000)}]});
        expect(curve.samples.map(({value, unit}) => [value, unit])).toEqual([
            [1, "Jy"],
            [1.5, "Jy"]
        ]);
        curve.set({statistic: CARTA.StatsType.Mean});
        curve.update();
        expect(request).toHaveBeenCalledTimes(1);
        expect(curve.samples.map(({value, unit}) => [value, unit])).toEqual([
            [0.2, "Jy/beam"],
            [0.3, "Jy/beam"]
        ]);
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
        const open = (values: ReturnType<typeof source>[], infos: CARTA.LightCurveImageInfo.$Properties[] = []) => {
            show(values.map((_, i) => MakeFrame(i + 1, 59000 + 100 * i)));
            const widget = new LightCurveWidgetStore();
            const [curve] = widget.curves;
            curve.update();
            values.forEach((value, image) => {
                curve.handleInfo(answers.length, {image, outcome: {}, imageUnit: "Jy/beam", frequencyHz: 230e9, ...infos[image]});
                curve.handlePoints(answers.length, {image, points: [{timeIndex: 0, ...value}]});
            });
            return {widget, curve};
        };

        test("draws negative values and marks what is not above the noise. A hidden point stays in the table", () => {
            const {widget, curve} = open([source(1), source(-0.1), source(0.2)]);
            expect(widget.pointsOf(curve).map(({x, y, isDetected}) => [x, y, isDetected])).toEqual([
                [59000, 1, true],
                [59100, -0.1, false],
                [59200, 0.2, false]
            ]);
            widget.toggleHidden(curve.samples[1]);
            expect(widget.pointsOf(curve)).toHaveLength(2);
            const rows = widget
                .tableOf(curve)
                .split("\n")
                .filter(line => line && !line.startsWith("#"))
                .map(line => line.split("\t"));
            expect(rows.map(row => [row[1], row[5], row[11]])).toEqual([
                ["image1.fits", "1", "0"],
                ["image2.fits", "-0.1", "1"],
                ["image3.fits", "0.2", "0"]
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
            const time = curve.samples[1].element.isoUtc.replace("T", " ").split(".")[0];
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
            curve.set({fitRadius: 2});
            curve.update();
            curve.handlePoints(2, {image: 1, points: [{timeIndex: 0, ...source(5)}]});
            expect(widget.warnings[0]).toMatch(/^1 time \([^)]+\) still from before the last change/);
            const rows = widget
                .tableOf(curve)
                .split("\n")
                .filter(line => line && !line.startsWith("#"))
                .map(line => line.split("\t")[5]);
            expect(rows).toEqual(["N/A", "5"]);
        });

        test("forgets the zoomed values when they become others, but not when only the fit changes", () => {
            const {widget} = open([source(1)]);
            widget.setZoom({xMin: 1, xMax: 2, yMin: 3, yMax: 4});
            widget.changeCurve({fitRadius: 2});
            expect(widget.zoom.yMin).toBe(3);
            widget.changeCurve({method: LightCurveMethod.Statistics});
            expect(widget.zoom).toEqual({xMin: 1, xMax: 2, yMin: undefined, yMax: undefined});
        });

        test("says where the source was found, or that the center of the region is used", () => {
            const {widget, curve} = open([source(1), source(2)]);
            expect(widget.summary).toMatch(/^Point source at the center of /);
            curve.handlePosition(1, {position: {x: 12, y: 20}, usedCount: 2, otherCount: 0, offset: 0.4669});
            expect(widget.summary).toMatch(/^Point source found in .*, position from 2 times · /);
            expect(widget.warnings).toEqual([]);
            curve.handlePosition(1, {position: {x: 12, y: 20}, usedCount: 1, otherCount: 1, offset: 90});
            expect(widget.summary).toMatch(/position from 1 time · /);
            expect(widget.warnings).toEqual([expect.stringMatching(/^1 time with the brightest source at another place/)]);
            // Of another request
            curve.handlePosition(7, {usedCount: 9});
            expect(curve.position?.usedCount).toBe(1);
            curve.handlePosition(1, {position: {x: 10, y: 20}, usedCount: 0, otherCount: 0, offset: 0});
            expect(widget.summary).toMatch(/^Point source at the center of /);
            expect(widget.warnings).toEqual([expect.stringMatching(/^No source in the region is bright enough/)]);

            curve.set({isPositionFitted: false});
            curve.update();
            expect((request.mock.calls.at(-1) as any[])[0].pointSource.isPositionFitted).toBe(false);
            expect(curve.position).toBeUndefined();
            expect(widget.warnings.join()).not.toMatch(/bright enough/);
        });

        test("says in the summary what a pale point is", () => {
            expect(open([source(1), source(0.2)]).widget.summary).toMatch(/pale: below 3 sigma/);
            expect(open([source(1)]).widget.summary).not.toMatch(/pale/);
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
            const texts = () => curve.samples.map(({element}) => widget.timeTextOf(element));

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
                curve.update();
            };
            activate(0);
            expect(curve.region?.region.regionId).toBe(1);
            expect(curve.hasEarlierRegion).toBe(false);
            activate(1);
            expect(curve.region?.region.regionId).toBe(2);
            expect(curve.hasEarlierRegion).toBe(true);
            curve.set({nearbyRegionIds: [2, 3, 99]});
            curve.update();
            expect(curve.region?.region.regionId).toBe(1);
            const {pointSource} = request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties;
            expect(pointSource?.nearbyRegions?.map(({regionType}) => regionType)).toEqual([CARTA.RegionType.POINT, CARTA.RegionType.ELLIPSE]);
            expect(widget.summary).toContain("with 1 nearby source · 1 region left out");
            curve.handlePosition(answers.length, {position: {x: 1, y: 2}, usedCount: 1, nearbySources: [{usedCount: 0}]});
            expect(widget.warnings.join()).toContain("A nearby source is too faint to be found. Its point is used.");
            // Those near a known point are found too.
            curve.set({regionId: 2, nearbyRegionIds: [3]});
            curve.update();
            expect((request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties).pointSource?.isPositionFitted).toBe(false);
            regions.push(MakeRegion(4, CARTA.RegionType.POINT));
            curve.set({nearbyRegionIds: [4]});
            curve.update();
            expect((request.mock.lastCall![0] as CARTA.LightCurveCalculation.$Properties).pointSource?.isPositionFitted).toBe(true);
            curve.handlePosition(answers.length, {nearbySources: [{usedCount: 1}]});
            expect(widget.warnings.join()).not.toContain("bright enough");
        });

        test("the error of the calibration is added to that of the noise, but does not count for a detection", () => {
            const {widget, curve} = open([source(10), source(10), source(0.5)]);
            const errors = () => widget.pointsOf(curve).map(({error}) => Number(error?.toFixed(4)));
            expect(errors()).toEqual([0.1, 0.1, 0.1]);
            expect(widget.summary).toContain("without the calibration");
            widget.setCalibrationPercent(5);
            expect(errors()).toEqual([0.5099, 0.5099, 0.1031]);
            expect(widget.summary).toContain("and 5% for the calibration");
            const [, {element}] = curve.samples;
            widget.setImageCalibration(element.frame, 50);
            expect(errors()[1]).toBe(5.001);
            expect(widget.summary).toContain("and 5 to 50% for the calibration");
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
            widget.setImageCalibration(element.frame, 0);
            expect(errors()[1]).toBe(0.1);
            widget.setImageCalibration(element.frame, undefined);
            expect(errors()[1]).toBe(0.5099);
        });

        test("a workspace saves what is measured, by the IDs of the workspace, and a layout only the look", () => {
            const {widget, curve} = open([source(1), source(2)]);
            curve.set({regionId: 1, method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Mean, coordinate: "Iz"});
            widget.addCurve();
            widget.selectedCurve.set({method: LightCurveMethod.PointSource, regionId: RegionId.ACTIVE, fitRadius: 2, noiseRing: [3, 6], nearbyRegionIds: [1], isBackgroundFitted: true, isPositionFitted: false});
            widget.toggleHidden(curve.samples[1]);
            widget.setCalibrationPercent(5);
            widget.setImageCalibration(curve.samples[1].element.frame, 10);
            widget.setZoom({xMin: 1, xMax: 2});
            widget.setTimeFormat(LightCurveTimeFormat.Mjd);
            widget.setTimeScale(TimeScale.TAI);
            widget.setZoom({yMin: 1, yMax: 2});
            const saved = widget.toWorkspaceConfig({imageIdOf: fileId => fileId + 10});
            expect(saved).toEqual({
                curves: [
                    {regionId: 1, method: "mean", coordinate: "Iz", fitRadius: 1.5, noiseRing: [2, 5], backgroundFitted: false, positionFitted: true},
                    {method: "point-source", coordinate: "Iz", fitRadius: 2, noiseRing: [3, 6], nearbyRegionIds: [1], backgroundFitted: true, positionFitted: false}
                ],
                selectedCurve: 1,
                hiddenTimes: [{imageId: 12, timeIndex: 0}],
                calibrationPercent: 5,
                imageCalibrations: [{imageId: 12, percent: 10}],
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
                lineWidth: 1
            });
            expect(validate("layout_schema_2", "light-curve", {type: "component", id: "light-curve", widgetSettings: layout})).toBeNull();
            expect(validate("workspace_schema_100", "layout-light-curve", {type: "component", id: "light-curve", widgetSettings: {...widget.toWorkspaceLayoutConfig(), widgetId: "a"}})).toBeNull();
            expect(validate("workspace_schema_100", "plot-widget-config", {type: "light-curve", ...saved})).toBeNull();

            const restored = new LightCurveWidgetStore();
            restored.applyConfig({...layout, linePlotPointSize: 1000});
            expect([restored.timeFormat, restored.timeScale, restored.pointSize]).toEqual(["mjd", "TAI", 3]);
            const ids = {fileIdOf: (imageId: number) => imageId - 10, regionIdOf: (_: unknown, regionId: number) => regionId, wasActiveImageRestored: () => true};
            expect([restored.applyWorkspaceBinding(saved, ids), restored.applyWorkspaceConfig(saved, ids)]).toEqual([[], []]);
            restored.applyWorkspaceView(saved);
            expect(restored.toWorkspaceConfig({imageIdOf: fileId => fileId + 10})).toEqual(saved);
            expect(new LightCurveWidgetStore().applyWorkspaceBinding(saved, {...ids, regionIdOf: () => undefined})).toHaveLength(1);
        });

        test("has one to ten curves, and a new one has the settings of the selected one", () => {
            const {widget, curve} = open([source(1)]);
            widget.removeCurve(curve);
            expect(widget.curves).toHaveLength(1);
            runInAction(() => curve.set({method: LightCurveMethod.Statistics, regionId: 1}));
            for (let i = 0; i < 12; i++) {
                widget.addCurve();
            }
            expect(widget.curves).toHaveLength(10);
            expect(new Set(widget.curves.map(({color}) => color)).size).toBe(10);
            expect(widget.selectedCurve).toMatchObject({method: LightCurveMethod.Statistics, regionId: 1});
            widget.removeCurve(widget.selectedCurve);
            expect([widget.curves.length, widget.curves.includes(widget.selectedCurve)]).toEqual([9, true]);
            expect(new LightCurve(1, "auto-blue").regionId).toBe(RegionId.ACTIVE);
        });
    });
});
