> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ImageFittingStore

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:16

Manages the state and logic for multiple Gaussian image fitting.

## Constructors

### Constructor

```ts
new ImageFittingStore(): ImageFittingStore;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:238

#### Returns

`ImageFittingStore`

## Properties

### backgroundOffset

```ts
backgroundOffset: number = 0;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:37

Constant background offset.

***

### components

```ts
components: ImageFittingIndividualStore[] = [];
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:31

Stores the initial values and fixed flags for each Gaussian component.

***

### isAutoInitVal

```ts
isAutoInitVal: boolean = true;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:33

Indicates whether to auto‑generate initial values when requesting for fitting.

***

### isBackgroundOffsetFixed

```ts
isBackgroundOffsetFixed: boolean = true;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:39

Indicates whether to fix the background offset when fitting.

***

### isCancelling

```ts
isCancelling: boolean = false;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:51

Whether cancel is in progress.

***

### isFitting

```ts
isFitting: boolean = false;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:47

Whether a fitting request is currently being processed.

***

### progress

```ts
progress: number;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:49

Progress of the current fitting request, from 0 to 1 (multiply by 100 for %).

***

### selectedComponentIndex

```ts
selectedComponentIndex: number = 0;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:35

Index of the component currently selected in the UI.

***

### selectedFileId

```ts
selectedFileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:27

ID of the file currently selected for fitting.

***

### selectedRegionId

```ts
selectedRegionId: number = FOV_REGION_ID;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:29

ID of the region currently selected for fitting. Set to 0 for the current field of view, or -1 for the full image.

***

### shouldCreateModelImage

```ts
shouldCreateModelImage: boolean = true;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:43

Indicates whether to generate a model image when requesting for fitting.

***

### shouldCreateResidualImage

```ts
shouldCreateResidualImage: boolean = true;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:45

Indicates whether to generate a residual image when requesting for fitting.

***

### solverType

```ts
solverType: FittingSolverType = CARTA.FittingSolverType.Cholesky;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:41

Solver used for fitting.

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:212

The frame used for fitting.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null`

***

### fixedParamsNum

#### Get Signature

```ts
get fixedParamsNum(): number;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:226

The total number of fixed parameters across all Gaussian parameters. Returns 0 if automatic initial-value generation is enabled.

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): any[];
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:189

The available file frame options for selection, including the active file.

##### Returns

`any`\[]

***

### hasValidParams

#### Get Signature

```ts
get hasValidParams(): boolean;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:221

Whether all input initial values are valid. Returns true if automatic initial-value generation is enabled.

##### Returns

`boolean`

***

### isFitDisabled

#### Get Signature

```ts
get isFitDisabled(): boolean;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:231

Whether fitting is disabled due to an invalid file ID, all parameters being fixed, invalid initial values, or fitting in progress.

##### Returns

`boolean`

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): object[];
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:194

The available region options including the field of view, entire image, and all closed, non-temporary regions.

##### Returns

`object`\[]

***

### solverOptions

#### Get Signature

