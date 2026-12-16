> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ContourStore

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:7](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L7)

## Constructors

### Constructor

```ts
new ContourStore(): ContourStore;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L34)

#### Returns

`ContourStore`

## Properties

### chunkCount

```ts
chunkCount: number = 0;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L11)

***

### numGeneratedVertices

```ts
numGeneratedVertices: number[] = [];
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L9)

***

### progress

```ts
progress: number = 0;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:8](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L8)

***

### vertexCount

```ts
vertexCount: number = 0;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L10)

## Accessors

### hasValidData

#### Get Signature

```ts
get hasValidData(): boolean;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L22)

##### Returns

`boolean`

***

### isComplete

#### Get Signature

```ts
get isComplete(): boolean;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L30)

##### Returns

`boolean`

## Methods

### addContourData()

```ts
addContourData(
   indexOffsets, 
   sourceVertices, 
   progress
): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L49)

#### Parameters

##### indexOffsets

`Int32Array`

##### sourceVertices

`Float32Array`

##### progress

`number`

#### Returns

`void`

***

### bindBuffer()

```ts
bindBuffer(index): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L116)

#### Parameters

##### index

`number`

#### Returns

`void`

***

### clearData()

```ts
clearData(): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:100](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L100)

#### Returns

`void`

***

### setContourData()

```ts
setContourData(
   indexOffsets, 
   vertexData, 
   progress
): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L39)

#### Parameters

##### indexOffsets

`Int32Array`

##### vertexData

`Float32Array`

##### progress

`number`

#### Returns

`void`

***

### setProgress()

```ts
setProgress(progress): void;
```

Defined in: [src/stores/Frame/ContourStore/ContourStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Frame/ContourStore/ContourStore.ts#L45)

#### Parameters

##### progress

`number`

#### Returns

`void`
