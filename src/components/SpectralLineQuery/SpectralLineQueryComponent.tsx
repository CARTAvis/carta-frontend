import * as React from "react";
import {Pane, SplitPane} from "react-split-pane";
import {AnchorButton, Button, Classes, ControlGroup, FormGroup, HTMLSelect, Intent, Menu, MenuItem, Overlay2, PopoverNext, Position, Pre, Spinner, Switch, Tooltip} from "@blueprintjs/core";
import {Cell, Column, Regions, RenderMode, SelectionModes, Table} from "@blueprintjs/table";
import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {FilterableTableComponent, type FilterableTableComponentProps, ResizeDetector, SafeNumericInput, ScrollingRow} from "components/Shared";
import {HeaderTableColumnName, HelpType, RedshiftType, type SpectralLineHeaders, SpectralLineQueryRangeType, SpectralLineQueryUnit} from "enums";
import {AppStore, type DefaultWidgetConfig, type WidgetProps, WidgetsStore} from "stores";
import {SpectralLineQueryWidgetStore} from "stores/Widgets";

import "./SpectralLineQueryComponent.scss";

const PLOT_LINES_LIMIT = 1000;

@observer
export class SpectralLineQueryComponent extends React.Component<WidgetProps> {
    @observable width: number = 750;
    @observable height: number = 600;
    private widgetId: string;
    private readonly cachedWidgetStore: SpectralLineQueryWidgetStore;
    private headerTableRef: Table | undefined;
    private resultTableRef: Table | undefined;
    private scrollToTopHandle: ReturnType<typeof setTimeout> | undefined;

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "spectral-line-query",
            type: "spectral-line-query",
            minWidth: 500,
            minHeight: 400,
            defaultWidth: 750,
            defaultHeight: 600,
            title: "Spectral Line Query",
            isCloseable: true,
            helpType: HelpType.SPECTRAL_LINE_QUERY
        };
    }

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);
        this.widgetId = props.id;
        let widgetStore = WidgetsStore.Instance.spectralLineQueryWidgets.get(this.widgetId);
        if (!widgetStore) {
            widgetStore = new SpectralLineQueryWidgetStore();
            WidgetsStore.Instance.spectralLineQueryWidgets.set(this.widgetId, widgetStore);
        }
        this.cachedWidgetStore = widgetStore;
    }

    componentWillUnmount() {
        clearTimeout(this.scrollToTopHandle);
        this.scrollToTopHandle = undefined;
    }

    get widgetStore(): SpectralLineQueryWidgetStore {
        return this.cachedWidgetStore;
    }

    @action onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;

        // fixed bug from blueprintjs, only display 4 rows.
        if (this.headerTableRef) {
            this.updateTableSize(this.headerTableRef, this.props.docked);
        }
        if (this.resultTableRef) {
            this.updateTableSize(this.resultTableRef, this.props.docked);
        }
    };

    private updateTableSize(ref: any, isDocked: boolean) {
        const viewportRect = ref.locator.getViewportRect();
        ref.updateViewportRect(viewportRect);
        // fixed bug for blueprint table, first column overlap with row index
        // triger table update
        if (isDocked) {
            ref.scrollToRegion(Regions.column(0));
        }
    }

    private onTableResize = () => {
        // update table if resizing happend
        if (this.headerTableRef) {
            this.updateTableSize(this.headerTableRef, false);
        }
        if (this.resultTableRef) {
            this.updateTableSize(this.resultTableRef, false);
        }
    };

    /** Records the height of the result table in the widget store, so that a workspace saves it. */
    private onTableResizeEnd = (sizes: number[]) => {
        const total = (sizes[0] ?? 0) + (sizes[1] ?? 0);
        if (total > 0) {
            this.widgetStore.resultTableHeight = Math.round((sizes[1] / total) * 1000) / 10;
        }
    };

    private handleRedshiftChange = ev => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }
        const value = parseFloat(ev.currentTarget.value);
        const existingValue = this.widgetStore.redshiftInput;
        if (isFinite(value) && value !== existingValue && this.widgetStore.isValidRedshiftInput(value)) {
            this.widgetStore.setRedshiftInput(value);
            this.widgetStore.filter();
            return;
        }
        ev.currentTarget.value = existingValue;
    };

    private renderDataColumn(columnName: string, columnData: any) {
        return (
            <Column
                key={columnName}
                name={columnName}
                cellRenderer={(rowIndex, columnIndex) => (
                    <Cell className="header-table-cell" key={`cell_${columnIndex}_${rowIndex}`} interactive={true}>
                        {columnData[rowIndex]}
                    </Cell>
                )}
            />
        );
    }

    private renderSwitchButtonCell(rowIndex: number, columnName: SpectralLineHeaders) {
        const widgetStore = this.widgetStore;
        const shouldDisplay = widgetStore.controlHeader?.get(columnName)?.display;
        return (
            <Cell className="header-table-cell" key={`cell_switch_${rowIndex}`}>
                <React.Fragment>
                    <Switch
                        className="cell-switch-button"
                        key={`cell_switch_button_${rowIndex}`}
                        checked={shouldDisplay ?? false}
                        onChange={ev => widgetStore.setHeaderDisplay(ev.currentTarget.checked, columnName)}
                        data-testid={"catalog-header-table-switch-" + rowIndex}
                    />
                </React.Fragment>
            </Cell>
        );
    }

    private renderButtonColumns(columnName: HeaderTableColumnName, headerNames: SpectralLineHeaders[]) {
        return <Column key={columnName} name={columnName} cellRenderer={rowIndex => this.renderSwitchButtonCell(rowIndex, headerNames[rowIndex])} />;
    }

    private createHeaderTable() {
        const headerNames: string[] = [];
        const headerDescriptions: string[] = [];
        const spectralHeaders: SpectralLineHeaders[] = [];
        this.widgetStore.columnHeaders?.forEach(header => {
            if (header.name != null) {
                headerNames.push(header.name);
                spectralHeaders.push(header.name as SpectralLineHeaders);
            }
            if (header.description != null) {
                headerDescriptions.push(header.description);
            }
        });
        const tableColumns: React.ReactElement<React.ComponentProps<typeof Column>>[] = [];
        const columnName = this.renderDataColumn(HeaderTableColumnName.Name, headerNames);
        tableColumns.push(columnName);
        const columnDisplaySwitch = this.renderButtonColumns(HeaderTableColumnName.Display, spectralHeaders);
        tableColumns.push(columnDisplaySwitch);
        const columnDescription = this.renderDataColumn(HeaderTableColumnName.Description, headerDescriptions);
        tableColumns.push(columnDescription);

        return (
            <Table
                ref={ref => {
                    this.headerTableRef = ref ?? undefined;
                }}
                numRows={this.widgetStore.columnHeaders?.length}
                enableRowReordering={false}
                renderMode={RenderMode.BATCH}
                selectionModes={SelectionModes.NONE}
                defaultRowHeight={30}
                minRowHeight={20}
                minColumnWidth={30}
                enableGhostCells={true}
                numFrozenColumns={1}
                columnWidths={this.widgetStore.headerTableColumnWidths}
                onColumnWidthChanged={this.updateHeaderTableColumnSize}
                enableRowResizing={false}
                cellRendererDependencies={[this.widgetStore.displayedColumnHeaders]} // trigger re-render on controlHeader change
            >
                {tableColumns}
            </Table>
        );
    }

    private updateHeaderTableColumnSize = (index: number, size: number) => {
        this.widgetStore.setHeaderTableColumnWidth(index, size);
    };

    private handleEnterWidgetOption = (isEntering: boolean, widgetID: string) => {
        if (widgetID) {
            const hoveredOverWidgetStore = AppStore.Instance.widgetsStore.getSpectralWidgetStoreByID(widgetID);
            if (hoveredOverWidgetStore) {
                hoveredOverWidgetStore.setHighlighted(isEntering);
            }
        }
    };

    private handleFilter = () => {
        if (this.widgetStore.numDataRows <= 0) {
            return;
        }
        this.widgetStore.filter();
        clearTimeout(this.scrollToTopHandle);
        this.scrollToTopHandle = undefined;
        this.scrollToTopHandle = setTimeout(() => this.resultTableRef?.scrollToRegion(Regions.row(0)), 20);
    };

    private handleResetFilter = () => {
        this.widgetStore.resetFilter();
        clearTimeout(this.scrollToTopHandle);
        this.scrollToTopHandle = undefined;
        this.scrollToTopHandle = setTimeout(() => this.resultTableRef?.scrollToRegion(Regions.row(0)), 20);
    };

    private handlePlot = () => {
        const widgetStore = this.widgetStore;
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        const lines = widgetStore.getSelectedLines();
        if (widgetStore.selectedSpectralProfilerID && frame && lines?.length > 0) {
            appStore.widgetsStore.getSpectralWidgetStoreByID(widgetStore.selectedSpectralProfilerID)?.addSpectralLines(lines);
        }
    };

    private handleClear = () => {
        const widgetStore = this.widgetStore;
        const appStore = AppStore.Instance;
        if (widgetStore.selectedSpectralProfilerID) {
            const selectedWidgetStore = appStore.widgetsStore.getSpectralWidgetStoreByID(widgetStore.selectedSpectralProfilerID);
            if (selectedWidgetStore) {
                selectedWidgetStore.clearSpectralLines();
            }
        }
    };

    private updateSortRequest = (columnName: string, sortingType: CARTA.SortingType) => {
        this.widgetStore.setSortingInfo(columnName, sortingType);
    };

    render() {
        const appStore = AppStore.Instance;
        const widgetStore = this.widgetStore;

        /* eslint-disable @typescript-eslint/no-unused-vars */
        // trigger re-render of SpectralLineQueryComponent while reset filter string
        const filters = widgetStore.filters;
        const isDarkTheme = appStore.isDarkTheme;
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const inputByRange = (
            <React.Fragment>
                <FormGroup label="From" inline={true}>
                    <SafeNumericInput value={widgetStore.queryRange[0]} buttonPosition="none" onValueChange={val => widgetStore.setQueryRange([val, widgetStore.queryRange[1]])} data-testid="spectral-line-query-from-input" />
                </FormGroup>
                <FormGroup label="To" inline={true}>
                    <SafeNumericInput value={widgetStore.queryRange[1]} buttonPosition="none" onValueChange={val => widgetStore.setQueryRange([widgetStore.queryRange[0], val])} data-testid="spectral-line-query-to-input" />
                </FormGroup>
            </React.Fragment>
        );

        const inputByCenter = (
            <React.Fragment>
                <FormGroup inline={true}>
                    <SafeNumericInput
                        value={widgetStore.queryRangeByCenter[0]}
                        buttonPosition="none"
                        onValueChange={val => widgetStore.setQueryRangeByCenter([val, widgetStore.queryRangeByCenter[1]])}
                        data-testid="spectral-line-query-center-input"
                    />
                </FormGroup>
                <FormGroup label="±" inline={true}>
                    <SafeNumericInput
                        value={widgetStore.queryRangeByCenter[1]}
                        buttonPosition="none"
                        onValueChange={val => widgetStore.setQueryRangeByCenter([widgetStore.queryRangeByCenter[0], val])}
                        data-testid="spectral-line-query-width-input"
                    />
                </FormGroup>
            </React.Fragment>
        );

        const queryPanel = (
            <div className="query-panel">
                <ScrollingRow className="query-panel-input" isDraggable={true}>
                    <FormGroup inline={true}>
                        <HTMLSelect
                            options={[SpectralLineQueryRangeType.Range, SpectralLineQueryRangeType.Center]}
                            value={widgetStore.queryRangeType}
                            onChange={ev => widgetStore.setQueryRangeType(ev.currentTarget.value as SpectralLineQueryRangeType)}
                            data-testid="spectral-line-query-mode-dropdown"
                        />
                    </FormGroup>
                    {widgetStore.queryRangeType === SpectralLineQueryRangeType.Range ? inputByRange : inputByCenter}
                    <FormGroup inline={true}>
                        <HTMLSelect
                            options={Object.values(SpectralLineQueryUnit)}
                            value={widgetStore.queryUnit}
                            onChange={ev => widgetStore.setQueryUnit(ev.currentTarget.value as SpectralLineQueryUnit)}
                            data-testid="spectral-line-query-unit-dropdown"
                        />
                    </FormGroup>
                    <ControlGroup className="intensity-limit">
                        <FormGroup label={"Intensity limit"} inline={true}>
                            <Switch checked={widgetStore.isIntensityLimitEnabled} onChange={() => widgetStore.toggleIntensityLimit()} />
                        </FormGroup>
                        {widgetStore.isIntensityLimitEnabled && (
                            <Tooltip content="CDMS/JPL intensity (log)" position={Position.BOTTOM}>
                                <SafeNumericInput value={widgetStore.intensityLimitValue} buttonPosition="none" onValueChange={val => widgetStore.setIntensityLimitValue(val)} />
                            </Tooltip>
                        )}
                    </ControlGroup>
                </ScrollingRow>
                <div>
                    <Button intent={Intent.PRIMARY} onClick={widgetStore.query}>
                        Query
                    </Button>
                </div>
            </div>
        );

        const redshiftPanel = (
            <div className="redshift-panel">
                <FormGroup inline={true}>
                    <HTMLSelect
                        options={[RedshiftType.V, RedshiftType.Z]}
                        value={widgetStore.redshiftType}
                        onChange={ev => widgetStore.setRedshiftType(ev.currentTarget.value as RedshiftType)}
                        disabled={widgetStore.isRedshiftInputDisabled}
                        data-testid="spectral-line-query-frequency-shift-reference"
                    />
                </FormGroup>
                <FormGroup inline={true}>
                    <SafeNumericInput
                        value={widgetStore.isRedshiftInputDisabled ? 0 : widgetStore.redshiftInput}
                        buttonPosition="none"
                        disabled={widgetStore.isRedshiftInputDisabled}
                        onBlur={this.handleRedshiftChange}
                        onKeyDown={this.handleRedshiftChange}
                        data-testid="spectral-line-query-frequency-shift-input"
                    />
                </FormGroup>
            </div>
        );

        const isSelectedWidgetExisted = widgetStore.selectedSpectralProfilerID && AppStore.Instance.widgetsStore.getSpectralWidgetStoreByID(widgetStore.selectedSpectralProfilerID);
        const widgetMenu = (
            <PopoverNext
                content={
                    <Menu>
                        {AppStore.Instance.widgetsStore.spectralProfilerList.map(widgetID => (
                            <MenuItem
                                key={widgetID}
                                text={widgetID}
                                onMouseEnter={() => this.handleEnterWidgetOption(true, widgetID)}
                                onMouseLeave={() => this.handleEnterWidgetOption(false, widgetID)}
                                onClick={() => {
                                    this.handleEnterWidgetOption(false, widgetID);
                                    widgetStore.setSelectedSpectralProfiler(widgetID);
                                }}
                            />
                        ))}
                    </Menu>
                }
                placement="bottom"
                animation="minimal"
                arrow={false}
                shouldReturnFocusOnClose={false}
            >
                <Button disabled={AppStore.Instance.widgetsStore.spectralProfilerList.length <= 0} endIcon="caret-down">
                    {isSelectedWidgetExisted ? widgetStore.selectedSpectralProfilerID : "----"}
                </Button>
            </PopoverNext>
        );

        const queryResultTableProps: FilterableTableComponentProps = {
            filter: widgetStore.controlHeader,
            dataset: widgetStore.filterResult,
            columnHeaders: widgetStore.displayedColumnHeaders,
            // Workaround for disappearing scroll(+3), should be a bug of BlueprintJS in <table>.
            // The filter header hight is 60px and occupies the hight of 3 rows(20px/row)
            numVisibleRows: widgetStore.numVisibleRows > 0 ? widgetStore.numVisibleRows + 3 : widgetStore.numVisibleRows,
            flipRowSelection: widgetStore.selectSingleLine,
            updateTableRef: ref => {
                this.resultTableRef = ref ?? undefined;
            },
            updateSortRequest: this.updateSortRequest,
            sortingInfo: {
                columnName: widgetStore.sortingInfo.columnName ?? "",
                sortingType: widgetStore.sortingInfo.sortingType
            },
            shouldDisableSort: false,
            updateColumnFilter: widgetStore.setColumnFilter,
            columnWidths: widgetStore.resultTableColumnWidths?.filter((width): width is number => width !== undefined),
            updateTableColumnWidth: widgetStore.setResultTableColumnWidth,
            tableHeaders: widgetStore.columnHeaders,
            applyFilterWithEnter: this.handleFilter
        };

        if (widgetStore.sortedIndexMap.length > 0) {
            queryResultTableProps.sortedIndexMap = widgetStore.sortedIndexMap;
        }

        const isSelectedLinesUnderLimit = widgetStore.numSelectedLines <= PLOT_LINES_LIMIT;

        const hint = (
            <span>
                <br />
                <i>
                    <small>
                        {!isSelectedLinesUnderLimit ? `Please select no greater than ${PLOT_LINES_LIMIT} lines.` : ""}
                        {!isSelectedLinesUnderLimit && !isSelectedWidgetExisted ? <br /> : ""}
                        {!isSelectedWidgetExisted ? "Please select one spectral profiler." : ""}
                    </small>
                </i>
            </span>
        );
        const plotTip = <span>Plot lines to selected profiler{hint}</span>;

        return (
            <ResizeDetector onResize={this.onResize} throttleTime={33}>
                <div className="spectral-line-query-widget">
                    <div className={Classes.DIALOG_BODY}>
                        {queryPanel}
                        {/* A restore makes a new key, so that the split pane takes the restored height. */}
                        <SplitPane key={widgetStore.resultTableRestoreCount} className="body-split-pane" direction="vertical" onResize={this.onTableResize} onResizeEnd={this.onTableResizeEnd}>
                            <Pane className={"header-table-container"}>{this.width > 0 && this.createHeaderTable()}</Pane>
                            <Pane
                                className={"result-table-container"}
                                defaultSize={`${widgetStore.resultTableHeight ?? SpectralLineQueryWidgetStore.RESULT_TABLE_HEIGHT_DEFAULT}%`}
                                minSize={`${SpectralLineQueryWidgetStore.RESULT_TABLE_HEIGHT_MIN}%`}
                            >
                                {redshiftPanel}
                                <div className="result-table">{this.width > 0 && <FilterableTableComponent {...queryResultTableProps} />}</div>
                            </Pane>
                        </SplitPane>
                    </div>
                    <div className={Classes.DIALOG_FOOTER}>
                        <div className="result-table-info" data-testid="spectral-line-query-result-info">
                            <Pre>{widgetStore.resultTableInfo}</Pre>
                        </div>
                        <ScrollingRow className={Classes.DIALOG_FOOTER_ACTIONS} isDraggable={true}>
                            <FormGroup inline={true} label="Spectral profiler">
                                {widgetMenu}
                            </FormGroup>
                            <AnchorButton text="Apply filter" intent={Intent.SUCCESS} disabled={widgetStore.numDataRows <= 0 || !widgetStore.hasFilter} onClick={this.handleFilter} />
                            <AnchorButton text="Reset filter" intent={Intent.WARNING} onClick={this.handleResetFilter} />
                            <Tooltip content={plotTip} position={Position.BOTTOM}>
                                <AnchorButton text="Plot" intent={Intent.PRIMARY} disabled={!appStore.activeFrame || widgetStore.filterResult.size <= 0 || !isSelectedWidgetExisted || !isSelectedLinesUnderLimit} onClick={this.handlePlot} />
                            </Tooltip>
                            <AnchorButton text="Clear plot" disabled={!appStore.activeFrame || !isSelectedWidgetExisted || widgetStore.filterResult.size <= 0} onClick={this.handleClear} />
                        </ScrollingRow>
                    </div>
                    <Overlay2 className={Classes.OVERLAY_SCROLL_CONTAINER} autoFocus={true} canEscapeKeyClose={false} canOutsideClickClose={false} isOpen={widgetStore.isQuerying} usePortal={false}>
                        <div className="query-loading-overlay" data-testid="spectral-line-query-loading-icon">
                            <Spinner intent={Intent.PRIMARY} size={30} value={undefined} />
                        </div>
                    </Overlay2>
                </div>
            </ResizeDetector>
        );
    }
}
