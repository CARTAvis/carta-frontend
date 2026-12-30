> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: PreferenceStore

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L201)

The store manages the preference setting

## Properties

### hasAipsBeamSupportForRestore

```ts
hasAipsBeamSupportForRestore: boolean | undefined = undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:847](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L847)

The AIPS beam support that a workspace restore opens an image with, in place of the preference. It is undefined while no
restore opens an image. The preference stays as it is.

***

### isCodeSnippetsEnabledForSession

```ts
isCodeSnippetsEnabledForSession: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L387)

Whether code snippets are on for this session only, while the preference is off. A workspace
restore turns this on when the workspace has the Snippet dialog open. A change of the
preference turns it off again.

***

### isPreferenceReady

```ts
isPreferenceReady: boolean = false;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L299)

Whether the preference data is initialized from the preference file or localStorage.

***

### preferences

```ts
preferences: Map<PreferenceKeys, any>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L211)

***

### sessionPreferences

```ts
sessionPreferences: Map<PreferenceKeys, unknown>;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:218](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L218)

The values that a workspace restore applied for this session only, by key. Each value wins over
the stored preference, and the stored preferences do not change. When the user sets or resets a
preference, its session value is removed.

## Accessors

### animationCompressionQuality

#### Get Signature

```ts
get animationCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:674](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L674)

##### Returns

`number`

***

### annotationColor

#### Get Signature

```ts
get annotationColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:645](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L645)

##### Returns

`string`

***

### annotationDashLength

#### Get Signature

```ts
get annotationDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:653](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L653)

##### Returns

`number`

***

### annotationLineWidth

#### Get Signature

```ts
get annotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:649](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L649)

##### Returns

`number`

***

### areCodeSnippetsShown

#### Get Signature

```ts
get areCodeSnippetsShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:394](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L394)

Whether the menus offer code snippets: when the preference is on, or when they are on for this session.

##### Returns

`boolean`

***

### astColor

#### Get Signature

```ts
get astColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:555](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L555)

##### Returns

`string`

***

### autoWCSMatching

#### Get Signature

```ts
get autoWCSMatching(): WCSMatchingType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L343)

##### Returns

[`WCSMatchingType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/WCSMatchingType.md)

***

### beamColor

#### Get Signature

```ts
get beamColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:599](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L599)

##### Returns

`string`

***

### beamType

#### Get Signature

```ts
get beamType(): BeamType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L603)

##### Returns

[`BeamType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/BeamType.md)

***

### beamWidth

#### Get Signature

```ts
get beamWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:607](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L607)

##### Returns

`number`

***

### catalogDisplayedColumnSize

#### Get Signature

```ts
get catalogDisplayedColumnSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:745](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L745)

##### Returns

`number`

***

### catalogTableSeparatorPosition

#### Get Signature

```ts
get catalogTableSeparatorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:749](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L749)

##### Returns

`string`

***

### colorbarPosition

#### Get Signature

```ts
get colorbarPosition(): "right" | "top" | "bottom";
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L579)

##### Returns

`"right"` | `"top"` | `"bottom"`

***

### colorbarTicksDensity

#### Get Signature

```ts
get colorbarTicksDensity(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:587](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L587)

##### Returns

`number`

***

### colorbarWidth

#### Get Signature

```ts
get colorbarWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L583)

##### Returns

`number`

***

### colormap

#### Get Signature

```ts
get colormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:412](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L412)

##### Returns

`string`

***

### colormapHex

#### Get Signature

```ts
get colormapHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L420)

##### Returns

`string`

***

### colormapHexStart

#### Get Signature

```ts
get colormapHexStart(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L424)

##### Returns

`string`

***

### contourChunkSize

#### Get Signature

```ts
get contourChunkSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:521](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L521)

##### Returns

`number`

***

### contourColor

#### Get Signature

```ts
get contourColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L493)

##### Returns

`string`

***

### contourColormap

#### Get Signature

```ts
get contourColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L489)

##### Returns

`string`

***

### contourCompressionLevel

#### Get Signature

```ts
get contourCompressionLevel(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:517](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L517)

##### Returns

`number`

***

### contourControlMapWidth

#### Get Signature

```ts
get contourControlMapWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:686](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L686)

##### Returns

`number`

***

### contourDecimation

#### Get Signature

