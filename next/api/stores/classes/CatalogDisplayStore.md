> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogDisplayStore

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L253)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`WorkspaceCatalogConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogConfig.md),
  \| [`WorkspaceCatalogConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogConfig.md)
  \| `undefined`
  \| `null`>

## Constructors

### Constructor

```ts
new CatalogDisplayStore(catalogFileId): CatalogDisplayStore;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L370)

#### Parameters

##### catalogFileId

`number`

#### Returns

`CatalogDisplayStore`

## Properties

### angleMax

```ts
angleMax: number = CatalogDisplayStore.MAX_ANGLE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L356)

***

### angleMin

```ts
angleMin: number = CatalogDisplayStore.MIN_ANGLE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L357)

***

### canvasSizeUnit

```ts
canvasSizeUnit: CatalogSizeUnits = CatalogSizeUnits.SCREENPIXEL;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L328)

***

### catalogColor

```ts
catalogColor: string = Colors.TURQUOISE3;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:304](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L304)

***

### catalogDisplayMode

```ts
catalogDisplayMode: CatalogDisplayMode = CatalogDisplayMode.CANVAS;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L315)

***

### catalogFileId

```ts
catalogFileId: number = 0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:295](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L295)

***

### catalogPlotType

```ts
catalogPlotType: CatalogPlotType = CatalogPlotType.ImageOverlay;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:300](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L300)

***

### catalogShape

```ts
catalogShape: CatalogOverlayShape = CatalogOverlayShape.CIRCLE_LINED;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L305)

***

### catalogSize

```ts
catalogSize: number = 10.0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L302)

***

### catalogSourceRadiusType

```ts
catalogSourceRadiusType: CatalogSourceRadiusMode = "diameter";
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L330)

***

### catalogSourceRadiusTypes

```ts
catalogSourceRadiusTypes: Map<CatalogSourceRadiusMode, {
  label: string;
  value: number;
}>;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L274)

***

### catalogTableAutoScrollRequestId

```ts
catalogTableAutoScrollRequestId: number = 0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L299)

Scroll request sequence; each table remembers its own last handled value.

***

### colorColumnMax

```ts
colorColumnMax: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:344](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L344)

***

### colorColumnMin

```ts
colorColumnMin: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:345](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L345)

***

### colorMap

```ts
colorMap: string = DEFAULT_COLOR_MAP;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:346](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L346)

***

### colorMapColumn

```ts
colorMapColumn: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L343)

***

### colorScalingType

```ts
colorScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L347)

***

### dataTableColumnWidths

```ts
dataTableColumnWidths: number[] = [];
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:296](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L296)

***

### hasAttemptedAutoSelectImageOverlayAxes

```ts
hasAttemptedAutoSelectImageOverlayAxes: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L301)

***

### hasPlottedImageOverlay

```ts
hasPlottedImageOverlay: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L308)

***

### highlightColor

```ts
highlightColor: string = Colors.RED2;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L313)

***

### isInvertedColorMap

```ts
isInvertedColorMap: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:349](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L349)

***

### isShowingSelectedData

```ts
isShowingSelectedData: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L297)

***

### isSizeAreaMode

```ts
isSizeAreaMode: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L322)

***

### isSizeColumnMaxLocked

```ts
isSizeColumnMaxLocked: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L327)

***

### isSizeColumnMinLocked

```ts
isSizeColumnMinLocked: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L326)

***

### isSizeMinorAreaMode

```ts
isSizeMinorAreaMode: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:337](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L337)

***

### isSizeMinorColumnMaxLocked

```ts
isSizeMinorColumnMaxLocked: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L341)

***

### isSizeMinorColumnMinLocked

```ts
isSizeMinorColumnMinLocked: boolean = false;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L340)

***

### orientationMapColumn

```ts
orientationMapColumn: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:351](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L351)

***

### orientationMax

```ts
orientationMax: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L352)

***

### orientationMin

```ts
orientationMin: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:353](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L353)

***

### orientationScalingType

```ts
orientationScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:354](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L354)

***

### plottedImageOverlayMaxRows

```ts
plottedImageOverlayMaxRows: number | undefined = undefined;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:312](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L312)

***

### plottedImageOverlaySystem

```ts
plottedImageOverlaySystem: 
  | CatalogSystemType
  | undefined = undefined;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:311](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L311)

