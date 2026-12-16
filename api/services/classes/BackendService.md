> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: BackendService

Defined in: services/BackendService.ts:43

## Properties

### animationId

```ts
animationId: number;
```

Defined in: services/BackendService.ts:63

***

### catalogStream

```ts
readonly catalogStream: Subject<CatalogFilterResponse>;
```

Defined in: services/BackendService.ts:83

***

### connectionStatus

```ts
connectionStatus: ConnectionStatus = ConnectionStatus.CLOSED;
```

Defined in: services/BackendService.ts:58

***

### contourStream

```ts
readonly contourStream: Subject<ContourImageData>;
```

Defined in: services/BackendService.ts:82

***

### endToEndPing

```ts
endToEndPing: number = NaN;
```

Defined in: services/BackendService.ts:61

***

### errorStream

```ts
readonly errorStream: Subject<ErrorData>;
```

Defined in: services/BackendService.ts:78

***

### fittingProgressStream

```ts
readonly fittingProgressStream: Subject<FittingProgress>;
```

Defined in: services/BackendService.ts:88

***

### hasConnectionDropped

```ts
hasConnectionDropped: boolean = false;
```

Defined in: services/BackendService.ts:60

***

### histogramStream

```ts
readonly histogramStream: Subject<RegionHistogramData>;
```

Defined in: services/BackendService.ts:77

***

### isLoggingEnabled

```ts
readonly isLoggingEnabled: boolean;
```

Defined in: services/BackendService.ts:59

***

### listProgressStream

```ts
readonly listProgressStream: Subject<ListProgress>;
```

Defined in: services/BackendService.ts:86

***

### momentProgressStream

```ts
readonly momentProgressStream: Subject<MomentProgress>;
```

Defined in: services/BackendService.ts:84

***

### pvPreviewStream

```ts
readonly pvPreviewStream: Subject<PvPreviewData>;
```

Defined in: services/BackendService.ts:90

***

### pvProgressStream

```ts
readonly pvProgressStream: Subject<PvProgress>;
```

Defined in: services/BackendService.ts:87

***

### rasterSyncStream

```ts
readonly rasterSyncStream: Subject<RasterTileSync>;
```

Defined in: services/BackendService.ts:76

***

### rasterTileStream

```ts
readonly rasterTileStream: Subject<RasterTileData>;
```

Defined in: services/BackendService.ts:75

***

### scriptingStream

```ts
readonly scriptingStream: Subject<ScriptingRequest>;
```

Defined in: services/BackendService.ts:85

***

### serverFeatureFlags

```ts
serverFeatureFlags: number;
```

Defined in: services/BackendService.ts:65

***

### serverUrl

```ts
serverUrl: string;
```

Defined in: services/BackendService.ts:66

***

### sessionId

```ts
sessionId: number;
```

Defined in: services/BackendService.ts:64

***

### spatialProfileStream

```ts
readonly spatialProfileStream: Subject<SpatialProfileData>;
```

Defined in: services/BackendService.ts:79

***

### spectralProfileStream

```ts
readonly spectralProfileStream: Subject<SpectralProfileData>;
```

Defined in: services/BackendService.ts:80

***

### statsStream

```ts
readonly statsStream: Subject<RegionStatsData>;
```

Defined in: services/BackendService.ts:81

***

### vectorTileStream

```ts
readonly vectorTileStream: Subject<VectorOverlayTileData>;
```

