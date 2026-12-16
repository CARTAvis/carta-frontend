> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: TileService

Defined in: services/TileService.ts:58

## Properties

### remainingTiles

```ts
remainingTiles: number = 0;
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
workersReady: boolean[] | undefined;
```

Defined in: services/TileService.ts:91

## Accessors

### isZfpReady

#### Get Signature

```ts
get isZfpReady(): boolean | undefined;
```

Defined in: services/TileService.ts:93

##### Returns

`boolean` | `undefined`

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

Defined in: services/TileService.ts:428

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

Defined in: services/TileService.ts:406

#### Parameters

##### fileId

`number` | `null` | `undefined`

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

Defined in: services/TileService.ts:453

#### Parameters

##### pendingRequests

`Map`\<`string` | `undefined`, `Map`\<`number`, `boolean`>>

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

Defined in: services/TileService.ts:436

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
   shouldPeek?
): any;
```

Defined in: services/TileService.ts:217

#### Parameters

##### tileCoordinateEncoded

`number`

##### fileId

`number`

##### channel

`number`

##### shouldPeek?

`boolean` = `false`

#### Returns

`any`

***

### getTileTextureParameters()

```ts
getTileTextureParameters(tile): object;
```

Defined in: services/TileService.ts:514

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/api/services/interfaces/RasterTile.md)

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
texture: WebGLTexture | null;
```

***

### groupChannels()

```ts
groupChannels(channelToTilesArray): object[];
```

Defined in: services/TileService.ts:304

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

Defined in: services/TileService.ts:480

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
   isPolarizationChanged?
): void;
```

Defined in: services/TileService.ts:325

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)\[]

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### compressionQuality

`number`

##### fullChannelRange

###### max

`number`

###### min

`number`

##### isPolarizationChanged?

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
   areChannelsChanged?
): void;
```

Defined in: services/TileService.ts:269

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)\[]

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### compressionQuality

`number`

##### areChannelsChanged?

`boolean` = `false`

#### Returns

`void`

***

### setAnimationEnabled()

```ts
setAnimationEnabled(isEnabled): void;
```

Defined in: services/TileService.ts:128

#### Parameters

##### isEnabled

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

Defined in: services/TileService.ts:393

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

Defined in: services/TileService.ts:398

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

Defined in: services/TileService.ts:527

#### Returns

`void`

***

### uploadTileToGPU()

```ts
uploadTileToGPU(tile): void;
```

Defined in: services/TileService.ts:507

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/api/services/interfaces/RasterTile.md)

#### Returns

`void`
