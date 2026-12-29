import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {AppStore} from "stores";
import {AxisPlaces} from "stores/Frame";

import {axisIndicesOf, axisRangeSettingsOf, axisRangesOf, getAxisValues, getFileAxes, getImageAxes, openImageWithAxes, setAxisIndex} from "./ImageAxes";

const {AXIS_LONGITUDE, AXIS_LATITUDE, AXIS_SPECTRAL, AXIS_STOKES, AXIS_TIME, AXIS_LINEAR, AXIS_OTHER} = CARTA.AxisKind;

const RA = {kind: AXIS_LONGITUDE, type: "RA---TAN", unit: "deg", length: 64};
const DEC = {kind: AXIS_LATITUDE, type: "DEC--TAN", unit: "deg", length: 48};
const FREQ = {kind: AXIS_SPECTRAL, type: "FREQ", unit: "Hz", length: 16, referencePixel: 0, referenceValue: 1e9, increment: 1e6};
const STOKES = {kind: AXIS_STOKES, type: "STOKES", unit: "", length: 4};
const TIME = {kind: AXIS_TIME, type: "TIME", unit: "s", length: 3, values: [0, 60, 200], zeroMjd: 61353};

async function reasonOf(run: () => unknown) {
    try {
        await run();
    } catch (error) {
        const {reason, parameter, message} = error as {reason: string; parameter?: string; message: string};
        return [reason, parameter, message];
    }
    return undefined;
}

