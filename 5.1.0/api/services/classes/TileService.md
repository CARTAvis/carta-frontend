> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: TileService

Defined in: services/TileService.ts:58

## Properties

### remainingTiles

```ts
remainingTiles: number;
```

Defined in: services/TileService.ts:90

***

### tileStream

```ts
readonly tileStream: Subject<TileStreamDetails>;
```

Defined in: services/TileService.ts:74

***

### workersReady

```ts
workersReady: boolean[];
```

Defined in: services/TileService.ts:91

## Accessors

### zfpReady

#### Get Signature

```ts
get zfpReady(): boolean;
```

Defined in: services/TileService.ts:93

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): TileService;
```

Defined in: services/TileService.ts:61

##### Returns

`TileService`

## Methods

### clearCompressedCache()

```ts
clearCompressedCache(fileId): void;
```

Defined in: services/TileService.ts:421

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### clearGPUCache()

```ts
clearGPUCache(fileId): void;
```

Defined in: services/TileService.ts:399

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### clearQueueForChannelMap()

```ts
clearQueueForChannelMap(
   pendingRequests, 
   fileId, 
   currentChannelRange, 
   currentTileRange, 
   previousTileRange
): void;
```

Defined in: services/TileService.ts:446

#### Parameters

##### pendingRequests

`Map`\<`string`, `Map`\<`number`, `boolean`>>

##### fileId

`number`

##### currentChannelRange

###### max

`number`

###### min

`number`

##### currentTileRange

`number`\[]

##### previousTileRange

`number`\[]

#### Returns

`void`

***

### clearRequestQueue()

```ts
clearRequestQueue(fileId?): void;
```

Defined in: services/TileService.ts:429

#### Parameters

##### fileId?

`number`

#### Returns

`void`

***

### decompressPreviewRasterData()

```ts
decompressPreviewRasterData(previewData): void;
```

Defined in: services/TileService.ts:104

#### Parameters

##### previewData

`PvPreviewData`

#### Returns

`void`

***

### getTile()

```ts
getTile(
   tileCoordinateEncoded, 
   fileId, 
   channel, 
   peek?
): any;
```

Defined in: services/TileService.ts:218

#### Parameters

##### tileCoordinateEncoded

`number`

##### fileId

`number`

##### channel

`number`

##### peek?

`boolean` = `false`

#### Returns

`any`

***

### getTileTextureParameters()

```ts
getTileTextureParameters(tile): object;
```

Defined in: services/TileService.ts:507

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/5.1.0/api/services/interfaces/RasterTile.md)

#### Returns

`object`

##### offset

```ts
offset: object;
```

###### offset.x

```ts
x: number = xOffset;
```

###### offset.y

```ts
y: number = yOffset;
```

##### texture

```ts
texture: WebGLTexture;
```

***

### groupChannels()

```ts
groupChannels(channelToTilesArray): object[];
```

Defined in: services/TileService.ts:305

#### Parameters

##### channelToTilesArray

`object`\[]

#### Returns

`object`\[]

***

### handleFileClosed()

```ts
handleFileClosed(fileId): void;
```

Defined in: services/TileService.ts:473

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### requestChannelMapTiles()

```ts
requestChannelMapTiles(
   tiles, 
   frame, 
   focusPoint, 
   compressionQuality, 
   fullChannelRange, 
   polarizationChanged?
): void;
```

Defined in: services/TileService.ts:326

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)\[]

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### compressionQuality

`number`

##### fullChannelRange

###### max

`number`

###### min

`number`

##### polarizationChanged?

`boolean` = `false`

#### Returns

`void`

***

### requestTiles()

```ts
requestTiles(
   tiles, 
   fileId, 
   channel, 
   stokes, 
   focusPoint, 
   compressionQuality, 
   channelsChanged?
): void;
```

Defined in: services/TileService.ts:270

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)\[]

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### compressionQuality

`number`

##### channelsChanged?

`boolean` = `false`

#### Returns

`void`

***

### setAnimationEnabled()

```ts
setAnimationEnabled(val): void;
```

Defined in: services/TileService.ts:128

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setCache()

```ts
setCache(lruCapacityGPU, lruCapacitySystem): void;
```

Defined in: services/TileService.ts:132

#### Parameters

##### lruCapacityGPU

`number`

##### lruCapacitySystem

`number`

#### Returns

`void`

***

### setWorkerReady()

```ts
setWorkerReady(index): void;
```

Defined in: services/TileService.ts:97

#### Parameters

##### index

`number`

#### Returns

`void`

***

### updateChannelMapActiveChannel()

```ts
updateChannelMapActiveChannel(
   fileId, 
   channel, 
   stokes
): void;
```

Defined in: services/TileService.ts:386

#### Parameters

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

#### Returns

`void`

***

### updateHiddenFileChannels()

```ts
updateHiddenFileChannels(
   fileId, 
   channel, 
   stokes
): void;
```

Defined in: services/TileService.ts:391

#### Parameters

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

#### Returns

`void`

***

### updateRemainingTileCount()

```ts
updateRemainingTileCount(): void;
```

Defined in: services/TileService.ts:520

#### Returns

`void`

***

### uploadTileToGPU()

```ts
uploadTileToGPU(tile): void;
```

Defined in: services/TileService.ts:500

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/5.1.0/api/services/interfaces/RasterTile.md)

#### Returns

`void`
