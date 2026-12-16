> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: BackendService

Defined in: services/BackendService.ts:48

## Properties

### animationId

```ts
animationId: number;
```

Defined in: services/BackendService.ts:68

***

### catalogStream

```ts
readonly catalogStream: Subject<CatalogFilterResponse>;
```

Defined in: services/BackendService.ts:87

***

### connectionDropped

```ts
connectionDropped: boolean;
```

Defined in: services/BackendService.ts:65

***

### connectionStatus

```ts
connectionStatus: ConnectionStatus;
```

Defined in: services/BackendService.ts:63

***

### contourStream

```ts
readonly contourStream: Subject<ContourImageData>;
```

Defined in: services/BackendService.ts:86

***

### endToEndPing

```ts
endToEndPing: number;
```

Defined in: services/BackendService.ts:66

***

### errorStream

```ts
readonly errorStream: Subject<ErrorData>;
```

Defined in: services/BackendService.ts:82

***

### fittingProgressStream

```ts
readonly fittingProgressStream: Subject<FittingProgress>;
```

Defined in: services/BackendService.ts:92

***

### histogramStream

```ts
readonly histogramStream: Subject<RegionHistogramData>;
```

Defined in: services/BackendService.ts:81

***

### listProgressStream

```ts
readonly listProgressStream: Subject<ListProgress>;
```

Defined in: services/BackendService.ts:90

***

### loggingEnabled

```ts
readonly loggingEnabled: boolean;
```

Defined in: services/BackendService.ts:64

***

### momentProgressStream

```ts
readonly momentProgressStream: Subject<MomentProgress>;
```

Defined in: services/BackendService.ts:88

***

### pvPreviewStream

```ts
readonly pvPreviewStream: Subject<PvPreviewData>;
```

Defined in: services/BackendService.ts:94

***

### pvProgressStream

```ts
readonly pvProgressStream: Subject<PvProgress>;
```

Defined in: services/BackendService.ts:91

***

### rasterSyncStream

```ts
readonly rasterSyncStream: Subject<RasterTileSync>;
```

Defined in: services/BackendService.ts:80

***

### rasterTileStream

```ts
readonly rasterTileStream: Subject<RasterTileData>;
```

Defined in: services/BackendService.ts:79

***

### scriptingStream

```ts
readonly scriptingStream: Subject<ScriptingRequest>;
```

Defined in: services/BackendService.ts:89

***

### serverFeatureFlags

```ts
serverFeatureFlags: number;
```

Defined in: services/BackendService.ts:70

***

### serverUrl

```ts
serverUrl: string;
```

Defined in: services/BackendService.ts:71

***

### sessionId

```ts
sessionId: number;
```

Defined in: services/BackendService.ts:69

***

### spatialProfileStream

```ts
readonly spatialProfileStream: Subject<SpatialProfileData>;
```

Defined in: services/BackendService.ts:83

***

### spectralProfileStream

```ts
readonly spectralProfileStream: Subject<SpectralProfileData>;
```

Defined in: services/BackendService.ts:84

***

### statsStream

```ts
readonly statsStream: Subject<RegionStatsData>;
```

Defined in: services/BackendService.ts:85

***

### vectorTileStream

```ts
readonly vectorTileStream: Subject<VectorOverlayTileData>;
```

Defined in: services/BackendService.ts:93

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): BackendService;
```

Defined in: services/BackendService.ts:51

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

Defined in: services/BackendService.ts:617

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

Defined in: services/BackendService.ts:763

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

Defined in: services/BackendService.ts:864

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

Defined in: services/BackendService.ts:749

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

Defined in: services/BackendService.ts:808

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

Defined in: services/BackendService.ts:448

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

Defined in: services/BackendService.ts:487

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

Defined in: services/BackendService.ts:835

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

Defined in: services/BackendService.ts:169

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`IRegisterViewerAck`>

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
   overwrite?
): Promise<IExportRegionAck>;
```

Defined in: services/BackendService.ts:366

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

##### overwrite?

`boolean` = `false`

#### Returns

`Promise`\<`IExportRegionAck`>

***

### getCatalogFileInfo()

```ts
getCatalogFileInfo(directory, name): Promise<ICatalogFileInfoResponse>;
```