describe("the axes of an image for scripts", () => {
    let description: CARTA.ImageDescription.$Properties;
    let frame: any;
    let appStore: any;

    beforeEach(() => {
        description = {axes: [RA, DEC, FREQ, STOKES, TIME], selectedAxes: {x: 0, y: 1, channel: 2, stokes: 3}};
        frame = {
            frameInfo: {fileId: 3, fileInfoExtended: {stokes: 4, description}},
            requiredChannel: 5,
            requiredStokes: 1,
            axisPlaces: new AxisPlaces(() => description)
        };
        const opened = {frameInfo: {fileId: 9}};
        appStore = {
            frames: [frame],
            isLoadingWorkspace: false,
            isImageAvailable: () => true,
            setAxisPositions: rs.fn((_frame: unknown, positions: ReadonlyMap<number, number>) => frame.axisPlaces.move(positions, {isAvailable: () => true, send: async () => ({}), show: () => undefined})),
            backendService: {getFileInfo: rs.fn(async () => ({fileInfoExtended: {"0": {description}, "1": {description: {axes: [RA, DEC], selectedAxes: {x: 0, y: 1}}}}}))},
            openFile: rs.fn(async () => opened),
            appendFile: rs.fn(async () => opened)
        };
        // The names are those of the store.
        const names: Record<keyof typeof appStore, unknown> = appStore;
        expect(Object.keys(names).every(name => name in AppStore.Instance || name === "backendService")).toBe(true);
    });

    test("have names, uses and places", async () => {
        expect(getImageAxes(appStore, 3)).toEqual([
            {name: "ra", fileName: "RA---TAN", length: 64, unit: "deg", role: "x", index: null},
            {name: "dec", fileName: "DEC--TAN", length: 48, unit: "deg", role: "y", index: null},
            {name: "frequency", fileName: "FREQ", length: 16, unit: "Hz", role: "channel", index: 5},
            {name: "polarization", fileName: "STOKES", length: 4, unit: null, role: "polarization", index: 1},
            {name: "time", fileName: "TIME", length: 3, unit: "s", role: null, index: 0}
        ]);
        // A computed polarization is not on the axis.
        frame.requiredStokes = 14;
        expect(getImageAxes(appStore, 3)[3].index).toBeNull();
        expect((await getFileAxes(appStore, "data", "cube.fits", "")).map(({index}) => index)).toEqual([null, null, 0, 0, 0]);
        expect(await getFileAxes(appStore, "data", "cube.fits", "1")).toHaveLength(2);
    });

    test.each([
        [{kind: AXIS_LONGITUDE, type: "GLON-CAR"}, "glon"],
        [{kind: AXIS_LATITUDE, type: "GLAT-CAR"}, "glat"],
        [{kind: AXIS_LONGITUDE, type: "l"}, "ra"],
        [{kind: AXIS_LATITUDE, type: "m"}, "dec"],
        [{kind: AXIS_SPECTRAL, type: "VRAD"}, "velocity"],
        [{kind: AXIS_SPECTRAL, type: "VELO-LSR"}, "velocity"],
        [{kind: AXIS_SPECTRAL, type: "WAVE-LOG"}, "wavelength"],
        [{kind: AXIS_SPECTRAL, type: "FREQ-LSR"}, "frequency"],
        [{kind: AXIS_SPECTRAL, type: ""}, "spectral"],
        [{kind: AXIS_LINEAR, type: "ENERGY"}, "energy"],
        [{kind: AXIS_OTHER, type: "ENER"}, "energy"],
        [{kind: AXIS_OTHER, type: " Antenna "}, "antenna"],
        [{kind: AXIS_OTHER, type: ""}, "axis 1"]
    ])("%j has the name %s", (axis, name) => {
        description.axes = [axis, {...axis}];
        const names = getImageAxes(appStore, 3).map(state => state.name);
        expect(names).toEqual([name, name === "axis 1" ? "axis 2" : `${name} 2`]);
    });

    test("go to another place, by the name or the type in the file", async () => {
        expect(await setAxisIndex(appStore, 3, "time", 2)).toBe(2);
        expect(getImageAxes(appStore, 3)[4].index).toBe(2);
        expect(axisIndicesOf(frame)).toEqual({time: 2});
        expect(await setAxisIndex(appStore, 3, "TIME", 1)).toBe(1);
    });

    test("have nothing to send for an axis with one place", async () => {
        description.axes = [RA, DEC, FREQ, STOKES, {...TIME, length: 1}];
        frame.axisPlaces = new AxisPlaces(() => description);
        expect(await setAxisIndex(appStore, 3, "time", 0)).toBe(0);
        expect(appStore.setAxisPositions).not.toHaveBeenCalled();
        expect(axisIndicesOf(frame)).toEqual({});
    });

    test.each([
        ["time", 3, "index", "from 0 to 2"],
        ["time", 0.5, "index", "from 0 to 2"],
        ["tim", 0, "axis", "The axes are: ra, dec, frequency, polarization, time"],
        ["ra", 0, "axis", "shows it"],
        ["spectral", 0, "axis", "The index on the axis frequency cannot be chosen, because the image uses it for the channels"],
        ["STOKES", 0, "axis", "uses it for the polarizations"]
    ])("refuse %s at %s", async (name, index, parameter, message) => {
        const refused = await reasonOf(() => setAxisIndex(appStore, 3, name, index));
        expect(refused).toEqual(["invalid_settings", parameter, expect.stringContaining(message)]);
        expect(appStore.setAxisPositions).not.toHaveBeenCalled();
    });

    test("refuse another place without a connection, and while a workspace loads", async () => {
        appStore.isImageAvailable = () => false;
        expect((await reasonOf(() => setAxisIndex(appStore, 3, "time", 1)))?.[0]).toBe("connection_lost");
        appStore.isLoadingWorkspace = true;
        expect((await reasonOf(() => setAxisIndex(appStore, 3, "time", 1)))?.[0]).toBe("workspace_loading");
        expect((await reasonOf(() => getImageAxes(appStore, 4)))?.[0]).toBe("image_not_open");
    });

    test("have values", async () => {
        expect(getAxisValues(appStore, 3, "time")).toEqual({unit: "s", values: [0, 60, 200], zeroMjd: 61353});
        expect(getAxisValues(appStore, 3, "spectral")).toMatchObject({unit: "Hz", values: expect.arrayContaining([1e9, 1.015e9]), zeroMjd: null});
        description.axes = [RA, DEC, FREQ, STOKES, {kind: AXIS_LINEAR, type: "BEAM", length: 2}];
        expect(getAxisValues(appStore, 3, "beam")).toEqual({unit: null, values: [null, null], zeroMjd: null});
        expect((await reasonOf(() => getAxisValues(appStore, 3, "ra")))?.[1]).toBe("axis");
        expect((await reasonOf(() => getAxisValues(appStore, 3, "polarization")))?.[1]).toBe("axis");
    });

    test.each([
        [
            "frequency and time",
            {axes: {x: "frequency", y: "time"}, axisIndices: {ra: 10, dec: 12}},
            {
                x: 2,
                y: 4,
                channel: undefined,
                stokes: 3,
                positions: [
                    {axis: 0, index: 10},
                    {axis: 1, index: 12}
                ]
            }
        ],
        ["time as the channels", {axes: {channel: "time"}, axisIndices: {spectral: 4}}, {x: 0, y: 1, channel: 4, stokes: 3, positions: [{axis: 2, index: 4}]}],
        ["no channels", {axes: {channel: null}}, {x: 0, y: 1, channel: undefined, stokes: 3, positions: []}],
        ["another time", {axisIndices: {time: 2}}, {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 4, index: 2}]}]
    ])("can be chosen for a new image: %s", async (_name, settings, selection) => {
        expect(await openImageWithAxes(appStore, "data", "cube.fits", "", settings)).toEqual({fileId: 9});
        expect(appStore.openFile).toHaveBeenCalledWith("data", "cube.fits", "", false, false, selection);
        await openImageWithAxes(appStore, "data", "cube.fits", "", {...settings, append: true, makeActive: false, updateDirectory: true});
        expect(appStore.appendFile).toHaveBeenCalledWith("data", "cube.fits", "", false, false, true, selection);
    });

    test.each([
        [{axes: {x: "nothing"}}, "settings.axes.x"],
        [{axes: {z: "time"}}, "settings.axes.z"],
        [{axes: {x: "time", y: "TIME"}}, "settings.axes.y"],
        [{axes: {x: "dec"}}, "settings.axes.y"],
        [{axes: {polarization: "time"}}, "settings.axes.polarization"],
        [{axisIndices: {frequency: 1}}, "settings.axisIndices.frequency"],
        [{axisIndices: {time: 3}}, "settings.axisIndices.time"],
        [{axisIndices: [1]}, "settings.axisIndices"]
    ])("that cannot be chosen, %j, leave the open images", async (settings, parameter) => {
        expect(await reasonOf(() => openImageWithAxes(appStore, "data", "cube.fits", "", settings as never))).toEqual(["invalid_settings", parameter, expect.any(String)]);
        expect(appStore.openFile).not.toHaveBeenCalled();
    });

    test("can be saved in part", async () => {
        await setAxisIndex(appStore, 3, "time", 1);
        const full = axisRangesOf(frame, {time: [0, 2, 2]});
        expect(full).toEqual([{axis: 4, bounds: {min: 0, max: 2}, stride: 2}]);
        expect(axisRangeSettingsOf(frame, full)).toEqual({time: [0, 2, 2]});
        expect(axisRangesOf(frame, {time: "current"})).toEqual([{axis: 4, bounds: {min: 1, max: 1}, stride: 1}]);
        expect([axisRangesOf(frame, undefined), axisRangesOf(frame, {})]).toEqual([[], []]);
    });

    test.each([[{time: [0, 3]}], [{time: [2, 1]}], [{time: [0]}], [{time: [0, 1, 0]}], [{time: [0, 1, 1, 1]}], [{time: "all"}], [{time: 1}], [{frequency: [0, 1]}], [{time: [0, 1], TIME: [0, 1]}]])("refuse to save %j", async ranges => {
        expect((await reasonOf(() => axisRangesOf(frame, ranges)))?.[0]).toBe("invalid_settings");
    });
});
