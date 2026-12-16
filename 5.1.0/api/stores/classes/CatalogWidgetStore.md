> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogWidgetStore

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:73

## Constructors

### Constructor

```ts
new CatalogWidgetStore(catalogFileId): CatalogWidgetStore;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:165

#### Parameters

##### catalogFileId

`number`

#### Returns

`CatalogWidgetStore`

## Properties

### angleMax

```ts
angleMax: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:162

***

### angleMin

```ts
angleMin: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:163

***

### canvasSizeUnit

```ts
canvasSizeUnit: CatalogSizeUnits;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:138

***

### catalogColor

```ts
catalogColor: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:118

***

### catalogDisplayMode

```ts
catalogDisplayMode: CatalogDisplayMode;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:126

***

### catalogFileId

```ts
catalogFileId: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:110

***

### catalogPlotType

```ts
catalogPlotType: CatalogPlotType;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:115

***

### catalogShape

```ts
catalogShape: CatalogOverlayShape;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:119

***

### catalogSize

```ts
catalogSize: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:116

***

### catalogTableAutoScroll

```ts
catalogTableAutoScroll: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:114

***

### colorColumnMax

```ts
colorColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:152

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### colorColumnMin

```ts
colorColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:153

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### colorMap

```ts
colorMap: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:154

***

### colorMapColumn

```ts
colorMapColumn: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:151

***

### colorScalingType

```ts
colorScalingType: FrameScaling;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:155

***

### dataTableColumnWidths

```ts
dataTableColumnWidths: number[];
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:112

***

### headerTableColumnWidths

```ts
headerTableColumnWidths: number[];
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:111

***

### highlightColor

```ts
highlightColor: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:123

***

### invertedColorMap

```ts
invertedColorMap: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:156

***

### orientationMapColumn

```ts
orientationMapColumn: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:158

***

### orientationMax

```ts
orientationMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:159

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### orientationMin

```ts
orientationMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:160

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### orientationScalingType

```ts
orientationScalingType: FrameScaling;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:161

***

### OverlaySize

```ts
OverlaySize: Map<string, {
  max: number;
  min: number;
}>;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:85

***

### settingsTabId

```ts
settingsTabId: CatalogSettingsTabs;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:124

***

### showedCatalogSize

```ts
showedCatalogSize: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:117

***

### showSelectedData

```ts
showSelectedData: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:113

***

### sizeArea

```ts
sizeArea: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:133

***

### sizeAxisTabId

```ts
sizeAxisTabId: 
  | SIZE_MAJOR
  | SIZE_MINOR;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:135

***

### sizeColumnMax

```ts
sizeColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:129

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### sizeColumnMaxLocked

```ts
sizeColumnMaxLocked: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:137

***

### sizeColumnMin

```ts
sizeColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:130

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### sizeColumnMinLocked

```ts
sizeColumnMinLocked: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:136

***

### sizeMapColumn

```ts
sizeMapColumn: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:128

***

### sizeMax

```ts
sizeMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:131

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:132

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### sizeMinorArea

```ts
sizeMinorArea: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:146

***

### sizeMinorColumnMax

```ts
sizeMinorColumnMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:142

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### sizeMinorColumnMaxLocked

```ts
sizeMinorColumnMaxLocked: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:149

***

### sizeMinorColumnMin

```ts
sizeMinorColumnMin: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:143

#### clipd

```ts
clipd: number;
```

#### default

```ts
default: number;
```

***

### sizeMinorColumnMinLocked

```ts
sizeMinorColumnMinLocked: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:148

***

### sizeMinorMapColumn

```ts
sizeMinorMapColumn: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:141

***

### sizeMinorMax

```ts
sizeMinorMax: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:144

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:145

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
sizeMinorScalingType: FrameScaling;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:147

***

### sizeScalingType

```ts
sizeScalingType: FrameScaling;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:134

***

### tableSeparatorPosition

```ts
tableSeparatorPosition: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:122

***

### thickness

```ts
thickness: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:125

***

### worldSizeUnit

```ts
worldSizeUnit: AngularSizeUnit;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:139

***

### xAxis

```ts
xAxis: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:120

***

### yAxis

```ts
yAxis: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:121

***

### MaxAngle

```ts
readonly static MaxAngle: 720 = 720;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:82

***

