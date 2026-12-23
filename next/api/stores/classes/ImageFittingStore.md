> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageFittingStore

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L16)

Manages the state and logic for multiple Gaussian image fitting.

## Constructors

### Constructor

```ts
new ImageFittingStore(): ImageFittingStore;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L240)

#### Returns

`ImageFittingStore`

## Properties

### backgroundOffset

```ts
backgroundOffset: number = 0;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L39)

Constant background offset.

***

### components

```ts
components: ImageFittingIndividualStore[] = [];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L31)

Stores the initial values and fixed flags for each Gaussian component.

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L37)

Whether the Image Fitting dialog shows the values in image or world coordinates.

***

### isAutoInitVal

```ts
isAutoInitVal: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L33)

Indicates whether to auto‑generate initial values when requesting for fitting.

***

### isBackgroundOffsetFixed

```ts
isBackgroundOffsetFixed: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L41)

Indicates whether to fix the background offset when fitting.

***

### isCancelling

```ts
isCancelling: boolean = false;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L53)

Whether cancel is in progress.

***

### isFitting

```ts
isFitting: boolean = false;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L49)

Whether a fitting request is currently being processed.

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L51)

Progress of the current fitting request, from 0 to 1 (multiply by 100 for %).

***

### selectedComponentIndex

```ts
selectedComponentIndex: number = 0;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L35)

Index of the component currently selected in the UI.

***

### selectedFileId

```ts
selectedFileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L27)

ID of the file currently selected for fitting.

***

### selectedRegionId

```ts
selectedRegionId: number = FOV_REGION_ID;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L29)

ID of the region currently selected for fitting. Set to 0 for the current field of view, or -1 for the full image.

***

### shouldCreateModelImage

```ts
shouldCreateModelImage: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L45)

Indicates whether to generate a model image when requesting for fitting.

***

### shouldCreateResidualImage

```ts
shouldCreateResidualImage: boolean = true;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L47)

Indicates whether to generate a residual image when requesting for fitting.

***

### solverType

```ts
solverType: FittingSolverType = CARTA.FittingSolverType.Cholesky;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L43)

Solver used for fitting.

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L214)

The frame used for fitting.

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null`

***

### fixedParamsNum

#### Get Signature

```ts
get fixedParamsNum(): number;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L228)

The total number of fixed parameters across all Gaussian parameters. Returns 0 if automatic initial-value generation is enabled.

##### Returns

`number`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): any[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L191)

The available file frame options for selection, including the active file.

##### Returns

`any`\[]

***

### hasValidParams

#### Get Signature

```ts
get hasValidParams(): boolean;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L223)

Whether all input initial values are valid. Returns true if automatic initial-value generation is enabled.

##### Returns

`boolean`

***

### isFitDisabled

#### Get Signature

```ts
get isFitDisabled(): boolean;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L233)

Whether fitting is disabled due to an invalid file ID, all parameters being fixed, invalid initial values, or fitting in progress.

##### Returns

`boolean`

***

### regionOptions

#### Get Signature

```ts
get regionOptions(): object[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:196](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L196)

The available region options including the field of view, entire image, and all closed, non-temporary regions.

##### Returns

`object`\[]

***

### solverOptions

#### Get Signature

```ts
get solverOptions(): object[];
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L205)

Available fitting solver options shown in the UI. MCholesky is excluded because it is not supported in all GSL versions.

##### Returns

`object`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): ImageFittingStore;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L19)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L300)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:382](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L382)

Cancels a fitting request if the progress is incomplete and updates the cancelling status.

#### Returns

`void`

***

### clearComponents()

```ts
clearComponents(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L90)

Resets settings to defaults.

#### Returns

`void`

***

### createRegions()

```ts
createRegions(): Promise<void>;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:544](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L544)

Creates ellipse regions on the selected image based on the fitting results.

#### Returns

`Promise`\<`void`>

***

### deleteSelectedComponent()

```ts
deleteSelectedComponent(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L98)

Removes the currently selected component (if more than one remains).

#### Returns

`void`

***

### fitImage()

```ts
fitImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L341)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L132)

Resets the background offset to 0.

#### Returns

`void`

***

### resetFittingState()

```ts
resetFittingState(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L184)

Resets the fitting states and progress.

#### Returns

`void`

***

### resetSettings()

```ts
resetSettings(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L289)

Sets every setting back to its default, as for a workspace that saved none.

#### Returns

`void`

***

### setBackgroundOffset()

```ts
setBackgroundOffset(offset): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L125)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L75)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L254)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:109](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L109)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L179)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:163](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L163)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L171)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L403)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L117)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L59)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L67)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L145)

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

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L137)

Toggles whether the background offset is fixed during fitting.

#### Returns

`void`

***

### toggleCreateModelImage()

```ts
toggleCreateModelImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:150](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L150)

Toggles whether to generate a model image when requesting for fitting.

#### Returns

`void`

***

### toggleCreateResidualImage()

```ts
toggleCreateResidualImage(): void;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L155)

Toggles whether to generate a residual image when requesting for fitting.

#### Returns

`void`

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(imageId, regionId): WorkspaceImageFitting;
```

Defined in: [src/stores/ImageFittingStore/ImageFittingStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/ImageFittingStore/ImageFittingStore.ts#L265)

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
