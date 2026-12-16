> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: AppStore

Defined in: stores/AppStore/AppStore.ts:107

## Properties

### activeImage

```ts
activeImage: ImageItem | null = null;
```

Defined in: stores/AppStore/AppStore.ts:148

The active image, which can be a loaded image, a color blended image, or a PV preivew.

***

### activeLayer

```ts
activeLayer: ImageViewLayer = ImageViewLayer.RegionMoving;
```

Defined in: stores/AppStore/AppStore.ts:168

***

### activeWorkspace

```ts
activeWorkspace: Workspace | undefined = undefined;
```

Defined in: stores/AppStore/AppStore.ts:153

***

### alertStore

```ts
readonly alertStore: AlertStore;
```

Defined in: stores/AppStore/AppStore.ts:122

***

### animatorStore

```ts
readonly animatorStore: AnimatorStore;
```

Defined in: stores/AppStore/AppStore.ts:123

***

### apiService

```ts
readonly apiService: ApiService;
```

Defined in: stores/AppStore/AppStore.ts:118

***

### backendService

```ts
readonly backendService: BackendService;
```

Defined in: stores/AppStore/AppStore.ts:115

***

### catalogStore

```ts
readonly catalogStore: CatalogStore;
```

Defined in: stores/AppStore/AppStore.ts:124

***

### channelMapStore

```ts
readonly channelMapStore: ChannelMapStore;
```

Defined in: stores/AppStore/AppStore.ts:136

***

### contourDataSource

```ts
contourDataSource: FrameStore | null = null;
```

Defined in: stores/AppStore/AppStore.ts:150

***

### dialogStore

```ts
readonly dialogStore: DialogStore;
```

Defined in: stores/AppStore/AppStore.ts:125

***

### dynamicLayoutStore

```ts
readonly dynamicLayoutStore: DynamicLayoutStore;
```

Defined in: stores/AppStore/AppStore.ts:129

***

### fileBrowserStore

```ts
readonly fileBrowserStore: FileBrowserStore;
```

Defined in: stores/AppStore/AppStore.ts:126

***

### fullViewHeight

```ts
fullViewHeight: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:204

***

### fullViewWidth

```ts
fullViewWidth: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:203

***

### getEnumSnapshots

```ts
getEnumSnapshots: (names) => EnumSnapshot[] = getEnumSnapshotsFromRegistry;
```

Defined in: stores/AppStore/AppStore.ts:3726

#### Parameters

##### names

`string`\[]

#### Returns

`EnumSnapshot`\[]

***

### helpStore

```ts
readonly helpStore: HelpStore;
```

Defined in: stores/AppStore/AppStore.ts:127

***

### hipsQueryStore

```ts
readonly hipsQueryStore: HipsQueryStore = HipsQueryStore.Instance;
```

Defined in: stores/AppStore/AppStore.ts:138

Management of HiPS data queries.

***

### hoveredFrame

```ts
hoveredFrame: FrameStore | null = null;
```

Defined in: stores/AppStore/AppStore.ts:149

***

### imageFittingStore

```ts
readonly imageFittingStore: ImageFittingStore;
```

Defined in: stores/AppStore/AppStore.ts:135

***

### imageRatio

```ts
imageRatio: number = 1;
```

Defined in: stores/AppStore/AppStore.ts:172

***

### imageViewConfigStore

```ts
readonly imageViewConfigStore: ImageViewConfigStore = ImageViewConfigStore.Instance;
```

Defined in: stores/AppStore/AppStore.ts:140

Configuration of the images in the image view widget.

***

### isAstReady

```ts
isAstReady: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:143

***

### isCartaComputeReady

```ts
isCartaComputeReady: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:144

***

### isCursorFrozen

```ts
isCursorFrozen: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:169

***

### isCursorMirrored

```ts
isCursorMirrored: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:170

***

### isExportingImage

```ts
isExportingImage: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:173

***

### isFileLoading

```ts
isFileLoading: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:323

***

### isFileSaving

```ts
isFileSaving: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:324

***

### isLoadingMultipleFiles

```ts
isLoadingMultipleFiles: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:218

***

### isLoadingWorkspace

```ts
isLoadingWorkspace: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:326

***

### isResumingSession

```ts
isResumingSession: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:325

***

### isSplashScreenVisible

```ts
isSplashScreenVisible: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:194

***

### isToolbarExpanded

```ts
isToolbarExpanded: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:171

***

### layoutStore

```ts
readonly layoutStore: LayoutStore;
```

Defined in: stores/AppStore/AppStore.ts:128

***

### listEnumSnapshots

```ts
listEnumSnapshots: () => string[] = listEnumSnapshotsFromRegistry;
```

Defined in: stores/AppStore/AppStore.ts:3725

#### Returns

`string`\[]

***

### logStore

```ts
readonly logStore: LogStore;
```

Defined in: stores/AppStore/AppStore.ts:131

***

### newRelease

```ts
newRelease: string = "";
```