```ts
get contourDecimation(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:513](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L513)

##### Returns

`number`

***

### contourGeneratorType

#### Get Signature

```ts
get contourGeneratorType(): ContourGeneratorType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:477](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L477)

##### Returns

[`ContourGeneratorType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ContourGeneratorType.md)

***

### contourNumLevels

#### Get Signature

```ts
get contourNumLevels(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:505](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L505)

##### Returns

`number`

***

### contourSmoothingFactor

#### Get Signature

```ts
get contourSmoothingFactor(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:501](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L501)

##### Returns

`number`

***

### contourSmoothingMode

#### Get Signature

```ts
get contourSmoothingMode(): SmoothingMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:497](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L497)

##### Returns

`SmoothingMode`

***

### contourThickness

#### Get Signature

```ts
get contourThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:509](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L509)

##### Returns

`number`

***

### cursorInfoVisible

#### Get Signature

```ts
get cursorInfoVisible(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:611](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L611)

##### Returns

`string`

***

### cursorPosition

#### Get Signature

```ts
get cursorPosition(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L322)

##### Returns

`string`

***

### enabledLoggingEventNames

#### Get Signature

```ts
get enabledLoggingEventNames(): string[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L741)

##### Returns

`string`\[]

***

### existLayoutMapping

#### Get Signature

```ts
get existLayoutMapping(): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:873](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L873)

##### Returns

`object`

***

### extraStatistics

#### Get Signature

```ts
get extraStatistics(): StatsType[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:794](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L794)

The selected extra statistics, in the order of EXTRA_STATISTICS_TYPES. A group is selected when any of its types is saved.

##### Returns

`StatsType`\[]

***

### fileFilteringType

#### Get Signature

```ts
get fileFilteringType(): FileFilteringType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L318)

##### Returns

[`FileFilteringType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilteringType.md)

***

### fileFilterMode

#### Get Signature

```ts
get fileFilterMode(): FileFilterMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L310)

##### Returns

[`FileFilterMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FileFilterMode.md)

***

### fileSortingString

#### Get Signature

```ts
get fileSortingString(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L314)

##### Returns

`string`

***

### gpuTileCache

#### Get Signature

```ts
get gpuTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L678)

##### Returns

`number`

***

### hasAipsBeamSupport

#### Get Signature

```ts
get hasAipsBeamSupport(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:839](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L839)

##### Returns

`boolean`

***

### hasSessionPreferences

#### Get Signature

```ts
get hasSessionPreferences(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L226)

Whether some preferences have a value for this session only.

##### Returns

`boolean`

***

### hasTelemetryConsentShown

#### Get Signature

```ts
get hasTelemetryConsentShown(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:822](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L822)

##### Returns

`boolean`

***

### hasTransparentImageBackground

#### Get Signature

```ts
get hasTransparentImageBackground(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:374](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L374)

##### Returns

`boolean`

***

### imageCompressionQuality

#### Get Signature

```ts
get imageCompressionQuality(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:670](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L670)

##### Returns

`number`

***

### imagePanelColumns

#### Get Signature

```ts
get imagePanelColumns(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:777](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L777)

##### Returns

`number`

***

### imagePanelMode

#### Get Signature

```ts
get imagePanelMode(): ImagePanelMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:773](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L773)

##### Returns

[`ImagePanelMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/ImagePanelMode.md)

***

### imagePanelRows

#### Get Signature

```ts
get imagePanelRows(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:781](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L781)

##### Returns

`number`

***

### imageViewRestFrameShiftMode

#### Get Signature

```ts
get imageViewRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L347)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### imageViewRestFrameVelocityConvention

#### Get Signature

```ts
get imageViewRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L352)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### isAstGridVisible

#### Get Signature

```ts
get isAstGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:559](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L559)

##### Returns

`boolean`

***

### isAstLabelsVisible

#### Get Signature

```ts
get isAstLabelsVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L563)

##### Returns

`boolean`

***

### isBeamVisible

#### Get Signature

```ts
get isBeamVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:595](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L595)

##### Returns

`boolean`

***

### isCodeSnippetsEnabled

#### Get Signature

```ts
get isCodeSnippetsEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:378](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L378)

##### Returns

`boolean`

***

### isColorbarInteractive

#### Get Signature

```ts
get isColorbarInteractive(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:575](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L575)

##### Returns

`boolean`

***

### isColorbarLabelVisible

#### Get Signature

