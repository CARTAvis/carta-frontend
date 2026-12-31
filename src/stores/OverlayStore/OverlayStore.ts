import * as AST from "ast_wrapper";
import {action, autorun, computed, makeObservable, observable, reaction} from "mobx";

import {AstColorsIndex, LabelType, NumberFormatType, PreferenceKeys, SystemType} from "enums";
import {type Persisted, type WorkspaceWcsOverlayText} from "models";
import {AlertStore, AppStore, PreferenceStore, type PvGeneratorWidgetStore} from "stores";
import {type FrameStore, type OverlayBeamStore, type OverlayScaleBarStore, WCS_PRECISION} from "stores/Frame";
import {ASTSettingsString, clamp, getColorForTheme, getDefaultWcsFormats, isSkySystem, setAstStringSystem, setAstSystem, toFixed} from "utilities";
import {isValidSetting, type SettingRule} from "utilities/settings/settingRules";

import {OVERLAY_SETTING_RULES} from "./overlaySettingRules";

const AST_DEFAULT_COLOR = "auto-blue";
/** The sections that the toolbar button hides and shows together. */
const TOGGLED_SECTIONS = ["title", "labels", "numbers"] as const;

function isBoolean(value: unknown): value is boolean {
    return typeof value === "boolean";
}

function isText(value: unknown): value is string {
    return typeof value === "string";
}

function isOneOf<T>(values: readonly T[]) {
    return (value: unknown): value is T => values.includes(value as T);
}

/** Returns the saved value when it passes the check, or else the fallback. */
function savedOr<T>(value: unknown, isValid: (value: unknown) => value is T, fallback: T): T {
    return isValid(value) ? value : fallback;
}

/** Returns the saved value when the setting can have it, or else the fallback. */
function validOr<T>(value: unknown, rule: SettingRule<T>, fallback: T): T {
    return isValidSetting(rule, value) ? (value as T) : fallback;
}

/** Returns whether the value is an equinox or an epoch that AST gives, such as "2000.0" or "B1950.0". */
function isEquinox(value: unknown): value is string {
    return typeof value === "string" && /^[BJ]?\d{4}(\.\d+)?$/.test(value);
}

/** The equinox and the epoch that AST uses for a system without its own: B1950 for FK4, J2000 for the others. */
function standardEquinoxOf(system: SystemType): string {
    return system === SystemType.FK4 ? "B1950.0" : "J2000.0";
}

/**
 * Returns whether an open image has world coordinates. A PV image or an image with swapped axes does
 * not count, although the overlay can have a system while only such an image is open.
 */
function hasImageWithWcs(): boolean {
    return AppStore.Instance.frames.some(frame => frame?.isValidWcs);
}

function isNumberFormat(value: unknown): value is NumberFormatType {
    return isOneOf(Object.values(NumberFormatType))(value);
}

export interface OverlayGlobalConfig {
    labelType: LabelType;
    /** The color has a preference. A new session starts with the color of the preferences. */
    color: string;
    /** The tolerance of the curves, in percent. */
    tolerance: number;
    system: SystemType;
    /**
     * The system that AUTO shows, with its equinox and epoch. They come from the header of the image
     * that was loaded last. They are left out when no open image has world coordinates.
     */
    defaultSystem?: SystemType;
    defaultEquinox?: string;
    defaultEpoch?: string;
}

export interface OverlayTitleConfig {
    isVisible: boolean;
    /**
     * Whether the toolbar button hid the title, the labels and the numbers. Each of them saves this flag.
     * Then `isVisible` is the visibility that the button shows again.
     */
    isHidden: boolean;
    font: number;
    fontSize: number;
    hasCustomColor: boolean;
    color: string;
}

export interface OverlayGridConfig {
    /** The visibility has a preference. A new session starts with the visibility of the preferences. */
    isVisible: boolean;
    hasCustomColor: boolean;
    color: string;
    width: number;
    hasCustomGap: boolean;
    gapX: number;
    gapY: number;
}

export interface OverlayBorderConfig {
    isVisible: boolean;
    hasCustomColor: boolean;
    color: string;
    width: number;
}

export interface OverlayAxisConfig {
    isVisible: boolean;
    hasCustomColor: boolean;
    color: string;
    width: number;
}

export interface OverlayTickConfig {
    shouldDrawAll: boolean;
    hasCustomDensity: boolean;
    densityX: number;
    densityY: number;
    hasCustomColor: boolean;
    color: string;
    width: number;
    /** The length of the minor ticks, in percent. */
    length: number;
    /** The length of the major ticks, in percent. */
    majorLength: number;
}

export interface OverlayNumberConfig {
    isVisible: boolean;
    isHidden: boolean;
    font: number;
    fontSize: number;
    hasCustomColor: boolean;
    color: string;
    hasCustomFormat: boolean;
    formatX: NumberFormatType;
    formatY: NumberFormatType;
    hasCustomPrecision: boolean;
    precision: number;
}

export interface OverlayLabelConfig {
    /** The visibility has a preference. A new session starts with the visibility of the preferences. */
    isVisible: boolean;
    isHidden: boolean;
    hasCustomColor: boolean;
    color: string;
    font: number;
    fontSize: number;
    hasRaDecReference: boolean;
}

/**
 * The colorbar settings, as the layout copy of a workspace saves them. A new session starts with
 * the preferences for the visibility, the interaction, the width, the position, the tick density
 * and the label visibility.
 */
export interface OverlayColorbarConfig {
    isVisible: boolean;
    isInteractive: boolean;
    width: number;
    offset: number;
    position: "right" | "top" | "bottom";
    hasCustomColor: boolean;
    color: string;
    isBorderVisible: boolean;
    borderWidth: number;
    hasBorderCustomColor: boolean;
    borderColor: string;
    isTickVisible: boolean;
    tickDensity: number;
    tickLen: number;
    tickWidth: number;
    hasTickCustomColor: boolean;
    tickColor: string;
    isNumberVisible: boolean;
    numberRotation: number;
    numberFont: number;
    numberFontSize: number;
    hasNumberCustomPrecision: boolean;
    numberPrecision: number;
    hasNumberCustomColor: boolean;
    numberColor: string;
    isLabelVisible: boolean;
    labelRotation: number;
    labelFont: number;
    labelFontSize: number;
    hasLabelCustomColor: boolean;
    labelColor: string;
    isGradientVisible: boolean;
}

/**
 * How the WCS overlay looks, as the layout copy of a workspace saves it with the image view. A
 * regular layout saves none of these settings. The custom texts and the switches that show them
 * belong to the images. The workspace saves them elsewhere. See {@link WorkspaceWcsOverlayText}.
 */
export interface WcsOverlayConfig {
    isVisible: boolean;
    global: OverlayGlobalConfig;
    title: OverlayTitleConfig;
    grid: OverlayGridConfig;
    border: OverlayBorderConfig;
    axes: OverlayAxisConfig;
    ticks: OverlayTickConfig;
    numbers: OverlayNumberConfig;
    labels: OverlayLabelConfig;
    colorbar: OverlayColorbarConfig;
}

export class Padding {
    left: number;
    right: number;
    top: number;
    bottom: number;
}

export class OverlayGlobalSettings {
    @observable labelType: LabelType = LabelType.Exterior;
    @observable color: string;
    @observable tolerance: number = 2; // percentage
    @observable system: SystemType = SystemType.Auto;
    /** What {@link chooseSystem} goes back to from pixels */
    private systemBeforeImage: SystemType = SystemType.Auto;

    // We need this so that we know what to do if it's set to native
    @observable defaultSystem: SystemType = SystemType.Auto;
    @observable defaultEquinox: string;
    @observable defaultEpoch: string;
    @observable isValidWcs: boolean = false;

    public styleString(frame?: FrameStore) {
        const astString = new ASTSettingsString();
        astString.add("Labelling", this.labelType);
        astString.add("Color", AstColorsIndex.GLOBAL);
        // Convert to a fraction. Do not round it: AST can take minutes to draw the grid of a wide image with a tolerance of 0.
        astString.add("Tol", this.tolerance / 100, this.tolerance >= 0.001);

        const isWcsFrameAndSystem = typeof this.explicitSystem !== "undefined" && this.explicitSystem !== SystemType.Image && frame?.isValidWcs;
        if (isWcsFrameAndSystem) {
            setAstStringSystem(astString, this.explicitSystem, this);
        }

        const labelFrameSet = frame?.isOffsetCoord ? (frame?.wcsInfoOffset ?? frame?.wcsInfo) : frame?.wcsInfo;
        if (!AppStore.Instance.overlaySettings.labels?.hasCustomText && labelFrameSet) {
            // The frame set of these images stays in world coordinates.
            const hasPixelLabels = this.system === SystemType.Image && !frame?.isNormalImage;
            const symbolX = AST.getString(labelFrameSet, "Symbol(1)");
            const symbolY = AST.getString(labelFrameSet, "Symbol(2)");
            const labelX = hasPixelLabels ? "X coordinate" : AST.getString(labelFrameSet, "Label(1)");
            const labelY = hasPixelLabels ? "Y coordinate" : AST.getString(labelFrameSet, "Label(2)");
            const hasUnitX = !hasPixelLabels && AST.getString(labelFrameSet, "Unit(1)") !== "";
            const hasUnitY = !hasPixelLabels && AST.getString(labelFrameSet, "Unit(2)") !== "";

            // The system belongs to all images. An image without world coordinates shows pixels in any system.
            const hasPixelAxes = !frame?.isPVImage && !frame?.isSwappedZ && !frame?.isMixedPlane && (this.explicitSystem === undefined || !frame?.isValidWcs);
            const isSysPixel = hasPixelAxes || this.system === SystemType.Image;
            const system = this.getSystemName(frame);
            const getSystemSuffix = (symbolXY: string, isSysPixel: boolean, hasUnit: boolean) => {
                if (isSysPixel) {
                    return hasUnit ? "" : " (pixel)";
                } else if (!frame?.isMixedPlane && (symbolXY === "RA" || symbolXY === "Dec") && AppStore.Instance.overlaySettings.labels?.hasRaDecReference) {
                    return system ? ` (${system})` : "";
                } else {
                    return "";
                }
            };
            const systemNameX = getSystemSuffix(symbolX, isSysPixel, hasUnitX);
            const systemNameY = getSystemSuffix(symbolY, isSysPixel, hasUnitY);
            astString.add("Label(1)", `"${labelX.replace(/%/g, "%%%%").replace(/"/g, "”")}${systemNameX}"`, labelX !== undefined);
            astString.add("Label(2)", `"${labelY.replace(/%/g, "%%%%").replace(/"/g, "”")}${systemNameY}"`, labelY !== undefined);
        }

        return astString.toString();
    }