Defined in: stores/AppStore/AppStore.ts:225

***

### overlaySettings

```ts
readonly overlaySettings: OverlaySettings;
```

Defined in: stores/AppStore/AppStore.ts:132

***

### preferenceStore

```ts
readonly preferenceStore: PreferenceStore;
```

Defined in: stores/AppStore/AppStore.ts:133

***

### previewFrames

```ts
previewFrames: ObservableMap<number, FrameStore>;
```

Defined in: stores/AppStore/AppStore.ts:146

***

### rasterScalingReference

```ts
rasterScalingReference: FrameStore | null = null;
```

Defined in: stores/AppStore/AppStore.ts:165

***

### regionClipboard

```ts
regionClipboard: 
  | RegionClipboardData
  | null = null;
```

Defined in: stores/AppStore/AppStore.ts:160

***

### regionHistograms

```ts
regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, IRegionHistogramData>>>;
```

Defined in: stores/AppStore/AppStore.ts:159

***

### regionStats

```ts
regionStats: Map<number, ObservableMap<number, ObservableMap<number, RegionStatsData>>>;
```

Defined in: stores/AppStore/AppStore.ts:158

***

### scriptingService

```ts
readonly scriptingService: ScriptingService;
```

Defined in: stores/AppStore/AppStore.ts:117

***

### shouldMatchMoment

```ts
shouldMatchMoment: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:397

***

### shouldShowNewRelease

```ts
shouldShowNewRelease: boolean = false;
```

Defined in: stores/AppStore/AppStore.ts:224

***

### shouldSyncContourToFrame

```ts
shouldSyncContourToFrame: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:151

***

### shouldSyncFrameToContour

```ts
shouldSyncFrameToContour: boolean = true;
```

Defined in: stores/AppStore/AppStore.ts:152

***

### snippetStore

```ts
readonly snippetStore: SnippetStore;
```

Defined in: stores/AppStore/AppStore.ts:130

***

### spatialProfiles

```ts
spatialProfiles: Map<string, SpatialProfileStore>;
```

Defined in: stores/AppStore/AppStore.ts:156

***

### spatialReference

```ts
spatialReference: FrameStore | null = null;
```

Defined in: stores/AppStore/AppStore.ts:163

***

### spectralMatchingType

```ts
spectralMatchingType: SpectralType = SpectralType.VRAD;
```

Defined in: stores/AppStore/AppStore.ts:394

***

### spectralProfiles

```ts
spectralProfiles: Map<number, ObservableMap<number, SpectralProfileStore>>;
```

Defined in: stores/AppStore/AppStore.ts:157

***

### spectralReference

```ts
spectralReference: FrameStore | null = null;
```

Defined in: stores/AppStore/AppStore.ts:164

***

### systemTheme

```ts
systemTheme: string = "";
```

Defined in: stores/AppStore/AppStore.ts:382

***

### taskCurrentTime

```ts
taskCurrentTime: number = 0;
```

Defined in: stores/AppStore/AppStore.ts:322

***

### taskProgress

```ts
taskProgress: number = 0;
```

Defined in: stores/AppStore/AppStore.ts:320

***

### taskStartTime

```ts
taskStartTime: number = 0;
```

Defined in: stores/AppStore/AppStore.ts:321

***

### telemetryService

```ts
readonly telemetryService: TelemetryService;
```

Defined in: stores/AppStore/AppStore.ts:119

***

### tileService

```ts
readonly tileService: TileService;
```

Defined in: stores/AppStore/AppStore.ts:116

***

### username

```ts
username: string = "";
```

Defined in: stores/AppStore/AppStore.ts:212

***

### widgetsStore

```ts
readonly widgetsStore: WidgetsStore;
```

Defined in: stores/AppStore/AppStore.ts:134

***

### zIndexManager

```ts
zIndexManager: FloatingObjzIndexManager;
```

Defined in: stores/AppStore/AppStore.ts:178

***

### DEFAULT_STATS_TYPES

```ts
readonly static DEFAULT_STATS_TYPES: any[];
```

Defined in: stores/AppStore/AppStore.ts:1758

## Accessors

### activeFrame

#### Get Signature

```ts
get activeFrame(): FrameStore | null;
```

Defined in: stores/AppStore/AppStore.ts:3103

The active frame. If the active image is a loaded image or a PV preview, returns the corresponding frame.
If the active image is a color blended image, returns the base frame.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null`

***

### activeFrameFileId

#### Get Signature

```ts
get activeFrameFileId(): number | undefined;
```

Defined in: stores/AppStore/AppStore.ts:413

##### Returns

`number` | `undefined`

***

### activeFrameIndex

#### Get Signature

```ts
get activeFrameIndex(): number;
```

Defined in: stores/AppStore/AppStore.ts:417

##### Returns

`number`

***

### activeImageIndex

#### Get Signature

```ts
get activeImageIndex(): number;
```

Defined in: stores/AppStore/AppStore.ts:3094

The index of the active image in the image list.

##### Returns

`number`

***

### catalogNextFileId

#### Get Signature

```ts
get catalogNextFileId(): number;
```

Defined in: stores/AppStore/AppStore.ts:442

##### Returns

`number`

***

### catalogNum

#### Get Signature

```ts
get catalogNum(): number;
```

Defined in: stores/AppStore/AppStore.ts:438

##### Returns

`number`

***

### contourFrames

#### Get Signature

```ts
get contourFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: stores/AppStore/AppStore.ts:529

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)\[]>

