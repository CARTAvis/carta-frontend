> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FileBrowserStore

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:32

## Constructors

### Constructor

```ts
new FileBrowserStore(): FileBrowserStore;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:84

#### Returns

`FileBrowserStore`

## Properties

### browserMode

```ts
browserMode: BrowserMode = BrowserMode.File;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:44

***

### catalogFileInfo

```ts
catalogFileInfo: any = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:68

***

### catalogFileList

```ts
catalogFileList: BrowserFileList | null = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:66

***

### catalogHeaders

```ts
catalogHeaders: ICatalogHeader[] = [];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:69

***

### exportCoordinateType

```ts
exportCoordinateType: CoordinateType = CARTA.CoordinateType.WORLD;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:61

***

### exportFilename

```ts
exportFilename: string | null | undefined = undefined;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:60

***

### exportFileType

```ts
exportFileType: any = CARTA.FileType.CRTF;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:62

***

### exportRegionIndexes

```ts
exportRegionIndexes: number[] = [];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:63

***

### fileList

```ts
fileList: any = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:46

***

### hasReceivedImportRegionAck

```ts
hasReceivedImportRegionAck: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:54

***

### HDUfileInfoExtended

```ts
HDUfileInfoExtended: 
  | {
[k: string]: IFileInfoExtended;
}
  | null = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:49

***

### isAppendingFrame

```ts
isAppendingFrame: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:45

***

### isExtendedLoading

```ts
isExtendedLoading: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:55

***

### isFileInfoResp

```ts
isFileInfoResp: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:57

***

### isImportingRegions

```ts
isImportingRegions: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:53

***

### isLoadingDialogOpen

```ts
isLoadingDialogOpen: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:105

***

### isLoadingInfo

```ts
isLoadingInfo: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:56

***

### isLoadingList

```ts
isLoadingList: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:52

***

### loadingCheckedCount

```ts
loadingCheckedCount: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:107

***

### loadingProgress

```ts
loadingProgress: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:106

***

### loadingTotalCount

```ts
loadingTotalCount: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:108

***

### regionFileInfo

```ts
regionFileInfo: string[] | null = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:50

***

### responseErrorMessage

```ts
responseErrorMessage: string = "";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:58

***

### saveFilename

```ts
saveFilename: string | null | undefined = "";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:72

***

### saveFileType

```ts
saveFileType: FileType = CARTA.FileType.CASA;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:73

***

### saveRegionId

```ts
saveRegionId: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:78

***

### saveRestFreq

```ts
saveRestFreq: Freq;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:79

***

### saveSpectralEnd

```ts
saveSpectralEnd: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:75

***

### saveSpectralStart

```ts
saveSpectralStart: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:74

***

### saveSpectralStride

```ts
saveSpectralStride: number = 1;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:76

***

### saveStokesOption

```ts
saveStokesOption: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:77

***

### selectedCatalogFile

```ts
selectedCatalogFile: ICatalogFileInfo;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:67

***

### selectedFile

```ts
selectedFile: any = undefined;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:47

***

### selectedFiles

```ts
selectedFiles: ISelectedFile[] = [];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:103

***

### selectedFilesCtypes

```ts
selectedFilesCtypes: object;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:64

#### ctype

```ts
ctype: string[];
```

#### rank

```ts
rank: number[];
```

***

### selectedHDU

```ts
selectedHDU: string | null = null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:48

***

### selectedTab

```ts
selectedTab: TabId = FileInfoType.IMAGE_FILE;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:51

***

### shouldDropDegenerateAxes

```ts
shouldDropDegenerateAxes: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:80

***

### startingDirectory

```ts
startingDirectory: string | null | undefined = "$BASE";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:59

## Accessors

### annotationOptionNum

#### Get Signature

```ts
get annotationOptionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:924

##### Returns

`number`

***

### catalogHeaderDataset

#### Get Signature

```ts
get catalogHeaderDataset(): object;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:842

##### Returns

`object`

###### columnHeaders

```ts
columnHeaders: CatalogHeader[];
```

###### columnsData

```ts
columnsData: Map<number, ProcessedColumnData>;
```

***

### exportAnnotationNum

#### Get Signature

```ts
get exportAnnotationNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:940

##### Returns

`number`

***

### exportRegionNum

#### Get Signature

```ts
get exportRegionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:936

##### Returns

`number`

***

### exportRegionOptions

#### Get Signature

```ts
get exportRegionOptions(): LineOption[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:898

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

***

### fileInfo

#### Get Signature

```ts
get fileInfo(): string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:787

##### Returns

`string`

***

### fileInfoExtended

#### Get Signature

```ts
get fileInfoExtended(): any;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:778

##### Returns

`any`

***

### getBrowserMode

#### Get Signature

```ts
get getBrowserMode(): FileInfoType;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:827

##### Returns

[`FileInfoType`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileInfoType.md)

***

### getfileListByMode

#### Get Signature

