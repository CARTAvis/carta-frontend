> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ProfileFittingStore

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:10](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L10)

## Constructors

### Constructor

```ts
new ProfileFittingStore(widgetStore): ProfileFittingStore;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:375](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L375)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L12)

***

### continuum

```ts
continuum: FittingContinuum = FittingContinuum.NONE;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L13)

***

### detectedComponentN

```ts
detectedComponentN: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L32)

***

### function

```ts
function: FittingFunction = FittingFunction.GAUSSIAN;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:11](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L11)

***

### hasAutoDetectResult

```ts
hasAutoDetectResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L31)

***

### hasResult

```ts
hasResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L23)

***

### isAutoDetectWithCont

```ts
isAutoDetectWithCont: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L29)

***

### isAutoDetectWithFitting

```ts
isAutoDetectWithFitting: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L30)

***

### isCursorSelectingComponent

```ts
isCursorSelectingComponent: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L28)

***

### isCursorSelectingSlope

```ts
isCursorSelectingSlope: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L27)

***

### isCursorSelectingYIntercept

```ts
isCursorSelectingYIntercept: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L26)

***

### isLockedSlope

```ts
isLockedSlope: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L17)

***

### isLockedYIntercept

```ts
isLockedYIntercept: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L16)

***

### isResidualEnabled

```ts
isResidualEnabled: boolean = true;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L33)

***

### isWaitingForWorkspaceResult

```ts
isWaitingForWorkspaceResult: boolean = false;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L36)

Whether a restored fit result waits for the whole profile. The result is shown when the profile has arrived.

***

### originData

```ts
originData: object;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L34)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L24)

***

### resultResidual

```ts
resultResidual: Float32Array<ArrayBufferLike> | Float64Array<ArrayBufferLike>;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L25)

***

### resultSlope

```ts
resultSlope: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L19)

***

### resultSlopeError

```ts
resultSlopeError: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L21)

***

### resultYIntercept

```ts
resultYIntercept: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L18)

***

### resultYInterceptError

```ts
resultYInterceptError: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L20)

***

### selectedIndex

```ts
selectedIndex: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:22](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L22)

***

### slope

```ts
slope: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L15)

***

### yIntercept

```ts
yIntercept: number = 0;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L14)

## Accessors

### autoDetectResultText

#### Get Signature

```ts
get autoDetectResultText(): string;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L213)

##### Returns

`string`

***

### baseLinePoint2DArray

#### Get Signature

```ts
get baseLinePoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L221)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### componentPlottingBoxes

#### Get Signature

```ts
get componentPlottingBoxes(): LinePlotInsideBoxMarker[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L103)

##### Returns

[`LinePlotInsideBoxMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)\[]

***

### componentResultNumber

#### Get Signature

```ts
get componentResultNumber(): LinePlotInsideTextMarker[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L129)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L79)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L259)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]\[]

***

### isReadyToFit

#### Get Signature

```ts
get isReadyToFit(): boolean;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L185)

##### Returns

`boolean`

***

### modelPoint2DArray

#### Get Signature

```ts
get modelPoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L239)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### residualPoint2DArray

#### Get Signature

```ts
get residualPoint2DArray(): Point2D[];
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L277)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### resultString

#### Get Signature

```ts
get resultString(): string;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L148)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L71)

##### Returns

\| [`ProfileFittingIndividualStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/ProfileFittingIndividualStore.md)
\| `null`

## Methods

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config, shouldApplyGuesses): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:560](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L560)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L289)

#### Returns

`void`

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L53)

#### Returns

`void`

***

### fitData()

```ts
fitData(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L310)

#### Returns

`void`

***

### reset()

```ts
reset(): void;
```

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:380](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L380)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L60)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L40)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L399)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:475](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L475)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:479](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L479)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:395](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L395)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:471](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L471)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:439](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L439)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:463](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L463)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L467)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:459](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L459)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L455)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:451](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L451)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:415](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L415)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:411](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L411)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:483](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L483)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:443](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L443)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:447](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L447)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:423](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L423)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:431](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L431)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:419](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L419)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:427](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L427)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:435](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L435)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L407)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L403)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:643](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L643)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:500](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L500)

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

Defined in: [src/stores/ProfileFittingStore/ProfileFittingStore.ts:488](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/ProfileFittingStore/ProfileFittingStore.ts#L488)

Returns whether saved fitting settings have an initial guess that is not 0. A guess of 0 is the default.

#### Parameters

##### config

[`WorkspaceSpectralFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralFitting.md)

#### Returns

`boolean`
