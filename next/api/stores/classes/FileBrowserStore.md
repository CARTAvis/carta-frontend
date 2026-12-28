> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FileBrowserStore

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L32)

## Constructors

### Constructor

```ts
new FileBrowserStore(): FileBrowserStore;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L87)

#### Returns

`FileBrowserStore`

## Properties

### browserMode

```ts
browserMode: BrowserMode = BrowserMode.File;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L44)

***

### catalogFileInfo

```ts
catalogFileInfo: any = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L68)

***

### catalogFileList

```ts
catalogFileList: BrowserFileList | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L66)

***

### catalogHeaders

```ts
catalogHeaders: $Properties[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L69)

***

### exportCoordinateType

```ts
exportCoordinateType: CoordinateType = CARTA.CoordinateType.WORLD;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L61)

***

### exportFilename

```ts
exportFilename: string | null | undefined = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L60)

***

### exportFileType

```ts
exportFileType: any = CARTA.FileType.CRTF;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L62)

***

### exportRegionIndexes

```ts
exportRegionIndexes: number[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L63)

***

### fileList

```ts
fileList: any = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L46)

***

### filePick

```ts
filePick: 
  | {
  mode:   | File
     | Catalog;
  resolve: (location) => void;
}
  | undefined = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L132)

The file that a workspace restore asks the user to choose, while the file browser is open for
it. The browser then returns the chosen file, and does not open it.

***

### hasReceivedImportRegionAck

```ts
hasReceivedImportRegionAck: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L54)

***

### HDUfileInfoExtended

```ts
HDUfileInfoExtended: 
  | {
[k: string]: $Properties;
}
  | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L49)

***

### isAppendingFrame

```ts
isAppendingFrame: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L45)

***

### isExtendedLoading

```ts
isExtendedLoading: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L55)

***

### isFileInfoResp

```ts
isFileInfoResp: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L57)

***

### isImportingRegions

```ts
isImportingRegions: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L53)

***

### isLoadingDialogOpen

```ts
isLoadingDialogOpen: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L115)

***

### isLoadingInfo

```ts
isLoadingInfo: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L56)

***

### isLoadingList

```ts
isLoadingList: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L52)

***

### loadingCheckedCount

```ts
loadingCheckedCount: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L117)

***

### loadingProgress

```ts
loadingProgress: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L116)

***

### loadingTotalCount

```ts
loadingTotalCount: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L118)

***

### regionFileInfo

```ts
regionFileInfo: string[] | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L50)

***

### responseErrorMessage

```ts
responseErrorMessage: string = "";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L58)

***

### saveFilename

```ts
saveFilename: string | null | undefined = "";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L72)

***

### saveFileType

```ts
saveFileType: FileType = CARTA.FileType.CASA;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L73)

***

### saveRegionId

```ts
saveRegionId: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L78)

***

### saveRestFreq

```ts
saveRestFreq: Freq;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L79)

***

### saveSpectralEnd

```ts
saveSpectralEnd: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L75)

***

### saveSpectralStart

```ts
saveSpectralStart: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L74)

***

### saveSpectralStride

```ts
saveSpectralStride: number = 1;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L76)

***

### saveStokesOption

```ts
saveStokesOption: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L77)

***

### selectedCatalogFile

```ts
selectedCatalogFile: any = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L67)

***

### selectedFile

```ts
selectedFile: any = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L47)

***

### selectedFiles

```ts
selectedFiles: ISelectedFile[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:113](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L113)

***

### selectedFilesCtypes

```ts
selectedFilesCtypes: object;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L64)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L48)

***

### selectedTab

```ts
selectedTab: TabId = FileInfoType.IMAGE_FILE;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L51)

***

### shouldDropDegenerateAxes

```ts
shouldDropDegenerateAxes: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L80)

***

### startingDirectory

```ts
startingDirectory: string | null | undefined = "$BASE";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L59)

## Accessors

### annotationOptionNum

#### Get Signature

```ts
get annotationOptionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1054](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1054)

##### Returns

`number`

***

### catalogHeaderDataset

#### Get Signature

```ts
get catalogHeaderDataset(): object;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:972](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L972)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1070](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1070)

##### Returns

`number`

***

