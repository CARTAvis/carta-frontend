> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PreferenceStore

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L200)

The store manages the preference setting

## Properties

### hasAipsBeamSupportForRestore

```ts
hasAipsBeamSupportForRestore: boolean | undefined = undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:845](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L845)

The AIPS beam support that a workspace restore opens an image with, in place of the preference. It is undefined while no
restore opens an image. The preference stays as it is.

***

### isCodeSnippetsEnabledForSession

```ts
isCodeSnippetsEnabledForSession: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:385](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L385)

Whether code snippets are on for this session only, while the preference is off. A workspace
restore turns this on when the workspace has the Snippet dialog open. A change of the
preference turns it off again.

***

### isPreferenceReady

```ts
isPreferenceReady: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L298)

Whether the preference data is initialized from the preference file or localStorage.

***

### preferences

```ts
preferences: Map<PreferenceKeys, any>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:210](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L210)

***

### sessionPreferences

```ts
sessionPreferences: Map<PreferenceKeys, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:217](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L217)

The values that a workspace restore applied for this session only, by key. Each value wins over
the stored preference, and the stored preferences do not change. When the user sets or resets a
preference, its session value is removed.

## Accessors

### animationCompressionQuality

#### Get Signature

```ts
get animationCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:672](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L672)

##### Returns

`number`

***

### annotationColor

#### Get Signature

```ts
get annotationColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:643](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L643)

##### Returns

`string`

***

### annotationDashLength

#### Get Signature

```ts
get annotationDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:651](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L651)

##### Returns

`number`

***

### annotationLineWidth

#### Get Signature

```ts
get annotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:647](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L647)

##### Returns

`number`

***

### areCodeSnippetsShown

#### Get Signature

```ts
get areCodeSnippetsShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L392)

Whether the menus offer code snippets: when the preference is on, or when they are on for this session.

##### Returns

`boolean`

***

### astColor

#### Get Signature

```ts
get astColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:553](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L553)

##### Returns

`string`

***

### autoWCSMatching

#### Get Signature

```ts
get autoWCSMatching(): WCSMatchingType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L341)

##### Returns

[`WCSMatchingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md)

***

### beamColor

#### Get Signature

```ts
get beamColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:597](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L597)

##### Returns

`string`

***

### beamType

#### Get Signature

```ts
get beamType(): BeamType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:601](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L601)

##### Returns

[`BeamType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BeamType.md)

***

### beamWidth

#### Get Signature

```ts
get beamWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:605](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L605)

##### Returns

`number`

***

### catalogDisplayedColumnSize

#### Get Signature

```ts
get catalogDisplayedColumnSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:743](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L743)

##### Returns

`number`

***

### catalogTableSeparatorPosition

#### Get Signature

```ts
get catalogTableSeparatorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:747](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L747)

##### Returns

`string`

***

### colorbarPosition

#### Get Signature

```ts
get colorbarPosition(): "right" | "top" | "bottom";
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L577)

##### Returns

`"right"` | `"top"` | `"bottom"`

***

### colorbarTicksDensity

#### Get Signature

```ts
get colorbarTicksDensity(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:585](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L585)

##### Returns

`number`

***

### colorbarWidth

#### Get Signature

```ts
get colorbarWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L581)

##### Returns

`number`

***

### colormap

#### Get Signature

```ts
get colormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:410](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L410)

##### Returns

`string`

***

### colormapHex

#### Get Signature

```ts
get colormapHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L418)

##### Returns

`string`

***

### colormapHexStart

#### Get Signature

```ts
get colormapHexStart(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L422)

##### Returns

`string`

***

### contourChunkSize

#### Get Signature

```ts
get contourChunkSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:519](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L519)

##### Returns

`number`

***

### contourColor

#### Get Signature

```ts
get contourColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:491](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L491)

##### Returns

`string`

***

### contourColormap

#### Get Signature

```ts
get contourColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:487](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L487)

##### Returns