Defined in: services/BackendService.ts:89

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): BackendService;
```

Defined in: services/BackendService.ts:46

##### Returns

`BackendService`

## Methods

### addRequiredTiles()

```ts
addRequiredTiles(
   fileId, 
   tiles, 
   quality, 
   currentTiles?
): boolean;
```

Defined in: services/BackendService.ts:627

#### Parameters

##### fileId

`number`

##### tiles

`number`\[]

##### quality

`number`

##### currentTiles?

`number`\[]

#### Returns

`boolean`

***

### cancelRequestingFileList()

```ts
cancelRequestingFileList(fileListType): any;
```

Defined in: services/BackendService.ts:773

#### Parameters

##### fileListType

`FileListType`

#### Returns

`any`

***

### cancelRequestingFitting()

```ts
cancelRequestingFitting(fileId): any;
```

Defined in: services/BackendService.ts:874

#### Parameters

##### fileId

`number`

#### Returns

`any`

***

### cancelRequestingMoment()

```ts
cancelRequestingMoment(fileId): any;
```

Defined in: services/BackendService.ts:759

#### Parameters

##### fileId

`number`

#### Returns

`any`

***

### cancelRequestingPV()

```ts
cancelRequestingPV(fileId): any;
```

Defined in: services/BackendService.ts:818

#### Parameters

##### fileId

`number`

#### Returns

`any`

***

### closeCatalogFile()

```ts
closeCatalogFile(fileId): boolean;
```

Defined in: services/BackendService.ts:458

#### Parameters

##### fileId

`number`

#### Returns

`boolean`

***

### closeFile()

```ts
closeFile(fileId): boolean;
```

Defined in: services/BackendService.ts:497

#### Parameters

##### fileId

`number`

#### Returns

`boolean`

***

### closePvPreview()

```ts
closePvPreview(previewId): boolean;
```

Defined in: services/BackendService.ts:845

#### Parameters

##### previewId

`number`

#### Returns

`boolean`

***

### connect()

```ts
connect(url): Promise<IRegisterViewerAck>;
```

Defined in: services/BackendService.ts:171

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`IRegisterViewerAck`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: services/BackendService.ts:164

#### Returns

`void`

***

### exportRegion()

```ts
exportRegion(
   directory, 
   file, 
   type, 
   coordType, 
   fileId, 
   regionStyles, 
   shouldOverwrite?
): Promise<IExportRegionAck>;
```

Defined in: services/BackendService.ts:368

#### Parameters

##### directory

`string`

##### file

`string`

##### type

`FileType`

##### coordType

`CoordinateType`

##### fileId

`number`

##### regionStyles

`Map`\<`number`, `IRegionStyle`>

##### shouldOverwrite?

`boolean` = `false`

#### Returns

`Promise`\<`IExportRegionAck`>

***

### getCatalogFileInfo()

```ts
getCatalogFileInfo(directory, name): Promise<ICatalogFileInfoResponse>;
```

Defined in: services/BackendService.ts:334

#### Parameters

##### directory

`string` | `null` | `undefined`

##### name

`string` | `null` | `undefined`

#### Returns

`Promise`\<`ICatalogFileInfoResponse`>

***

### getCatalogList()

```ts
getCatalogList(directory, filterMode): Promise<ICatalogListResponse>;
```

Defined in: services/BackendService.ts:282

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`ICatalogListResponse`>

***

### getFileInfo()

```ts
getFileInfo(
   directory, 
   file, 
   hdu
): Promise<IFileInfoResponse>;
```

Defined in: services/BackendService.ts:299

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

##### hdu

`string` | `undefined`

#### Returns

`Promise`\<`IFileInfoResponse`>

***

### getFileList()

```ts
getFileList(directory, filterMode): Promise<IFileListResponse>;
```

Defined in: services/BackendService.ts:248

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`IFileListResponse`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Promise<IRegionFileInfoResponse>;
```

Defined in: services/BackendService.ts:317

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

#### Returns

`Promise`\<`IRegionFileInfoResponse`>

***

### getRegionList()

```ts
getRegionList(directory, filterMode): Promise<IRegionListResponse>;
```

Defined in: services/BackendService.ts:265

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`IRegionListResponse`>

***

### importRegion()

```ts
importRegion(
   directory, 
   file, 
   type, 
   fileId
): Promise<IImportRegionAck>;
```

Defined in: services/BackendService.ts:351

#### Parameters

##### directory

`string`

##### file

`string`

##### type

`FileType`

##### fileId

`number`

#### Returns

`Promise`\<`IImportRegionAck`>

***

### loadCatalogFile()

```ts
loadCatalogFile(
   directory, 
   name, 
   fileId, 
   previewDataSize
): Promise<IOpenCatalogFileAck>;
```

Defined in: services/BackendService.ts:440

#### Parameters

##### directory

`string`

##### name

`string`

##### fileId

`number`

##### previewDataSize

`number`

#### Returns

`Promise`\<`IOpenCatalogFileAck`>

***

### loadFile()