### exportRegionNum

#### Get Signature

```ts
get exportRegionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1066](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1066)

##### Returns

`number`

***

### exportRegionOptions

#### Get Signature

```ts
get exportRegionOptions(): LineOption[];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1028)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### fileInfo

#### Get Signature

```ts
get fileInfo(): string;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:917](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L917)

##### Returns

`string`

***

### fileInfoExtended

#### Get Signature

```ts
get fileInfoExtended(): any;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:908](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L908)

##### Returns

`any`

***

### getBrowserMode

#### Get Signature

```ts
get getBrowserMode(): FileInfoType;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:957](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L957)

##### Returns

[`FileInfoType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileInfoType.md)

***

### getfileListByMode

#### Get Signature

```ts
get getfileListByMode(): BrowserFileList | null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:941](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L941)

##### Returns

[`BrowserFileList`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/BrowserFileList.md) | `null`

***

### hasAnnotation

#### Get Signature

```ts
get hasAnnotation(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1058](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1058)

##### Returns

`boolean`

***

### hasRegion

#### Get Signature

```ts
get hasRegion(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1062](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1062)

##### Returns

`boolean`

***

### HDUList

#### Get Signature

```ts
get HDUList(): OptionProps[] | null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:892](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L892)

##### Returns

`OptionProps`\[] | `null`

***

### headers

#### Get Signature

```ts
get headers(): string;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:927](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L927)

##### Returns

`string`

***

### isComplexImage

#### Get Signature

```ts
get isComplexImage(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:912](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L912)

##### Returns

`boolean`

***

### regionOptionNum

#### Get Signature

```ts
get regionOptionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1050](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1050)

##### Returns

`number`

***

### saveRestFreqInHz

#### Get Signature

```ts
get saveRestFreqInHz(): number | undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:885](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L885)

##### Returns

`number` | `undefined`

***

### saveStokesRange

#### Get Signature

```ts
get saveStokesRange(): number[];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1008](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L1008)

##### Returns

`number`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): FileBrowserStore;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L35)

##### Returns

`FileBrowserStore`

## Methods

### addExportRegionIndex()

```ts
addExportRegionIndex(regionIndex): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:719](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L719)

#### Parameters

##### regionIndex

`number`

#### Returns

`void`

***

### cancelFilePick()

```ts
cancelFilePick(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L184)

End a pick without a file, and close the browser that is open for it. A restore that ends uses this.

#### Returns

`void`

***

### cancelRequestingFileList()

```ts
cancelRequestingFileList(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:821](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L821)

#### Returns

`void`

***

### choosePickedFile()

```ts
choosePickedFile(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:165](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L165)

Return the selected file to the restore that asked for it, and close the browser.

#### Returns

`void`

***

### clearExportRegionIndexes()

```ts
clearExportRegionIndexes(mode): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:698](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L698)

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SelectionMode.md)

#### Returns

`void`

***

### deleteExportRegionIndex()

```ts
deleteExportRegionIndex(regionIndex): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L725)

#### Parameters

##### regionIndex

`number`

#### Returns

`void`

***

### getCatalogFileInfo()

```ts
getCatalogFileInfo(directory, filename): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:431](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L431)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### filename

`string` | `null` | `undefined`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### getFileInfo()

```ts
getFileInfo(
   directory, 
   file, 
   hdu
): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:364](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L364)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

##### hdu

`string` | `undefined`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### getFileList()

```ts
getFileList(directory?): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L277)

#### Parameters

##### directory?

`string` | `null` = `""`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L400)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### getStokesFile()

```ts
getStokesFile(
   directory, 
   file, 
   hdu
): Promise<any>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:498](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L498)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L246)

#### Returns

`void`

***

### initialSaveSpectralRange()

```ts
initialSaveSpectralRange(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:482](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L482)

#### Returns

`void`

***

### pickFile()

```ts
pickFile(kind): Promise<
  | WorkspaceFileLocation
| undefined>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L141)

Open the file browser for the user to choose an image or a catalog file, and do not open the
file. A workspace restore uses this. So the browser opens during a restore, when the other
modes do not open.

#### Parameters

##### kind

`"catalog"` | `"image"`

#### Returns

`Promise`\<
\| [`WorkspaceFileLocation`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceFileLocation.md)
\| `undefined`>

the chosen file, or undefined when the user closes the browser without one.

***

### resetExportRegionIndexes()

```ts
resetExportRegionIndexes(mode): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L678)

