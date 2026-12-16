> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogWidgetStore

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:13

## Constructors

### Constructor

```ts
new CatalogWidgetStore(catalogFileId): CatalogWidgetStore;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:113

#### Parameters

##### catalogFileId

`number`

#### Returns

`CatalogWidgetStore`

## Properties

### angleMax

```ts
angleMax: number = CatalogWidgetStore.MAX_ANGLE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:108

***

### angleMin

```ts
angleMin: number = CatalogWidgetStore.MIN_ANGLE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:109

***

### canvasSizeUnit

```ts
canvasSizeUnit: CatalogSizeUnits = CatalogSizeUnits.SCREENPIXEL;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:84

***

### catalogColor

```ts
catalogColor: string = Colors.TURQUOISE3;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:59

***

### catalogDisplayMode

```ts
catalogDisplayMode: CatalogDisplayMode = CatalogDisplayMode.CANVAS;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:72

***

### catalogFileId

```ts
catalogFileId: number = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:50

***

### catalogPlotType

```ts
catalogPlotType: CatalogPlotType = CatalogPlotType.ImageOverlay;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:55

***

### catalogShape

```ts
catalogShape: CatalogOverlayShape = CatalogOverlayShape.CIRCLE_LINED;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:60

***

### catalogSize

```ts
catalogSize: number = 10.0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:57

***

### colorColumnMax

```ts
colorColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:98

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### colorColumnMin

```ts
colorColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:99

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### colorMap

```ts
colorMap: string = ColorMap.Viridis;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:100

***

### colorMapColumn

```ts
colorMapColumn: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:97

***

### colorScalingType

```ts
colorScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:101

***

### dataTableColumnWidths

```ts
dataTableColumnWidths: number[] = [];
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:52

***

### hasAttemptedAutoSelectImageOverlayAxes

```ts
hasAttemptedAutoSelectImageOverlayAxes: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:56

***

### hasPlottedImageOverlay

```ts
hasPlottedImageOverlay: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:63

***

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:51

***

### highlightColor

```ts
highlightColor: string = Colors.RED2;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:69

***

### isCatalogTableAutoScrollEnabled

```ts
isCatalogTableAutoScrollEnabled: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:54

***

### isInvertedColorMap

```ts
isInvertedColorMap: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:102

***

### isShowingSelectedData

```ts
isShowingSelectedData: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:53

***

### isSizeAreaMode

```ts
isSizeAreaMode: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:79

***

### isSizeColumnMaxLocked

```ts
isSizeColumnMaxLocked: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:83

***

### isSizeColumnMinLocked

```ts
isSizeColumnMinLocked: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:82

***

### isSizeMinorAreaMode

```ts
isSizeMinorAreaMode: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:92

***

### isSizeMinorColumnMaxLocked

```ts
isSizeMinorColumnMaxLocked: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:95

***

### isSizeMinorColumnMinLocked

```ts
isSizeMinorColumnMinLocked: boolean = false;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:94

***

### orientationMapColumn

```ts
orientationMapColumn: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:104

***

### orientationMax

```ts
orientationMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:105

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### orientationMin

```ts
orientationMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:106

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### orientationScalingType

```ts
orientationScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:107

***

### plottedImageOverlayMaxRows

```ts
plottedImageOverlayMaxRows: number | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:67

***

### plottedImageOverlaySystem

```ts
plottedImageOverlaySystem: 
  | CatalogSystemType
  | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:66

***

### plottedImageOverlayXAxis

```ts
plottedImageOverlayXAxis: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:64

***

### plottedImageOverlayYAxis

```ts
plottedImageOverlayYAxis: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:65

***

### settingsTabId

```ts
settingsTabId: CatalogSettingsTabs = CatalogSettingsTabs.SIZE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:70

***

### showedCatalogSize

```ts
showedCatalogSize: number = 10.0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:58

***

### sizeAxisTabId

```ts
sizeAxisTabId: 
  | SIZE_MAJOR
  | SIZE_MINOR = CatalogSettingsTabs.SIZE_MAJOR;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:81

***

### sizeColumnMax

```ts
sizeColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:75

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### sizeColumnMin

```ts
sizeColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:76

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### sizeMapColumn

```ts
sizeMapColumn: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:74

***

### sizeMax

```ts
sizeMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:77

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:78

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
sizeMinorColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:88

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### sizeMinorColumnMin

```ts
sizeMinorColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:89

#### clipd

```ts
clipd: number | undefined;
```

#### default

```ts
default: number | undefined;
```

***

### sizeMinorMapColumn

```ts
sizeMinorMapColumn: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:87

***

### sizeMinorMax

```ts
sizeMinorMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:90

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:91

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:93

***

### sizeScalingType

```ts
sizeScalingType: FrameScaling = FrameScaling.LINEAR;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:80

***

### tableSeparatorPosition

```ts
tableSeparatorPosition: string = PreferenceStore.Instance.catalogTableSeparatorPosition;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:68

***

### thickness