```ts
get isColorbarLabelVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:591](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L591)

##### Returns

`boolean`

***

### isColorbarVisible

#### Get Signature

```ts
get isColorbarVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:571](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L571)

##### Returns

`boolean`

***

### isColormapInverted

#### Get Signature

```ts
get isColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L416)

##### Returns

`boolean`

***

### isContourColormapEnabled

#### Get Signature

```ts
get isContourColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L481)

##### Returns

`boolean`

***

### isContourColormapInverted

#### Get Signature

```ts
get isContourColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L485)

##### Returns

`boolean`

***

### isCursorFrozen

#### Get Signature

```ts
get isCursorFrozen(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:737](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L737)

##### Returns

`boolean`

***

### isDragPanning

#### Get Signature

```ts
get isDragPanning(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L334)

##### Returns

`boolean`

***

### isDynamicLayoutEnabled

#### Get Signature

```ts
get isDynamicLayoutEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:863](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L863)

##### Returns

`boolean`

***

### isHighDimPriority

#### Get Signature

```ts
get isHighDimPriority(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:868](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L868)

##### Returns

`boolean`

***

### isImageMultiPanelEnabled

#### Get Signature

```ts
get isImageMultiPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:769](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L769)

##### Returns

`boolean`

***

### isLowBandwidthMode

#### Get Signature

```ts
get isLowBandwidthMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:694](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L694)

##### Returns

`boolean`

***

### isPixelGridVisible

#### Get Signature

```ts
get isPixelGridVisible(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:757](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L757)

##### Returns

`boolean`

***

### isPVAxesOrderReverse

#### Get Signature

```ts
get isPVAxesOrderReverse(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:706](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L706)

##### Returns

`boolean`

***

### isRegionCornerMode

#### Get Signature

```ts
get isRegionCornerMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:733](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L733)

##### Returns

`boolean`

***

### isSelectingAllLogEvents

#### Get Signature

```ts
get isSelectingAllLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:710](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L710)

##### Returns

`boolean`

***

### isSelectingIndeterminateLogEvents

#### Get Signature

```ts
get isSelectingIndeterminateLogEvents(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:714](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L714)

##### Returns

`boolean`

***

### isStatsPanelEnabled

#### Get Signature

```ts
get isStatsPanelEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:785](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L785)

##### Returns

`boolean`

***

### isTelemetryLogging

#### Get Signature

```ts
get isTelemetryLogging(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:830](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L830)

##### Returns

`boolean`

***

### isVectorOverlayColormapEnabled

#### Get Signature

```ts
get isVectorOverlayColormapEnabled(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:538](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L538)

##### Returns

`boolean`

***

### isVectorOverlayColormapInverted

#### Get Signature

```ts
get isVectorOverlayColormapInverted(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:542](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L542)

##### Returns

`boolean`

***

### isVectorOverlayFractionalIntensity

#### Get Signature

```ts
get isVectorOverlayFractionalIntensity(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:530](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L530)

##### Returns

`boolean`

***

### isZoomRAWMode

#### Get Signature

```ts
get isZoomRAWMode(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L729)

##### Returns

`boolean`

***

### lastUsedFolder

#### Get Signature

```ts
get lastUsedFolder(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L402)

##### Returns

`string`

***

### latestRelease

#### Get Signature

```ts
get latestRelease(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:854](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L854)

##### Returns

`string`

***

### layout

#### Get Signature

```ts
get layout(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:858](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L858)

##### Returns

`string`

***

### nanColorHex

#### Get Signature

```ts
get nanColorHex(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L468)

##### Returns

`string`

***

### percentile

#### Get Signature

```ts
get percentile(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:428](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L428)

##### Returns

`number`

***

### pixelGridColor

#### Get Signature

```ts
get pixelGridColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:761](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L761)

##### Returns

`string`

***

### pointAnnotationShape

#### Get Signature

```ts
get pointAnnotationShape(): PointAnnotationShape;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:657](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L657)

##### Returns

`PointAnnotationShape`

***

### pointAnnotationWidth

#### Get Signature

```ts
get pointAnnotationWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:661](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L661)

##### Returns

`number`

***

### pvPreviewCubeSizeLimit

#### Get Signature

```ts
get pvPreviewCubeSizeLimit(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:702](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L702)

##### Returns

`number`

***

### regionColor

#### Get Signature

```ts
get regionColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L616)

##### Returns

