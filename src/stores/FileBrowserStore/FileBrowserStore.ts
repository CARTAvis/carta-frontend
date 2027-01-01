import type {OptionProps, TabId} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import {action, autorun, computed, flow, makeObservable, observable, reaction} from "mobx";

import {AppToaster, ErrorToast} from "components/Shared";
import {BrowserMode, DialogId, FileFilterMode, FileInfoType, FrequencyUnit, ImageType, PreferenceKeys, RegionId, SelectionMode} from "enums";
import {FileCtypeInfo, Freq, type LineOption, ToFileListFilterMode} from "models";
import {BackendService, IsCancelledRequest} from "services";
import {AppStore, DialogStore, PreferenceStore, type WorkspaceFileLocation} from "stores";
import {RegionStore} from "stores/Frame";
import {getDataTypeString, type ProcessedColumnData, withServerSlashes} from "utilities";

export type RegionFileType = CARTA.FileType.CRTF | CARTA.FileType.DS9_REG;
export type ImageFileType = CARTA.FileType.CASA | CARTA.FileType.FITS | CARTA.FileType.HDF5 | CARTA.FileType.MIRIAD | CARTA.FileType.ZARR | CARTA.FileType.ASDF;
export type CatalogFileType = CARTA.CatalogFileType.VOTable | CARTA.CatalogFileType.FITSTable;

type DirectoryInfo = CARTA.FileInfo.$Properties & Omit<CARTA.DirectoryInfo.$Properties, keyof CARTA.FileInfo.$Properties>;

/** Returns the names of the images in a file, in the order of the file. The map of the answer has no order of its own. */
function hdusOf({fileInfoExtended, hduOrder}: CARTA.FileInfoResponse.$Properties): string[] {
    const placeOf = (name: string) => {
        const place = hduOrder?.indexOf(name) ?? -1;
        return place < 0 ? Infinity : place;
    };
    return Object.keys(fileInfoExtended ?? {}).sort((a, b) => (placeOf(a) === placeOf(b) ? 0 : placeOf(a) - placeOf(b)));
}

export interface BrowserFileList {
    directory: string | null | undefined;
    parent: string | null | undefined;
    files: CARTA.FileInfo.$Properties[] | CARTA.CatalogFileInfo.$Properties[] | null | undefined;
    subdirectories: DirectoryInfo[] | null | undefined;
}

export interface ISelectedFile {
    fileInfo?: CARTA.FileInfo.$Properties | CARTA.CatalogFileInfo.$Properties;
    hdu?: string;
    isFile?: boolean;
}

/** A catalog to save on the server. The rows do not change any more while the file browser is open. */
export interface CatalogSave {
    /** The rows and the catalog, such as "2 selected rows of My sources" */
    description: string;
    /** The file name that is suggested */
    filename: string;
    save: (directory: string, filename: string, shouldOverwrite: boolean) => Promise<void>;
}

/** Places on an axis, from 0. Both are included. */
export interface AxisPlaceRange {
    first: number;
    last: number;
}

export class FileBrowserStore {
    private static staticInstance: FileBrowserStore;

    public static get Instance() {
        if (!FileBrowserStore.staticInstance) {
            FileBrowserStore.staticInstance = new FileBrowserStore();
        }
        return FileBrowserStore.staticInstance;
    }

    private static readonly ExtendedLoadingDelay = 500;
    /** The requests about selected files that wait at the same time. Others can come between them, also when many files are selected. */
    private static readonly MaxInfoRequests = 16;

    @observable browserMode: BrowserMode = BrowserMode.File;
    @observable isAppendingFrame: boolean = false;
    @observable fileList: CARTA.FileListResponse.$Properties | null = null;
    @observable selectedFile: CARTA.FileInfo.$Properties | CARTA.CatalogFileInfo.$Properties | null | undefined = undefined;
    @observable selectedHDU: string | null = null;
    /** The images of the selected file that the backend cannot open. */
    @observable.ref unreadableImages: CARTA.UnreadableImage.$Properties[] = [];
    @observable HDUfileInfoExtended: {[k: string]: CARTA.FileInfoExtended.$Properties} | null = null;
    @observable regionFileInfo: string[] | null = null;
    @observable selectedTab: TabId = FileInfoType.IMAGE_FILE;
    @observable isLoadingList: boolean = false;
    @observable isImportingRegions: boolean = false;
    @observable hasReceivedImportRegionAck = false;
    @observable isExtendedLoading: boolean = false;
    @observable isLoadingInfo: boolean = false;
    @observable isFileInfoResp: boolean = false;
    @observable responseErrorMessage: string = "";
    @observable startingDirectory: string | null | undefined = "$BASE";
    @observable exportFilename: string | null | undefined = undefined;
    @observable exportCoordinateType: CARTA.CoordinateType = CARTA.CoordinateType.WORLD;
    @observable exportFileType: RegionFileType = CARTA.FileType.CRTF;
    @observable exportRegionIndexes: number[] = [];
    @observable selectedFilesCtypes: {ctype: string[]; rank: number[]} = {ctype: [], rank: []};

    @observable catalogFileList: BrowserFileList | null = null;
    @observable selectedCatalogFile: CARTA.CatalogFileInfo.$Properties | undefined = undefined;
    @observable catalogFileInfo: CARTA.CatalogFileInfo.$Properties | null = null;
    @observable catalogHeaders: Array<CARTA.CatalogHeader.$Properties> = [];

