> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayStore

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L13)

## Constructors

### Constructor

```ts
new VectorOverlayStore(frame): VectorOverlayStore;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L22)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L17)

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L16)

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L14)

***

### tiles

```ts
tiles: VectorOverlayTile[] = [];
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L15)

## Accessors

### isComplete

#### Get Signature

```ts
get isComplete(): boolean;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L28)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L51)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L32)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L46)

#### Parameters

##### intensityTiles

`$Properties`\[]

##### angleTiles

`$Properties`\[]

##### progress

`number`

#### Returns

`void`
