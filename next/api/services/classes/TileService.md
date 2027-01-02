> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: TileService

Defined in: [src/services/TileService.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L72)

## Properties

### remainingTiles

```ts
remainingTiles: number = 0;
```

Defined in: [src/services/TileService.ts:113](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L113)

***

### tileStream

```ts
readonly tileStream: Subject<TileStreamDetails>;
```

Defined in: [src/services/TileService.ts:88](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L88)

***

### workersReady

```ts
workersReady: boolean[] | undefined;
```

Defined in: [src/services/TileService.ts:114](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L114)

## Accessors

### isZfpReady

#### Get Signature

```ts
get isZfpReady(): boolean | undefined;
```

Defined in: [src/services/TileService.ts:116](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L116)

##### Returns

`boolean` | `undefined`

***

### Instance

#### Get Signature

```ts
get static Instance(): TileService;
```

Defined in: [src/services/TileService.ts:75](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L75)

##### Returns

`TileService`

## Methods

### clearCompressedCache()

```ts
clearCompressedCache(fileId): void;
```

Defined in: [src/services/TileService.ts:474](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L474)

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

Defined in: [src/services/TileService.ts:452](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L452)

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

Defined in: [src/services/TileService.ts:498](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L498)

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

Defined in: [src/services/TileService.ts:482](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L482)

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

Defined in: [src/services/TileService.ts:127](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L127)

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

Defined in: [src/services/TileService.ts:244](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L244)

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

Defined in: [src/services/TileService.ts:560](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L560)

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

Defined in: [src/services/TileService.ts:338](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L338)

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

Defined in: [src/services/TileService.ts:525](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L525)

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### readTiles()

```ts
readTiles(
   tiles, 
   fileId, 
   channel, 
   stokes, 
   compressionQuality
): Promise<TilePixels[]>;
```

Defined in: [src/services/TileService.ts:750](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L750)

Reads the pixels of tiles, without changing what is on screen. Requests the tiles that are not in the cache of
compressed tiles, and waits for them. Blank pixels are -FLT_MAX.

#### Parameters

##### tiles

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[]

##### fileId

`number`

##### channel

`number`

the channel that the image shows. The backend only sends tiles of that channel.

##### stokes

`number`

##### compressionQuality

`number`

#### Returns

`Promise`\<[`TilePixels`](https://cartavis.org/carta-frontend/next/api/services/interfaces/TilePixels.md)\[]>

#### Throws

an error when the image changes to another channel or polarization, an animation starts, or the image is
closed before all tiles have arrived.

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

Defined in: [src/services/TileService.ts:359](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L359)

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

Defined in: [src/services/TileService.ts:296](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L296)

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

Defined in: [src/services/TileService.ts:151](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L151)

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

Defined in: [src/services/TileService.ts:155](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L155)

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

Defined in: [src/services/TileService.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L120)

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

Defined in: [src/services/TileService.ts:427](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L427)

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

Defined in: [src/services/TileService.ts:432](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L432)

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

Defined in: [src/services/TileService.ts:573](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L573)

#### Returns

`void`

***

### uploadTileToGPU()

```ts
uploadTileToGPU(tile): void;
```

Defined in: [src/services/TileService.ts:553](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/TileService.ts#L553)

#### Parameters

##### tile

[`RasterTile`](https://cartavis.org/carta-frontend/next/api/services/interfaces/RasterTile.md)

#### Returns

`void`
