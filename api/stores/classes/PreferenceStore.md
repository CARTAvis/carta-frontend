> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: PreferenceStore

Defined in: stores/PreferenceStore/PreferenceStore.ts:149

The store manages the preference setting

## Properties

### isPreferenceReady

```ts
isPreferenceReady: boolean = false;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:164

Whether the preference data is initialized from the preference file or localStorage.

***

### preferences

```ts
preferences: Map<PreferenceKeys, any>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:159

## Accessors

### animationCompressionQuality

#### Get Signature

```ts
get animationCompressionQuality(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:465

##### Returns

`number`

***

### annotationColor

#### Get Signature

```ts
get annotationColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:436

##### Returns

`string`

***

### annotationDashLength

#### Get Signature

```ts
get annotationDashLength(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:444

##### Returns

`number`

***

### annotationLineWidth

#### Get Signature

```ts
get annotationLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:440

##### Returns

`number`

***

### astColor

#### Get Signature

```ts
get astColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:346

##### Returns

`string`

***

### autoWCSMatching

#### Get Signature

```ts
get autoWCSMatching(): WCSMatchingType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:207

##### Returns

[`WCSMatchingType`](https://cartavis.org/carta-frontend/api/enums/enumerations/WCSMatchingType.md)

***

### beamColor

#### Get Signature

```ts
get beamColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:390

##### Returns

`string`

***

### beamType

#### Get Signature

```ts
get beamType(): BeamType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:394

##### Returns

[`BeamType`](https://cartavis.org/carta-frontend/api/enums/enumerations/BeamType.md)

***

### beamWidth

#### Get Signature

```ts
get beamWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:398

##### Returns

`number`

***

### catalogDisplayedColumnSize

#### Get Signature

```ts
get catalogDisplayedColumnSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:536

##### Returns

`number`

***

### catalogTableSeparatorPosition

#### Get Signature

```ts
get catalogTableSeparatorPosition(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:540

##### Returns

`string`

***

### colorbarPosition

#### Get Signature

```ts
get colorbarPosition(): "right" | "top" | "bottom";
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:370

##### Returns

`"right"` | `"top"` | `"bottom"`

***

### colorbarTicksDensity

#### Get Signature

```ts
get colorbarTicksDensity(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:378

##### Returns

`number`

***

### colorbarWidth

#### Get Signature

```ts
get colorbarWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:374

##### Returns

`number`

***

### colormap

#### Get Signature

```ts
get colormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:239

##### Returns

`string`

***

### colormapHex

#### Get Signature

```ts
get colormapHex(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:243

##### Returns

`string`

***

### colormapHexStart

#### Get Signature

```ts
get colormapHexStart(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:247

##### Returns

`string`

***

### contourChunkSize

#### Get Signature

```ts
get contourChunkSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:316

##### Returns

`number`

***

### contourColor

#### Get Signature

```ts
get contourColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:288

##### Returns

`string`

***

### contourColormap

#### Get Signature

```ts
get contourColormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:284

##### Returns

`string`

***

### contourCompressionLevel

#### Get Signature

```ts
get contourCompressionLevel(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:312

##### Returns

`number`

***

### contourControlMapWidth

#### Get Signature

```ts
get contourControlMapWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:477

##### Returns

`number`

***

### contourDecimation

#### Get Signature

```ts
get contourDecimation(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:308

##### Returns

`number`

***

### contourGeneratorType

#### Get Signature

```ts
get contourGeneratorType(): ContourGeneratorType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:276

##### Returns

[`ContourGeneratorType`](https://cartavis.org/carta-frontend/api/enums/enumerations/ContourGeneratorType.md)

***

### contourNumLevels

#### Get Signature

```ts
get contourNumLevels(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:300

##### Returns

`number`

***

### contourSmoothingFactor

#### Get Signature

```ts
get contourSmoothingFactor(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:296

##### Returns

`number`

***

### contourSmoothingMode

#### Get Signature

```ts
get contourSmoothingMode(): SmoothingMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:292

##### Returns

`SmoothingMode`

***

### contourThickness

#### Get Signature

```ts
get contourThickness(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:304

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:402

##### Returns

`string`

***

### cursorPosition

#### Get Signature

```ts
get cursorPosition(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:187

##### Returns

`string`

***

### enabledLoggingEventNames

#### Get Signature

```ts
get enabledLoggingEventNames(): string[];
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:532

##### Returns

`string`\[]

***

### existLayoutMapping

#### Get Signature

```ts
get existLayoutMapping(): object;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:630

##### Returns

`object`

***

### fileFilteringType

#### Get Signature

```ts
get fileFilteringType(): FileFilteringType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:183

##### Returns

[`FileFilteringType`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileFilteringType.md)

***

### fileFilterMode

#### Get Signature

```ts
get fileFilterMode(): FileFilterMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:175

##### Returns

[`FileFilterMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileFilterMode.md)

***

### fileSortingString

#### Get Signature

```ts
get fileSortingString(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:179

##### Returns

`string`

***

### gpuTileCache

#### Get Signature

```ts
get gpuTileCache(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:469

##### Returns

`number`

***

### hasAipsBeamSupport

#### Get Signature

```ts
get hasAipsBeamSupport(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:602

##### Returns

`boolean`

***

### hasTelemetryConsentShown

#### Get Signature

```ts
get hasTelemetryConsentShown(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:585

##### Returns

`boolean`

***

### hasTransparentImageBackground

#### Get Signature

```ts
get hasTransparentImageBackground(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:218

##### Returns

`boolean`

***

### imageCompressionQuality

#### Get Signature

```ts
get imageCompressionQuality(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:461

##### Returns

`number`

***

### imagePanelColumns

#### Get Signature

```ts
get imagePanelColumns(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:568

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:564

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/ImagePanelMode.md)

***

### imagePanelRows

#### Get Signature

```ts
get imagePanelRows(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:572

##### Returns

`number`

***

### isAstGridVisible

#### Get Signature

```ts
get isAstGridVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:350

##### Returns

`boolean`

***

### isAstLabelsVisible

#### Get Signature

```ts
get isAstLabelsVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:354

##### Returns

`boolean`

***

### isBeamVisible

#### Get Signature

```ts
get isBeamVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:386

##### Returns

`boolean`

***

### isCodeSnippetsEnabled

#### Get Signature

```ts
get isCodeSnippetsEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:222

##### Returns

`boolean`

***

### isColorbarInteractive

#### Get Signature

```ts
get isColorbarInteractive(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:366

##### Returns

`boolean`

***

### isColorbarLabelVisible

#### Get Signature

```ts
get isColorbarLabelVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:382

##### Returns

`boolean`

***

### isColorbarVisible

#### Get Signature

```ts
get isColorbarVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:362

##### Returns

`boolean`

***

### isContourColormapEnabled

#### Get Signature

```ts
get isContourColormapEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:280

##### Returns

`boolean`

***

### isCursorFrozen

#### Get Signature

```ts
get isCursorFrozen(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:528

##### Returns

`boolean`

***

### isDragPanning

#### Get Signature

```ts
get isDragPanning(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:199

##### Returns

`boolean`

***

### isDynamicLayoutEnabled

#### Get Signature

```ts
get isDynamicLayoutEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:620

##### Returns

`boolean`

***

### isHighDimPriority

#### Get Signature

```ts
get isHighDimPriority(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:625

##### Returns

`boolean`

***

### isImageMultiPanelEnabled

#### Get Signature

```ts
get isImageMultiPanelEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:560

##### Returns

`boolean`

***

### isLowBandwidthMode

#### Get Signature

```ts
get isLowBandwidthMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:485

##### Returns

`boolean`

***

### isPixelGridVisible

#### Get Signature

```ts
get isPixelGridVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:548

##### Returns

`boolean`

***

### isPVAxesOrderReverse

#### Get Signature

```ts
get isPVAxesOrderReverse(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:497

##### Returns

`boolean`

***

### isRegionCornerMode

#### Get Signature

```ts
get isRegionCornerMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:524

##### Returns

`boolean`

***

### isSelectingAllLogEvents

#### Get Signature

```ts
get isSelectingAllLogEvents(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:501

##### Returns

`boolean`

***

### isSelectingIndeterminateLogEvents

#### Get Signature

```ts
get isSelectingIndeterminateLogEvents(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:505

##### Returns

`boolean`

***

### isStatsPanelEnabled

#### Get Signature

```ts
get isStatsPanelEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:576

##### Returns

`boolean`

***

### isTelemetryLogging

#### Get Signature

```ts
get isTelemetryLogging(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:593

##### Returns

`boolean`

***

### isVectorOverlayColormapEnabled

#### Get Signature

```ts
get isVectorOverlayColormapEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:333

##### Returns

`boolean`

***

### isVectorOverlayFractionalIntensity

#### Get Signature

```ts
get isVectorOverlayFractionalIntensity(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:325

##### Returns

`boolean`

***

### isZoomRAWMode

#### Get Signature

```ts
get isZoomRAWMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:520

##### Returns

`boolean`

***

### lastUsedFolder

#### Get Signature

```ts
get lastUsedFolder(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:230

##### Returns

`string`

***

### latestRelease

#### Get Signature

```ts
get latestRelease(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:611

##### Returns

`string`

***

### layout

#### Get Signature

```ts
get layout(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:615

##### Returns

`string`

***

### nanAlpha

#### Get Signature

```ts
get nanAlpha(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:267

##### Returns

`number`

***

### nanColorHex

#### Get Signature

```ts
get nanColorHex(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:263

##### Returns

`string`

***

### percentile

#### Get Signature

```ts
get percentile(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:251

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:552

##### Returns

`string`

***

### pointAnnotationShape

#### Get Signature

```ts
get pointAnnotationShape(): PointAnnotationShape;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:448

##### Returns

`PointAnnotationShape`

***

### pointAnnotationWidth

#### Get Signature

```ts
get pointAnnotationWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:452

##### Returns

`number`

***

### pvPreviewCubeSizeLimit

#### Get Signature

```ts
get pvPreviewCubeSizeLimit(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:493

##### Returns

`number`

***

### regionColor

#### Get Signature

```ts
get regionColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:407

##### Returns

`string`

***

### regionCreationMode

#### Get Signature

```ts
get regionCreationMode(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:423

##### Returns

`string`

***

### regionDashLength

#### Get Signature

```ts
get regionDashLength(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:415

##### Returns

`number`

***

### regionLineWidth

#### Get Signature

```ts
get regionLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:411

##### Returns

`number`

***

### regionPasteOffsetUnit

#### Get Signature

```ts
get regionPasteOffsetUnit(): PasteOffsetUnit;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:431

##### Returns

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/PasteOffsetUnit.md)

***

### regionSize

#### Get Signature

```ts
get regionSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:427

##### Returns

`number`

***

### regionType

#### Get Signature

```ts
get regionType(): RegionType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:419

##### Returns

`RegionType`

***

### scaling

#### Get Signature

```ts
get scaling(): FrameScaling;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:235

##### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

***

### scalingAlpha

#### Get Signature

```ts
get scalingAlpha(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:255

##### Returns

`number`

***

### scalingGamma

#### Get Signature

```ts
get scalingGamma(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:259

##### Returns

`number`

***

### shouldAutoLaunch

#### Get Signature

```ts
get shouldAutoLaunch(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:171

##### Returns

`boolean`

***

### shouldAutoSelectImageOverlayCoordinateColumns

#### Get Signature

```ts
get shouldAutoSelectImageOverlayCoordinateColumns(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:544

##### Returns

`boolean`

***

### shouldCheckNewRelease

#### Get Signature

```ts
get shouldCheckNewRelease(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:607

##### Returns

`boolean`

***

### shouldKeepLastUsedFolder

#### Get Signature

```ts
get shouldKeepLastUsedFolder(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:226

##### Returns

`boolean`

***

### shouldLimitOverlayRedraw

#### Get Signature

```ts
get shouldLimitOverlayRedraw(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:556

##### Returns

`boolean`

***

### shouldStreamContoursWhileZooming

#### Get Signature

```ts
get shouldStreamContoursWhileZooming(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:481

##### Returns

`boolean`

***

### shouldUseSmoothedBiasContrast

#### Get Signature

```ts
get shouldUseSmoothedBiasContrast(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:271

##### Returns

`boolean`

***

### spectralMatchingType

#### Get Signature

```ts
get spectralMatchingType(): SpectralType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:203

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md)

***

### statsPanelMode

#### Get Signature

```ts
get statsPanelMode(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:580

##### Returns

`number`

***

### stopAnimationPlaybackMinutes

#### Get Signature

```ts
get stopAnimationPlaybackMinutes(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:489

##### Returns

`number`

***

### systemTileCache

#### Get Signature

```ts
get systemTileCache(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:473

##### Returns

`number`

***

### telemetryMode

#### Get Signature

```ts
get telemetryMode(): TelemetryMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:589

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/TelemetryMode.md)

***

### telemetryUuid

#### Get Signature

```ts
get telemetryUuid(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:597

##### Returns

`string`

***

### textAnnotationLineWidth

#### Get Signature

```ts
get textAnnotationLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:456

##### Returns

`number`

***

### theme

#### Get Signature

```ts
get theme(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:167

##### Returns

`string`

***

### vectorOverlayColor

#### Get Signature

```ts
get vectorOverlayColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:337

##### Returns

`string`

***

### vectorOverlayColormap

#### Get Signature

```ts
get vectorOverlayColormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:341

##### Returns

`string`

***

### vectorOverlayPixelAveraging

#### Get Signature

```ts
get vectorOverlayPixelAveraging(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:321

##### Returns

`number`

***

### vectorOverlayThickness

#### Get Signature

```ts
get vectorOverlayThickness(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:329

##### Returns

`number`

***

### wcsType

#### Get Signature

```ts
get wcsType(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:358

##### Returns

`string`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:191

##### Returns

`string`

***

### zoomPoint

#### Get Signature

```ts
get zoomPoint(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:195

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): PreferenceStore;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:152

##### Returns

`PreferenceStore`

## Methods

### clearPreferences()

```ts
clearPreferences(keys): Generator<Promise<any>, void, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:674

Clear the preference setting of the selecting key

#### Parameters

##### keys

[`PreferenceKeys`](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md)\[]

keys of [PreferenceKeys](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md)

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### fetchPreferences()

```ts
fetchPreferences(): Generator<Promise<any>, void, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:890

Fetch the values of the preference keys

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### isEventLoggingEnabled()

```ts
isEventLoggingEnabled(eventType): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:510

#### Parameters

##### eventType

`EventType`

#### Returns

`boolean`

***

### isWCSMatchingEnabled()

```ts
isWCSMatchingEnabled(matchingType): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:211

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/api/enums/enumerations/WCSMatchingType.md)

#### Returns

`boolean`

***

### resetAnnotationSettings()

```ts
resetAnnotationSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:815

Reset the annotation settings

#### Returns

`void`

***

### resetCatalogSettings()

```ts
resetCatalogSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:876

Reset the catalog settings

#### Returns

`void`

***

### resetCompatibilitySettings()

```ts
resetCompatibilitySettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:851

Reset the compatibility settings

#### Returns

`void`

***

### resetContourConfigSettings()

```ts
resetContourConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:740

Reset the contour configuration settings

#### Returns

`void`

***

### resetGlobalSettings()

```ts
resetGlobalSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:701

Reset the Global preference settings

#### Returns

`void`

***

### resetLayoutSettings()

```ts
resetLayoutSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:793

Reset the layout settings

#### Returns

`void`

***

### resetLogEventSettings()

```ts
resetLogEventSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:869

Reset the log event setting

#### Returns

`void`

***

### resetOverlayConfigSettings()

```ts
resetOverlayConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:770

Reset the overlay configuration settings

#### Returns

`void`

***

### resetPerformanceSettings()

```ts
resetPerformanceSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:829

Reset the preference settings

#### Returns

`void`

***

### resetRegionSettings()

```ts
resetRegionSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:800

Reset the region settings

#### Returns

`void`

***

### resetRenderConfigSettings()

```ts
resetRenderConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:722

Reset the render configuration settings

#### Returns

`void`

***

### resetSilentSettings()

```ts
resetSilentSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:684

Reset the Silent preference settings

#### Returns

`void`

***

### resetTelemetrySettings()

```ts
resetTelemetrySettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:883

Reset the telemetry settings

#### Returns

`void`

***

### resetVectorOverlayConfigSettings()

```ts
resetVectorOverlayConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:756

Reset the vector overlay configuration settings

#### Returns

`void`

***

### selectAllLogEvents()

```ts
selectAllLogEvents(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:858

Reset the all log events

#### Returns

`void`

***

### setPreference()

```ts
setPreference(key, value): Generator<Promise<any>, any, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:642

Sets the preference parameter

#### Parameters

##### key

[`PreferenceKeys`](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md)

The enum of [PreferenceKeys](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md).

##### value

`any`

The given value to the preference key except [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#log_event) and [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching). For [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#log_event), the input value should be an enum CARTA.EventType, functioning as a toggle for an element within the [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#log_event). For [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching), the input value should be a [WCSMatchingType](https://cartavis.org/carta-frontend/api/enums/enumerations/WCSMatchingType.md) enum or a sum of the enums, functioning as an exclusive OR value for [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching).

#### Returns

`Generator`\<`Promise`\<`any`>, `any`, `unknown`>

false if the key or value is not valid; yield a result using [ApiService.Instance.setPreference](https://cartavis.org/carta-frontend/api/services/classes/ApiService.md#setpreference)