***

### plottedImageOverlayXAxis

```ts
plottedImageOverlayXAxis: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:309](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L309)

***

### plottedImageOverlayYAxis

```ts
plottedImageOverlayYAxis: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L310)

***

### showedCatalogSize

```ts
showedCatalogSize: number = 10.0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L303)

***

### sizeAxisTabId

```ts
sizeAxisTabId: 
  | SIZE_MAJOR
  | SIZE_MINOR = CatalogSettingsTabs.SIZE_MAJOR;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L325)

***

### sizeColumnMax

```ts
sizeColumnMax: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L318)

***

### sizeColumnMin

```ts
sizeColumnMin: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L319)

***

### sizeMapColumn

```ts
sizeMapColumn: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L317)

***

### sizeMax

```ts
sizeMax: object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:320](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L320)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### sizeMin

```ts
sizeMin: object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:321](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L321)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### sizeMinorColumnMax

```ts
sizeMinorColumnMax: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L333)

***

### sizeMinorColumnMin

```ts
sizeMinorColumnMin: ClipBound;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L334)

***

### sizeMinorMapColumn

```ts
sizeMinorMapColumn: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:332](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L332)

***

### sizeMinorMax

```ts
sizeMinorMax: object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:335](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L335)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### sizeMinorMin

```ts
sizeMinorMin: object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:336](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L336)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### sizeMinorScalingType

```ts
sizeMinorScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L338)

***

### sizeScalingType

```ts
sizeScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:323](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L323)

***

### thickness

```ts
thickness: number = 2.0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L314)

***

### worldSizeUnit

```ts
worldSizeUnit: AngularSizeUnit = AngularSizeUnit.ARCSEC;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L329)

***

### xAxis

```ts
xAxis: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L306)

***

### yAxis

```ts
yAxis: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:307](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L307)

***

### MAX_ANGLE

```ts
readonly static MAX_ANGLE: 720 = 720;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:262](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L262)

***

### MAX_AREA_SIZE

```ts
readonly static MAX_AREA_SIZE: 4000 = 4000;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L256)

***

### MAX_OVERLAY_SIZE

```ts
readonly static MAX_OVERLAY_SIZE: 50 = 50;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:255](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L255)

***

### MAX_TABLE_SEPARATOR_POSITION

```ts
readonly static MAX_TABLE_SEPARATOR_POSITION: 100 = 100;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L258)

***

### MAX_THICKNESS

```ts
readonly static MAX_THICKNESS: 10 = 10;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L260)

***

### MIN_ANGLE

```ts
readonly static MIN_ANGLE: 0 = 0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:261](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L261)

***

### MIN_OVERLAY_SIZE

```ts
readonly static MIN_OVERLAY_SIZE: 1 = 1;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L254)

***

### MIN_TABLE_SEPARATOR_POSITION

```ts
readonly static MIN_TABLE_SEPARATOR_POSITION: 0 = 0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L257)

***

### MIN_THICKNESS

```ts
readonly static MIN_THICKNESS: 1 = 1.0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L259)

***

### SIZE_MAP_MIN

```ts
readonly static SIZE_MAP_MIN: 0 = 0;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:263](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L263)

## Accessors

### axisColumnEligibility

#### Get Signature

```ts
get axisColumnEligibility(): Map<string, CatalogAxisEligibilityResult>;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1364](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1364)

Eligibility is per column, not per axis: whether a column can be read as a number has
nothing to do with which slot it lands in. Only the ordering of the axis options is
axis-specific.

##### Returns

`Map`\<`string`, [`CatalogAxisEligibilityResult`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogAxisEligibilityResult.md)>

***

### colorMapData

#### Get Signature

```ts
get colorMapData(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1645](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1645)

Color data for catalog sources

##### Returns

`Float32Array`

***

### colorScalingParameter

#### Get Signature

```ts
get colorScalingParameter(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:840](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L840)

##### Returns

`number`

***

### isAngularSize

#### Get Signature

```ts
get isAngularSize(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1598](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1598)

If the catalog source is in angular size

##### Returns

`boolean`

***

### isColorMapDisabled

#### Get Signature

```ts
get isColorMapDisabled(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1850](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1850)

##### Returns

`boolean`

***

### isImagePixelSize

#### Get Signature

```ts
get isImagePixelSize(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1591](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1591)

