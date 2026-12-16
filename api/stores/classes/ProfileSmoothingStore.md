> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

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
binWidth: number = 2;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:19

***

### boxcarSize

```ts
boxcarSize: number = 2;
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
decimationWidth: number = 3;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:18

***

### gaussianSigma

```ts
gaussianSigma: number = 1.0;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:16

***

### hanningSize

```ts
hanningSize: number = 3;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:17

***

### isOverlayOn

```ts
isOverlayOn: boolean = false;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:14

***

### lineColor

```ts
lineColor: string = "auto-rose";
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:9

***

### lineType

```ts
lineType: PlotType = PlotType.STEPS;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:11

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:12

***

### pointRadius

```ts
pointRadius: number = 1;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:13

***

### savitzkyGolayOrder

```ts
savitzkyGolayOrder: number = 0;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:21

***

### savitzkyGolaySize

```ts
savitzkyGolaySize: number = 5;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:20

***

### selectedLine

```ts
selectedLine: string = "";
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:10

***

### type

```ts
type: SmoothingType = SmoothingType.NONE;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:8

## Accessors

### comments

#### Get Signature

```ts
get comments(): string[];
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:112

##### Returns

`string`\[]

***

### exportData

#### Get Signature

```ts
get exportData(): Map<string, string>;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:92

##### Returns

`Map`\<`string`, `string`>

***

### gaussianAlpha

#### Get Signature

```ts
get gaussianAlpha(): number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:130

##### Returns

`number`

***

### gaussianKernel

#### Get Signature

```ts
get gaussianKernel(): number;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:118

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:245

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

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:228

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

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:159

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
y: 
  | Float32Array<ArrayBufferLike>
  | Float64Array<ArrayBufferLike>
  | undefined;
```

***

### setBinWidth()

```ts
setBinWidth(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:76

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:60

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:88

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:72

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:64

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:68

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setIsOverlayOn()

```ts
setIsOverlayOn(isOverlayOn): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:56

#### Parameters

##### isOverlayOn

`boolean`

#### Returns

`void`

***

### setLineColor()

```ts
setLineColor(color): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:32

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:40

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:44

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:50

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:84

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:80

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:36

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

Defined in: stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:28

#### Parameters

##### val

[`SmoothingType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SmoothingType.md)

#### Returns

`void`
