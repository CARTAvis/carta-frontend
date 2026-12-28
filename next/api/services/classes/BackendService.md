> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: BackendService

Defined in: [src/services/BackendService.ts:65](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L65)

## Properties

### animationId

```ts
animationId: number;
```

Defined in: [src/services/BackendService.ts:85](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L85)

***

### catalogStream

```ts
readonly catalogStream: Subject<StreamedMessage<CatalogFilterResponse>>;
```

Defined in: [src/services/BackendService.ts:105](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L105)

***

### connectionStatus

```ts
connectionStatus: ConnectionStatus = ConnectionStatus.CLOSED;
```

Defined in: [src/services/BackendService.ts:80](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L80)

***

### contourStream

```ts
readonly contourStream: Subject<ContourImageData>;
```

Defined in: [src/services/BackendService.ts:104](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L104)

***

### endToEndPing

```ts
endToEndPing: number = NaN;
```

Defined in: [src/services/BackendService.ts:83](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L83)

***

### errorStream

```ts
readonly errorStream: Subject<ErrorData>;
```

Defined in: [src/services/BackendService.ts:100](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L100)

***

### fittingProgressStream

```ts
readonly fittingProgressStream: Subject<FittingProgress>;
```

Defined in: [src/services/BackendService.ts:110](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L110)

***

### hasConnectionDropped

```ts
hasConnectionDropped: boolean = false;
```

Defined in: [src/services/BackendService.ts:82](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L82)

***

### histogramStream

```ts
readonly histogramStream: Subject<RegionHistogramData>;
```

Defined in: [src/services/BackendService.ts:99](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L99)

***

### isLoggingEnabled

```ts
readonly isLoggingEnabled: boolean;
```

Defined in: [src/services/BackendService.ts:81](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L81)

***

### listProgressStream

```ts
readonly listProgressStream: Subject<ListProgress>;
```

Defined in: [src/services/BackendService.ts:108](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L108)

***

### momentProgressStream

```ts
readonly momentProgressStream: Subject<MomentProgress>;
```

Defined in: [src/services/BackendService.ts:106](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L106)

***

### pvPreviewStream

```ts
readonly pvPreviewStream: Subject<PvPreviewData>;
```

Defined in: [src/services/BackendService.ts:112](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L112)

***

### pvProgressStream

```ts
readonly pvProgressStream: Subject<PvProgress>;
```

Defined in: [src/services/BackendService.ts:109](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L109)

***

### rasterSyncStream

```ts
readonly rasterSyncStream: Subject<RasterTileSync>;
```

Defined in: [src/services/BackendService.ts:98](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L98)

***

### rasterTileStream

```ts
readonly rasterTileStream: Subject<RasterTileData>;
```

Defined in: [src/services/BackendService.ts:97](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L97)

***

### scriptingStream

```ts
readonly scriptingStream: Subject<ScriptingRequest>;
```

Defined in: [src/services/BackendService.ts:107](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L107)

***

### serverFeatureFlags

```ts
serverFeatureFlags: number = CARTA.ServerFeatureFlags.SERVER_FEATURE_NONE;
```

Defined in: [src/services/BackendService.ts:87](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L87)

***

### serverUrl

```ts
serverUrl: string;
```

Defined in: [src/services/BackendService.ts:88](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L88)

***

### sessionId

```ts
sessionId: number;
```

Defined in: [src/services/BackendService.ts:86](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L86)

***

### spatialProfileStream

```ts
readonly spatialProfileStream: Subject<SpatialProfileData>;
```

Defined in: [src/services/BackendService.ts:101](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L101)

***

### spectralProfileStream

```ts
readonly spectralProfileStream: Subject<SpectralProfileData>;
```

Defined in: [src/services/BackendService.ts:102](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L102)

***

### statsStream

```ts
readonly statsStream: Subject<RegionStatsData>;
```

Defined in: [src/services/BackendService.ts:103](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L103)

***

### vectorTileStream

```ts
readonly vectorTileStream: Subject<VectorOverlayTileData>;
```