If the catalog source is in image pixel

##### Returns

`boolean`

***

### isOrientationMapDisabled

#### Get Signature

```ts
get isOrientationMapDisabled(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1854](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1854)

##### Returns

`boolean`

***

### isSizeMajor

#### Get Signature

```ts
get isSizeMajor(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1846](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1846)

##### Returns

`boolean`

***

### isSizeMapDisabled

#### Get Signature

```ts
get isSizeMapDisabled(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1748](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1748)

##### Returns

`boolean`

***

### isSizeMinorMapDisabled

#### Get Signature

```ts
get isSizeMinorMapDisabled(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1810](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1810)

##### Returns

`boolean`

***

### isSizeMinorTabEnabled

#### Get Signature

```ts
get isSizeMinorTabEnabled(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1814](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1814)

##### Returns

`boolean`

***

### isSourceSizeDefined

#### Get Signature

```ts
get isSourceSizeDefined(): boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1756](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1756)

Whether the sources have a size to be drawn at. An angular size is the size the source has on
the sky, which only the mapped column states, so without one there is nothing to draw.

##### Returns

`boolean`

***

### maxOverlaySize

#### Get Signature

```ts
get maxOverlaySize(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1221](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1221)

##### Returns

`number`

***

### maxPointSizebyType

#### Get Signature

```ts
get maxPointSizebyType(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1818](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1818)

##### Returns

`number`

***

### minorPointSizebyType

#### Get Signature

```ts
get minorPointSizebyType(): object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1838](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1838)

##### Returns

`object`

###### max

```ts
max: number;
```

###### min

```ts
min: number;
```

***

### minOverlaySize

#### Get Signature

```ts
get minOverlaySize(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1217](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1217)

##### Returns

`number`

***

### orientationMapData

#### Get Signature

```ts
get orientationMapData(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1621](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1621)

Orientation data for catalog sources

##### Returns

`Float32Array`

***

### orientationScalingParameter

#### Get Signature

```ts
get orientationScalingParameter(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:755](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L755)

##### Returns

`number`

***

### pixelSizeFactor

#### Get Signature

```ts
get pixelSizeFactor(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1674](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1674)

The pixel size factor if plotting angular size (factor-to-arcsec / arcsec)

##### Returns

`number`

***

### pointSizebyType

#### Get Signature

```ts
get pointSizebyType(): object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1830](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1830)

##### Returns

`object`

###### max

```ts
max: number;
```

###### min

```ts
min: number;
```

***

### shapeSettings

#### Get Signature

```ts
get shapeSettings(): 
  | {
  areaBase: number;
  diameterBase: number;
  featherWidth: number | undefined;
  thicknessBase: number | undefined;
}
  | undefined;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1858](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1858)

##### Returns

\| \{
`areaBase`: `number`;
`diameterBase`: `number`;
`featherWidth`: `number` | `undefined`;
`thicknessBase`: `number` | `undefined`;
}
\| `undefined`

***

### sizeMapData

#### Get Signature

```ts
get sizeMapData(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1660](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1660)

Size data for catalog sources

##### Returns

`Float32Array`

***

### sizeMinorMapData

#### Get Signature

```ts
get sizeMinorMapData(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1667](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1667)

Minor size data for catalog sources

##### Returns

`Float32Array`

***

### sizeMinorScalingParameter

#### Get Signature

```ts
get sizeMinorScalingParameter(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1113](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1113)

##### Returns

`number`

***

### sizeScalingParameter

#### Get Signature

```ts
get sizeScalingParameter(): number;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:957](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L957)

##### Returns

`number`

***

### xAxisLabel

#### Get Signature

```ts
get xAxisLabel(): CatalogOverlay;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1351](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1351)

What the x axis stands for: a coordinate of the catalog's system on an image overlay.

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

***

### xAxisOptions

#### Get Signature

```ts
get xAxisOptions(): string[];
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1380](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1380)

##### Returns

`string`\[]

***

### yAxisLabel

#### Get Signature

```ts
get yAxisLabel(): CatalogOverlay;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1355](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1355)

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

***

### yAxisOptions

#### Get Signature

