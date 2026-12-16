> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: PreferenceStore

Defined in: stores/PreferenceStore/PreferenceStore.ts:290

The store manages the preference setting

## Properties

### preferenceReady

```ts
preferenceReady: boolean = false;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:305

Whether the preference data is initialized from the preference file or localStorage.

***

### preferences

```ts
preferences: Map<PreferenceKeys, any>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:300

## Accessors

### aipsBeamSupport

#### Get Signature

```ts
get aipsBeamSupport(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:735

##### Returns

`boolean`

***

### animationCompressionQuality

#### Get Signature

```ts
get animationCompressionQuality(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:602

##### Returns

`number`

***

### annotationColor

#### Get Signature

```ts
get annotationColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:573

##### Returns

`string`

***

### annotationDashLength

#### Get Signature

```ts
get annotationDashLength(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:581

##### Returns

`number`

***

### annotationLineWidth

#### Get Signature

```ts
get annotationLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:577

##### Returns

`number`

***

### astColor

#### Get Signature

```ts
get astColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:487

##### Returns

`string`

***

### astGridVisible

#### Get Signature

```ts
get astGridVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:491

##### Returns

`boolean`

***

### astLabelsVisible

#### Get Signature

```ts
get astLabelsVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:495

##### Returns

`boolean`

***

### autoLaunch

#### Get Signature

```ts
get autoLaunch(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:312

##### Returns

`boolean`

***

### autoWCSMatching

#### Get Signature

```ts
get autoWCSMatching(): WCSMatchingType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:348

##### Returns

[`WCSMatchingType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/WCSMatchingType.md)

***

### beamColor

#### Get Signature

```ts
get beamColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:531

##### Returns

`string`

***

### beamType

#### Get Signature

```ts
get beamType(): BeamType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:535

##### Returns

[`BeamType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/BeamType.md)

***

### beamVisible

#### Get Signature

```ts
get beamVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:527

##### Returns

`boolean`

***

### beamWidth

#### Get Signature

```ts
get beamWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:539

##### Returns

`number`

***

### catalogDisplayedColumnSize

#### Get Signature

```ts
get catalogDisplayedColumnSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:673

##### Returns

`number`

***

### catalogTableSeparatorPosition

#### Get Signature

```ts
get catalogTableSeparatorPosition(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:677

##### Returns

`string`

***

### checkNewRelease

#### Get Signature

```ts
get checkNewRelease(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:740

##### Returns

`boolean`

***

### codeSnippetsEnabled

#### Get Signature

```ts
get codeSnippetsEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:363

##### Returns

`boolean`

***

### colorbarInteractive

#### Get Signature

```ts
get colorbarInteractive(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:507

##### Returns

`boolean`

***

### colorbarLabelVisible

#### Get Signature

```ts
get colorbarLabelVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:523

##### Returns

`boolean`

***

### colorbarPosition

#### Get Signature

```ts
get colorbarPosition(): "right" | "top" | "bottom";
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:511

##### Returns

`"right"` | `"top"` | `"bottom"`

***

### colorbarTicksDensity

#### Get Signature

```ts
get colorbarTicksDensity(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:519

##### Returns

`number`

***

### colorbarVisible

#### Get Signature

```ts
get colorbarVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:503

##### Returns

`boolean`

***

### colorbarWidth

#### Get Signature

```ts
get colorbarWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:515

##### Returns

`number`

***

### colormap

#### Get Signature

```ts
get colormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:380

##### Returns

`string`

***

### colormapHex

#### Get Signature

```ts
get colormapHex(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:384

##### Returns

`string`

***

### colormapHexStart

#### Get Signature

```ts
get colormapHexStart(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:388

##### Returns

`string`

***

### contourChunkSize

#### Get Signature

```ts
get contourChunkSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:457

##### Returns

`number`

***

### contourColor

#### Get Signature

```ts
get contourColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:429

##### Returns

`string`

***

### contourColormap

#### Get Signature

```ts
get contourColormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:425

##### Returns

`string`

***

### contourColormapEnabled

#### Get Signature

```ts
get contourColormapEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:421

##### Returns

`boolean`

***

### contourCompressionLevel

#### Get Signature

```ts
get contourCompressionLevel(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:453

##### Returns

`number`

***

### contourControlMapWidth

#### Get Signature

```ts
get contourControlMapWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:614

##### Returns

`number`

***

### contourDecimation

#### Get Signature

```ts
get contourDecimation(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:449

##### Returns

`number`

***

### contourGeneratorType

#### Get Signature

```ts
get contourGeneratorType(): ContourGeneratorType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:417

##### Returns

[`ContourGeneratorType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/ContourGeneratorType.md)

***

### contourNumLevels

#### Get Signature

```ts
get contourNumLevels(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:441

##### Returns

`number`

***

### contourSmoothingFactor

#### Get Signature

```ts
get contourSmoothingFactor(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:437

##### Returns

`number`

***

### contourSmoothingMode

#### Get Signature

```ts
get contourSmoothingMode(): SmoothingMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:433

##### Returns

`SmoothingMode`

***

### contourThickness

#### Get Signature

```ts
get contourThickness(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:445

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:543

##### Returns

`string`

***

### cursorPosition

#### Get Signature

```ts
get cursorPosition(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:328

##### Returns

`string`

***

### dragPanning

#### Get Signature

```ts
get dragPanning(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:340

##### Returns

`boolean`

***

### dynamicLayoutEnable

#### Get Signature

```ts
get dynamicLayoutEnable(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:753

##### Returns

`boolean`

***

### enabledLoggingEventNames

#### Get Signature

```ts
get enabledLoggingEventNames(): string[];
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:669

##### Returns

`string`\[]

***

### existLayoutMapping

#### Get Signature

```ts
get existLayoutMapping(): object;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:763

##### Returns

`object`

***

### fileFilteringType

#### Get Signature

```ts
get fileFilteringType(): FileFilteringType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:324

##### Returns

[`FileFilteringType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FileFilteringType.md)

***

### fileFilterMode

#### Get Signature

```ts
get fileFilterMode(): FileFilterMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:316

##### Returns

[`FileFilterMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/FileFilterMode.md)

***

### fileSortingString

#### Get Signature

```ts
get fileSortingString(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:320

##### Returns

`string`

***

### gpuTileCache

#### Get Signature

```ts
get gpuTileCache(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:606

##### Returns

`number`

***

### imageCompressionQuality

#### Get Signature

```ts
get imageCompressionQuality(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:598

##### Returns

`number`

***

### imageMultiPanelEnabled

#### Get Signature

```ts
get imageMultiPanelEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:693

##### Returns

`boolean`

***

### imagePanelColumns

#### Get Signature

```ts
get imagePanelColumns(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:701

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:697

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/ImagePanelMode.md)

***

### imagePanelRows

#### Get Signature

```ts
get imagePanelRows(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:705

##### Returns

`number`

***

### isCursorFrozen

#### Get Signature

```ts
get isCursorFrozen(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:665

##### Returns

`boolean`

***

### isHighDimPriority

#### Get Signature

```ts
get isHighDimPriority(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:758

##### Returns

`boolean`

***

### isPVAxesOrderReverse

#### Get Signature

```ts
get isPVAxesOrderReverse(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:634

##### Returns

`boolean`

***

### isRegionCornerMode

#### Get Signature

```ts
get isRegionCornerMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:661

##### Returns

`boolean`

***

### isSelectingAllLogEvents

#### Get Signature

```ts
get isSelectingAllLogEvents(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:638

##### Returns

`boolean`

***

### isSelectingIndeterminateLogEvents

#### Get Signature

```ts
get isSelectingIndeterminateLogEvents(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:642

##### Returns

`boolean`

***

### isZoomRAWMode

#### Get Signature

```ts
get isZoomRAWMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:657

##### Returns

`boolean`

***

### keepLastUsedFolder

#### Get Signature

```ts
get keepLastUsedFolder(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:367

##### Returns

`boolean`

***

### lastUsedFolder

#### Get Signature

```ts
get lastUsedFolder(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:371

##### Returns

`string`

***

### latestRelease

#### Get Signature

```ts
get latestRelease(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:744

##### Returns

`string`

***

### layout

#### Get Signature

```ts
get layout(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:748

##### Returns

`string`

***

### limitOverlayRedraw

#### Get Signature

```ts
get limitOverlayRedraw(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:689

##### Returns

`boolean`

***

### lowBandwidthMode

#### Get Signature

```ts
get lowBandwidthMode(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:622

##### Returns

`boolean`

***

### nanAlpha

#### Get Signature

```ts
get nanAlpha(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:408

##### Returns

`number`

***

### nanColorHex

#### Get Signature

```ts
get nanColorHex(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:404

##### Returns

`string`

***

### percentile

#### Get Signature

```ts
get percentile(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:392

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:685

##### Returns

`string`

***

### pixelGridVisible

#### Get Signature

```ts
get pixelGridVisible(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:681

##### Returns

`boolean`

***

### pointAnnotationShape

#### Get Signature

```ts
get pointAnnotationShape(): PointAnnotationShape;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:585

##### Returns

`PointAnnotationShape`

***

### pointAnnotationWidth

#### Get Signature

```ts
get pointAnnotationWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:589

##### Returns

`number`

***

### pvPreviewCubeSizeLimit

#### Get Signature

```ts
get pvPreviewCubeSizeLimit(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:630

##### Returns

`number`

***

### regionColor

#### Get Signature

```ts
get regionColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:548

##### Returns

`string`

***

### regionCreationMode

#### Get Signature

```ts
get regionCreationMode(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:564

##### Returns

`string`

***

### regionDashLength

#### Get Signature

```ts
get regionDashLength(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:556

##### Returns

`number`

***

### regionLineWidth

#### Get Signature

```ts
get regionLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:552

##### Returns

`number`

***

### regionSize

#### Get Signature

```ts
get regionSize(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:568

##### Returns

`number`

***

### regionType

#### Get Signature

```ts
get regionType(): RegionType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:560

##### Returns

`RegionType`

***

### scaling

#### Get Signature

```ts
get scaling(): FrameScaling;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:376

##### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

***

### scalingAlpha

#### Get Signature

```ts
get scalingAlpha(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:396

##### Returns

`number`

***

### scalingGamma

#### Get Signature

```ts
get scalingGamma(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:400

##### Returns

`number`

***

### spectralMatchingType

#### Get Signature

```ts
get spectralMatchingType(): SpectralType;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:344

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralType.md)

***

### statsPanelEnabled

#### Get Signature

```ts
get statsPanelEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:709

##### Returns

`boolean`

***

### statsPanelMode

#### Get Signature

```ts
get statsPanelMode(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:713

##### Returns

`number`

***

### stopAnimationPlaybackMinutes

#### Get Signature

```ts
get stopAnimationPlaybackMinutes(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:626

##### Returns

`number`

***

### streamContoursWhileZooming

#### Get Signature

```ts
get streamContoursWhileZooming(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:618

##### Returns

`boolean`

***

### systemTileCache

#### Get Signature

```ts
get systemTileCache(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:610

##### Returns

`number`

***

### telemetryConsentShown

#### Get Signature

```ts
get telemetryConsentShown(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:718

##### Returns

`boolean`

***

### telemetryLogging

#### Get Signature

```ts
get telemetryLogging(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:726

##### Returns

`boolean`

***

### telemetryMode

#### Get Signature

```ts
get telemetryMode(): TelemetryMode;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:722

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/TelemetryMode.md)

***

### telemetryUuid

#### Get Signature

```ts
get telemetryUuid(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:730

##### Returns

`string`

***

### textAnnotationLineWidth

#### Get Signature

```ts
get textAnnotationLineWidth(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:593

##### Returns

`number`

***

### theme

#### Get Signature

```ts
get theme(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:308

##### Returns

`string`

***

### transparentImageBackground

#### Get Signature

```ts
get transparentImageBackground(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:359

##### Returns

`boolean`

***

### useSmoothedBiasContrast

#### Get Signature

```ts
get useSmoothedBiasContrast(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:412

##### Returns

`boolean`

***

### vectorOverlayColor

#### Get Signature

```ts
get vectorOverlayColor(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:478

##### Returns

`string`

***

### vectorOverlayColormap

#### Get Signature

```ts
get vectorOverlayColormap(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:482

##### Returns

`string`

***

### vectorOverlayColormapEnabled

#### Get Signature

```ts
get vectorOverlayColormapEnabled(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:474

##### Returns

`boolean`

***

### vectorOverlayFractionalIntensity

#### Get Signature

```ts
get vectorOverlayFractionalIntensity(): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:466

##### Returns

`boolean`

***

### vectorOverlayPixelAveraging

#### Get Signature

```ts
get vectorOverlayPixelAveraging(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:462

##### Returns

`number`

***

### vectorOverlayThickness

#### Get Signature

```ts
get vectorOverlayThickness(): number;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:470

##### Returns

`number`

***

### wcsType

#### Get Signature

```ts
get wcsType(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:499

##### Returns

`string`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:332

##### Returns

`string`

***

### zoomPoint

#### Get Signature

```ts
get zoomPoint(): string;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:336

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): PreferenceStore;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:293

##### Returns

`PreferenceStore`

## Methods

### clearPreferences()

```ts
clearPreferences(keys): Generator<Promise<any>, void, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:807

Clear the preference setting of the selecting key

#### Parameters

##### keys

[`PreferenceKeys`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md)\[]

keys of [PreferenceKeys](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md)

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### fetchPreferences()

```ts
fetchPreferences(): Generator<Promise<any>, void, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:1015

Fetch the values of the preference keys

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### isEventLoggingEnabled()

```ts
isEventLoggingEnabled(eventType): boolean;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:647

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

Defined in: stores/PreferenceStore/PreferenceStore.ts:352

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/WCSMatchingType.md)

#### Returns

`boolean`

***

### resetAnnotationSettings()

```ts
resetAnnotationSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:940

Reset the annotation settings

#### Returns

`void`

***

### resetCatalogSettings()

```ts
resetCatalogSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:1001

Reset the catalog settings

#### Returns

`void`

***

### resetCompatibilitySettings()

```ts
resetCompatibilitySettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:976

Reset the compatibility settings

#### Returns

`void`

***

### resetContourConfigSettings()

```ts
resetContourConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:873

Reset the contour configuration settings

#### Returns

`void`

***

### resetGlobalSettings()

```ts
resetGlobalSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:834

Reset the Global preference settings

#### Returns

`void`

***

### resetLayoutSettings()

```ts
resetLayoutSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:926

Reset the layout settings

#### Returns

`void`

***

### resetLogEventSettings()

```ts
resetLogEventSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:994

Reset the log event setting

#### Returns

`void`

***

### resetOverlayConfigSettings()

```ts
resetOverlayConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:903

Reset the overlay configuration settings

#### Returns

`void`

***

### resetPerformanceSettings()

```ts
resetPerformanceSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:954

Reset the preference settings

#### Returns

`void`

***

### resetRegionSettings()

```ts
resetRegionSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:933

Reset the region settings

#### Returns

`void`

***

### resetRenderConfigSettings()

```ts
resetRenderConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:855

Reset the render configuration settings

#### Returns

`void`

***

### resetSilentSettings()

```ts
resetSilentSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:817

Reset the Silent preference settings

#### Returns

`void`

***

### resetTelemetrySettings()

```ts
resetTelemetrySettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:1008

Reset the telemetry settings

#### Returns

`void`

***

### resetVectorOverlayConfigSettings()

```ts
resetVectorOverlayConfigSettings(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:889

Reset the vector overlay configuration settings

#### Returns

`void`

***

### selectAllLogEvents()

```ts
selectAllLogEvents(): void;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:983

Reset the all log events

#### Returns

`void`

***

### setPreference()

```ts
setPreference(key, value): Generator<Promise<any>, any, unknown>;
```

Defined in: stores/PreferenceStore/PreferenceStore.ts:775

Sets the preference parameter

#### Parameters

##### key

[`PreferenceKeys`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md)

The enum of [PreferenceKeys](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md).

##### value

`any`

The given value to the preference key except [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#log_event) and [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#global_auto_wcs_matching). For [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#log_event), the input value should be an enum CARTA.EventType, functioning as a toggle for an element within the [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#log_event). For [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#global_auto_wcs_matching), the input value should be a [WCSMatchingType](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/WCSMatchingType.md) enum or a sum of the enums, functioning as an exclusive OR value for [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/PreferenceKeys.md#global_auto_wcs_matching).

#### Returns

`Generator`\<`Promise`\<`any`>, `any`, `unknown`>

false if the key or value is not valid; yield a result using [ApiService.Instance.setPreference](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/ApiService.md#setpreference)
