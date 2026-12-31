> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileService

Defined in: [src/services/TileService.ts:62](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L62)

## Properties

### remainingTiles

```ts
remainingTiles: number = 0;
```

Defined in: [src/services/TileService.ts:94](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L94)

***

### tileStream

```ts
readonly tileStream: Subject<TileStreamDetails>;
```

Defined in: [src/services/TileService.ts:78](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L78)

***

### workersReady

```ts
workersReady: boolean[] | undefined;
```

Defined in: [src/services/TileService.ts:95](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L95)

## Accessors

### isZfpReady

#### Get Signature

```ts
get isZfpReady(): boolean | undefined;
```

Defined in: [src/services/TileService.ts:97](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L97)

##### Returns

`boolean` | `undefined`

***

### Instance

#### Get Signature

```ts
get static Instance(): TileService;
```

Defined in: [src/services/TileService.ts:65](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L65)

##### Returns

`TileService`

## Methods

### clearCompressedCache()

```ts
clearCompressedCache(fileId): void;
```

Defined in: [src/services/TileService.ts:436](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L436)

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

Defined in: [src/services/TileService.ts:414](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L414)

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

Defined in: [src/services/TileService.ts:460](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L460)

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

Defined in: [src/services/TileService.ts:444](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L444)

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

Defined in: [src/services/TileService.ts:108](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L108)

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

Defined in: [src/services/TileService.ts:221](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L221)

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

Defined in: [src/services/TileService.ts:521](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L521)

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/next/api/services/interfaces/RasterTile.md)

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

Defined in: [src/services/TileService.ts:312](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L312)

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

Defined in: [src/services/TileService.ts:487](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L487)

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

Defined in: [src/services/TileService.ts:333](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L333)

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[]

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/services/TileService.ts:273](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L273)

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[]

##### fileId

`number`

##### channel

`number`

##### stokes

`number`

##### focusPoint

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/services/TileService.ts:132](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L132)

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

Defined in: [src/services/TileService.ts:136](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L136)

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

Defined in: [src/services/TileService.ts:101](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L101)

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

Defined in: [src/services/TileService.ts:401](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L401)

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

Defined in: [src/services/TileService.ts:406](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L406)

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

Defined in: [src/services/TileService.ts:534](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L534)

#### Returns

`void`

***

### uploadTileToGPU()

```ts
uploadTileToGPU(tile): void;
```

Defined in: [src/services/TileService.ts:514](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/services/TileService.ts#L514)

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/next/api/services/interfaces/RasterTile.md)

#### Returns

`void`