```ts
loadFile(
   directory, 
   file, 
   hdu, 
   fileId, 
   isImageArithmetic
): Promise<IOpenFileAck>;
```

Defined in: services/BackendService.ts:393

#### Parameters

##### directory

`string`

##### file

`string`

##### hdu

`string`

##### fileId

`number`

##### isImageArithmetic

`boolean`

#### Returns

`Promise`\<`IOpenFileAck`>

***

### loadStokeFiles()

```ts
loadStokeFiles(
   stokesFiles, 
   fileId, 
   renderMode
): Promise<IConcatStokesFilesAck>;
```

Defined in: services/BackendService.ts:418

#### Parameters

##### stokesFiles

`IStokesFile`\[]

##### fileId

`number`

##### renderMode

`RenderMode`

#### Returns

`Promise`\<`IConcatStokesFilesAck`>

***

### removeRegion()

```ts
removeRegion(regionId): boolean;
```

Defined in: services/BackendService.ts:560

#### Parameters

##### regionId

`number`

#### Returns

`boolean`

***

### removeRequiredTiles()

```ts
removeRequiredTiles(fileId, tiles): boolean;
```

Defined in: services/BackendService.ts:639

#### Parameters

##### fileId

`number`

##### tiles

`number`\[]

#### Returns

`boolean`

***

### requestFitting()

```ts
requestFitting(message): Promise<IFittingResponse>;
```

Defined in: services/BackendService.ts:858

#### Parameters

##### message

`IFittingRequest`

#### Returns

`Promise`\<`IFittingResponse`>

***

### requestMoment()

```ts
requestMoment(message): Promise<IMomentResponse>;
```

Defined in: services/BackendService.ts:743

#### Parameters

##### message

`IMomentRequest`

#### Returns

`Promise`\<`IMomentResponse`>

***

### requestPV()

```ts
requestPV(message): Promise<IPvResponse>;
```

Defined in: services/BackendService.ts:786

#### Parameters

##### message

`IPvRequest`

#### Returns

`Promise`\<`IPvResponse`>

***

### requestRemoteFile()

```ts
requestRemoteFile(message): Promise<IRemoteFileResponse>;
```

Defined in: services/BackendService.ts:802

#### Parameters

##### message

`IRemoteFileRequest`

#### Returns

`Promise`\<`IRemoteFileResponse`>

***

### resumeSession()

```ts
resumeSession(message): Promise<IResumeSessionAck>;
```

Defined in: services/BackendService.ts:722

#### Parameters

##### message

`IResumeSession`

#### Returns

`Promise`\<`IResumeSessionAck`>

***

### saveFile()

```ts
saveFile(
   fileId, 
   outputFileDirectory, 
   outputFileName, 
   outputFileType, 
   regionId?, 
   channels?, 
   stokes?, 
   shouldKeepDegenerate?, 
   restFreq?, 
   shouldOverwrite?
): Promise<ISaveFileAck>;
```

Defined in: services/BackendService.ts:469

#### Parameters

##### fileId

`number`

##### outputFileDirectory

`string`

##### outputFileName

`string`

##### outputFileType

`FileType`

##### regionId?

`number`

##### channels?

`number`\[]

##### stokes?

`number`\[]

##### shouldKeepDegenerate?

`boolean`

##### restFreq?

`number`

##### shouldOverwrite?

`boolean` = `false`

#### Returns

`Promise`\<`ISaveFileAck`>

***

### sendAnimationFlowControl()

```ts
sendAnimationFlowControl(message): boolean;
```

Defined in: services/BackendService.ts:679

#### Parameters

##### message

`IAnimationFlowControl`

#### Returns

`boolean`

***

### sendChannelMapFlowControl()

```ts
sendChannelMapFlowControl(message): boolean;
```

Defined in: services/BackendService.ts:690

#### Parameters

##### message

`IChannelMapFlowControl`

#### Returns

`boolean`

***

### sendPing()

```ts
sendPing(): void;
```

Defined in: services/BackendService.ts:237

#### Returns

`void`

***

### sendScriptingResponse()

```ts
sendScriptingResponse(message): boolean;
```

Defined in: services/BackendService.ts:888

#### Parameters

##### message

`IScriptingResponse`

#### Returns

`boolean`

***

