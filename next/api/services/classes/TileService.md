> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileService

Defined in: [src/services/TileService.ts:62](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L62)

## Properties

### remainingTiles

```ts
remainingTiles: number = 0;
```

Defined in: [src/services/TileService.ts:94](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L94)

***

### tileStream

```ts
readonly tileStream: Subject<TileStreamDetails>;
```

Defined in: [src/services/TileService.ts:78](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L78)

***

### workersReady

```ts
workersReady: boolean[] | undefined;
```

Defined in: [src/services/TileService.ts:95](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L95)

## Accessors

### isZfpReady

#### Get Signature

```ts
get isZfpReady(): boolean | undefined;
```

Defined in: [src/services/TileService.ts:97](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L97)

##### Returns

`boolean` | `undefined`

***

### Instance

#### Get Signature

```ts
get static Instance(): TileService;
```

Defined in: [src/services/TileService.ts:65](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L65)

##### Returns

`TileService`

## Methods

### clearCompressedCache()

```ts
clearCompressedCache(fileId): void;
```

Defined in: [src/services/TileService.ts:432](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L432)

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

Defined in: [src/services/TileService.ts:410](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L410)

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

Defined in: [src/services/TileService.ts:456](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L456)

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

Defined in: [src/services/TileService.ts:440](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L440)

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

Defined in: [src/services/TileService.ts:108](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L108)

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

Defined in: [src/services/TileService.ts:221](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L221)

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

Defined in: [src/services/TileService.ts:517](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L517)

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

Defined in: [src/services/TileService.ts:308](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L308)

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

Defined in: [src/services/TileService.ts:483](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L483)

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

Defined in: [src/services/TileService.ts:329](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L329)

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

Defined in: [src/services/TileService.ts:273](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L273)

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

Defined in: [src/services/TileService.ts:132](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L132)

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

Defined in: [src/services/TileService.ts:136](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L136)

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

Defined in: [src/services/TileService.ts:101](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L101)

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

Defined in: [src/services/TileService.ts:397](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L397)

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

Defined in: [src/services/TileService.ts:402](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L402)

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

Defined in: [src/services/TileService.ts:530](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L530)

#### Returns

`void`

***

### uploadTileToGPU()

```ts
uploadTileToGPU(tile): void;
```

Defined in: [src/services/TileService.ts:510](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/services/TileService.ts#L510)

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/next/api/services/interfaces/RasterTile.md)

#### Returns

`void`
