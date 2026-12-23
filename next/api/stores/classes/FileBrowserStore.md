> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FileBrowserStore

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L32)

## Constructors

### Constructor

```ts
new FileBrowserStore(): FileBrowserStore;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L84)

#### Returns

`FileBrowserStore`

## Properties

### browserMode

```ts
browserMode: BrowserMode = BrowserMode.File;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L44)

***

### catalogFileInfo

```ts
catalogFileInfo: any = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L68)

***

### catalogFileList

```ts
catalogFileList: BrowserFileList | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L66)

***

### catalogHeaders

```ts
catalogHeaders: $Properties[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L69)

***

### exportCoordinateType

```ts
exportCoordinateType: CoordinateType = CARTA.CoordinateType.WORLD;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L61)

***

### exportFilename

```ts
exportFilename: string | null | undefined = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L60)

***

### exportFileType

```ts
exportFileType: any = CARTA.FileType.CRTF;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L62)

***

### exportRegionIndexes

```ts
exportRegionIndexes: number[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L63)

***

### fileList

```ts
fileList: any = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L46)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L122)

The file that a workspace restore asks the user to choose, while the file browser is open for
it. The browser then returns the chosen file, and does not open it.

***

### hasReceivedImportRegionAck

```ts
hasReceivedImportRegionAck: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L54)

***

### HDUfileInfoExtended

```ts
HDUfileInfoExtended: 
  | {
[k: string]: $Properties;
}
  | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L49)

***

### isAppendingFrame

```ts
isAppendingFrame: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L45)

***

### isExtendedLoading

```ts
isExtendedLoading: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L55)

***

### isFileInfoResp

```ts
isFileInfoResp: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L57)

***

### isImportingRegions

```ts
isImportingRegions: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L53)

***

### isLoadingDialogOpen

```ts
isLoadingDialogOpen: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L105)

***

### isLoadingInfo

```ts
isLoadingInfo: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L56)

***

### isLoadingList

```ts
isLoadingList: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L52)

***

### loadingCheckedCount

```ts
loadingCheckedCount: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L107)

***

### loadingProgress

```ts
loadingProgress: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L106)

***

### loadingTotalCount

```ts
loadingTotalCount: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L108)

***

### regionFileInfo

```ts
regionFileInfo: string[] | null = null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L50)

***

### responseErrorMessage

```ts
responseErrorMessage: string = "";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L58)

***

### saveFilename

```ts
saveFilename: string | null | undefined = "";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L72)

***

### saveFileType

```ts
saveFileType: FileType = CARTA.FileType.CASA;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L73)

***

### saveRegionId

```ts
saveRegionId: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L78)

***

### saveRestFreq

```ts
saveRestFreq: Freq;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L79)

***

### saveSpectralEnd

```ts
saveSpectralEnd: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L75)

***

### saveSpectralStart

```ts
saveSpectralStart: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L74)

***

### saveSpectralStride

```ts
saveSpectralStride: number = 1;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L76)

***

### saveStokesOption

```ts
saveStokesOption: number = 0;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L77)

***

### selectedCatalogFile

```ts
selectedCatalogFile: any = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L67)

***

### selectedFile

```ts
selectedFile: any = undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L47)

***

### selectedFiles

```ts
selectedFiles: ISelectedFile[] = [];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L103)

***

### selectedFilesCtypes

```ts
selectedFilesCtypes: object;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L64)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L48)

***

### selectedTab

```ts
selectedTab: TabId = FileInfoType.IMAGE_FILE;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L51)

***

### shouldDropDegenerateAxes

```ts
shouldDropDegenerateAxes: boolean = false;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L80)

***

### startingDirectory

```ts
startingDirectory: string | null | undefined = "$BASE";
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L59)

## Accessors

### annotationOptionNum

#### Get Signature

```ts
get annotationOptionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1011](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1011)

##### Returns

`number`

***

### catalogHeaderDataset

#### Get Signature

```ts
get catalogHeaderDataset(): object;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:929](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L929)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1027](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1027)

##### Returns

`number`

***

### exportRegionNum

#### Get Signature

```ts
get exportRegionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1023](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1023)

##### Returns

`number`

***

### exportRegionOptions

#### Get Signature

```ts
get exportRegionOptions(): LineOption[];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:985](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L985)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### fileInfo

#### Get Signature

```ts
get fileInfo(): string;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:874](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L874)

