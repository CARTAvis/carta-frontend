> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: AppStore

Defined in: stores/AppStore/AppStore.ts:96

## Properties

### activeImage

```ts
activeImage: ImageItem = null;
```

Defined in: stores/AppStore/AppStore.ts:137

The active image, which can be a loaded image, a color blended image, or a PV preivew.

***

### activeLayer

```ts
activeLayer: ImageViewLayer = ImageViewLayer.RegionMoving;
```

Defined in: stores/AppStore/AppStore.ts:156

***

### activeWorkspace

```ts
activeWorkspace: Workspace;
```

Defined in: stores/AppStore/AppStore.ts:142

***

### alertStore

```ts
readonly alertStore: AlertStore;
```

Defined in: stores/AppStore/AppStore.ts:111

***

### animatorStore

```ts
readonly animatorStore: AnimatorStore;
```

Defined in: stores/AppStore/AppStore.ts:112

***

### apiService

```ts
readonly apiService: ApiService;
```

Defined in: stores/AppStore/AppStore.ts:107

***

### astReady

```ts
astReady: boolean;
```

Defined in: stores/AppStore/AppStore.ts:132

***

### backendService

```ts
readonly backendService: BackendService;
```

Defined in: stores/AppStore/AppStore.ts:104

***

### cartaComputeReady

```ts
cartaComputeReady: boolean;
```

Defined in: stores/AppStore/AppStore.ts:133

***

### catalogStore

```ts
readonly catalogStore: CatalogStore;
```

Defined in: stores/AppStore/AppStore.ts:113

***

### channelMapStore

```ts
readonly channelMapStore: ChannelMapStore;
```

Defined in: stores/AppStore/AppStore.ts:125

***

### contourDataSource

```ts
contourDataSource: FrameStore = null;
```

Defined in: stores/AppStore/AppStore.ts:139

***

### cursorFrozen

```ts
cursorFrozen: boolean;
```

Defined in: stores/AppStore/AppStore.ts:157

***

### cursorMirror

```ts
cursorMirror: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:158

***

### dialogStore

```ts
readonly dialogStore: DialogStore;
```

Defined in: stores/AppStore/AppStore.ts:114

***

### dynamicLayoutStore

```ts
readonly dynamicLayoutStore: DynamicLayoutStore;
```

Defined in: stores/AppStore/AppStore.ts:118

***

### fileBrowserStore

```ts
readonly fileBrowserStore: FileBrowserStore;
```

Defined in: stores/AppStore/AppStore.ts:115

***

### fileLoading

```ts
fileLoading: boolean;
```

Defined in: stores/AppStore/AppStore.ts:308

***

### fileSaving

```ts
fileSaving: boolean;
```

Defined in: stores/AppStore/AppStore.ts:309

***

### fullViewHeight

```ts
fullViewHeight: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:192

***

### fullViewWidth

```ts
fullViewWidth: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:191

***

### helpStore

```ts
readonly helpStore: HelpStore;
```

Defined in: stores/AppStore/AppStore.ts:116

***

### hipsQueryStore

```ts
readonly hipsQueryStore: HipsQueryStore = HipsQueryStore.Instance;
```

Defined in: stores/AppStore/AppStore.ts:127

Management of HiPS data queries.

***

### hoveredFrame

```ts
hoveredFrame: FrameStore = null;
```

Defined in: stores/AppStore/AppStore.ts:138

***

### imageFittingStore

```ts
readonly imageFittingStore: ImageFittingStore;
```

Defined in: stores/AppStore/AppStore.ts:124

***

### imageRatio

```ts
imageRatio: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:160

***

### imageViewConfigStore

```ts
readonly imageViewConfigStore: ImageViewConfigStore = ImageViewConfigStore.Instance;
```

Defined in: stores/AppStore/AppStore.ts:129

Configuration of the images in the image view widget.

***

### isExportingImage

```ts
isExportingImage: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:161

***

### isLoadingMultipleFiles

```ts
isLoadingMultipleFiles: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:206

***

### layoutStore

```ts
readonly layoutStore: LayoutStore;
```

Defined in: stores/AppStore/AppStore.ts:117

***

### loadingWorkspace

```ts
loadingWorkspace: boolean;
```

Defined in: stores/AppStore/AppStore.ts:311

***

### logStore

```ts
readonly logStore: LogStore;
```

Defined in: stores/AppStore/AppStore.ts:120

***

### momentToMatch

```ts
momentToMatch: boolean;
```

Defined in: stores/AppStore/AppStore.ts:378

***

### newRelease

```ts
newRelease: string = "";
```

Defined in: stores/AppStore/AppStore.ts:213

***

### overlaySettings

```ts
readonly overlaySettings: OverlaySettings;
```

Defined in: stores/AppStore/AppStore.ts:121

***

### preferenceStore

```ts
readonly preferenceStore: PreferenceStore;
```

Defined in: stores/AppStore/AppStore.ts:122

***

### previewFrames

```ts
previewFrames: any;
```

Defined in: stores/AppStore/AppStore.ts:135

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:153

***

### regionHistograms

```ts
regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, IRegionHistogramData>>>;
```

Defined in: stores/AppStore/AppStore.ts:148

***

### regionStats

```ts
regionStats: Map<number, ObservableMap<number, ObservableMap<number, RegionStatsData>>>;
```

Defined in: stores/AppStore/AppStore.ts:147

***

### resumingSession

```ts
resumingSession: boolean;
```

Defined in: stores/AppStore/AppStore.ts:310

***

### scriptingService

```ts
readonly scriptingService: ScriptingService;
```