```ts
thickness: number = 2.0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:71

***

### worldSizeUnit

```ts
worldSizeUnit: AngularSizeUnit = AngularSizeUnit.ARCSEC;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:85

***

### xAxis

```ts
xAxis: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:61

***

### yAxis

```ts
yAxis: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:62

***

### MAX_ANGLE

```ts
readonly static MAX_ANGLE: 720 = 720;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:22

***

### MAX_AREA_SIZE

```ts
readonly static MAX_AREA_SIZE: 4000 = 4000;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:16

***

### MAX_OVERLAY_SIZE

```ts
readonly static MAX_OVERLAY_SIZE: 50 = 50;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:15

***

### MAX_TABLE_SEPARATOR_POSITION

```ts
readonly static MAX_TABLE_SEPARATOR_POSITION: 100 = 100;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:18

***

### MAX_THICKNESS

```ts
readonly static MAX_THICKNESS: 10 = 10;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:20

***

### MIN_ANGLE

```ts
readonly static MIN_ANGLE: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:21

***

### MIN_OVERLAY_SIZE

```ts
readonly static MIN_OVERLAY_SIZE: 1 = 1;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:14

***

### MIN_TABLE_SEPARATOR_POSITION

```ts
readonly static MIN_TABLE_SEPARATOR_POSITION: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:17

***

### MIN_THICKNESS

```ts
readonly static MIN_THICKNESS: 1 = 1.0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:19

***

### SIZE_MAP_MIN

```ts
readonly static SIZE_MAP_MIN: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:23

## Accessors

### colorMapData

#### Get Signature