    // Get the current manually overridden system or the default saved from file if system is set to native
    @computed get explicitSystem() {
        if (!this.isValidWcs) {
            return undefined;
        }

        if (this.system === SystemType.Auto) {
            return this.defaultSystem;
        }

        return this.system;
    }

    constructor() {
        this.setColor(PreferenceStore.Instance.astColor);
        makeObservable(this);
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.GLOBAL);
    };

    toConfig(): OverlayGlobalConfig {
        const config: OverlayGlobalConfig = {labelType: this.labelType, color: this.color, tolerance: this.tolerance, system: this.system};
        if (this.isValidWcs && hasImageWithWcs() && isSkySystem(this.defaultSystem)) {
            config.defaultSystem = this.defaultSystem;
            if (isEquinox(this.defaultEquinox)) {
                config.defaultEquinox = this.defaultEquinox;
            }
            if (isEquinox(this.defaultEpoch)) {
                config.defaultEpoch = this.defaultEpoch;
            }
        }
        return config;
    }

    /**
     * Applies everything but the coordinate system. {@link OverlaySettings.applyConfig} applies the system.
     * When the config leaves out the color, the color follows the user's preference.
     */
    @action applyConfig(config: Persisted<OverlayGlobalConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.global;
        this.labelType = validOr(config?.labelType, rules.labelType, LabelType.Exterior);
        this.setColor(validOr(config?.color, rules.color, PreferenceStore.Instance.astColor));
        this.tolerance = validOr(config?.tolerance, rules.tolerance, 2);
    }

    @action setTolerance(tolerance: number) {
        this.tolerance = tolerance;
    }

    @action setLabelType(labelType: LabelType) {
        this.labelType = labelType;
    }

    /** The name of the system of the coordinates that the image shows, for texts. Undefined if it has none, or if it is not known. */
    getSystemName(frame: FrameStore | undefined): SystemType | undefined {
        if (frame?.hasOnlyOwnWorldCoordinates) {
            return this.system === SystemType.Image ? this.system : frame.ownSkySystem;
        }
        return frame?.isValidWcs ? this.explicitSystem : undefined;
    }

    /** The system that the image shows. The chosen one can be a sky system that does not change the image. */
    getShownSystem(frame: FrameStore | null | undefined): SystemType {
        return frame?.hasOnlyOwnWorldCoordinates && this.system !== SystemType.Image ? SystemType.Auto : this.system;
    }

    canChooseSystem(system: SystemType, frame: FrameStore | null | undefined): boolean {
        return !frame?.hasOnlyOwnWorldCoordinates || system === SystemType.Auto || system === SystemType.Image;
    }

    /** Sets the system that the user chose for an image. The system belongs to all images, so an image that sky systems do not change keeps the one of the others. */
    async chooseSystem(system: SystemType, frame: FrameStore | null | undefined) {
        if (frame?.hasOnlyOwnWorldCoordinates && system === SystemType.Auto) {
            system = this.system === SystemType.Image ? this.systemBeforeImage : this.system;
        }
        await this.setSystem(system);
    }

    /** Sets the system without a question, for example that of a workspace. */
    @action restoreSystem(system: SystemType) {
        this.system = system;
        this.systemBeforeImage = SystemType.Auto;
    }

    @action async setSystem(system: SystemType) {
        const frames = AppStore.Instance.frames;
        if ((this.system === SystemType.Image) !== (system === SystemType.Image) && frames.map(f => f.spatialReference !== null).includes(true)) {
            const didConfirm = await AlertStore.Instance.showInteractiveAlert("Switching system between world and image coordinates will disable spatial matching.");
            if (!didConfirm) {
                return;
            }
            frames.forEach(f => f.clearSpatialReference());
        }
        if (system === SystemType.Image && this.system !== SystemType.Image) {
            this.systemBeforeImage = this.system;
        }
        this.system = system;
    }

    @action setDefaultSystem(system: SystemType) {
        this.defaultSystem = system;
    }

    @action setDefaultEquinox(equinox: string) {
        this.defaultEquinox = equinox;
    }

    @action setDefaultEpoch(epoch: string) {
        this.defaultEpoch = epoch;
    }

    @action setValidWcs(isValidWcs: boolean) {
        this.isValidWcs = isValidWcs;
    }
}

export class OverlayTitleSettings {
    @observable isVisible: boolean = false;
    @observable font: number = 2;
    @observable fontSize: number = 18;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable hasCustomText: boolean = false;

    @computed get styleString() {
        const astString = new ASTSettingsString();
        astString.add("DrawTitle", this.isShown);
        astString.add("Font(Title)", this.font);
        astString.add("Size(Title)", this.fontSize * AppStore.Instance.imageRatio);
        astString.add("Color(Title)", AstColorsIndex.TITLE, this.hasCustomColor);
        return astString.toString();
    }

    constructor() {
        makeObservable(this);
    }

    @computed get isShown() {
        return this.isVisible;
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setFont = (font: number) => {
        this.font = font;
    };

    @action setFontSize(fontSize: number) {
        this.fontSize = fontSize;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.TITLE);
    };

    @action setCustomText = (hasCustomTitle: boolean) => {
        this.hasCustomText = hasCustomTitle;
    };

    toConfig(): OverlayTitleConfig {
        return {isVisible: this.isVisible, isHidden: false, font: this.font, fontSize: this.fontSize, hasCustomColor: this.hasCustomColor, color: this.color};
    }

    @action applyConfig(config: Persisted<OverlayTitleConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.title;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, false);
        this.font = validOr(config?.font, rules.font, 2);
        this.fontSize = validOr(config?.fontSize, rules.fontSize, 18);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
    }
}

export class OverlayGridSettings {
    @observable isVisible: boolean = PreferenceStore.Instance.isAstGridVisible;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable width: number = 1;
    @observable hasCustomGap: boolean = false;
    @observable gapX: number = 0.2;
    @observable gapY: number = 0.2;

    @computed get styleString() {
        const astString = new ASTSettingsString();
        astString.add("Grid", this.isVisible);
        astString.add("Color(Grid)", AstColorsIndex.GRID, this.hasCustomColor);
        astString.add("Width(Grid)", this.width * AppStore.Instance.imageRatio, this.width > 0);
        astString.add("Gap(1)", this.gapX * AppStore.Instance.imageRatio, this.hasCustomGap);
        astString.add("Gap(2)", this.gapY * AppStore.Instance.imageRatio, this.hasCustomGap);
        return astString.toString();
    }

    constructor() {
        makeObservable(this);
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.GRID);
    };

    toConfig(): OverlayGridConfig {
        return {isVisible: this.isVisible, hasCustomColor: this.hasCustomColor, color: this.color, width: this.width, hasCustomGap: this.hasCustomGap, gapX: this.gapX, gapY: this.gapY};
    }

    /** Applies the saved grid settings. When the config leaves out the visibility, it follows the user's preference. */
    @action applyConfig(config: Persisted<OverlayGridConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.grid;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, PreferenceStore.Instance.isAstGridVisible);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.width = validOr(config?.width, rules.width, 1);
        this.hasCustomGap = validOr(config?.hasCustomGap, rules.hasCustomGap, false);
        this.gapX = validOr(config?.gapX, rules.gapX, 0.2);
        this.gapY = validOr(config?.gapY, rules.gapY, 0.2);
    }

    @action setWidth(width: number) {
        this.width = width;
    }

    @action setCustomGap(hasCustomGap: boolean = true) {
        this.hasCustomGap = hasCustomGap;
    }

    @action setGapX(gap: number) {
        this.gapX = gap;
    }

    @action setGapY(gap: number) {
        this.gapY = gap;
    }
}

export class OverlayBorderSettings {
    @observable isVisible: boolean = true;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable width: number = 1;

    @computed get styleString() {
        const astString = new ASTSettingsString();
        astString.add("Border", this.isVisible);
        astString.add("Color(Border)", AstColorsIndex.BORDER, this.hasCustomColor);
        astString.add("Width(Border)", this.width * AppStore.Instance.imageRatio, this.width > 0);
        return astString.toString();
    }