`string`

***

### contourCompressionLevel

#### Get Signature

```ts
get contourCompressionLevel(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:515](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L515)

##### Returns

`number`

***

### contourControlMapWidth

#### Get Signature

```ts
get contourControlMapWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:684](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L684)

##### Returns

`number`

***

### contourDecimation

#### Get Signature

```ts
get contourDecimation(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:511](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L511)

##### Returns

`number`

***

### contourGeneratorType

#### Get Signature

```ts
get contourGeneratorType(): ContourGeneratorType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:475](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L475)

##### Returns

[`ContourGeneratorType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ContourGeneratorType.md)

***

### contourNumLevels

#### Get Signature

```ts
get contourNumLevels(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:503](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L503)

##### Returns

`number`

***

### contourSmoothingFactor

#### Get Signature

```ts
get contourSmoothingFactor(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:499](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L499)

##### Returns

`number`

***

### contourSmoothingMode

#### Get Signature

```ts
get contourSmoothingMode(): SmoothingMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:495](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L495)

##### Returns

`SmoothingMode`

***

### contourThickness

#### Get Signature

```ts
get contourThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:507](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L507)

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:609](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L609)

##### Returns

`string`

***

### cursorPosition

#### Get Signature

```ts
get cursorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L321)

##### Returns

`string`

***

### enabledLoggingEventNames

#### Get Signature

```ts
get enabledLoggingEventNames(): string[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:739](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L739)

##### Returns

`string`\[]

***

### existLayoutMapping

#### Get Signature

```ts
get existLayoutMapping(): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:871](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L871)

##### Returns

`object`

***

### extraStatistics

#### Get Signature

```ts
get extraStatistics(): StatsType[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:792](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L792)

The selected extra statistics, in the order of EXTRA_STATISTICS_TYPES. A group is selected when any of its types is saved.

##### Returns

`StatsType`\[]

***

### fileFilteringType

#### Get Signature

```ts
get fileFilteringType(): FileFilteringType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L317)

##### Returns

[`FileFilteringType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilteringType.md)

***

### fileFilterMode

#### Get Signature

```ts
get fileFilterMode(): FileFilterMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L309)

##### Returns

[`FileFilterMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilterMode.md)

***

### fileSortingString

#### Get Signature

```ts
get fileSortingString(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L313)

##### Returns

`string`

***

### gpuTileCache

#### Get Signature

```ts
get gpuTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L676)

##### Returns

`number`

***

### hasAipsBeamSupport

#### Get Signature

```ts
get hasAipsBeamSupport(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:837](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L837)

##### Returns

`boolean`

***

### hasSessionPreferences

#### Get Signature

```ts
get hasSessionPreferences(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L225)

Whether some preferences have a value for this session only.

##### Returns

`boolean`

***

### hasTelemetryConsentShown

#### Get Signature

```ts
get hasTelemetryConsentShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:820](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L820)

##### Returns

`boolean`

***

### hasTransparentImageBackground

#### Get Signature

```ts
get hasTransparentImageBackground(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:372](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L372)

##### Returns

`boolean`

***

### imageCompressionQuality

#### Get Signature

```ts
get imageCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:668](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L668)

##### Returns

`number`

***

### imagePanelColumns

#### Get Signature

```ts
get imagePanelColumns(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:775](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L775)

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:771](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L771)

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md)

***

### imagePanelRows

#### Get Signature

```ts
get imagePanelRows(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:779](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L779)

##### Returns

`number`

***

### imageViewRestFrameShiftMode

#### Get Signature

```ts
get imageViewRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L345)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### imageViewRestFrameVelocityConvention

#### Get Signature

```ts
get imageViewRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:350](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L350)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### isAstGridVisible

#### Get Signature

```ts
get isAstGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:557](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L557)

##### Returns

`boolean`

***

### isAstLabelsVisible

#### Get Signature

```ts
get isAstLabelsVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:561](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L561)

##### Returns

