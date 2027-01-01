import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {type AppStore, LogStore} from "stores";

import {NoticeLog} from "./NoticeLog";
import {ScriptingError, type ScriptingJob} from "./ScriptingJob";

/** How long the sign stays after the last request, in ms. CARTA cannot see whether a script is still open. */
const SHOWN_MS = 10 * 60 * 1000;
/** How long a script counts as working after a request, in ms. The sign then does not blink between two requests. */
const WORKING_MS = 3000;
const MAX_ACTIONS = 5;
const MAX_NAME_LENGTH = 40;
const MAX_LOGGED_LENGTH = 200;
const LOG_TAG = "script";

/** The requests that wait, or that only ask for the state of a job. */
const WAITING_ACTIONS = /^(getChanges|waitForDrawn|getJob|cancelJob|deleteJob|alerts)$/;
/** The requests that an export or a job sends beside its real one. */
const INTERNAL_ACTIONS = /^(cancelJob|deleteJob|introduce|setAlertsShown|setImageRatio|setIsExportingImage|setImageViewDimensions|saveStartingDirectory|setStartingDirectory)$/;

/** What the user reads about a request, by the start of the name of its action. The first that fits is used. */
const ACTION_TEXTS: readonly [RegExp, string][] = [
    [/^(open|append)(Concat)?File|^start(OpenImage|HipsImage)/, "Opened an image"],
    [/^closeFile|^removeColorBlending/, "Closed an image"],
    [/^(setActiveImage|makeActive$)/, "Switched to another image"],
    [/^setChannelMap/, "Changed the channel map"],
    [/^setChannel$/, "Changed the channel"],
    [/^setStokes$/, "Changed the polarization"],
    [/^(setZoom|zoomToSize|fitZoom|setCenter$|focusCenter|setAxisZoom)/, "Moved or zoomed the view"],
    [/^setCursorPosition/, "Moved the cursor"],
    // Setting a color map also sets whether it is inverted.
    [/^setInverted|^setColor[Mm]ap|^applyColormapSet/, "Changed a color map"],
    [/^(setRasterScaling$|setClip|setPercentileRank|setCustomScale|setAlpha|setBias|setContrast|resetBias|resetContrast)/, "Changed how an image is rendered"],
    [/Matching|(set|clear|make)(Spatial|Spectral|RasterScaling)Reference/, "Matched images"],
    [/^setSpectral|^setOffsetCoordinates|^setWcsOverlay|^restoreDefaults/, "Changed the coordinates or the axes"],
    [/^setMask/, "Changed the mask of an image"],
    [/^setScaleBar|^setBeam/, "Changed the scale bar or the beam"],
    [/^add(Region|Ellipses|(Ann)?Annulus)/, "Added a region"],
    [/^importRegion/, "Imported regions"],
    [/^exportRegions/, "Exported regions"],
    [/^(deleteRegion|clearRegions)/, "Deleted regions"],
    [/^selectRegions/, "Selected regions"],
    [/^(changeRegion|setControlPoint|setRegionStyle|setRegionRotation|setRotation$|setAnnulusAxes|setAnnulusGeometry|setInnerSize|setName|setText|setLocked|measureText|setSize|setPosition)/, "Changed a region"],
    [/^startMoments/, "Made moment images"],
    [/^startPv/, "Made a PV image"],
    [/^startImageFitting/, "Fitted an image"],
    [/^(startContours|setContourConfiguration)/, "Drew contours"],
    [/^clearContours/, "Removed contours"],
    [/^(startVectorOverlay|setVectorOverlayConfiguration)/, "Drew a vector overlay"],
    [/^clearVectorOverlay/, "Removed a vector overlay"],
    [/^(startLoadCatalog|startQueryCatalog|addCatalogTable)/, "Loaded a catalog"],
    [/^(startCatalogOverlay|setCatalogStyle)/, "Drew a catalog"],
    [/^selectCatalogRows/, "Selected rows of a catalog"],
    [/^(showCatalogTable|showCatalogPlot|showSpectralProfile|showPhotometry|showLightCurve)/, "Opened a widget"],
    [/^saveCatalog/, "Saved a catalog"],
    [/^removeCatalog/, "Closed a catalog"],
    [/^(createColorBlending|addSelectedFrame|setSelectedFrame|deleteSelectedFrame)/, "Changed a color blending"],
    [/^startSaveFile/, "Saved an image"],
    [/^saveWorkspace/, "Saved a workspace"],
    [/^shareWorkspace/, "Shared a workspace"],
    [/^deleteWorkspace/, "Deleted a workspace"],
    [/^start(Load|Import)Workspace/, "Opened a workspace"],
    [/^startAnimation/, "Started an animation"],
    [/^stopAnimation/, "Stopped an animation"],
    [/^showWidget/, "Opened a widget"],
    [/^(dockWidget|moveWidget)/, "Moved a widget"],
    [/^closeWidget/, "Closed a widget"],
    [/^(applyLayout|saveLayout|deleteLayout)/, "Changed the layout"],
    [/^(setPreference|resetPreferences)/, "Changed the preferences"],
    [/^removeAdded/, "Removed what scripts added"],
    [/^startCode/, "Ran JavaScript"]
];
const OTHER_TEXT = "Changed a setting";