    constructor() {
        makeObservable(this);
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.BORDER);
    };

    @action setWidth(width: number) {
        this.width = width;
    }

    toConfig(): OverlayBorderConfig {
        return {isVisible: this.isVisible, hasCustomColor: this.hasCustomColor, color: this.color, width: this.width};
    }

    @action applyConfig(config: Persisted<OverlayBorderConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.border;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, true);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.width = validOr(config?.width, rules.width, 1);
    }
}

export class OverlayTickSettings {
    @observable isVisible: boolean = true;
    @observable shouldDrawAll: boolean = true;
    @observable densityX: number = 4;
    @observable densityY: number = 4;
    @observable hasCustomDensity: boolean = false;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable width: number = 1;
    @observable length: number = 1; // percentage
    @observable majorLength: number = 2; // percentage

    @computed get styleString() {
        const astString = new ASTSettingsString();
        astString.add("TickAll", this.shouldDrawAll);
        astString.add("MinTick(1)", this.densityX, this.hasCustomDensity);
        astString.add("MinTick(2)", this.densityY, this.hasCustomDensity);
        astString.add("Color(Ticks)", AstColorsIndex.TICK, this.hasCustomColor);
        astString.add("Width(Ticks)", this.width * AppStore.Instance.imageRatio, this.width > 0);
        astString.add("MinTickLen", toFixed(this.length / 100, 2)); // convert to fraction
        astString.add("MajTickLen", toFixed(this.majorLength / 100, 2)); // convert to fraction
        return astString.toString();
    }

    constructor() {
        makeObservable(this);
    }

    @action setVisible(isVisible: boolean) {
        this.isVisible = isVisible;
    }

    @action setDrawAll(shouldDrawAll: boolean = true) {
        this.shouldDrawAll = shouldDrawAll;
    }

    @action setCustomDensity(hasCustomDensity: boolean = true) {
        this.hasCustomDensity = hasCustomDensity;
    }

    @action setDensityX(density: number) {
        this.densityX = density;
    }

    @action setDensityY(density: number) {
        this.densityY = density;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.TICK);
    };

    @action setWidth(width: number) {
        this.width = width;
    }

    @action setLength(length: number) {
        this.length = length;
    }

    @action setMajorLength(length: number) {
        this.majorLength = length;
    }

    toConfig(): OverlayTickConfig {
        return {
            shouldDrawAll: this.shouldDrawAll,
            hasCustomDensity: this.hasCustomDensity,
            densityX: this.densityX,
            densityY: this.densityY,
            hasCustomColor: this.hasCustomColor,
            color: this.color,
            width: this.width,
            length: this.length,
            majorLength: this.majorLength
        };
    }

    @action applyConfig(config: Persisted<OverlayTickConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.ticks;
        this.shouldDrawAll = validOr(config?.shouldDrawAll, rules.shouldDrawAll, true);
        this.hasCustomDensity = validOr(config?.hasCustomDensity, rules.hasCustomDensity, false);
        this.densityX = validOr(config?.densityX, rules.densityX, 4);
        this.densityY = validOr(config?.densityY, rules.densityY, 4);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.width = validOr(config?.width, rules.width, 1);
        this.length = validOr(config?.length, rules.length, 1);
        this.majorLength = validOr(config?.majorLength, rules.majorLength, 2);
    }
}

export class OverlayAxisSettings {
    @observable isVisible: boolean = false;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable width: number = 1;

    constructor() {
        makeObservable(this);
    }

    @computed get styleString() {
        const astString = new ASTSettingsString();

        astString.add("DrawAxes", this.isVisible);
        astString.add("Color(Axes)", AstColorsIndex.AXIS, this.hasCustomColor);
        astString.add("Width(Axes)", this.width * AppStore.Instance.imageRatio, this.width > 0);

        return astString.toString();
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.AXIS);
    };

    @action setWidth(width: number) {
        this.width = width;
    }

    toConfig(): OverlayAxisConfig {
        return {isVisible: this.isVisible, hasCustomColor: this.hasCustomColor, color: this.color, width: this.width};
    }

    @action applyConfig(config: Persisted<OverlayAxisConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.axes;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, false);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.width = validOr(config?.width, rules.width, 1);
    }
}

export class OverlayNumberSettings {
    @observable isVisible: boolean = true;
    @observable font: number = 0;
    @observable fontSize: number = 12;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable hasCustomFormat: boolean = false;
    @observable formatX: NumberFormatType = NumberFormatType.Degrees;
    @observable formatY: NumberFormatType = NumberFormatType.Degrees;
    @observable hasCustomPrecision: boolean = false;
    @observable precision: number = 3;

    // Unlike most default values, we calculate and set these explicitly, instead of
    // leaving them unset and letting AST pick a default. We have to save these so that
    // we can revert to default values after setting custom values.
    @observable defaultFormatX: NumberFormatType | undefined = NumberFormatType.Degrees;
    @observable defaultFormatY: NumberFormatType | undefined = NumberFormatType.Degrees;
    @observable isValidWcs: boolean = false;

    constructor() {
        makeObservable(this);
    }

    @computed get formatTypeX(): NumberFormatType | undefined {
        if (!this.isValidWcs) {
            return undefined;
        }
        return this.hasCustomFormat ? this.formatX : this.defaultFormatX;
    }

    @computed get formatTypeY(): NumberFormatType | undefined {
        if (!this.isValidWcs) {
            return undefined;
        }
        return this.hasCustomFormat ? this.formatY : this.defaultFormatY;
    }

    @computed get formatStringX() {
        if (!this.isValidWcs) {
            return undefined;
        }

        const precision = this.hasCustomPrecision ? this.precision : "*";
        return `${this.formatTypeX}.${precision}`;
    }

    @computed get formatStringY() {
        if (!this.isValidWcs) {
            return undefined;
        }

        const precision = this.hasCustomPrecision ? this.precision : "*";
        return `${this.formatTypeY}.${precision}`;
    }

    cursorFormatStringX(precision: number) {
        if (!this.isValidWcs) {
            return undefined;
        }

        const format = this.hasCustomFormat ? this.formatX : this.defaultFormatX;
        return `${format}.${precision}`;
    }

    cursorFormatStringY(precision: number) {
        if (!this.isValidWcs) {
            return undefined;
        }

        const format = this.hasCustomFormat ? this.formatY : this.defaultFormatY;
        return `${format}.${precision}`;
    }

    @computed get styleString() {
        const astString = new ASTSettingsString();

        astString.add("NumLab", this.isShown);
        astString.add("Font(NumLab)", this.font);
        astString.add("Size(NumLab)", this.fontSize * AppStore.Instance.imageRatio);
        astString.add("Color(NumLab)", AstColorsIndex.NUMBER, this.hasCustomColor);

        return astString.toString();
    }

    @computed get isShown() {
        return this.isVisible;
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setFont = (font: number) => {
        this.font = font;
    };

    @action setFontSize(fontSize: number) {
        this.fontSize = fontSize;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.NUMBER);
    };

    @action setCustomFormat(hasCustomFormat: boolean) {
        this.hasCustomFormat = hasCustomFormat;
    }

    @action setFormatX(format: NumberFormatType) {
        this.formatX = format;
    }

    @action setFormatY(format: NumberFormatType) {
        this.formatY = format;
    }

    @action setDefaultFormatX(format: NumberFormatType | undefined) {
        this.defaultFormatX = format;
    }

    @action setDefaultFormatY(format: NumberFormatType | undefined) {
        this.defaultFormatY = format;
    }

    @action setCustomPrecision(hasCustomPrecision: boolean) {
        this.hasCustomPrecision = hasCustomPrecision;
    }

    @action setPrecision(precision: number) {
        this.precision = precision;
    }

    @action setValidWcs(isValidWcs: boolean) {
        this.isValidWcs = isValidWcs;
    }

    toConfig(): OverlayNumberConfig {
        return {
            isVisible: this.isVisible,
            isHidden: false,
            font: this.font,
            fontSize: this.fontSize,
            hasCustomColor: this.hasCustomColor,
            color: this.color,
            hasCustomFormat: this.hasCustomFormat,
            formatX: this.formatX,
            formatY: this.formatY,
            hasCustomPrecision: this.hasCustomPrecision,
            precision: this.precision
        };
    }

    /**
     * Applies the saved number settings. When the format is not custom, the caller then sets the
     * format from the coordinate system. See {@link OverlaySettings.applyConfig}.
     */
    @action applyConfig(config: Persisted<OverlayNumberConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.numbers;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, true);
        this.font = validOr(config?.font, rules.font, 0);
        this.fontSize = validOr(config?.fontSize, rules.fontSize, 12);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.hasCustomFormat = validOr(config?.hasCustomFormat, rules.hasCustomFormat, false);
        this.formatX = validOr(config?.formatX, rules.formatX, this.defaultFormatX ?? NumberFormatType.Degrees);
        this.formatY = validOr(config?.formatY, rules.formatY, this.defaultFormatY ?? NumberFormatType.Degrees);
        this.hasCustomPrecision = validOr(config?.hasCustomPrecision, rules.hasCustomPrecision, false);
        this.precision = validOr(config?.precision, rules.precision, 3);
    }
}

export class OverlayLabelSettings {
    @observable isVisible: boolean = PreferenceStore.Instance.isAstLabelsVisible;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable font: number = 0;
    @observable fontSize: number = 15;
    @observable hasRaDecReference: boolean = true;
    @observable hasCustomText: boolean = false;
    @observable customLabelX: string = "";
    @observable customLabelY: string = "";

    constructor() {
        makeObservable(this);
    }