```ts
get colorMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:909

Color data for catalog sources

##### Returns

`Float32Array`

***

### isAngularSize

#### Get Signature

```ts
get isAngularSize(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:881

If the catalog source is in angular size

##### Returns

`boolean`

***

### isColorMapDisabled

#### Get Signature

```ts
get isColorMapDisabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1037

##### Returns

`boolean`

***

### isImagePixelSize

#### Get Signature

```ts
get isImagePixelSize(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:874

If the catalog source is in image pixel

##### Returns

`boolean`

***

### isOrientationMapDisabled

#### Get Signature

```ts
get isOrientationMapDisabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1041

##### Returns

`boolean`

***

### isSizeMajor

#### Get Signature

```ts
get isSizeMajor(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1033

##### Returns

`boolean`

***

### isSizeMapDisabled

#### Get Signature

```ts
get isSizeMapDisabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:993

##### Returns

`boolean`

***

### isSizeMinorMapDisabled

#### Get Signature

```ts
get isSizeMinorMapDisabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:997

##### Returns

`boolean`

***

### isSizeMinorTabEnabled

#### Get Signature

```ts
get isSizeMinorTabEnabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1001

##### Returns

`boolean`

***

### maxOverlaySize

#### Get Signature

```ts
get maxOverlaySize(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:782

##### Returns

`number`

***

### maxPointSizebyType

#### Get Signature

```ts
get maxPointSizebyType(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1005

##### Returns

`number`

***

### minorPointSizebyType

#### Get Signature

```ts
get minorPointSizebyType(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1025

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:778

##### Returns

`number`

***

### orientationMapData

#### Get Signature

```ts
get orientationMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:888

Orientation data for catalog sources

##### Returns

`Float32Array`

***

### pixelSizeFactor

#### Get Signature

```ts
get pixelSizeFactor(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:956

The pixel size factor if plotting angular size (factor-to-arcsec / arcsec)

##### Returns

`number`

***

### pointSizebyType

#### Get Signature

```ts
get pointSizebyType(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1017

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1045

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:930

Size data for catalog sources

##### Returns

`Float32Array`

***

### sizeMinorMapData

#### Get Signature

```ts
get sizeMinorMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:943

Minor size data for catalog sources

##### Returns

`Float32Array`

## Methods

### clearPlottedImageOverlayState()

```ts
clearPlottedImageOverlayState(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:838

#### Returns

`void`

***

### colorArray()

```ts
colorArray(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:919

#### Returns

`Float32Array`

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:250

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1054

#### Parameters

##### widgetSettings

`any`

#### Returns

`void`

***

### orientationArray()

```ts
orientationArray(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:898

#### Returns

`Float32Array`

***

### resetColorColumnValue()

```ts
resetColorColumnValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:419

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:258

Reset all settings of catalog source plot to default

#### Returns

`void`

***

### resetOrientationValue()

```ts
resetOrientationValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:345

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:488

Reset the maximum and minimum values for catalog source size to default

#### Returns

`void`

***

### resetSizeColumnValue()

```ts
resetSizeColumnValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:527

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:638

Reset the maximum or minimum values of minor axis for size mapping data to default

#### Parameters

##### type

`"min"` | `"max"`

"min" or "max"

#### Returns

`void`

***

### setAngleMax()

```ts
setAngleMax(max): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:301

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:309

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:824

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:745

Set unit for catalog source size

#### Parameters

##### unit

[`CatalogSizeUnits`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSizeUnits.md)

unit of catalog source size ([CatalogSizeUnits](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSizeUnits.md))

#### Returns

`void`

***

### setCatalogColor()

```ts
setCatalogColor(color): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:801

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:718

Set the catalog source display mode

#### Parameters

##### value

[`CatalogDisplayMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogDisplayMode.md)

display mode of catalog source

#### Returns

`void`

***

### setCatalogPlotType()

```ts
setCatalogPlotType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:774

#### Parameters

##### type

[`CatalogPlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogPlotType.md)

#### Returns

`void`

***

### setCatalogShape()

```ts
setCatalogShape(shape): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:809

Set the shape of catalog source

#### Parameters

##### shape

[`CatalogOverlayShape`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlayShape.md)

shape of catalog source

#### Returns

`void`

***

### setCatalogSize()

```ts
setCatalogSize(size): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:790

Set the size of catalog source

#### Parameters

##### size

`number`

size of catalog source in pixel or arcsec

#### Returns

`void`

***

### setCatalogTableAutoScroll()

```ts
setCatalogTableAutoScroll(isCatalogTableAutoScrollEnabled): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:770

#### Parameters

##### isCatalogTableAutoScrollEnabled

`boolean`

#### Returns

`void`

***

### setColorColumnMax()

```ts
setColorColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:392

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:406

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:451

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:431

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:383

Set the colormap direction

#### Parameters

##### isInvertedColorMap

`boolean`

#### Returns

`void`

***

### setColorScalingType()

```ts
setColorScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:443

Set the scaling type for color mapping data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

scaling type for color mapping data

#### Returns

`void`

***

### setDataTableColumnWidths()

```ts
setDataTableColumnWidths(vals): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:762

#### Parameters

##### vals

`number`\[]

#### Returns

`void`

***

### setHeaderTableColumnWidths()

```ts
setHeaderTableColumnWidths(vals): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:758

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:854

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:584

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:597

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:357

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:318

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:332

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

### setOrientationScalingType()

```ts
setOrientationScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:375

Set the scaling type for orientation data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:828

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### system

[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)

##### maxRows?

`number`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:858

#### Parameters

##### tabId

[`CatalogSettingsTabs`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSettingsTabs.md)

#### Returns

`void`

***

### setShowSelectedData()

```ts
setShowSelectedData(isShowingSelectedData): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:766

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:547

Set the size mapping depending on the area or diameter

#### Parameters

##### isSizeAreaMode

`boolean`

#### Returns

`void`

***

### setSizeAxisTab()

```ts
setSizeAxisTab(tab): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:576

#### Parameters

##### tab

\| [`SIZE_MAJOR`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSettingsTabs.md#size_major)
\| [`SIZE_MINOR`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSettingsTabs.md#size_minor)

#### Returns

`void`

***

### setSizeColumnMax()

```ts
setSizeColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:500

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:514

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:555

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:459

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:474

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:686

Set the minor axis mapping depending on the area or diameter

#### Parameters

##### isSizeMinorAreaMode

`boolean`

#### Returns

`void`

***

### setSizeMinorColumnMax()

```ts
setSizeMinorColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:611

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:625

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:694

Select the column for minor axis size mapping

#### Parameters

##### column

`string`

column name for minor axis size mapping

#### Returns

`void`

***

### setSizeMinorScalingType()

```ts
setSizeMinorScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:678

Set the scaling type of minor axis for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

scaling type of minor axis for size mapping

#### Returns

`void`

***

### setSizeScalingType()

```ts
setSizeScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:539

Set the scaling type for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

scaling type for size mapping

#### Returns

`void`

***

### setTableSeparatorPosition()

```ts
setTableSeparatorPosition(position): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:846

#### Parameters

##### position

`string`

#### Returns

`void`

***

### setThickness()

```ts
setThickness(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:867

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:754

Set angular unit for catalog source size in world coordinates

#### Parameters

##### unit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/AngularSizeUnit.md)

unit of catalog source size ([AngularSizeUnit](https://cartavis.org/carta-frontend/api/enums/enumerations/AngularSizeUnit.md))

#### Returns

`void`

***

### setxAxis()

```ts
setxAxis(xColumnName): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:816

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:820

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:969

#### Returns

`Float32Array`

***

### sizeMinorArray()

```ts
sizeMinorArray(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:981

#### Returns

`Float32Array`

***

### toConfig()

```ts
toConfig(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1073

#### Returns

`object`

##### catalogColor

```ts
catalogColor: string;
```

##### catalogFileId

```ts
catalogFileId: number;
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

##### tableSeparatorPosition

```ts
tableSeparatorPosition: string;
```

##### thickness

```ts
thickness: number;
```

***

### toggleSizeColumnMaxLock()

```ts
toggleSizeColumnMaxLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:653

#### Returns

`void`

***

### toggleSizeColumnMinLock()

```ts
toggleSizeColumnMinLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:646

#### Returns

`void`

***

### toggleSizeMinorColumnMaxLock()

```ts
toggleSizeMinorColumnMaxLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:667

#### Returns

`void`

***

### toggleSizeMinorColumnMinLock()

```ts
toggleSizeMinorColumnMinLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:660

#### Returns

`void`
