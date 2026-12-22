> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PreferenceStore

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L178)

The store manages the preference setting

## Properties

### hasAipsBeamSupportForRestore

```ts
hasAipsBeamSupportForRestore: boolean | undefined = undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:795](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L795)

The AIPS beam support that a workspace restore opens an image with, in place of the preference. It is undefined while no
restore opens an image. The preference stays as it is.

***

### isCodeSnippetsEnabledForSession

```ts
isCodeSnippetsEnabledForSession: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:363](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L363)

Whether code snippets are on for this session only, while the preference is off. A workspace
restore turns this on when the workspace has the Snippet dialog open. A change of the
preference turns it off again.

***

### isPreferenceReady

```ts
isPreferenceReady: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L276)

Whether the preference data is initialized from the preference file or localStorage.

***

### preferences

```ts
preferences: Map<PreferenceKeys, any>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L188)

***

### sessionPreferences

```ts
sessionPreferences: Map<PreferenceKeys, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L195)

The values that a workspace restore applied for this session only, by key. Each value wins over
the stored preference, and the stored preferences do not change. When the user sets or resets a
preference, its session value is removed.

## Accessors

### animationCompressionQuality

#### Get Signature

```ts
get animationCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:650](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L650)

##### Returns

`number`

***

### annotationColor

#### Get Signature

```ts
get annotationColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:621](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L621)

##### Returns

`string`

***

### annotationDashLength

#### Get Signature

```ts
get annotationDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:629](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L629)

##### Returns

`number`

***

### annotationLineWidth

#### Get Signature

```ts
get annotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:625](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L625)

##### Returns

`number`

***

### areCodeSnippetsShown

#### Get Signature

```ts
get areCodeSnippetsShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L370)

Whether the menus offer code snippets: when the preference is on, or when they are on for this session.

##### Returns

`boolean`

***

### astColor

#### Get Signature

```ts
get astColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:531](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L531)

##### Returns

`string`

***

### autoWCSMatching

#### Get Signature

```ts
get autoWCSMatching(): WCSMatchingType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L319)

##### Returns

[`WCSMatchingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md)

***

### beamColor

#### Get Signature

```ts
get beamColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:575](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L575)

##### Returns

`string`

***

### beamType

#### Get Signature

```ts
get beamType(): BeamType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L579)

##### Returns

[`BeamType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BeamType.md)

***

### beamWidth

#### Get Signature

```ts
get beamWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L583)

##### Returns

`number`

***

### catalogDisplayedColumnSize

#### Get Signature

```ts
get catalogDisplayedColumnSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:721](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L721)

##### Returns

`number`

***

### catalogTableSeparatorPosition

#### Get Signature

```ts
get catalogTableSeparatorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L725)

##### Returns

`string`

***

### colorbarPosition

#### Get Signature

```ts
get colorbarPosition(): "right" | "top" | "bottom";
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:555](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L555)

##### Returns

`"right"` | `"top"` | `"bottom"`

***

### colorbarTicksDensity

#### Get Signature

```ts
get colorbarTicksDensity(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L563)

##### Returns

`number`

***

### colorbarWidth

#### Get Signature

```ts
get colorbarWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:559](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L559)

##### Returns

`number`

***

### colormap

#### Get Signature

```ts
get colormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:388](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L388)

##### Returns

`string`

***

### colormapHex

#### Get Signature

```ts
get colormapHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L396)

##### Returns

`string`

***

### colormapHexStart

#### Get Signature

```ts
get colormapHexStart(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L400)

##### Returns

`string`

***

### contourChunkSize

#### Get Signature

```ts
get contourChunkSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:497](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L497)

##### Returns

`number`

***

### contourColor

#### Get Signature

```ts
get contourColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L469)

##### Returns

`string`

***

### contourColormap

#### Get Signature

```ts
get contourColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L465)

##### Returns

`string`

***

### contourCompressionLevel

#### Get Signature