    @computed get styleString() {
        const astString = new ASTSettingsString();

        const appStore = AppStore.Instance;

        astString.add("TextLab", this.isShown);
        astString.add("Font(TextLab)", this.font);
        astString.add("Size(TextLab)", this.fontSize * appStore.imageRatio);
        astString.add("Color(TextLab)", AstColorsIndex.LABEL, this.hasCustomColor);

        astString.add("Label(1)", `"${this.customLabelX.replace(/%/g, "%%%%").replace(/"/g, "”")}"`, this.hasCustomText);
        astString.add("Label(2)", `"${this.customLabelY.replace(/%/g, "%%%%").replace(/"/g, "”")}"`, this.hasCustomText);

        return astString.toString();
    }

    @computed get isShown() {
        return this.isVisible;
    }

    @action setVisible(isVisible: boolean = true) {
        this.isVisible = isVisible;
    }

    @action setCustomColor(hasCustomColor: boolean) {
        this.hasCustomColor = hasCustomColor;
    }

    @action setColor = (color: string) => {
        this.color = color;
        AST.setColor(getColorForTheme(color), AstColorsIndex.LABEL);
    };

    @action setFont = (font: number) => {
        this.font = font;
    };

    @action setFontSize(fontSize: number) {
        this.fontSize = fontSize;
    }

    @action setRaDecReference(hasRaDecReference: boolean) {
        this.hasRaDecReference = hasRaDecReference;
    }

    @action setCustomText = (hasCustomText: boolean) => {
        this.hasCustomText = hasCustomText;
    };

    @action setCustomLabelX = (label: string) => {
        this.customLabelX = label;
    };

    @action setCustomLabelY = (label: string) => {
        this.customLabelY = label;
    };

    toConfig(): OverlayLabelConfig {
        return {
            isVisible: this.isVisible,
            isHidden: false,
            hasCustomColor: this.hasCustomColor,
            color: this.color,
            font: this.font,
            fontSize: this.fontSize,
            hasRaDecReference: this.hasRaDecReference
        };
    }

    /**
     * Applies the saved label settings. The custom text is left as it is, because a workspace saves it.
     * When the config leaves out the visibility, it follows the user's preference.
     */
    @action applyConfig(config: Persisted<OverlayLabelConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.labels;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, PreferenceStore.Instance.isAstLabelsVisible);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.setColor(validOr(config?.color, rules.color, AST_DEFAULT_COLOR));
        this.font = validOr(config?.font, rules.font, 0);
        this.fontSize = validOr(config?.fontSize, rules.fontSize, 15);
        this.hasRaDecReference = validOr(config?.hasRaDecReference, rules.hasRaDecReference, true);
    }
}

export class OverlayColorbarSettings {
    @observable isVisible: boolean = PreferenceStore.Instance.isColorbarVisible;
    @observable isInteractive: boolean = PreferenceStore.Instance.isColorbarInteractive;
    @observable width: number = PreferenceStore.Instance.colorbarWidth;
    @observable offset: number = 5;
    @observable position: "right" | "top" | "bottom" = PreferenceStore.Instance.colorbarPosition;
    @observable hasCustomColor: boolean = false;
    @observable color: string = AST_DEFAULT_COLOR;
    @observable isBorderVisible: boolean = true;
    @observable borderWidth: number = 1;
    @observable hasBorderCustomColor: boolean = false;
    @observable borderColor: string = AST_DEFAULT_COLOR;
    @observable isTickVisible: boolean = true;
    @observable tickDensity: number = PreferenceStore.Instance.colorbarTicksDensity;
    @observable tickLen: number = 6;
    @observable tickWidth: number = 1;
    @observable hasTickCustomColor: boolean = false;
    @observable tickColor: string = AST_DEFAULT_COLOR;
    @observable isNumberVisible: boolean = true;
    @observable numberRotation: number = -90;
    @observable numberFont: number = 0;
    @observable numberFontSize: number = 12;
    @observable hasNumberCustomPrecision: boolean = false;
    @observable numberPrecision: number = 3;
    @observable hasNumberCustomColor: boolean = false;
    @observable numberColor: string = AST_DEFAULT_COLOR;
    @observable isLabelVisible: boolean = PreferenceStore.Instance.isColorbarLabelVisible;
    @observable labelRotation: number = -90;
    @observable labelFont: number = 0;
    @observable labelFontSize: number = 15;
    @observable hasLabelCustomText: boolean = false;
    @observable hasLabelCustomColor: boolean = false;
    @observable labelColor: string = AST_DEFAULT_COLOR;
    @observable isGradientVisible: boolean = true;
    private textRatio = [0.56, 0.51, 0.56, 0.51, 0.6];

    constructor() {
        makeObservable(this);
    }

    @action setVisible = (isVisible: boolean) => {
        this.isVisible = isVisible;
    };

    @action setInteractive = (isInteractive: boolean) => {
        this.isInteractive = isInteractive;
    };

    @action setWidth = (width: number) => {
        this.width = width;
    };

    @action setOffset = (offset: number) => {
        this.offset = offset;
    };

    @action setPosition = (position: "right" | "top" | "bottom") => {
        this.position = position;
    };

    @action setCustomColor = (hasCustomColor: boolean) => {
        this.hasCustomColor = hasCustomColor;
    };

    @action setColor = (color: string) => {
        this.color = color;
    };

    @action setBorderVisible = (isBorderVisible: boolean) => {
        this.isBorderVisible = isBorderVisible;
    };

    @action setBorderWidth = (width: number) => {
        this.borderWidth = width;
    };

    @action setBorderCustomColor = (hasBorderCustomColor: boolean) => {
        this.hasBorderCustomColor = hasBorderCustomColor;
    };

    @action setBorderColor = (color: string) => {
        this.borderColor = color;
    };

    @action setTickVisible = (isTickVisible: boolean) => {
        this.isTickVisible = isTickVisible;
    };

    @action setTickDensity = (density: number) => {
        this.tickDensity = density;
    };

    @action setTickLen = (len: number) => {
        this.tickLen = len;
    };

    @action setTickWidth = (width: number) => {
        this.tickWidth = width;
    };

    @action setTickCustomColor = (hasTickCustomColor: boolean) => {
        this.hasTickCustomColor = hasTickCustomColor;
    };

    @action setTickColor = (color: string) => {
        this.tickColor = color;
    };

    @action setNumberVisible = (isNumberVisible: boolean) => {
        this.isNumberVisible = isNumberVisible;
    };

    @action setNumberRotation = (rotation: number) => {
        this.numberRotation = rotation;
    };

    @action setNumberFont = (font: number) => {
        this.numberFont = font;
    };

    @action setNumberFontSize = (fontSize: number) => {
        this.numberFontSize = fontSize;
    };

    @action setNumberCustomPrecision = (hasNumberCustomPrecision: boolean) => {
        this.hasNumberCustomPrecision = hasNumberCustomPrecision;
    };

    @action setNumberPrecision = (precision: number) => {
        this.numberPrecision = precision;
    };

    @action setNumberCustomColor = (hasNumberCustomColor: boolean) => {
        this.hasNumberCustomColor = hasNumberCustomColor;
    };

    @action setNumberColor = (color: string) => {
        this.numberColor = color;
    };

    @action setLabelVisible = (isLabelVisible: boolean) => {
        this.isLabelVisible = isLabelVisible;
    };

    @action setLabelRotation = (rotation: number) => {
        this.labelRotation = rotation;
    };

    @action setLabelFont = (font: number) => {
        this.labelFont = font;
    };

    @action setLabelFontSize = (fontSize: number) => {
        this.labelFontSize = fontSize;
    };

    @action setLabelCustomText = (hasLabelCustomText: boolean) => {
        this.hasLabelCustomText = hasLabelCustomText;
    };

    @action setLabelCustomColor = (hasLabelCustomColor: boolean) => {
        this.hasLabelCustomColor = hasLabelCustomColor;
    };

    @action setLabelColor = (color: string) => {
        this.labelColor = color;
    };

    @action setGradientVisible = (isGradientVisible: boolean) => {
        this.isGradientVisible = isGradientVisible;
    };

    toConfig(): OverlayColorbarConfig {
        return {
            isVisible: this.isVisible,
            isInteractive: this.isInteractive,
            width: this.width,
            offset: this.offset,
            position: this.position,
            hasCustomColor: this.hasCustomColor,
            color: this.color,
            isBorderVisible: this.isBorderVisible,
            borderWidth: this.borderWidth,
            hasBorderCustomColor: this.hasBorderCustomColor,
            borderColor: this.borderColor,
            isTickVisible: this.isTickVisible,
            tickDensity: this.tickDensity,
            tickLen: this.tickLen,
            tickWidth: this.tickWidth,
            hasTickCustomColor: this.hasTickCustomColor,
            tickColor: this.tickColor,
            isNumberVisible: this.isNumberVisible,
            numberRotation: this.numberRotation,
            numberFont: this.numberFont,
            numberFontSize: this.numberFontSize,
            hasNumberCustomPrecision: this.hasNumberCustomPrecision,
            numberPrecision: this.numberPrecision,
            hasNumberCustomColor: this.hasNumberCustomColor,
            numberColor: this.numberColor,
            isLabelVisible: this.isLabelVisible,
            labelRotation: this.labelRotation,
            labelFont: this.labelFont,
            labelFontSize: this.labelFontSize,
            hasLabelCustomColor: this.hasLabelCustomColor,
            labelColor: this.labelColor,
            isGradientVisible: this.isGradientVisible
        };
    }

