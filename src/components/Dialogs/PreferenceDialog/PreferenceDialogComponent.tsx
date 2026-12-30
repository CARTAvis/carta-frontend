import * as React from "react";
import {AnchorButton, Button, Callout, Checkbox, Classes, Collapse, type DialogProps, FormGroup, HTMLSelect, Icon, Intent, MenuItem, PopoverNext, Position, Radio, RadioGroup, Switch, Tab, Tabs, Tooltip} from "@blueprintjs/core";
import {Select} from "@blueprintjs/select";
import type {ColorResult} from "@uiw/react-color";
import {CARTA} from "carta-protobuf";
import classNames from "classnames";
import * as _ from "lodash";
import {action, computed, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";
import tinycolor from "tinycolor2";

import {DraggableDialogComponent, LayoutMappingComponent, VectorOverlayDialogComponent} from "components/Dialogs";
import {
    AutoColorPickerComponent,
    ColormapComponent,
    ColorPickerComponent,
    copyToClipboardWithToast,
    FavoriteColormapsComponent,
    PointShapeSelectComponent,
    SafeNumericInput,
    ScalingParameterControlComponent,
    ScalingSelectComponent,
    ScrollShadow
} from "components/Shared";
import {
    BeamType,
    ContourGeneratorType,
    ConvertToGB,
    CursorInfoVisibility,
    DialogId,
    ExportBackgroundColor,
    FileFilterMode,
    FrameScaling,
    HelpType,
    LastSessionMode,
    NumberNotation,
    OverlayCorner,
    PasteOffsetUnit,
    PreferenceDialogTabs,
    PreferenceKeys,
    TelemetryMode,
    VectorGraphicFormat
} from "enums";
import {CompressionQuality, CursorPosition, Event, EXTRA_STATISTICS_GROUPS, RegionCreationMode, SPECTRAL_MATCHING_TYPES, SPECTRAL_TYPE_STRING, Theme, TileCache, WCSMatching, WCSType, Zoom, ZoomPoint} from "models";
import {AppStore, MirrorSiteStore, PERCENTILE_CLIP, PreferenceStore, SESSION_PREFERENCES} from "stores";
import {RegionStore, RenderConfigStore} from "stores/Frame";
import {clamp, CLIP_RULE_TEXTS, getScalingParameterConfig, isClipRule, SWATCH_COLORS} from "utilities";
import {CROSSHAIR_STEP_SIZE, isCrosshair, pointWidthFor} from "utilities/region/pointShapes";

import {colormapSessionKeys, otherScalingParameterKeys, splitSessionKeys} from "./sessionValueKeys";

import "./PreferenceDialogComponent.scss";

// eslint-disable-next-line @typescript-eslint/naming-convention
const PercentileSelect = Select<string>;

/** Returns the text of a choice for the clip range of new images: a rule or a percentile. */
function clipText(value: string): string {
    return isClipRule(value) ? (CLIP_RULE_TEXTS.get(value) ?? value) : `${value}%`;
}

const PV_PREVIEW_CUBE_SIZE_LIMIT = 2; //in unit of GB

/** Returns the label of a setting, marked when a workspace set one of its preferences for the session. */
type SessionLabel = (tab: PreferenceDialogTabs, label: string, ...keys: PreferenceKeys[]) => React.ReactNode;

const SESSION_VALUE_TEXT = "From the workspace, for this session only";

/** Marks a value that a workspace set for the session. */
const SessionValueIcon = () => <Icon className="session-value-icon" icon="projects" intent={Intent.PRIMARY} size={12} />;

/** Marks a setting whose value a workspace set for the session. Its popover lets the user use their own value again. */
const SessionValueMarker = ({keys}: {keys: PreferenceKeys[]}) => (
    <PopoverNext
        placement="top"
        content={
            <div className="session-value-popover" data-testid="preference-dialog-session-popover">
                <p>{SESSION_VALUE_TEXT}. If you change it here, the new value is saved as your preference.</p>
                <Button size="small" className={Classes.POPOVER_DISMISS} text="Use my value" onClick={() => PreferenceStore.Instance.clearSessionValues(keys)} data-testid="preference-dialog-use-own-value-button" />
            </div>
        }
    >
        <span className="session-value-marker" role="button" tabIndex={0} aria-label={SESSION_VALUE_TEXT} data-testid="preference-dialog-session-marker">
            <SessionValueIcon />
        </span>
    </PopoverNext>
);

@observer
export class PreferenceDialogComponent extends React.Component {
    /** The tab is kept in the dialog store, so that a workspace keeps it. */
    @computed get selectedTab(): PreferenceDialogTabs {
        return (AppStore.Instance.dialogStore.selectedTabOf(DialogId.Preference) as PreferenceDialogTabs | undefined) ?? PreferenceDialogTabs.GLOBAL;
    }
    @action private setSelectedTab = (tab: PreferenceDialogTabs) => {
        AppStore.Instance.dialogStore.selectTab(DialogId.Preference, tab);
    };

    @computed get pvPreviewCubeSizeMaxValue(): number {
        return PV_PREVIEW_CUBE_SIZE_LIMIT / ConvertToGB[this.pvPreviewCubeSizeLimitUnit];
    }

    @computed get pvPreviewCubeSizeMinValue(): number {
        return 0.1 / ConvertToGB[this.pvPreviewCubeSizeLimitUnit];
    }

    @computed get showedPvPreviewCubeSizeLimit(): number {
        return PreferenceStore.Instance.pvPreviewCubeSizeLimit / ConvertToGB[this.pvPreviewCubeSizeLimitUnit];
    }

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    private static readonly DefaultWidth = 800;
    // Fits the list of all tabs without scrolling
    private static readonly DefaultHeight = 560;
    private static readonly MinWidth = 650;
    private static readonly MinHeight = 300;

    private renderPercentileSelectItem = (percentile: string, {handleClick, modifiers, query}) => {
        return <MenuItem text={clipText(percentile)} onClick={handleClick} key={percentile} />;
    };

    private handleImageCompressionQualityChange = _.throttle((value: number) => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.PERFORMANCE_IMAGE_COMPRESSION_QUALITY, value);
    }, 100);

    private handleAnimationCompressionQualityChange = _.throttle((value: number) => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.PERFORMANCE_ANIMATION_COMPRESSION_QUALITY, value);
    }, 100);

    private handleGPUTileCacheChange = _.throttle((value: number) => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.PERFORMANCE_GPU_TILE_CACHE, value);
    }, 100);

    private handleSystemTileCacheChange = _.throttle((value: number) => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.PERFORMANCE_SYSTEM_TILE_CACHE, value);
    }, 100);

    @action private handlePvPreviewCubeSizeUnitChange = (unit: string) => {
        // Commit the last edit in its original unit before converting the displayed value.
        this.handlePvPreviewCubeSizeChange.flush();
        this.pvPreviewCubeSizeLimitUnit = unit;
    };

    private handlePvPreviewCubeSizeChange = _.throttle((size: number, unit: string) => {
        const storedSize = size * ConvertToGB[unit]; // Convert to GB if necessary
        PreferenceStore.Instance.setPreference(PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT, storedSize);
    }, 100);

    private updatePointShapeCache = (pointShape: CARTA.PointAnnotationShape) => {
        AppStore.Instance.frames.forEach(frame => {
            frame.pointShapeCache = pointShape;
        });
    };

    private handlePointAnnotationShapeChange = (item: CARTA.PointAnnotationShape) => {
        const preference = PreferenceStore.Instance;
        const {pointAnnotationShape: shape, pointAnnotationWidth: width} = preference;
        const newWidth = pointWidthFor(item, {shape, width});
        preference.setPreference(PreferenceKeys.POINT_ANNOTATION_SHAPE, item);
        if (newWidth !== width) {
            preference.setPreference(PreferenceKeys.POINT_ANNOTATION_WIDTH, newWidth);
        }
        this.updatePointShapeCache(item);
    };

    // variable for showing preview cube size unit in the dialog
    @observable private pvPreviewCubeSizeLimitUnit = "GB";

    private reset = () => {
        const preference = PreferenceStore.Instance;
        switch (this.selectedTab) {
            case PreferenceDialogTabs.RENDER_CONFIG:
                preference.resetRenderConfigSettings();
                break;
            case PreferenceDialogTabs.CONTOUR_CONFIG:
                preference.resetContourConfigSettings();
                break;
            case PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG:
                preference.resetVectorOverlayConfigSettings();
                break;
            case PreferenceDialogTabs.WCS_OVERLAY_CONFIG:
                preference.resetOverlayConfigSettings();
                break;
            case PreferenceDialogTabs.LAYOUT:
                preference.resetLayoutSettings();
                break;
            case PreferenceDialogTabs.REGION:
                preference.resetRegionSettings();
                break;
            case PreferenceDialogTabs.ANNOTATION:
                preference.resetAnnotationSettings();
                this.updatePointShapeCache(preference.pointAnnotationShape);
                break;
            case PreferenceDialogTabs.PERFORMANCE:
                preference.resetPerformanceSettings();
                break;
            case PreferenceDialogTabs.LOG_EVENT:
                preference.resetLogEventSettings();
                break;
            case PreferenceDialogTabs.CATALOG:
                preference.resetCatalogSettings();
                MirrorSiteStore.Instance.resetAllSettings();
                break;
            case PreferenceDialogTabs.STATISTICS:
                preference.resetStatisticsSettings();
                break;
            case PreferenceDialogTabs.TELEMETRY:
                preference.resetTelemetrySettings();
                break;
            case PreferenceDialogTabs.COMPATIBILITY:
                preference.resetCompatibilitySettings();
                break;
            case PreferenceDialogTabs.GLOBAL:
            default:
                preference.resetGlobalSettings();
                break;
        }
    };

    private handleUserIdCopied = async () => {
        const appStore = AppStore.Instance;
        try {
            await copyToClipboardWithToast(appStore.telemetryService.decodedUserId, "Copied user ID to clipboard.");
        } catch (err) {
            console.error(err);
        }
    };

    private renderScalingParameterInput(preference: PreferenceStore, sessionLabel: SessionLabel): React.ReactNode {
        const parameterConfig = getScalingParameterConfig(preference.scaling);
        if (!parameterConfig) {
            return null;
        }
        const parameterName = preference.scaling === FrameScaling.GAMMA ? "Gamma" : "Alpha";

        return (
            <FormGroup label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, parameterName, parameterConfig.preferenceKey)} inline={true}>
                <ScalingParameterControlComponent
                    scaling={preference.scaling}
                    min={parameterConfig.min}
                    max={parameterConfig.max}
                    value={preference.getScalingParameter(preference.scaling)}
                    onValueChange={newValue => preference.setPreference(parameterConfig.preferenceKey, newValue)}
                />
            </FormGroup>
        );
    }

    public render() {
        const appStore = AppStore.Instance;
        const preference = appStore.preferenceStore;
        const layoutStore = appStore.layoutStore;

        // Mark each value that a workspace set for this session, and the tabs that show one.
        const shownKeys = new Set<PreferenceKeys>();
        const markedTabs = new Set<PreferenceDialogTabs>();
        const sessionLabel: SessionLabel = (tab, label, ...keys) => {
            keys.forEach(key => shownKeys.add(key));
            const sessionKeys = keys.filter(key => preference.sessionPreferences.has(key));
            if (!sessionKeys.length) {
                return label;
            }
            markedTabs.add(tab);
            return (
                <span className="session-value-label">
                    {label}
                    <SessionValueMarker keys={sessionKeys} />
                </span>
            );
        };
        const tabTitle = (tab: PreferenceDialogTabs, title: string) =>
            markedTabs.has(tab) ? (
                <span className="session-value-label">
                    {title}
                    <Tooltip content="Some values in this tab come from the workspace." position={Position.RIGHT}>
                        <span aria-label="Some values in this tab come from the workspace">
                            <SessionValueIcon />
                        </span>
                    </Tooltip>
                </span>
            ) : (
                title
            );

        // The tab shows the parameter of the default scaling with its own label.
        const otherScalingKeys = otherScalingParameterKeys(preference.scaling);
        const colormapKeys = colormapSessionKeys(preference.colormap === RenderConfigStore.COLOR_MAPS_CUSTOM);

        const globalPanel = (
            <React.Fragment>
                <FormGroup inline={true} label="Theme">
                    <HTMLSelect value={preference.theme} onChange={ev => appStore.setTheme(ev.currentTarget.value)}>
                        <option value={Theme.AUTO}>Automatic</option>
                        <option value={Theme.LIGHT}>Light</option>
                        <option value={Theme.DARK}>Dark</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Enable code snippets">
                    <Switch checked={preference.isCodeSnippetsEnabled} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Auto-launch file browser">
                    <Switch checked={preference.shouldAutoLaunch} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_AUTOLAUNCH, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Last session">
                    <HTMLSelect value={preference.lastSessionMode} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_LAST_SESSION, ev.currentTarget.value)} data-testid="last-session-select">
                        <option value={LastSessionMode.Ask}>Ask before restoring</option>
                        <option value={LastSessionMode.Always}>Always restore</option>
                        <option value={LastSessionMode.Never}>Never restore</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Digits of values">
                    <HTMLSelect value={preference.numberDigits} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_NUMBER_DIGITS, Number(ev.currentTarget.value))} data-testid="number-digits-select">
                        <option value={0}>Automatic</option>
                        {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(digits => (
                            <option key={digits} value={digits}>{`${digits} significant digits`}</option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Notation of values">
                    <HTMLSelect value={preference.numberNotation} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_NUMBER_NOTATION, ev.currentTarget.value)} data-testid="number-notation-select">
                        <option value={NumberNotation.Automatic}>Automatic</option>
                        <option value={NumberNotation.Decimal}>Decimal (0.0286)</option>
                        <option value={NumberNotation.Scientific}>Scientific (2.86e-2)</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Digits of coordinates">
                    <HTMLSelect value={preference.extraCoordinateDigits} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_EXTRA_COORDINATE_DIGITS, Number(ev.currentTarget.value))} data-testid="coordinate-digits-select">
                        <option value={0}>Automatic</option>
                        {[1, 2, 3, 4].map(digits => (
                            <option key={digits} value={digits}>{`${digits} more`}</option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="File list">
                    <HTMLSelect value={preference.fileFilterMode} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_FILE_FILTER_MODE, ev.currentTarget.value)}>
                        <option value={FileFilterMode.Content}>Filter by file content</option>
                        <option value={FileFilterMode.Extension}>Filter by extension</option>
                        <option value={FileFilterMode.All}>All files</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Initial cursor position">
                    <RadioGroup selectedValue={preference.cursorPosition} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_CURSOR_POSITION, ev.currentTarget.value)} inline={true}>
                        <Radio label="Fixed" value={CursorPosition.FIXED} />
                        <Radio label="Tracking" value={CursorPosition.TRACKING} />
                    </RadioGroup>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.GLOBAL, "Initial zoom level", PreferenceKeys.GLOBAL_ZOOM_MODE)}>
                    <RadioGroup selectedValue={preference.zoomMode} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_ZOOM_MODE, ev.currentTarget.value)} inline={true}>
                        <Radio label="Zoom to fit" value={Zoom.FIT} />
                        <Radio label="Zoom to 1.0x" value={Zoom.FULL} />
                    </RadioGroup>
                </FormGroup>
                <FormGroup inline={true} label="Zoom to">
                    <RadioGroup selectedValue={preference.zoomPoint} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_ZOOM_POINT, ev.currentTarget.value)} inline={true}>
                        <Radio label="Cursor" value={ZoomPoint.CURSOR} />
                        <Radio label="Current center" value={ZoomPoint.CENTER} />
                    </RadioGroup>
                </FormGroup>
                <FormGroup inline={true} label="Enable drag-to-pan">
                    <Switch checked={preference.isDragPanning} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_DRAG_PANNING, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.GLOBAL, "Matching on append", PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING)}>
                    {WCSMatching.MATCHING_TYPES.map(matchingType => (
                        <Checkbox
                            className="wcs-matching"
                            key={matchingType}
                            checked={preference.isWCSMatchingEnabled(matchingType)}
                            label={WCSMatching.getNameFromType(matchingType)}
                            onChange={() => preference.setPreference(PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING, matchingType)}
                        />
                    ))}
                </FormGroup>
                <FormGroup inline={true} label="Spectral matching">
                    <HTMLSelect value={preference.spectralMatchingType} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE, ev.currentTarget.value)}>
                        {SPECTRAL_MATCHING_TYPES.map(type => (
                            <option key={type} value={type}>
                                {SPECTRAL_TYPE_STRING.get(type)}
                            </option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.GLOBAL, "Transparent plot background", PreferenceKeys.GLOBAL_TRANSPARENT_IMAGE_BACKGROUND)}>
                    <Switch checked={preference.hasTransparentImageBackground} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_TRANSPARENT_IMAGE_BACKGROUND, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Save last used directory">
                    <Switch checked={preference.shouldKeepLastUsedFolder} onChange={ev => preference.setPreference(PreferenceKeys.GLOBAL_KEEP_LAST_USED_FOLDER, ev.currentTarget.checked)} />
                </FormGroup>
            </React.Fragment>
        );

        const defaultClip = preference.clipRule ?? preference.percentile.toString(10);
        const renderConfigPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Default scaling", PreferenceKeys.RENDER_CONFIG_SCALING, ...otherScalingKeys)}>
                    <ScalingSelectComponent
                        selectedItem={preference.scaling}
                        onItemSelect={selected => {
                            // The mark at the scaling also covers the parameters of the other scalings. Drop their workspace values too, as the mark says.
                            preference.clearSessionValues(otherScalingKeys);
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_SCALING, selected);
                        }}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Default colormap", ...colormapKeys)}>
                    <ColormapComponent
                        inverted={preference.isColormapInverted}
                        selectedColormap={preference.colormap}
                        onColormapSelect={selected => preference.setPreference(PreferenceKeys.RENDER_CONFIG_COLORMAP, selected)}
                        enableAdditionalColor={true}
                        custom={preference.customColormap}
                        onCustomSelect={custom => {
                            preference.setCustomColormap(custom);
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_COLORMAP, RenderConfigStore.COLOR_MAPS_CUSTOM);
                        }}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Favorite colormaps">
                    <FavoriteColormapsComponent />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Invert colormap", PreferenceKeys.RENDER_CONFIG_COLORMAP_INVERTED)}>
                    <Switch
                        checked={preference.isColormapInverted}
                        onChange={ev => preference.setPreference(PreferenceKeys.RENDER_CONFIG_COLORMAP_INVERTED, ev.currentTarget.checked)}
                        data-testid="preference-render-config-invert-colormap-toggle"
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Default percentile ranks", PreferenceKeys.RENDER_CONFIG_PERCENTILE, PreferenceKeys.RENDER_CONFIG_CLIP_RULE)}>
                    <PercentileSelect
                        activeItem={defaultClip}
                        onItemSelect={selected => {
                            if (isClipRule(selected)) {
                                preference.setPreference(PreferenceKeys.RENDER_CONFIG_CLIP_RULE, selected);
                                return;
                            }
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_CLIP_RULE, PERCENTILE_CLIP);
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_PERCENTILE, Number(selected));
                        }}
                        popoverProps={{minimal: true, position: "auto"}}
                        filterable={false}
                        items={[...CLIP_RULE_TEXTS.keys(), ...RenderConfigStore.PERCENTILE_RANKS.map(String)]}
                        itemRenderer={this.renderPercentileSelectItem}
                    >
                        <Button text={clipText(defaultClip)} endIcon="double-caret-vertical" alignText={"right"} />
                    </PercentileSelect>
                </FormGroup>
                {this.renderScalingParameterInput(preference, sessionLabel)}
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "NaN color", PreferenceKeys.RENDER_CONFIG_NAN_COLOR_HEX)}>
                    <ColorPickerComponent
                        color={tinycolor(preference.nanColorHex).toRgb()}
                        presetColors={[...SWATCH_COLORS, "transparent"]}
                        setColor={(color: ColorResult) => {
                            preference.setPreference(PreferenceKeys.RENDER_CONFIG_NAN_COLOR_HEX, tinycolor(color.rgba).toRgbString());
                        }}
                        disableAlpha={false}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Smoothed bias/contrast", PreferenceKeys.RENDER_CONFIG_USE_SMOOTHED_BIAS_CONTRAST)}>
                    <Switch checked={preference.shouldUseSmoothedBiasContrast} onChange={ev => preference.setPreference(PreferenceKeys.RENDER_CONFIG_USE_SMOOTHED_BIAS_CONTRAST, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.RENDER_CONFIG, "Export background", PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR)}>
                    <HTMLSelect value={preference.exportBackgroundColor} onChange={ev => preference.setPreference(PreferenceKeys.RENDER_CONFIG_EXPORT_BACKGROUND_COLOR, ev.currentTarget.value)}>
                        <option value={ExportBackgroundColor.AUTO}>Auto</option>
                        <option value={ExportBackgroundColor.BLACK}>Black</option>
                        <option value={ExportBackgroundColor.WHITE}>White</option>
                        <option value={ExportBackgroundColor.TRANSPARENT}>Transparent</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Vector graphic format">
                    <HTMLSelect value={preference.vectorGraphicFormat} onChange={ev => preference.setPreference(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT, ev.currentTarget.value)}>
                        <option value={VectorGraphicFormat.SVG}>SVG</option>
                        <option value={VectorGraphicFormat.PDF}>PDF</option>
                    </HTMLSelect>
                </FormGroup>
            </React.Fragment>
        );

        const contourConfigPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Generator type", PreferenceKeys.CONTOUR_CONFIG_GENERATOR_TYPE)}>
                    <HTMLSelect
                        value={preference.contourGeneratorType}
                        options={Object.keys(ContourGeneratorType).map(key => ({label: ContourGeneratorType[key], value: ContourGeneratorType[key]}))}
                        onChange={ev => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_GENERATOR_TYPE, ev.currentTarget.value as ContourGeneratorType)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Smoothing mode", PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_MODE)}>
                    <HTMLSelect value={preference.contourSmoothingMode} onChange={ev => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_MODE, Number(ev.currentTarget.value))}>
                        <option key={CARTA.SmoothingMode.NoSmoothing} value={CARTA.SmoothingMode.NoSmoothing}>
                            No smoothing
                        </option>
                        <option key={CARTA.SmoothingMode.BlockAverage} value={CARTA.SmoothingMode.BlockAverage}>
                            Block
                        </option>
                        <option key={CARTA.SmoothingMode.GaussianBlur} value={CARTA.SmoothingMode.GaussianBlur}>
                            Gaussian
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Default smoothing factor", PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_FACTOR)}>
                    <SafeNumericInput
                        placeholder="Default smoothing factor"
                        intOnly={true}
                        min={preference.getMinConstraint(PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_FACTOR) ?? 1}
                        max={preference.getMaxConstraint(PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_FACTOR) ?? 33}
                        value={preference.contourSmoothingFactor}
                        majorStepSize={1}
                        stepSize={1}
                        onValueChange={value => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_SMOOTHING_FACTOR, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Default contour levels", PreferenceKeys.CONTOUR_CONFIG_NUM_LEVELS)}>
                    <SafeNumericInput
                        placeholder="Default contour levels"
                        min={preference.getMinConstraint(PreferenceKeys.CONTOUR_CONFIG_NUM_LEVELS) ?? 1}
                        max={preference.getMaxConstraint(PreferenceKeys.CONTOUR_CONFIG_NUM_LEVELS) ?? 15}
                        value={preference.contourNumLevels}
                        majorStepSize={1}
                        stepSize={1}
                        onValueChange={value => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_NUM_LEVELS, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Thickness", PreferenceKeys.CONTOUR_CONFIG_THICKNESS)}>
                    <SafeNumericInput
                        placeholder="Thickness"
                        min={preference.getMinConstraint(PreferenceKeys.CONTOUR_CONFIG_THICKNESS) ?? 0.5}
                        max={preference.getMaxConstraint(PreferenceKeys.CONTOUR_CONFIG_THICKNESS) ?? 10}
                        value={preference.contourThickness}
                        majorStepSize={0.5}
                        stepSize={0.5}
                        onValueChange={value => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_THICKNESS, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Default color mode", PreferenceKeys.CONTOUR_CONFIG_COLORMAP_ENABLED)}>
                    <HTMLSelect value={preference.isContourColormapEnabled ? 1 : 0} onChange={ev => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_COLORMAP_ENABLED, parseInt(ev.currentTarget.value) > 0)}>
                        <option key={0} value={0}>
                            Constant color
                        </option>
                        <option key={1} value={1}>
                            Color-mapped
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Default colormap", PreferenceKeys.CONTOUR_CONFIG_COLORMAP)}>
                    <ColormapComponent
                        inverted={preference.isContourColormapInverted}
                        selectedColormap={preference.contourColormap}
                        onColormapSelect={selected => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_COLORMAP, selected)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Invert colormap", PreferenceKeys.CONTOUR_CONFIG_COLORMAP_INVERTED)}>
                    <Switch
                        checked={preference.isContourColormapInverted}
                        onChange={ev => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_COLORMAP_INVERTED, ev.currentTarget.checked)}
                        data-testid="preference-contour-invert-colormap-toggle"
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CONTOUR_CONFIG, "Default color", PreferenceKeys.CONTOUR_CONFIG_COLOR)}>
                    <ColorPickerComponent
                        color={preference.contourColor}
                        presetColors={SWATCH_COLORS}
                        setColor={(color: ColorResult) => preference.setPreference(PreferenceKeys.CONTOUR_CONFIG_COLOR, color.hex)}
                        disableAlpha={true}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
            </React.Fragment>
        );

        const vectorOverlayConfigPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Default pixel averaging", PreferenceKeys.VECTOR_OVERLAY_PIXEL_AVERAGING)}>
                    <SafeNumericInput
                        placeholder="Default pixel averaging"
                        min={1}
                        max={VectorOverlayDialogComponent.MAX_PIXEL_AVERAGING}
                        value={preference.vectorOverlayPixelAveraging}
                        stepSize={1}
                        majorStepSize={2}
                        minorStepSize={1}
                        onValueChange={value => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_PIXEL_AVERAGING, Math.round(value))}
                        onBlur={ev => (ev.currentTarget.value = preference.vectorOverlayPixelAveraging.toString())}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Use fractional intensity", PreferenceKeys.VECTOR_OVERLAY_FRACTIONAL_INTENSITY)}>
                    <Switch checked={preference.isVectorOverlayFractionalIntensity} onChange={ev => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_FRACTIONAL_INTENSITY, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Thickness", PreferenceKeys.VECTOR_OVERLAY_THICKNESS)}>
                    <SafeNumericInput
                        placeholder="Thickness"
                        min={preference.getMinConstraint(PreferenceKeys.VECTOR_OVERLAY_THICKNESS) ?? 0.5}
                        max={preference.getMaxConstraint(PreferenceKeys.VECTOR_OVERLAY_THICKNESS) ?? 10}
                        value={preference.vectorOverlayThickness}
                        majorStepSize={0.5}
                        stepSize={0.5}
                        onValueChange={value => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_THICKNESS, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Default color mode", PreferenceKeys.VECTOR_OVERLAY_COLORMAP_ENABLED)}>
                    <HTMLSelect value={preference.isVectorOverlayColormapEnabled ? 1 : 0} onChange={ev => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_COLORMAP_ENABLED, parseInt(ev.currentTarget.value) > 0)}>
                        <option key={0} value={0}>
                            Constant color
                        </option>
                        <option key={1} value={1}>
                            Color-mapped
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Default colormap", PreferenceKeys.VECTOR_OVERLAY_COLORMAP)}>
                    <ColormapComponent
                        inverted={preference.isVectorOverlayColormapInverted}
                        selectedColormap={preference.vectorOverlayColormap}
                        onColormapSelect={selected => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_COLORMAP, selected)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Invert colormap", PreferenceKeys.VECTOR_OVERLAY_COLORMAP_INVERTED)}>
                    <Switch
                        checked={preference.isVectorOverlayColormapInverted}
                        onChange={ev => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_COLORMAP_INVERTED, ev.currentTarget.checked)}
                        data-testid="preference-vector-overlay-invert-colormap-toggle"
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Default color", PreferenceKeys.VECTOR_OVERLAY_COLOR)}>
                    <ColorPickerComponent
                        color={preference.vectorOverlayColor}
                        presetColors={SWATCH_COLORS}
                        setColor={(color: ColorResult) => preference.setPreference(PreferenceKeys.VECTOR_OVERLAY_COLOR, color.hex)}
                        disableAlpha={true}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
            </React.Fragment>
        );

        const overlayConfigPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Color", PreferenceKeys.WCS_OVERLAY_AST_COLOR)}>
                    <AutoColorPickerComponent color={preference.astColor} presetColors={SWATCH_COLORS} setColor={(color: string) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_AST_COLOR, color)} disableAlpha={true} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "WCS grid visible", PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE)}>
                    <Switch checked={preference.isAstGridVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Labels visible", PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE)}>
                    <Switch checked={preference.isAstLabelsVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Cursor info visible", PreferenceKeys.WCS_OVERLAY_CURSOR_INFO)}>
                    <HTMLSelect value={preference.cursorInfoVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_CURSOR_INFO, ev.currentTarget.value)}>
                        <option value={CursorInfoVisibility.Always}>Always</option>
                        <option value={CursorInfoVisibility.ActiveImage}>Active image only</option>
                        <option value={CursorInfoVisibility.HideTiled}>Hide when tiled</option>
                        <option value={CursorInfoVisibility.Never}>Never</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "WCS format", PreferenceKeys.WCS_OVERLAY_WCS_TYPE)}>
                    <HTMLSelect value={preference.wcsType} onChange={(event: React.ChangeEvent<HTMLSelectElement>) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_WCS_TYPE, event.currentTarget.value)}>
                        <option value={WCSType.AUTOMATIC}>Automatic</option>
                        <option value={WCSType.DEGREES}>Degrees</option>
                        <option value={WCSType.SEXAGESIMAL}>Sexagesimal</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar visible", PreferenceKeys.WCS_OVERLAY_COLORBAR_VISIBLE)}>
                    <Switch checked={preference.isColorbarVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar interactive", PreferenceKeys.WCS_OVERLAY_COLORBAR_INTERACTIVE)}>
                    <Switch checked={preference.isColorbarInteractive} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_INTERACTIVE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar position", PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION)}>
                    <HTMLSelect value={preference.colorbarPosition} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION, ev.currentTarget.value)}>
                        <option value={"right"}>Right</option>
                        <option value={"top"}>Top</option>
                        <option value={"bottom"}>Bottom</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar width", PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Colorbar width"
                        min={preference.getMinConstraint(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH) ?? 1}
                        max={preference.getMaxConstraint(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH) ?? 100}
                        value={preference.colorbarWidth}
                        stepSize={1}
                        minorStepSize={1}
                        majorStepSize={2}
                        intOnly={true}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar ticks density", PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY)} labelInfo="(per 100px)">
                    <SafeNumericInput
                        placeholder="Colorbar ticks density"
                        min={preference.getMinConstraint(PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY) ?? 0.2}
                        max={preference.getMaxConstraint(PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY) ?? 20}
                        value={preference.colorbarTicksDensity}
                        stepSize={0.2}
                        minorStepSize={0.1}
                        majorStepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Colorbar label visible", PreferenceKeys.WCS_OVERLAY_COLORBAR_LABEL_VISIBLE)}>
                    <Switch checked={preference.isColorbarLabelVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_LABEL_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Beam visible", PreferenceKeys.WCS_OVERLAY_BEAM_VISIBLE)}>
                    <Switch checked={preference.isBeamVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_BEAM_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Beam color", PreferenceKeys.WCS_OVERLAY_BEAM_COLOR)}>
                    <AutoColorPickerComponent color={preference.beamColor} presetColors={SWATCH_COLORS} setColor={(color: string) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_BEAM_COLOR, color)} disableAlpha={true} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Beam type", PreferenceKeys.WCS_OVERLAY_BEAM_TYPE)}>
                    <HTMLSelect value={preference.beamType} onChange={(event: React.ChangeEvent<HTMLSelectElement>) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_BEAM_TYPE, event.currentTarget.value as BeamType)}>
                        <option key={0} value={BeamType.Open}>
                            Open
                        </option>
                        <option key={1} value={BeamType.Solid}>
                            Solid
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "Beam width", PreferenceKeys.WCS_OVERLAY_BEAM_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Beam width"
                        min={preference.getMinConstraint(PreferenceKeys.WCS_OVERLAY_BEAM_WIDTH) ?? 0.5}
                        max={preference.getMaxConstraint(PreferenceKeys.WCS_OVERLAY_BEAM_WIDTH) ?? 10}
                        value={preference.beamWidth}
                        stepSize={0.5}
                        minorStepSize={0.1}
                        majorStepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_BEAM_WIDTH, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Scale bar visible">
                    <Switch checked={preference.isScaleBarVisible} onChange={ev => preference.setPreference(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_VISIBLE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Scale bar color">
                    <AutoColorPickerComponent color={preference.scaleBarColor} presetColors={SWATCH_COLORS} setColor={(color: string) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_COLOR, color)} disableAlpha={true} />
                </FormGroup>
                <FormGroup inline={true} label="Scale bar width" labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Scale bar width"
                        min={preference.getMinConstraint(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_WIDTH) ?? 0.5}
                        max={preference.getMaxConstraint(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_WIDTH) ?? 10}
                        value={preference.scaleBarWidth}
                        stepSize={0.5}
                        minorStepSize={0.1}
                        majorStepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_WIDTH, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Scale bar font size" labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Scale bar font size"
                        min={preference.getMinConstraint(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_FONT_SIZE) ?? 6}
                        max={preference.getMaxConstraint(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_FONT_SIZE) ?? 40}
                        value={preference.scaleBarFontSize}
                        stepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_FONT_SIZE, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Scale bar corner">
                    <HTMLSelect
                        value={preference.scaleBarCorner}
                        options={[
                            {label: "Bottom right", value: OverlayCorner.BottomRight},
                            {label: "Bottom left", value: OverlayCorner.BottomLeft},
                            {label: "Top right", value: OverlayCorner.TopRight},
                            {label: "Top left", value: OverlayCorner.TopLeft}
                        ]}
                        onChange={(event: React.ChangeEvent<HTMLSelectElement>) => preference.setPreference(PreferenceKeys.WCS_OVERLAY_SCALE_BAR_CORNER, event.currentTarget.value as OverlayCorner)}
                    />
                </FormGroup>
            </React.Fragment>
        );

        const regionTypes: React.JSX.Element[] = [];
        RegionStore.AVAILABLE_REGION_TYPES.forEach((name, regionType) => {
            regionTypes.push(
                <option key={regionType} value={regionType}>
                    {name}
                </option>
            );
        });

        const layoutPanel = (
            <React.Fragment>
                <FormGroup inline={true} label="Initial layout">
                    <HTMLSelect value={preference.layout} onChange={ev => preference.setPreference(PreferenceKeys.LAYOUT, ev.currentTarget.value)}>
                        {layoutStore.orderedLayoutNames.map(layout => (
                            <option key={layout} value={layout}>
                                {layout}
                            </option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Dynamic layout">
                    <Tooltip content={"Apply a linked layout when loaded images based on data type"}>
                        <Switch checked={preference.isDynamicLayoutEnabled} onChange={() => preference.setPreference(PreferenceKeys.LAYOUT_DYNAMIC_LAYOUT_ENABLE, !preference.isDynamicLayoutEnabled)} />
                    </Tooltip>
                </FormGroup>
                <Collapse isOpen={preference.isDynamicLayoutEnabled}>
                    <FormGroup inline={true} label="Higher dimension priority">
                        <Tooltip content={"When disable, the dynamic layout will depend on the last selected file among multiple selected files."}>
                            <Switch checked={preference.isHighDimPriority} onChange={() => preference.setPreference(PreferenceKeys.LAYOUT_IS_HIGH_DIM_PRIORITY, !preference.isHighDimPriority)} />
                        </Tooltip>
                    </FormGroup>
                    <Collapse isOpen={appStore.dynamicLayoutStore.isMappingExisted || (appStore.activeFrame ? appStore.activeFrame.dynamicLayout.ctype !== "" : false)}>
                        <LayoutMappingComponent orderedLayoutNames={layoutStore.orderedLayoutNames} existLayoutMapping={preference.existLayoutMapping} activeFrame={appStore.activeFrame} />
                    </Collapse>
                </Collapse>
            </React.Fragment>
        );

        const regionSettingsPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Color", PreferenceKeys.REGION_COLOR)}>
                    <ColorPickerComponent
                        color={preference.regionColor}
                        presetColors={SWATCH_COLORS}
                        setColor={(color: ColorResult) => preference.setPreference(PreferenceKeys.REGION_COLOR, color.hex)}
                        disableAlpha={true}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Line width", PreferenceKeys.REGION_LINE_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Line width"
                        min={RegionStore.MIN_LINE_WIDTH}
                        max={RegionStore.MAX_LINE_WIDTH}
                        value={preference.regionLineWidth}
                        stepSize={0.5}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.REGION_LINE_WIDTH, Math.max(RegionStore.MIN_LINE_WIDTH, Math.min(RegionStore.MAX_LINE_WIDTH, value)))}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Dash length", PreferenceKeys.REGION_DASH_LENGTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Dash length"
                        min={0}
                        max={RegionStore.MAX_DASH_LENGTH}
                        value={preference.regionDashLength}
                        stepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.REGION_DASH_LENGTH, Math.max(0, Math.min(RegionStore.MAX_DASH_LENGTH, value)))}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Region type", PreferenceKeys.REGION_TYPE)}>
                    <HTMLSelect value={preference.regionType} onChange={ev => preference.setPreference(PreferenceKeys.REGION_TYPE, Number(ev.currentTarget.value))}>
                        {regionTypes}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Region size", PreferenceKeys.REGION_SIZE)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Region size"
                        min={preference.getMinConstraint(PreferenceKeys.REGION_SIZE) ?? 10}
                        max={preference.getMaxConstraint(PreferenceKeys.REGION_SIZE) ?? 100}
                        value={preference.regionSize}
                        stepSize={1}
                        onValueChange={(value: number) =>
                            preference.setPreference(PreferenceKeys.REGION_SIZE, clamp(value, preference.getMinConstraint(PreferenceKeys.REGION_SIZE) ?? 10, preference.getMaxConstraint(PreferenceKeys.REGION_SIZE) ?? 100))
                        }
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Creation mode", PreferenceKeys.REGION_CREATION_MODE)}>
                    <RadioGroup selectedValue={preference.regionCreationMode} onChange={ev => preference.setPreference(PreferenceKeys.REGION_CREATION_MODE, ev.currentTarget.value)}>
                        <Radio label="Center to corner" value={RegionCreationMode.CENTER} />
                        <Radio label="Corner to corner" value={RegionCreationMode.CORNER} />
                    </RadioGroup>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.REGION, "Paste offset", PreferenceKeys.REGION_PASTE_OFFSET_UNIT)}>
                    <HTMLSelect value={preference.regionPasteOffsetUnit} onChange={ev => preference.setPreference(PreferenceKeys.REGION_PASTE_OFFSET_UNIT, ev.currentTarget.value)}>
                        <option value={PasteOffsetUnit.Auto}>Auto</option>
                        <option value={PasteOffsetUnit.ScreenPixel}>Screen px</option>
                        <option value={PasteOffsetUnit.ImagePixel}>Image px</option>
                    </HTMLSelect>
                </FormGroup>
            </React.Fragment>
        );

        const annotationTypes: React.JSX.Element[] = [];
        RegionStore.AVAILABLE_ANNOTATION_TYPES.forEach((name, annotationType) => {
            annotationTypes.push(
                <option key={annotationType} value={annotationType}>
                    {name}
                </option>
            );
        });

        const annotationSettingsPanel = (
            <React.Fragment>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Color", PreferenceKeys.ANNOTATION_COLOR)}>
                    <ColorPickerComponent
                        color={preference.annotationColor}
                        presetColors={SWATCH_COLORS}
                        setColor={(color: ColorResult) => preference.setPreference(PreferenceKeys.ANNOTATION_COLOR, color.hex)}
                        disableAlpha={true}
                        darkTheme={appStore.isDarkTheme}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Line width", PreferenceKeys.ANNOTATION_LINE_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Line width"
                        min={RegionStore.MIN_LINE_WIDTH}
                        max={RegionStore.MAX_LINE_WIDTH}
                        value={preference.annotationLineWidth}
                        stepSize={0.5}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.ANNOTATION_LINE_WIDTH, clamp(value, RegionStore.MIN_LINE_WIDTH, RegionStore.MAX_LINE_WIDTH))}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Dash length", PreferenceKeys.ANNOTATION_DASH_LENGTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Dash length"
                        min={0}
                        max={RegionStore.MAX_DASH_LENGTH}
                        value={preference.annotationDashLength}
                        stepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.ANNOTATION_DASH_LENGTH, clamp(value, 0, RegionStore.MAX_DASH_LENGTH))}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Point shape", PreferenceKeys.POINT_ANNOTATION_SHAPE)}>
                    <PointShapeSelectComponent handleChange={this.handlePointAnnotationShapeChange} pointShape={preference.pointAnnotationShape} />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Point size", PreferenceKeys.POINT_ANNOTATION_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Point size"
                        min={preference.getMinConstraint(PreferenceKeys.POINT_ANNOTATION_WIDTH) ?? 1}
                        max={preference.getMaxConstraint(PreferenceKeys.POINT_ANNOTATION_WIDTH) ?? 100}
                        value={preference.pointAnnotationWidth}
                        stepSize={isCrosshair(preference.pointAnnotationShape) ? CROSSHAIR_STEP_SIZE : 1}
                        onValueChange={(value: number) =>
                            preference.setPreference(
                                PreferenceKeys.POINT_ANNOTATION_WIDTH,
                                clamp(value, preference.getMinConstraint(PreferenceKeys.POINT_ANNOTATION_WIDTH) ?? 1, preference.getMaxConstraint(PreferenceKeys.POINT_ANNOTATION_WIDTH) ?? 100)
                            )
                        }
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.ANNOTATION, "Text line width", PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH)} labelInfo="(px)">
                    <SafeNumericInput
                        placeholder="Text line width"
                        min={preference.getMinConstraint(PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH) ?? 0.5}
                        max={preference.getMaxConstraint(PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH) ?? 10}
                        value={preference.textAnnotationLineWidth}
                        stepSize={0.5}
                        onValueChange={(value: number) =>
                            preference.setPreference(
                                PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH,
                                clamp(value, preference.getMinConstraint(PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH) ?? 0.5, preference.getMaxConstraint(PreferenceKeys.TEXT_ANNOTATION_LINE_WIDTH) ?? 10)
                            )
                        }
                    />
                </FormGroup>
            </React.Fragment>
        );

        const performancePanel = (
            <React.Fragment>
                <FormGroup inline={true} label="Low bandwidth mode">
                    <Switch checked={preference.isLowBandwidthMode} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_LOW_BAND_WIDTH_MODE, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Limit overlay redraw">
                    <Switch checked={preference.shouldLimitOverlayRedraw} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_LIMIT_OVERLAY_REDRAW, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Compression quality" labelInfo={"(Images)"}>
                    <SafeNumericInput
                        placeholder="Compression quality"
                        min={CompressionQuality.IMAGE_MIN}
                        max={CompressionQuality.IMAGE_MAX}
                        value={preference.imageCompressionQuality}
                        stepSize={CompressionQuality.IMAGE_STEP}
                        onValueChange={this.handleImageCompressionQualityChange}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Compression quality" labelInfo={"(Animation)"}>
                    <SafeNumericInput
                        placeholder="Compression quality"
                        min={CompressionQuality.ANIMATION_MIN}
                        max={CompressionQuality.ANIMATION_MAX}
                        value={preference.animationCompressionQuality}
                        stepSize={CompressionQuality.ANIMATION_STEP}
                        onValueChange={this.handleAnimationCompressionQualityChange}
                    />
                </FormGroup>
                <FormGroup inline={true} label="GPU tile cache size">
                    <SafeNumericInput
                        placeholder="GPU tile cache size"
                        min={TileCache.GPU_MIN}
                        max={TileCache.GPU_MAX}
                        value={preference.gpuTileCache}
                        majorStepSize={TileCache.GPU_STEP}
                        stepSize={TileCache.GPU_STEP}
                        onValueChange={this.handleGPUTileCacheChange}
                    />
                </FormGroup>
                <FormGroup inline={true} label="System tile cache size">
                    <SafeNumericInput
                        placeholder="System tile cache size"
                        min={TileCache.SYSTEM_MIN}
                        max={TileCache.SYSTEM_MAX}
                        value={preference.systemTileCache}
                        majorStepSize={TileCache.SYSTEM_STEP}
                        stepSize={TileCache.SYSTEM_STEP}
                        onValueChange={this.handleSystemTileCacheChange}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.PERFORMANCE, "Contour rounding factor", PreferenceKeys.PERFORMANCE_CONTOUR_DECIMATION)}>
                    <SafeNumericInput
                        placeholder="Contour rounding factor"
                        min={preference.getMinConstraint(PreferenceKeys.PERFORMANCE_CONTOUR_DECIMATION) ?? 1}
                        max={preference.getMaxConstraint(PreferenceKeys.PERFORMANCE_CONTOUR_DECIMATION) ?? 32}
                        value={preference.contourDecimation}
                        majorStepSize={1}
                        stepSize={1}
                        onValueChange={value => preference.setPreference(PreferenceKeys.PERFORMANCE_CONTOUR_DECIMATION, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Contour compression level">
                    <SafeNumericInput
                        placeholder="Contour compression level"
                        min={preference.getMinConstraint(PreferenceKeys.PERFORMANCE_CONTOUR_COMPRESSION_LEVEL) ?? 0}
                        max={preference.getMaxConstraint(PreferenceKeys.PERFORMANCE_CONTOUR_COMPRESSION_LEVEL) ?? 19}
                        value={preference.contourCompressionLevel}
                        majorStepSize={1}
                        stepSize={1}
                        onValueChange={value => preference.setPreference(PreferenceKeys.PERFORMANCE_CONTOUR_COMPRESSION_LEVEL, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label="Contour chunk size">
                    <HTMLSelect value={preference.contourChunkSize} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_CONTOUR_CHUNK_SIZE, parseInt(ev.currentTarget.value))}>
                        <option key={0} value={25000}>
                            25K
                        </option>
                        <option key={1} value={50000}>
                            50K
                        </option>
                        <option key={2} value={100000}>
                            100K
                        </option>
                        <option key={3} value={250000}>
                            250K
                        </option>
                        <option key={4} value={500000}>
                            500K
                        </option>
                        <option key={5} value={1000000}>
                            1M
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.PERFORMANCE, "Control map resolution", PreferenceKeys.PERFORMANCE_CONTOUR_CONTROL_MAP_WIDTH)}>
                    <HTMLSelect value={preference.contourControlMapWidth} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_CONTOUR_CONTROL_MAP_WIDTH, parseInt(ev.currentTarget.value))}>
                        <option key={0} value={128}>
                            128&times;128 (128 KB)
                        </option>
                        <option key={1} value={256}>
                            256&times;256 (512 KB)
                        </option>
                        <option key={2} value={512}>
                            512&times;512 (2 MB)
                        </option>
                        <option key={3} value={1024}>
                            1024&times;1024 (8 MB)
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Stream image tiles while zooming">
                    <Switch checked={preference.shouldStreamContoursWhileZooming} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_STREAM_CONTOURS_WHILE_ZOOMING, ev.currentTarget.checked)} />
                </FormGroup>
                <FormGroup inline={true} label="Stop animation playback in">
                    <HTMLSelect value={preference.stopAnimationPlaybackMinutes} onChange={ev => preference.setPreference(PreferenceKeys.PERFORMANCE_STOP_ANIMATION_PLAYBACK_MINUTES, parseInt(ev.currentTarget.value))}>
                        <option key={0} value={5}>
                            5 minutes
                        </option>
                        <option key={1} value={10}>
                            10 minutes
                        </option>
                        <option key={2} value={15}>
                            15 minutes
                        </option>
                        <option key={3} value={20}>
                            20 minutes
                        </option>
                        <option key={4} value={30}>
                            30 minutes
                        </option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="PV preview cube size limit">
                    <div className="pv-preview-cube-size-limit">
                        {/* Remount on unit changes so Blueprint cannot write a rounded conversion back as an edit.
                            Keep the same 0.001 MB precision in either unit. */}
                        <SafeNumericInput
                            key={this.pvPreviewCubeSizeLimitUnit}
                            placeholder="PV preview cube size limit"
                            min={this.pvPreviewCubeSizeMinValue}
                            max={this.pvPreviewCubeSizeMaxValue}
                            value={this.showedPvPreviewCubeSizeLimit}
                            majorStepSize={0.5 / ConvertToGB[this.pvPreviewCubeSizeLimitUnit]}
                            minorStepSize={0.000001 / ConvertToGB[this.pvPreviewCubeSizeLimitUnit]}
                            stepSize={0.1 / ConvertToGB[this.pvPreviewCubeSizeLimitUnit]}
                            onValueChange={value => this.handlePvPreviewCubeSizeChange(value, this.pvPreviewCubeSizeLimitUnit)}
                        />
                        <HTMLSelect value={this.pvPreviewCubeSizeLimitUnit} onChange={ev => this.handlePvPreviewCubeSizeUnitChange(ev.target.value)}>
                            <option key={0} value={"MB"}>
                                MB
                            </option>
                            <option key={1} value={"GB"}>
                                GB
                            </option>
                        </HTMLSelect>
                    </div>
                </FormGroup>
            </React.Fragment>
        );

        const logEventsPanel = (
            <div className="log-event-panel">
                <FormGroup inline={true} label="Enable logged event type" className="log-event-header">
                    <Checkbox label="Select all" checked={preference.isSelectingAllLogEvents} indeterminate={preference.isSelectingIndeterminateLogEvents} onChange={() => preference.selectAllLogEvents()} />
                </FormGroup>
                <FormGroup inline={false} className="log-event-list">
                    {Event.EVENT_TYPES.sort((a, b) => Event.getNameFromType(a).localeCompare(Event.getNameFromType(b))).map(eventType => (
                        <Checkbox
                            className="log-event-checkbox"
                            key={eventType}
                            checked={preference.isEventLoggingEnabled(eventType)}
                            label={Event.getNameFromType(eventType)}
                            onChange={() => preference.setPreference(PreferenceKeys.LOG_EVENT, eventType)}
                        />
                    ))}
                </FormGroup>
            </div>
        );

        const catalogPanel = (
            <div className="panel-container">
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CATALOG, "Displayed columns", PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE)}>
                    <SafeNumericInput
                        placeholder="Default displayed columns"
                        min={preference.getMinConstraint(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE) ?? 1}
                        value={preference.catalogDisplayedColumnSize}
                        stepSize={1}
                        onValueChange={(value: number) => preference.setPreference(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE, value)}
                    />
                </FormGroup>
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.CATALOG, "Auto-select image overlay columns", PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS)}>
                    <Switch checked={preference.shouldAutoSelectImageOverlayCoordinateColumns} onChange={ev => preference.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, ev.currentTarget.checked)} />
                </FormGroup>
            </div>
        );

        let telemetryHelperText: string;

        if (preference.telemetryMode === TelemetryMode.Usage) {
            telemetryHelperText = "Operating system and browser information will be collected, as well as anonymous usage data.";
        } else if (preference.telemetryMode === TelemetryMode.Minimal) {
            telemetryHelperText = "Operating system and browser information will be collected. No usage data will be collected.";
        } else {
            telemetryHelperText = "No data will be collected.";
        }

        const telemetryPanel = (
            <div className="panel-container">
                <div className="telemetry-callout">
                    <Callout intent="primary">
                        <p>
                            CARTA can collect anonymous usage data, in order to help the development team prioritize additional features and platforms. No personal or scientific information will be collected. Please see our{" "}
                            <a rel="noopener noreferrer" href="https://cartavis.org/telemetry" target="_blank">
                                data collection policy
                            </a>{" "}
                            for more details.
                        </p>
                        {preference.telemetryUuid && (
                            <div className="telemetry-id-text">
                                <p>Anonymous user ID: {appStore.telemetryService.decodedUserId}</p>
                                <Button variant="minimal" intent="primary" icon="clipboard" onClick={this.handleUserIdCopied} />
                            </div>
                        )}
                    </Callout>
                </div>
                <FormGroup inline={true} label="Telemetry mode" helperText={telemetryHelperText} className="telemetry-mode-form-group">
                    <HTMLSelect value={preference.telemetryMode} onChange={ev => preference.setPreference(PreferenceKeys.TELEMETRY_MODE, ev.currentTarget.value)}>
                        <option value={TelemetryMode.None}>Disabled</option>
                        <option value={TelemetryMode.Minimal}>Minimal</option>
                        <option value={TelemetryMode.Usage}>Full</option>
                    </HTMLSelect>
                </FormGroup>
                <FormGroup inline={true} label="Log telemetry output">
                    <Switch checked={preference.isTelemetryLogging} onChange={ev => preference.setPreference(PreferenceKeys.TELEMETRY_LOGGING, ev.currentTarget.checked)} />
                </FormGroup>
            </div>
        );

        const compatibilityPanel = (
            <div className="panel-container">
                <FormGroup inline={true} label={sessionLabel(PreferenceDialogTabs.COMPATIBILITY, "AIPS cube beam support", PreferenceKeys.COMPATIBILITY_AIPS_BEAM_SUPPORT)}>
                    <Switch checked={preference.hasAipsBeamSupport} onChange={ev => preference.setPreference(PreferenceKeys.COMPATIBILITY_AIPS_BEAM_SUPPORT, ev.currentTarget.checked)} />
                </FormGroup>
            </div>
        );

        const statisticsPanel = (
            <FormGroup className="statistics-panel" label="Extra quantities">
                {EXTRA_STATISTICS_GROUPS.map(group => (
                    <Checkbox className="statistics-checkbox" key={group.label} checked={preference.isExtraStatisticsGroupSelected(group.types)} label={group.label} onChange={() => preference.toggleExtraStatisticsGroup(group.types)} />
                ))}
            </FormGroup>
        );

        const className = classNames("preference-dialog", {[Classes.DARK]: appStore.isDarkTheme});

        const dialogProps: DialogProps = {
            icon: "wrench",
            backdropClassName: "minimal-dialog-backdrop",
            className: className,
            canOutsideClickClose: false,
            lazy: true,
            isOpen: appStore.dialogStore.dialogVisible.get(DialogId.Preference) || false,
            title: "Preferences"
        };

        // The values that a workspace set, which the tabs do not show, such as the settings of a widget.
        const {hiddenKeys: hiddenSessionKeys, hasMarkedValues} = splitSessionKeys(preference.sessionPreferences.keys(), shownKeys);

        return (
            <DraggableDialogComponent
                dialogProps={dialogProps}
                helpType={HelpType.PREFERENCES}
                minWidth={PreferenceDialogComponent.MinWidth}
                minHeight={PreferenceDialogComponent.MinHeight}
                defaultWidth={PreferenceDialogComponent.DefaultWidth}
                defaultHeight={PreferenceDialogComponent.DefaultHeight}
                isResizingEnabled={true}
                dialogId={DialogId.Preference}
            >
                <div className={Classes.DIALOG_BODY}>
                    <Tabs id="preferenceTabs" vertical={true} selectedTabId={this.selectedTab} onChange={this.setSelectedTab}>
                        <Tab id={PreferenceDialogTabs.GLOBAL} title={tabTitle(PreferenceDialogTabs.GLOBAL, "Global")} panel={<ScrollShadow>{globalPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.RENDER_CONFIG} title={tabTitle(PreferenceDialogTabs.RENDER_CONFIG, "Render Configuration")} panel={<ScrollShadow>{renderConfigPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.CONTOUR_CONFIG} title={tabTitle(PreferenceDialogTabs.CONTOUR_CONFIG, "Contour Configuration")} panel={<ScrollShadow>{contourConfigPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG} title={tabTitle(PreferenceDialogTabs.VECTOR_OVERLAY_CONFIG, "Vector Overlay Configuration")} panel={<ScrollShadow>{vectorOverlayConfigPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.WCS_OVERLAY_CONFIG} title={tabTitle(PreferenceDialogTabs.WCS_OVERLAY_CONFIG, "WCS and Image Overlay")} panel={<ScrollShadow>{overlayConfigPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.LAYOUT} title={tabTitle(PreferenceDialogTabs.LAYOUT, "Layout")} panel={<ScrollShadow>{layoutPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.CATALOG} title={tabTitle(PreferenceDialogTabs.CATALOG, "Catalog")} panel={<ScrollShadow>{catalogPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.STATISTICS} title={tabTitle(PreferenceDialogTabs.STATISTICS, "Statistics")} panel={<ScrollShadow>{statisticsPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.REGION} title={tabTitle(PreferenceDialogTabs.REGION, "Region")} panel={<ScrollShadow>{regionSettingsPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.ANNOTATION} title={tabTitle(PreferenceDialogTabs.ANNOTATION, "Annotation")} panel={<ScrollShadow>{annotationSettingsPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.PERFORMANCE} title={tabTitle(PreferenceDialogTabs.PERFORMANCE, "Performance")} panel={<ScrollShadow>{performancePanel}</ScrollShadow>} />
                        {process.env.PUBLIC_REACT_APP_SKIP_TELEMETRY !== "true" && (
                            <Tab id={PreferenceDialogTabs.TELEMETRY} title={tabTitle(PreferenceDialogTabs.TELEMETRY, "Telemetry")} panel={<ScrollShadow>{telemetryPanel}</ScrollShadow>} />
                        )}
                        <Tab id={PreferenceDialogTabs.COMPATIBILITY} title={tabTitle(PreferenceDialogTabs.COMPATIBILITY, "Compatibility")} panel={<ScrollShadow>{compatibilityPanel}</ScrollShadow>} />
                        <Tab id={PreferenceDialogTabs.LOG_EVENT} title={tabTitle(PreferenceDialogTabs.LOG_EVENT, "Log Events")} panel={<ScrollShadow>{logEventsPanel}</ScrollShadow>} />
                    </Tabs>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    {/* The dialog shows the values in effect, so say when a workspace set some of them for this session. */}
                    {preference.hasSessionPreferences && (
                        <div className="session-preferences-note" data-testid="preference-dialog-session-note">
                            <span className="session-preferences-text">
                                {hasMarkedValues ? (
                                    <>
                                        Values marked with <SessionValueIcon /> come from the workspace, for this session only, and are not saved as your preferences.
                                    </>
                                ) : (
                                    "Some values come from the workspace, for this session only, and are not saved as your preferences. They are in other widgets and dialogs:"
                                )}
                                {hiddenSessionKeys.length > 0 && (
                                    <>
                                        {" "}
                                        <PopoverNext
                                            placement="top"
                                            content={
                                                <div className="session-value-popover">
                                                    {hiddenSessionKeys.map(key => (
                                                        <div key={key}>{SESSION_PREFERENCES[key]?.label ?? key}</div>
                                                    ))}
                                                </div>
                                            }
                                        >
                                            {/* A span, not a link, so that the popover opens it with Enter and Space. The popover leaves Enter on a link to the browser, and a link without an address does nothing. */}
                                            <span className="session-preferences-hidden" role="button" tabIndex={0} data-testid="preference-dialog-session-hidden">
                                                {hasMarkedValues ? `${hiddenSessionKeys.length} more in other widgets and dialogs` : `${hiddenSessionKeys.length} values`}
                                            </span>
                                        </PopoverNext>
                                    </>
                                )}
                            </span>
                            <Tooltip
                                content="Stop using the workspace values, in all tabs, widgets and dialogs. The image view may change, such as its panels or pixel grid. Open the workspace again to get them back."
                                position={Position.TOP}
                                popoverClassName="preference-footer-tooltip"
                            >
                                <AnchorButton onClick={preference.clearSessionPreferences} data-testid="preference-dialog-use-own-button">
                                    Use my preferences
                                </AnchorButton>
                            </Tooltip>
                        </div>
                    )}
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <Tooltip content="Reset this tab to the CARTA defaults. This also removes your preferences and the workspace values in this tab." position={Position.TOP} popoverClassName="preference-footer-tooltip">
                            <AnchorButton intent={Intent.WARNING} icon={"refresh"} onClick={this.reset} text="Restore defaults" />
                        </Tooltip>
                    </div>
                </div>
            </DraggableDialogComponent>
        );
    }
}