```ts
get contourCompressionLevel(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L493)

##### Returns

`number`

***

### contourControlMapWidth

#### Get Signature

```ts
get contourControlMapWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:662](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L662)

##### Returns

`number`

***

### contourDecimation

#### Get Signature

```ts
get contourDecimation(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L489)

##### Returns

`number`

***

### contourGeneratorType

#### Get Signature

```ts
get contourGeneratorType(): ContourGeneratorType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:453](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L453)

##### Returns

[`ContourGeneratorType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ContourGeneratorType.md)

***

### contourNumLevels

#### Get Signature

```ts
get contourNumLevels(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L481)

##### Returns

`number`

***

### contourSmoothingFactor

#### Get Signature

```ts
get contourSmoothingFactor(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:477](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L477)

##### Returns

`number`

***

### contourSmoothingMode

#### Get Signature

```ts
get contourSmoothingMode(): SmoothingMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L473)

##### Returns

`SmoothingMode`

***

### contourThickness

#### Get Signature

```ts
get contourThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L485)

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:587](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L587)

##### Returns

`string`

***

### cursorPosition

#### Get Signature

```ts
get cursorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L299)

##### Returns

`string`

***

### enabledLoggingEventNames

#### Get Signature

```ts
get enabledLoggingEventNames(): string[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:717](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L717)

##### Returns

`string`\[]

***

### existLayoutMapping

#### Get Signature

```ts
get existLayoutMapping(): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:821](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L821)

##### Returns

`object`

***

### fileFilteringType

#### Get Signature

```ts
get fileFilteringType(): FileFilteringType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L295)

##### Returns

[`FileFilteringType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilteringType.md)

***

### fileFilterMode

#### Get Signature

```ts
get fileFilterMode(): FileFilterMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L287)

##### Returns

[`FileFilterMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilterMode.md)

***

### fileSortingString

#### Get Signature

```ts
get fileSortingString(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L291)

##### Returns

`string`

***

### gpuTileCache

#### Get Signature

```ts
get gpuTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:654](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L654)

##### Returns

`number`

***

### hasAipsBeamSupport

#### Get Signature

```ts
get hasAipsBeamSupport(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:787](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L787)

##### Returns

`boolean`

***

### hasSessionPreferences

#### Get Signature

```ts
get hasSessionPreferences(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L203)

Whether some preferences have a value for this session only.

##### Returns

`boolean`

***

### hasTelemetryConsentShown

#### Get Signature

```ts
get hasTelemetryConsentShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:770](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L770)

##### Returns

`boolean`

***

### hasTransparentImageBackground

#### Get Signature

```ts
get hasTransparentImageBackground(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:350](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L350)

##### Returns

`boolean`

***

### imageCompressionQuality

#### Get Signature

```ts
get imageCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:646](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L646)

##### Returns

`number`

***

### imagePanelColumns

#### Get Signature

```ts
get imagePanelColumns(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:753](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L753)

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:749](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L749)

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md)

***

### imagePanelRows

#### Get Signature

```ts
get imagePanelRows(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:757](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L757)

##### Returns

`number`

***

### imageViewRestFrameShiftMode

#### Get Signature

```ts
get imageViewRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L323)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### imageViewRestFrameVelocityConvention

#### Get Signature

```ts
get imageViewRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L328)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### isAstGridVisible

#### Get Signature

```ts
get isAstGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:535](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L535)

##### Returns

`boolean`

***

### isAstLabelsVisible

#### Get Signature

```ts
get isAstLabelsVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:539](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L539)

##### Returns

`boolean`

***

### isBeamVisible

#### Get Signature

```ts
get isBeamVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:571](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L571)

##### Returns

`boolean`

***

### isCodeSnippetsEnabled

#### Get Signature

```ts
get isCodeSnippetsEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L354)

##### Returns

`boolean`

***

### isColorbarInteractive

#### Get Signature

```ts
get isColorbarInteractive(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:551](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L551)

##### Returns

`boolean`

***