Defined in: [src/services/BackendService.ts:111](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L111)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): BackendService;
```

Defined in: [src/services/BackendService.ts:68](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L68)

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

Defined in: [src/services/BackendService.ts:661](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L661)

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

Defined in: [src/services/BackendService.ts:810](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L810)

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

Defined in: [src/services/BackendService.ts:914](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L914)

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

Defined in: [src/services/BackendService.ts:796](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L796)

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

Defined in: [src/services/BackendService.ts:858](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L858)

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

Defined in: [src/services/BackendService.ts:480](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L480)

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

Defined in: [src/services/BackendService.ts:522](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L522)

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

Defined in: [src/services/BackendService.ts:885](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L885)

#### Parameters

##### previewId

`number`

#### Returns

`boolean`

***

### connect()

```ts
connect(url): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:193](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L193)

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`$Properties`>

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/services/BackendService.ts:187](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L187)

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
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:390](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L390)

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

`Map`\<`number`, `$Properties`>

##### shouldOverwrite?

`boolean` = `false`

#### Returns

`Promise`\<`$Properties`>

***

### getCatalogFileInfo()

```ts
getCatalogFileInfo(directory, name): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:356](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L356)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### name

`string` | `null` | `undefined`

#### Returns

`Promise`\<`$Properties`>

***

### getCatalogList()

```ts
getCatalogList(directory, filterMode): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:304](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L304)

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`$Properties`>

***

### getFileInfo()

```ts
getFileInfo(
   directory, 
   file, 
   hdu
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:321](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L321)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

##### hdu

`string` | `undefined`

#### Returns

`Promise`\<`$Properties`>

***

### getFileList()

```ts
getFileList(directory, filterMode): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:270](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L270)

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`$Properties`>

***

### getRegionFileInfo()

```ts
getRegionFileInfo(directory, file): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:339](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L339)

#### Parameters

##### directory

`string` | `null` | `undefined`

##### file

`string` | `null` | `undefined`

#### Returns

`Promise`\<`$Properties`>

***

### getRegionList()

```ts
getRegionList(directory, filterMode): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:287](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L287)

#### Parameters

##### directory

`string` | `null`

##### filterMode

`FileListFilterMode`

#### Returns

`Promise`\<`$Properties`>

***

### importRegion()

```ts
importRegion(
   directory, 
   file, 
   type, 
   fileId
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:373](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L373)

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

`Promise`\<`$Properties`>

***

### loadCatalogFile()

```ts
loadCatalogFile(
   directory, 
   name, 
   fileId, 
   previewDataSize
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:462](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L462)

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

`Promise`\<`$Properties`>

***

### loadFile()

```ts
loadFile(
   directory, 
   file, 
   hdu, 
   fileId, 
   isImageArithmetic, 
   hasAipsBeamSupport?
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:415](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L415)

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

##### hasAipsBeamSupport?

`boolean` = `AppStore.Instance.preferenceStore.hasAipsBeamSupport`

#### Returns

`Promise`\<`$Properties`>

***

### loadStokeFiles()

```ts
loadStokeFiles(
   stokesFiles, 
   fileId, 
   renderMode
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:440](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L440)

#### Parameters

##### stokesFiles

`$Properties`\[]

##### fileId

`number`

##### renderMode

`RenderMode`

#### Returns

`Promise`\<`$Properties`>

***

### removeRegion()

```ts
removeRegion(regionId): boolean;
```

Defined in: [src/services/BackendService.ts:593](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L593)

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

Defined in: [src/services/BackendService.ts:673](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L673)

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
requestFitting(message): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:898](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L898)

#### Parameters

##### message

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### requestMoment()

```ts
requestMoment(message): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:777](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L777)

#### Parameters

##### message

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### requestPV()

```ts
requestPV(message): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:823](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L823)

#### Parameters

##### message

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### requestRemoteFile()

```ts
requestRemoteFile(message): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:842](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L842)

#### Parameters

##### message

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### resumeSession()

```ts
resumeSession(message): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:756](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L756)

#### Parameters

##### message

`$Properties`

#### Returns

`Promise`\<`$Properties`>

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
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:491](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L491)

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

