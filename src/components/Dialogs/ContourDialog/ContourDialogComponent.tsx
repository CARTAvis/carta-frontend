import * as React from "react";
import {Alert, AnchorButton, Button, Classes, type DialogProps, FormGroup, HTMLSelect, Intent, MenuItem, NonIdealState, Tab, Tabs, TagInput, Tooltip} from "@blueprintjs/core";
import {Select} from "@blueprintjs/select";
import {CARTA} from "carta-protobuf";
import classNames from "classnames";
import * as _ from "lodash";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, reaction, runInAction} from "mobx";
import {observer} from "mobx-react";

import {DraggableDialogComponent, TaskProgressDialogComponent} from "components/Dialogs";
import {genMeanRmsMarkers, LinePlotComponent, type LinePlotComponentProps, SafeNumericInput, SCALING_POPOVER_PROPS, ScrollShadow} from "components/Shared";
import {ContourDialogTabs, DialogId, HelpType} from "enums";
import {CustomIcon} from "icons/CustomIcons";
import {type WorkspaceContourDialogSettings, type WorkspaceContourGeneratorSettings} from "models";
import {AppStore, type DialogSettings} from "stores";
import {type FrameStore} from "stores/Frame";
import {RenderConfigWidgetStore} from "stores/Widgets";
import {getColorForTheme, getHistogramPlotData, type HistogramPlotData, toExponential, toFixed} from "utilities";

import {ContourGeneratorPanelComponent} from "./ContourGeneratorPanel/ContourGeneratorPanelComponent";
import {ContourStylePanelComponent} from "./ContourStylePanel/ContourStylePanelComponent";

import "./ContourDialogComponent.scss";

/* eslint-disable @typescript-eslint/naming-convention */
const DataSourceSelect = Select<FrameStore>;
const HistogramSelect = Select<boolean>;
/* eslint-enable @typescript-eslint/naming-convention */

@observer
export class ContourDialogComponent extends React.Component {
    @observable shouldShowCubeHistogramAlert: boolean = false;
    @observable levels: number[] = [];
    @observable smoothingMode: CARTA.SmoothingMode = CARTA.SmoothingMode.NoSmoothing;
    @observable smoothingFactor: number = 0;

    private static readonly DefaultWidth = 600;
    private static readonly DefaultHeight = 700;
    private static readonly MinWidth = 425;
    private static readonly MinHeight = 450;

    private readonly widgetStore: RenderConfigWidgetStore;
    private cachedHistogram: CARTA.Histogram.$Properties | undefined;
    private readonly disposers: IReactionDisposer[] = [];
    private readonly unregisterSettingsHandler: () => void;
    /** Changing the key mounts the level generator again, so that it starts from its first values. */
    @observable private generatorPanelKey = 0;
    private generatorPanel: ContourGeneratorPanelComponent | null = null;
    private pendingGeneratorSettings: WorkspaceContourGeneratorSettings | undefined;

    constructor(props: {appStore: AppStore}) {
        super(props);

        this.widgetStore = new RenderConfigWidgetStore();
        this.setDefaultContourParameters();

        makeObservable(this);

        this.unregisterSettingsHandler = AppStore.Instance.dialogStore.registerSettingsHandler(DialogId.Contour, {capture: this.captureUnappliedSettings, apply: this.applyUnappliedSettings});
        this.disposers.push(
            autorun(() => {
                const appStore = AppStore.Instance;
                if (appStore.contourDataSource) {
                    const newHist = appStore.contourDataSource.renderConfig.contourHistogram;
                    if (newHist !== this.cachedHistogram) {
                        this.cachedHistogram = newHist;
                        this.widgetStore.clearXYBounds();
                    }
                }
                const widgetStore = this.widgetStore;
                if (widgetStore) {
                    const currentData = this.plotData;
                    if (currentData) {
                        widgetStore.initXYBoundaries(currentData.xMin, currentData.xMax, currentData.yMin, currentData.yMax);
                    }
                }
            }),
            // Show the levels and the smoothing of the image again when they change, not only when the
            // dialog shows another image. A workspace restore applies them after the image is open.
            reaction(
                () => {
                    const config = AppStore.Instance.contourDataSource?.contourConfig;
                    return [AppStore.Instance.contourDataSource, config?.levels, config?.smoothingMode, config?.smoothingFactor] as const;
                },
                ([dataSource], [previousDataSource]) => {
                    if (dataSource !== previousDataSource) {
                        this.widgetStore.clearXYBounds();
                    }
                    this.setDefaultContourParameters();
                }
            ),
            // A restored image can use the cube histogram for its contour levels while nothing has asked
            // the backend for it yet. Ask for it when the contour dialog is open, because the dialog
            // generates the levels from it.
            reaction(
                () => {
                    const appStore = AppStore.Instance;
                    const renderConfig = appStore.contourDataSource?.renderConfig;
                    const isWaiting =
                        appStore.dialogStore.dialogVisible.get(DialogId.Contour) &&
                        !appStore.isLoadingWorkspace &&
                        renderConfig?.isUsingCubeHistogramContours &&
                        !renderConfig.isCubeHistogramRequested &&
                        renderConfig.cubeHistogramProgress < 1.0;
                    return isWaiting ? appStore.contourDataSource?.frameInfo.fileId : undefined;
                },
                fileId => {
                    if (fileId !== undefined) {
                        AppStore.Instance.requestCubeHistogram(fileId);
                    }
                },
                {fireImmediately: true}
            )
        );
    }

