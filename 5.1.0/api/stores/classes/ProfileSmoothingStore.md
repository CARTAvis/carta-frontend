> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ProfileSmoothingStore

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:7

## Constructors

### Constructor

```ts
new ProfileSmoothingStore(): ProfileSmoothingStore;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:24

#### Returns

`ProfileSmoothingStore`

## Properties

### binWidth

```ts
binWidth: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:19

***

### boxcarSize

```ts
boxcarSize: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:15

***

### colorMap

```ts
colorMap: Map<string, string>;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:22

***

### decimationWidth

```ts
decimationWidth: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:18

***

### gaussianSigma

```ts
gaussianSigma: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:16

***

### hanningSize

```ts
hanningSize: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:17

***

### isOverlayOn

```ts
isOverlayOn: boolean;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:14

***

### lineColor

```ts
lineColor: string;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:9

***

### lineType

```ts
lineType: PlotType;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:11

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:12

***

### pointRadius

```ts
pointRadius: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:13

***

### savitzkyGolayOrder

```ts
savitzkyGolayOrder: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:21

***

### savitzkyGolaySize

```ts
savitzkyGolaySize: number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:20

***

### selectedLine

```ts
selectedLine: string;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:10

***

### type

```ts
type: SmoothingType;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:8

## Accessors

### comments

#### Get Signature

```ts
get comments(): string[];
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:126

##### Returns

`string`\[]

***

### exportData

#### Get Signature

```ts
get exportData(): Map<string, string>;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:106

##### Returns

`Map`\<`string`, `string`>

***

### gaussianAlpha

#### Get Signature

```ts
get gaussianAlpha(): number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:144

##### Returns

`number`

***

### gaussianKernel

#### Get Signature

```ts
get gaussianKernel(): number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:132

##### Returns

`number`

## Methods

### getDecimatedPoint2DArray()

```ts
getDecimatedPoint2DArray(
   x, 
   y, 
   decimationWidth, 
   xMinIndex?, 
   xMaxIndex?
): Point2D[];
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:259

#### Parameters

##### x

`number`\[]

##### y

`Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>

##### decimationWidth

`number`

##### xMinIndex?

`number`

##### xMaxIndex?

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### getSmoothingPoint2DArray()

```ts
getSmoothingPoint2DArray(
   x, 
   y, 
   xMinIndex?, 
   xMaxIndex?
): Point2D[];
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:242

#### Parameters

##### x

`number`\[]

##### y

`Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>

##### xMinIndex?

`number`

##### xMaxIndex?

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### getSmoothingValues()

```ts
getSmoothingValues(
   x, 
   y, 
   xMinIndex?, 
   xMaxIndex?
): object;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:173

#### Parameters

##### x

`number`\[]

##### y

`Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>

##### xMinIndex?

`number`

##### xMaxIndex?

`number`

#### Returns

`object`

##### x

```ts
x: number[];
```

##### y

```ts
y: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

***

### setBinWidth()

```ts
setBinWidth(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:90

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setBoxcarSize()

```ts
setBoxcarSize(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:74

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setColorMap()

```ts
setColorMap(key, color): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:102

#### Parameters

##### key

`string`

##### color

`string`

#### Returns

`void`

***

### setDecimationWidth()

```ts
setDecimationWidth(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:86

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setGaussianSigma()

```ts
setGaussianSigma(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:78

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setHanningSize()

```ts
setHanningSize(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:82

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setIsOverlayOn()

```ts
setIsOverlayOn(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:70

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setLineColor()

```ts
setLineColor(color): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:46

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setLineType()

```ts
setLineType(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:54

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:58

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setPointRadius()

```ts
setPointRadius(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:64

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSavitzkyGolayOrder()

```ts
setSavitzkyGolayOrder(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:98

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSavitzkyGolaySize()

```ts
setSavitzkyGolaySize(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:94

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSelectedLine()

```ts
setSelectedLine(key): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:50

#### Parameters

##### key

`string`

#### Returns

`void`

***

### setType()

```ts
setType(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:42

#### Parameters

##### val

[`SmoothingType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/SmoothingType.md)

#### Returns

`void`