`Promise`\<`$Properties`>

***

### sendAnimationFlowControl()

```ts
sendAnimationFlowControl(message): boolean;
```

Defined in: [src/services/BackendService.ts:713](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L713)

#### Parameters

##### message

`$Properties`

#### Returns

`boolean`

***

### sendChannelMapFlowControl()

```ts
sendChannelMapFlowControl(message): boolean;
```

Defined in: [src/services/BackendService.ts:724](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L724)

#### Parameters

##### message

`$Properties`

#### Returns

`boolean`

***

### sendPing()

```ts
sendPing(): void;
```

Defined in: [src/services/BackendService.ts:259](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L259)

#### Returns

`void`

***

### sendScriptingResponse()

```ts
sendScriptingResponse(message): boolean;
```

Defined in: [src/services/BackendService.ts:928](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L928)

#### Parameters

##### message

`$Properties`

#### Returns

`boolean`

***

### serverHasFeature()

```ts
serverHasFeature(feature): boolean;
```

Defined in: [src/services/BackendService.ts:938](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L938)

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

Defined in: [src/services/BackendService.ts:773](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L773)

#### Parameters

##### token

`string`

#### Returns

`void`

***

### setCatalogFilterRequest()

```ts
setCatalogFilterRequest(filterRequest): number | false;
```

Defined in: [src/services/BackendService.ts:605](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L605)

#### Parameters

##### filterRequest

`$Properties`

#### Returns

`number` | `false`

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

Defined in: [src/services/BackendService.ts:534](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L534)

#### Parameters

##### fileId

`number`

##### channel

`number` | `undefined`

##### stokes

`number`

##### requiredTiles

`$Properties`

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

Defined in: [src/services/BackendService.ts:735](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L735)

#### Parameters

##### message

`$Properties`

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

Defined in: [src/services/BackendService.ts:555](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L555)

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

Defined in: [src/services/BackendService.ts:650](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L650)

#### Parameters

##### requirementsMessage

`$Properties`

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
): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:566](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L566)

#### Parameters

##### fileId

`number`

##### regionId

`number`

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

##### isRequestingPreview?

`boolean`

#### Returns

`Promise`\<`$Properties`>

***

### setSpatialRequirements()

```ts
setSpatialRequirements(requirementsMessage): boolean;
```

Defined in: [src/services/BackendService.ts:617](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L617)

#### Parameters

##### requirementsMessage

`$Properties`

#### Returns

`boolean`

***

### setSpectralRequirements()

```ts
setSpectralRequirements(requirementsMessage): boolean;
```

Defined in: [src/services/BackendService.ts:628](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L628)

#### Parameters

##### requirementsMessage

`$Properties`

#### Returns

`boolean`

***

### setStatsRequirements()

```ts
setStatsRequirements(requirementsMessage): boolean;
```

Defined in: [src/services/BackendService.ts:639](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L639)

#### Parameters

##### requirementsMessage

`$Properties`

#### Returns

`boolean`

***

### setVectorOverlayParameters()

```ts
setVectorOverlayParameters(message): boolean;
```

Defined in: [src/services/BackendService.ts:746](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L746)

#### Parameters

##### message

`$Properties`

#### Returns

`boolean`

***

### startAnimation()

```ts
startAnimation(animationMessage): Promise<$Properties>;
```

Defined in: [src/services/BackendService.ts:684](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L684)

#### Parameters

##### animationMessage

`$Properties`

#### Returns

`Promise`\<`$Properties`>

***

### stopAnimation()

```ts
stopAnimation(animationMessage): boolean;
```

Defined in: [src/services/BackendService.ts:701](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L701)

#### Parameters

##### animationMessage

`$Properties`

#### Returns

`boolean`

***

### stopPvPreview()

```ts
stopPvPreview(previewId): boolean;
```

Defined in: [src/services/BackendService.ts:871](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L871)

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

Defined in: [src/services/BackendService.ts:266](https://github.com/CARTAvis/carta-frontend/blob/c62c5b591a245794f035695297551587a633eff0/src/services/BackendService.ts#L266)

#### Returns

`void`