`boolean`

***

### isBeamVisible

#### Get Signature

```ts
get isBeamVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:593](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L593)

##### Returns

`boolean`

***

### isCodeSnippetsEnabled

#### Get Signature

```ts
get isCodeSnippetsEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L376)

##### Returns

`boolean`

***

### isColorbarInteractive

#### Get Signature

```ts
get isColorbarInteractive(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:573](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L573)

##### Returns

`boolean`

***

### isColorbarLabelVisible

#### Get Signature

```ts
get isColorbarLabelVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L589)

##### Returns

`boolean`

***

### isColorbarVisible

#### Get Signature

```ts
get isColorbarVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:569](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L569)

##### Returns

`boolean`

***

### isColormapInverted

#### Get Signature

```ts
get isColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L414)

##### Returns

`boolean`

***

### isContourColormapEnabled

#### Get Signature

```ts
get isContourColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:479](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L479)

##### Returns

`boolean`

***

### isContourColormapInverted

#### Get Signature

```ts
get isContourColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:483](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L483)

##### Returns

`boolean`

***

### isCursorFrozen

#### Get Signature

```ts
get isCursorFrozen(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:735](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L735)

##### Returns

`boolean`

***

### isDragPanning

#### Get Signature

```ts
get isDragPanning(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L333)

##### Returns

`boolean`

***

### isDynamicLayoutEnabled

#### Get Signature

```ts
get isDynamicLayoutEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:861](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L861)

##### Returns

`boolean`

***

### isHighDimPriority

#### Get Signature

```ts
get isHighDimPriority(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:866](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L866)

##### Returns

`boolean`

***

### isImageMultiPanelEnabled

#### Get Signature

```ts
get isImageMultiPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:767](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L767)

##### Returns

`boolean`

***

### isLowBandwidthMode

#### Get Signature

```ts
get isLowBandwidthMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:692](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L692)

##### Returns

`boolean`

***

### isPixelGridVisible

#### Get Signature

```ts
get isPixelGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:755](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L755)

##### Returns

`boolean`

***

### isPVAxesOrderReverse

#### Get Signature

```ts
get isPVAxesOrderReverse(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:704](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L704)

##### Returns

`boolean`

***

### isRegionCornerMode

#### Get Signature

```ts
get isRegionCornerMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:731](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L731)

##### Returns

`boolean`

***

### isSelectingAllLogEvents

#### Get Signature

```ts
get isSelectingAllLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:708](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L708)

##### Returns

`boolean`

***

### isSelectingIndeterminateLogEvents

#### Get Signature

```ts
get isSelectingIndeterminateLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:712](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L712)

##### Returns

`boolean`

***

### isStatsPanelEnabled

#### Get Signature

```ts
get isStatsPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:783](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L783)

##### Returns

`boolean`

***

### isTelemetryLogging

#### Get Signature

```ts
get isTelemetryLogging(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:828](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L828)

##### Returns

`boolean`

***

### isVectorOverlayColormapEnabled

#### Get Signature

```ts
get isVectorOverlayColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L536)

##### Returns

`boolean`

***

### isVectorOverlayColormapInverted

#### Get Signature

```ts
get isVectorOverlayColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:540](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L540)

##### Returns

`boolean`

***

### isVectorOverlayFractionalIntensity

#### Get Signature

```ts
get isVectorOverlayFractionalIntensity(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L528)

##### Returns

`boolean`

***

### isZoomRAWMode

#### Get Signature

```ts
get isZoomRAWMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:727](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L727)

##### Returns

`boolean`

***

### lastUsedFolder

#### Get Signature

```ts
get lastUsedFolder(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L400)

##### Returns

`string`

***

### latestRelease

#### Get Signature

```ts
get latestRelease(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:852](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L852)

##### Returns

`string`

***

### layout

#### Get Signature

```ts
get layout(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:856](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L856)

##### Returns

`string`

***

### nanColorHex

#### Get Signature

