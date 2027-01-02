> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileFittingStore

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L11)

## Constructors

### Constructor

```ts
new ProfileFittingStore(widgetStore): ProfileFittingStore;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L377)

#### Parameters

##### widgetStore

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)

#### Returns

`ProfileFittingStore`

## Properties

### components

```ts
components: ProfileFittingIndividualStore[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L13)

***

### continuum

```ts
continuum: FittingContinuum = FittingContinuum.NONE;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L14)

***

### detectedComponentN

```ts
detectedComponentN: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L33)

***

### function

```ts
function: FittingFunction = FittingFunction.GAUSSIAN;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L12)

***

### hasAutoDetectResult

```ts
hasAutoDetectResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L32)

***

### hasResult

```ts
hasResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L24)

***

### isAutoDetectWithCont

```ts
isAutoDetectWithCont: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L30)

***

### isAutoDetectWithFitting

```ts
isAutoDetectWithFitting: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L31)

***

### isCursorSelectingComponent

```ts
isCursorSelectingComponent: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L29)

***

### isCursorSelectingSlope

```ts
isCursorSelectingSlope: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L28)

***

### isCursorSelectingYIntercept

```ts
isCursorSelectingYIntercept: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L27)

***

### isLockedSlope

```ts
isLockedSlope: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L18)

***

### isLockedYIntercept

```ts
isLockedYIntercept: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L17)

***

### isResidualEnabled

```ts
isResidualEnabled: boolean = true;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L34)

***

### isWaitingForWorkspaceResult

```ts
isWaitingForWorkspaceResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L37)

Whether a restored fit result waits for the whole profile. The result is shown when the profile has arrived.

***

### originData

```ts
originData: object;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L35)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L25)

***

### resultResidual

```ts
resultResidual: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L26)

***

### resultSlope

```ts
resultSlope: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L20)

***

### resultSlopeError

```ts
resultSlopeError: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L22)

***

### resultYIntercept

```ts
resultYIntercept: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L19)

***

### resultYInterceptError

```ts
resultYInterceptError: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L21)

***

### selectedIndex

```ts
selectedIndex: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L23)

***

### slope

```ts
slope: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L16)

***

### yIntercept

```ts
yIntercept: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L15)

## Accessors

### autoDetectResultText

#### Get Signature

```ts
get autoDetectResultText(): string;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L214)

##### Returns

`string`

***

### baseLinePoint2DArray

#### Get Signature

```ts
get baseLinePoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L222)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### componentPlottingBoxes

#### Get Signature

```ts
get componentPlottingBoxes(): LinePlotInsideBoxMarker[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L104)

##### Returns

[`LinePlotInsideBoxMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)\[]

***

### componentResultNumber

#### Get Signature

```ts
get componentResultNumber(): LinePlotInsideTextMarker[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L130)

##### Returns

[`LinePlotInsideTextMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LinePlotInsideTextMarker.md)\[]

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L80)

The samples of the profile that have a value. One NaN sample makes the whole fit fail.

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L260)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]\[]

***

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L186)

##### Returns

`boolean`

***

### modelPoint2DArray

#### Get Signature

```ts
get modelPoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L240)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### residualPoint2DArray

#### Get Signature

```ts
get residualPoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L278)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### resultString

#### Get Signature

```ts
get resultString(): string;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L149)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L72)

##### Returns

\| [`ProfileFittingIndividualStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ProfileFittingIndividualStore.md)
\| `null`

## Methods

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config, shouldApplyGuesses): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:562](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L562)

Applies the fitting settings that a workspace saved. Starts from the defaults, so a value that
is missing or not valid keeps its default.

#### Parameters

##### config

[`WorkspaceSpectralFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralFitting.md)

##### shouldApplyGuesses

`boolean`

whether to apply the initial guesses and the fit result. The caller
passes false when the guesses do not fit the profile shown now,
such as when they are in other units. Then the guesses are 0, there
is no fit result, and the other settings are still applied.

#### Returns

`void`

***

### autoDetect()

```ts
autoDetect(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:290](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L290)

#### Returns

`void`

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L54)

#### Returns

`void`

***

### fitData()

```ts
fitData(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L311)

#### Returns

`void`

***

### reset()

```ts
reset(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:382](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L382)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L61)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L41)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L401)

#### Parameters

##### val

[`FittingContinuum`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FittingContinuum.md)

#### Returns

`void`

***

### setDetectedComponentN()

```ts
setDetectedComponentN(val): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:477](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L477)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L481)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L397)

#### Parameters

##### val

[`FittingFunction`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FittingFunction.md)

#### Returns

`void`

***

### setHasAutoDetectResult()

```ts
setHasAutoDetectResult(hasAutoDetectResult): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L473)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:441](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L441)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L465)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L469)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:461](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L461)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L457)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:453](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L453)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L417)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L413)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L485)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:445](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L445)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:449](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L449)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:425](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L425)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:433](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L433)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:421](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L421)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L429)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:437](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L437)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L409)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L405)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### showWorkspaceResult()

```ts
showWorkspaceResult(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:645](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L645)

Shows a restored fit result on the profile that has arrived. Computes the residual as the
fitting does: the profile minus the model. Then the workspace does not need to save the
residual, which has one value for each channel.

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(xUnit, yUnit): WorkspaceSpectralFitting;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:502](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L502)

Returns the fitting settings that a workspace saves. The fit results are left out.

#### Parameters

##### xUnit

`string`

the unit of the x axis that the guesses are in

##### yUnit

`string`

the unit of the y axis that the guesses are in

#### Returns

[`WorkspaceSpectralFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralFitting.md)

***

### hasWorkspaceGuesses()

```ts
static hasWorkspaceGuesses(config): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:490](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L490)

Returns whether saved fitting settings have an initial guess that is not 0. A guess of 0 is the default.

#### Parameters

##### config

[`WorkspaceSpectralFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralFitting.md)

#### Returns

`boolean`
