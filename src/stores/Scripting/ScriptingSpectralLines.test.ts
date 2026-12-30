import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {Polarizations, SpectralType, SpectralUnit} from "enums";
import {AppStore, PreferenceStore, ScriptingStore, SpectralProfileWidgetStore} from "stores";
import {SPEED_OF_LIGHT_KMS} from "utilities/cosmology/cosmology";

const WIDGET_ID = "spectral-profiler-0";

/** A Spectral Profiler of an image whose axis runs from 100 to 110. The unit of the axis is MHz unless `convert` changes it. */
function createSession({spectralType = SpectralType.FREQ, convert = (value: number): number | undefined => value, hasProfile = true} = {}) {
    const intensityConfig = {nativeIntensityUnit: "Jy/beam"};
    const frame = {
        channelInfo: {},
        channelSecondaryValues: [],
        channelValues: [100, 110],
        filename: "test.fits",
        frameInfo: {fileId: 7},
        getIntensityConfig: () => intensityConfig,
        getRegion: () => undefined,
        hasStokes: false,
        headerUnit: "Jy/beam",
        intensityConfig,
        intensityUnit: "Jy/beam",
        isCoordChannel: spectralType === SpectralType.CHANNEL,
        isCoordVelocity: spectralType === SpectralType.VRAD,
        isSpectralChannel: true,
        regionSet: {focusedRegion: undefined, regions: []},
        requiredPolarization: Polarizations.I,
        requiredUnit: "Jy/beam",
        spectralType,
        spectralUnit: SpectralUnit.MHZ,
        spectralAxis: {type: {code: spectralType, unit: SpectralUnit.MHZ}},
        convertFreqMHzToSettingWCS: convert
    };
    const spectralProfile = {getProfile: () => (hasProfile ? {progress: 1, values: new Float32Array([4, 8])} : undefined)};
    const spectralProfileWidgets = new Map<string, SpectralProfileWidgetStore>();
    const state = observable({isLoadingWorkspace: false});
    const appStore = {
        activeFrame: frame,
        preferenceStore: PreferenceStore.Instance,
        frameNames: [],
        frames: [frame],
        getFrame: () => frame,
        getFrameName: () => "test.fits",
        spatialAndSpectalMatchedFileIds: [],
        spectralProfiles: new Map([[7, new Map([[0, spectralProfile]])]]),
        widgetsStore: {spectralProfileWidgets, getSpectralWidgetStoreByID: (id: string) => spectralProfileWidgets.get(id)},
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        }
    };
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
    const widgetStore = new SpectralProfileWidgetStore();
    spectralProfileWidgets.set(WIDGET_ID, widgetStore);
    return {store: new ScriptingStore(appStore as unknown as AppStore), widgetStore, state};
}

