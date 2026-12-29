import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {FittingContinuum, FittingFunction} from "enums";
import {type WorkspaceIdReader, type WorkspaceSpectralFitting} from "models";
import {type AppStore, type SpectralProfileWidgetStore} from "stores";

import {isAnalysisRegion, openFrameOf} from "./AnalysisJobs";
import {type ProfileFitComponentSettings} from "./ProfileTools";
import {ScriptingError} from "./ScriptingJob";
import {closeWidget, type ScriptingWidget, showWidget} from "./WidgetTools";

/** A value of a fit and its error. A value that the fit could not compute is null. */
type Value = number | null;

/** A fit to show, as `fitProfile` returns it. */
export interface ShownProfileFit {
    function: string;
    continuum: {order: string; yIntercept: Value; yInterceptError: Value; slope: Value; slopeError: Value};
    components: {center: Value; centerError: Value; amplitude: Value; amplitudeError: Value; fwhm: Value; fwhmError: Value; integral: Value; integralError: Value}[];
    /** The initial values of the components, which the settings of the widget show */
    initialComponents: ProfileFitComponentSettings[];
    log: string;
}

export interface ShowSpectralProfileSettings {
    /** The statistic, such as "Mean". The default is the mean. */
    statistic?: string;
    /** The Stokes parameter, such as "I". The default is the one that the image shows. */
    stokes?: string | null;
    /** The part of the x axis to show. The default is all of it. */
    range?: [number, number];
    /** The units of the profile that the script has. The widget must show the same units when it shows a fit. */
    xUnit?: string;
    xType?: string | null;
    xSystem?: string | null;
    yUnit?: string;
    fit?: ShownProfileFit;
    /** Opens the widget above the layout, where it can cover the image. By default it is beside the image. */
    isFloating?: boolean;
}

const WIDGET_TYPE = "spectral-profiler";

const FUNCTIONS: Record<string, FittingFunction> = {gaussian: FittingFunction.GAUSSIAN, lorentzian: FittingFunction.LORENTZIAN};
const ORDERS: Record<string, FittingContinuum> = {none: FittingContinuum.NONE, constant: FittingContinuum.ZEROTH_ORDER, linear: FittingContinuum.FIRST_ORDER};

/** Returns the fit in the form that a workspace saves, so that the widget shows it as after a restore. */
function savedFitOf(fit: ShownProfileFit): WorkspaceSpectralFitting {
    const isValid =
        fit &&
        typeof fit === "object" &&
        Object.hasOwn(FUNCTIONS, fit.function) &&
        Object.hasOwn(ORDERS, fit.continuum?.order) &&
        Array.isArray(fit.components) &&
        fit.components.length > 0 &&
        fit.initialComponents?.length === fit.components.length;
    if (!isValid) {
        throw new ScriptingError("invalid_settings", "Give the fit as fitProfile returns it", "settings.fit");
    }
    const {continuum} = fit;
    return {
        function: FUNCTIONS[fit.function],
        continuum: ORDERS[continuum.order],
        yIntercept: continuum.yIntercept ?? 0,
        slope: continuum.slope ?? 0,
        yInterceptLocked: false,
        slopeLocked: false,
        components: fit.initialComponents.map(component => ({
            center: component.center,
            amp: component.amplitude,
            fwhm: component.fwhm,
            centerLocked: component.fixedCenter === true,
            ampLocked: component.fixedAmplitude === true,
            fwhmLocked: component.fixedFwhm === true
        })),
        autoDetectWithContinuum: false,
        autoDetectWithFitting: false,
        residualVisible: true,
        xUnit: "",
        yUnit: "",
        result: {
            yIntercept: continuum.yIntercept,
            yInterceptError: continuum.yInterceptError,
            slope: continuum.slope,
            slopeError: continuum.slopeError,
            components: fit.components.map(component => ({
                center: component.center,
                centerError: component.centerError,
                amp: component.amplitude,
                ampError: component.amplitudeError,
                fwhm: component.fwhm,
                fwhmError: component.fwhmError,
                integral: component.integral,
                integralError: component.integralError
            })),
            log: typeof fit.log === "string" ? fit.log : ""
        }
    };
}