```ts
get nanColorHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:466](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L466)

##### Returns

`string`

***

### percentile

#### Get Signature

```ts
get percentile(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L426)

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:759](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L759)

##### Returns

`string`

***

### pointAnnotationShape

#### Get Signature

```ts
get pointAnnotationShape(): PointAnnotationShape;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:655](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L655)

##### Returns

`PointAnnotationShape`

***

### pointAnnotationWidth

#### Get Signature

```ts
get pointAnnotationWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:659](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L659)

##### Returns

`number`

***

### pvPreviewCubeSizeLimit

#### Get Signature

```ts
get pvPreviewCubeSizeLimit(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:700](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L700)

##### Returns

`number`

***

### regionColor

#### Get Signature

```ts
get regionColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:614](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L614)

##### Returns

`string`

***

### regionCreationMode

#### Get Signature

```ts
get regionCreationMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:630](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L630)

##### Returns

`string`

***

### regionDashLength

#### Get Signature

```ts
get regionDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:622](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L622)

##### Returns

`number`

***

### regionLineWidth

#### Get Signature

```ts
get regionLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:618](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L618)

##### Returns

`number`

***

### regionPasteOffsetUnit

#### Get Signature

```ts
get regionPasteOffsetUnit(): PasteOffsetUnit;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:638](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L638)

##### Returns

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PasteOffsetUnit.md)

***

### regionSize

#### Get Signature

```ts
get regionSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:634](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L634)

##### Returns

`number`

***

### regionType

#### Get Signature

```ts
get regionType(): RegionType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:626](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L626)

##### Returns

`RegionType`

***

### scaling

#### Get Signature

```ts
get scaling(): FrameScaling;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L405)

##### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

***

### scalingAlphaAsinh

#### Get Signature

```ts
get scalingAlphaAsinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:442](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L442)

##### Returns

`number`

***

### scalingAlphaLog

#### Get Signature

```ts
get scalingAlphaLog(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L430)

##### Returns

`number`

***

### scalingAlphaPower

#### Get Signature

```ts
get scalingAlphaPower(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:434](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L434)

##### Returns

`number`

***

### scalingAlphaSinh

#### Get Signature

```ts
get scalingAlphaSinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:438](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L438)

##### Returns

`number`

***

### scalingGamma

#### Get Signature

```ts
get scalingGamma(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:446](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L446)

##### Returns

`number`

***

### shouldAutoLaunch

#### Get Signature

```ts
get shouldAutoLaunch(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L305)

##### Returns

`boolean`

***

### shouldAutoSelectImageOverlayCoordinateColumns

#### Get Signature

```ts
get shouldAutoSelectImageOverlayCoordinateColumns(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:751](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L751)

##### Returns

`boolean`

***

### shouldCheckNewRelease

#### Get Signature

```ts
get shouldCheckNewRelease(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:848](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L848)

##### Returns

`boolean`

***

### shouldKeepLastUsedFolder

#### Get Signature

```ts
get shouldKeepLastUsedFolder(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L396)

##### Returns

`boolean`

***

### shouldLimitOverlayRedraw

#### Get Signature

```ts
get shouldLimitOverlayRedraw(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:763](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L763)

##### Returns

`boolean`

***

### shouldStreamContoursWhileZooming

#### Get Signature

```ts
get shouldStreamContoursWhileZooming(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:688](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L688)

##### Returns

`boolean`

***

### shouldUseSmoothedBiasContrast

#### Get Signature

```ts
get shouldUseSmoothedBiasContrast(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:470](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L470)

##### Returns

`boolean`

***

### spectralMatchingType

#### Get Signature

```ts
get spectralMatchingType(): SpectralType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L337)

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

***

### spectralProfilerRestFrameShiftMode

#### Get Signature

```ts
get spectralProfilerRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:355](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L355)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### spectralProfilerRestFrameVelocityConvention

#### Get Signature

```ts
get spectralProfilerRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:360](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L360)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### statistics