describe("scripting spectral lines", () => {
    let session: ReturnType<typeof createSession>;

    beforeEach(() => {
        session = createSession();
    });

    afterEach(() => {
        session.widgetStore.dispose();
        rs.restoreAllMocks();
    });

    test("label the lines and count those in the range of the plot", () => {
        const {store, widgetStore} = session;
        const lines = [
            {label: "A", restFrequency: 100},
            {label: "B", restFrequency: 105},
            {label: "C", restFrequency: 111}
        ];
        expect(store.showSpectralLines(WIDGET_ID, lines)).toEqual({shown: 2, outOfRange: 1});
        expect(widgetStore.visibleSpectralLines).toEqual([
            {species: "A", value: 100, qn: ""},
            {species: "B", value: 105, qn: ""}
        ]);
        runInAction(() => widgetStore.setXBounds(104, 106));
        expect(store.showSpectralLines(WIDGET_ID, lines)).toEqual({shown: 1, outOfRange: 2});
    });

    test("shift the lines by the velocity or the redshift of the source", () => {
        const {store, widgetStore} = session;
        const shownValue = () => widgetStore.transformedSpectralLines[0].value;
        store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 210}], {redshift: 1});
        expect(shownValue()).toBeCloseTo(105, 10);
        // The radio convention: v = c (1 - f / f0)
        store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 210}], {velocity: SPEED_OF_LIGHT_KMS / 2});
        expect(shownValue()).toBeCloseTo(105, 10);
    });

    test("replace the lines that are there, or keep them", () => {
        const {store, widgetStore} = session;
        const names = () => widgetStore.transformedSpectralLines.map(({species}) => species);
        store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 101}]);
        store.showSpectralLines(WIDGET_ID, [{label: "B", restFrequency: 102}]);
        expect(names()).toEqual(["B"]);
        expect(store.showSpectralLines(WIDGET_ID, [{label: "C", restFrequency: 103}], {keep: true})).toEqual({shown: 1, outOfRange: 0});
        expect(names()).toEqual(["B", "C"]);
        store.clearSpectralLines(WIDGET_ID);
        expect(names()).toEqual([]);
    });

    test("take the lines as they are when the axis shows the rest frame", () => {
        const {store, widgetStore} = session;
        widgetStore.setRestFrameRedshift(1);
        widgetStore.setXAxisRestFrameEnabled(true);
        // The axis now runs from 200 to 220.
        expect(store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 210}])).toEqual({shown: 1, outOfRange: 0});
        expect(widgetStore.transformedSpectralLines[0].value).toBe(210);
        expect(() => store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 210}], {redshift: 1})).toThrow("already shows the rest frame");
    });

    test("refuse settings that are not valid, and change nothing", () => {
        const {store, widgetStore, state} = session;
        const line = {label: "A", restFrequency: 105};
        store.showSpectralLines(WIDGET_ID, [line]);
        const refused: [unknown, unknown, string][] = [
            [[], undefined, "Give the lines as a list"],
            [line, undefined, "Give the lines as a list"],
            [[{restFrequency: 105}], undefined, "Give each line a label"],
            [[{label: "A", restFrequency: "105"}], undefined, "Give each line a label"],
            [[{label: "A", restFrequency: 0}], undefined, "larger than 0"],
            [[line], {velocity: 1, redshift: 1}, "not both"],
            [[line], {velocity: SPEED_OF_LIGHT_KMS}, "velocity must be"],
            [[line], {redshift: -1}, "redshift must be"]
        ];
        for (const [lines, options, message] of refused) {
            expect(() => store.showSpectralLines(WIDGET_ID, lines as never, options as never)).toThrow(message);
        }
        expect(() => store.showSpectralLines("other", [line])).toThrow(`[unknown_widget] There is no Spectral Profiler with the ID other. The open ones are: ${WIDGET_ID}`);
        expect(() => store.clearSpectralLines("other")).toThrow("[unknown_widget]");
        runInAction(() => (state.isLoadingWorkspace = true));
        expect(() => store.showSpectralLines(WIDGET_ID, [line])).toThrow("[workspace_loading]");
        expect(widgetStore.transformedSpectralLines).toEqual([{species: "A", value: 105, qn: ""}]);
    });

    test.each<[string, Parameters<typeof createSession>[0]]>([
        ["its axis shows channels", {spectralType: SpectralType.CHANNEL}],
        ["shows no profile yet", {hasProfile: false}],
        ["cannot convert frequencies", {convert: () => undefined}]
    ])("say why no line can be shown: %s", (reason, options) => {
        session.widgetStore.dispose();
        session = createSession(options);
        expect(() => session.store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 105}])).toThrow(reason);
        expect(() => session.store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 105}])).toThrow("[lines_not_shown]");
    });

    test("say that velocities of several images are not aligned", () => {
        session.widgetStore.dispose();
        session = createSession({spectralType: SpectralType.VRAD});
        const {store, widgetStore} = session;
        const {profileSelectionStore} = widgetStore;
        Object.assign(widgetStore, {profileSelectionStore: {isShowingProfilesOfMultiImages: true}});
        expect(() => store.showSpectralLines(WIDGET_ID, [{label: "A", restFrequency: 105}])).toThrow("the profiles are from several images");
        Object.assign(widgetStore, {profileSelectionStore});
    });
});
