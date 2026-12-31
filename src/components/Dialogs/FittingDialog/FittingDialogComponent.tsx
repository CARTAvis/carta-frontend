import * as React from "react";
import {Pane, SplitPane} from "react-split-pane";
import {AnchorButton, ButtonGroup, Classes, Collapse, type DialogProps, Divider, FormGroup, HTMLSelect, Intent, NonIdealState, Position, Pre, Switch, Tab, Tabs, Text, Tooltip} from "@blueprintjs/core";
import classNames from "classnames";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {DraggableDialogComponent, TaskProgressDialogComponent} from "components/Dialogs";
import {ClearableNumericInputComponent, CoordinateComponent, CoordNumericInput, ImageCoordNumericInput, ImageSelect, SafeNumericInput, ScrollShadow, Slider} from "components/Shared";
import {CoordinateMode, DialogId, FittingResultTabs, HelpType, InputType} from "enums";
import {CustomIcon} from "icons/CustomIcons";
import {Point2D, WCSPoint2D} from "models";
import {AppStore} from "stores";
import {exportTxtFile, getExportFileName} from "utilities";

import "./FittingDialogComponent.scss";

@observer
export class FittingDialogComponent extends React.Component {
    @observable private isMouseEntered: boolean = false;

    /** Records the height of the fitting settings in the dialog store, so that a workspace saves it. */
    private onSplitResizeEnd = (sizes: number[]) => {
        const total = (sizes[0] ?? 0) + (sizes[1] ?? 0);
        if (total > 0) {
            AppStore.Instance.dialogStore.fittingSettingsHeight = Math.min(Math.max(Math.round((sizes[0] / total) * 1000) / 10, 0), 100);
        }
    };

    private setFittingResultTabId = (tabId: FittingResultTabs) => {
        AppStore.Instance.dialogStore.selectTab(DialogId.Fitting, tabId);
    };

    @action private onMouseEnter = () => {
        this.isMouseEntered = true;
    };

    @action private onMouseLeave = () => {
        this.isMouseEntered = false;
    };

    private static readonly DefaultWidth = 525;
    private static readonly DefaultHeight = 600;
    private static readonly MinWidth = 375;
    private static readonly MinHeight = 250;
    /** The height of the fitting settings when the dialog opens, in percent of the area below the data source. */
    private static readonly SettingsHeightDefault = 45;

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    private renderParamCoordInput = (inputType: InputType, value: number, customPlaceholder: string, onValueChange, valueWcs: string, onValueChangeWcs) => {
        return (
            <CoordNumericInput
                frame={AppStore.Instance.imageFittingStore.effectiveFrame}
                coord={AppStore.Instance.imageFittingStore.coordinate}
                inputType={inputType}
                value={value}
                onChange={onValueChange}
                valueWcs={valueWcs}
                onChangeWcs={onValueChangeWcs}
                wcsDisabled={!AppStore.Instance.imageFittingStore?.effectiveFrame?.hasSquareWorldPixels}
                customPlaceholder={customPlaceholder}
            />
        );
    };

    private renderParamInput = (value: number, placeholder: string, onValueChange) => {
        return <ImageCoordNumericInput value={value} customPlaceholder={placeholder} onChange={onValueChange} />;
    };

    private renderLockButton = (isFixed: boolean, toggleFixed, testid: string) => {
        return <AnchorButton className="lock-button" onClick={toggleFixed} icon={isFixed ? "lock" : "unlock"} data-testid={"image-fitting-" + testid + "-lock-button"} />;
    };

    private renderInfoString = (point: Point2D, pointWcs: WCSPoint2D | null) => {
        const isImgCoordinates = AppStore.Instance.overlaySettings.isImgCoordinates;
        return (
            <span className="info-string">
                {AppStore.Instance.imageFittingStore.coordinate === CoordinateMode.Image
                    ? `WCS: ${!isImgCoordinates && (pointWcs?.x !== undefined || pointWcs?.y !== undefined) ? WCSPoint2D.toString(pointWcs) : "-"}`
                    : `Image: ${isFinite(point?.x) || isFinite(point?.y) ? Point2D.toString(point, "px", 3) : "-"}`}
            </span>
        );
    };

    private exportResult = () => {
        const content = AppStore.Instance.imageFittingStore.effectiveFrame?.fittingResult;
        if (content) {
            const fileName = getExportFileName(AppStore.Instance.imageFittingStore.effectiveFrame?.filename ?? "unknown", "2D_Fitting_Result");
            exportTxtFile(fileName, content);
        }
    };

