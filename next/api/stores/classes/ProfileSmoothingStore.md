> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileSmoothingStore

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L37)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`ProfileSmoothingConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ProfileSmoothingConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`ProfileSmoothingConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ProfileSmoothingConfig.md)>>

## Constructors

### Constructor

```ts
new ProfileSmoothingStore(): ProfileSmoothingStore;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L54)

#### Returns

`ProfileSmoothingStore`

## Properties

### binWidth

```ts
binWidth: number = 2;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L49)

***

### boxcarSize

```ts
boxcarSize: number = 2;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L45)

***

### colorMap

```ts
colorMap: Map<string, string>;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L52)

***

### decimationWidth

```ts
decimationWidth: number = 3;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L48)

***

### gaussianSigma

```ts
gaussianSigma: number = 1.0;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L46)

***

### hanningSize

```ts
hanningSize: number = 3;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L47)

***

### isOverlayOn

```ts
isOverlayOn: boolean = false;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L44)

***

### lineColor

```ts
lineColor: string = "auto-rose";
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L39)

***

### lineType

```ts
lineType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L41)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L42)

***

### pointRadius

```ts
pointRadius: number = 1;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L43)

***

### savitzkyGolayOrder

```ts
savitzkyGolayOrder: number = 0;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L51)

***

### savitzkyGolaySize

```ts
savitzkyGolaySize: number = 5;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L50)

***

### selectedLine

```ts
selectedLine: string = "";
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L40)

***

### type

```ts
type: SmoothingType = SmoothingType.NONE;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L38)

## Accessors

### comments

#### Get Signature

```ts
get comments(): string[];
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L216)

##### Returns

`string`\[]

***

### exportData

#### Get Signature

```ts
get exportData(): Map<string, string>;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:196](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L196)

##### Returns

`Map`\<`string`, `string`>

***

### gaussianAlpha

#### Get Signature

```ts
get gaussianAlpha(): number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L228)

##### Returns

`number`

***

### gaussianKernel

#### Get Signature

```ts
get gaussianKernel(): number;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L223)

The odd number of channels in the window, which covers 4 sigma on each side. A narrower window smooths less than sigma.

##### Returns

`number`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L141)

Applies each setting from a layout that the smoothing controls accept. Keeps the current value of every other setting.

#### Parameters

##### config

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`ProfileSmoothingConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ProfileSmoothingConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L340)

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

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L323)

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

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L252)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L106)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L90)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L118)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L102)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L94)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L98)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L86)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L62)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L70)

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L74)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L80)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L114)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L110)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L66)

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

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L58)

#### Parameters

##### val

[`SmoothingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SmoothingType.md)

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): ProfileSmoothingConfig;
```

Defined in: [src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/ProfileSmoothingStore/ProfileSmoothingStore.ts#L122)

#### Returns

[`ProfileSmoothingConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ProfileSmoothingConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)