`string`

***

### regionCreationMode

#### Get Signature

```ts
get regionCreationMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:632](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L632)

##### Returns

`string`

***

### regionDashLength

#### Get Signature

```ts
get regionDashLength(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:624](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L624)

##### Returns

`number`

***

### regionLineWidth

#### Get Signature

```ts
get regionLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:620](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L620)

##### Returns

`number`

***

### regionPasteOffsetUnit

#### Get Signature

```ts
get regionPasteOffsetUnit(): PasteOffsetUnit;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:640](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L640)

##### Returns

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PasteOffsetUnit.md)

***

### regionSize

#### Get Signature

```ts
get regionSize(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:636](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L636)

##### Returns

`number`

***

### regionType

#### Get Signature

```ts
get regionType(): RegionType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:628](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L628)

##### Returns

`RegionType`

***

### scaling

#### Get Signature

```ts
get scaling(): FrameScaling;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L407)

##### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

***

### scalingAlphaAsinh

#### Get Signature

```ts
get scalingAlphaAsinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:444](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L444)

##### Returns

`number`

***

### scalingAlphaLog

#### Get Signature

```ts
get scalingAlphaLog(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:432](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L432)

##### Returns

`number`

***

### scalingAlphaPower

#### Get Signature

```ts
get scalingAlphaPower(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:436](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L436)

##### Returns

`number`

***

### scalingAlphaSinh

#### Get Signature

```ts
get scalingAlphaSinh(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:440](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L440)

##### Returns

`number`

***

### scalingGamma

#### Get Signature

```ts
get scalingGamma(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L448)

##### Returns

`number`

***

### shouldAutoLaunch

#### Get Signature

```ts
get shouldAutoLaunch(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L306)

##### Returns

`boolean`

***

### shouldAutoSelectImageOverlayCoordinateColumns

#### Get Signature

```ts
get shouldAutoSelectImageOverlayCoordinateColumns(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:753](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L753)

##### Returns

`boolean`

***

### shouldCheckNewRelease

#### Get Signature

```ts
get shouldCheckNewRelease(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:850](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L850)

##### Returns

`boolean`

***

### shouldKeepLastUsedFolder

#### Get Signature

```ts
get shouldKeepLastUsedFolder(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L398)

##### Returns

`boolean`

***

### shouldLimitOverlayRedraw

#### Get Signature

```ts
get shouldLimitOverlayRedraw(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:765](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L765)

##### Returns

`boolean`

***

### shouldStreamContoursWhileZooming

#### Get Signature

```ts
get shouldStreamContoursWhileZooming(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:690](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L690)

##### Returns

`boolean`

***

### shouldUseSmoothedBiasContrast

#### Get Signature

```ts
get shouldUseSmoothedBiasContrast(): boolean;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:472](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L472)

##### Returns

`boolean`

***

### spectralMatchingType

#### Get Signature

```ts
get spectralMatchingType(): SpectralType;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L338)

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

***

### spectralProfilerRestFrameShiftMode

#### Get Signature

```ts
get spectralProfilerRestFrameShiftMode(): RestFrameShiftMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L357)

##### Returns

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

***

### spectralProfilerRestFrameVelocityConvention

#### Get Signature

```ts
get spectralProfilerRestFrameVelocityConvention(): VelocityConvention;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:362](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L362)

##### Returns

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

***

### statistics

#### Get Signature

```ts
get statistics(): any[];
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:804](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L804)

The standard statistics followed by the selected extra statistics

##### Returns

`any`\[]

***

### statsPanelMode

#### Get Signature

```ts
get statsPanelMode(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:789](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L789)

##### Returns

`number`

***

### stopAnimationPlaybackMinutes

#### Get Signature

```ts
get stopAnimationPlaybackMinutes(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:698](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L698)

##### Returns

`number`

***

### systemTileCache

#### Get Signature

```ts
get systemTileCache(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:682](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L682)

##### Returns

`number`

***

### telemetryMode

#### Get Signature

```ts
get telemetryMode(): TelemetryMode;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:826](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L826)

##### Returns

[`TelemetryMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TelemetryMode.md)

***

### telemetryUuid

#### Get Signature

```ts
get telemetryUuid(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L834)

##### Returns

`string`

***

### textAnnotationLineWidth

#### Get Signature

```ts
get textAnnotationLineWidth(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:665](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L665)

##### Returns