##### Returns

`string`

***

### fileInfoExtended

#### Get Signature

```ts
get fileInfoExtended(): any;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:865](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L865)

##### Returns

`any`

***

### getBrowserMode

#### Get Signature

```ts
get getBrowserMode(): FileInfoType;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:914](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L914)

##### Returns

[`FileInfoType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileInfoType.md)

***

### getfileListByMode

#### Get Signature

```ts
get getfileListByMode(): BrowserFileList | null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:898](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L898)

##### Returns

[`BrowserFileList`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/BrowserFileList.md) | `null`

***

### hasAnnotation

#### Get Signature

```ts
get hasAnnotation(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1015](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1015)

##### Returns

`boolean`

***

### hasRegion

#### Get Signature

```ts
get hasRegion(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1019](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1019)

##### Returns

`boolean`

***

### HDUList

#### Get Signature

```ts
get HDUList(): OptionProps[] | null;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:849](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L849)

##### Returns

`OptionProps`\[] | `null`

***

### headers

#### Get Signature

```ts
get headers(): string;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:884](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L884)

##### Returns

`string`

***

### isComplexImage

#### Get Signature

```ts
get isComplexImage(): boolean;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:869](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L869)

##### Returns

`boolean`

***

### regionOptionNum

#### Get Signature

```ts
get regionOptionNum(): number;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L1007)

##### Returns

`number`

***

### saveRestFreqInHz

#### Get Signature

```ts
get saveRestFreqInHz(): number | undefined;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:842](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L842)

##### Returns

`number` | `undefined`

***

### saveStokesRange

#### Get Signature

```ts
get saveStokesRange(): number[];
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:965](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L965)

##### Returns

`number`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): FileBrowserStore;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L35)

##### Returns

`FileBrowserStore`

## Methods

### addExportRegionIndex()

```ts
addExportRegionIndex(regionIndex): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L680)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L174)

End a pick without a file, and close the browser that is open for it. A restore that ends uses this.

#### Returns

`void`

***

### cancelRequestingFileList()

```ts
cancelRequestingFileList(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:778](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L778)

#### Returns

`void`

***

### choosePickedFile()

```ts
choosePickedFile(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L155)

Return the selected file to the restore that asked for it, and close the browser.

#### Returns

`void`

***

### clearExportRegionIndexes()

```ts
clearExportRegionIndexes(mode): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:659](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L659)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:686](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L686)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L400)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L347)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L266)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L376)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:460](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L460)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L235)

#### Returns

`void`

***

### initialSaveSpectralRange()

```ts
initialSaveSpectralRange(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:444](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L444)

#### Returns

`void`

***

### pickFile()

```ts
pickFile(kind): Promise<
  | WorkspaceFileLocation
| undefined>;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L131)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:639](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L639)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:770](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L770)

#### Returns

`void`

***

### resetSaveRestFreq()

```ts
resetSaveRestFreq(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:835](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L835)

#### Returns

`void`

***

### restoreStartingDirectory()

```ts
restoreStartingDirectory(): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L616)

#### Returns

`void`

***

### saveStartingDirectory()

```ts
saveStartingDirectory(directory?): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:594](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L594)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:736](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L736)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:538](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L538)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:559](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L559)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L584)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L577)

#### Returns

`void`

***

### setCatalogFileList()

```ts
setCatalogFileList(fileListResponse): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L244)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:631](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L631)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:627](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L627)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:635](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L635)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L240)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L114)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L110)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:699](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L699)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:703](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L703)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:712](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L712)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:831](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L831)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:827](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L827)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:823](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L823)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:722](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L722)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:718](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L718)

#### Parameters

##### start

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:726](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L726)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:590](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L590)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:707](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L707)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L604)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:789](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L789)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L806)

#### Returns

`void`

***

### showFileBrowser()

```ts
showFileBrowser(mode, shouldAppend?): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L187)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:760](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L760)

#### Returns

`void`

***

### updateExportRegionIndexes()

```ts
updateExportRegionIndexes(exportRegionIndexes): void;
```

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:695](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L695)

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

Defined in: [src/stores/FileBrowserStore/FileBrowserStore.ts:764](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/FileBrowserStore/FileBrowserStore.ts#L764)

#### Parameters

##### progress

`number`

##### checkedCount

`number`

##### totalCount

`number`

#### Returns

`void`