    private exportFullLog = () => {
        const content = AppStore.Instance.imageFittingStore.effectiveFrame?.fittingLog;
        if (content) {
            const fileName = getExportFileName(AppStore.Instance.imageFittingStore.effectiveFrame?.filename ?? "unknown", "2D_Fitting_Full_Log");
            exportTxtFile(fileName, content);
        }
    };

    render() {
        const appStore = AppStore.Instance;
        const fittingStore = appStore.imageFittingStore;
        const component = fittingStore.components[fittingStore.selectedComponentIndex];
        const className = classNames("fitting-dialog", {[Classes.DARK]: appStore.isDarkTheme});

        const dialogProps: DialogProps = {
            icon: <CustomIcon icon="imageFitting" size={CustomIcon.SIZE_LARGE} />,
            className: className,
            backdropClassName: "minimal-dialog-backdrop",
            canOutsideClickClose: false,
            lazy: true,
            isOpen: appStore.dialogStore.dialogVisible.get(DialogId.Fitting) || false,
            title: "Image Fitting"
        };

        if (!appStore || appStore.frameNum <= 0 || !fittingStore.effectiveFrame) {
            return (
                <DraggableDialogComponent
                    dialogProps={dialogProps}
                    helpType={HelpType.IMAGE_FITTING}
                    minWidth={FittingDialogComponent.MinWidth}
                    minHeight={FittingDialogComponent.MinHeight}
                    defaultWidth={FittingDialogComponent.DefaultWidth}
                    defaultHeight={FittingDialogComponent.DefaultHeight}
                    isResizingEnabled={true}
                    dialogId={DialogId.Fitting}
                >
                    <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                </DraggableDialogComponent>
            );
        }

        const createRegionButton = (
            <Tooltip content={"Create ellipse regions"} position={Position.LEFT}>
                <AnchorButton icon="circle" onClick={fittingStore.createRegions}></AnchorButton>
            </Tooltip>
        );

        const fittingResultPanel = (
            <Pre className="fitting-result-pre" data-testid="image-fitting-result-tab">
                <Text className="fitting-result-text">{fittingStore.effectiveFrame?.fittingResult ?? ""}</Text>
                {fittingStore.effectiveFrame?.fittingResult !== "" && (
                    <ButtonGroup className="output-button" style={{opacity: this.isMouseEntered && fittingStore.effectiveFrame.fittingResult !== "" ? 1 : 0}}>
                        {createRegionButton}
                        <Tooltip content={"Export as txt"} position={Position.LEFT}>
                            <AnchorButton icon="th" onClick={this.exportResult}></AnchorButton>
                        </Tooltip>
                    </ButtonGroup>
                )}
            </Pre>
        );

        const fullLogPanel = (
            <Pre className="fitting-result-pre" data-testid="image-fitting-full-log-tab">
                <Text className="log-text">{fittingStore.effectiveFrame?.fittingLog ?? ""}</Text>
                {fittingStore.effectiveFrame?.fittingLog !== "" && (
                    <ButtonGroup className="output-button" style={{opacity: this.isMouseEntered && fittingStore.effectiveFrame.fittingLog !== "" ? 1 : 0}}>
                        {createRegionButton}
                        <Tooltip content={"Export as txt"} position={Position.LEFT}>
                            <AnchorButton icon="th" onClick={this.exportFullLog}></AnchorButton>
                        </Tooltip>
                    </ButtonGroup>
                )}
            </Pre>
        );

        const pixUnitString = AppStore.Instance.imageFittingStore.coordinate === CoordinateMode.Image ? "(px)" : "";
        const imageUnitString = fittingStore.effectiveFrame?.requiredUnit ? `(${fittingStore.effectiveFrame?.shownUnit})` : "";

        return (
            <DraggableDialogComponent
                dialogProps={dialogProps}
                helpType={HelpType.IMAGE_FITTING}
                defaultWidth={FittingDialogComponent.DefaultWidth}
                defaultHeight={FittingDialogComponent.DefaultHeight}
                minWidth={FittingDialogComponent.MinWidth}
                minHeight={FittingDialogComponent.MinHeight}
                isResizingEnabled={true}
                dialogId={DialogId.Fitting}
            >
                <div className={classNames(Classes.DIALOG_BODY, "pinned-input-panel")}>
                    <FormGroup label="Data source" inline={true}>
                        <ImageSelect value={fittingStore.selectedFileId} options={fittingStore.frameOptions} onChange={ev => fittingStore.setSelectedFileId(parseInt(ev.target.value))} />
                    </FormGroup>
                </div>
                {/* A restore makes a new key, so that the split pane takes the restored height. */}
                <SplitPane key={appStore.dialogStore.fittingSettingsRestoreCount} direction="vertical" onResizeEnd={this.onSplitResizeEnd}>
                    <Pane defaultSize={`${appStore.dialogStore.fittingSettingsHeight ?? FittingDialogComponent.SettingsHeightDefault}%`}>
                        <div className="upper-pane">
                            <div className={classNames(Classes.DIALOG_BODY, "unpinned-input-panel")}>
                                <ScrollShadow>
                                    <FormGroup label="Region" inline={true}>
                                        <HTMLSelect value={fittingStore.selectedRegionId} options={fittingStore.regionOptions} onChange={ev => fittingStore.setSelectedRegionId(parseInt(ev.target.value))} />
                                    </FormGroup>
                                    <FormGroup label="Components" inline={true}>
                                        <SafeNumericInput
                                            className="components-input"
                                            selectAllOnFocus={true}
                                            value={fittingStore.components.length}
                                            min={1}
                                            max={20}
                                            stepSize={1}
                                            // wait for onBlur events of the inputs
                                            // TODO: find a better way to handle this; one solution is to update the inputs with all keydown events
                                            onValueChange={val => setTimeout(() => fittingStore.setComponents(Math.round(val)), 0)}
                                            data-testid="image-fitting-component-input"
                                        />
                                        <Tooltip content={`${fittingStore.isAutoInitVal ? "Disable" : "Enable"} initial value auto generation`} position={Position.RIGHT}>
                                            <Switch
                                                className="auto-switch"
                                                checked={fittingStore.isAutoInitVal}
                                                onChange={ev => fittingStore.setIsAutoInitVal(ev.currentTarget.checked)}
                                                innerLabel="Auto"
                                                data-testid="image-fitting-auto-initial-value-toggle"
                                            />
                                        </Tooltip>
                                        {!fittingStore.isAutoInitVal && fittingStore.components.length > 1 && (
                                            <div className="components-slider">
                                                <Slider
                                                    value={fittingStore.selectedComponentIndex + 1}
                                                    min={1}
                                                    stepSize={1}
                                                    max={fittingStore.components.length}
                                                    showTrackFill={false}
                                                    // wait for onBlur events of the inputs
                                                    // TODO: find a better way to handle this; one solution is to update the inputs with all keydown events
                                                    onChange={val => setTimeout(() => fittingStore.setSelectedComponentIndex(val - 1), 0)}
                                                    disabled={fittingStore.components.length <= 1}
                                                />
                                                <Tooltip content="Delete current component">
                                                    <AnchorButton icon={"trash"} onClick={fittingStore.deleteSelectedComponent} />
                                                </Tooltip>
                                            </div>
                                        )}
                                    </FormGroup>
                                    <Collapse isOpen={!fittingStore.isAutoInitVal}>
                                        <FormGroup label="Coordinate" inline={true}>
                                            <CoordinateComponent selectedValue={fittingStore.coordinate} onChange={fittingStore.setCoordinate} disableCoordinate={!fittingStore.effectiveFrame.hasSquareWorldPixels} />
                                        </FormGroup>
                                        <Divider />
                                        <FormGroup label="Center" inline={true} labelInfo={pixUnitString}>
                                            {this.renderParamCoordInput(InputType.XCoord, component?.center?.x, "Center X", component?.setCenterX, component?.centerWcs?.x ?? "", component?.setCenterXWcs)}
                                            {this.renderLockButton(component?.centerFixed?.x, component?.toggleCenterXFixed, "center-x")}
                                            {this.renderParamCoordInput(InputType.YCoord, component?.center?.y, "Center Y", component?.setCenterY, component?.centerWcs?.y ?? "", component?.setCenterYWcs)}
                                            {this.renderLockButton(component?.centerFixed?.y, component?.toggleCenterYFixed, "center-y")}
                                            {this.renderInfoString(component?.center, component?.centerWcs)}
                                        </FormGroup>
                                        <FormGroup label="Amplitude" inline={true} labelInfo={<span title={imageUnitString}>{imageUnitString}</span>}>
                                            {this.renderParamInput(component?.amplitude, "Amplitude", component?.setAmplitude)}
                                            {this.renderLockButton(component?.isAmplitudeFixed, component?.toggleAmplitudeFixed, "amplitude")}
                                        </FormGroup>
                                        <FormGroup label="FWHM" inline={true} labelInfo={pixUnitString}>
                                            {this.renderParamCoordInput(InputType.Size, component?.fwhm?.x, "Major axis", component?.setFwhmX, component?.fwhmWcs?.x ?? "", component?.setFwhmXWcs)}
                                            {this.renderLockButton(component?.fwhmFixed?.x, component?.toggleFwhmXFixed, "fwhm-x")}
                                            {this.renderParamCoordInput(InputType.Size, component?.fwhm?.y, "Minor axis", component?.setFwhmY, component?.fwhmWcs?.y ?? "", component?.setFwhmYWcs)}
                                            {this.renderLockButton(component?.fwhmFixed?.y, component?.toggleFwhmYFixed, "fwhm-y")}
                                            {this.renderInfoString(component?.fwhm, component?.fwhmWcs)}
                                        </FormGroup>
                                        <FormGroup label="Angle (image)" inline={true} labelInfo="(deg)">
                                            {this.renderParamInput(component?.pa, "Angle", component?.setPa)}
                                            {this.renderLockButton(component?.isPaFixed, component?.togglePaFixed, "pa")}
                                        </FormGroup>
                                        <Divider />
                                    </Collapse>
                                    <ClearableNumericInputComponent
                                        label="Background"
                                        inline={true}
                                        labelInfo={<span title={imageUnitString}>{imageUnitString}</span>}
                                        value={fittingStore.backgroundOffset}
                                        placeholder="Offset"
                                        onValueChanged={fittingStore.setBackgroundOffset}
                                        onValueCleared={fittingStore.resetBackgroundOffset}
                                        showTooltip={false}
                                        additionalFormContent={<AnchorButton className="lock-button" onClick={fittingStore.toggleBackgroundOffsetFixed} icon={fittingStore.isBackgroundOffsetFixed ? "lock" : "unlock"} />}
                                    />
                                    <FormGroup label="Solver" inline={true}>
                                        <HTMLSelect value={fittingStore.solverType} options={fittingStore.solverOptions} onChange={ev => fittingStore.setSolverType(parseInt(ev.target.value))} />
                                    </FormGroup>
                                </ScrollShadow>
                            </div>
                            <div className={Classes.DIALOG_FOOTER}>
                                <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                                    <Switch checked={fittingStore.shouldCreateModelImage} onChange={fittingStore.toggleCreateModelImage} label="Model" />
                                    <Switch checked={fittingStore.shouldCreateResidualImage} onChange={fittingStore.toggleCreateResidualImage} label="Residual" />
                                    <Tooltip content="Clear fitting parameters" position={Position.BOTTOM}>
                                        <AnchorButton intent={Intent.WARNING} onClick={fittingStore.clearComponents} text="Clear" />
                                    </Tooltip>
                                    <Tooltip
                                        content={
                                            <span>
                                                Fit the current channel of the image
                                                {fittingStore.isAutoInitVal && (
                                                    <span>
                                                        <br />
                                                        <i>
                                                            <small>Initial values will be auto generated.</small>
                                                        </i>
                                                    </span>
                                                )}
                                                {fittingStore.fixedParamsNum > 0 && (
                                                    <span>
                                                        <br />
                                                        <i>
                                                            <small>{fittingStore.fixedParamsNum} Gaussian parameter(s) are fixed.</small>
                                                        </i>
                                                    </span>
                                                )}
                                                {fittingStore.effectiveFrame?.fittingResult !== "" && (
                                                    <span>
                                                        <br />
                                                        <i>
                                                            <small>Existing fitting results will be replaced.</small>
                                                        </i>
                                                    </span>
                                                )}
                                            </span>
                                        }
                                        position={Position.BOTTOM}
                                    >
                                        <AnchorButton intent={Intent.PRIMARY} onClick={fittingStore.fitImage} text="Fit" disabled={fittingStore.isFitDisabled} data-testid="image-fitting-fit-button" />
                                    </Tooltip>
                                </div>
                            </div>
                        </div>
                    </Pane>
                    <Pane>
                        <div className={classNames(Classes.DIALOG_BODY, "lower-pane", "fitting-result-panel")} onMouseEnter={this.onMouseEnter} onMouseLeave={this.onMouseLeave}>
                            <Tabs id="fittingResultTabs" vertical={true} selectedTabId={AppStore.Instance.dialogStore.selectedTabOf(DialogId.Fitting) ?? FittingResultTabs.RESULT} onChange={this.setFittingResultTabId}>
                                <Tab id={FittingResultTabs.RESULT} title="Fitting Result" panel={fittingResultPanel} />
                                <Tab id={FittingResultTabs.LOG} title="Full Log" panel={fullLogPanel} data-testid="image-fitting-full-log-tab-title" />
                            </Tabs>
                        </div>
                    </Pane>
                </SplitPane>
                <TaskProgressDialogComponent
                    isOpen={fittingStore.isFitting}
                    progress={fittingStore?.progress ?? 0}
                    timeRemaining={appStore.estimatedTaskRemainingTime || 0}
                    cancellable={true}
                    onCancel={fittingStore.cancelFitting}
                    text={"Image fitting processing"}
                    isCancelling={fittingStore.isCancelling}
                />
            </DraggableDialogComponent>
        );
    }
}