    // Save image
    @observable saveFilename: string | null | undefined = "";
    @observable saveFileType: CARTA.FileType = CARTA.FileType.CASA;
    @observable saveSpectralStart: number = 0;
    @observable saveSpectralEnd: number = 0;
    @observable saveSpectralStride: number = 1;
    @observable saveStokesOption: number = 0;
    /** The places to save on the axes with a slider, by the number of the axis. All of an axis that is left out are saved. */
    @observable.ref private saveAxisRanges: ReadonlyMap<number, AxisPlaceRange> = new Map();
    @observable saveRegionId: number = 0;
    @observable saveRestFreq: Freq = {value: 0, unit: FrequencyUnit.MHZ};
    @observable shouldDropDegenerateAxes: boolean = false;
    /** Whether the pixels that a mask hides are saved with their values, and not as NaN */
    @observable isSaveMaskIgnored: boolean = false;

    /** Counts the requests for file information. Only the latest one is about the selected file. */
    private fileInfoRequestCounter = 0;
    private selectionCounter = 0;

    private extendedDelayHandle: ReturnType<typeof setTimeout> | undefined;

    constructor() {
        makeObservable(this);

        autorun(() => {
            const activeFrame = AppStore.Instance.activeFrame;
            if (activeFrame) {
                // Update channelValueBounds for save image
                FileBrowserStore.Instance.initialSaveSpectralRange();
                this.setSaveFileType(activeFrame.frameInfo?.fileInfo.type === CARTA.FileType.CASA ? CARTA.FileType.CASA : CARTA.FileType.FITS);

                // update regions
                this.resetExportRegionIndexes(SelectionMode.All);

                // update rest freq
                this.setSaveRestFreq(Object.assign({}, activeFrame.restFreqStore.customRestFreq));
            }
        });

        // The options depend on the polarizations of the image. The same option means other polarizations,
        // or none, for another image.
        reaction(
            () => AppStore.Instance.activeFrame,
            () => {
                this.setSaveStokesOption(0);
                this.resetSaveAxisRanges();
            }
        );
    }

    @observable selectedFiles: ISelectedFile[] = [];

    @observable isLoadingDialogOpen: boolean = false;
    @observable loadingProgress: number = 0;
    @observable loadingCheckedCount: number = 0;
    @observable loadingTotalCount: number = 0;

    @action setImportingRegions = (isImportingRegions: boolean) => {
        this.isImportingRegions = isImportingRegions;
    };

    @action setHasReceivedImportRegionAck = (hasReceivedImportRegionAck: boolean) => {
        this.hasReceivedImportRegionAck = hasReceivedImportRegionAck;
    };

    /**
     * The file that a workspace restore asks the user to choose, while the file browser is open for
     * it. The browser then returns the chosen file, and does not open it.
     */
    @observable.ref filePick: {mode: BrowserMode.File | BrowserMode.Catalog; resolve: (location: WorkspaceFileLocation | undefined) => void} | undefined = undefined;

    /**
     * Open the file browser for the user to choose an image or a catalog file, and do not open the
     * file. A workspace restore uses this. So the browser opens during a restore, when the other
     * modes do not open.
     *
     * @returns the chosen file, or undefined when the user closes the browser without one.
     */
    public pickFile = (kind: "image" | "catalog"): Promise<WorkspaceFileLocation | undefined> => {
        this.finishFilePick(undefined);
        return new Promise(resolve => {
            const mode: BrowserMode.File | BrowserMode.Catalog = kind === "image" ? BrowserMode.File : BrowserMode.Catalog;
            const pick = {mode, resolve};
            this.setFilePick(pick);
            // The Workspace dialog stays open when it asks for the file. A restore has closed it already.
            this.openFileBrowser(mode, false, true);
            // The browser can also be closed by another dialog. The pick ends then too.
            const disposeReaction = reaction(
                () => this.filePick === pick && !!DialogStore.Instance.dialogVisible.get(DialogId.FileBrowser),
                isOpen => {
                    if (!isOpen) {
                        disposeReaction();
                        if (this.filePick === pick) {
                            this.finishFilePick(undefined);
                        }
                    }
                }
            );
        });
    };

    /** Return the selected file to the restore that asked for it, and close the browser. */
    @action choosePickedFile = () => {
        const pick = this.filePick;
        const filename = this.selectedFile?.name;
        const directory = pick?.mode === BrowserMode.Catalog ? this.catalogFileList?.directory : this.fileList?.directory;
        if (!pick || !filename || directory == null) {
            return;
        }
        // A pick is part of a workspace restore. A restore does not change the user's preferences. So
        // start the file browser in this folder for this session only.
        this.setStartingDirectory();
        this.finishFilePick({directory, filename, hdu: pick.mode === BrowserMode.File ? this.selectedHDU || undefined : undefined});
        this.hideFileBrowser();
    };

    @action private setFilePick = (pick: FileBrowserStore["filePick"]) => {
        this.filePick = pick;
    };

    /** End a pick without a file, and close the browser that is open for it. A restore that ends uses this. */
    @action cancelFilePick = () => {
        if (this.filePick) {
            this.finishFilePick(undefined);
            this.hideFileBrowser();
        }
    };

    @action private finishFilePick = (location: WorkspaceFileLocation | undefined) => {
        const pick = this.filePick;
        this.filePick = undefined;
        pick?.resolve(location);
    };

    /** The catalog that the file browser is open to save. */
    @observable.ref catalogSave: CatalogSave | undefined = undefined;

    /** Whether the file browser lists catalogs. */
    @computed get isCatalogMode(): boolean {
        return this.browserMode === BrowserMode.Catalog || this.browserMode === BrowserMode.CatalogSave;
    }

    /** Opens the file browser to save a catalog on the server. */
    @action showCatalogSave = (catalogSave: CatalogSave) => {
        this.catalogSave = catalogSave;
        this.showFileBrowser(BrowserMode.CatalogSave);
        this.setExportFilename(catalogSave.filename);
    };