### isColorbarLabelVisible

#### Get Signature

```ts
get isColorbarLabelVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:567](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L567)

##### Returns

`boolean`

***

### isColorbarVisible

#### Get Signature

```ts
get isColorbarVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:547](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L547)

##### Returns

`boolean`

***

### isColormapInverted

#### Get Signature

```ts
get isColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L392)

##### Returns

`boolean`

***

### isContourColormapEnabled

#### Get Signature

```ts
get isContourColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L457)

##### Returns

`boolean`

***

### isContourColormapInverted

#### Get Signature

```ts
get isContourColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:461](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L461)

##### Returns

`boolean`

***

### isCursorFrozen

#### Get Signature

```ts
get isCursorFrozen(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:713](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L713)

##### Returns

`boolean`

***

### isDragPanning

#### Get Signature

```ts
get isDragPanning(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L311)

##### Returns

`boolean`

***

### isDynamicLayoutEnabled

#### Get Signature

```ts
get isDynamicLayoutEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:811](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L811)

##### Returns

`boolean`

***

### isHighDimPriority

#### Get Signature

```ts
get isHighDimPriority(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:816](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L816)

##### Returns

`boolean`

***

### isImageMultiPanelEnabled

#### Get Signature

```ts
get isImageMultiPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:745](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L745)

##### Returns

`boolean`

***

### isLowBandwidthMode

#### Get Signature

```ts
get isLowBandwidthMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:670](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L670)

##### Returns

`boolean`

***

### isPixelGridVisible

#### Get Signature

```ts
get isPixelGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:733](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L733)

##### Returns

`boolean`

***

### isPVAxesOrderReverse

#### Get Signature

```ts
get isPVAxesOrderReverse(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:682](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L682)

##### Returns

`boolean`

***

### isRegionCornerMode

#### Get Signature

```ts
get isRegionCornerMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:709](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L709)

##### Returns

`boolean`

***

### isSelectingAllLogEvents

#### Get Signature

```ts
get isSelectingAllLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:686](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L686)

##### Returns

`boolean`

***

### isSelectingIndeterminateLogEvents

#### Get Signature

```ts
get isSelectingIndeterminateLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:690](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L690)

##### Returns

`boolean`

***

### isStatsPanelEnabled

#### Get Signature

```ts
get isStatsPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:761](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L761)

##### Returns

`boolean`

***

### isTelemetryLogging

#### Get Signature

```ts
get isTelemetryLogging(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:778](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L778)

##### Returns

`boolean`

***

### isVectorOverlayColormapEnabled

#### Get Signature

```ts
get isVectorOverlayColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:514](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L514)

##### Returns

`boolean`

***

### isVectorOverlayColormapInverted

#### Get Signature

```ts
get isVectorOverlayColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:518](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L518)

##### Returns

`boolean`

***

### isVectorOverlayFractionalIntensity

#### Get Signature

```ts
get isVectorOverlayFractionalIntensity(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:506](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L506)

##### Returns

`boolean`

***

### isZoomRAWMode

#### Get Signature

```ts
get isZoomRAWMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:705](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L705)

##### Returns

`boolean`

***

### lastUsedFolder

#### Get Signature

```ts
get lastUsedFolder(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:378](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L378)

##### Returns

`string`

***

### latestRelease

#### Get Signature

```ts
get latestRelease(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:802](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L802)

##### Returns

`string`

***

### layout

#### Get Signature

```ts
get layout(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L806)

##### Returns

`string`

***

### nanColorHex

#### Get Signature

```ts
get nanColorHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:444](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L444)

##### Returns

`string`

***

### percentile

#### Get Signature

```ts
get percentile(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L404)

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:737](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L737)

##### Returns

`string`

***

### pointAnnotationShape

#### Get Signature

```ts
get pointAnnotationShape(): PointAnnotationShape;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:633](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L633)

##### Returns

`PointAnnotationShape`

***

### pointAnnotationWidth

#### Get Signature