/**
 * Opens a new spectral profiler that shows the profile of a region, and with `settings.fit` also a fit of it.
 *
 * @throws A `ScriptingError` when the widget cannot show the profile. Then no widget stays open.
 */
export function showSpectralProfile(appStore: AppStore, fileId: number, regionId: number, settings: ShowSpectralProfileSettings = {}): ScriptingWidget {
    const frame = openFrameOf(appStore, fileId);
    if (frame.numChannels <= 1) {
        throw new ScriptingError("not_a_cube", `Image ${fileId} has one channel, so it has no spectral profile`);
    }
    const region = frame.getRegion(regionId);
    if (!region || !(isAnalysisRegion(region) || region.regionType === CARTA.RegionType.POINT)) {
        throw new ScriptingError("unknown_region", `Image ${fileId} has no point or closed region with the ID ${regionId}. The spectral profiler shows no profile of a whole image`, "regionId");
    }
    const statsType = CARTA.StatsType[(settings.statistic ?? "Mean") as keyof typeof CARTA.StatsType] as CARTA.StatsType | undefined;
    const {range} = settings;
    if (range !== undefined && !(Array.isArray(range) && range.length === 2 && range.every(Number.isFinite) && range[0] < range[1])) {
        throw new ScriptingError("invalid_settings", "Give the range as [min, max]", "settings.range");
    }
    const fit = settings.fit && savedFitOf(settings.fit);
    if (
        fit &&
        (settings.xUnit !== (frame.spectralUnitStr ?? "") ||
            (settings.xType ?? null) !== (frame.spectralType ?? frame.spectralAxis?.type?.code ?? null) ||
            (settings.xSystem ?? null) !== (frame.spectralSystem ?? frame.spectralAxis?.specsys ?? null))
    ) {
        throw new ScriptingError("invalid_settings", `Image ${fileId} now shows another spectral coordinate than the one of the profile, so the fit does not belong to it. Get the profile again and fit it`, "settings.xUnit");
    }

    const widget = showWidget(appStore, WIDGET_TYPE, {isNew: true, isFloating: settings.isFloating});
    const store = appStore.widgetsStore.spectralProfileWidgets.get(widget.id);
    try {
        if (!store) {
            throw new ScriptingError("request_failed", "The spectral profiler did not open");
        }
        showIn(store, fileId, regionId, statsType, settings);
        if (fit) {
            if (settings.yUnit !== store.yUnit) {
                throw new ScriptingError("invalid_settings", `The profile is in "${settings.yUnit}", but the spectral profiler shows it in "${store.yUnit}"`, "settings.yUnit");
            }
            store.fittingStore.applyWorkspaceConfig(fit, true);
        }
    } catch (err) {
        closeWidget(appStore, widget.id);
        throw err;
    }
    return widget;
}

/** Points a new widget at the profile, as a restore of a workspace does. */
function showIn(store: SpectralProfileWidgetStore, fileId: number, regionId: number, statsType: CARTA.StatsType | undefined, {statistic, stokes, range}: ShowSpectralProfileSettings) {
    const ids: WorkspaceIdReader = {fileIdOf: id => id, regionIdOf: (_, id) => id, wasActiveImageRestored: () => true};
    const coordinate = stokes ? `${stokes}z` : "z";
    const config = {type: WIDGET_TYPE, imageId: fileId, regions: [{imageId: fileId, regionId}], regionIds: [regionId], statsTypes: statsType === undefined ? [] : [statsType], coordinates: [coordinate]};
    runInAction(() => {
        store.applyWorkspaceBinding(config as never, ids);
        store.applyWorkspaceConfig(config as never, ids);
    });
    const {selectedStatsTypes, selectedCoordinates} = store.profileSelectionStore;
    if (statsType === undefined || selectedStatsTypes[0] !== statsType) {
        throw new ScriptingError("invalid_settings", `The spectral profiler does not offer the statistic ${statistic}. The user can add more statistics in the preferences`, "settings.statistic");
    }
    if (selectedCoordinates[0] !== coordinate) {
        throw new ScriptingError("invalid_settings", `The spectral profiler does not offer the polarization ${stokes} of this image`, "settings.stokes");
    }
    if (range) {
        store.setXBounds(range[0], range[1]);
    }
}