#### Get Signature

```ts
get statistics(): any[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:802](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L802)

The standard statistics followed by the selected extra statistics

##### Returns

`any`\[]

***

### statsPanelMode

#### Get Signature

```ts
get statsPanelMode(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:787](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L787)

##### Returns

`number`

***

### stopAnimationPlaybackMinutes

#### Get Signature

```ts
get stopAnimationPlaybackMinutes(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:696](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L696)

##### Returns

`number`

***

### systemTileCache

#### Get Signature

```ts
get systemTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L680)

##### Returns

`number`

***

### telemetryMode

#### Get Signature

```ts
get telemetryMode(): TelemetryMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:824](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L824)

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

***

### telemetryUuid

#### Get Signature

```ts
get telemetryUuid(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:832](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L832)

##### Returns

`string`

***

### textAnnotationLineWidth

#### Get Signature

```ts
get textAnnotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:663](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L663)

##### Returns

`number`

***

### theme

#### Get Signature

```ts
get theme(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L301)

##### Returns

`string`

***

### vectorOverlayColor

#### Get Signature

```ts
get vectorOverlayColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:544](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L544)

##### Returns

`string`

***

### vectorOverlayColormap

#### Get Signature

```ts
get vectorOverlayColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:548](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L548)

##### Returns

`string`

***

### vectorOverlayPixelAveraging

#### Get Signature

```ts
get vectorOverlayPixelAveraging(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:524](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L524)

##### Returns

`number`

***

### vectorOverlayThickness

#### Get Signature

```ts
get vectorOverlayThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:532](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L532)

##### Returns

`number`

***

### wcsType

#### Get Signature

```ts
get wcsType(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:565](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L565)

##### Returns

`string`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L325)

##### Returns

`string`

***

### zoomPoint

#### Get Signature

```ts
get zoomPoint(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L329)

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): PreferenceStore;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L203)

##### Returns

`PreferenceStore`

## Methods

### applySessionPreferences()

```ts
applySessionPreferences(values): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L238)

Applies the preferences that a workspace saved, for this session only, in place of the session
values that a previous workspace applied. Only a value that differs from the user's own value
is kept. A key that a workspace does not save, or a value that the preference does not accept,
is left out.

#### Parameters

##### values

`unknown`

the saved values by key. Undefined clears the session values, as for a workspace that saved none.

#### Returns

`object`

the keys that were left out.

##### rejectedKeys

```ts
rejectedKeys: string[];
```

***

### clearPreferences()

```ts
clearPreferences(keys): Generator<Promise<any>, void, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:934](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L934)

Clear the preference setting of the selecting key

#### Parameters

##### keys

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)\[]

keys of [PreferenceKeys](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### clearSessionPreferences()

```ts
clearSessionPreferences(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L272)

Removes every session value, so that the user's own preferences are in effect again.

#### Returns

`void`

***

### clearSessionValues()

```ts
clearSessionValues(keys): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:277](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L277)

Removes the session values of the given keys, so that the user's own values are in effect for them.

#### Parameters

##### keys

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)\[]

#### Returns

`void`

***

### fetchPreferences()

```ts
fetchPreferences(): Generator<Promise<any>, void, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1167](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1167)

Fetch the values of the preference keys

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### getMaxConstraint()

```ts
getMaxConstraint(key): number | undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L291)

Get the maximum constraint from the schema for a preference key

#### Parameters

##### key

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)

#### Returns

`number` | `undefined`

***

### getMinConstraint()

```ts
getMinConstraint(key): number | undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L284)

Get the minimum constraint from the schema for a preference key

#### Parameters

##### key

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)

#### Returns

`number` | `undefined`

***

### getScalingParameter()

```ts
getScalingParameter(scaling): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:450](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L450)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

`number`

***

### isEventLoggingEnabled()