#### Parameters

##### mode

[`SelectionMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SelectionMode.md)

#### Returns

`void`

***

### resetLoadingStates()

```ts
resetLoadingStates(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:813](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L813)

#### Returns

`void`

***

### resetSaveRestFreq()

```ts
resetSaveRestFreq(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:878](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L878)

#### Returns

`void`

***

### restoreStartingDirectory()

```ts
restoreStartingDirectory(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:655](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L655)

#### Returns

`void`

***

### saveStartingDirectory()

```ts
saveStartingDirectory(directory?): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:633](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L633)

#### Parameters

##### directory?

`string`

#### Returns

`void`

***

### selectedFilesCtypeInfo()

```ts
selectedFilesCtypeInfo(): Generator<Promise<$Properties>, {
  ctype: string[];
  rank: number[];
}, unknown>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:779](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L779)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, \{
`ctype`: `string`\[];
`rank`: `number`\[];
}, `unknown`>

***

### selectFile()

```ts
selectFile(file): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L577)

#### Parameters

##### file

[`ISelectedFile`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ISelectedFile.md)

#### Returns

`void`

***

### selectFolder()

```ts
selectFolder(folder, isAbsolutePath?): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:598](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L598)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:623](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L623)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L616)

#### Returns

`void`

***

### setCatalogFileList()

```ts
setCatalogFileList(fileListResponse): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L255)

#### Parameters

##### fileListResponse

`$Properties`

#### Returns

`void`

***

### setExportCoordinateType()

```ts
setExportCoordinateType(coordType): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:670](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L670)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L666)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L674)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L251)

#### Parameters

##### fileListResponse

`$Properties`

#### Returns

`void`

***

### setHasReceivedImportRegionAck()

```ts
setHasReceivedImportRegionAck(hasReceivedImportRegionAck): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:124](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L124)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L120)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:738](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L738)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:742](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L742)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:751](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L751)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:874](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L874)

#### Parameters

##### freq

[`Freq`](https://cartavis.org/carta-frontend/next/api/models/classes/Freq.md)

#### Returns

`void`

***

### setSaveRestFreqUnit()

```ts
setSaveRestFreqUnit(unit): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:870](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L870)

#### Parameters

##### unit

[`FrequencyUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrequencyUnit.md)

#### Returns

`void`

***

### setSaveRestFreqVal()

```ts
setSaveRestFreqVal(val): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:866](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L866)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:765](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L765)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:761](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L761)

#### Parameters

##### start

`number`

#### Returns

`void`

***

### setSaveStokesOption()

```ts
setSaveStokesOption(option): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:757](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L757)

#### Parameters

##### option

`number`

#### Returns

`void`

***

### setSelectedFiles()

```ts
setSelectedFiles(selection): Generator<Generator<Promise<$Properties>, {
  ctype: string[];
  rank: number[];
}, unknown>, void, {
  ctype: string[];
  rank: number[];
}>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:769](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L769)

#### Parameters

##### selection

[`ISelectedFile`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ISelectedFile.md)\[]

#### Returns

`Generator`\<`Generator`\<`Promise`\<`$Properties`>, \{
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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:629](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L629)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:746](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L746)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:643](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L643)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:832](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L832)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:849](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L849)

#### Returns

`void`

***

### showFileBrowser()

```ts
showFileBrowser(mode, shouldAppend?): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:197](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L197)

#### Parameters

##### mode

[`BrowserMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BrowserMode.md)

##### shouldAppend?

`boolean` = `false`

#### Returns

`void`

***

### showLoadingDialog()

```ts
showLoadingDialog(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:803](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L803)

#### Returns

`void`

***

### updateExportRegionIndexes()

```ts
updateExportRegionIndexes(exportRegionIndexes): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:734](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L734)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:807](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/FileBrowserStore/FileBrowserStore.ts#L807)

#### Parameters

##### progress

`number`

##### checkedCount

`number`

##### totalCount

`number`

#### Returns

`void`