`number`

***

### theme

#### Get Signature

```ts
get theme(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L302)

##### Returns

`string`

***

### vectorOverlayColor

#### Get Signature

```ts
get vectorOverlayColor(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:546](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L546)

##### Returns

`string`

***

### vectorOverlayColormap

#### Get Signature

```ts
get vectorOverlayColormap(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:550](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L550)

##### Returns

`string`

***

### vectorOverlayPixelAveraging

#### Get Signature

```ts
get vectorOverlayPixelAveraging(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:526](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L526)

##### Returns

`number`

***

### vectorOverlayThickness

#### Get Signature

```ts
get vectorOverlayThickness(): number;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L534)

##### Returns

`number`

***

### wcsType

#### Get Signature

```ts
get wcsType(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:567](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L567)

##### Returns

`string`

***

### zoomMode

#### Get Signature

```ts
get zoomMode(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L326)

##### Returns

`string`

***

### zoomPoint

#### Get Signature

```ts
get zoomPoint(): string;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L330)

##### Returns

`string`

***

### Instance

#### Get Signature

```ts
get static Instance(): PreferenceStore;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L204)

##### Returns

`PreferenceStore`

## Methods

### applySessionPreferences()

```ts
applySessionPreferences(values): object;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L239)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:936](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L936)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L273)

Removes every session value, so that the user's own preferences are in effect again.

#### Returns

`void`

***

### clearSessionValues()

```ts
clearSessionValues(keys): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:278](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L278)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1169](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1169)

Fetch the values of the preference keys

#### Returns

`Generator`\<`Promise`\<`any`>, `void`, `unknown`>

***

### getMaxConstraint()

```ts
getMaxConstraint(key): number | undefined;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:292](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L292)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L285)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L452)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:719](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L719)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L809)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:367](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L367)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1091](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1091)

Reset the annotation settings

#### Returns

`void`

***

### resetCatalogSettings()

```ts
resetCatalogSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1151](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1151)

Reset the catalog settings

#### Returns

`void`

***

### resetCompatibilitySettings()

```ts
resetCompatibilitySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1126](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1126)

Reset the compatibility settings

#### Returns

`void`

***

### resetContourConfigSettings()

```ts
resetContourConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1014](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1014)

Reset the contour configuration settings

#### Returns

`void`

***

### resetGlobalSettings()

```ts
resetGlobalSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:971](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L971)

Reset the Global preference settings

#### Returns

`void`

***

### resetLayoutSettings()

```ts
resetLayoutSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1069](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1069)

Reset the layout settings

#### Returns

`void`

***

### resetLogEventSettings()

```ts
resetLogEventSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1144](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1144)

Reset the log event setting

#### Returns

`void`

***

### resetOverlayConfigSettings()

```ts
resetOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1046](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1046)

Reset the overlay configuration settings

#### Returns

`void`

***

### resetPerformanceSettings()

```ts
resetPerformanceSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1105](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1105)

Reset the preference settings

#### Returns

`void`

***

### resetRegionSettings()

```ts
resetRegionSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1076](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1076)

Reset the region settings

#### Returns

`void`

***

### resetRenderConfigSettings()

```ts
resetRenderConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:992](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L992)

Reset the render configuration settings

#### Returns

`void`

***

### resetSilentSettings()

```ts
resetSilentSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:950](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L950)

Reset the Silent preference settings

#### Returns

`void`

***

### resetStatisticsSettings()

```ts
resetStatisticsSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1155](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1155)

#### Returns

`void`

***

### resetTelemetrySettings()

```ts
resetTelemetrySettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1162](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1162)

Reset the telemetry settings

#### Returns

`void`

***

### resetVectorOverlayConfigSettings()

```ts
resetVectorOverlayConfigSettings(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1031](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1031)

Reset the vector overlay configuration settings

#### Returns

`void`

***

### selectAllLogEvents()

```ts
selectAllLogEvents(): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:1133](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L1133)

Reset the all log events

#### Returns

`void`

***

### setCodeSnippetsEnabledForSession()

```ts
setCodeSnippetsEnabledForSession(isEnabled): void;
```

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L389)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:885](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L885)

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

Defined in: [src/stores/PreferenceStore/PreferenceStore.ts:813](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/PreferenceStore/PreferenceStore.ts#L813)

#### Parameters

##### types

`StatsType`\[]

#### Returns

`void`