    @action showFileBrowser = (mode: BrowserMode, shouldAppend = false) => {
        switch (mode) {
            case BrowserMode.SaveFile:
                if (AppStore.Instance.isAppendFileDisabled || AppStore.Instance.isReadOnly || AppStore.Instance.activeImage?.type !== ImageType.FRAME) {
                    return;
                }
                break;
            case BrowserMode.CatalogSave:
            case BrowserMode.RegionExport:
                if (AppStore.Instance.isReadOnly) {
                    return;
                }
                break;
            case BrowserMode.File:
                if (!shouldAppend && AppStore.Instance.isOpenFileDisabled) {
                    return;
                } else if (shouldAppend && AppStore.Instance.isAppendFileDisabled) {
                    return;
                }
                break;
            case BrowserMode.Catalog:
            default:
                if (AppStore.Instance.isAppendFileDisabled || AppStore.Instance.activeFrame?.isPreview) {
                    return;
                }
        }
        // Opening the browser for anything else ends a pick.
        this.finishFilePick(undefined);
        this.openFileBrowser(mode, shouldAppend);
    };

    @action private openFileBrowser = (mode: BrowserMode, shouldAppend: boolean, shouldKeepWorkspaceDialog = false) => {
        this.isAppendingFrame = shouldAppend;
        this.browserMode = mode;
        DialogStore.Instance.showDialog(DialogId.FileBrowser, {shouldKeepWorkspaceDialog});
        this.fileList = null;
        this.selectedTab = this.getBrowserMode;
        this.responseErrorMessage = "";
        this.exportFilename = "";
        this.catalogFileList = null;
        this.getFileList(this.startingDirectory);
        if (AppStore.Instance.activeFrame && mode === BrowserMode.SaveFile) {
            this.saveFilename = AppStore.Instance.activeFrame.frameInfo.fileInfo.name;
        }
        this.initialSaveSpectralRange();
        this.saveRegionId = 0;
        this.setSaveStokesOption(0);
        this.resetSaveAxisRanges();
        this.shouldDropDegenerateAxes = false;
        this.isSaveMaskIgnored = false;
    };

    @action hideFileBrowser = () => {
        DialogStore.Instance.hideDialog(DialogId.FileBrowser);
        this.finishFilePick(undefined);
    };

    @action setFileList = (fileListResponse: CARTA.FileListResponse.$Properties) => {
        this.fileList = {directory: fileListResponse.directory, parent: fileListResponse.parent, files: fileListResponse.files, subdirectories: fileListResponse.subdirectories};
    };

    @action setCatalogFileList = (fileListResponse: CARTA.CatalogListResponse.$Properties) => {
        this.catalogFileList = {directory: fileListResponse.directory, parent: fileListResponse.parent, files: fileListResponse.files, subdirectories: fileListResponse.subdirectories};
    };

    private setExtendedDelayTimer() {
        this.clearExtendedDelayTimer();
        this.extendedDelayHandle = setTimeout(() => this.setExtendedLoading(true), FileBrowserStore.ExtendedLoadingDelay);
    }

    private clearExtendedDelayTimer(shouldResetState: boolean = false) {
        clearTimeout(this.extendedDelayHandle);
        this.extendedDelayHandle = undefined;
        if (shouldResetState) {
            this.setExtendedLoading(false);
        }
    }

    @action private setExtendedLoading = (isLoading: boolean) => {
        this.isExtendedLoading = isLoading;
    };

    @flow.bound
    *getFileList(directory: string | null = "") {
        const appStore = AppStore.Instance;

        this.isLoadingList = true;
        this.setExtendedDelayTimer();

        // Drop the replies about files of the previous folder.
        this.fileInfoRequestCounter++;
        this.isLoadingInfo = false;
        this.isFileInfoResp = false;
        this.responseErrorMessage = "";
        this.selectedFile = null;
        this.selectedHDU = null;
        this.unreadableImages = [];
        this.HDUfileInfoExtended = null;
        this.regionFileInfo = null;
        this.catalogFileInfo = null;
        this.catalogHeaders = [];
        const filterMode = ToFileListFilterMode(appStore.preferenceStore.fileFilterMode);
        AppStore.Instance.restartTaskProgress();

        try {
            if (this.browserMode === BrowserMode.File || this.browserMode === BrowserMode.SaveFile) {
                const list = yield appStore.backendService.getFileList(directory, filterMode);

                if (
                    AppStore.Instance.preferenceStore.fileFilterMode === FileFilterMode.All &&
                    directory &&
                    directory !== this.startingDirectory &&
                    directory !== "$BASE" &&
                    list?.directory.replace(/^\/+/, "") !== directory.replace(/^\/+/, "") &&
                    this.isImageFolder(list, directory)
                ) {
                    this.updateFolderInfoInFileList(list.files?.[0]);
                } else {
                    this.setFileList(list);
                }
            } else if (this.isCatalogMode) {
                const list = yield appStore.backendService.getCatalogList(directory, filterMode);
                this.setCatalogFileList(list);
            } else {
                const list = yield appStore.backendService.getRegionList(directory, filterMode);

                if (
                    AppStore.Instance.preferenceStore.fileFilterMode === FileFilterMode.All &&
                    directory &&
                    directory !== this.startingDirectory &&
                    directory !== "$BASE" &&
                    list?.directory.replace(/^\/+/, "") !== directory.replace(/^\/+/, "") &&
                    this.isImageFolder(list, directory)
                ) {
                    this.updateFolderInfoInFileList(list.files?.[0]);
                } else {
                    this.setFileList(list);
                }
            }
        } catch (err) {
            if (!IsCancelledRequest(err)) {
                console.error(err);
                AppToaster.show(ErrorToast(`Error loading file list for directory ${directory}`));
            }
        }
        this.isLoadingList = false;
        this.resetLoadingStates();
    }