```ts
get solverOptions(): object[];
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:203

Available fitting solver options shown in the UI. MCholesky is excluded because it is not supported in all GSL versions.

##### Returns

`object`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): ImageFittingStore;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:19

##### Returns

`ImageFittingStore`

## Methods

### cancelFitting()

```ts
cancelFitting(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:298

Cancels a fitting request if the progress is incomplete and updates the cancelling status.

#### Returns

`void`

***

### clearComponents()

```ts
clearComponents(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:88

Resets settings to defaults.

#### Returns

`void`

***

### createRegions()

```ts
createRegions(): Promise<void>;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:459

Creates ellipse regions on the selected image based on the fitting results.

#### Returns

`Promise`\<`void`>

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:96

Removes the currently selected component (if more than one remains).

#### Returns

`void`

***

### fitImage()

```ts
fitImage(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:257

Sends a fitting request using the current fitting settings.
If automatic initial-value generation is enabled, `NaN` values and `false` flags are used instead of [components](#components).
Skips the request if fitting is currently disabled.

#### Returns

`void`

***

### resetBackgroundOffset()

```ts
resetBackgroundOffset(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:130

Resets the background offset to 0.

#### Returns

`void`

***

### resetFittingState()

```ts
resetFittingState(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:182

Resets the fitting states and progress.

#### Returns

`void`

***

### setBackgroundOffset()

```ts
setBackgroundOffset(offset): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:123

Sets the constant background offset.

#### Parameters

##### offset

`number`

Offset value (ignored if not finite).

#### Returns

`void`

***

### setComponents()

```ts
setComponents(num): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:73

Sets the number of components used for fitting.

#### Parameters

##### num

`number`

The number of components.

#### Returns

`void`

***

### setIsAutoInitVal()

```ts
setIsAutoInitVal(isAuto): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:107

Enables or disables automatic initial‑value generation.

#### Parameters

##### isAuto

`boolean`

True to enable, false to disable.

#### Returns

`void`

***

### setIsCancelling()

```ts
setIsCancelling(isCancelling): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:177

Updates whether cancel is in progress.

#### Parameters

##### isCancelling

`boolean`

True if cancellation has been requested.

#### Returns

`void`

***

### setIsFitting()

```ts
setIsFitting(isFitting): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:161

Updates whether a fitting request is currently being processed.

#### Parameters

##### isFitting

`boolean`

True when fitting is in progress.

#### Returns

`void`

***

### setProgress()

```ts
setProgress(progress): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:169

Sets the progress of the current fitting request.

#### Parameters

##### progress

`number`

Progress from 0 to 1 (multiply by 100 for %).

#### Returns

`void`

***

### setResultString()

```ts
setResultString(
   regionId, 
   fovInfo, 
   fixedParams, 
   values, 
   errors, 
   offsetValue, 
   offsetError, 
   integratedFluxValues, 
   integratedFluxErrors, 
   fittingLog
): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:318

Processes the fitting results and stores the formatted result string and log messages.

#### Parameters

##### regionId

`number`

The region ID used for fitting.

##### fovInfo

`IRegionInfo`

Field of view parameters when fitting was performed on the current FOV.

##### fixedParams

`boolean`\[]

Fixed flags for each fitting parameters.

##### values

`IGaussianComponent`\[]

Values for each Gaussian component.

##### errors

`IGaussianComponent`\[]

Fitting errors for each Gaussian component.

##### offsetValue

`number`

The background offset.

##### offsetError

`number`

Fitting error of the background offset.

##### integratedFluxValues

`number`\[]

Integrated flux values for each Gaussian component.

##### integratedFluxErrors

`number`\[]

Errors of the integrated flux values.

##### fittingLog

`string`

The log message.

#### Returns

`void`

***

### setSelectedComponentIndex()

```ts
setSelectedComponentIndex(index): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:115

Sets the index of the component currently selected in the UI.

#### Parameters

##### index

`number`

The selected component index.

#### Returns

`void`

***

### setSelectedFileId()

```ts
setSelectedFileId(id): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:57

Sets the ID of the file currently selected for fitting.

#### Parameters

##### id

`number`

The file ID.

#### Returns

`void`

***

### setSelectedRegionId()

```ts
setSelectedRegionId(id): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:65

Sets the ID of the region currently selected for fitting.

#### Parameters

##### id

`number`

The region ID (0 = current FOV, -1 = full image, positive number = specific region).

#### Returns

`void`

***

### setSolverType()

```ts
setSolverType(type): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:143

Sets the solver used for fitting.

#### Parameters

##### type

`FittingSolverType`

A value from `CARTA.FittingSolverType`.

#### Returns

`void`

***

### toggleBackgroundOffsetFixed()

```ts
toggleBackgroundOffsetFixed(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:135

Toggles whether the background offset is fixed during fitting.

#### Returns

`void`

***

### toggleCreateModelImage()

```ts
toggleCreateModelImage(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:148

Toggles whether to generate a model image when requesting for fitting.

#### Returns

`void`

***

### toggleCreateResidualImage()

```ts
toggleCreateResidualImage(): void;
```

Defined in: stores/ImageFittingStore/ImageFittingStore.ts:153

Toggles whether to generate a residual image when requesting for fitting.

#### Returns

`void`