    /**
     * Applies the saved colorbar settings. When the config leaves out a setting that has a
     * preference, the setting follows the user's preference. The switch of the custom label text
     * does not change, because a workspace saves it.
     */
    @action applyConfig(config: Persisted<OverlayColorbarConfig> | undefined) {
        const rules = OVERLAY_SETTING_RULES.colorbar;
        const preferences = PreferenceStore.Instance;
        this.isVisible = validOr(config?.isVisible, rules.isVisible, preferences.isColorbarVisible);
        this.isInteractive = validOr(config?.isInteractive, rules.isInteractive, preferences.isColorbarInteractive);
        this.width = validOr(config?.width, rules.width, preferences.colorbarWidth);
        this.position = validOr(config?.position, rules.position, preferences.colorbarPosition);
        this.tickDensity = validOr(config?.tickDensity, rules.tickDensity, preferences.colorbarTicksDensity);
        this.isLabelVisible = validOr(config?.isLabelVisible, rules.isLabelVisible, preferences.isColorbarLabelVisible);
        this.offset = validOr(config?.offset, rules.offset, 5);
        this.hasCustomColor = validOr(config?.hasCustomColor, rules.hasCustomColor, false);
        this.color = validOr(config?.color, rules.color, AST_DEFAULT_COLOR);
        this.isBorderVisible = validOr(config?.isBorderVisible, rules.isBorderVisible, true);
        this.borderWidth = validOr(config?.borderWidth, rules.borderWidth, 1);
        this.hasBorderCustomColor = validOr(config?.hasBorderCustomColor, rules.hasBorderCustomColor, false);
        this.borderColor = validOr(config?.borderColor, rules.borderColor, AST_DEFAULT_COLOR);
        this.isTickVisible = validOr(config?.isTickVisible, rules.isTickVisible, true);
        this.tickLen = validOr(config?.tickLen, rules.tickLen, 6);
        this.tickWidth = validOr(config?.tickWidth, rules.tickWidth, 1);
        this.hasTickCustomColor = validOr(config?.hasTickCustomColor, rules.hasTickCustomColor, false);
        this.tickColor = validOr(config?.tickColor, rules.tickColor, AST_DEFAULT_COLOR);
        this.isNumberVisible = validOr(config?.isNumberVisible, rules.isNumberVisible, true);
        this.numberRotation = validOr(config?.numberRotation, rules.numberRotation, -90);
        this.numberFont = validOr(config?.numberFont, rules.numberFont, 0);
        this.numberFontSize = validOr(config?.numberFontSize, rules.numberFontSize, 12);
        this.hasNumberCustomPrecision = validOr(config?.hasNumberCustomPrecision, rules.hasNumberCustomPrecision, false);
        this.numberPrecision = validOr(config?.numberPrecision, rules.numberPrecision, 3);
        this.hasNumberCustomColor = validOr(config?.hasNumberCustomColor, rules.hasNumberCustomColor, false);
        this.numberColor = validOr(config?.numberColor, rules.numberColor, AST_DEFAULT_COLOR);
        this.labelRotation = validOr(config?.labelRotation, rules.labelRotation, -90);
        this.labelFont = validOr(config?.labelFont, rules.labelFont, 0);
        this.labelFontSize = validOr(config?.labelFontSize, rules.labelFontSize, 15);
        this.hasLabelCustomColor = validOr(config?.hasLabelCustomColor, rules.hasLabelCustomColor, false);
        this.labelColor = validOr(config?.labelColor, rules.labelColor, AST_DEFAULT_COLOR);
        this.isGradientVisible = validOr(config?.isGradientVisible, rules.isGradientVisible, true);
    }

    @computed get rightBorderPos(): number {
        return this.position === "top" ? this.stageWidth - this.offset - this.width : this.offset + this.width;
    }

    @computed get textGap(): number {
        return 5;
    }

    @computed get numberWidth(): number {
        let textWidth = 1;

        if (!this.numberRotation && this.position === "right") {
            textWidth = 0;
            const textFontIndex = clamp(Math.floor(this.numberFont / 4), 0, this.textRatio.length);
            for (const frame of AppStore.Instance.imageViewConfigStore.visibleFrames) {
                const frameTextWidth = Math.max(...frame.colorbarStore.texts.map(x => x.length - (textFontIndex === 4 ? 0 : (x.match(/[.-]/g)?.length ?? 0) * 0.5))) * this.textRatio[textFontIndex];
                textWidth = Math.max(textWidth, frameTextWidth);
            }
        }

        return this.isNumberVisible ? this.numberFontSize * textWidth + this.textGap : 0;
    }

    @computed get labelWidth(): number {
        return this.isLabelVisible ? this.labelFontSize + this.textGap : 0;
    }

    @computed get totalWidth(): number {
        return this.offset + this.width + this.numberWidth + this.labelWidth;
    }

    @computed get stageWidth(): number {
        // total width + base
        return this.totalWidth + 5;
    }
}

export class OverlayBeamSettings {
    @observable selectedFileId: number = -1;
    @observable settingsForDisplay: OverlayBeamStore | null = null;

    constructor() {
        makeObservable(this);

        autorun(() => {
            const appStore = AppStore.Instance;
            if (appStore.activeFrame && appStore.activeFrame.frameInfo && appStore.activeFrame.frameInfo.fileInfo) {
                this.setSelectedFrame(appStore.activeFrame.frameInfo.fileId);
            }
        });
    }

    @computed get isSelectedFrameValid(): boolean {
        return this.selectedFileId >= 0 && this.settingsForDisplay !== null;
    }

    @action setSelectedFrame = (selectedFileId: number) => {
        this.selectedFileId = selectedFileId;
        const frame = AppStore.Instance.getFrame(selectedFileId);
        if (frame && frame.overlayBeamSettings) {
            this.settingsForDisplay = frame.overlayBeamSettings;
        }
    };
}

export class OverlayScaleBarSettings {
    @observable selectedFileId: number = -1;
    @observable settingsForDisplay: OverlayScaleBarStore | null = null;

    constructor() {
        makeObservable(this);

        autorun(() => {
            const appStore = AppStore.Instance;
            if (appStore.activeFrame && appStore.activeFrame.frameInfo && appStore.activeFrame.frameInfo.fileInfo) {
                this.setSelectedFrame(appStore.activeFrame.frameInfo.fileId);
            }
        });
    }

    @computed get selectedFrame(): FrameStore | undefined {
        return this.selectedFileId >= 0 ? (AppStore.Instance.getFrame(this.selectedFileId) ?? undefined) : undefined;
    }

    @computed get isSelectedFrameValid(): boolean {
        return this.selectedFileId >= 0 && this.settingsForDisplay !== null;
    }

    @action setSelectedFrame = (selectedFileId: number) => {
        this.selectedFileId = selectedFileId;
        const frame = AppStore.Instance.getFrame(selectedFileId);
        if (frame && frame.overlayScaleBarSettings) {
            this.settingsForDisplay = frame.overlayScaleBarSettings;
        }
    };
}

export class OverlaySettings {
    private static staticInstance: OverlaySettings;

    public static get Instance() {
        if (!OverlaySettings.staticInstance) {
            OverlaySettings.staticInstance = new OverlaySettings();
        }
        return OverlaySettings.staticInstance;
    }

    /** Visibility of the overlay. */
    @observable isVisible: boolean = true;

    // Individual settings
    @observable global: OverlayGlobalSettings = new OverlayGlobalSettings();
    @observable title: OverlayTitleSettings = new OverlayTitleSettings();
    @observable grid: OverlayGridSettings = new OverlayGridSettings();
    @observable border: OverlayBorderSettings = new OverlayBorderSettings();
    @observable axes: OverlayAxisSettings = new OverlayAxisSettings();
    @observable numbers: OverlayNumberSettings = new OverlayNumberSettings();
    @observable labels: OverlayLabelSettings = new OverlayLabelSettings();
    @observable ticks: OverlayTickSettings = new OverlayTickSettings();
    @observable colorbar: OverlayColorbarSettings = new OverlayColorbarSettings();
    @observable beam: OverlayBeamSettings = new OverlayBeamSettings();
    @observable scaleBar: OverlayScaleBarSettings = new OverlayScaleBarSettings();

    private base = 5;
    defaultGap = 5;

    /**
     * The preferences that the settings took last, by preference key. When an image opens, a setting
     * takes its preference only if the preference changed since then. So a value that the user, a
     * script or a workspace set stays when an image opens, until the user changes the preference.
     */
    private appliedPreferences = new Map<PreferenceKeys, unknown>();
    /** Whether a workspace set the settings that have a preference. */
    private hasRestoredSettings = false;

    private constructor() {
        makeObservable(this);
        // The settings start with the preferences.
        this.recordPreferences();

        // if the system is manually selected, or another format is preferred, set new default formats & update active frame's wcs settings
        autorun(() => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const _ = [this.global.system, PreferenceStore.Instance.wcsType];
            this.setFormatsFromSystem();
            AppStore.Instance.frames.forEach(frame => {
                if (frame?.isValidWcs && frame?.wcsInfoForTransformation && this.global.explicitSystem && this.global.explicitSystem !== SystemType.Image) {
                    setAstSystem(frame.wcsInfoForTransformation, this.global.explicitSystem, this.global);
                }
            });
        });

        autorun(() => {
            AppStore.Instance.frames.forEach(frame => {
                if (frame?.isValidWcs && frame?.wcsInfoForTransformation && this.numbers.formatTypeX) {
                    AST.set(frame.wcsInfoForTransformation, `Format(${frame.dirX})=${this.numbers.formatTypeX}.${WCS_PRECISION}`);
                }
            });
        });

