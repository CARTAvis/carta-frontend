> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageFittingStore

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L33)

Manages the state and logic for multiple Gaussian image fitting.

## Constructors

### Constructor

```ts
new ImageFittingStore(): ImageFittingStore;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L257)

#### Returns

`ImageFittingStore`

## Properties

### backgroundOffset

```ts
backgroundOffset: number = 0;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L56)

Constant background offset.

***

### components

```ts
components: ImageFittingIndividualStore[] = [];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L48)

Stores the initial values and fixed flags for each Gaussian component.

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L54)

Whether the Image Fitting dialog shows the values in image or world coordinates.

***

### isAutoInitVal

```ts
isAutoInitVal: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L50)

Indicates whether to auto‑generate initial values when requesting for fitting.

***

### isBackgroundOffsetFixed

```ts
isBackgroundOffsetFixed: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L58)

Indicates whether to fix the background offset when fitting.

***

### isCancelling

```ts
isCancelling: boolean = false;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L70)

Whether cancel is in progress.

***

### isFitting

```ts
isFitting: boolean = false;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L66)

Whether a fitting request is currently being processed.

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L68)

Progress of the current fitting request, from 0 to 1 (multiply by 100 for %).

***

### selectedComponentIndex

```ts
selectedComponentIndex: number = 0;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L52)

Index of the component currently selected in the UI.

***

### selectedFileId

```ts
selectedFileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L44)

ID of the file currently selected for fitting.

***

### selectedRegionId

```ts
selectedRegionId: number = FOV_REGION_ID;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L46)

ID of the region currently selected for fitting. Set to 0 for the current field of view, or -1 for the full image.

***

### shouldCreateModelImage

```ts
shouldCreateModelImage: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L62)

Indicates whether to generate a model image when requesting for fitting.

***

### shouldCreateResidualImage

```ts
shouldCreateResidualImage: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L64)

Indicates whether to generate a residual image when requesting for fitting.

***

### solverType

```ts
solverType: FittingSolverType = CARTA.FittingSolverType.Cholesky;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L60)

Solver used for fitting.

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L231)

The frame used for fitting.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### fixedParamsNum

#### Get Signature

```ts
get fixedParamsNum(): number;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L245)

The total number of fixed parameters across all Gaussian parameters. Returns 0 if automatic initial-value generation is enabled.

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): any[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:208](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L208)

The available file frame options for selection, including the active file.

##### Returns

`any`\[]

***

### hasValidParams

#### Get Signature

```ts
get hasValidParams(): boolean;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L240)

Whether all input initial values are valid. Returns true if automatic initial-value generation is enabled.

##### Returns

`boolean`

***

### isFitDisabled

#### Get Signature

```ts
get isFitDisabled(): boolean;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L250)

Whether fitting is disabled due to an invalid file ID, all parameters being fixed, invalid initial values, or fitting in progress.

##### Returns

`boolean`

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): object[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L213)

The available region options including the field of view, entire image, and all closed, non-temporary regions.

##### Returns

`object`\[]

***

### solverOptions

#### Get Signature

```ts
get solverOptions(): object[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L222)

Available fitting solver options shown in the UI. MCholesky is excluded because it is not supported in all GSL versions.

##### Returns

`object`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): ImageFittingStore;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L36)

##### Returns

`ImageFittingStore`

## Methods

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(
   config, 
   fileId, 
   regionId
): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L317)

Applies the settings that a workspace saved. Starts from the defaults, so a value that is
missing or not valid keeps its default.

#### Parameters

##### config

[`WorkspaceImageFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceImageFitting.md)

##### fileId

`number`

the image to fit, as a file ID of this session, or the ID of the active image.

##### regionId

`number`

the region to fit, as a region ID of this session.

#### Returns

`void`

***

### cancelFitting()

```ts
cancelFitting(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L399)

Cancels a fitting request if the progress is incomplete and updates the cancelling status.

#### Returns

`void`

***

### clearComponents()

```ts
clearComponents(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L107)

Resets settings to defaults.

#### Returns

`void`

***

### createRegions()

```ts
createRegions(): Promise<void>;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:699](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L699)

Creates ellipse regions on the selected image based on the fitting results.

#### Returns

`Promise`\<`void`>

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L115)

Removes the currently selected component (if more than one remains).

#### Returns

`void`

***

### fitImage()

```ts
fitImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:358](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L358)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L149)

Resets the background offset to 0.

#### Returns

`void`

***

### resetFittingState()

```ts
resetFittingState(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L201)

Resets the fitting states and progress.

#### Returns

`void`

***

### resetSettings()

```ts
resetSettings(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L306)

Sets every setting back to its default, as for a workspace that saved none.

#### Returns

`void`

***

### setBackgroundOffset()

```ts
setBackgroundOffset(offset): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L142)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L92)

Sets the number of components used for fitting.

#### Parameters

##### num

`number`

The number of components.

#### Returns

`void`

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L271)

#### Parameters

##### coordinate

[`CoordinateMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CoordinateMode.md)

#### Returns

`void`

***

### setIsAutoInitVal()

```ts
setIsAutoInitVal(isAuto): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:126](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L126)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:196](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L196)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L180)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L188)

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
   frame, 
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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L420)

Processes the fitting results and stores the formatted result string and log messages.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`

The image that was fitted. The results are stored on it.

##### regionId

`number`

The region ID used for fitting.

##### fovInfo

`$Properties`

Field of view parameters when fitting was performed on the current FOV.

##### fixedParams

`boolean`\[]

Fixed flags for each fitting parameters.

##### values

`$Properties`\[]

Values for each Gaussian component.

##### errors

`$Properties`\[]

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L134)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L76)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L84)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:162](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L162)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:154](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L154)

Toggles whether the background offset is fixed during fitting.

#### Returns

`void`

***

### toggleCreateModelImage()

```ts
toggleCreateModelImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:167](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L167)

Toggles whether to generate a model image when requesting for fitting.

#### Returns

`void`

***

### toggleCreateResidualImage()

```ts
toggleCreateResidualImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L172)

Toggles whether to generate a residual image when requesting for fitting.

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(imageId, regionId): WorkspaceImageFitting;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/ImageFittingStore/ImageFittingStore.ts#L282)

Returns the settings that a workspace saves. JSON cannot write NaN, so an initial value that
is empty is saved as null.

#### Parameters

##### imageId

`number` | `undefined`

the workspace ID of the image that the dialog fits. Undefined when the dialog fits the active image.

##### regionId

`number`

the region that the dialog fits, as the workspace saves it.

#### Returns

[`WorkspaceImageFitting`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceImageFitting.md)
