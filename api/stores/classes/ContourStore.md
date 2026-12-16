> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ContourStore

Defined in: stores/Frame/ContourStore/ContourStore.ts:7

## Constructors

### Constructor

```ts
new ContourStore(): ContourStore;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:34

#### Returns

`ContourStore`

## Properties

### chunkCount

```ts
chunkCount: number = 0;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:11

***

### numGeneratedVertices

```ts
numGeneratedVertices: number[] = [];
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:9

***

### progress

```ts
progress: number = 0;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:8

***

### vertexCount

```ts
vertexCount: number = 0;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:10

## Accessors

### hasValidData

#### Get Signature

```ts
get hasValidData(): boolean;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:22

##### Returns

`boolean`

***

### isComplete

#### Get Signature

```ts
get isComplete(): boolean;
```

Defined in: stores/Frame/ContourStore/ContourStore.ts:30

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

Defined in: stores/Frame/ContourStore/ContourStore.ts:49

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

Defined in: stores/Frame/ContourStore/ContourStore.ts:116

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

Defined in: stores/Frame/ContourStore/ContourStore.ts:100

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

Defined in: stores/Frame/ContourStore/ContourStore.ts:39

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

Defined in: stores/Frame/ContourStore/ContourStore.ts:45

#### Parameters

##### progress

`number`

#### Returns

`void`