        autorun(() => {
            AppStore.Instance.frames.forEach(frame => {
                if (frame?.isValidWcs && frame?.wcsInfoForTransformation && this.numbers.formatTypeY) {
                    AST.set(frame.wcsInfoForTransformation, `Format(${frame.dirY})=${this.numbers.formatTypeY}.${WCS_PRECISION}`);
                }
            });
        });

        reaction(
            () => this.isLabelsHidden,
            isHidden => {
                if (!isHidden) {
                    this.visibilityBeforeLabelsHidden = undefined;
                }
            }
        );
    }

    /**
     * Apply the label visibility preference, as when a frame is created.
     * If the toggle labels button hid the labels, the preference is kept for when they are shown again.
     */
    @action applyLabelsPreference() {
        const isVisible = PreferenceStore.Instance.isAstLabelsVisible;
        if (this.isLabelsHidden && this.visibilityBeforeLabelsHidden) {
            this.visibilityBeforeLabelsHidden.labels = isVisible;
        } else {
            this.labels.setVisible(isVisible);
        }
    }

    /** The settings that follow the preferences when an image opens. */
    private get settingsWithPreference(): {key: PreferenceKeys; preference: () => unknown; value: () => unknown; set: (value: any) => void}[] {
        const preference = PreferenceStore.Instance;
        const {global, grid, labels, colorbar} = this;
        return [
            {key: PreferenceKeys.WCS_OVERLAY_AST_COLOR, preference: () => preference.astColor, value: () => global.color, set: value => global.setColor(value)},
            {key: PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, preference: () => preference.isAstGridVisible, value: () => grid.isVisible, set: value => grid.setVisible(value)},
            // While the toolbar button hides the labels, the preference sets what the button shows again.
            {
                key: PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE,
                preference: () => preference.isAstLabelsVisible,
                value: () => (this.isLabelsHidden && this.visibilityBeforeLabelsHidden ? this.visibilityBeforeLabelsHidden.labels : labels.isVisible),
                set: () => this.applyLabelsPreference()
            },
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_VISIBLE, preference: () => preference.isColorbarVisible, value: () => colorbar.isVisible, set: value => colorbar.setVisible(value)},
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_INTERACTIVE, preference: () => preference.isColorbarInteractive, value: () => colorbar.isInteractive, set: value => colorbar.setInteractive(value)},
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION, preference: () => preference.colorbarPosition, value: () => colorbar.position, set: value => colorbar.setPosition(value)},
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, preference: () => preference.colorbarWidth, value: () => colorbar.width, set: value => colorbar.setWidth(value)},
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY, preference: () => preference.colorbarTicksDensity, value: () => colorbar.tickDensity, set: value => colorbar.setTickDensity(value)},
            {key: PreferenceKeys.WCS_OVERLAY_COLORBAR_LABEL_VISIBLE, preference: () => preference.isColorbarLabelVisible, value: () => colorbar.isLabelVisible, set: value => colorbar.setLabelVisible(value)}
        ];
    }

    /** Records the preferences that the settings have now. */
    private recordPreferences() {
        this.appliedPreferences = new Map(this.settingsWithPreference.map(setting => [setting.key, setting.preference()]));
    }

    /**
     * Sets the settings whose preference changed to the preference, when an image opens. The settings
     * belong to all images, so opening an image does not change the others.
     */
    @action followPreferencesForNewImage() {
        for (const setting of this.settingsWithPreference) {
            const preference = setting.preference();
            if (this.appliedPreferences.has(setting.key) && this.appliedPreferences.get(setting.key) === preference) {
                continue;
            }
            this.appliedPreferences.set(setting.key, preference);
            if (preference !== setting.value()) {
                setting.set(preference);
            }
        }
    }

    /** Lets the settings take the preferences again when an image opens, if a workspace restored them. */
    forgetRestoredSettings() {
        if (this.hasRestoredSettings) {
            this.appliedPreferences.clear();
            this.hasRestoredSettings = false;
        }
    }

    /**
     * Hide or show the overlay.
     * @param isVisible - Visibility of the overlay.
     */
    @action setVisible(isVisible: boolean) {
        this.isVisible = isVisible;
    }

    /**
     * Returns how the overlay looks, as the layout copy of a workspace saves it. It keeps the
     * settings that have a preference as they are shown, so that the workspace shows the same
     * overlay on any computer.
     */
    toConfig(): WcsOverlayConfig {
        const config: WcsOverlayConfig = {
            isVisible: this.isVisible,
            global: this.global.toConfig(),
            title: this.title.toConfig(),
            grid: this.grid.toConfig(),
            border: this.border.toConfig(),
            axes: this.axes.toConfig(),
            ticks: this.ticks.toConfig(),
            numbers: this.numbers.toConfig(),
            labels: this.labels.toConfig(),
            colorbar: this.colorbar.toConfig()
        };
        // Save what the toolbar button shows again, so that the workspace can hide the same overlay.
        const before = this.isLabelsHidden ? this.visibilityBeforeLabelsHidden : undefined;
        if (before) {
            for (const key of TOGGLED_SECTIONS) {
                config[key].isVisible = before[key];
                config[key].isHidden = true;
            }
        }
        return config;
    }

    /**
     * Applies how the overlay looks, as the layout copy of a workspace saved it. When the config
     * leaves out a setting, or saves a value that is not valid, the setting goes back to its default.
     * A setting that has a preference goes back to the user's preference. So the overlay does not
     * keep what an earlier workspace showed. The user's preferences do not change. The custom texts
     * and their switches do not change either, because the workspace applies them on its own.
     *
     * Without a config, as for a workspace saved without the overlay, every setting goes back in the
     * same way.
     *
     * The settings that have a preference then keep their values when an image opens. See
     * {@link OverlaySettings.followPreferencesForNewImage}.
     *
     * @returns what could not be applied as it was saved.
     */
    @action applyConfig(config: Persisted<WcsOverlayConfig> | null | undefined): string[] {
        const problems: string[] = [];
        if (!config || typeof config !== "object") {
            config = {};
        }
        const sectionOf = <T>(value: unknown): Persisted<T> | undefined => (value && typeof value === "object" ? (value as Persisted<T>) : undefined);

        this.isVisible = savedOr(config?.isVisible, isBoolean, true);
        const global = sectionOf<OverlayGlobalConfig>(config?.global);
        this.global.applyConfig(global);

        // Set the system directly. setSystem asks the user before it turns off spatial matching.
        // Images are matched in the coordinates that the session shows when they are matched. Keep
        // the matching, because a workspace saves it with the images. A workspace restore shows
        // image coordinates before it matches the images, so image coordinates are kept then.
        let system = validOr<SystemType>(global?.system, OVERLAY_SETTING_RULES.global.system, SystemType.Auto);
        const isMatchedInWorldCoordinates = this.global.system !== SystemType.Image && AppStore.Instance.frames.some(frame => frame.spatialReference);
        if (system === SystemType.Image && isMatchedInWorldCoordinates) {
            system = SystemType.Auto;
            problems.push("Showed the WCS overlay in automatic coordinates instead of image coordinates, because the images are matched spatially");
        }
        this.global.restoreSystem(system);
        const hasSavedDefaults = this.applySavedDefaults(global);
        // Formats saved in image coordinates do not belong to the world coordinates shown instead.
        const isSavedSystemShown = system === validOr<SystemType>(global?.system, OVERLAY_SETTING_RULES.global.system, SystemType.Auto);
        // Set the default number formats of the new system before the number settings are applied.
        // A custom format that the config leaves out then takes the default of the new system.
        this.setFormatsFromSystem();

        this.title.applyConfig(sectionOf(config?.title));
        this.grid.applyConfig(sectionOf(config?.grid));
        this.border.applyConfig(sectionOf(config?.border));
        this.axes.applyConfig(sectionOf(config?.axes));
        this.ticks.applyConfig(sectionOf(config?.ticks));
        this.numbers.applyConfig(sectionOf(config?.numbers));
        this.labels.applyConfig(sectionOf(config?.labels));
        this.colorbar.applyConfig(sectionOf(config?.colorbar));
        // The toolbar button hid the three sections. Hide them again, and keep their saved visibility
        // for when the button shows them.
        if (TOGGLED_SECTIONS.every(key => sectionOf<{isHidden: unknown}>(config?.[key])?.isHidden === true)) {
            this.visibilityBeforeLabelsHidden = {title: this.title.isVisible, labels: this.labels.isVisible, numbers: this.numbers.isVisible};
            TOGGLED_SECTIONS.forEach(key => this[key].setVisible(false));
        } else {
            this.visibilityBeforeLabelsHidden = undefined;
        }
        // Set the formats from the system again. Without a custom format, the formats follow the system.
        this.setFormatsFromSystem();
        // Saved formats in AUTO belong to the system that AUTO showed. Without that system, the formats follow the system of this session.
        if (isSavedSystemShown && (system !== SystemType.Auto || hasSavedDefaults)) {
            this.keepSavedFormats(sectionOf<OverlayNumberConfig>(config?.numbers));
        }
        this.recordPreferences();
        this.hasRestoredSettings = true;
        return problems;
    }

    /** Returns the custom texts that are the same for every image, and the switches that show the custom texts, as a workspace saves them. */
    toTextConfig(): WorkspaceWcsOverlayText {
        return {
            labels: {hasCustomText: this.labels.hasCustomText, customLabelX: this.labels.customLabelX, customLabelY: this.labels.customLabelY},
            title: {hasCustomText: this.title.hasCustomText},
            colorbar: {hasLabelCustomText: this.colorbar.hasLabelCustomText}
        };
    }

    /** Applies the custom texts and their switches, as a workspace saved them. A text or switch that the config leaves out goes back to its default. */
    @action applyTextConfig(config: {[K in keyof WorkspaceWcsOverlayText]?: Persisted<WorkspaceWcsOverlayText[K]>} | undefined) {
        this.labels.hasCustomText = savedOr(config?.labels?.hasCustomText, isBoolean, false);
        this.labels.customLabelX = savedOr(config?.labels?.customLabelX, isText, "");
        this.labels.customLabelY = savedOr(config?.labels?.customLabelY, isText, "");
        this.title.hasCustomText = savedOr(config?.title?.hasCustomText, isBoolean, false);
        this.colorbar.hasLabelCustomText = savedOr(config?.colorbar?.hasLabelCustomText, isBoolean, false);
    }

    /**
     * Shows the system that AUTO showed when the workspace was saved, with its equinox and epoch.
     * AUTO takes the system of the image loaded last. A restore can open the images in another
     * order, or fail to open one, so the image loaded last can have another system.
     *
     * A workspace restore calls this as soon as the images are open, before it restores what uses
     * the system, such as the offset coordinates and the cursor. The images then show the system.
     *
     * @param global - the global settings of the overlay, as the layout copy of the workspace saved them
     * @returns whether the saved system is shown. It is not shown when no open image has world coordinates.
     */
    @action applySavedDefaults(global: Persisted<OverlayGlobalConfig> | undefined): boolean {
        if (!hasImageWithWcs() || !isSkySystem(global?.defaultSystem)) {
            return false;
        }
        // A saved equinox or epoch that is missing or not valid is not taken from another system.
        const isSameSystem = this.global.isValidWcs && this.global.defaultSystem === global.defaultSystem;
        const equinox = savedOr(global.defaultEquinox, isEquinox, isSameSystem && isEquinox(this.global.defaultEquinox) ? this.global.defaultEquinox : standardEquinoxOf(global.defaultSystem));
        const epoch = savedOr(global.defaultEpoch, isEquinox, isSameSystem && isEquinox(this.global.defaultEpoch) ? this.global.defaultEpoch : standardEquinoxOf(global.defaultSystem));
        if (isSameSystem && equinox === this.global.defaultEquinox && epoch === this.global.defaultEpoch) {
            return true;
        }
        this.global.setValidWcs(true);
        this.numbers.setValidWcs(true);
        this.global.setDefaultSystem(global.defaultSystem);
        this.global.setDefaultEquinox(equinox);
        this.global.setDefaultEpoch(epoch);
        this.setFormatsFromSystem();
        this.updateFrameSystems();
        return true;
    }

    /** Sets the system and the number formats of the overlay on the WCS of every image. */
    @action private updateFrameSystems() {
        const formatStringX = this.numbers.formatStringX;
        const formatStringY = this.numbers.formatStringY;
        const explicitSystem = this.global.explicitSystem;
        AppStore.Instance.frames.forEach(frame => frame?.updateWcsSystem(formatStringX, formatStringY, explicitSystem));
    }

    /**
     * Keeps the number formats that a workspace showed. Without a custom format, the formats follow
     * the WCS type in the preferences of the user. A user with another WCS type would see other
     * formats. So when the saved formats are not the formats of this user, apply them as a custom
     * format. The preferences do not change.
     */
    @action private keepSavedFormats(numbers: Persisted<OverlayNumberConfig> | undefined) {
        const formatX = numbers?.formatX;
        const formatY = numbers?.formatY;
        if (this.numbers.hasCustomFormat || !this.global.isValidWcs || !isNumberFormat(formatX) || !isNumberFormat(formatY)) {
            return;
        }
        if (formatX !== this.numbers.defaultFormatX || formatY !== this.numbers.defaultFormatY) {
            this.numbers.hasCustomFormat = true;
            this.numbers.formatX = formatX;
            this.numbers.formatY = formatY;
        }
    }

    @action setFormatsFromSystem() {
        if (!this.global.isValidWcs) {
            // TODO: check if degrees would work
            this.numbers.setDefaultFormatX(undefined);
            this.numbers.setDefaultFormatY(undefined);
        } else {
            const formats = getDefaultWcsFormats(PreferenceStore.Instance.wcsType, this.global.explicitSystem);
            this.numbers.setDefaultFormatX(formats.x);
            this.numbers.setDefaultFormatY(formats.y);
        }

        // Set starting values for custom format only if format is not already custom
        if (!this.numbers.hasCustomFormat) {
            if (this.numbers.defaultFormatX) {
                this.numbers.setFormatX(this.numbers.defaultFormatX);
            }
            if (this.numbers.defaultFormatY) {
                this.numbers.setFormatY(this.numbers.defaultFormatY);
            }
        }
    }

    // Image list order can change independently of load order. Do not retain closed images.
    private readonly loadOrder = new WeakMap<FrameStore, number>();
    private nextLoadIndex = 0;

    /** The image that the default system comes from, which is the last loaded image that has one. */
    defaultsFrame: FrameStore | undefined;

    /**
     * Takes the default system from another image when the image that it came from is closed: the last
     * remaining image with world coordinates. Without such an image, there is no default system.
     */
    @action updateDefaultsAfterClose(closedFrame: FrameStore) {
        if (closedFrame !== this.defaultsFrame && AppStore.Instance.frames.length) {
            return;
        }
        let nextFrame: FrameStore | undefined;
        let latestIndex = -1;
        for (const frame of AppStore.Instance.frames) {
            if (frame?.isValidWcs) {
                const index = this.loadOrder.get(frame) ?? -1;
                if (index >= latestIndex) {
                    nextFrame = frame;
                    latestIndex = index;
                }
            }
        }
        if (nextFrame) {
            this.setDefaultsFromFrame(nextFrame);
        } else {
            this.clearDefaults();
        }
    }

    /** Leaves the overlay without a default system, as before the first image with world coordinates is opened. */
    @action clearDefaults() {
        this.defaultsFrame = undefined;
        this.global.setValidWcs(false);
        this.numbers.setValidWcs(false);
        this.setFormatsFromSystem();
    }

    @action setDefaultsFromFrame(frame: FrameStore) {
        if (!this.loadOrder.has(frame)) {
            this.loadOrder.set(frame, this.nextLoadIndex++);
        }
        this.defaultsFrame = frame;
        this.global.setValidWcs(frame.isValidWcs);
        this.numbers.setValidWcs(frame.isValidWcs);

        this.global.setDefaultSystem(frame.defaultWcsSystem);
        this.global.setDefaultEquinox(frame.defaultWcsEquinox);
        this.global.setDefaultEpoch(frame.defaultWcsEpoch);

        this.setFormatsFromSystem();

        if (this.global.system === SystemType.Auto) {
            const formatStringX = this.numbers.formatStringX;
            const formatStyingY = this.numbers.formatStringY;
            const explicitSystem = this.global.explicitSystem;
            AppStore.Instance.frames.forEach(frame => {
                if (frame) {
                    frame.updateWcsSystem(formatStringX, formatStyingY, explicitSystem);
                }
            });
        }
    }

    /** Visibility of the title, labels and numbers before the toggle-labels button hid them. */
    private visibilityBeforeLabelsHidden: {title: boolean; labels: boolean; numbers: boolean} | undefined;

    /**
     * Hide the title, labels and numbers, or show again the ones that were visible before they were hidden.
     * The toggle drives the same visibility as the settings dialog, so both always agree.
     */
    @action toggleLabels = () => {
        if (this.isLabelsHidden) {
            let previous = this.visibilityBeforeLabelsHidden;
            if (!previous || (!previous.title && !previous.labels && !previous.numbers)) {
                previous = {title: false, labels: PreferenceStore.Instance.isAstLabelsVisible, numbers: true};
            }
            this.title.setVisible(previous.title);
            this.labels.setVisible(previous.labels);
            this.numbers.setVisible(previous.numbers);
            this.visibilityBeforeLabelsHidden = undefined;
        } else {
            this.visibilityBeforeLabelsHidden = {title: this.title.isVisible, labels: this.labels.isVisible, numbers: this.numbers.isVisible};
            this.title.setVisible(false);
            this.labels.setVisible(false);
            this.numbers.setVisible(false);
        }
    };

    @computed get isLabelsHidden() {
        return !this.labels.isVisible && !this.numbers.isVisible && !this.title.isVisible;
    }

    @computed get shouldShowNumbers() {
        return this.numbers.isShown && this.global.labelType === LabelType.Exterior;
    }

    @computed get titleGap() {
        return this.defaultGap * 2 + (this.colorbar.isVisible && this.colorbar.position === "top" ? this.colorbar.totalWidth : 0);
    }

    @computed get cumulativeLabelGap() {
        const numGap = this.shouldShowNumbers ? this.defaultGap : 0;
        const numHeight = this.shouldShowNumbers ? this.numbers.fontSize : 0;
        return numGap + numHeight + this.defaultGap;
    }

    @computed get numberWidth(): number {
        return this.shouldShowNumbers ? this.defaultGap + this.numbers.fontSize : 0;
    }

    @computed get labelWidth(): number {
        return this.labels.isShown ? this.defaultGap + this.labels.fontSize : 0;
    }

    @computed get colorbarHoverInfoHeight(): number {
        return !this.colorbar.isVisible || (this.colorbar.isVisible && this.colorbar.position !== "bottom" && this.labels.isShown) || (this.colorbar.isVisible && this.colorbar.position === "bottom" && this.colorbar.isLabelVisible) ? 0 : 10;
    }

    /** The usual left padding in single/multi-panel mode. */
    @computed get paddingLeft(): number {
        return this.base + this.numberWidth + this.labelWidth;
    }

    /** The usual right padding in single/multi-panel mode. */
    @computed get paddingRight(): number {
        return this.base + (this.colorbar.isVisible && this.colorbar.position === "right" ? this.colorbar.totalWidth : 0);
    }

    /** The usual top padding in single/multi-panel mode. */
    @computed get paddingTop(): number {
        return this.base + (this.title.isShown ? this.titleGap + this.title.fontSize : this.colorbar.isVisible && this.colorbar.position === "top" ? this.colorbar.totalWidth : 0);
    }

    /** The usual bottom padding in single/multi-panel mode. */
    @computed get paddingBottom(): number {
        return this.base + this.numberWidth + this.labelWidth + (this.colorbar.isVisible && this.colorbar.position === "bottom" ? this.colorbar.totalWidth : 0) + this.colorbarHoverInfoHeight;
    }

    @computed get isWcsCoordinates() {
        return this.global.system !== SystemType.Image;
    }

    @computed get isImgCoordinates() {
        return this.global.system === SystemType.Image;
    }
}