    /**
     * Whether the backend answered with the image that the folder itself is, and not with what is in the folder. The folder in the reply
     * can also differ because the user typed the path in another way, such as `a/../b`.
     */
    private isImageFolder = (list: CARTA.FileListResponse.$Properties, directory: string): boolean => list.files?.length === 1 && list.files[0].name === directory.split("/").filter(Boolean).pop();

    /** In all files mode, updates the folder info in the file list with file info and updates the selected file info. */
    private updateFolderInfoInFileList = (fileInfo: CARTA.FileInfo.$Properties) => {
        if (AppStore.Instance.preferenceStore.fileFilterMode === FileFilterMode.All) {
            const fileListDirectories = this.getfileListByMode?.subdirectories;

            if (fileListDirectories) {
                const index = fileListDirectories.findIndex(item => item.name === fileInfo.name);

                if (index !== -1) {
                    const directoryInfo = fileListDirectories[index];
                    directoryInfo.type = fileInfo.type;
                    directoryInfo.size = fileInfo.size;
                    directoryInfo.HDUList = fileInfo.HDUList;
                }
            }

            this.selectFile({fileInfo: fileInfo, hdu: fileInfo.HDUList?.[0]});
            const selectedFileIndex = this.selectedFiles.findIndex(item => item.fileInfo?.name === fileInfo.name);
            if (selectedFileIndex !== -1) {
                this.selectedFiles[selectedFileIndex].fileInfo = fileInfo;
                this.selectedFiles[selectedFileIndex].isFile = true;
            }
        }
    };

    @flow.bound
    *getFileInfo(directory: string | null | undefined, file: string | null | undefined, hdu: string | undefined) {
        const backendService = BackendService.Instance;
        const requestId = ++this.fileInfoRequestCounter;
        this.isLoadingInfo = true;
        this.isFileInfoResp = false;
        this.unreadableImages = [];
        this.HDUfileInfoExtended = null;
        this.responseErrorMessage = "";

        try {
            const res = yield backendService.getFileInfo(directory, file, hdu);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            if (res.fileInfo && this.selectedFile && res.fileInfo.name === this.selectedFile.name) {
                const names = hdusOf(res);
                this.unreadableImages = res.unreadableImages ?? [];
                this.HDUfileInfoExtended = Object.fromEntries(names.map(name => [name, res.fileInfoExtended[name]]));
                if (names.length) {
                    this.selectedHDU = names[0];
                }
                this.updateFileInfoInFileList(res.fileInfo);
                this.isLoadingInfo = false;
            }
            this.isFileInfoResp = true;
        } catch (err) {
            console.error(err);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            this.responseErrorMessage = err;
            this.isFileInfoResp = false;
            this.HDUfileInfoExtended = null;
            this.isLoadingInfo = false;
        }
    }

    @flow.bound
    *getRegionFileInfo(directory: string | null | undefined, file: string | null | undefined) {
        const backendService = BackendService.Instance;
        const requestId = ++this.fileInfoRequestCounter;
        this.isLoadingInfo = true;
        this.isFileInfoResp = false;
        this.regionFileInfo = null;
        this.responseErrorMessage = "";

        try {
            const res = yield backendService.getRegionFileInfo(directory, file);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            if (res.fileInfo && this.selectedFile && res.fileInfo.name === this.selectedFile.name) {
                this.updateFileInfoInFileList(res.fileInfo);
                this.isLoadingInfo = false;
                this.regionFileInfo = res.contents;
            }
            this.isFileInfoResp = true;
        } catch (err) {
            console.error(err);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            this.responseErrorMessage = err;
            this.isFileInfoResp = false;
            this.regionFileInfo = null;
            this.isLoadingInfo = false;
        }
    }

    @flow.bound *getCatalogFileInfo(directory: string | null | undefined, filename: string | null | undefined) {
        const backendService = BackendService.Instance;
        const requestId = ++this.fileInfoRequestCounter;
        this.isLoadingInfo = true;
        this.isFileInfoResp = false;
        this.catalogFileInfo = null;
        this.catalogHeaders = [];
        this.responseErrorMessage = "";

        try {
            const res = yield backendService.getCatalogFileInfo(directory, filename);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            if (res.fileInfo && this.selectedFile && res.fileInfo.name === this.selectedFile.name) {
                this.updateFileInfoInFileList(res.fileInfo);
                this.isLoadingInfo = false;
                this.catalogFileInfo = res.fileInfo;
                this.catalogHeaders = res.headers.sort((a, b) => {
                    return a.columnIndex - b.columnIndex;
                });
            }
            this.isFileInfoResp = true;
        } catch (err) {
            console.error(err);
            if (requestId !== this.fileInfoRequestCounter) {
                return;
            }
            this.responseErrorMessage = err;
            this.isFileInfoResp = false;
            this.catalogFileInfo = null;
            this.isLoadingInfo = false;
        }
    }

    /** In all files mode, updates the file info in the file list if the file type is unknown. */
    private updateFileInfoInFileList = (fileInfo: CARTA.FileInfo.$Properties) => {
        if (AppStore.Instance.preferenceStore.fileFilterMode === FileFilterMode.All) {
            const fileListFiles = this.getfileListByMode?.files;

            if (fileListFiles) {
                const index = fileListFiles.findIndex(item => item.name === fileInfo.name);

                if (index !== -1 && fileListFiles[index].type === CARTA.FileType.UNKNOWN) {
                    fileListFiles[index] = fileInfo;
                }
            }
        }
    };