```ts
get yAxisOptions(): string[];
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1384](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1384)

##### Returns

`string`\[]

## Methods

### applyConfig()

```ts
applyConfig(config): CatalogConfigApplyResult;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1876](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1876)

Apply a complete display config. The assignment order is deliberate and load bearing:

1. display mode and size units, because the allowed source size depends on both
2. mapped columns, whose change resets the clipped bounds of their own group
3. scaling, sizes and the clipped bounds themselves
4. the column locks last, so that restoring the minor axis is not overwritten by the major
   Data-derived values and widget presentation state are not part of a config and are left alone.

#### Parameters

##### config

\| [`WorkspaceCatalogConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogConfig.md)
\| `null`
\| `undefined`

#### Returns

[`CatalogConfigApplyResult`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogConfigApplyResult.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyLayoutStyle()

```ts
applyLayoutStyle(style): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:2051](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L2051)

Applies how the sources are drawn, as a regular layout keeps it. Only the settings that the
layout has and that are valid are applied. The other settings of the catalog stay as they are.

#### Parameters

##### style

\| `Partial`\<`Record`\<keyof [`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md), `unknown`>>
\| `null`
\| `undefined`

#### Returns

`void`

***

### changeCoordinateSystem()

```ts
changeCoordinateSystem(system): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1306](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1306)

Read the catalog's coordinates in another system, choosing the overlay's axes for it again.

#### Parameters

##### system

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

#### Returns

`void`

***

### changePlotType()

```ts
changePlotType(plotType): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1331](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1331)

Switch what the axes are chosen for, dropping axes the new plot type cannot draw.

#### Parameters

##### plotType

[`CatalogPlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogPlotType.md)

#### Returns

`void`

***

### clearPlottedImageOverlayState()

```ts
clearPlottedImageOverlayState(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1564](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1564)

#### Returns

`void`

***

### colorArray()

```ts
colorArray(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1649](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1649)

#### Returns

`Float32Array`

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:614](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L614)

#### Returns

`void`

***

### drawnStyle()

```ts
drawnStyle(): object;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:2030](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L2030)

Returns the settings that [applyLayoutStyle](#applylayoutstyle) can change, to be put back with [restoreDrawnStyle](#restoredrawnstyle).

#### Returns

`object`

##### catalogColor

```ts
catalogColor: string;
```

##### catalogShape

```ts
catalogShape: CatalogOverlayShape;
```

##### catalogSize

```ts
catalogSize: number;
```

##### highlightColor

```ts
highlightColor: string;
```

##### sizeAxisTabId

```ts
sizeAxisTabId: 
  | SIZE_MAJOR
  | SIZE_MINOR;
```

##### thickness

```ts
thickness: number;
```

***

### getPlottedSourcePredicate()

```ts
getPlottedSourcePredicate(zoomLevelY?): ((index) => boolean) | undefined;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1782](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1782)

Predicate returning whether the catalog source at the given index is plotted on the image,
or undefined when every source is plotted. In angular size mode, sources with non-finite
sizes after conversion to pixels, shader shape tuning, and zoom scaling are omitted.
Ellipses also check their mapped minor size.

#### Parameters

##### zoomLevelY?

`number`

#### Returns

((`index`) => `boolean`) | `undefined`

***

### orientationArray()

```ts
orientationArray(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1625](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1625)

#### Returns

`Float32Array`

***

### requestCatalogTableAutoScroll()

```ts
requestCatalogTableAutoScroll(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1209](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1209)

Request one auto-scroll in each table currently showing this catalog.

#### Returns

`void`

***

### resetColorColumnValue()

```ts
resetColorColumnValue(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L809)

Reset the maximum or minimum values for color mapping data to default

#### Parameters

##### type

`"min"` | `"max"`

"min" or "max"

#### Returns

`void`

***

### resetMaps()

```ts
resetMaps(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:622](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L622)

Reset all settings of catalog source plot to default

#### Returns

`void`

***

### resetOrientationValue()

```ts
resetOrientationValue(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:718](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L718)

Reset the orientation value for mapping data to default

#### Parameters

##### type

`"min"` | `"max"`

"min" or "max"

#### Returns

`void`

***

### resetSize()

```ts
resetSize(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:889](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L889)

Reset the maximum and minimum values for catalog source size to default

#### Returns

`void`

***

### resetSizeColumnValue()