```ts
isEventLoggingEnabled(eventType): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:717](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L717)

#### Parameters

##### eventType

`EventType`

#### Returns

`boolean`

***

### isExtraStatisticsGroupSelected()

```ts
isExtraStatisticsGroupSelected(types): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:807](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L807)

#### Parameters

##### types

`StatsType`\[]

#### Returns

`boolean`

***

### isWCSMatchingEnabled()

```ts
isWCSMatchingEnabled(matchingType): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L365)

#### Parameters

##### matchingType

[`WCSMatchingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md)

#### Returns

`boolean`

***

### resetAnnotationSettings()

```ts
resetAnnotationSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1089](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1089)

Reset the annotation settings

#### Returns

`void`

***

### resetCatalogSettings()

```ts
resetCatalogSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1149](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1149)

Reset the catalog settings

#### Returns

`void`

***

### resetCompatibilitySettings()

```ts
resetCompatibilitySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1124](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1124)

Reset the compatibility settings

#### Returns

`void`

***

### resetContourConfigSettings()

```ts
resetContourConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1012](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1012)

Reset the contour configuration settings

#### Returns

`void`

***

### resetGlobalSettings()

```ts
resetGlobalSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:969](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L969)

Reset the Global preference settings

#### Returns

`void`

***

### resetLayoutSettings()

```ts
resetLayoutSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1067](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1067)

Reset the layout settings

#### Returns

`void`

***

### resetLogEventSettings()

```ts
resetLogEventSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1142](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1142)

Reset the log event setting

#### Returns

`void`

***

### resetOverlayConfigSettings()

```ts
resetOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1044](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1044)

Reset the overlay configuration settings

#### Returns

`void`

***

### resetPerformanceSettings()

```ts
resetPerformanceSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1103](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1103)

Reset the preference settings

#### Returns

`void`

***

### resetRegionSettings()

```ts
resetRegionSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1074](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1074)

Reset the region settings

#### Returns

`void`

***

### resetRenderConfigSettings()

```ts
resetRenderConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:990](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L990)

Reset the render configuration settings

#### Returns

`void`

***

### resetSilentSettings()

```ts
resetSilentSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:948](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L948)

Reset the Silent preference settings

#### Returns

`void`

***

### resetStatisticsSettings()

```ts
resetStatisticsSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1153](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1153)

#### Returns

`void`

***

### resetTelemetrySettings()

```ts
resetTelemetrySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1160](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1160)

Reset the telemetry settings

#### Returns

`void`

***

### resetVectorOverlayConfigSettings()

```ts
resetVectorOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1029](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1029)

Reset the vector overlay configuration settings

#### Returns

`void`

***

### selectAllLogEvents()

```ts
selectAllLogEvents(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1131](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L1131)

Reset the all log events

#### Returns

`void`

***

### setCodeSnippetsEnabledForSession()

```ts
setCodeSnippetsEnabledForSession(isEnabled): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L387)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setPreference()

```ts
setPreference(key, value): Generator<Promise<any>, any, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:883](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L883)

Sets the preference parameter

#### Parameters

##### key

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)

The enum of [PreferenceKeys](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md).

##### value

`any`

The given value to the preference key except [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#log_event) and [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching). For [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#log_event), the input value should be an enum CARTA.EventType, functioning as a toggle for an element within the [PreferenceKeys.LOG_EVENT](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#log_event). For [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching), the input value should be a [WCSMatchingType](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md) enum or a sum of the enums, functioning as an exclusive OR value for [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md#global_auto_wcs_matching).

#### Returns

`Generator`\<`Promise`\<`any`>, `any`, `unknown`>

false if the key or value is not valid; yield a result using [ApiService.Instance.setPreference](https://cartavis.org/carta-frontend/next/api/services/classes/ApiService.md#setpreference)

***

### toggleExtraStatisticsGroup()

```ts
toggleExtraStatisticsGroup(types): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:811](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/PreferenceStore/PreferenceStore.ts#L811)

#### Parameters

##### types

`StatsType`\[]

#### Returns

`void`