export type OverlayStore = ImageViewOverlayStore | PvPreviewOverlayStore;

/** The overlay configuration for a frame in the image view widget. */
export class ImageViewOverlayStore {
    constructor() {
        makeObservable(this);
    }

    /** The width of the entire widget on which the overlay is displayed. */
    @computed get fullViewWidth() {
        return AppStore.Instance.fullViewWidth;
    }

    /** The height of the entire widget on which the overlay is displayed. */
    @computed get fullViewHeight() {
        return AppStore.Instance.fullViewHeight;
    }

    /** The width of the overlay canvas. */
    @computed get viewWidth() {
        return Math.floor(this.fullViewWidth / AppStore.Instance.imageViewConfigStore.numImageColumns);
    }

    /** The height of the overlay canvas. */
    @computed get viewHeight() {
        return Math.floor(this.fullViewHeight / AppStore.Instance.imageViewConfigStore.numImageRows);
    }

    /** The width of the raster tile canvas (the area inside the border). */
    @computed get renderWidth() {
        // return value > 1 to prevent crashing
        return Math.max(this.viewWidth - OverlaySettings.Instance.paddingLeft - OverlaySettings.Instance.paddingRight, 1);
    }

    /** The height of the raster tile canvas (the area inside the border). */
    @computed get renderHeight() {
        // return value > 1 to prevent crashing
        return Math.max(this.viewHeight - OverlaySettings.Instance.paddingTop - OverlaySettings.Instance.paddingBottom, 1);
    }