```ts
resetSizeColumnValue(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:939](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L939)

Reset the maximum or minimum values for size mapping data to default

#### Parameters

##### type

`"min"` | `"max"`

"min" or "max"

#### Returns

`void`

***

### resetSizeMinorColumnValue()

```ts
resetSizeMinorColumnValue(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1067](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1067)

Reset the maximum or minimum values of minor axis for size mapping data to default

#### Parameters

##### type

`"min"` | `"max"`

"min" or "max"

#### Returns

`void`

***

### restoreDrawnStyle()

```ts
restoreDrawnStyle(style): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:2043](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L2043)

Puts back the settings that [drawnStyle](#drawnstyle) returned. The values are set as they are,
without the checks of the setters. For example, a drawn size of 200 pixels is kept.

#### Parameters

##### style

###### catalogColor

`string` = `...`

###### catalogShape

[`CatalogOverlayShape`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlayShape.md) = `...`

###### catalogSize

`number` = `...`

###### highlightColor

`string` = `...`

###### sizeAxisTabId

\| [`SIZE_MAJOR`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md#size_major)
\| [`SIZE_MINOR`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md#size_minor) = `...`

###### thickness

`number` = `...`

#### Returns

`void`

***

### setAngleMax()

```ts
setAngleMax(max): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:668](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L668)

Set the maximum orientation value

#### Parameters

##### max

`number`

max degree of orientation

#### Returns

`void`

***

### setAngleMin()

```ts
setAngleMin(min): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L676)

Set the minimum orientation value

#### Parameters

##### min

`number`

min degree of orientation

#### Returns

`void`

***

### setAutoSelectImageOverlayAxesAttempted()

```ts
setAutoSelectImageOverlayAxesAttempted(hasAttemptedAutoSelectImageOverlayAxes): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1270](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1270)

#### Parameters

##### hasAttemptedAutoSelectImageOverlayAxes

`boolean`

#### Returns

`void`

***

### setCanvasSizeUnit()

```ts
setCanvasSizeUnit(unit): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1186](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1186)

Set unit for catalog source size

#### Parameters

##### unit

[`CatalogSizeUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSizeUnits.md)

unit of catalog source size ([CatalogSizeUnits](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSizeUnits.md))

#### Returns

`void`

***

### setCatalogColor()

```ts
setCatalogColor(color): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1247](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1247)

Set the color of catalog source

#### Parameters

##### color

`string`

color of catalog source

#### Returns

`void`

***

### setCatalogDisplayMode()

```ts
setCatalogDisplayMode(value): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1158](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1158)

Set the catalog source display mode

#### Parameters

##### value

[`CatalogDisplayMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDisplayMode.md)

display mode of catalog source

#### Returns

`void`

***

### setCatalogPlotType()

```ts
setCatalogPlotType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1213](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1213)

#### Parameters

##### type

[`CatalogPlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogPlotType.md)

#### Returns

`void`

***

### setCatalogShape()

```ts
setCatalogShape(shape): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1255](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1255)

Set the shape of catalog source

#### Parameters

##### shape

[`CatalogOverlayShape`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlayShape.md)

shape of catalog source

#### Returns

`void`

***

### setCatalogSize()

```ts
setCatalogSize(size): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1229](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1229)

Set the size of catalog source

#### Parameters

##### size

`number`

size of catalog source in pixel or arcsec

#### Returns

`void`

***

### setCatalogSourceRadiusType()

```ts
setCatalogSourceRadiusType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1236](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1236)

#### Parameters

##### type

[`CatalogSourceRadiusMode`](https://cartavis.org/carta-frontend/next/api/enums/index.md#catalogsourceradiusmode)

#### Returns

`void`

***

### setColorColumnMax()

```ts
setColorColumnMax(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:776](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L776)

Set the maximum value for color mapping data

#### Parameters

##### val

`number`

maximum value for color mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setColorColumnMin()

```ts
setColorColumnMin(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:793](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L793)

Set the minimum value for color mapping data

#### Parameters

##### val

`number`

minimum value for color mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setColorMap()

```ts
setColorMap(colorMap): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:852](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L852)

Set the colormap

#### Parameters

##### colorMap

`string`

colormap name

#### Returns

`void`

***

### setColorMapColumn()

```ts
setColorMapColumn(column): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:823](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L823)

