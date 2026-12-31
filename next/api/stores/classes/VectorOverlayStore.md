> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: VectorOverlayStore

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L13)

## Constructors

### Constructor

```ts
new VectorOverlayStore(frame): VectorOverlayStore;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L26)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L17)

***

### intensityMin

```ts
intensityMin: number | undefined = undefined;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L16)

***

### isAwaitingData

```ts
isAwaitingData: boolean = false;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L20)

Whether the overlay was asked for, and none of its data has come yet. `progress` is then that of the overlay before, if any.

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L14)

***

### tiles

```ts
tiles: VectorOverlayTile[] = [];
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L15)

## Accessors

### intensityRange

#### Get Signature

```ts
get intensityRange(): object;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L73)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L32)

##### Returns

`boolean`

***

### isLoading

#### Get Signature

```ts
get isLoading(): boolean;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L37)

Whether data of the overlay is still to come.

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:100](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L100)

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L81)

#### Returns

`void`

***

### clearRequest()

```ts
clearRequest(): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L57)

Forgets the request, when the overlay is cleared.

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

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L95)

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

### setDataReceived()

```ts
setDataReceived(__namedParameters): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L63)

Marks that data of the overlay came. The backend answers a cleared overlay with empty data without sources, which can come after a new request.

#### Parameters

##### \_\_namedParameters

`$Properties`

#### Returns

`void`

***

### setRequested()

```ts
setRequested(parameters): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L42)

Marks the overlay as asked for. The backend can send no data for a request that is the same as the one it has.

#### Parameters

##### parameters

`$Properties`

#### Returns

`void`

***

### stopLoading()

```ts
stopLoading(): void;
```

Defined in: [src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/Frame/VectorOverlayStore/VectorOverlayStore.ts#L51)

Stops waiting for data that the backend cannot send. Data that comes later still counts.

#### Returns

`void`