    /** The minimum size between the raster tile canvas width and height (render width and height). */
    @computed get minSize() {
        return Math.min(this.renderWidth, this.renderHeight);
    }

    /** The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border). */
    @computed get padding(): Padding {
        return {
            left: OverlaySettings.Instance.paddingLeft,
            right: OverlaySettings.Instance.paddingRight,
            top: OverlaySettings.Instance.paddingTop,
            bottom: OverlaySettings.Instance.paddingBottom
        };
    }

    defaultStyleString(frame?: FrameStore): ASTSettingsString {
        const astString = new ASTSettingsString();
        astString.addSection(OverlaySettings.Instance.global.styleString(frame));
        astString.addSection(OverlaySettings.Instance.title.styleString);
        astString.addSection(OverlaySettings.Instance.grid.styleString);
        astString.addSection(OverlaySettings.Instance.border.styleString);
        astString.addSection(OverlaySettings.Instance.ticks.styleString);
        astString.addSection(OverlaySettings.Instance.axes.styleString);
        astString.addSection(OverlaySettings.Instance.numbers.styleString);
        astString.addSection(OverlaySettings.Instance.labels.styleString);

        astString.add("LabelUp", 0);
        astString.add("TitleGap", OverlaySettings.Instance.titleGap / this.minSize);
        astString.add("NumLabGap", OverlaySettings.Instance.defaultGap / this.minSize);
        astString.add("TextLabGap", OverlaySettings.Instance.cumulativeLabelGap / this.minSize);
        astString.add("TextGapType", "plot");

        return astString;
    }

    styleString(frame?: FrameStore) {
        return this.defaultStyleString(frame).toString();
    }
}

/** The overlay configuration for a PV preview widget. */
export class PvPreviewOverlayStore extends ImageViewOverlayStore {
    private readonly previewWidgetStore: PvGeneratorWidgetStore | null = null;

    constructor(previewWidgetStore: PvGeneratorWidgetStore) {
        super();
        this.previewWidgetStore = previewWidgetStore;
    }

    /** The width of the entire widget on which the overlay is displayed. */
    get fullViewWidth() {
        return this.previewWidgetStore?.previewFullViewWidth ?? 0;
    }

    /** The height of the entire widget on which the overlay is displayed. */
    get fullViewHeight() {
        return this.previewWidgetStore?.previewFullViewHeight ?? 0;
    }

    /** The width of the overlay canvas. */
    get viewWidth() {
        return this.fullViewWidth;
    }

    /** The height of the overlay canvas. */
    get viewHeight() {
        return this.fullViewHeight;
    }
}

/** The overlay configuration for the outer part of a frame in channel map mode in the image view widget. */
export class ChannelMapOuterOverlayStore extends ImageViewOverlayStore {
    styleString(frame?: FrameStore) {
        const astString = this.defaultStyleString(frame);
        astString.add("Grid", false);
        astString.add("Border", false);
        astString.add("MajTickLen(1)", 0);
        astString.add("MinTickLen(1)", 0);
        astString.add("MajTickLen(2)", 0);
        astString.add("MinTickLen(2)", 0);
        astString.add("DrawAxes", false);
        astString.add("NumLab", false);
        return astString.toString();
    }
}

/** The overlay configuration for the bottom-left channel of a frame in channel map mode in the image view widget. */
export class ChannelMapInnerOverlayStore extends ImageViewOverlayStore {
    /** Maximum allowed gap between the overlay canvas in pixels. Cannot be set to a negative value. */
    @observable private maxGap = 5;

    constructor() {
        super();
        makeObservable(this);
    }

    /**
     * Sets the maximum allowed gap. Ensures the value is not negative.
     * @param maxGap - The maximum allowed gap.
     */
    @action setMaxGap = (maxGap: number) => {
        this.maxGap = Math.max(maxGap, 0);
    };

    /** The width of the overlay canvas. */
    get viewWidth() {
        return this.renderWidth + this.padding.left + this.padding.right;
    }

    /** The height of the overlay canvas. */
    get viewHeight() {
        return this.renderHeight + this.padding.top + this.padding.bottom;
    }

    /** The width of the raster tile canvas (the area inside the border). */
    get renderWidth() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        const outerRenderWidth = this.fullViewWidth - overlaySettings.paddingLeft - overlaySettings.paddingRight;
        const numColumns = AppStore.Instance.channelMapStore.numColumns;
        const renderWidth = Math.ceil((outerRenderWidth - this.maxGap * (numColumns - 1)) / numColumns);
        return Math.max(renderWidth, 1); // return value > 1 to prevent crashing
    }

    /** The height of the raster tile canvas (the area inside the border). */
    get renderHeight() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        const outerRenderHeight = this.fullViewHeight - overlaySettings.paddingTop - overlaySettings.paddingBottom;
        const numRows = AppStore.Instance.channelMapStore.numRows;
        const renderHeight = Math.ceil((outerRenderHeight - this.maxGap * (numRows - 1)) / numRows);
        return Math.max(renderHeight, 1); // return value > 1 to prevent crashing
    }

    /** The space between the edges of the overlay canvas and the raster tile canvas (the area outside the border). */
    get padding(): Padding {
        return {
            left: OverlaySettings.Instance.paddingLeft,
            right: this.maxGap,
            top: this.maxGap,
            bottom: OverlaySettings.Instance.paddingBottom
        };
    }

    /** The horizontal gap between columns. Returns 0 if there's only one column. */
    @computed get gapX() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        const channelMapStore = AppStore.Instance.channelMapStore;
        const outerRenderWidth = this.fullViewWidth - overlaySettings.paddingLeft - overlaySettings.paddingRight;
        return channelMapStore.numColumns > 1 ? (outerRenderWidth - this.renderWidth * channelMapStore.numColumns) / (channelMapStore.numColumns - 1) : 0;
    }

    /** The vertical gap between rows. Returns 0 if there's only one row. */
    @computed get gapY() {
        const overlaySettings = AppStore.Instance.overlaySettings;
        const channelMapStore = AppStore.Instance.channelMapStore;
        const outerRenderHeight = this.fullViewHeight - overlaySettings.paddingTop - overlaySettings.paddingBottom;
        return channelMapStore.numRows > 1 ? (outerRenderHeight - this.renderHeight * channelMapStore.numRows) / (channelMapStore.numRows - 1) : 0;
    }

    styleString(frame?: FrameStore) {
        const astString = this.defaultStyleString(frame);
        astString.add("DrawTitle", false);
        astString.add("TextLab", false);
        return astString.toString();
    }
}
