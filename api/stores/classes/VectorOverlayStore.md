> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: VectorOverlayStore

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:13

## Constructors

### Constructor

```ts
new VectorOverlayStore(frame): VectorOverlayStore;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:22

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

`VectorOverlayStore`

## Properties

### intensityMax

```ts
intensityMax: number | undefined = undefined;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:17

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:16

***

### progress

```ts
progress: number;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:14

***

### tiles

```ts
tiles: VectorOverlayTile[] = [];
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:15

## Accessors

### isComplete

#### Get Signature

```ts
get isComplete(): boolean;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:28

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:51

#### Parameters

##### intensityTiles

`ITileData`\[]

##### angleTiles

`ITileData`\[]

##### progress

`number`

#### Returns

`void`

***

### clearData()

```ts
clearData(): void;
```

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:32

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

Defined in: stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:46

#### Parameters

##### intensityTiles

`ITileData`\[]

##### angleTiles

`ITileData`\[]

##### progress

`number`

#### Returns

`void`
