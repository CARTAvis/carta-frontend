> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: BackendService

Defined in: [src/services/BackendService.ts:65](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L65)

## Properties

### animationId

```ts
animationId: number;
```

Defined in: [src/services/BackendService.ts:85](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L85)

***

### catalogStream

```ts
readonly catalogStream: Subject<StreamedMessage<CatalogFilterResponse>>;
```

Defined in: [src/services/BackendService.ts:105](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L105)

***

### connectionStatus

```ts
connectionStatus: ConnectionStatus = ConnectionStatus.CLOSED;
```

Defined in: [src/services/BackendService.ts:80](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L80)

***

### contourStream

```ts
readonly contourStream: Subject<ContourImageData>;
```

Defined in: [src/services/BackendService.ts:104](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L104)

***

### endToEndPing

```ts
endToEndPing: number = NaN;
```

Defined in: [src/services/BackendService.ts:83](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L83)

***

### errorStream

```ts
readonly errorStream: Subject<ErrorData>;
```

Defined in: [src/services/BackendService.ts:100](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L100)

***

### fittingProgressStream

```ts
readonly fittingProgressStream: Subject<FittingProgress>;
```

Defined in: [src/services/BackendService.ts:110](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L110)

***

### hasConnectionDropped

```ts
hasConnectionDropped: boolean = false;
```

Defined in: [src/services/BackendService.ts:82](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L82)

***

### histogramStream

```ts
readonly histogramStream: Subject<RegionHistogramData>;
```

Defined in: [src/services/BackendService.ts:99](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L99)

***

### isLoggingEnabled

```ts
readonly isLoggingEnabled: boolean;
```

Defined in: [src/services/BackendService.ts:81](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L81)

***

### listProgressStream

```ts
readonly listProgressStream: Subject<ListProgress>;
```

Defined in: [src/services/BackendService.ts:108](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L108)

***

### momentProgressStream

```ts
readonly momentProgressStream: Subject<MomentProgress>;
```

Defined in: [src/services/BackendService.ts:106](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L106)

***

### pvPreviewStream

```ts
readonly pvPreviewStream: Subject<PvPreviewData>;
```

Defined in: [src/services/BackendService.ts:112](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L112)

***

### pvProgressStream

```ts
readonly pvProgressStream: Subject<PvProgress>;
```

Defined in: [src/services/BackendService.ts:109](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L109)

***

### rasterSyncStream

```ts
readonly rasterSyncStream: Subject<RasterTileSync>;
```

Defined in: [src/services/BackendService.ts:98](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L98)

***

### rasterTileStream

```ts
readonly rasterTileStream: Subject<RasterTileData>;
```

Defined in: [src/services/BackendService.ts:97](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L97)

***

### scriptingStream

```ts
readonly scriptingStream: Subject<ScriptingRequest>;
```

Defined in: [src/services/BackendService.ts:107](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L107)

***

### serverFeatureFlags

```ts
serverFeatureFlags: number = CARTA.ServerFeatureFlags.SERVER_FEATURE_NONE;
```

Defined in: [src/services/BackendService.ts:87](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L87)

***

### serverUrl

```ts
serverUrl: string;
```

Defined in: [src/services/BackendService.ts:88](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L88)

***

### sessionId

```ts
sessionId: number;
```

Defined in: [src/services/BackendService.ts:86](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L86)

***

### spatialProfileStream

```ts
readonly spatialProfileStream: Subject<SpatialProfileData>;
```

Defined in: [src/services/BackendService.ts:101](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L101)

***

### spectralProfileStream

```ts
readonly spectralProfileStream: Subject<SpectralProfileData>;
```

Defined in: [src/services/BackendService.ts:102](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L102)

***

### statsStream

```ts
readonly statsStream: Subject<RegionStatsData>;
```

Defined in: [src/services/BackendService.ts:103](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L103)

***

### vectorTileStream

```ts
readonly vectorTileStream: Subject<VectorOverlayTileData>;
```

Defined in: [src/services/BackendService.ts:111](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L111)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): BackendService;
```

Defined in: [src/services/BackendService.ts:68](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L68)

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

Defined in: [src/services/BackendService.ts:663](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L663)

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

Defined in: [src/services/BackendService.ts:812](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L812)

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

Defined in: [src/services/BackendService.ts:916](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L916)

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

Defined in: [src/services/BackendService.ts:798](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L798)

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

Defined in: [src/services/BackendService.ts:860](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L860)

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

Defined in: [src/services/BackendService.ts:482](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L482)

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

Defined in: [src/services/BackendService.ts:524](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L524)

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

Defined in: [src/services/BackendService.ts:887](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L887)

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

Defined in: [src/services/BackendService.ts:195](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L195)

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

Defined in: [src/services/BackendService.ts:188](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L188)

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

Defined in: [src/services/BackendService.ts:392](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L392)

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

Defined in: [src/services/BackendService.ts:358](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L358)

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

Defined in: [src/services/BackendService.ts:306](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L306)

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

Defined in: [src/services/BackendService.ts:323](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L323)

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

Defined in: [src/services/BackendService.ts:272](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L272)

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

Defined in: [src/services/BackendService.ts:341](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L341)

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

Defined in: [src/services/BackendService.ts:289](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L289)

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

Defined in: [src/services/BackendService.ts:375](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L375)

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

Defined in: [src/services/BackendService.ts:464](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L464)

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

Defined in: [src/services/BackendService.ts:417](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L417)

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

Defined in: [src/services/BackendService.ts:442](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L442)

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

Defined in: [src/services/BackendService.ts:595](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L595)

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

Defined in: [src/services/BackendService.ts:675](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L675)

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

Defined in: [src/services/BackendService.ts:900](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L900)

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

Defined in: [src/services/BackendService.ts:779](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L779)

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

Defined in: [src/services/BackendService.ts:825](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L825)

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

Defined in: [src/services/BackendService.ts:844](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L844)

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

Defined in: [src/services/BackendService.ts:758](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L758)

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

Defined in: [src/services/BackendService.ts:493](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L493)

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

Defined in: [src/services/BackendService.ts:715](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L715)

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

Defined in: [src/services/BackendService.ts:726](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L726)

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

Defined in: [src/services/BackendService.ts:261](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L261)

#### Returns

`void`

***

### sendScriptingResponse()

```ts
sendScriptingResponse(message): boolean;
```

Defined in: [src/services/BackendService.ts:930](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L930)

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

Defined in: [src/services/BackendService.ts:940](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L940)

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

Defined in: [src/services/BackendService.ts:775](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L775)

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

Defined in: [src/services/BackendService.ts:607](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L607)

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

Defined in: [src/services/BackendService.ts:536](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L536)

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

Defined in: [src/services/BackendService.ts:737](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L737)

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

Defined in: [src/services/BackendService.ts:557](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L557)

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

Defined in: [src/services/BackendService.ts:652](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L652)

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

Defined in: [src/services/BackendService.ts:568](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L568)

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

Defined in: [src/services/BackendService.ts:619](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L619)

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

Defined in: [src/services/BackendService.ts:630](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L630)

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

Defined in: [src/services/BackendService.ts:641](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L641)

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

Defined in: [src/services/BackendService.ts:748](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L748)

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

Defined in: [src/services/BackendService.ts:686](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L686)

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

Defined in: [src/services/BackendService.ts:703](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L703)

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

Defined in: [src/services/BackendService.ts:873](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L873)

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

Defined in: [src/services/BackendService.ts:268](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/services/BackendService.ts#L268)

#### Returns

`void`