Select the column for color mapping data

#### Parameters

##### column

`string`

column name of color mapping data

#### Returns

`void`

***

### setColorMapDirection()

```ts
setColorMapDirection(isInvertedColorMap): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:767](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L767)

Set the colormap direction

#### Parameters

##### isInvertedColorMap

`boolean`

true for inverted colormap, false for normal colormap

#### Returns

`void`

***

### setColorScalingParameter()

```ts
setColorScalingParameter(value): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:844](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L844)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### setColorScalingType()

```ts
setColorScalingType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:836](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L836)

Set the scaling type for color mapping data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

scaling type for color mapping data

#### Returns

`void`

***

### setColumnDisplayed()

```ts
setColumnDisplayed(columnName, isDisplayed): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1275](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1275)

Show or hide a column, keeping the image overlay's axes on displayed columns.

#### Parameters

##### columnName

`string`

##### isDisplayed

`boolean`

#### Returns

`void`

***

### setDataTableColumnWidths()

```ts
setDataTableColumnWidths(vals): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1200](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1200)

#### Parameters

##### vals

`number`\[]

#### Returns

`void`

***

### setHighlightColor()

```ts
setHighlightColor(color): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1576](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1576)

Set the color of highlighted catalog source

#### Parameters

##### color

`string`

color of highlight

#### Returns

`void`

***

### setMinorSizeMax()

```ts
setMinorSizeMax(val): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1007)

Set the maximum minor axis of catalog source

#### Parameters

##### val

`number`

maximum minor axis of catalog source in pixel or square pixel

#### Returns

`void`

***

### setMinorSizeMin()

```ts
setMinorSizeMin(val): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1020](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1020)

Set the minimum minor axis of catalog source

#### Parameters

##### val

`number`

minimum minor axis of catalog source in pixel or square pixel

#### Returns

`void`

***

### setOrientationMapColumn()

```ts
setOrientationMapColumn(column): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:732](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L732)

Select the column for orientation data

#### Parameters

##### column

`string`

column name of orientation data

#### Returns

`void`

***

### setOrientationMax()

```ts
setOrientationMax(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:685](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L685)

Set the maximum value for orientation mapping data

#### Parameters

##### val

`number`

maximum orientation degree for mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setOrientationMin()

```ts
setOrientationMin(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:702](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L702)

Set the minimum value for orientation mapping data

#### Parameters

##### val

`number`

minimum orientation degree for mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setOrientationScalingParameter()

```ts
setOrientationScalingParameter(value): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:759](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L759)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### setOrientationScalingType()

```ts
setOrientationScalingType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:751](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L751)

Set the scaling type for orientation data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

scaling type for orientation data

#### Returns

`void`

***

### setPlottedImageOverlayState()

```ts
setPlottedImageOverlayState(
   xColumnName, 
   yColumnName, 
   system, 
   maxRows?
): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1554](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1554)

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### system

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

##### maxRows?

`number`

#### Returns

`void`

***

### setShowSelectedData()

```ts
setShowSelectedData(isShowingSelectedData): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1204](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1204)

#### Parameters

##### isShowingSelectedData

`boolean`

#### Returns

`void`

***

### setSizeArea()

```ts
setSizeArea(isSizeAreaMode): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:969](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L969)

Set the size mapping depending on the area or diameter

#### Parameters

##### isSizeAreaMode

`boolean`

true for area, false for diameter

#### Returns

`void`

***

### setSizeAxisTab()

```ts
setSizeAxisTab(tab): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:999](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L999)

#### Parameters

##### tab

\| [`SIZE_MAJOR`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md#size_major)
\| [`SIZE_MINOR`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSettingsTabs.md#size_minor)

#### Returns

`void`

***

### setSizeColumnMax()

```ts
setSizeColumnMax(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:906](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L906)

Set the maximum value for size mapping data

#### Parameters

##### val

`number`

maximum value for size mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setSizeColumnMin()

```ts
setSizeColumnMin(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:923](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L923)

Set the minimum value for size mapping data

#### Parameters

##### val

`number`

minimum value for size mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setSizeMap()

```ts
setSizeMap(column): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:977](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L977)

Select the size mapping column

#### Parameters

##### column

`string`

column name for size mapping

#### Returns

`void`

***