Defined in: services/BackendService.ts:332

#### Parameters

##### directory

`string`

##### name

`string`

#### Returns

`Promise`\<`ICatalogFileInfoResponse`>

***

### getCatalogList()

```ts
getCatalogList(directory, filterMode): Promise<ICatalogListResponse>;
```

Defined in: services/BackendService.ts:280

#### Parameters

##### directory

`string`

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

Defined in: services/BackendService.ts:297

#### Parameters

##### directory

`string`

##### file

`string`

##### hdu

`string`

#### Returns

`Promise`\<`IFileInfoResponse`>

***

### getFileList()

```ts
getFileList(directory, filterMode): Promise<IFileListResponse>;
```

Defined in: services/BackendService.ts:246

#### Parameters

##### directory

`string`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`IFileListResponse`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Promise<IRegionFileInfoResponse>;
```

Defined in: services/BackendService.ts:315

#### Parameters

##### directory

`string`

##### file

`string`

#### Returns

`Promise`\<`IRegionFileInfoResponse`>

***

### getRegionList()

```ts
getRegionList(directory, filterMode): Promise<IRegionListResponse>;
```

Defined in: services/BackendService.ts:263

#### Parameters

##### directory

`string`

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

Defined in: services/BackendService.ts:349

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

Defined in: services/BackendService.ts:430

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
   imageArithmetic
): Promise<IOpenFileAck>;
```

Defined in: services/BackendService.ts:383

#### Parameters

##### directory

`string`

##### file

`string`

##### hdu

`string`

##### fileId

`number`

##### imageArithmetic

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

Defined in: services/BackendService.ts:408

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

Defined in: services/BackendService.ts:550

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

Defined in: services/BackendService.ts:629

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

Defined in: services/BackendService.ts:848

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

Defined in: services/BackendService.ts:733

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

Defined in: services/BackendService.ts:776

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

Defined in: services/BackendService.ts:792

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

Defined in: services/BackendService.ts:712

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
   keepDegenerate?, 
   restFreq?, 
   overwrite?
): Promise<ISaveFileAck>;
```

Defined in: services/BackendService.ts:459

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

##### keepDegenerate?

`boolean`

##### restFreq?

`number`

##### overwrite?

`boolean` = `false`

#### Returns

`Promise`\<`ISaveFileAck`>

***

### sendAnimationFlowControl()

```ts
sendAnimationFlowControl(message): boolean;
```

Defined in: services/BackendService.ts:669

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

Defined in: services/BackendService.ts:680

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

Defined in: services/BackendService.ts:235

#### Returns

`void`

***

### sendScriptingResponse()

```ts
sendScriptingResponse(message): boolean;
```

Defined in: services/BackendService.ts:878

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

Defined in: services/BackendService.ts:888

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

Defined in: services/BackendService.ts:729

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

Defined in: services/BackendService.ts:562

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
   channelMapEnabled?, 
   _channelRange?, 
   currentRange?
): boolean;
```

Defined in: services/BackendService.ts:499

#### Parameters

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

##### requiredTiles

`IAddRequiredTiles`

##### channelMapEnabled?

`boolean`

##### \_channelRange?

`any`

##### currentRange?

`IIntBounds`

#### Returns

`boolean`

***

### setContourParameters()

```ts
setContourParameters(message): boolean;
```

Defined in: services/BackendService.ts:691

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

Defined in: services/BackendService.ts:512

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

Defined in: services/BackendService.ts:606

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

Defined in: services/BackendService.ts:523

#### Parameters

##### fileId

`number`

##### regionId

`number`

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

##### isRequestingPreview?

`boolean`

#### Returns

`Promise`\<`ISetRegionAck`>

***

### setSpatialRequirements()

```ts
setSpatialRequirements(requirementsMessage): boolean;
```

Defined in: services/BackendService.ts:573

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

Defined in: services/BackendService.ts:584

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

Defined in: services/BackendService.ts:595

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

Defined in: services/BackendService.ts:702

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

Defined in: services/BackendService.ts:640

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

Defined in: services/BackendService.ts:657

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

Defined in: services/BackendService.ts:821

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

Defined in: services/BackendService.ts:242

#### Returns

`void`