    /// Update the spectral range for save image file
    @action initialSaveSpectralRange = () => {
        const activeFrame = AppStore.Instance.activeFrame;
        if (activeFrame && activeFrame.numChannels > 1 && activeFrame.isSpectralChannel && activeFrame.channelValueBounds) {
            this.setSaveSpectralStart(Math.min(activeFrame.channelValueBounds.max, activeFrame.channelValueBounds.min));
            this.setSaveSpectralEnd(Math.max(activeFrame.channelValueBounds.max, activeFrame.channelValueBounds.min));
        }
    };

    /**
     * Retrieves Stokes file information from a given directory, file, and HDU.
     *
     * @param directory - The directory where the file is located.
     * @param file - The name of the file.
     * @param hdu - The Header Data Unit (HDU) identifier of the file.
     * @returns A promise resolving to the Stokes file information.
     */
    getStokesFile = async (directory: string, file: string, hdu: string): Promise<CARTA.StokesFile.$Properties | undefined> => {
        try {
            const response = await this.getConcatFilesHeader(directory, file, hdu);
            // In fileInfoExtended: { [k: string]: CARTA.FileInfoExtended.$Properties }, sometimes k is " "
            const k = Object.keys(response.info ?? {})[0];
            return {
                directory,
                file,
                hdu,
                polarizationType: FileBrowserStore.getStokesType(response.info?.[k], response.file)
            };
        } catch (err) {
            console.error(err);
            return undefined;
        }
    };

    /**
     * Retrieves header information from a given directory, file, and HDU.
     *
     * @param directory - The directory where the file is located.
     * @param file - The name of the file.
     * @param hdu - The Header Data Unit (HDU) identifier of the file.
     * @returns A promise resolving to the header information.
     */
    private getConcatFilesHeader = async (directory: string, file: string, hdu: string): Promise<{file: string | null | undefined; info: CARTA.FileInfoExtended.$Properties | null | undefined}> => {
        const res = await BackendService.Instance.getFileInfo(directory, file, hdu);
        return {file: res.fileInfo?.name, info: res.fileInfoExtended};
    };

    /**
     * Obtains the Stokes type of the file from the header information or the filename.
     *
     * @param fileInfoExtended - The header information of the file.
     * @param file - The name of the file.
     * @returns The Stokes type of the file.
     */
    private static getStokesType = (fileInfoExtended: CARTA.FileInfoExtended.$Properties | null | undefined, file: string | null | undefined): CARTA.PolarizationType => {
        let type = fileInfoExtended?.description?.stokesTypes?.[0] ?? CARTA.PolarizationType.POLARIZATION_TYPE_NONE;
        if (type === CARTA.PolarizationType.POLARIZATION_TYPE_NONE) {
            type = FileBrowserStore.getTypeFromName(file);
        }
        return type;
    };

    private static getTypeFromName = (fileName: string | null | undefined): CARTA.PolarizationType => {
        let type = CARTA.PolarizationType.POLARIZATION_TYPE_NONE;
        const words = fileName?.split(/[._]/);
        words?.forEach(word => {
            const matchedType = CARTA.PolarizationType[word?.toUpperCase()];
            // The enum also maps numbers to names, so a word of digits gives a string.
            if (typeof matchedType === "number") {
                type = matchedType;
            }
        });
        return type;
    };

    @action selectFile = (file: ISelectedFile) => {
        const fileList = this.getfileListByMode;
        this.selectedFile = file.fileInfo;

        // The HDU of the last file does not belong to this one.
        this.selectedHDU = file.hdu ?? null;

        if (this.browserMode === BrowserMode.File) {
            this.getFileInfo(fileList?.directory, file.fileInfo?.name, file.hdu);
        } else if (this.browserMode === BrowserMode.SaveFile) {
            this.getFileInfo(fileList?.directory, file.fileInfo?.name, file.hdu);
            this.saveFilename = file.fileInfo?.name;
        } else if (this.isCatalogMode) {
            // The list also has FITS files, such as images. A catalog must not replace them.
            if (this.browserMode === BrowserMode.CatalogSave && /\.(vot|xml)$/i.test(file.fileInfo?.name ?? "")) {
                this.setExportFilename(file.fileInfo?.name);
            }
            this.getCatalogFileInfo(fileList?.directory, file.fileInfo?.name);
        } else {
            this.setExportFilename(file.fileInfo?.name);
            this.getRegionFileInfo(fileList?.directory, file.fileInfo?.name);
        }
    };

    @action selectFolder = (folder: string, isAbsolutePath: boolean = false) => {
        if (isAbsolutePath) {
            this.getFileList(withServerSlashes(folder));
            return;
        }
        const fileList = this.getfileListByMode;
        if (folder === "..") {
            this.selectParent();
        } else if (fileList) {
            const currentDir = fileList.directory;
            let newFolder = folder;
            if (currentDir?.length && !(currentDir.length === 1 && currentDir[0] === "/")) {
                newFolder = `${currentDir}/${folder}`;
            }
            this.getFileList(newFolder);
        }
    };

    @action selectParent() {
        const fileList = this.getfileListByMode;
        if (fileList && fileList.parent) {
            this.getFileList(fileList.parent);
        }
    }

    @action selectHDU = (hdu: string) => {
        if (hdu in (this.HDUfileInfoExtended ?? {})) {
            this.selectedHDU = hdu;
        }
    };

    @action setSelectedTab(newId: TabId) {
        this.selectedTab = newId;
    }

    @action saveStartingDirectory(directory?: string) {
        this.setStartingDirectory(directory);
        const preferenceStore = PreferenceStore.Instance;
        if (preferenceStore.shouldKeepLastUsedFolder) {
            preferenceStore.setPreference(PreferenceKeys.GLOBAL_SAVED_LAST_FOLDER, this.startingDirectory);
        } else {
            preferenceStore.setPreference(PreferenceKeys.GLOBAL_SAVED_LAST_FOLDER, "");
        }
    }

