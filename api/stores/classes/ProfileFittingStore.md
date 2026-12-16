> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ProfileFittingStore

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:10

## Constructors

### Constructor

```ts
new ProfileFittingStore(widgetStore): ProfileFittingStore;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:363

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)

#### Returns

`ProfileFittingStore`

## Properties

### components

```ts
components: ProfileFittingIndividualStore[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:12

***

### continuum

```ts
continuum: FittingContinuum = FittingContinuum.NONE;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:13

***

### detectedComponentN

```ts
detectedComponentN: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:32

***

### function

```ts
function: FittingFunction = FittingFunction.GAUSSIAN;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:11

***

### hasAutoDetectResult

```ts
hasAutoDetectResult: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:31

***

### hasResult

```ts
hasResult: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:23

***

### isAutoDetectWithCont

```ts
isAutoDetectWithCont: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:29

***

### isAutoDetectWithFitting

```ts
isAutoDetectWithFitting: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:30

***

### isCursorSelectingComponent

```ts
isCursorSelectingComponent: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:28

***

### isCursorSelectingSlope

```ts
isCursorSelectingSlope: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:27

***

### isCursorSelectingYIntercept

```ts
isCursorSelectingYIntercept: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:26

***

### isLockedSlope

```ts
isLockedSlope: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:17

***

### isLockedYIntercept

```ts
isLockedYIntercept: boolean = false;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:16

***

### isResidualEnabled

```ts
isResidualEnabled: boolean = true;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:33

***

### originData

```ts
originData: object;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:34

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
resultLog: string = "";
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:24

***

### resultResidual

```ts
resultResidual: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:25

***

### resultSlope

```ts
resultSlope: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:19

***

### resultSlopeError

```ts
resultSlopeError: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:21

***

### resultYIntercept

```ts
resultYIntercept: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:18

***

### resultYInterceptError

```ts
resultYInterceptError: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:20

***

### selectedIndex

```ts
selectedIndex: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:22

***

### slope

```ts
slope: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:15

***

### yIntercept

```ts
yIntercept: number = 0;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:14

## Accessors

### autoDetectResultText

#### Get Signature

```ts
get autoDetectResultText(): string;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:201

##### Returns

`string`

***

### baseLinePoint2DArray

#### Get Signature

```ts
get baseLinePoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:209

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

***

### componentPlottingBoxes

#### Get Signature

```ts
get componentPlottingBoxes(): LinePlotInsideBoxMarker[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:92

##### Returns

[`LinePlotInsideBoxMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)\[]

***

### componentResultNumber

#### Get Signature

```ts
get componentResultNumber(): LinePlotInsideTextMarker[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:118

##### Returns

[`LinePlotInsideTextMarker`](https://cartavis.org/carta-frontend/api/components/Shared/interfaces/LinePlotInsideTextMarker.md)\[]

***

### fittingData

#### Get Signature

```ts
get fittingData(): 
  | {
  x: number[];
  y: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
}
  | null;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:76

##### Returns

\| \{
`x`: `number`\[];
`y`: `Float32Array`\<`ArrayBufferLike`> | `Float64Array`\<`ArrayBufferLike`>;
}
\| `null`

***

### individualModelPoint2DArrays

#### Get Signature

```ts
get individualModelPoint2DArrays(): Point2D[][];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:247

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]\[]

***

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:174

##### Returns

`boolean`

***

### modelPoint2DArray

#### Get Signature

```ts
get modelPoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:227

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

***

### residualPoint2DArray

#### Get Signature

```ts
get residualPoint2DArray(): Point2D[];
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:265

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

***

### resultString

#### Get Signature

```ts
get resultString(): string;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:137

##### Returns

`string`

***

### selectedComponent

#### Get Signature

```ts
get selectedComponent(): 
  | ProfileFittingIndividualStore
  | null;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:69

##### Returns

\| [`ProfileFittingIndividualStore`](https://cartavis.org/carta-frontend/api/stores/classes/ProfileFittingIndividualStore.md)
\| `null`

## Methods

### autoDetect()

```ts
autoDetect(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:277

#### Returns

`void`

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:51

#### Returns

`void`

***

### fitData()

```ts
fitData(): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:298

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:58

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
setComponents(length, shouldReset?): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:38

#### Parameters

##### length

`number`

##### shouldReset?

`boolean`

#### Returns

`void`

***

### setContinuum()

```ts
setContinuum(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:372

#### Parameters

##### val

[`FittingContinuum`](https://cartavis.org/carta-frontend/api/enums/enumerations/FittingContinuum.md)

#### Returns

`void`

***

### setDetectedComponentN()

```ts
setDetectedComponentN(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:448

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setEnableResidual()

```ts
setEnableResidual(isResidualEnabled): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:452

#### Parameters

##### isResidualEnabled

`boolean`

#### Returns

`void`

***

### setFunction()

```ts
setFunction(val): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:368

#### Parameters

##### val

[`FittingFunction`](https://cartavis.org/carta-frontend/api/enums/enumerations/FittingFunction.md)

#### Returns

`void`

***

### setHasAutoDetectResult()

```ts
setHasAutoDetectResult(hasAutoDetectResult): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:444

#### Parameters

##### hasAutoDetectResult

`boolean`

#### Returns

`void`

***

### setHasResult()

```ts
setHasResult(hasResult): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:412

#### Parameters

##### hasResult

`boolean`

#### Returns

`void`

***

### setIsAutoDetectWithCont()

```ts
setIsAutoDetectWithCont(isAutoDetectWithCont): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:436

#### Parameters

##### isAutoDetectWithCont

`boolean`

#### Returns

`void`

***

### setIsAutoDetectWithFitting()

```ts
setIsAutoDetectWithFitting(isAutoDetectWithFitting): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:440

#### Parameters

##### isAutoDetectWithFitting

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingComponentOn()

```ts
setIsCursorSelectingComponentOn(isCursorSelectingComponent): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:432

#### Parameters

##### isCursorSelectingComponent

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingSlope()

```ts
setIsCursorSelectingSlope(isCursorSelectingSlope): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:428

#### Parameters

##### isCursorSelectingSlope

`boolean`

#### Returns

`void`

***

### setIsCursorSelectingYIntercept()

```ts
setIsCursorSelectingYIntercept(isCursorSelectingYIntercept): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:424

#### Parameters

##### isCursorSelectingYIntercept

`boolean`

#### Returns

`void`

***

### setLockedSlope()

```ts
setLockedSlope(isLockedSlope): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:388

#### Parameters

##### isLockedSlope

`boolean`

#### Returns

`void`

***

### setLockedYIntercept()

```ts
setLockedYIntercept(isLockedYIntercept): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:384

#### Parameters

##### isLockedYIntercept

`boolean`

#### Returns

`void`

***

### setOriginData()

```ts
setOriginData(x, y): void;
```

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:456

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:416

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:420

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:396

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:404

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:392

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:400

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:408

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:380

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

Defined in: stores/ProfileFittingStore/ProfileFittingStore.ts:376

#### Parameters

##### val

`number`

#### Returns

`void`