### serverHasFeature()

```ts
serverHasFeature(feature): boolean;
```

Defined in: services/BackendService.ts:898

#### Parameters

##### feature

`ServerFeatureFlags`

#### Returns

`boolean`

***

### setAuthToken()

```ts
setAuthToken(token): void;
```

Defined in: services/BackendService.ts:739

#### Parameters

##### token

`string`

#### Returns

`void`

***

### setCatalogFilterRequest()

```ts
setCatalogFilterRequest(filterRequest): boolean;
```

Defined in: services/BackendService.ts:572

#### Parameters

##### filterRequest

`ICatalogFilterRequest`

#### Returns

`boolean`

***

### setChannels()

```ts
setChannels(
   fileId, 
   channel, 
   stokes, 
   requiredTiles, 
   isChannelMapEnabled?, 
   _channelRange?, 
   currentRange?
): boolean;
```

Defined in: services/BackendService.ts:509

#### Parameters

##### fileId

`number`

##### channel

`number` | `undefined`

##### stokes

`number`

##### requiredTiles

`IAddRequiredTiles`

##### isChannelMapEnabled?

`boolean`

##### \_channelRange?

`any`

##### currentRange?

`any`

#### Returns

`boolean`

***

### setContourParameters()

```ts
setContourParameters(message): boolean;
```

Defined in: services/BackendService.ts:701

#### Parameters

##### message

`ISetContourParameters`

#### Returns

`boolean`

***

### setCursor()

```ts
setCursor(
   fileId, 
   x, 
   y
): boolean;
```

Defined in: services/BackendService.ts:522

#### Parameters

##### fileId

`number`

##### x

`number`

##### y

`number`

#### Returns

`boolean`

***

### setHistogramRequirements()

```ts
setHistogramRequirements(requirementsMessage): boolean;
```

Defined in: services/BackendService.ts:616

#### Parameters

##### requirementsMessage

`ISetHistogramRequirements`

#### Returns

`boolean`

***

### setRegion()

```ts
setRegion(
   fileId, 
   regionId, 
   region, 
   isRequestingPreview?
): Promise<ISetRegionAck>;
```

Defined in: services/BackendService.ts:533

#### Parameters

##### fileId

`number`

##### regionId

`number`

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

##### isRequestingPreview?

`boolean`

#### Returns

`Promise`\<`ISetRegionAck`>

***

### setSpatialRequirements()

```ts
setSpatialRequirements(requirementsMessage): boolean;
```

Defined in: services/BackendService.ts:583

#### Parameters

##### requirementsMessage

`ISetSpatialRequirements`

#### Returns

`boolean`

***

### setSpectralRequirements()

```ts
setSpectralRequirements(requirementsMessage): boolean;
```

Defined in: services/BackendService.ts:594

#### Parameters

##### requirementsMessage

`ISetSpectralRequirements`

#### Returns

`boolean`

***

### setStatsRequirements()

```ts
setStatsRequirements(requirementsMessage): boolean;
```

Defined in: services/BackendService.ts:605

#### Parameters

##### requirementsMessage

`ISetStatsRequirements`

#### Returns

`boolean`

***

### setVectorOverlayParameters()

```ts
setVectorOverlayParameters(message): boolean;
```

Defined in: services/BackendService.ts:712

#### Parameters

##### message

`ISetVectorOverlayParameters`

#### Returns

`boolean`

***

### startAnimation()

```ts
startAnimation(animationMessage): Promise<IStartAnimationAck>;
```

Defined in: services/BackendService.ts:650

#### Parameters

##### animationMessage

`IStartAnimation`

#### Returns

`Promise`\<`IStartAnimationAck`>

***

### stopAnimation()

```ts
stopAnimation(animationMessage): boolean;
```

Defined in: services/BackendService.ts:667

#### Parameters

##### animationMessage

`IStopAnimation`

#### Returns

`boolean`

***

### stopPvPreview()

```ts
stopPvPreview(previewId): boolean;
```

Defined in: services/BackendService.ts:831

#### Parameters

##### previewId

`number`

#### Returns

`boolean`

***

### updateEndToEndPing()

```ts
updateEndToEndPing(): void;
```

Defined in: services/BackendService.ts:244

#### Returns

`void`