```ts
get pointAnnotationWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:637](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L637)

##### Returns

`number`

***

### pvPreviewCubeSizeLimit

#### Get Signature

```ts
get pvPreviewCubeSizeLimit(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L678)

##### Returns

`number`

***

### regionColor

#### Get Signature

```ts
get regionColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:592](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L592)

##### Returns

`string`

***

### regionCreationMode

#### Get Signature

```ts
get regionCreationMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:608](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L608)

##### Returns

`string`

***

### regionDashLength

#### Get Signature

```ts
get regionDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:600](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L600)

##### Returns

`number`

***

### regionLineWidth

#### Get Signature

```ts
get regionLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:596](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L596)

##### Returns

`number`

***

### regionPasteOffsetUnit

#### Get Signature

```ts
get regionPasteOffsetUnit(): PasteOffsetUnit;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L616)

##### Returns

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PasteOffsetUnit.md)

***

### regionSize

#### Get Signature

```ts
get regionSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:612](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L612)

##### Returns

`number`

***

### regionType

#### Get Signature

```ts
get regionType(): RegionType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L604)

##### Returns

`RegionType`

***

### scaling

#### Get Signature

```ts
get scaling(): FrameScaling;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:383](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L383)

##### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

***

### scalingAlphaAsinh

#### Get Signature

```ts
get scalingAlphaAsinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L420)

##### Returns

`number`

***

### scalingAlphaLog

#### Get Signature

```ts
get scalingAlphaLog(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L408)

##### Returns

`number`

***

### scalingAlphaPower

#### Get Signature

```ts
get scalingAlphaPower(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:412](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L412)

##### Returns

`number`

***

### scalingAlphaSinh

#### Get Signature

```ts
get scalingAlphaSinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L416)

##### Returns

`number`

***

### scalingGamma

#### Get Signature

```ts
get scalingGamma(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L424)

##### Returns

`number`

***

### shouldAutoLaunch

#### Get Signature

```ts
get shouldAutoLaunch(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L283)

##### Returns

`boolean`

***

### shouldAutoSelectImageOverlayCoordinateColumns

#### Get Signature

```ts
get shouldAutoSelectImageOverlayCoordinateColumns(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L729)

##### Returns

`boolean`

***

### shouldCheckNewRelease

#### Get Signature

```ts
get shouldCheckNewRelease(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:798](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L798)

##### Returns

`boolean`

***

### shouldKeepLastUsedFolder

#### Get Signature

```ts
get shouldKeepLastUsedFolder(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:374](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L374)

##### Returns

`boolean`

***

### shouldLimitOverlayRedraw

#### Get Signature

```ts
get shouldLimitOverlayRedraw(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L741)

##### Returns

`boolean`

***

### shouldStreamContoursWhileZooming

#### Get Signature

```ts
get shouldStreamContoursWhileZooming(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:666](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L666)

##### Returns

`boolean`

***

### shouldUseSmoothedBiasContrast

#### Get Signature

```ts
get shouldUseSmoothedBiasContrast(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L448)

##### Returns

`boolean`

***

### spectralMatchingType

#### Get Signature

```ts
get spectralMatchingType(): SpectralType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L315)

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

***

### spectralProfilerRestFrameShiftMode

#### Get Signature

```ts
get spectralProfilerRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L333)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### spectralProfilerRestFrameVelocityConvention

#### Get Signature

```ts
get spectralProfilerRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L338)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### statsPanelMode

#### Get Signature

```ts
get statsPanelMode(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:765](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L765)

##### Returns

`number`

***

### stopAnimationPlaybackMinutes

#### Get Signature

```ts
get stopAnimationPlaybackMinutes(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L674)

##### Returns

`number`

***

### systemTileCache

#### Get Signature

```ts
get systemTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:658](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L658)

##### Returns

`number`

***

### telemetryMode

#### Get Signature

```ts
get telemetryMode(): TelemetryMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:774](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L774)

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

***

### telemetryUuid

#### Get Signature

```ts
get telemetryUuid(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:782](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L782)