Defined in: stores/AppStore/AppStore.ts:106

***

### showNewRelease

```ts
showNewRelease: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:212

***

### snippetStore

```ts
readonly snippetStore: SnippetStore;
```

Defined in: stores/AppStore/AppStore.ts:119

***

### spatialProfiles

```ts
spatialProfiles: Map<string, SpatialProfileStore>;
```

Defined in: stores/AppStore/AppStore.ts:145

***

### spatialReference

```ts
spatialReference: FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:151

***

### spectralMatchingType

```ts
spectralMatchingType: SpectralType;
```

Defined in: stores/AppStore/AppStore.ts:375

***

### spectralProfiles

```ts
spectralProfiles: Map<number, ObservableMap<number, SpectralProfileStore>>;
```

Defined in: stores/AppStore/AppStore.ts:146

***

### spectralReference

```ts
spectralReference: FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:152

***

### splashScreenVisible

```ts
splashScreenVisible: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:182

***

### syncContourToFrame

```ts
syncContourToFrame: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:140

***

### syncFrameToContour

```ts
syncFrameToContour: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:141

***

### systemTheme

```ts
systemTheme: string;
```

Defined in: stores/AppStore/AppStore.ts:363

***

### taskCurrentTime

```ts
taskCurrentTime: number;
```

Defined in: stores/AppStore/AppStore.ts:307

***

### taskProgress

```ts
taskProgress: number;
```

Defined in: stores/AppStore/AppStore.ts:305

***

### taskStartTime

```ts
taskStartTime: number;
```

Defined in: stores/AppStore/AppStore.ts:306

***

### telemetryService

```ts
readonly telemetryService: TelemetryService;
```

Defined in: stores/AppStore/AppStore.ts:108

***

### tileService

```ts
readonly tileService: TileService;
```

Defined in: stores/AppStore/AppStore.ts:105

***

### toolbarExpanded

```ts
toolbarExpanded: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:159

***

### username

```ts
username: string = "";
```

Defined in: stores/AppStore/AppStore.ts:200

***

### widgetsStore

```ts
readonly widgetsStore: WidgetsStore;
```

Defined in: stores/AppStore/AppStore.ts:123

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager;
```

Defined in: stores/AppStore/AppStore.ts:166

***

### DEFAULT_STATS_TYPES

```ts
readonly static DEFAULT_STATS_TYPES: any[];
```

Defined in: stores/AppStore/AppStore.ts:1708

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:2988

The active frame. If the active image is a loaded image or a PV preview, returns the corresponding frame.
If the active image is a color blended image, returns the base frame.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### activeFrameFileId

#### Get Signature

```ts
get activeFrameFileId(): number;
```

Defined in: stores/AppStore/AppStore.ts:394

##### Returns

`number`

***

### activeFrameIndex

#### Get Signature

```ts
get activeFrameIndex(): number;
```

Defined in: stores/AppStore/AppStore.ts:398

##### Returns

`number`

***

### activeImageIndex

#### Get Signature

```ts
get activeImageIndex(): number;
```

Defined in: stores/AppStore/AppStore.ts:2979

The index of the active image in the image list.

##### Returns

`number`

***

### appendFileDisabled

#### Get Signature

```ts
get appendFileDisabled(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:389

##### Returns

`boolean`

***

### catalogNextFileId

#### Get Signature

```ts
get catalogNextFileId(): number;
```

Defined in: stores/AppStore/AppStore.ts:423

##### Returns

`number`

***

### catalogNum

#### Get Signature

```ts
get catalogNum(): number;
```

Defined in: stores/AppStore/AppStore.ts:419

##### Returns

`number`

***

### contourFrames

#### Get Signature

```ts
get contourFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: stores/AppStore/AppStore.ts:506

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]>

***

### darkTheme

#### Get Signature

```ts
get darkTheme(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:366

##### Returns

`boolean`

***

### estimatedTaskRemainingTime

#### Get Signature

```ts
get estimatedTaskRemainingTime(): number;
```

Defined in: stores/AppStore/AppStore.ts:323

##### Returns

`number`

***

### frameChannels

#### Get Signature

```ts
get frameChannels(): number[];
```

Defined in: stores/AppStore/AppStore.ts:453

##### Returns

`number`\[]

***

### frameLockedToContour

#### Get Signature

```ts
get frameLockedToContour(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3023

##### Returns

`boolean`

***

### frameMap

#### Get Signature

```ts
get frameMap(): Map<number, FrameStore>;
```

Defined in: stores/AppStore/AppStore.ts:409

##### Returns

`Map`\<`number`, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)>

***

### frameNames

#### Get Signature

```ts
get frameNames(): OptionProps[];
```

Defined in: stores/AppStore/AppStore.ts:432

##### Returns

`OptionProps`\[]

***

### frameNum

#### Get Signature

```ts
get frameNum(): number;
```

