> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ProfileFittingStore

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:20

## Constructors

### Constructor

```ts
new ProfileFittingStore(widgetStore): ProfileFittingStore;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:373

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)

#### Returns

`ProfileFittingStore`

## Properties

### components

```ts
components: ProfileFittingIndividualStore[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:22

***

### continuum

```ts
continuum: FittingContinuum;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:23

***

### detectedComponentN

```ts
detectedComponentN: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:42

***

### enableResidual

```ts
enableResidual: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:43

***

### function

```ts
function: FittingFunction;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:21

***

### hasAutoDetectResult

```ts
hasAutoDetectResult: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:41

***

### hasResult

```ts
hasResult: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:33

***

### isAutoDetectWithCont

```ts
isAutoDetectWithCont: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:39

***

### isAutoDetectWithFitting

```ts
isAutoDetectWithFitting: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:40

***

### isCursorSelectingComponent

```ts
isCursorSelectingComponent: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:38

***

### isCursorSelectingSlope

```ts
isCursorSelectingSlope: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:37

***

### isCursorSelectingYIntercept

```ts
isCursorSelectingYIntercept: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:36

***

### lockedSlope

```ts
lockedSlope: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:27

***

### lockedYIntercept

```ts
lockedYIntercept: boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:26

***

### originData

```ts
originData: object;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:44

#### x

```ts
x: number[];
```

#### y

```ts
y: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

***

### resultLog

```ts
resultLog: string;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:34

***

### resultResidual

```ts
resultResidual: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:35

***

### resultSlope

```ts
resultSlope: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:29

***

### resultSlopeError

```ts
resultSlopeError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:31

***

### resultYIntercept

```ts
resultYIntercept: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:28

***

### resultYInterceptError

```ts
resultYInterceptError: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:30

***

### selectedIndex

```ts
selectedIndex: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:32

***

### slope

```ts
slope: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:25

***

### yIntercept

```ts
yIntercept: number;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:24

## Accessors

### autoDetectResultText

#### Get Signature

```ts
get autoDetectResultText(): string;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:211

##### Returns

`string`

***

### baseLinePoint2DArray

#### Get Signature

```ts
get baseLinePoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:219

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### componentPlottingBoxes

#### Get Signature

```ts
get componentPlottingBoxes(): LinePlotInsideBoxMarker[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:102

##### Returns

[`LinePlotInsideBoxMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)\[]

***

### componentResultNumber

#### Get Signature

```ts
get componentResultNumber(): LinePlotInsideTextMarker[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:128

##### Returns

[`LinePlotInsideTextMarker`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LinePlotInsideTextMarker.md)\[]

***

### fittingData

#### Get Signature

```ts
get fittingData(): object;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:86

##### Returns

`object`

###### x

```ts
x: number[];
```

###### y

```ts
y: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

***

### individualModelPoint2DArrays

#### Get Signature

```ts
get individualModelPoint2DArrays(): Point2D[][];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:257

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]\[]

***

### modelPoint2DArray

#### Get Signature

```ts
get modelPoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:237

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### readyToFit

#### Get Signature

```ts
get readyToFit(): boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:184

##### Returns

`boolean`

***

### residualPoint2DArray

#### Get Signature

```ts
get residualPoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:275

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### resultString

#### Get Signature

```ts
get resultString(): string;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:147

##### Returns

`string`

***

### selectedComponent

#### Get Signature

```ts
get selectedComponent(): ProfileFittingIndividualStore;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:79

##### Returns

[`ProfileFittingIndividualStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/ProfileFittingIndividualStore.md)

## Methods

### autoDetect()

```ts
autoDetect(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:287

#### Returns

`void`

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:61

#### Returns

`void`

***

### fitData()

```ts
fitData(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:308

#### Returns

`void`

***

### setComponentByCursor()

```ts
setComponentByCursor(
   xMin, 
   xMax, 
   yMin, 
   yMax
): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:68

#### Parameters

##### xMin

`number`

##### xMax

`number`

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### setComponents()

```ts
setComponents(length, reset?): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:48

#### Parameters

##### length

`number`

##### reset?

`boolean`

#### Returns

`void`

***

### setContinuum()

```ts
setContinuum(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:391

#### Parameters

##### val

[`FittingContinuum`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FittingContinuum.md)

#### Returns

`void`

***

### setDetectedComponentN()

```ts
setDetectedComponentN(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:467

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setEnableResidual()

```ts
setEnableResidual(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:471

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setFunction()

```ts
setFunction(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:387

#### Parameters

##### val

[`FittingFunction`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FittingFunction.md)

#### Returns

`void`

***

### setHasAutoDetectResult()

```ts
setHasAutoDetectResult(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:463

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setHasResult()

```ts
setHasResult(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:431

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsAutoDetectWithCont()

```ts
setIsAutoDetectWithCont(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:455

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsAutoDetectWithFitting()

```ts
setIsAutoDetectWithFitting(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:459

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingComponentOn()

```ts
setIsCursorSelectingComponentOn(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:451

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingSlope()

```ts
setIsCursorSelectingSlope(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:447

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingYIntercept()

```ts
setIsCursorSelectingYIntercept(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:443

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setLockedSlope()

```ts
setLockedSlope(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:407

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setLockedYIntercept()

```ts
setLockedYIntercept(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:403

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setOriginData()

```ts
setOriginData(x, y): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:475

#### Parameters

##### x

`number`\[]

##### y

`Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>

#### Returns

`void`

***

### setResultLog()

```ts
setResultLog(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:435

#### Parameters

##### val

`string`

#### Returns

`void`

***

### setResultResidual()

```ts
setResultResidual(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:439

#### Parameters

##### val

`Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>

#### Returns

`void`

***

### setResultSlope()

```ts
setResultSlope(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:415

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultSlopeError()

```ts
setResultSlopeError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:423

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultYIntercept()

```ts
setResultYIntercept(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:411

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setResultYInterceptError()

```ts
setResultYInterceptError(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:419

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSelectedIndex()

```ts
setSelectedIndex(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:427

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSlope()

```ts
setSlope(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:399

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setYIntercept()

```ts
setYIntercept(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:395

#### Parameters

##### val

`number`

#### Returns

`void`