##### Returns

`string`

***

### textAnnotationLineWidth

#### Get Signature

```ts
get textAnnotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:641](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L641)

##### Returns

`number`

***

### theme

#### Get Signature

```ts
get theme(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L279)

##### Returns

`string`

***

### vectorOverlayColor

#### Get Signature

```ts
get vectorOverlayColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:522](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L522)

##### Returns

`string`

***

### vectorOverlayColormap

#### Get Signature

```ts
get vectorOverlayColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:526](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L526)

##### Returns

`string`

***

### vectorOverlayPixelAveraging

#### Get Signature

```ts
get vectorOverlayPixelAveraging(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:502](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L502)

##### Returns

`number`

***

### vectorOverlayThickness

#### Get Signature

```ts
get vectorOverlayThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:510](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L510)

##### Returns

`number`

***

### wcsType

#### Get Signature

```ts
get wcsType(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:543](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L543)

##### Returns

`string`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L303)

##### Returns

`string`

***

### zoomPoint

#### Get Signature

```ts
get zoomPoint(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L307)

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): PreferenceStore;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:181](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L181)

##### Returns

`PreferenceStore`

## Methods

### applySessionPreferences()

```ts
applySessionPreferences(values): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L216)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:884](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L884)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L250)

Removes every session value, so that the user's own preferences are in effect again.

#### Returns

`void`

***

### clearSessionValues()

```ts
clearSessionValues(keys): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L255)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1113](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1113)

Fetch the values of the preference keys

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### getMaxConstraint()

```ts
getMaxConstraint(key): number | undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L269)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L262)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:428](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L428)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:695](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L695)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L343)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1039](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1039)

Reset the annotation settings

#### Returns

`void`

***

### resetCatalogSettings()

```ts
resetCatalogSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1099](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1099)

Reset the catalog settings

#### Returns

`void`

***

### resetCompatibilitySettings()

```ts
resetCompatibilitySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1074](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1074)

Reset the compatibility settings

#### Returns

`void`

***

### resetContourConfigSettings()

```ts
resetContourConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:962](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L962)

Reset the contour configuration settings

#### Returns

`void`

***

### resetGlobalSettings()

```ts
resetGlobalSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:919](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L919)

Reset the Global preference settings

#### Returns

`void`

***

### resetLayoutSettings()

```ts
resetLayoutSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1017](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1017)

Reset the layout settings

#### Returns

`void`

***

### resetLogEventSettings()

```ts
resetLogEventSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1092](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1092)

Reset the log event setting

#### Returns

`void`

***

### resetOverlayConfigSettings()

```ts
resetOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:994](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L994)

Reset the overlay configuration settings

#### Returns

`void`

***

### resetPerformanceSettings()

```ts
resetPerformanceSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1053](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1053)

Reset the preference settings

#### Returns

`void`

***

### resetRegionSettings()

```ts
resetRegionSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1024](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1024)

Reset the region settings

#### Returns

`void`

***

### resetRenderConfigSettings()

```ts
resetRenderConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:940](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L940)

Reset the render configuration settings

#### Returns

`void`

***

### resetSilentSettings()

```ts
resetSilentSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:898](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L898)

Reset the Silent preference settings

#### Returns

`void`

***

### resetTelemetrySettings()

```ts
resetTelemetrySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1106](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1106)

Reset the telemetry settings

#### Returns

`void`

***

### resetVectorOverlayConfigSettings()

```ts
resetVectorOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:979](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L979)

Reset the vector overlay configuration settings

#### Returns

`void`

***

### selectAllLogEvents()

```ts
selectAllLogEvents(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1081](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L1081)

Reset the all log events

#### Returns

`void`

***

### setCodeSnippetsEnabledForSession()

```ts
setCodeSnippetsEnabledForSession(isEnabled): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L365)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:833](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/PreferenceStore/PreferenceStore.ts#L833)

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