    componentWillUnmount() {
        this.unregisterSettingsHandler();
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    /**
     * Returns the levels and the smoothing when they differ from the settings of the image, and the
     * values of the level generator that the user changed while the dialog is open.
     */
    private captureUnappliedSettings = (): DialogSettings | undefined => {
        const appStore = AppStore.Instance;
        const dataSource = appStore.contourDataSource;
        if (!dataSource) {
            return undefined;
        }
        const config = dataSource.contourConfig;
        const hasChangedLevels = !_.isEqual(config.levels, this.levels) || config.smoothingMode !== this.smoothingMode || config.smoothingFactor !== this.smoothingFactor;
        const generator = appStore.dialogStore.dialogVisible.get(DialogId.Contour) ? this.generatorPanel?.toSettings() : undefined;
        if (!hasChangedLevels && !generator) {
            return undefined;
        }
        return {frame: dataSource, values: {levels: this.levels.slice(), smoothingMode: this.smoothingMode, smoothingFactor: this.smoothingFactor, ...(generator ? {generator} : {})}};
    };

    /**
     * Shows the settings of the image, and then the settings that a workspace saved for it. The level
     * generator starts again from its first values, and takes the saved values when the dialog is open.
     */
    @action private applyUnappliedSettings = (settings: DialogSettings | undefined) => {
        this.setDefaultContourParameters();
        this.pendingGeneratorSettings = undefined;
        this.generatorPanelKey++;
        const appStore = AppStore.Instance;
        if (!settings || settings.frame !== appStore.contourDataSource) {
            return;
        }
        const values = settings.values as Partial<WorkspaceContourDialogSettings>;
        const isFiniteNumber = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
        if (Array.isArray(values.levels) && values.levels.every(isFiniteNumber)) {
            this.levels = values.levels.slice();
        }
        if (isFiniteNumber(values.smoothingMode) && Object.values(CARTA.SmoothingMode).includes(values.smoothingMode)) {
            this.smoothingMode = values.smoothingMode;
        }
        if (isFiniteNumber(values.smoothingFactor)) {
            this.smoothingFactor = values.smoothingFactor;
        }
        if (values.generator && typeof values.generator === "object" && appStore.dialogStore.dialogVisible.get(DialogId.Contour)) {
            this.pendingGeneratorSettings = values.generator;
        }
    };

    private setGeneratorPanel = (panel: ContourGeneratorPanelComponent | null) => {
        this.generatorPanel = panel;
        if (panel && this.pendingGeneratorSettings) {
            panel.applySettings(this.pendingGeneratorSettings);
            this.pendingGeneratorSettings = undefined;
        }
    };

    @action setDefaultContourParameters() {
        const appStore = AppStore.Instance;
        const dataSource = appStore.contourDataSource;
        if (dataSource) {
            this.levels = dataSource.contourConfig.levels.slice();
            this.smoothingMode = dataSource.contourConfig.smoothingMode;
            this.smoothingFactor = dataSource.contourConfig.smoothingFactor;
        } else {
            this.levels = [];
            this.smoothingMode = appStore.preferenceStore.contourSmoothingMode;
            this.smoothingFactor = appStore.preferenceStore.contourSmoothingFactor;
        }
    }

    @computed get currentContourConfig() {
        const dataSource = AppStore.Instance.contourDataSource;
        if (!dataSource) {
            return {
                levels: this.levels,
                smoothingMode: this.smoothingMode,
                smoothingFactor: this.smoothingFactor,
                colormapEnabled: false,
                colormap: "",
                color: "",
                thickness: 1,
                visible: true,
                dashMode: ""
            };
        }
        return {
            levels: this.levels,
            smoothingMode: this.smoothingMode,
            smoothingFactor: this.smoothingFactor,
            colormapEnabled: dataSource.contourConfig.isColormapEnabled,
            colormap: dataSource.contourConfig.colormap,
            color: dataSource.contourConfig.color,
            thickness: dataSource.contourConfig.thickness,
            visible: dataSource.contourConfig.isVisible,
            dashMode: dataSource.contourConfig.dashMode
        };
    }

    @computed get hasContourConfigChanged(): boolean {
        const dataSource = AppStore.Instance.contourDataSource;
        if (!dataSource) {
            return false;
        }
        const config = dataSource.contourConfig;
        const currentConfig = this.currentContourConfig;
        return (
            !_.isEqual(config.levels, currentConfig.levels) ||
            config.smoothingMode !== currentConfig.smoothingMode ||
            config.smoothingFactor !== currentConfig.smoothingFactor ||
            config.isColormapEnabled !== currentConfig.colormapEnabled ||
            config.colormap !== currentConfig.colormap ||
            config.color !== currentConfig.color ||
            config.thickness !== currentConfig.thickness ||
            config.isVisible !== currentConfig.visible ||
            config.dashMode !== currentConfig.dashMode
        );
    }

    @computed get plotData(): HistogramPlotData | null {
        const histogram = AppStore.Instance.contourDataSource?.renderConfig.contourHistogram;
        const {isAutoScaledX, minX, maxX} = this.widgetStore;
        return getHistogramPlotData(histogram, !isAutoScaledX && minX != null && maxX != null ? {min: minX, max: maxX} : undefined);
    }

    private renderDataSourceSelectItem = (frame: FrameStore, {handleClick, modifiers, query}) => {
        if (!frame) {
            return null;
        }
        return <MenuItem text={frame.filename} onClick={handleClick} key={frame.frameInfo.fileId} />;
    };

    private renderHistogramSelectItem = (isCube: boolean, {handleClick, modifiers, query}) => {
        return <MenuItem text={isCube ? "Per-cube" : "Per-channel"} onClick={handleClick} key={isCube ? "cube" : "channel"} />;
    };

    private handleHistogramChange = (shouldUseCubeHistogram: boolean) => {
        const appStore = AppStore.Instance;
        if (!appStore || !appStore.contourDataSource) {
            return;
        }
        if (shouldUseCubeHistogram && !appStore.contourDataSource.renderConfig.cubeHistogram) {
            // skip alert and warning for HDF5 files
            if (appStore.contourDataSource.frameInfo.fileFeatureFlags & CARTA.FileFeatureFlags.CUBE_HISTOGRAMS) {
                this.handleAlertConfirm();
            } else {
                this.shouldShowCubeHistogramAlert = true;
            }
        } else {
            appStore.contourDataSource.renderConfig.setUseCubeHistogramContours(shouldUseCubeHistogram);
        }
    };

    private handleAlertConfirm = () => {
        const appStore = AppStore.Instance;
        const dataSource = appStore.contourDataSource;
        if (dataSource && dataSource.renderConfig) {
            dataSource.renderConfig.setUseCubeHistogramContours(true);
            if (dataSource.renderConfig.cubeHistogramProgress < 1.0) {
                appStore.requestCubeHistogram(dataSource.frameInfo.fileId);
            }
        }
        this.shouldShowCubeHistogramAlert = false;
    };

    private handleAlertCancel = () => {
        this.shouldShowCubeHistogramAlert = false;
    };

    private handleCubeHistogramCancelled = () => {
        const appStore = AppStore.Instance;
        const dataSource = appStore.contourDataSource;
        if (dataSource?.renderConfig) {
            dataSource.renderConfig.setUseCubeHistogramContours(false);
        }
        appStore.cancelCubeHistogramRequest(dataSource?.frameInfo.fileId);
    };

    private handleApplyContours = () => {
        const dataSource = AppStore.Instance.contourDataSource;
        if (dataSource) {
            dataSource.contourConfig.setContourConfiguration(this.levels.slice(), this.smoothingMode, this.smoothingFactor);
            dataSource.applyContours();
        }
    };

    private handleClearContours = () => {
        const appStore = AppStore.Instance;

        if (!appStore.contourDataSource) {
            return;
        }

        appStore.contourDataSource.clearContours();
    };

    @action private handleGraphClicked = (x: number) => {
        this.levels.push(x);
        this.levels.sort((a, b) => a - b);
    };

    private handleGraphRightClicked = (x: number) => {
        let closestIndex = -1;
        let minDistance = Number.MAX_VALUE;

        // Find closest level
        for (let i = 0; i < this.levels.length; i++) {
            const currentDist = Math.abs(x - this.levels[i]);
            if (currentDist < minDistance) {
                minDistance = currentDist;
                closestIndex = i;
            }
        }

        // remove it from the array
        if (closestIndex >= 0) {
            this.levels = this.levels.filter((v, i) => i !== closestIndex);
        }
    };

    @action private handleLevelAdded = (values: string[]) => {
        try {
            for (const valueString of values) {
                const val = parseFloat(valueString);
                if (isFinite(val)) {
                    this.levels.push(val);
                    this.levels.sort((a, b) => a - b);
                }
            }
        } catch (e) {
            console.log(e);
        }
    };

    /** The indices of the levels in the order of the tags. A drag can move a level past others, and `levels` keeps its order. */
    private getSortedLevelIndices = (): number[] => {
        return this.levels.map((_level, index) => index).sort((a, b) => this.levels[a] - this.levels[b]);
    };

    @action private handleLevelRemoved = (value: string, tagIndex: number) => {
        const index = this.getSortedLevelIndices()[tagIndex];
        this.levels = this.levels.filter((v, i) => i !== index);
    };

    @action private handleLevelDragged = (index: number) => (val: number) => {
        if (index >= 0 && index < this.levels.length) {
            this.levels[index] = val;
        }
    };

    @action private handleLevelsGenerated = (levels: number[]) => {
        this.levels = levels.slice();
    };

    public render() {
        const appStore = AppStore.Instance;
        const className = classNames("contour-dialog", {[Classes.DARK]: appStore.isDarkTheme});

        const dialogProps: DialogProps = {
            icon: <CustomIcon icon="contour" size={CustomIcon.SIZE_LARGE} />,
            backdropClassName: "minimal-dialog-backdrop",
            canOutsideClickClose: false,
            lazy: true,
            isOpen: appStore.dialogStore.dialogVisible.get(DialogId.Contour) ?? false,
            className: className,
            canEscapeKeyClose: true,
            title: "Contour Configuration"
        };

        if (!appStore || !appStore.contourDataSource) {
            return (
                <DraggableDialogComponent
                    dialogProps={dialogProps}
                    helpType={HelpType.CONTOUR}
                    defaultWidth={ContourDialogComponent.DefaultWidth}
                    defaultHeight={ContourDialogComponent.DefaultHeight}
                    minWidth={ContourDialogComponent.MinWidth}
                    minHeight={ContourDialogComponent.MinHeight}
                    isResizingEnabled={true}
                    dialogId={DialogId.Contour}
                >
                    <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                </DraggableDialogComponent>
            );
        }

        const dataSource = appStore.contourDataSource;

        let unitString = "Value";
        if (dataSource.headerUnit) {
            unitString = `Value (${dataSource.headerUnit})`;
        }

        const linePlotProps: LinePlotComponentProps = {
            xLabel: unitString,
            isDarkMode: appStore.isDarkTheme,
            isLogY: this.widgetStore.isLogScaleY,
            plotType: this.widgetStore.plotType,
            shouldShowYAxisTicks: false,
            shouldShowYAxisLabel: false,
            graphClicked: this.handleGraphClicked,
            graphRightClicked: this.handleGraphRightClicked,
            graphZoomedX: this.widgetStore.setXBounds,
            graphZoomedY: this.widgetStore.setYBounds,
            graphZoomedXY: this.widgetStore.setXYBounds,
            graphZoomReset: this.widgetStore.clearXYBounds,
            shouldScrollZoom: true,
            borderWidth: this.widgetStore.lineWidth,
            pointRadius: this.widgetStore.linePlotPointSize,
            zeroLineWidth: 2
        };

        const currentPlotData = this.plotData;
        if (currentPlotData) {
            // set line color
            const primaryLineColor = getColorForTheme(this.widgetStore.primaryLineColor);
            linePlotProps.lineColor = primaryLineColor;

            // Determine scale in X and Y directions. If auto-scaling, use the bounds of the current data
            if (this.widgetStore.isAutoScaledX) {
                const minVal = Math.min(currentPlotData.xMin, ...this.levels);
                const maxVal = Math.max(currentPlotData.xMax, ...this.levels);
                const xRange = maxVal - minVal;
                linePlotProps.xMin = minVal - 0.01 * xRange;
                linePlotProps.xMax = maxVal + 0.01 * xRange;
            } else {
                linePlotProps.xMin = this.widgetStore.minX;
                linePlotProps.xMax = this.widgetStore.maxX;
            }

            if (this.widgetStore.isAutoScaledY) {
                linePlotProps.yMin = currentPlotData.yMin;
                linePlotProps.yMax = currentPlotData.yMax;
            } else {
                linePlotProps.yMin = this.widgetStore.minY;
                linePlotProps.yMax = this.widgetStore.maxY;
            }
            // Fix log plot min bounds for entries with zeros in them
            if (this.widgetStore.isLogScaleY && linePlotProps.yMin != null && linePlotProps.yMin <= 0) {
                linePlotProps.yMin = 0.5;
            }

            linePlotProps.data = currentPlotData.values;
        }

        const hasLevels = this.levels && this.levels.filter(level => isFinite(level)).length;

        if (hasLevels) {
            linePlotProps.markers = this.levels.map((level, index) => ({
                value: level,
                id: `marker-${index}`,
                draggable: true,
                dragMove: this.handleLevelDragged(index),
                horizontal: false
            }));
        } else {
            linePlotProps.markers = [];
        }

        if (this.widgetStore.isMeanRmsVisible) {
            linePlotProps.markers.push(...genMeanRmsMarkers(dataSource.renderConfig.contourHistogram, appStore.isDarkTheme));
        }

        const sortedLevels = this.getSortedLevelIndices()
            .map(index => this.levels[index])
            .map(level => (Math.abs(level) < 0.1 ? toExponential(level, 2) : toFixed(level, 2)));

        const levelPanel = (
            <div className="contour-level-panel">
                {dataSource.frameInfo.fileInfoExtended.depth > 1 && (
                    <FormGroup label={"Histogram"} inline={true}>
                        <HistogramSelect
                            activeItem={dataSource.renderConfig.isUsingCubeHistogramContours}
                            popoverProps={SCALING_POPOVER_PROPS}
                            filterable={false}
                            items={[true, false]}
                            onItemSelect={this.handleHistogramChange}
                            itemRenderer={this.renderHistogramSelectItem}
                        >
                            <Button text={dataSource.renderConfig.isUsingCubeHistogramContours ? "Per-cube" : "Per-channel"} endIcon="double-caret-vertical" alignText={"right"} />
                        </HistogramSelect>
                    </FormGroup>
                )}
                <div className="histogram-plot">
                    <LinePlotComponent {...linePlotProps} />
                </div>
                <ContourGeneratorPanelComponent key={this.generatorPanelKey} ref={this.setGeneratorPanel} frame={dataSource} generatorType={appStore.preferenceStore.contourGeneratorType} onLevelsGenerated={this.handleLevelsGenerated} />
                <div className="contour-level-panel-levels" data-testid="contour-config-level-input-form">
                    <FormGroup label={"Levels"} inline={true}>
                        <TagInput
                            addOnBlur={true}
                            fill={true}
                            tagProps={{
                                minimal: true
                            }}
                            onAdd={this.handleLevelAdded}
                            onRemove={this.handleLevelRemoved}
                            values={sortedLevels}
                        />
                    </FormGroup>
                </div>
            </div>
        );

        const configPanel = (
            <div className="contour-config-panel">
                <FormGroup inline={true} label="Smoothing mode">
                    <HTMLSelect value={this.smoothingMode} onChange={ev => runInAction(() => (this.smoothingMode = Number(ev.currentTarget.value)))}>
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
                <FormGroup inline={true} label="Smoothing factor">
                    <SafeNumericInput
                        placeholder="Smoothing factor"
                        min={1}
                        max={33}
                        value={this.smoothingFactor}
                        majorStepSize={1}
                        stepSize={1}
                        onValueChange={val =>
                            runInAction(() => {
                                this.smoothingFactor = val;
                            })
                        }
                    />
                </FormGroup>
            </div>
        );

        return (
            <DraggableDialogComponent
                dialogProps={dialogProps}
                helpType={HelpType.CONTOUR}
                defaultWidth={ContourDialogComponent.DefaultWidth}
                defaultHeight={ContourDialogComponent.DefaultHeight}
                minWidth={ContourDialogComponent.MinWidth}
                minHeight={ContourDialogComponent.MinHeight}
                isResizingEnabled={true}
                dialogId={DialogId.Contour}
            >
                <div className={Classes.DIALOG_BODY}>
                    <ScrollShadow>
                        <FormGroup className={"source-menu"} inline={true} label="Data source">
                            <DataSourceSelect
                                activeItem={dataSource}
                                onItemSelect={appStore.setContourDataSource}
                                popoverProps={{minimal: true, position: "bottom"}}
                                filterable={false}
                                items={appStore.frames}
                                itemRenderer={this.renderDataSourceSelectItem}
                                disabled={appStore.animatorStore.isAnimationActive}
                                fill={true}
                            >
                                <Button text={dataSource.filename} endIcon="double-caret-vertical" alignText={"right"} disabled={appStore.animatorStore.isAnimationActive} />
                            </DataSourceSelect>
                            <Tooltip content={appStore.isFrameLockedToContour ? "Data source is locked to active image" : "Data source is independent of active image"}>
                                <AnchorButton className="lock-button" icon={appStore.isFrameLockedToContour ? "lock" : "unlock"} variant="minimal" onClick={appStore.toggleFrameContourLock} />
                            </Tooltip>
                        </FormGroup>
                        <Tabs selectedTabId={appStore.dialogStore.selectedTabOf(DialogId.Contour) ?? ContourDialogTabs.Levels} onChange={tab => appStore.dialogStore.selectTab(DialogId.Contour, tab)} renderActiveTabPanelOnly={false}>
                            <Tab id={ContourDialogTabs.Levels} title="Levels" panel={levelPanel} panelClassName="contour-level-panel" data-testid="contour-dailog-level-tab-title" />
                            <Tab id={ContourDialogTabs.Configuration} title="Configuration" panel={configPanel} panelClassName="contour-config-panel" data-testid="contour-dailog-config-tab-title" />
                            <Tab id={ContourDialogTabs.Styling} title="Styling" panel={<ContourStylePanelComponent frame={dataSource} darkTheme={appStore.isDarkTheme} />} data-testid="contour-dailog-styling-tab-title" />
                        </Tabs>
                    </ScrollShadow>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton intent={Intent.WARNING} onClick={this.handleClearContours} disabled={!dataSource.contourConfig.isEnabled} text="Clear" />
                        <AnchorButton
                            intent={Intent.SUCCESS}
                            onClick={this.handleApplyContours}
                            disabled={!hasLevels || (!this.hasContourConfigChanged && dataSource.contourConfig.isEnabled)}
                            text="Apply"
                            data-testid="contour-config-apply-button"
                        />
                    </div>
                </div>
                <Alert
                    className={classNames({[Classes.DARK]: appStore.isDarkTheme})}
                    icon={"time"}
                    isOpen={this.shouldShowCubeHistogramAlert}
                    onCancel={this.handleAlertCancel}
                    onConfirm={this.handleAlertConfirm}
                    cancelButtonText={"Cancel"}
                >
                    <p>Calculating a cube histogram may take a long time, depending on the size of the file. Are you sure you want to continue?</p>
                </Alert>
                <TaskProgressDialogComponent
                    isOpen={dataSource.renderConfig.isUsingCubeHistogramContours && dataSource.renderConfig.isCubeHistogramRequested && dataSource.renderConfig.cubeHistogramProgress < 1.0 && !appStore.isLoadingWorkspace}
                    progress={dataSource.renderConfig.cubeHistogramProgress}
                    timeRemaining={appStore.estimatedTaskRemainingTime ?? 0}
                    cancellable={true}
                    onCancel={this.handleCubeHistogramCancelled}
                    text={"Calculating cube histogram"}
                />
            </DraggableDialogComponent>
        );
    }
}
