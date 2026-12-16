> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: FileBrowserStore

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:53

## Constructors

### Constructor

```ts
new FileBrowserStore(): FileBrowserStore;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:105

#### Returns

`FileBrowserStore`

## Properties

### appendingFrame

```ts
appendingFrame: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:66

***

### browserMode

```ts
browserMode: BrowserMode = BrowserMode.File;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:65

***

### catalogFileInfo

```ts
catalogFileInfo: any;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:89

***

### catalogFileList

```ts
catalogFileList: BrowserFileList;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:87

***

### catalogHeaders

```ts
catalogHeaders: ICatalogHeader[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:90

***

### exportCoordinateType

```ts
exportCoordinateType: CoordinateType;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:82

***

### exportFilename

```ts
exportFilename: string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:81

***

### exportFileType

```ts
exportFileType: any;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:83

***

### exportRegionIndexes

```ts
exportRegionIndexes: number[] = [];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:84

***

### extendedLoading

```ts
extendedLoading: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:76

***

### fileInfoResp

```ts
fileInfoResp: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:78

***

### fileList

```ts
fileList: BrowserFileList;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:67

***

### hasReceivedImportRegionAck

```ts
hasReceivedImportRegionAck: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:75

***

### HDUfileInfoExtended

```ts
HDUfileInfoExtended: object;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:70

#### Index Signature

```ts
[k: string]: IFileInfoExtended
```

***

### isImportingRegions

```ts
isImportingRegions: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:74

***

### isLoadingDialogOpen

```ts
isLoadingDialogOpen: boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:128

***

### loadingCheckedCount

```ts
loadingCheckedCount: number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:130

***

### loadingInfo

```ts
loadingInfo: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:77

***

### loadingList

```ts
loadingList: boolean = false;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:73

***

### loadingProgress

```ts
loadingProgress: number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:129

***

### loadingTotalCount

```ts
loadingTotalCount: number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:131

***

### regionFileInfo

```ts
regionFileInfo: string[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:71

***

### responseErrorMessage

```ts
responseErrorMessage: string = "";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:79

***

### saveFilename

```ts
saveFilename: string = "";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:93

***

### saveFileType

```ts
saveFileType: FileType = CARTA.FileType.CASA;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:94

***

### saveRegionId

```ts
saveRegionId: number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:99

***

### saveRestFreq

```ts
saveRestFreq: Freq;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:100

***

### saveSpectralEnd

```ts
saveSpectralEnd: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:96

***

### saveSpectralStart

```ts
saveSpectralStart: number = 0;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:95

***

### saveSpectralStride

```ts
saveSpectralStride: number = 1;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:97

***

### saveStokesOption

```ts
saveStokesOption: number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:98

***

### selectedCatalogFile

```ts
selectedCatalogFile: ICatalogFileInfo;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:88

***

### selectedFile

```ts
selectedFile: any;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:68

***

### selectedFiles

```ts
selectedFiles: ISelectedFile[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:126

***

### selectedFilesCtypes

```ts
selectedFilesCtypes: object;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:85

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
selectedHDU: string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:69

***

### selectedTab

```ts
selectedTab: TabId = FileInfoType.IMAGE_FILE;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:72

***

### shouldDropDegenerateAxes

```ts
shouldDropDegenerateAxes: boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:101

***

### startingDirectory

```ts
startingDirectory: string = "$BASE";
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:80

## Accessors

### annotationOptionNum

#### Get Signature

```ts
get annotationOptionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:922

##### Returns

`number`

***

### catalogHeaderDataset

#### Get Signature

```ts
get catalogHeaderDataset(): object;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:840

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:938

##### Returns

`number`

***

### exportRegionNum

#### Get Signature

```ts
get exportRegionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:934

##### Returns

`number`

***

### exportRegionOptions

#### Get Signature

```ts
get exportRegionOptions(): LineOption[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:896

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

***

### fileInfo

#### Get Signature

```ts
get fileInfo(): string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:792

##### Returns

`string`

***

### fileInfoExtended

#### Get Signature

```ts
get fileInfoExtended(): any;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:783

##### Returns

`any`

***

### getBrowserMode

#### Get Signature

```ts
get getBrowserMode(): FileInfoType;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:825

##### Returns

[`FileInfoType`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/FileInfoType.md)

***

### getfileListByMode

#### Get Signature

```ts
get getfileListByMode(): BrowserFileList;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:816

##### Returns

[`BrowserFileList`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/BrowserFileList.md)

***

### HDUList

#### Get Signature

```ts
get HDUList(): OptionProps[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:767

##### Returns

`OptionProps`\[]

***

### headers

#### Get Signature

```ts
get headers(): string;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:802

##### Returns

`string`

***

### includesAnnotation

#### Get Signature

```ts
get includesAnnotation(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:926

##### Returns

`boolean`

***

### includesRegion

#### Get Signature

```ts
get includesRegion(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:930

##### Returns

`boolean`

***

### isComplexImage

#### Get Signature

```ts
get isComplexImage(): boolean;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:787

##### Returns

`boolean`

***

### regionOptionNum

#### Get Signature

```ts
get regionOptionNum(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:918

##### Returns

`number`

***

### saveRestFreqInHz

#### Get Signature

```ts
get saveRestFreqInHz(): number;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:760

##### Returns

`number`

***

### saveStokesRange

#### Get Signature

```ts
get saveStokesRange(): number[];
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:876

##### Returns

`number`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): FileBrowserStore;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:56

##### Returns

`FileBrowserStore`

## Methods

### addExportRegionIndex()

```ts
addExportRegionIndex(regionIndex): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:618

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:716

#### Returns

`void`

***

### clearExportRegionIndexes()

```ts
clearExportRegionIndexes(mode): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:603

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SelectionMode.md)

#### Returns

`void`

***

### deleteExportRegionIndex()

```ts
deleteExportRegionIndex(regionIndex): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:624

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:344

#### Parameters

##### directory

`string`

##### filename

`string`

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:291

#### Parameters

##### directory

`string`

##### file

`string`

##### hdu

`string`

#### Returns

`Generator`\<`Promise`\<`IFileInfoResponse`>, `void`, `unknown`>

***

### getFileList()

```ts
getFileList(directory?): Generator<Promise<IFileListResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:210

#### Parameters

##### directory?

`string` = `""`

#### Returns

`Generator`\<`Promise`\<`IFileListResponse`>, `void`, `unknown`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Generator<Promise<IRegionFileInfoResponse>, void, unknown>;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:320

#### Parameters

##### directory

`string`

##### file

`string`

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:404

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:178

#### Returns

`void`

***

### initialSaveSpectralRange()

```ts
initialSaveSpectralRange(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:388

#### Returns

`void`

***

### resetExportRegionIndexes()

```ts
resetExportRegionIndexes(mode): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:583

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SelectionMode.md)

#### Returns

`void`

***

### resetLoadingStates()

```ts
resetLoadingStates(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:708

#### Returns

`void`

***

### resetSaveRestFreq()

```ts
resetSaveRestFreq(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:753

#### Returns

`void`

***

### restoreStartingDirectory()

```ts
restoreStartingDirectory(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:560

#### Returns

`void`

***

### saveStartingDirectory()

```ts
saveStartingDirectory(directory?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:538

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:674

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:482

#### Parameters

##### file

[`ISelectedFile`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/ISelectedFile.md)

#### Returns

`void`

***

### selectFolder()

```ts
selectFolder(folder, absolutePath?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:503

#### Parameters

##### folder

`string`

##### absolutePath?

`boolean` = `false`

#### Returns

`void`

***

### selectHDU()

```ts
selectHDU(hdu): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:528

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:521

#### Returns

`void`

***

### setCatalogFileList()

```ts
setCatalogFileList(fileListResponse): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:186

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:575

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:571

#### Parameters

##### filename

`string`

#### Returns

`void`

***

### setExportFileType()

```ts
setExportFileType(fileType): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:579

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:182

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:137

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:133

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:637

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:641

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:650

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:749

#### Parameters

##### freq

[`Freq`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Freq.md)

#### Returns

`void`

***

### setSaveRestFreqUnit()

```ts
setSaveRestFreqUnit(unit): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:745

#### Parameters

##### unit

[`FrequencyUnit`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/FrequencyUnit.md)

#### Returns

`void`

***

### setSaveRestFreqVal()

```ts
setSaveRestFreqVal(val): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:741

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:660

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:656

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:664

#### Parameters

##### selection

[`ISelectedFile`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/ISelectedFile.md)\[]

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:534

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:645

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:548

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:727

#### Parameters

##### regionId?

`number`

#### Returns

`void`

***

### showFileBrowser()

```ts
showFileBrowser(mode, append?): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:141

#### Parameters

##### mode

[`BrowserMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/BrowserMode.md)

##### append?

`boolean` = `false`

#### Returns

`void`

***

### showLoadingDialog()

```ts
showLoadingDialog(): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:698

#### Returns

`void`

***

### updateExportRegionIndexes()

```ts
updateExportRegionIndexes(exportRegionIndexes): void;
```

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:633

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

Defined in: stores/FileBrowserStore/FileBrowserStore.ts:702

#### Parameters

##### progress

`number`

##### checkedCount

`number`

##### totalCount

`number`

#### Returns

`void`
