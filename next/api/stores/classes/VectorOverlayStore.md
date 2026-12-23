> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayStore

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L13)

## Constructors

### Constructor

```ts
new VectorOverlayStore(frame): VectorOverlayStore;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L22)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`VectorOverlayStore`

## Properties

### intensityMax

```ts
intensityMax: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L17)

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L16)

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L14)

***

### tiles

```ts
tiles: VectorOverlayTile[] = [];
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L15)

## Accessors

### intensityRange

#### Get Signature

```ts
get intensityRange(): object;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L36)

The intensity range that maps intensities to line lengths. A limit that the user set wins. A limit
that the user left empty follows the streamed data, so it changes when new data arrives.

##### Returns

`object`

###### max

```ts
max: number | undefined;
```

###### min

```ts
min: number | undefined;
```

***

### isComplete

#### Get Signature

```ts
get isComplete(): boolean;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L28)

##### Returns

`boolean`

## Methods

### addData()

```ts
addData(
   intensityTiles, 
   angleTiles, 
   progress
): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L63)

#### Parameters

##### intensityTiles

`$Properties`\[]

##### angleTiles

`$Properties`\[]

##### progress

`number`

#### Returns

`void`

***

### clearData()

```ts
clearData(): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L44)

#### Returns

`void`

***

### setData()

```ts
setData(
   intensityTiles, 
   angleTiles, 
   progress
): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L58)

#### Parameters

##### intensityTiles

`$Properties`\[]

##### angleTiles

`$Properties`\[]

##### progress

`number`

#### Returns

`void`
