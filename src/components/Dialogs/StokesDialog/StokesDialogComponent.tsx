import * as React from "react";
import {AnchorButton, Button, Classes, type DialogProps, Intent, MenuItem, PopoverPosition} from "@blueprintjs/core";
import {type ItemRendererProps, Select} from "@blueprintjs/select";
import {Cell, Column, SelectionModes, Table} from "@blueprintjs/table";
import {CARTA} from "carta-protobuf";
import classNames from "classnames";
import {action, computed, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";
import {observer} from "mobx-react";

import {DraggableDialogComponent} from "components/Dialogs";
import {BrowserMode, DialogId, HelpType} from "enums";
import {HyperCubeCtypeTransform, POLARIZATION_LABELS} from "models";
import {AppStore, PreferenceStore} from "stores";

import "./StokesDialogComponent.scss";

@observer
export class StokesDialogComponent extends React.Component {
    private static readonly DefaultWidth = 610;
    private static readonly DefaultHeight = 300;
    private static readonly MinWidth = 300;
    private static readonly MinHeight = 250;

    /** The files to merge, by file name and HDU. A file can have a polarization in each of its HDUs. */
    @observable stokes: Map<string, CARTA.StokesFile.$Properties> = new Map();
    @observable stokesHeader: Map<string, CARTA.FileInfoExtended.$Properties> = new Map();
    private readonly disposers: IReactionDisposer[] = [];

    private static getKey(file: string | null | undefined, hdu: string | null | undefined): string {
        return JSON.stringify([file, hdu]);
    }

    @action updateStokesType = (key: string, type: CARTA.PolarizationType) => {
        const currentStoke = this.stokes.get(key);
        if (currentStoke && currentStoke.polarizationType !== type) {
            this.stokes.forEach((stokeFile, stokeFileKey) => {
                if (stokeFileKey !== key && stokeFile.polarizationType === type) {
                    const stokesToUpdate = this.stokes.get(stokeFileKey);
                    if (stokesToUpdate) {
                        stokesToUpdate.polarizationType = CARTA.PolarizationType.POLARIZATION_TYPE_NONE;
                    }
                }
            });
            const stokes: CARTA.StokesFile.$Properties = {
                directory: currentStoke.directory,
                file: currentStoke.file,
                hdu: currentStoke.hdu,
                polarizationType: type
            };
            this.stokes.set(key, stokes);
        }
    };

    @action setStokes = (stokes: CARTA.StokesFile.$Properties) => {
        this.stokes.set(StokesDialogComponent.getKey(stokes.file, stokes.hdu), stokes);
    };

    @action setStokesHeader = (fileName: string, fileInfoExtended: CARTA.FileInfoExtended.$Properties) => {
        this.stokesHeader.set(fileName, fileInfoExtended);
    };

    /** The names to show. The HDU follows the name of a file that is in the table more than once. */
    @computed get fileNames(): string[] {
        const files = Array.from(this.stokes.values());
        return files.map(({file, hdu}) => (files.filter(other => other.file === file).length > 1 ? `${file}: HDU ${hdu}` : (file ?? "")));
    }

    @computed get isStokesDialogVisible(): boolean {
        return AppStore.Instance.dialogStore.dialogVisible.get(DialogId.Stokes) ?? false;
    }

    @computed get canLoad(): boolean {
        return this.stokes.size > 0 && Array.from(this.stokes.values()).every(file => file.polarizationType !== CARTA.PolarizationType.POLARIZATION_TYPE_NONE);
    }

    constructor(props) {
        super(props);
        makeObservable(this);

        this.disposers.push(
            reaction(
                () => this.isStokesDialogVisible,
                isStokesDialogVisible => {
                    if (isStokesDialogVisible) {
                        const fileBrowserStore = AppStore.Instance.fileBrowserStore;
                        this.stokes = new Map();
                        fileBrowserStore.selectedFiles.forEach(async file => {
                            if (fileBrowserStore.fileList?.directory != null && file.fileInfo?.name && file.hdu !== undefined) {
                                const stokes = await fileBrowserStore.getStokesFile(fileBrowserStore.fileList.directory, file.fileInfo.name, file.hdu);
                                if (stokes) {
                                    this.setStokes(stokes);
                                }
                            }
                        });
                    }
                }
            )
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    render() {
        const appStore = AppStore.Instance;
        const fileBrowserStore = appStore.fileBrowserStore;
        const className = classNames("stokes-dialog", {[Classes.DARK]: appStore.isDarkTheme});
        const stokesItems = Object.values(CARTA.PolarizationType) as CARTA.PolarizationType[];
        const keys = Array.from(this.stokes.keys());

        const fileName = (
            <Column
                key={"FileName"}
                name={"File name"}
                cellRenderer={(rowIndex, columnIndex) => (
                    <Cell className="header-table-cell" key={`cell_${columnIndex}_${rowIndex}`} interactive={true}>
                        <>
                            <div data-testid={"stokes-table-filename-" + rowIndex}>{this.fileNames[rowIndex]}</div>
                        </>
                    </Cell>
                )}
            />
        );

        const stokesDropDown = (
            <Column
                key={"Stokes"}
                name={"Polarization"}
                cellRenderer={rowIndex => {
                    const key = keys[rowIndex];
                    const stokes = this.stokes.get(key);
                    if (!stokes) {
                        return <Cell className="cell-dropdown-menu" key={`cell_drop_down_${rowIndex}`} interactive={true} />;
                    }
                    return (
                        <Cell className="cell-dropdown-menu" key={`cell_drop_down_${rowIndex}`} interactive={true}>
                            <Select
                                filterable={false}
                                items={stokesItems}
                                activeItem={stokes.polarizationType}
                                onItemSelect={type => this.updateStokesType(key, type)}
                                itemRenderer={this.renderPopOver}
                                popoverProps={{popoverClassName: "catalog-select", minimal: true, position: PopoverPosition.AUTO_END}}
                            >
                                <Button
                                    className={classNames(Classes.MINIMAL, "catalog-represent-as-select-button")}
                                    text={this.getLabelFromValue(stokes.polarizationType ?? CARTA.PolarizationType.POLARIZATION_TYPE_NONE)}
                                    endIcon="double-caret-vertical"
                                    data-testid={"stokes-table-dropdown-" + rowIndex}
                                />
                            </Select>
                        </Cell>
                    );
                }}
            />
        );

        const dialogProps: DialogProps = {
            icon: "git-merge",
            className: className,
            backdropClassName: "minimal-dialog-backdrop",
            canOutsideClickClose: false,
            lazy: true,
            isOpen: appStore.dialogStore.dialogVisible.get(DialogId.Stokes) ?? false,
            title: "Merging polarization hypercube"
        };

        const rerenderCheck: (CARTA.PolarizationType | null | undefined)[] = [];
        this.stokes.forEach(stoke => rerenderCheck.push(stoke.polarizationType));

        return (
            <DraggableDialogComponent
                dialogProps={dialogProps}
                helpType={HelpType.STOKES}
                minWidth={StokesDialogComponent.MinWidth}
                minHeight={StokesDialogComponent.MinHeight}
                defaultWidth={StokesDialogComponent.DefaultWidth}
                defaultHeight={StokesDialogComponent.DefaultHeight}
                isResizingEnabled={true}
                dialogId={DialogId.Stokes}
            >
                <div className={Classes.DIALOG_BODY}>
                    <Table
                        className={"file-table"}
                        numRows={this.stokes.size}
                        enableRowHeader={false}
                        enableRowReordering={false}
                        selectionModes={SelectionModes.NONE}
                        defaultRowHeight={30}
                        minRowHeight={20}
                        minColumnWidth={30}
                        columnWidths={[440, 120]}
                        enableRowResizing={false}
                        cellRendererDependencies={[rerenderCheck]}
                        getCellClipboardData={undefined}
                    >
                        {[fileName, stokesDropDown]}
                    </Table>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <AnchorButton
                            intent={Intent.PRIMARY}
                            disabled={appStore.isFileLoading || !fileBrowserStore.selectedFile || !fileBrowserStore.isFileInfoResp || fileBrowserStore.isLoadingInfo || !this.canLoad}
                            onClick={this.loadSelectedFiles}
                            text={"Load"}
                            data-testid="load-hypercube-button"
                        />
                    </div>
                </div>
            </DraggableDialogComponent>
        );
    }

    private loadSelectedFiles = async () => {
        const {dynamicLayoutStore, fileBrowserStore, layoutStore} = AppStore.Instance;

        const stokesFiles: CARTA.StokesFile.$Properties[] = [];
        this.stokes.forEach(file => {
            stokesFiles.push(file);
        });

        if (PreferenceStore.Instance.isDynamicLayoutEnabled) {
            const hyperCubeCtype = HyperCubeCtypeTransform(fileBrowserStore.selectedFilesCtypes);
            dynamicLayoutStore.matchLayoutMapping(hyperCubeCtype);
            if (dynamicLayoutStore.dynamicLayoutName && layoutStore.layoutExists(dynamicLayoutStore.dynamicLayoutName)) {
                layoutStore.applyLayout(dynamicLayoutStore.dynamicLayoutName);
            }
        }

        await this.loadFile(stokesFiles as CARTA.StokesFile[]).catch(err => console.error(err));
    };

    private loadFile = async (files: CARTA.StokesFile[]) => {
        const appStore = AppStore.Instance;
        const fileBrowserStore = appStore.fileBrowserStore;

        // Ignore load if in export mode
        if (fileBrowserStore.browserMode === BrowserMode.RegionExport) {
            return;
        }

        if (fileBrowserStore.browserMode === BrowserMode.File) {
            const frames = appStore.frames;
            if (fileBrowserStore.fileList?.directory != null) {
                if (!fileBrowserStore.isAppendingFrame || !frames.length) {
                    await appStore.openConcatFile(files, fileBrowserStore.fileList.directory, files[0].hdu);
                } else {
                    await appStore.appendConcatFile(files, fileBrowserStore.fileList.directory, files[0].hdu);
                }
            }
        }

        fileBrowserStore.saveStartingDirectory();
    };

    private getLabelFromValue = (value: CARTA.PolarizationType) => {
        if (value === CARTA.PolarizationType.POLARIZATION_TYPE_NONE) {
            return "None";
        }
        return POLARIZATION_LABELS.get(CARTA.PolarizationType[value]) ?? String(value);
    };

    private renderPopOver = (stokesType: CARTA.PolarizationType, itemProps: ItemRendererProps) => {
        const label = this.getLabelFromValue(stokesType);
        return <MenuItem key={`${stokesType}: ${label}`} text={label} onClick={itemProps.handleClick} active={itemProps.modifiers.active} />;
    };
}