Defined in: stores/AppStore/AppStore.ts:405

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): FrameOption[];
```

Defined in: stores/AppStore/AppStore.ts:442

##### Returns

`FrameOption`\[]

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: stores/AppStore/AppStore.ts:381

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]

***

### frameStokes

#### Get Signature

```ts
get frameStokes(): number[];
```

Defined in: stores/AppStore/AppStore.ts:457

##### Returns

`number`\[]

***

### modifierString

#### Get Signature

```ts
get modifierString(): "ctrl + " | "cmd +" | "alt + ";
```

Defined in: stores/AppStore/AppStore.ts:349

##### Returns

`"ctrl + "` | `"cmd +"` | `"alt + "`

***

### openFileDisabled

#### Get Signature

```ts
get openFileDisabled(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:385

##### Returns

`boolean`

***

### pixelRatio

#### Get Signature

```ts
get pixelRatio(): number;
```

Defined in: stores/AppStore/AppStore.ts:528

This is devicePixelRatio \* imageRatio, which is used to make image rendering consistent across different devices.

##### Returns

`number`

***

### selectedRegion

#### Get Signature

```ts
get selectedRegion(): RegionStore;
```

Defined in: stores/AppStore/AppStore.ts:3053

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### spatialAndSpectalMatchedFileIds

#### Get Signature

```ts
get spatialAndSpectalMatchedFileIds(): number[];
```

Defined in: stores/AppStore/AppStore.ts:482

##### Returns

`number`\[]

***

### vectorOverlayFrames

#### Get Signature

```ts
get vectorOverlayFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: stores/AppStore/AppStore.ts:516

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)\[]>

***

### Instance

#### Get Signature

```ts
get static Instance(): AppStore;
```

Defined in: stores/AppStore/AppStore.ts:99

##### Returns

`AppStore`

## Methods

### addFrame()

```ts
addFrame(
   ack, 
   directory, 
   lelExpr, 
   hdu, 
   generated?, 
   setAsActive?, 
   updateStartingDirectory?
): boolean;
```

Defined in: stores/AppStore/AppStore.ts:544

Adds a frame to the frame array based on the provided parameters.

#### Parameters

##### ack

`IOpenFileAck`

The ack message received after opening a file.

##### directory

`string`

The path to the parent directory of the file.

##### lelExpr

`boolean`

Whether the file is opened with an image arithmetic (CASA lattice expression) string.

##### hdu

`string`

The Header Data Unit (HDU) identifier of the file.

##### generated?

`boolean` = `false`

Whether the frame is a generated in-memory image. Used for the telemetry message.

##### setAsActive?

`boolean` = `true`

Whether the frame should be set as the active frame.

##### updateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`boolean`

Whether the frame was successfully added.

***

### addPreviewFrame()

```ts
addPreviewFrame(
   ack, 
   directory, 
   hdu, 
   sourceFileId, 
   pvGeneratorWidgetStore
): FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:628

#### Parameters

##### ack

`any`

##### directory

`string`

##### hdu

`string`

##### sourceFileId

`number`

##### pvGeneratorWidgetStore

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### addRegionsInBatch()

```ts
addRegionsInBatch(
   frame, 
   regions, 
   regionStyleMap, 
   startIndex, 
   count
): void;
```

Defined in: stores/AppStore/AppStore.ts:1279

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### regions

\[`string`, `IRegionInfo`]\[]

##### regionStyleMap

`Map`\<`string`, `IRegionStyle`>

##### startIndex

`number`

##### count

`number`

#### Returns

`void`

***

### appendCatalog()

```ts
appendCatalog(
   directory, 
   file, 
   previewDataSize, 
   type
): Generator<Promise<IOpenCatalogFileAck>, number, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1116

#### Parameters

##### directory

`string`

##### file

`string`

##### previewDataSize

`number`

##### type

`CatalogFileType`

#### Returns

`Generator`\<`Promise`\<`IOpenCatalogFileAck`>, `number`, `unknown`>

***

### appendConcatFile()

```ts
appendConcatFile(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: stores/AppStore/AppStore.ts:771

#### Parameters

##### stokesFiles

`IStokesFile`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### appendFile()

```ts
appendFile(
   path, 
   filename?, 
   hdu?, 
   imageArithmetic?, 
   setAsActive?, 
   updateStartingDirectory?
): Generator<Generator<Promise<IOpenFileAck>, FrameStore, unknown>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:798

Appends a file at the given path to the list of existing open files.

#### Parameters

##### path

`string`

The path to the parent directory of the file to open, or of the file itself.

##### filename?

`string`

The filename of the file to open.

##### hdu?

`string`

The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.

##### imageArithmetic?

`boolean` = `false`

Whether to treat the filename as an image arithmetic (CASA lattice expression) string.

##### setAsActive?

`boolean` = `true`

Whether to set the appended file as the active frame.

##### updateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>, `any`, `unknown`>

A promise that resolves to the FrameStore of the opened file.

#### Example

```ts
// Append a file with the given path and filename
const file = await appendFile("/path/to/directory", "example.fits");
```

***

### cancelCubeHistogramRequest()

```ts
cancelCubeHistogramRequest(fileId?): void;
```

Defined in: stores/AppStore/AppStore.ts:1404

#### Parameters

##### fileId?

`number` = `-1`

#### Returns

`void`

***

### cancelRequestingMoment()

```ts
cancelRequestingMoment(fileId?): void;
```

Defined in: stores/AppStore/AppStore.ts:1455

#### Parameters

##### fileId?

`number` = `-1`

#### Returns

`void`

***

### cancelRequestingPV()

```ts
cancelRequestingPV(fileId?, previewId?): void;
```

Defined in: stores/AppStore/AppStore.ts:1538

#### Parameters

##### fileId?

`number` = `-1`

##### previewId?

`number`

#### Returns

`void`

***

### clearRasterScalingReference()

```ts
clearRasterScalingReference(): void;
```

Defined in: stores/AppStore/AppStore.ts:3268

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(): void;
```

Defined in: stores/AppStore/AppStore.ts:3125

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: stores/AppStore/AppStore.ts:3207

#### Returns

`void`

***

### closeCurrentFile()

```ts
closeCurrentFile(confirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:891

Closes the currently active image if the active image is not a PV preview.

#### Parameters

##### confirmClose?

`boolean` = `false`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeFile()

```ts
closeFile(frame, confirmClose?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:862

Closes a loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The loaded image.

##### confirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### closeImage()

```ts
closeImage(image, confirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:849

Closes a loaded image or a color blended image.

#### Parameters

##### image

[`ImageViewItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageviewitem)

The image item to close.

##### confirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeOtherFiles()

```ts
closeOtherFiles(frame, confirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:914

Closes all the loaded image except the provided one.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

A loaded image.

##### confirmClose?

`boolean` = `true`

Flag indicating whether to display a confirmation dialog before closing.

#### Returns

`void`

***

### closeOtherImages()

```ts
closeOtherImages(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:901

Closes all the images except the provided loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

A loaded image.

#### Returns

`void`

***

### closeWorkspace()

```ts
closeWorkspace(): void;
```

Defined in: stores/AppStore/AppStore.ts:2896

#### Returns

`void`

***

### decreaseImageRatio()

```ts
decreaseImageRatio(): void;
```

Defined in: stores/AppStore/AppStore.ts:3344

#### Returns

`void`

***

### delay()

```ts
delay(time): Promise<unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3361

#### Parameters

##### time

`number`

#### Returns

`Promise`\<`unknown`>

***

### deleteAllAnnotations()

```ts
deleteAllAnnotations(): void;
```

Defined in: stores/AppStore/AppStore.ts:1377

Deletes all annotations.

#### Returns

`void`

***

### deleteAllRegions()

```ts
deleteAllRegions(): void;
```

Defined in: stores/AppStore/AppStore.ts:1365

Deletes all regions including annotations.

#### Returns

`void`

***

### deleteAllRegularRegions()

```ts
deleteAllRegularRegions(): void;
```

Defined in: stores/AppStore/AppStore.ts:1388

Deletes all regular regions.

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: stores/AppStore/AppStore.ts:3066

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### deleteSelectedRegion()

```ts
deleteSelectedRegion(): void;
```

Defined in: stores/AppStore/AppStore.ts:3060

#### Returns

`void`

***

### deleteWorkspace()

```ts
deleteWorkspace(name): Promise<void>;
```

Defined in: stores/AppStore/AppStore.ts:2883

#### Parameters

##### name

`string`

#### Returns

`Promise`\<`void`>

***

### endFileLoading()

```ts
endFileLoading(): void;
```

Defined in: stores/AppStore/AppStore.ts:336

#### Returns

`void`

***

### endFileSaving()

```ts
endFileSaving(): void;
```

Defined in: stores/AppStore/AppStore.ts:344

#### Returns

`void`

***

### exportImage()

```ts
exportImage(imageRatio): void;
```

Defined in: stores/AppStore/AppStore.ts:3304

#### Parameters

##### imageRatio

`number`

#### Returns

`void`

***

### exportRegions()

```ts
exportRegions(
   directory, 
   file, 
   coordType, 
   fileType, 
   exportRegions, 
   overwrite?, 
   targetFrame?
): Generator<Promise<IExportRegionAck>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1316

Exports specified regions and saves a region file to the provided directory.

#### Parameters

##### directory

`string`

The directory where the region file will be saved.

##### file

`string`

The filename of the region file.

##### coordType

`CoordinateType`

The coordinate system used in the exported region file.

##### fileType

`any`

The type of the exported region file.

##### exportRegions

`number`\[]

The indices of the regions to be exported.

##### overwrite?

`boolean` = `false`

Whether to allow overwriting existing files.

##### targetFrame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The target frame containing the regions. If not provided, the active frame is used.

#### Returns

`Generator`\<`Promise`\<`IExportRegionAck`>, `void`, `unknown`>

***

### fetchParameter()

```ts
fetchParameter(val): any;
```

Defined in: stores/AppStore/AppStore.ts:3403

#### Parameters

##### val

`any`

#### Returns

`any`

***

### getAppContainer()

```ts
getAppContainer(): HTMLElement;
```

Defined in: stores/AppStore/AppStore.ts:173

#### Returns

`HTMLElement`

***

### getFileList()

```ts
getFileList(directory): Promise<IFileListResponse>;
```

Defined in: stores/AppStore/AppStore.ts:3415

#### Parameters

##### directory

`string`

#### Returns

`Promise`\<`IFileListResponse`>

***

### getFrame()

```ts
getFrame(fileId): FrameStore;
```

Defined in: stores/AppStore/AppStore.ts:3038

#### Parameters

##### fileId

`number`

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

***

### getFrameIndex()

```ts
getFrameIndex(fileId): number;
```

Defined in: stores/AppStore/AppStore.ts:3049

#### Parameters

##### fileId

`number`

#### Returns

`number`

***

### getFrameName()

```ts
getFrameName(fileId): string;
```

Defined in: stores/AppStore/AppStore.ts:3045

#### Parameters

##### fileId

`number`

#### Returns

`string`

***

### getImageDataUrl()

```ts
getImageDataUrl(backgroundColor): string;
```

Defined in: stores/AppStore/AppStore.ts:3351

#### Parameters

##### backgroundColor

`string`

#### Returns

`string`

***

### handleCatalogFilterStream()

```ts
handleCatalogFilterStream(catalogFilter): void;
```

Defined in: stores/AppStore/AppStore.ts:2325

#### Parameters

##### catalogFilter

`CatalogFilterResponse`

#### Returns

`void`

***

### handleContourImageStream()

```ts
handleContourImageStream(contourImageData): void;
```

Defined in: stores/AppStore/AppStore.ts:2318

#### Parameters

##### contourImageData

`ContourImageData`

#### Returns

`void`

***

### handleErrorStream()

```ts
handleErrorStream(errorData): void;
```

Defined in: stores/AppStore/AppStore.ts:2423

#### Parameters

##### errorData

`ErrorData`

#### Returns

`void`

***

### handleFileProgressStream()

```ts
handleFileProgressStream(fileProgress): void;
```

Defined in: stores/AppStore/AppStore.ts:2375

#### Parameters

##### fileProgress

`ListProgress`

#### Returns

`void`

***

### handleFittingProgressStream()

```ts
handleFittingProgressStream(fittingProgress): void;
```

Defined in: stores/AppStore/AppStore.ts:2408

#### Parameters

##### fittingProgress

`FittingProgress`

#### Returns

`void`

***

### handleMomentProgressStream()

```ts
handleMomentProgressStream(momentProgress): void;
```

Defined in: stores/AppStore/AppStore.ts:2364

#### Parameters

##### momentProgress

`MomentProgress`

#### Returns

`void`

***

### handlePvPreviewStream()

```ts
handlePvPreviewStream(pvPreviewData): void;
```

Defined in: stores/AppStore/AppStore.ts:2384

#### Parameters

##### pvPreviewData

`PvPreviewData`

#### Returns

`void`

***

### handlePvProgressStream()

```ts
handlePvProgressStream(pvProgress): void;
```

Defined in: stores/AppStore/AppStore.ts:2397

#### Parameters

##### pvProgress

`PvProgress`

#### Returns

`void`

***

### handleRegionHistogramStream()

```ts
handleRegionHistogramStream(regionHistogramData): void;
```

Defined in: stores/AppStore/AppStore.ts:2202

#### Parameters

##### regionHistogramData

`RegionHistogramData`

#### Returns

`void`

***

### handleRegionStatsStream()

```ts
handleRegionStatsStream(regionStatsData): void;
```

Defined in: stores/AppStore/AppStore.ts:2298

#### Parameters

##### regionStatsData

`RegionStatsData`

#### Returns

`void`

***

### handleScriptingRequest()

```ts
handleScriptingRequest(request): void;
```

Defined in: stores/AppStore/AppStore.ts:2435

#### Parameters

##### request

`IScriptingRequest`

#### Returns

`void`

***

### handleSpatialProfileStream()

```ts
handleSpatialProfileStream(spatialProfileData): void;
```

Defined in: stores/AppStore/AppStore.ts:2160

#### Parameters

##### spatialProfileData

`ISpatialProfileData`

#### Returns

`void`

***

### handleSpectralProfileStream()

```ts
handleSpectralProfileStream(spectralProfileData): void;
```

Defined in: stores/AppStore/AppStore.ts:2177

#### Parameters

##### spectralProfileData

`SpectralProfileData`

#### Returns

`void`

***

### handleThemeChange()

```ts
handleThemeChange(darkMode): void;
```

Defined in: stores/AppStore/AppStore.ts:300

#### Parameters

##### darkMode

`boolean`

#### Returns

`void`

***

### handleTileStream()

```ts
handleTileStream(tileStreamDetails): void;
```

Defined in: stores/AppStore/AppStore.ts:2245

#### Parameters

##### tileStreamDetails

[`TileStreamDetails`](https://cartavis.org/carta-frontend/5.1.0/api/services/interfaces/TileStreamDetails.md)

#### Returns

`void`

***

### handleVectorTileStream()

```ts
handleVectorTileStream(vectorTileData): void;
```

Defined in: stores/AppStore/AppStore.ts:2416

#### Parameters

##### vectorTileData

`IVectorOverlayTileData`

#### Returns

`void`

***

### hideSplashScreen()

```ts
hideSplashScreen(): void;
```

Defined in: stores/AppStore/AppStore.ts:186

#### Returns

`void`

***

### importRegion()

```ts
importRegion(
   directory, 
   file, 
   type, 
   targetFrame?
): Generator<Promise<IImportRegionAck>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1237

Imports a region file to the active frame or a specified frame.
Supported file types are CRTF and DS9.

#### Parameters

##### directory

`string`

The directory containing the region file.

##### file

`string`

The filename of the region file.

##### type

`any`

The [type](https://carta-protobuf.readthedocs.io/en/latest/enums.html#filetype) of the region file (`CRTF` or `DS9_REG`).

##### targetFrame?

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The frame to which the regions should be imported. If not provided, the active frame is used. If the frame is spatially matched, the reference frame is used.

#### Returns

`Generator`\<`Promise`\<`IImportRegionAck`>, `void`, `unknown`>

***

### isActiveImage()

```ts
isActiveImage(image): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3005

Checks if the given image is the active image.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageitem)

The image to check.

#### Returns

`boolean`

Whether the given image is the active image.

***

### loadConcatStokes()

```ts
loadConcatStokes(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: stores/AppStore/AppStore.ts:748

#### Parameters

##### stokesFiles

`IStokesFile`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### loadDefaultFiles()

```ts
loadDefaultFiles(): Generator<
  | Generator<Promise<IOpenFileAck>, FrameStore, unknown>
  | Generator<
  | Generator<Generator<Promise<IOpenFileAck>, FrameStore, unknown>, any, unknown>
| Promise<Workspace>, boolean, Workspace & FrameStore>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:254

#### Returns

`Generator`\<
\| `Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>
\| `Generator`\<
\| `Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>, `any`, `unknown`>
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)>, `boolean`, [`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md) & [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)>, `void`, `unknown`>

***

### loadFile()

```ts
loadFile(
   path, 
   filename, 
   hdu, 
   imageArithmetic, 
   setAsActive?, 
   updateStartingDirectory?
): Generator<Promise<IOpenFileAck>, FrameStore, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:675

Loads a file at the given path and adds it as a frame to the application.

#### Parameters

##### path

`string`

The path to the parent directory of the file to load, or of the file itself.

##### filename

`string`

The filename of the file to load.

##### hdu

`string`

The Header Data Unit (HDU) to load. If left blank, the first image HDU will be loaded.

##### imageArithmetic

`boolean`

Whether to treat the file as an image arithmetic (CASA lattice expression) string.

##### setAsActive?

`boolean` = `true`

Whether the loaded frame should be set as the active frame.

##### updateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadRemoteFile()

```ts
loadRemoteFile(remoteRequest): Generator<Promise<IRemoteFileResponse>, FrameStore, any>;
```

Defined in: stores/AppStore/AppStore.ts:724

Loads a file by HiPS data queries and adds it as a frame.

#### Parameters

##### remoteRequest

`IRemoteFileRequest`

Parameters for the query.

#### Returns

`Generator`\<`Promise`\<`IRemoteFileResponse`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `any`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadWorkspace()

```ts
loadWorkspace(name, isKey?): Generator<
  | Generator<Generator<Promise<IOpenFileAck>, FrameStore, unknown>, any, unknown>
| Promise<Workspace>, boolean, Workspace & FrameStore>;
```

Defined in: stores/AppStore/AppStore.ts:2594

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

#### Returns

`Generator`\<
\| `Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>, `any`, `unknown`>
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)>, `boolean`, [`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md) & [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)>

***

### nextImage()

```ts
nextImage(): void;
```

Defined in: stores/AppStore/AppStore.ts:1105

Shifts the active image to the next image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### onReconnectAlertClosed()

```ts
onReconnectAlertClosed(): Promise<void>;
```

Defined in: stores/AppStore/AppStore.ts:2441

#### Returns

`Promise`\<`void`>

***

### openConcatFile()

```ts
openConcatFile(
   stokesFiles, 
   directory, 
   hdu
): Promise<any>;
```

Defined in: stores/AppStore/AppStore.ts:777

#### Parameters

##### stokesFiles

`IStokesFile`\[]

##### directory

`string`

##### hdu

`string`

#### Returns

`Promise`\<`any`>

***

### openFile()

```ts
openFile(
   path, 
   filename?, 
   hdu?, 
   imageArithmetic?, 
   updateStartingDirectory?
): Generator<Generator<Promise<IOpenFileAck>, FrameStore, unknown>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:819

Closes all existing files and opens a file at the given path.

#### Parameters

##### path

`string`

The path to the parent directory of the file to open, or of the file itself.

##### filename?

`string`

The filename of the file to open.

##### hdu?

`string`

The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.

##### imageArithmetic?

`boolean`

Whether to treat the filename as an image arithmetic (CASA lattice expression) string.

##### updateStartingDirectory?

`boolean` = `true`

Whether to update the starting directory in the file browser. Required for carta-python.

#### Returns

`Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `unknown`>, `any`, `unknown`>

A promise that resolves to the FrameStore of the opened file.

#### Example

```ts
// Open a file with the given path and filename
const openedFile = await openFile("/path/to/directory", "example.fits");
```

***

### prevImage()

```ts
prevImage(): void;
```

Defined in: stores/AppStore/AppStore.ts:1110

Shifts the active image to the previous image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### recalculateRequirements()

```ts
recalculateRequirements(): void;
```

Defined in: stores/AppStore/AppStore.ts:3428

#### Returns

`void`

***

### removeAllFrames()

```ts
removeAllFrames(): void;
```

Defined in: stores/AppStore/AppStore.ts:1048

Closes all the images in the image view widget.

#### Returns

`void`

***

### removeCatalog()

```ts
removeCatalog(
   fileId, 
   catalogWidgetId, 
   catalogComponentId?
): void;
```

Defined in: stores/AppStore/AppStore.ts:1189

#### Parameters

##### fileId

`number`

##### catalogWidgetId

`string`

##### catalogComponentId?

`string`

#### Returns

`void`

***

### removePreviewFrame()

```ts
removePreviewFrame(previewId): void;
```

Defined in: stores/AppStore/AppStore.ts:1083

Closes a PV preview.

#### Parameters

##### previewId

`number`

The file id of the image cube from which the PV preview was created.

#### Returns

`void`

***

### reorderFrame()

```ts
reorderFrame(
   oldIndex, 
   newIndex, 
   length
): void;
```

Defined in: stores/AppStore/AppStore.ts:1221

Reorders images in the image list.

#### Parameters

##### oldIndex

`number`

The first index of the images to move.

##### newIndex

`number`

The index to move the image to.

##### length

`number`

The length of the images to move.

#### Returns

`void`

***

### requestCubeHistogram()

```ts
requestCubeHistogram(fileId?): void;
```

Defined in: stores/AppStore/AppStore.ts:1396

#### Parameters

##### fileId?

`number` = `-1`

#### Returns

`void`

***

### requestFitting()

```ts
requestFitting(message): Generator<Promise<IFittingResponse>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1549

#### Parameters

##### message

`IFittingRequest`

#### Returns

`Generator`\<`Promise`\<`IFittingResponse`>, `void`, `unknown`>

***

### requestMoment()

```ts
requestMoment(message, frame): Generator<Promise<IMomentResponse>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1413

#### Parameters

##### message

`IMomentRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`Generator`\<`Promise`\<`IMomentResponse`>, `void`, `unknown`>

***

### requestPreviewPV()

```ts
requestPreviewPV(
   message, 
   frame, 
   id
): Generator<Promise<IPvResponse>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1501

#### Parameters

##### message

`IPvRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### id

`string`

#### Returns

`Generator`\<`Promise`\<`IPvResponse`>, `void`, `unknown`>

***

### requestPV()

```ts
requestPV(
   message, 
   frame, 
   keepExisting
): Generator<Promise<IPvResponse>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1463

#### Parameters

##### message

`IPvRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### keepExisting

`boolean`

#### Returns

`Generator`\<`Promise`\<`IPvResponse`>, `void`, `unknown`>

***

### resetCursorRegionSpectralProfileProgress()

```ts
resetCursorRegionSpectralProfileProgress(fileId): void;
```

Defined in: stores/AppStore/AppStore.ts:3527

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### resetImageRatio()

```ts
resetImageRatio(): void;
```

Defined in: stores/AppStore/AppStore.ts:3338

#### Returns

`void`

***

### resetRegionSpectralProfileProgress()

```ts
resetRegionSpectralProfileProgress(regionId): void;
```

Defined in: stores/AppStore/AppStore.ts:3531

#### Parameters

##### regionId

`number`

#### Returns

`void`

***

### restartTaskProgress()

```ts
restartTaskProgress(): void;
```

Defined in: stores/AppStore/AppStore.ts:313

#### Returns

`void`

***

### saveFile()

```ts
saveFile(
   directory, 
   filename, 
   fileType, 
   regionId?, 
   channels?, 
   stokes?, 
   shouldDropDegenerateAxes?, 
   restFreq?, 
   overwrite?
): Generator<Promise<ISaveFileAck>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:826

#### Parameters

##### directory

`string`

##### filename

`string`

##### fileType

`FileType`

##### regionId?

`number`

##### channels?

`number`\[]

##### stokes?

`number`\[]

##### shouldDropDegenerateAxes?

`boolean`

##### restFreq?

`number`

##### overwrite?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`ISaveFileAck`>, `any`, `unknown`>

***

### saveWorkspace()

```ts
saveWorkspace(name): Generator<
  | Promise<Workspace>
| Promise<string | false>, boolean, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:2750

#### Parameters

##### name

`string`

#### Returns

`Generator`\<
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/Workspace.md)>
\| `Promise`\<`string` | `false`>, `boolean`, `unknown`>

***

### sendCatalogFilter()

```ts
sendCatalogFilter(catalogFilter): void;
```

Defined in: stores/AppStore/AppStore.ts:1208

#### Parameters

##### catalogFilter

`ICatalogFilterRequest`

#### Returns

`void`

***

### setActiveImage()

```ts
setActiveImage(activeImage): void;
```

Defined in: stores/AppStore/AppStore.ts:2974

Sets the active image.

#### Parameters

##### activeImage

[`ImageItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageitem)

The image to set as the active image.

#### Returns

`void`

***

### setActiveImageByFileId()

```ts
setActiveImageByFileId(fileId): void;
```

Defined in: stores/AppStore/AppStore.ts:2944

Sets the active image with a loaded image.

#### Parameters

##### fileId

`number`

The file id of the loaded image.

#### Returns

`void`

***

### setActiveImageByIndex()

```ts
setActiveImageByIndex(index): void;
```

Defined in: stores/AppStore/AppStore.ts:2959

Sets the active image based on the image list index.

#### Parameters

##### index

`number`

The image list index.

#### Returns

`void`

***

### setAppContainer()

```ts
setAppContainer(container): void;
```

Defined in: stores/AppStore/AppStore.ts:177

#### Parameters

##### container

`HTMLElement`

#### Returns

`void`

***

### setAstReady()

```ts
setAstReady(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1624

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setAutoTheme()

```ts
setAutoTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1636

#### Returns

`void`

***

### setCanvasUpdated()

```ts
setCanvasUpdated(): void;
```

Defined in: stores/AppStore/AppStore.ts:3398

#### Returns

`void`

***

### setChannelsByFrame()

```ts
setChannelsByFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:1762

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setContourDataSource()

```ts
setContourDataSource(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3016

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setCursorFrozen()

```ts
setCursorFrozen(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1667

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setDarkTheme()

```ts
setDarkTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1628

#### Returns

`void`

***

### setHoveredFrame()

```ts
setHoveredFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3009

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setImageRatio()

```ts
setImageRatio(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1691

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setImageViewDimensions()

```ts
setImageViewDimensions(w, h): void;
```

Defined in: stores/AppStore/AppStore.ts:194

#### Parameters

##### w

`number`

##### h

`number`

#### Returns

`void`

***

### setIsCanvasUpdated()

```ts
setIsCanvasUpdated(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1704

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsExportingImage()

```ts
setIsExportingImage(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1700

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setLightTheme()

```ts
setLightTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1632

#### Returns

`void`

***

### setLoadingMultipleFiles()

```ts
setLoadingMultipleFiles(isLoadingMultipleFiles): void;
```

Defined in: stores/AppStore/AppStore.ts:207

#### Parameters

##### isLoadingMultipleFiles

`boolean`

#### Returns

`void`

***

### setMatchingEnabled()

```ts
setMatchingEnabled(spatial, spectral): void;
```

Defined in: stores/AppStore/AppStore.ts:3295

#### Parameters

##### spatial

`boolean`

##### spectral

`boolean`

#### Returns

`void`

***

### setRasterScalingMatchingEnabled()

```ts
setRasterScalingMatchingEnabled(frame, val): void;
```

Defined in: stores/AppStore/AppStore.ts:3275

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### val

`boolean`

#### Returns

`void`

***

### setRasterScalingReference()

```ts
setRasterScalingReference(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3245

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setShowNewRelease()

```ts
setShowNewRelease(val): void;
```

Defined in: stores/AppStore/AppStore.ts:214

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setSpatialMatchingEnabled()

```ts
setSpatialMatchingEnabled(frame, val): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3137

Sets the spatial matching for a frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The frame for which to set spatial matching.

##### val

`boolean`

Whether to enable or disable spatial matching.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpatialReference()

```ts
setSpatialReference(frame, showColorBlendingAlert?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3091

Sets the spatial reference frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The frame to set as the spatial reference.

##### showColorBlendingAlert?

`boolean` = `true`

Whether to show an alert when layers will be removed from color blended images.

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpectralMatchingEnabled()

```ts
setSpectralMatchingEnabled(frame, val): void;
```

Defined in: stores/AppStore/AppStore.ts:3214

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### val

`boolean`

#### Returns

`void`

***

### setSpectralMatchingType()

```ts
setSpectralMatchingType(spectralMatchingType): void;
```

Defined in: stores/AppStore/AppStore.ts:3236

#### Parameters

##### spectralMatchingType

[`SpectralType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralType.md)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3184

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setTheme()

```ts
setTheme(theme): void;
```

Defined in: stores/AppStore/AppStore.ts:1640

#### Parameters

##### theme

`string`

#### Returns

`void`

***

### setToolbarExpanded()

```ts
setToolbarExpanded(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1679

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setUsername()

```ts
setUsername(username): void;
```

Defined in: stores/AppStore/AppStore.ts:201

#### Parameters

##### username

`string`

#### Returns

`void`

***

### showSplashScreen()

```ts
showSplashScreen(): void;
```

Defined in: stores/AppStore/AppStore.ts:183

#### Returns

`void`

***

### startFileLoading()

```ts
startFileLoading(): void;
```

Defined in: stores/AppStore/AppStore.ts:332

#### Returns

`void`

***

### startFileSaving()

```ts
startFileSaving(): void;
```

Defined in: stores/AppStore/AppStore.ts:340

#### Returns

`void`

***

### toggleActiveLayer()

```ts
toggleActiveLayer(): void;
```

Defined in: stores/AppStore/AppStore.ts:1687

#### Returns

`void`

***

### toggleCursorFrozen()

```ts
toggleCursorFrozen(): void;
```

Defined in: stores/AppStore/AppStore.ts:1663

#### Returns

`void`

***

### toggleCursorMirror()

```ts
toggleCursorMirror(): void;
```

Defined in: stores/AppStore/AppStore.ts:1671

#### Returns

`void`

***

### toggleFrameContourLock()

```ts
toggleFrameContourLock(): void;
```

Defined in: stores/AppStore/AppStore.ts:3027

#### Returns

`void`

***

### toggleMomentToMatch()

```ts
toggleMomentToMatch(): void;
```

Defined in: stores/AppStore/AppStore.ts:3300

#### Returns

`void`

***

### toggleRasterScalingMatching()

```ts
toggleRasterScalingMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3287

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpatialMatching()

```ts
toggleSpatialMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3176

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpectralMatching()

```ts
toggleSpectralMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3228

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleToolbarExpanded()

```ts
toggleToolbarExpanded(): void;
```

Defined in: stores/AppStore/AppStore.ts:1675

#### Returns

`void`

***

### updateActiveImage()

```ts
updateActiveImage(image): void;
```

Defined in: stores/AppStore/AppStore.ts:2906

Sets the active image. Ignores when animating.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#imageitem)

The image to set as the active image.

#### Returns

`void`

***

### updateActiveImageByFrame()

```ts
updateActiveImageByFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:2923

Sets the active image with a loaded image or a PV preview. Ignores when animating.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

The loaded image or the PV preview.

#### Returns

`void`

***

### updateActiveLayer()

```ts
updateActiveLayer(layer): void;
```

Defined in: stores/AppStore/AppStore.ts:1683

#### Parameters

##### layer

[`ImageViewLayer`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/ImageViewLayer.md)

#### Returns

`void`

***

### updateCatalogProfile()

```ts
updateCatalogProfile(fileId, frame): string;
```

Defined in: stores/AppStore/AppStore.ts:1159

#### Parameters

##### fileId

`number`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

`string`

***

### updateChannels()

```ts
updateChannels(updates): void;
```

Defined in: stores/AppStore/AppStore.ts:1732

#### Parameters

##### updates

`ChannelUpdate`\[]

#### Returns

`void`

***

### updateHistogram()

```ts
updateHistogram(
   fileId, 
   stokes, 
   channel
): void;
```

Defined in: stores/AppStore/AppStore.ts:2278

#### Parameters

##### fileId

`number`

##### stokes

`number`

##### channel

`number`

#### Returns

`void`

***

### updateLayerPixelRatio()

```ts
updateLayerPixelRatio(layerRef): void;
```

Defined in: stores/AppStore/AppStore.ts:3331

#### Parameters

##### layerRef

`any`

#### Returns

`void`

***

### updateTaskProgress()

```ts
updateTaskProgress(progress): void;
```

Defined in: stores/AppStore/AppStore.ts:318

#### Parameters

##### progress

`number`

#### Returns

`void`

***

### waitForImageData()

```ts
waitForImageData(): Promise<void>;
```

Defined in: stores/AppStore/AppStore.ts:3371

#### Returns

`Promise`\<`void`>