### MaxAreaSize

```ts
readonly static MaxAreaSize: 4000 = 4000;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:76

***

### MaxOverlaySize

```ts
readonly static MaxOverlaySize: 50 = 50;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:75

***

### MaxTableSeparatorPosition

```ts
readonly static MaxTableSeparatorPosition: 100 = 100;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:78

***

### MaxThickness

```ts
readonly static MaxThickness: 10 = 10;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:80

***

### MinAngle

```ts
readonly static MinAngle: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:81

***

### MinOverlaySize

```ts
readonly static MinOverlaySize: 1 = 1;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:74

***

### MinTableSeparatorPosition

```ts
readonly static MinTableSeparatorPosition: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:77

***

### MinThickness

```ts
readonly static MinThickness: 1 = 1.0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:79

***

### SizeMapMin

```ts
readonly static SizeMapMin: 0 = 0;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:83

## Accessors

### colorMapData

#### Get Signature

```ts
get colorMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:957

Color data for catalog sources

##### Returns

`Float32Array`

***

### disableColorMap

#### Get Signature

```ts
get disableColorMap(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1085

##### Returns

`boolean`

***

### disableOrientationMap

#### Get Signature

```ts
get disableOrientationMap(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1089

##### Returns

`boolean`

***

### disableSizeMap

#### Get Signature

```ts
get disableSizeMap(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1041

##### Returns

`boolean`

***

### disableSizeMinorMap

#### Get Signature

```ts
get disableSizeMinorMap(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1045

##### Returns

`boolean`

***

### enableSizeMinorTab

#### Get Signature

```ts
get enableSizeMinorTab(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1049

##### Returns

`boolean`

***

### isAngularSize

#### Get Signature

```ts
get isAngularSize(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:929

If the catalog source is in angular size

##### Returns

`boolean`

***

### isImagePixelSize

#### Get Signature

```ts
get isImagePixelSize(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:922

If the catalog source is in image pixel

##### Returns

`boolean`

***

### maxOverlaySize

#### Get Signature

```ts
get maxOverlaySize(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:852

##### Returns

`number`

***

### maxPointSizebyType

#### Get Signature

```ts
get maxPointSizebyType(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1053

##### Returns

`number`

***

### minorPointSizebyType

#### Get Signature

```ts
get minorPointSizebyType(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1073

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:848

##### Returns

`number`

***

### orientationMapData

#### Get Signature

```ts
get orientationMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:936

Orientation data for catalog sources

##### Returns

`Float32Array`

***

### pixelSizeFactor

#### Get Signature

```ts
get pixelSizeFactor(): number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1004

The pixel size factor if plotting angular size (factor-to-arcsec / arcsec)

##### Returns

`number`

***

### pointSizebyType

#### Get Signature

```ts
get pointSizebyType(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1065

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
get shapeSettings(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1093

##### Returns

`object`

###### areaBase

```ts
areaBase: number;
```

###### diameterBase

```ts
diameterBase: number;
```

###### featherWidth

```ts
featherWidth: number;
```

###### thicknessBase

```ts
thicknessBase: number;
```

***

### sizeMajor

#### Get Signature

```ts
get sizeMajor(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1081

##### Returns

`boolean`

***

### sizeMapData

#### Get Signature

```ts
get sizeMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:978

Size data for catalog sources

##### Returns

`Float32Array`

***

### sizeMinorMapData

#### Get Signature

```ts
get sizeMinorMapData(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:991

Minor size data for catalog sources

##### Returns

`Float32Array`

## Methods

### colorArray()

```ts
colorArray(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:967

#### Returns

`Float32Array`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1102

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:946

#### Returns

`Float32Array`

***

### resetColorColumnValue()

```ts
resetColorColumnValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:489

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:329

Reset all settings of catalog source plot to default

#### Returns

`void`

***

### resetOrientationValue()

```ts
resetOrientationValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:415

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:558

Reset the maximum and minimum values for catalog source size to default

#### Returns

`void`

***

### resetSizeColumnValue()

```ts
resetSizeColumnValue(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:597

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:708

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:371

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:379

Set the minimum orientation value

#### Parameters

##### min

`number`

min degree of orientation

#### Returns

`void`

***

### setCanvasSizeUnit()

```ts
setCanvasSizeUnit(unit): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:815

Set unit for catalog source size

#### Parameters

##### unit

[`CatalogSizeUnits`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogSizeUnits.md)

unit of catalog source size ([CatalogSizeUnits](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogSizeUnits.md))

#### Returns

`void`

***

### setCatalogColor()

```ts
setCatalogColor(color): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:871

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:788

Set the catalog source display mode

#### Parameters

##### value

[`CatalogDisplayMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogDisplayMode.md)

display mode of catalog source

#### Returns

`void`

***

### setCatalogPlotType()

```ts
setCatalogPlotType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:844

#### Parameters

##### type

[`CatalogPlotType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogPlotType.md)

#### Returns

`void`

***

### setCatalogShape()

```ts
setCatalogShape(shape): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:879

Set the shape of catalog source

#### Parameters

##### shape

[`CatalogOverlayShape`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogOverlayShape.md)

shape of catalog source

#### Returns

`void`

***

### setCatalogSize()

```ts
setCatalogSize(size): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:860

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
setCatalogTableAutoScroll(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:840

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setColorColumnMax()

```ts
setColorColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:462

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:476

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:521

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:501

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
setColorMapDirection(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:453

Set the colormap direction

#### Parameters

##### val

`boolean`

true for inverted colormap, false for normal colormap

#### Returns

`void`

***

### setColorScalingType()

```ts
setColorScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:513

Set the scaling type for color mapping data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

scaling type for color mapping data

#### Returns

`void`

***

### setDataTableColumnWidths()

```ts
setDataTableColumnWidths(vals): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:832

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:828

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:902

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:654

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:667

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:427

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:388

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:402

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:445

Set the scaling type for orientation data

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

scaling type for orientation data

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:906

#### Parameters

##### tabId

[`CatalogSettingsTabs`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogSettingsTabs.md)

#### Returns

`void`

***

### setShowSelectedData()

```ts
setShowSelectedData(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:836

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setSizeArea()

```ts
setSizeArea(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:617

Set the size mapping depending on the area or diameter

#### Parameters

##### val

`boolean`

true for area, false for diameter

#### Returns

`void`

***

### setSizeAxisTab()

```ts
setSizeAxisTab(tab): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:646

#### Parameters

##### tab

\| [`SIZE_MAJOR`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogSettingsTabs.md#size_major)
\| [`SIZE_MINOR`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogSettingsTabs.md#size_minor)

#### Returns

`void`

***

### setSizeColumnMax()

```ts
setSizeColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:570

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:584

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:625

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:529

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:544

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
setSizeMinorArea(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:756

Set the minor axis mapping depending on the area or diameter

#### Parameters

##### val

`boolean`

true for area, false for diameter

#### Returns

`void`

***

### setSizeMinorColumnMax()

```ts
setSizeMinorColumnMax(val, type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:681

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:695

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:764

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:748

Set the scaling type of minor axis for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

scaling type of minor axis for size mapping

#### Returns

`void`

***

### setSizeScalingType()

```ts
setSizeScalingType(type): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:609

Set the scaling type for size mapping

#### Parameters

##### type

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

scaling type for size mapping

#### Returns

`void`

***

### setTableSeparatorPosition()

```ts
setTableSeparatorPosition(position): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:894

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:915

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:824

Set angular unit for catalog source size in world coordinates

#### Parameters

##### unit

[`AngularSizeUnit`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/AngularSizeUnit.md)

unit of catalog source size ([AngularSizeUnit](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/AngularSizeUnit.md))

#### Returns

`void`

***

### setxAxis()

```ts
setxAxis(xColumnName): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:886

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:890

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1017

#### Returns

`Float32Array`

***

### sizeMinorArray()

```ts
sizeMinorArray(): Float32Array;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1029

#### Returns

`Float32Array`

***

### toConfig()

```ts
toConfig(): object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:1121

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

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:723

#### Returns

`void`

***

### toggleSizeColumnMinLock()

```ts
toggleSizeColumnMinLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:716

#### Returns

`void`

***

### toggleSizeMinorColumnMaxLock()

```ts
toggleSizeMinorColumnMaxLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:737

#### Returns

`void`

***

### toggleSizeMinorColumnMinLock()

```ts
toggleSizeMinorColumnMinLock(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogWidgetStore.ts:730

#### Returns

`void`