    @action setStartingDirectory(directory?: string) {
        if (directory !== undefined) {
            this.startingDirectory = withServerSlashes(directory);
        } else {
            if (this.isCatalogMode) {
                this.startingDirectory = this.catalogFileList?.directory;
            } else {
                this.startingDirectory = this.fileList?.directory;
            }
        }
    }

    @action restoreStartingDirectory() {
        const preferenceStore = PreferenceStore.Instance;
        if (preferenceStore.shouldKeepLastUsedFolder) {
            if (preferenceStore.lastUsedFolder?.length > 0) {
                this.startingDirectory = preferenceStore.lastUsedFolder;
            } else {
                preferenceStore.setPreference(PreferenceKeys.GLOBAL_SAVED_LAST_FOLDER, "");
            }
        }
    }

    @action setExportFilename = (filename: string | null | undefined) => {
        this.exportFilename = filename;
    };

    @action setExportCoordinateType = (coordType: CARTA.CoordinateType) => {
        this.exportCoordinateType = coordType;
    };

    @action setExportFileType = (fileType: RegionFileType) => {
        this.exportFileType = fileType;
    };

    @action resetExportRegionIndexes = (mode: SelectionMode) => {
        if (AppStore.Instance.activeFrame?.regionSet?.regions) {
            const regions = AppStore.Instance.activeFrame.regionSet.regions;
            // include all region indexes except cursor region
            switch (mode) {
                case SelectionMode.All:
                    this.exportRegionIndexes = Array.from(regions.keys()).slice(1);
                    break;
                case SelectionMode.Annotation:
                    this.exportRegionIndexes = regions.flatMap((region, index) => (region.isAnnotation || this.exportRegionIndexes.includes(index) ? index : []));
                    break;
                case SelectionMode.Region:
                    this.exportRegionIndexes = regions.flatMap((region, index) => (index > 0 && (!region.isAnnotation || this.exportRegionIndexes.includes(index)) ? index : []));
                    break;
            }
        } else {
            this.exportRegionIndexes = [];
        }
    };

    @action clearExportRegionIndexes = (mode: SelectionMode) => {
        const activeFrame = AppStore.Instance.activeFrame;
        if (!activeFrame || !activeFrame.regionSet) {
            this.exportRegionIndexes = [];
            return;
        }

        const regions = activeFrame.regionSet.regions;
        switch (mode) {
            case SelectionMode.All:
                this.exportRegionIndexes = [];
                break;
            case SelectionMode.Region:
                this.exportRegionIndexes = this.exportRegionIndexes?.filter(exportIndex => regions[exportIndex].isAnnotation);
                break;
            case SelectionMode.Annotation:
                this.exportRegionIndexes = this.exportRegionIndexes?.filter(exportIndex => !regions[exportIndex].isAnnotation);
                break;
        }
    };

    @action addExportRegionIndex = (regionIndex: number) => {
        if (!this.exportRegionIndexes.includes(regionIndex)) {
            this.exportRegionIndexes = [...this.exportRegionIndexes, regionIndex].sort((a, b) => a - b);
        }
    };

    @action deleteExportRegionIndex = (regionIndex: number) => {
        const index = this.exportRegionIndexes.indexOf(regionIndex);
        const copy = [...this.exportRegionIndexes];
        if (index > -1) {
            copy.splice(index, 1);
            this.exportRegionIndexes = copy;
        }
    };

    @action updateExportRegionIndexes = (exportRegionIndexes: number[]) => {
        this.exportRegionIndexes = exportRegionIndexes;
    };

    @action setSaveFilename = (filename: string) => {
        this.saveFilename = filename;
    };

    @action setSaveFileType = (fileType: CARTA.FileType) => {
        this.saveFileType = fileType;
    };

    @action setSortingConfig = (columnName: string, direction: number) => {
        const sortingString = (direction >= 0 ? "+" : "-") + columnName.toLowerCase();
        PreferenceStore.Instance.setPreference(PreferenceKeys.SILENT_FILE_SORTING_STRING, sortingString);
    };

    @action setSaveRegionId = (regionId: number) => {
        if (0 <= regionId && isFinite(regionId)) {
            this.saveRegionId = regionId;
        }
    };

    @action setSaveStokesOption = (option: number) => {
        this.saveStokesOption = option;
    };

    @action private resetSaveAxisRanges() {
        this.saveAxisRanges = new Map();
    }

    /** Returns the places to save on an axis with a slider. The default is all of them. */
    getSaveAxisRange(axis: number): AxisPlaceRange {
        return this.saveAxisRanges.get(axis) ?? {first: 0, last: (AppStore.Instance.activeFrame?.axisPlaces.axes.get(axis)?.length ?? 1) - 1};
    }

    @action setSaveAxisRange = (axis: number, range: AxisPlaceRange) => {
        this.saveAxisRanges = new Map([...this.saveAxisRanges, [axis, range]]);
    };

    @computed get hasValidSaveAxisRanges(): boolean {
        return Array.from(this.saveAxisRanges.values()).every(({first, last}) => first <= last);
    }

    /** The chosen ranges for the backend */
    get saveAxisRangeMessages(): CARTA.AxisRange.$Properties[] {
        return Array.from(this.saveAxisRanges, ([axis, {first, last}]) => ({axis, bounds: {min: first, max: last}, stride: 1}));
    }

    @action setSaveSpectralStart = (start: number) => {
        this.saveSpectralStart = start;
    };

    @action setSaveSpectralEnd = (end: number) => {
        this.saveSpectralEnd = end;
    };