### setSizeMax()

```ts
setSizeMax(val): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:860](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L860)

Set the maximum catalog source size

#### Parameters

##### val

`number`

maximum size of catalog source in pixel or square pixel

#### Returns

`void`

***

### setSizeMin()

```ts
setSizeMin(val): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:875](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L875)

Set the minimum catalog source size

#### Parameters

##### val

`number`

minimum size of catalog source in pixel or square pixel

#### Returns

`void`

***

### setSizeMinorArea()

```ts
setSizeMinorArea(isSizeMinorAreaMode): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1125](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1125)

Set the minor axis mapping depending on the area or diameter

#### Parameters

##### isSizeMinorAreaMode

`boolean`

true for area, false for diameter

#### Returns

`void`

***

### setSizeMinorColumnMax()

```ts
setSizeMinorColumnMax(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1034](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1034)

Set the maximum value for minor size mapping data

#### Parameters

##### val

`number`

maximum value for minor size mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setSizeMinorColumnMin()

```ts
setSizeMinorColumnMin(val, type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1051](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1051)

Set the minimum value of minor axis for size mapping data

#### Parameters

##### val

`number`

minimum value of minor axis for size mapping data

##### type

`"default"` | `"clipd"`

"default" or "clipd"

#### Returns

`void`

***

### setSizeMinorMap()

```ts
setSizeMinorMap(column): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1133](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1133)

Select the column for minor axis size mapping

#### Parameters

##### column

`string`

column name for minor axis size mapping

#### Returns

`void`

***

### setSizeMinorScalingParameter()

```ts
setSizeMinorScalingParameter(value): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1117](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1117)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### setSizeMinorScalingType()

```ts
setSizeMinorScalingType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1109](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1109)

Set the scaling type of minor axis for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

scaling type of minor axis for size mapping

#### Returns

`void`

***

### setSizeScalingParameter()

```ts
setSizeScalingParameter(value): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:961](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L961)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### setSizeScalingType()

```ts
setSizeScalingType(type): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:953](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L953)

Set the scaling type for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

scaling type for size mapping

#### Returns

`void`

***

### setThickness()

```ts
setThickness(val): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1584](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1584)

Set the thickness of catalog source

#### Parameters

##### val

`number`

thickness of catalog source

#### Returns

`void`

***

### setWorldSizeUnit()

```ts
setWorldSizeUnit(unit): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1195](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1195)

Set angular unit for catalog source size in world coordinates

#### Parameters

##### unit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/AngularSizeUnit.md)

unit of catalog source size ([AngularSizeUnit](https://cartavis.org/carta-frontend/next/api/enums/enumerations/AngularSizeUnit.md))

#### Returns

`void`

***

### setxAxis()

```ts
setxAxis(xColumnName): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1262](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1262)

#### Parameters

##### xColumnName

`string`

#### Returns

`void`

***

### setyAxis()

```ts
setyAxis(yColumnName): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1266](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1266)

#### Parameters

##### yColumnName

`string`

#### Returns

`void`

***

### sizeArray()

```ts
sizeArray(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1687](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1687)

#### Returns

`Float32Array`

***

### sizeMinorArray()

```ts
sizeMinorArray(): Float32Array;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1691](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1691)

#### Returns

`Float32Array`

***

### toConfig()

```ts
toConfig(): WorkspaceCatalogConfig;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:2073](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L2073)

#### Returns

[`WorkspaceCatalogConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toggleSizeColumnMaxLock()

```ts
toggleSizeColumnMaxLock(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1084](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1084)

#### Returns

`void`

***

### toggleSizeColumnMinLock()

```ts
toggleSizeColumnMinLock(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1077](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1077)

#### Returns

`void`

***

### toggleSizeMinorColumnMaxLock()

```ts
toggleSizeMinorColumnMaxLock(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1098](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1098)

#### Returns

`void`

***

### toggleSizeMinorColumnMinLock()

```ts
toggleSizeMinorColumnMinLock(): void;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:1091](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L1091)

#### Returns

`void`

***

### toLayoutStyle()

```ts
toLayoutStyle(): CatalogLayoutStyle;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:2021](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L2021)

Returns how the sources are drawn, as a regular layout keeps it.

#### Returns

[`CatalogLayoutStyle`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogLayoutStyle.md)