***

### estimatedTaskRemainingTime

#### Get Signature

```ts
get estimatedTaskRemainingTime(): number | undefined;
```

Defined in: stores/AppStore/AppStore.ts:338

##### Returns

`number` | `undefined`

***

### focusedRegion

#### Get Signature

```ts
get focusedRegion(): RegionStore | null;
```

Defined in: stores/AppStore/AppStore.ts:3170

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `null`

***

### frameChannels

#### Get Signature

```ts
get frameChannels(): number[];
```

Defined in: stores/AppStore/AppStore.ts:472

##### Returns

`number`\[]

***

### frameMap

#### Get Signature

```ts
get frameMap(): Map<number, FrameStore>;
```

Defined in: stores/AppStore/AppStore.ts:428

##### Returns

`Map`\<`number`, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)>

***

### frameNames

#### Get Signature

```ts
get frameNames(): OptionProps[];
```

Defined in: stores/AppStore/AppStore.ts:451

##### Returns

`OptionProps`\[]

***

### frameNum

#### Get Signature

```ts
get frameNum(): number;
```

Defined in: stores/AppStore/AppStore.ts:424

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): FrameOption[];
```

Defined in: stores/AppStore/AppStore.ts:461

##### Returns

`FrameOption`\[]

***

### frames

#### Get Signature

```ts
get frames(): FrameStore[];
```

Defined in: stores/AppStore/AppStore.ts:400

All the loaded images in the image list.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)\[]

***

### frameStokes

#### Get Signature

```ts
get frameStokes(): number[];
```

Defined in: stores/AppStore/AppStore.ts:476

##### Returns

`number`\[]

***

### frontendVersion

#### Get Signature

```ts
get frontendVersion(): string;
```

Defined in: stores/AppStore/AppStore.ts:347

##### Returns

`string`

***

### isAppendFileDisabled

#### Get Signature

```ts
get isAppendFileDisabled(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:408

##### Returns

`boolean`

***

### isDarkTheme

#### Get Signature

```ts
get isDarkTheme(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:385

##### Returns

`boolean`

***

### isFrameLockedToContour

#### Get Signature

```ts
get isFrameLockedToContour(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3140

##### Returns

`boolean`

***

### isOpenFileDisabled

#### Get Signature

```ts
get isOpenFileDisabled(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:404

##### Returns

`boolean`

***

### modifierString

#### Get Signature

```ts
get modifierString(): "ctrl + " | "cmd +" | "alt + ";
```

Defined in: stores/AppStore/AppStore.ts:368

##### Returns

`"ctrl + "` | `"cmd +"` | `"alt + "`

***

### pixelRatio

#### Get Signature

```ts
get pixelRatio(): number;
```

Defined in: stores/AppStore/AppStore.ts:551

This is devicePixelRatio \* imageRatio, which is used to make image rendering consistent across different devices.

##### Returns

`number`

***

### spatialAndSpectalMatchedFileIds

#### Get Signature

```ts
get spatialAndSpectalMatchedFileIds(): number[];
```

Defined in: stores/AppStore/AppStore.ts:501

##### Returns

`number`\[]

***

### vectorOverlayFrames

#### Get Signature

```ts
get vectorOverlayFrames(): Map<FrameStore, FrameStore[]>;
```

Defined in: stores/AppStore/AppStore.ts:539

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md), [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)\[]>

***

### Instance

#### Get Signature

```ts
get static Instance(): AppStore;
```

Defined in: stores/AppStore/AppStore.ts:110

##### Returns

`AppStore`

## Methods

### addFrame()

```ts
addFrame(
   ack, 
   directory, 
   isLelExpr, 
   hdu, 
   isGenerated?, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): boolean;
```

Defined in: stores/AppStore/AppStore.ts:567

Adds a frame to the frame array based on the provided parameters.

#### Parameters

##### ack

`IOpenFileAck`

The ack message received after opening a file.

##### directory

`string`

The path to the parent directory of the file.

##### isLelExpr

`boolean`

##### hdu

`string`

The Header Data Unit (HDU) identifier of the file.

##### isGenerated?

`boolean` = `false`

##### shouldSetAsActive?

`boolean` = `true`

##### shouldUpdateStartingDirectory?

`boolean` = `true`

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
): FrameStore | undefined;
```

Defined in: stores/AppStore/AppStore.ts:659

#### Parameters

##### ack

`any`

##### directory

`string`

##### hdu

`string`

##### sourceFileId

`number` | `undefined`

##### pvGeneratorWidgetStore

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `undefined`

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

Defined in: stores/AppStore/AppStore.ts:1316

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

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

Defined in: stores/AppStore/AppStore.ts:1151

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

Defined in: stores/AppStore/AppStore.ts:802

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
   isImageArithmetic?, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): Generator<Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:829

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

##### isImageArithmetic?

`boolean` = `false`

##### shouldSetAsActive?

`boolean` = `true`

##### shouldUpdateStartingDirectory?

`boolean` = `true`

#### Returns

`Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>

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

Defined in: stores/AppStore/AppStore.ts:1442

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

Defined in: stores/AppStore/AppStore.ts:1496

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

Defined in: stores/AppStore/AppStore.ts:1584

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

Defined in: stores/AppStore/AppStore.ts:3558

#### Returns

`void`

***

### clearSpatialReference()

```ts
clearSpatialReference(): void;
```

Defined in: stores/AppStore/AppStore.ts:3349

#### Returns

`void`

***

### clearSpectralReference()

```ts
clearSpectralReference(): void;
```

Defined in: stores/AppStore/AppStore.ts:3464

#### Returns

`void`

***

### closeCurrentFile()

```ts
closeCurrentFile(shouldConfirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:922

Closes the currently active image if the active image is not a PV preview.

#### Parameters

##### shouldConfirmClose?

`boolean` = `false`

#### Returns

`void`

***

### closeFile()

```ts
closeFile(frame, shouldConfirmClose?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:893

Closes a loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The loaded image.

##### shouldConfirmClose?

`boolean` = `true`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### closeImage()

```ts
closeImage(image, shouldConfirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:880

Closes a loaded image or a color blended image.

#### Parameters

##### image

[`ImageViewItem`](https://cartavis.org/carta-frontend/api/models/index.md#imageviewitem)

The image item to close.

##### shouldConfirmClose?

`boolean` = `true`

#### Returns

`void`

***

### closeOtherFiles()

```ts
closeOtherFiles(frame, shouldConfirmClose?): void;
```

Defined in: stores/AppStore/AppStore.ts:945

Closes all the loaded image except the provided one.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

A loaded image.

##### shouldConfirmClose?

`boolean` = `true`

#### Returns

`void`

***

### closeOtherImages()

```ts
closeOtherImages(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:932

Closes all the images except the provided loaded image.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

A loaded image.

#### Returns

`void`

***

### closeWorkspace()

```ts
closeWorkspace(): void;
```

Defined in: stores/AppStore/AppStore.ts:2985

#### Returns

`void`

***

### copySelectedRegion()

```ts
copySelectedRegion(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3174

#### Returns

`boolean`

***

### decreaseImageRatio()

```ts
decreaseImageRatio(): void;
```

Defined in: stores/AppStore/AppStore.ts:3652

#### Returns

`void`

***

### delay()

```ts
delay(time): Promise<unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3669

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

Defined in: stores/AppStore/AppStore.ts:1410

Deletes all annotations.

#### Returns

`void`

***

### deleteAllRegions()

```ts
deleteAllRegions(): void;
```

Defined in: stores/AppStore/AppStore.ts:1402

Deletes all regions including annotations.

#### Returns

`void`

***

### deleteAllRegularRegions()

```ts
deleteAllRegularRegions(): void;
```

Defined in: stores/AppStore/AppStore.ts:1417

Deletes all regular regions.

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: stores/AppStore/AppStore.ts:3290

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### deleteSelectedRegions()

```ts
deleteSelectedRegions(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3259

#### Returns

`boolean`

***

### deleteWorkspace()

```ts
deleteWorkspace(name): Promise<void>;
```

Defined in: stores/AppStore/AppStore.ts:2972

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

Defined in: stores/AppStore/AppStore.ts:355

#### Returns

`void`

***

### endFileSaving()

```ts
endFileSaving(): void;
```

Defined in: stores/AppStore/AppStore.ts:363

#### Returns

`void`

***

### exportImage()

```ts
exportImage(imageRatio): void;
```

Defined in: stores/AppStore/AppStore.ts:3608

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
   shouldOverwrite?, 
   targetFrame?
): Generator<Promise<IExportRegionAck>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1353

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

##### shouldOverwrite?

`boolean` = `false`

##### targetFrame?

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The target frame containing the regions. If not provided, the active frame is used.

#### Returns

`Generator`\<`Promise`\<`IExportRegionAck`>, `void`, `unknown`>

***

### fetchParameter()

```ts
fetchParameter(val): any;
```

Defined in: stores/AppStore/AppStore.ts:3712

#### Parameters

##### val

`any`

#### Returns

`any`

***

### getAppContainer()

```ts
getAppContainer(): HTMLElement | null;
```

Defined in: stores/AppStore/AppStore.ts:185

#### Returns

`HTMLElement` | `null`

***

### getFileList()

```ts
getFileList(directory): Promise<IFileListResponse>;
```

Defined in: stores/AppStore/AppStore.ts:3728

#### Parameters

##### directory

`string`

#### Returns

`Promise`\<`IFileListResponse`>

***

### getFrame()

```ts
getFrame(fileId): FrameStore | null | undefined;
```

Defined in: stores/AppStore/AppStore.ts:3155

#### Parameters

##### fileId

`number`

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`

***

### getFrameIndex()

```ts
getFrameIndex(fileId): number;
```

Defined in: stores/AppStore/AppStore.ts:3166

#### Parameters

##### fileId

`number`

#### Returns

`number`

***

### getFrameName()

```ts
getFrameName(fileId): string | undefined;
```

Defined in: stores/AppStore/AppStore.ts:3162

#### Parameters

##### fileId

`number`

#### Returns

`string` | `undefined`

***

### getImageDataUrl()

```ts
getImageDataUrl(backgroundColor): string | null;
```

Defined in: stores/AppStore/AppStore.ts:3659

#### Parameters

##### backgroundColor

`string`

#### Returns

`string` | `null`

***

### handleCatalogFilterStream()

```ts
handleCatalogFilterStream(catalogFilter): void;
```

Defined in: stores/AppStore/AppStore.ts:2387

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

Defined in: stores/AppStore/AppStore.ts:2380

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

Defined in: stores/AppStore/AppStore.ts:2489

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

Defined in: stores/AppStore/AppStore.ts:2441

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

Defined in: stores/AppStore/AppStore.ts:2474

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

Defined in: stores/AppStore/AppStore.ts:2430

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

Defined in: stores/AppStore/AppStore.ts:2450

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

Defined in: stores/AppStore/AppStore.ts:2463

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

Defined in: stores/AppStore/AppStore.ts:2261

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

Defined in: stores/AppStore/AppStore.ts:2360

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

Defined in: stores/AppStore/AppStore.ts:2501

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

Defined in: stores/AppStore/AppStore.ts:2217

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

Defined in: stores/AppStore/AppStore.ts:2234

#### Parameters

##### spectralProfileData

`SpectralProfileData`

#### Returns

`void`

***

### handleThemeChange()

```ts
handleThemeChange(isDarkMode): void;
```

Defined in: stores/AppStore/AppStore.ts:315

#### Parameters

##### isDarkMode

`boolean`

#### Returns

`void`

***

### handleTileStream()

```ts
handleTileStream(tileStreamDetails): void;
```

Defined in: stores/AppStore/AppStore.ts:2304

#### Parameters

##### tileStreamDetails

[`TileStreamDetails`](https://cartavis.org/carta-frontend/api/services/interfaces/TileStreamDetails.md)

#### Returns

`void`

***

### handleVectorTileStream()

```ts
handleVectorTileStream(vectorTileData): void;
```

Defined in: stores/AppStore/AppStore.ts:2482

#### Parameters

##### vectorTileData

`VectorOverlayTileData`

#### Returns

`void`

***

### hideSplashScreen()

```ts
hideSplashScreen(): void;
```

Defined in: stores/AppStore/AppStore.ts:198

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

Defined in: stores/AppStore/AppStore.ts:1274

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

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The frame to which the regions should be imported. If not provided, the active frame is used. If the frame is spatially matched, the reference frame is used.

#### Returns

`Generator`\<`Promise`\<`IImportRegionAck`>, `void`, `unknown`>

***

### isActiveImage()

```ts
isActiveImage(image): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3122

Checks if the given image is the active image.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/api/models/index.md#imageitem)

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

Defined in: stores/AppStore/AppStore.ts:779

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
  | Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>
  | Generator<
  | Generator<Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>, any, unknown>
| Promise<Workspace | undefined>, boolean, Workspace & FrameStore>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:266

#### Returns

`Generator`\<
\| `Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>
\| `Generator`\<
\| `Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) | `undefined`>, `boolean`, [`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) & [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)>, `void`, `unknown`>

***

### loadFile()

```ts
loadFile(
   path, 
   filename, 
   hdu, 
   isImageArithmetic, 
   shouldSetAsActive?, 
   shouldUpdateStartingDirectory?
): Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:706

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

##### isImageArithmetic

`boolean`

##### shouldSetAsActive?

`boolean` = `true`

##### shouldUpdateStartingDirectory?

`boolean` = `true`

#### Returns

`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadRemoteFile()

```ts
loadRemoteFile(remoteRequest): Generator<Promise<IRemoteFileResponse>, any, any>;
```

Defined in: stores/AppStore/AppStore.ts:755

Loads a file by HiPS data queries and adds it as a frame.

#### Parameters

##### remoteRequest

`IRemoteFileRequest`

Parameters for the query.

#### Returns

`Generator`\<`Promise`\<`IRemoteFileResponse`>, `any`, `any`>

The added frame.

#### Throws

If there is an error loading the file.

***

### loadWorkspace()

```ts
loadWorkspace(name, isKey?): Generator<
  | Generator<Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>, any, unknown>
| Promise<Workspace | undefined>, boolean, Workspace & FrameStore>;
```

Defined in: stores/AppStore/AppStore.ts:2685

#### Parameters

##### name

`string`

##### isKey?

`boolean` = `false`

#### Returns

`Generator`\<
\| `Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) | `undefined`>, `boolean`, [`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) & [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)>

***

### matchAllRasterScaling()

```ts
matchAllRasterScaling(): void;
```

Defined in: stores/AppStore/AppStore.ts:3585

#### Returns

`void`

***

### matchAllSpatial()

```ts
matchAllSpatial(): Generator<
  | Promise<boolean>
| Generator<Promise<boolean>, void, unknown>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3412

#### Returns

`Generator`\<
\| `Promise`\<`boolean`>
\| `Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>, `void`, `unknown`>

***

### matchAllSpectral()

```ts
matchAllSpectral(): void;
```

Defined in: stores/AppStore/AppStore.ts:3493

#### Returns

`void`

***

### nextImage()

```ts
nextImage(): void;
```

Defined in: stores/AppStore/AppStore.ts:1140

Shifts the active image to the next image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### onReconnectAlertClosed()

```ts
onReconnectAlertClosed(): Promise<void>;
```

Defined in: stores/AppStore/AppStore.ts:2507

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

Defined in: stores/AppStore/AppStore.ts:808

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
   isImageArithmetic?, 
   shouldUpdateStartingDirectory?
): Generator<Generator<Promise<IOpenFileAck>, FrameStore | null | undefined, unknown>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:850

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

##### isImageArithmetic?

`boolean`

##### shouldUpdateStartingDirectory?

`boolean` = `true`

#### Returns

`Generator`\<`Generator`\<`Promise`\<`IOpenFileAck`>, [`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`, `unknown`>, `any`, `unknown`>

A promise that resolves to the FrameStore of the opened file.

#### Example

```ts
// Open a file with the given path and filename
const openedFile = await openFile("/path/to/directory", "example.fits");
```

***

### pasteRegion()

```ts
pasteRegion(): boolean;
```

Defined in: stores/AppStore/AppStore.ts:3210

#### Returns

`boolean`

***

### prevImage()

```ts
prevImage(): void;
```

Defined in: stores/AppStore/AppStore.ts:1145

Shifts the active image to the previous image. If the active image is a PV preview, the shift doesn't occur.

#### Returns

`void`

***

### recalculateRequirements()

```ts
recalculateRequirements(): void;
```

Defined in: stores/AppStore/AppStore.ts:3741

#### Returns

`void`

***

### removeAllFrames()

```ts
removeAllFrames(): void;
```

Defined in: stores/AppStore/AppStore.ts:1080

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

Defined in: stores/AppStore/AppStore.ts:1226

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

Defined in: stores/AppStore/AppStore.ts:1116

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

Defined in: stores/AppStore/AppStore.ts:1258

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

Defined in: stores/AppStore/AppStore.ts:1434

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

Defined in: stores/AppStore/AppStore.ts:1595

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

Defined in: stores/AppStore/AppStore.ts:1451

#### Parameters

##### message

`IMomentRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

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

Defined in: stores/AppStore/AppStore.ts:1545

#### Parameters

##### message

`IPvRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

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
   shouldKeepExisting
): Generator<Promise<IPvResponse>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:1504

#### Parameters

##### message

`IPvRequest`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### shouldKeepExisting

`boolean`

#### Returns

`Generator`\<`Promise`\<`IPvResponse`>, `void`, `unknown`>

***

### resetCursorRegionSpectralProfileProgress()

```ts
resetCursorRegionSpectralProfileProgress(fileId): void;
```

Defined in: stores/AppStore/AppStore.ts:3840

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

Defined in: stores/AppStore/AppStore.ts:3646

#### Returns

`void`

***

### resetRegionSpectralProfileProgress()

```ts
resetRegionSpectralProfileProgress(regionId): void;
```

Defined in: stores/AppStore/AppStore.ts:3844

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

Defined in: stores/AppStore/AppStore.ts:328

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
   shouldOverwrite?
): Generator<Promise<ISaveFileAck>, any, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:857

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

##### shouldOverwrite?

`boolean` = `false`

#### Returns

`Generator`\<`Promise`\<`ISaveFileAck`>, `any`, `unknown`>

***

### saveWorkspace()

```ts
saveWorkspace(name): Generator<
  | Promise<Workspace | undefined>
| Promise<string | false | undefined>, boolean, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:2850

#### Parameters

##### name

`string`

#### Returns

`Generator`\<
\| `Promise`\<[`Workspace`](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md) | `undefined`>
\| `Promise`\<`string` | `false` | `undefined`>, `boolean`, `unknown`>

***

### sendCatalogFilter()

```ts
sendCatalogFilter(catalogFilter): void;
```

Defined in: stores/AppStore/AppStore.ts:1245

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

Defined in: stores/AppStore/AppStore.ts:3089

Sets the active image.

#### Parameters

##### activeImage

[`ImageItem`](https://cartavis.org/carta-frontend/api/models/index.md#imageitem) | `null`

The image to set as the active image.

#### Returns

`void`

***

### setActiveImageById()

```ts
setActiveImageById(type, id): void;
```

Defined in: stores/AppStore/AppStore.ts:3045

Sets the active image by its type and stable store id.

For `ImageType.FRAME`, `id` is `frameInfo.fileId` (i.e. `FrameStore.id`).
For `ImageType.COLOR_BLENDING`, `id` is `ColorBlendingStore.id`.
For `ImageType.PV_PREVIEW`, `id` is `FrameStore.id`, which is always
`PREVIEW_PV_FILEID` (-2). Only one PV preview can exist at a time
(creating a new one replaces the old), so this id is unique in practice.

Preferred over `setActiveImageByIndex` for programmatic activation,
because `imageList` indices are volatile (images can be added,
removed, or reordered), whereas `(type, id)` is stable.

#### Parameters

##### type

[`ImageType`](https://cartavis.org/carta-frontend/api/enums/enumerations/ImageType.md)

The image-view item type.

##### id

`number`

The stable store id for that type.

#### Returns

`void`

***

### setActiveImageByIndex()

```ts
setActiveImageByIndex(index): void;
```

Defined in: stores/AppStore/AppStore.ts:3074

Sets the active image based on the image list index.

#### Parameters

##### index

`number`

The image list index.

#### Returns

`void`

***

### setAllReferences()

```ts
setAllReferences(frame): Generator<Generator<Promise<boolean>, void, unknown>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3541

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`Generator`\<`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>, `void`, `unknown`>

***

### setAppContainer()

```ts
setAppContainer(container): void;
```

Defined in: stores/AppStore/AppStore.ts:189

#### Parameters

##### container

`HTMLElement` | `null`

#### Returns

`void`

***

### setAstReady()

```ts
setAstReady(isReady): void;
```

Defined in: stores/AppStore/AppStore.ts:1674

#### Parameters

##### isReady

`boolean`

#### Returns

`void`

***

### setAutoTheme()

```ts
setAutoTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1686

#### Returns

`void`

***

### setCanvasUpdated()

```ts
setCanvasUpdated(): void;
```

Defined in: stores/AppStore/AppStore.ts:3706

#### Returns

`void`

***

### setChannelsByFrame()

```ts
setChannelsByFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:1812

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setContourDataSource()

```ts
setContourDataSource(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3133

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setCursorFrozen()

```ts
setCursorFrozen(isFrozen): void;
```

Defined in: stores/AppStore/AppStore.ts:1717

#### Parameters

##### isFrozen

`boolean`

#### Returns

`void`

***

### setDarkTheme()

```ts
setDarkTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1678

#### Returns

`void`

***

### setHoveredFrame()

```ts
setHoveredFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3126

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setImageRatio()

```ts
setImageRatio(val): void;
```

Defined in: stores/AppStore/AppStore.ts:1741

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

Defined in: stores/AppStore/AppStore.ts:206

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
setIsCanvasUpdated(isUpdated): void;
```

Defined in: stores/AppStore/AppStore.ts:1754

#### Parameters

##### isUpdated

`boolean`

#### Returns

`void`

***

### setIsExportingImage()

```ts
setIsExportingImage(isExporting): void;
```

Defined in: stores/AppStore/AppStore.ts:1750

#### Parameters

##### isExporting

`boolean`

#### Returns

`void`

***

### setLightTheme()

```ts
setLightTheme(): void;
```

Defined in: stores/AppStore/AppStore.ts:1682

#### Returns

`void`

***

### setLoadingMultipleFiles()

```ts
setLoadingMultipleFiles(isLoadingMultipleFiles): void;
```

Defined in: stores/AppStore/AppStore.ts:219

#### Parameters

##### isLoadingMultipleFiles

`boolean`

#### Returns

`void`

***

### setMatchingEnabled()

```ts
setMatchingEnabled(isSpatial, isSpectral): void;
```

Defined in: stores/AppStore/AppStore.ts:3597

#### Parameters

##### isSpatial

`boolean`

##### isSpectral

`boolean`

#### Returns

`void`

***

### setRasterScalingMatchingEnabled()

```ts
setRasterScalingMatchingEnabled(frame, isEnabled): void;
```

Defined in: stores/AppStore/AppStore.ts:3565

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### isEnabled

`boolean`

#### Returns

`void`

***

### setRasterScalingReference()

```ts
setRasterScalingReference(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3514

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setShowNewRelease()

```ts
setShowNewRelease(shouldShow): void;
```

Defined in: stores/AppStore/AppStore.ts:226

#### Parameters

##### shouldShow

`boolean`

#### Returns

`void`

***

### setSpatialMatchingEnabled()

```ts
setSpatialMatchingEnabled(frame, isEnabled): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3361

Sets the spatial matching for a frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The frame for which to set spatial matching.

##### isEnabled

`boolean`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpatialReference()

```ts
setSpatialReference(frame, shouldShowColorBlendingAlert?): Generator<Promise<boolean>, void, unknown>;
```

Defined in: stores/AppStore/AppStore.ts:3315

Sets the spatial reference frame.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The frame to set as the spatial reference.

##### shouldShowColorBlendingAlert?

`boolean` = `true`

#### Returns

`Generator`\<`Promise`\<`boolean`>, `void`, `unknown`>

***

### setSpectralMatchingEnabled()

```ts
setSpectralMatchingEnabled(frame, isEnabled): void;
```

Defined in: stores/AppStore/AppStore.ts:3471

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### isEnabled

`boolean`

#### Returns

`void`

***

### setSpectralMatchingType()

```ts
setSpectralMatchingType(spectralMatchingType): void;
```

Defined in: stores/AppStore/AppStore.ts:3505

#### Parameters

##### spectralMatchingType

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md)

#### Returns

`void`

***

### setSpectralReference()

```ts
setSpectralReference(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3437

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### setTheme()

```ts
setTheme(theme): void;
```

Defined in: stores/AppStore/AppStore.ts:1690

#### Parameters

##### theme

`string`

#### Returns

`void`

***

### setToolbarExpanded()

```ts
setToolbarExpanded(isExpanded): void;
```

Defined in: stores/AppStore/AppStore.ts:1729

#### Parameters

##### isExpanded

`boolean`

#### Returns

`void`

***

### setUsername()

```ts
setUsername(username): void;
```

Defined in: stores/AppStore/AppStore.ts:213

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

Defined in: stores/AppStore/AppStore.ts:195

#### Returns

`void`

***

### startFileLoading()

```ts
startFileLoading(): void;
```

Defined in: stores/AppStore/AppStore.ts:351

#### Returns

`void`

***

### startFileSaving()

```ts
startFileSaving(): void;
```

Defined in: stores/AppStore/AppStore.ts:359

#### Returns

`void`

***

### toggleActiveLayer()

```ts
toggleActiveLayer(): void;
```

Defined in: stores/AppStore/AppStore.ts:1737

#### Returns

`void`

***

### toggleCursorFrozen()

```ts
toggleCursorFrozen(): void;
```

Defined in: stores/AppStore/AppStore.ts:1713

#### Returns

`void`

***

### toggleCursorMirror()

```ts
toggleCursorMirror(): void;
```

Defined in: stores/AppStore/AppStore.ts:1721

#### Returns

`void`

***

### toggleFrameContourLock()

```ts
toggleFrameContourLock(): void;
```

Defined in: stores/AppStore/AppStore.ts:3144

#### Returns

`void`

***

### toggleMomentToMatch()

```ts
toggleMomentToMatch(): void;
```

Defined in: stores/AppStore/AppStore.ts:3604

#### Returns

`void`

***

### toggleRasterScalingMatching()

```ts
toggleRasterScalingMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3577

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpatialMatching()

```ts
toggleSpatialMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3404

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleSpectralMatching()

```ts
toggleSpectralMatching(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3485

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### toggleToolbarExpanded()

```ts
toggleToolbarExpanded(): void;
```

Defined in: stores/AppStore/AppStore.ts:1725

#### Returns

`void`

***

### updateActiveImage()

```ts
updateActiveImage(image): void;
```

Defined in: stores/AppStore/AppStore.ts:2995

Sets the active image. Ignores when animating.

#### Parameters

##### image

[`ImageItem`](https://cartavis.org/carta-frontend/api/models/index.md#imageitem)

The image to set as the active image.

#### Returns

`void`

***

### updateActiveImageByFrame()

```ts
updateActiveImageByFrame(frame): void;
```

Defined in: stores/AppStore/AppStore.ts:3012

Sets the active image with a loaded image or a PV preview. Ignores when animating.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

The loaded image or the PV preview.

#### Returns

`void`

***

### updateActiveLayer()

```ts
updateActiveLayer(layer): void;
```

Defined in: stores/AppStore/AppStore.ts:1733

#### Parameters

##### layer

[`ImageViewLayer`](https://cartavis.org/carta-frontend/api/enums/enumerations/ImageViewLayer.md)

#### Returns

`void`

***

### updateCatalogProfile()

```ts
updateCatalogProfile(fileId, frame): string;
```

Defined in: stores/AppStore/AppStore.ts:1194

#### Parameters

##### fileId

`number`

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`string`

***

### updateChannels()

```ts
updateChannels(updates): void;
```

Defined in: stores/AppStore/AppStore.ts:1782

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

Defined in: stores/AppStore/AppStore.ts:2339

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

Defined in: stores/AppStore/AppStore.ts:3639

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

Defined in: stores/AppStore/AppStore.ts:333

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

Defined in: stores/AppStore/AppStore.ts:3679

#### Returns

`Promise`\<`void`>