```ts
get getfileListByMode(): BrowserFileList | null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:811

##### Returns

[`BrowserFileList`](https://cartavis.org/carta-frontend/api/stores/interfaces/BrowserFileList.md) | `null`

***

### hasAnnotation

#### Get Signature

```ts
get hasAnnotation(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:928

##### Returns

`boolean`

***

### hasRegion

#### Get Signature

```ts
get hasRegion(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:932

##### Returns

`boolean`

***

### HDUList

#### Get Signature

```ts
get HDUList(): OptionProps[] | null;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:762

##### Returns

`OptionProps`\[] | `null`

***

### headers

#### Get Signature

```ts
get headers(): string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:797

##### Returns

`string`

***

### isComplexImage

#### Get Signature

```ts
get isComplexImage(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:782

##### Returns

`boolean`

***

### regionOptionNum

#### Get Signature

```ts
get regionOptionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:920

##### Returns

`number`

***

### saveRestFreqInHz

#### Get Signature

```ts
get saveRestFreqInHz(): number | undefined;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:755

##### Returns

`number` | `undefined`

***

### saveStokesRange

#### Get Signature

```ts
get saveStokesRange(): number[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:878

##### Returns

`number`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): FileBrowserStore;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:35

##### Returns

`FileBrowserStore`

## Methods

### addExportRegionIndex()

```ts
addExportRegionIndex(regionIndex): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:599

#### Parameters

##### regionIndex

`number`

#### Returns

`void`

***

### cancelRequestingFileList()

```ts
cancelRequestingFileList(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:697

#### Returns

`void`

***

### clearExportRegionIndexes()

```ts
clearExportRegionIndexes(mode): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:578

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/SelectionMode.md)

#### Returns

`void`

***

### deleteExportRegionIndex()

```ts
deleteExportRegionIndex(regionIndex): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:605

#### Parameters

##### regionIndex

`number`

#### Returns

`void`

***

### getCatalogFileInfo()

```ts
getCatalogFileInfo(directory, filename): Generator<Promise<ICatalogFileInfoResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:319

#### Parameters

##### directory

`string` | `null` | `undefined`

##### filename

`string` | `null` | `undefined`

#### Returns

`Generator`\<`Promise`\<`ICatalogFileInfoResponse`>, `void`, `unknown`>

***

### getFileInfo()

```ts
getFileInfo(
   directory, 
   file, 
   hdu
): Generator<Promise<IFileInfoResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:266

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

##### hdu

`string` | `undefined`

#### Returns

`Generator`\<`Promise`\<`IFileInfoResponse`>, `void`, `unknown`>

***

### getFileList()

```ts
getFileList(directory?): Generator<Promise<IFileListResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:185

#### Parameters

##### directory?

`string` | `null` = `""`

#### Returns

`Generator`\<`Promise`\<`IFileListResponse`>, `void`, `unknown`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Generator<Promise<IRegionFileInfoResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:295

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

#### Returns

`Generator`\<`Promise`\<`IRegionFileInfoResponse`>, `void`, `unknown`>

***

### getStokesFile()

```ts
getStokesFile(
   directory, 
   file, 
   hdu
): Promise<any>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:379

Retrieves Stokes file information from a given directory, file, and HDU.

#### Parameters

##### directory

`string`

The directory where the file is located.

##### file

`string`

The name of the file.

##### hdu

`string`

The Header Data Unit (HDU) identifier of the file.

#### Returns

`Promise`\<`any`>

A promise resolving to the Stokes file information.

***

### hideFileBrowser()

```ts
hideFileBrowser(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:155

#### Returns

`void`

***

### initialSaveSpectralRange()

```ts
initialSaveSpectralRange(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:363

#### Returns

`void`

***

### resetExportRegionIndexes()

```ts
resetExportRegionIndexes(mode): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:558

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/SelectionMode.md)

#### Returns

`void`

***

### resetLoadingStates()

```ts
resetLoadingStates(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:689

#### Returns

`void`

***

### resetSaveRestFreq()

```ts
resetSaveRestFreq(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:748

#### Returns

`void`

***

### restoreStartingDirectory()

```ts
restoreStartingDirectory(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:535

#### Returns

`void`

***

### saveStartingDirectory()

```ts
saveStartingDirectory(directory?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:513

#### Parameters

##### directory?

`string`

#### Returns

`void`

***

### selectedFilesCtypeInfo()

```ts
selectedFilesCtypeInfo(): Generator<Promise<IFileInfoResponse>, {
  ctype: string[];
  rank: number[];
}, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:655

#### Returns

`Generator`\<`Promise`\<`IFileInfoResponse`>, \{
`ctype`: `string`\[];
`rank`: `number`\[];
}, `unknown`>

***

### selectFile()

```ts
selectFile(file): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:457

#### Parameters

##### file

[`ISelectedFile`](https://cartavis.org/carta-frontend/api/stores/interfaces/ISelectedFile.md)

#### Returns

`void`

***

### selectFolder()

```ts
selectFolder(folder, isAbsolutePath?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:478

#### Parameters

##### folder

`string`

##### isAbsolutePath?

`boolean` = `false`

#### Returns

`void`

***

### selectHDU()

```ts
selectHDU(hdu): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:503

#### Parameters

##### hdu

`string`

#### Returns

`void`

***

### selectParent()

```ts
selectParent(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:496

#### Returns

`void`

***

### setCatalogFileList()

```ts
setCatalogFileList(fileListResponse): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:163

#### Parameters

##### fileListResponse

`ICatalogListResponse`

#### Returns

`void`

***

### setExportCoordinateType()

```ts
setExportCoordinateType(coordType): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:550

#### Parameters

##### coordType

`CoordinateType`

#### Returns

`void`

***

### setExportFilename()

```ts
setExportFilename(filename): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:546

#### Parameters

##### filename

`string` | `null` | `undefined`

#### Returns

`void`

***

### setExportFileType()

```ts
setExportFileType(fileType): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:554

#### Parameters

##### fileType

`any`

#### Returns

`void`

***

### setFileList()

```ts
setFileList(fileListResponse): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:159

#### Parameters

##### fileListResponse

`IFileListResponse`

#### Returns

`void`

***

### setHasReceivedImportRegionAck()

```ts
setHasReceivedImportRegionAck(hasReceivedImportRegionAck): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:114

#### Parameters

##### hasReceivedImportRegionAck

`boolean`

#### Returns

`void`

***

### setImportingRegions()

```ts
setImportingRegions(isImportingRegions): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:110

#### Parameters

##### isImportingRegions

`boolean`

#### Returns

`void`

***

### setSaveFilename()

```ts
setSaveFilename(filename): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:618

#### Parameters

##### filename

`string`

#### Returns

`void`

***

### setSaveFileType()

```ts
setSaveFileType(fileType): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:622

#### Parameters

##### fileType

`FileType`

#### Returns

`void`

***

### setSaveRegionId()

```ts
setSaveRegionId(regionId): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:631

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### setSaveRestFreq()

```ts
setSaveRestFreq(freq): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:744

#### Parameters

##### freq

[`Freq`](https://cartavis.org/carta-frontend/api/models/classes/Freq.md)

#### Returns

`void`

***

### setSaveRestFreqUnit()

```ts
setSaveRestFreqUnit(unit): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:740

#### Parameters

##### unit

[`FrequencyUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrequencyUnit.md)

#### Returns

`void`

***

### setSaveRestFreqVal()

```ts
setSaveRestFreqVal(val): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:736

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSaveSpectralEnd()

```ts
setSaveSpectralEnd(end): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:641

#### Parameters

##### end

`number`

#### Returns

`void`

***

### setSaveSpectralStart()

```ts
setSaveSpectralStart(start): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:637

#### Parameters

##### start

`number`

#### Returns

`void`

***

### setSelectedFiles()

```ts
setSelectedFiles(selection): Generator<Generator<Promise<IFileInfoResponse>, {
  ctype: string[];
  rank: number[];
}, unknown>, void, {
  ctype: string[];
  rank: number[];
}>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:645

#### Parameters

##### selection

[`ISelectedFile`](https://cartavis.org/carta-frontend/api/stores/interfaces/ISelectedFile.md)\[]

#### Returns

`Generator`\<`Generator`\<`Promise`\<`IFileInfoResponse`>, \{
`ctype`: `string`\[];
`rank`: `number`\[];
}, `unknown`>, `void`, \{
`ctype`: `string`\[];
`rank`: `number`\[];
}>

***

### setSelectedTab()

```ts
setSelectedTab(newId): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:509

#### Parameters

##### newId

`TabId`

#### Returns

`void`

***

### setSortingConfig()

```ts
setSortingConfig(columnName, direction): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:626

#### Parameters

##### columnName

`string`

##### direction

`number`

#### Returns

`void`

***

### setStartingDirectory()

```ts
setStartingDirectory(directory?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:523

#### Parameters

##### directory?

`string`

#### Returns

`void`

***

### showExportRegions()

```ts
showExportRegions(regionId?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:708

#### Parameters

##### regionId?

`number`

#### Returns

`void`

***

### showExportSelectedRegions()

```ts
showExportSelectedRegions(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:722

#### Returns

`void`

***

### showFileBrowser()

```ts
showFileBrowser(mode, shouldAppend?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:118

#### Parameters

##### mode

[`BrowserMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/BrowserMode.md)

##### shouldAppend?

`boolean` = `false`

#### Returns

`void`

***

### showLoadingDialog()

```ts
showLoadingDialog(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:679

#### Returns

`void`

***

### updateExportRegionIndexes()

```ts
updateExportRegionIndexes(exportRegionIndexes): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:614

#### Parameters

##### exportRegionIndexes

`number`\[]

#### Returns

`void`

***

### updateLoadingState()

```ts
updateLoadingState(
   progress, 
   checkedCount, 
   totalCount
): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:683

#### Parameters

##### progress

`number`

##### checkedCount

`number`

##### totalCount

`number`

#### Returns

`void`