    @flow.bound *setSelectedFiles(selection: ISelectedFile[]) {
        this.selectedFiles = selection;
        const selectionNumber = ++this.selectionCounter;

        // for dynamic layout (skip catalog mode — catalog files are not image files)
        if (PreferenceStore.Instance.isDynamicLayoutEnabled && this.browserMode !== BrowserMode.Catalog && selection.length > 0 && selection.every(item => item.isFile)) {
            const ctypes: FileBrowserStore["selectedFilesCtypes"] = yield this.fetchCtypes(selection, () => this.selectionCounter === selectionNumber);
            if (this.selectionCounter === selectionNumber) {
                this.selectedFilesCtypes = ctypes;
                AppStore.Instance.dynamicLayoutStore.matchLayoutMapping(ctypes);
            }
        }
    }

    /** Asks for the axes of several files at a time, and returns them in the order of the files. It stops when they are not wanted any more. */
    private async fetchCtypes(files: ISelectedFile[], isWanted: () => boolean): Promise<FileBrowserStore["selectedFilesCtypes"]> {
        const directory = this.fileList?.directory;
        const answers: CARTA.FileInfoResponse.$Properties[] = new Array(files.length);
        let next = 0;
        const askOneByOne = async () => {
            while (next < files.length && isWanted()) {
                const i = next++;
                answers[i] = await BackendService.Instance.getFileInfo(directory, files[i].fileInfo?.name, files[i].hdu);
            }
        };
        await Promise.all(Array.from({length: FileBrowserStore.MaxInfoRequests}, askOneByOne));

        const ctypes = answers.flatMap(answer => {
            if (!answer.fileInfo || !answer.fileInfoExtended) {
                return [];
            }
            const [firstHdu] = hdusOf(answer);
            const fileInfo: CARTA.FileInfoExtended.$Properties = firstHdu === undefined ? answer.fileInfoExtended : answer.fileInfoExtended[firstHdu];
            return [FileCtypeInfo(fileInfo.description)];
        });
        return {ctype: ctypes.map(({ctype}) => ctype), rank: ctypes.map(({rank}) => rank)};
    }

    @action showLoadingDialog = () => {
        this.isLoadingDialogOpen = true;
    };

    @action updateLoadingState = (progress: number, checkedCount: number, totalCount: number) => {
        this.loadingProgress = progress;
        this.loadingCheckedCount = checkedCount;
        this.loadingTotalCount = totalCount;
    };

    @action resetLoadingStates = () => {
        this.isLoadingList = false;
        this.clearExtendedDelayTimer(true);
        this.isLoadingDialogOpen = false;
        this.updateLoadingState(0, 0, 0);
        this.hasReceivedImportRegionAck = false;
    };

    @action cancelRequestingFileList = () => {
        this.isLoadingList = false;
        if (this.loadingProgress < 1.0) {
            if (this.isCatalogMode) {
                BackendService.Instance.cancelRequestingFileList(CARTA.FileListType.Catalog);
            } else {
                BackendService.Instance.cancelRequestingFileList(CARTA.FileListType.Image);
            }
        }
    };

    @action showExportRegions = (regionId?: number) => {
        if (AppStore.Instance.isReadOnly) {
            return;
        }
        this.showFileBrowser(BrowserMode.RegionExport, false);
        if (regionId) {
            this.clearExportRegionIndexes(SelectionMode.All);
            const frame = AppStore.Instance.activeFrame;
            if (frame?.regionSet?.regions) {
                const regionIndex = frame.regionSet.regions.findIndex(region => region.regionId === regionId);
                this.addExportRegionIndex(regionIndex);
            }
        } else {
            this.resetExportRegionIndexes(SelectionMode.All);
        }
    };

    @action showExportSelectedRegions = () => {
        if (AppStore.Instance.isReadOnly) {
            return;
        }
        this.showFileBrowser(BrowserMode.RegionExport, false);
        this.clearExportRegionIndexes(SelectionMode.All);

        const regions = AppStore.Instance.activeFrame?.regionSet.regions;
        const selectedRegions = AppStore.Instance.activeFrame?.regionSet.selectedRegionsList;
        if (!regions?.length || !selectedRegions?.length) {
            return;
        }

        const selectedIndexes = selectedRegions.map(region => regions.findIndex(candidate => candidate === region)).filter(index => index >= 0);
        this.updateExportRegionIndexes(selectedIndexes);
    };

    @action setSaveRestFreqVal = (val: number) => {
        this.saveRestFreq.value = val;
    };

    @action setSaveRestFreqUnit = (unit: FrequencyUnit) => {
        this.saveRestFreq.unit = unit;
    };

    @action setSaveRestFreq = (freq: Freq) => {
        this.saveRestFreq = freq;
    };

    resetSaveRestFreq = () => {
        const restFreqStore = AppStore.Instance.activeFrame?.restFreqStore;
        if (restFreqStore) {
            this.setSaveRestFreq(restFreqStore.headerRestFreq);
        }
    };

    @computed get saveRestFreqInHz(): number | undefined {
        if (!isFinite(this.saveRestFreq.value)) {
            return undefined;
        }
        return Freq.convertUnitToHz(this.saveRestFreq);
    }

    @computed get HDUList(): OptionProps[] | null {
        return this.HDUfileInfoExtended
            ? Object.keys(this.HDUfileInfoExtended)?.map(hdu => {
                  const extensionName = this.HDUfileInfoExtended?.[hdu]?.description?.extensionName;
                  return {
                      label: extensionName && extensionName !== hdu ? `${hdu}: ${extensionName}` : hdu,
                      value: hdu
                  };
              })
            : null;
    }

    @computed get fileInfoExtended(): CARTA.FileInfoExtended.$Properties | null {
        return this.HDUfileInfoExtended && this.selectedHDU !== null && this.selectedHDU in this.HDUfileInfoExtended ? this.HDUfileInfoExtended[this.selectedHDU] : null;
    }