/** One line of the list of actions: requests of the same kind that came one after the other. */
export interface ScriptAction {
    text: string;
    time: Date;
    count: number;
}

export function textOfAction(name: string): string {
    return ACTION_TEXTS.find(([pattern]) => pattern.test(name))?.[1] ?? OTHER_TEXT;
}

/** What the user sees of the scripts that use the session, and the stop. */
export class ScriptConnection {
    /** The name that a script gave itself. */
    @observable name = "";
    /** The last actions that changed something, the newest first. */
    @observable.shallow actions: ScriptAction[] = [];
    @observable isStopped = false;
    @observable private isRecent = false;
    @observable private hasRequest = false;
    private workingTimer: ReturnType<typeof setTimeout> | undefined;
    private shownTimer: ReturnType<typeof setTimeout> | undefined;
    private isRefusalLogged = false;
    private stopper = new AbortController();

    constructor(
        private readonly appStore: AppStore,
        private readonly jobs: () => ScriptingJob[]
    ) {
        makeObservable(this);
    }

    @computed get isShown(): boolean {
        return this.isRecent || this.isStopped;
    }

    @computed get isWorking(): boolean {
        return !this.isStopped && (this.hasRequest || this.jobs().some(job => job.isRunning));
    }

    /** Is aborted when the user stops the scripts, for a request that waits. */
    get stopSignal(): AbortSignal {
        return this.stopper.signal;
    }

    @action introduce(name: string) {
        this.name = name.trim().slice(0, MAX_NAME_LENGTH);
    }

    /** Notes a request. `isReading` is for one that changes nothing. */
    @action noteRequest(name: string, target: string, parameters: string, isReading: boolean) {
        this.isRecent = true;
        clearTimeout(this.shownTimer);
        this.shownTimer = setTimeout(
            action(() => (this.isRecent = false)),
            SHOWN_MS
        );
        if (!WAITING_ACTIONS.test(name)) {
            this.hasRequest = true;
            clearTimeout(this.workingTimer);
            this.workingTimer = setTimeout(
                action(() => (this.hasRequest = false)),
                WORKING_MS
            );
        }
        if (isReading || INTERNAL_ACTIONS.test(name)) {
            return;
        }
        const text = textOfAction(name);
        const [last, ...others] = this.actions;
        const isRepeated = last?.text === text;
        this.actions = [{text, time: new Date(), count: isRepeated ? last.count + 1 : 1}, ...(isRepeated ? others : this.actions)].slice(0, MAX_ACTIONS);
        const call = `${target ? `${target}.` : ""}${name}(${parameters.replace(/^\[|\]$/g, "")})`;
        LogStore.Instance.addInfo(`Script: ${call.length > MAX_LOGGED_LENGTH ? `${call.slice(0, MAX_LOGGED_LENGTH)}…` : call}`, [LOG_TAG]);
    }

    /** Notes that a request was refused after a stop. Only the first one goes to the log. */
    noteRefusal() {
        if (!this.isRefusalLogged) {
            this.isRefusalLogged = true;
            LogStore.Instance.addWarning("A script sent a request after it was stopped. It and the following ones are refused.", [LOG_TAG]);
        }
    }

    /** Ends the jobs of scripts, also an animation, and refuses the requests from now on. */
    @action stop() {
        if (this.isStopped) {
            return;
        }
        this.isStopped = true;
        this.isRefusalLogged = false;
        this.jobs().forEach(job => job.isRunning && job.cancel());
        this.stopper.abort(new ScriptingError("stopped_by_user", "The user stopped scripts in CARTA"));
        NoticeLog.Instance.endHidingFor();
        LogStore.Instance.addInfo("Scripts were stopped by the user", [LOG_TAG]);
    }

    @action allow() {
        this.isStopped = false;
        this.stopper = new AbortController();
        this.isRecent = false;
        this.hasRequest = false;
        LogStore.Instance.addInfo("Scripts were allowed again by the user", [LOG_TAG]);
    }

    /** Whether the backend takes requests of scripts. */
    get isPossible(): boolean {
        return this.appStore.backendService.serverHasFeature(CARTA.ServerFeatureFlags.SCRIPTING);
    }
}