    @computed get isComplexImage() {
        return !!this.fileInfoExtended?.description?.isComplex;
    }

    @computed get fileInfo() {
        let fileInfo = "";
        if (this.fileInfoExtended?.computedEntries) {
            this.fileInfoExtended.computedEntries.forEach(header => {
                fileInfo += `${header.name} = ${header.value}\n`;
            });
        }
        return fileInfo;
    }

    @computed get headers() {
        let headers = "";
        if (this.fileInfoExtended?.headerEntries) {
            this.fileInfoExtended.headerEntries.forEach(header => {
                if (header.name === "END") {
                    headers += `${header.name}\n`;
                } else {
                    headers += `${header.name} = ${header.value}\n`;
                }
            });
        }
        return headers;
    }

    @computed get getfileListByMode(): BrowserFileList | null {
        switch (this.browserMode) {
            case BrowserMode.Catalog:
            case BrowserMode.CatalogSave:
                return this.catalogFileList;
            default:
                return this.fileList
                    ? {
                          directory: this.fileList.directory,
                          parent: this.fileList.parent,
                          files: this.fileList.files,
                          subdirectories: this.fileList.subdirectories
                      }
                    : null;
        }
    }

    @computed get getBrowserMode(): FileInfoType {
        switch (this.browserMode) {
            case BrowserMode.File:
                return FileInfoType.IMAGE_FILE;
            case BrowserMode.SaveFile:
                return FileInfoType.SAVE_IMAGE;
            case BrowserMode.Catalog:
            case BrowserMode.CatalogSave:
                return FileInfoType.CATALOG_FILE;
            case BrowserMode.RegionExport:
                return FileInfoType.SELECT_REGION;
            default:
                return FileInfoType.REGION_FILE;
        }
    }

    @computed get catalogHeaderDataset(): {columnHeaders: Array<CARTA.CatalogHeader>; columnsData: Map<number, ProcessedColumnData>} {
        const nameData: (string | null | undefined)[] = [];
        const unitData: (string | null | undefined)[] = [];
        const typeData: string[] = [];
        const descriptionData: (string | null | undefined)[] = [];

        for (let index = 0; index < this.catalogHeaders.length; index++) {
            const catalogHeader = this.catalogHeaders[index];
            nameData.push(catalogHeader.name);
            unitData.push(catalogHeader.units);
            typeData.push(getDataTypeString(catalogHeader.dataType));
            descriptionData.push(catalogHeader.description);
        }

        const dataType = CARTA.ColumnType.String;
        const columnsData = new Map<number, ProcessedColumnData>([
            [0, {dataType, data: nameData}],
            [1, {dataType, data: unitData}],
            [2, {dataType, data: typeData}],
            [3, {dataType, data: descriptionData}]
        ]);

        const columnHeaders = [
            new CARTA.CatalogHeader({name: "Name", dataType, columnIndex: 0}),
            new CARTA.CatalogHeader({name: "Unit", dataType, columnIndex: 1}),
            new CARTA.CatalogHeader({name: "Data Type", dataType, columnIndex: 2}),
            new CARTA.CatalogHeader({name: "Description", dataType, columnIndex: 3})
        ];

        return {columnHeaders: columnHeaders, columnsData: columnsData};
    }

    /// Transfer the request from stokes string
    /// to [start, end, stride]
    /// Ex. "ABC" could be "IQU" or "QUV"
    /// Ex. "AB" could be "IQ", "IU", "IV", "QU", "UV", or "QV"
    @computed get saveStokesRange(): number[] {
        // [start, end, stride] for "ABCD"
        const options: number[][] = [
            [], // all
            [0, 0, 1], // A
            [1, 1, 1], // B
            [2, 2, 1], // C
            [3, 3, 1], // D
            [0, 1, 1], // AB
            [1, 2, 1], // BC
            [2, 3, 1], // CD
            [0, 2, 2], // AC
            [0, 3, 3], // AD
            [1, 3, 2], // BD
            [0, 2, 1], // ABC
            [1, 3, 1] // BCD
        ];
        return options[this.saveStokesOption];
    }

    @computed get exportRegionOptions(): LineOption[] {
        const options: LineOption[] = [];
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (frame?.regionSet?.regions) {
            const activeRegionId = appStore.focusedRegion?.regionId ?? RegionId.CURSOR;
            frame.regionSet.regions.forEach((region, index) => {
                if (region.regionId !== RegionId.CURSOR) {
                    options.push({
                        value: index,
                        label: region.nameString,
                        active: region.regionId === activeRegionId,
                        icon: RegionStore.regionIconString(region.regionType),
                        isCustomIcon: RegionStore.isRegionCustomIcon(region.regionType),
                        isAnnotation: region.isAnnotation
                    });
                }
            });
        }
        return options;
    }

    @computed get regionOptionNum(): number {
        return this.exportRegionOptions?.length;
    }

    @computed get annotationOptionNum(): number {
        return this.exportRegionOptions?.reduce((a, option) => a + (option.isAnnotation ? 1 : 0), 0);
    }

    @computed get hasAnnotation(): boolean {
        return this.exportRegionOptions?.some(option => option.isAnnotation);
    }

    @computed get hasRegion(): boolean {
        return this.exportRegionOptions?.some(option => !option.isAnnotation);
    }

    @computed get exportRegionNum(): number {
        return this.exportRegionIndexes?.length;
    }

    @computed get exportAnnotationNum(): number {
        return this.exportRegionIndexes?.reduce((accum, exportIndex, i) => accum + (AppStore.Instance.activeFrame?.regionSet.regions[exportIndex]?.isAnnotation ? 1 : 0), 0);
    }
}
