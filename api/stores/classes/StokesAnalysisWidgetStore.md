> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: StokesAnalysisWidgetStore

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:27

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new StokesAnalysisWidgetStore(): StokesAnalysisWidgetStore;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:212

#### Returns

`StokesAnalysisWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### areAxesEqual

```ts
areAxesEqual: boolean = DEFAULTS.equalAxes;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:62

***

### channel

```ts
channel: number = 0;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:45

***

### colorMap

```ts
colorMap: string = DEFAULTS.colorMap;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:63

***

### colorPixel

```ts
colorPixel: object;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:64

#### color

```ts
color: Uint8ClampedArray;
```

#### size

```ts
size: number;
```

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isFractionalPolVisible

```ts
isFractionalPolVisible: boolean = DEFAULTS.fractionalPolVisible;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:52

***

### isInvertedColorMap

```ts
isInvertedColorMap: boolean = DEFAULTS.invertedColorMap;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:66

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:49

***

### isMouseMoveIntoScatterPlots

```ts
isMouseMoveIntoScatterPlots: boolean = false;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:48

***

### linePlotcursorX

```ts
linePlotcursorX: number = 0;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:44

***

### linePlotPointSize

```ts
linePlotPointSize: number = DEFAULTS.linePlotPointSize;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:60

***

### lineWidth

```ts
lineWidth: number = DEFAULTS.lineWidth;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:59

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:56

***

### pointTransparency

```ts
pointTransparency: number = DEFAULTS.pointTransparency;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:65

***

### polAngleMaxY

```ts
polAngleMaxY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:35

***

### polAngleMinY

```ts
polAngleMinY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:34

***

### polIntensityMaxY

```ts
polIntensityMaxY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:33

***

### polIntensityMinY

```ts
polIntensityMinY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:32

***

### primaryLineColor

```ts
primaryLineColor: string = DEFAULTS.primaryLineColor;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:57

***

### quMaxY

```ts
quMaxY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:31

***

### quMinY

```ts
quMinY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:30

***

### quScatterEqualXmax

```ts
quScatterEqualXmax: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:41

***

### quScatterEqualXmin

```ts
quScatterEqualXmin: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:40

***

### quScatterEqualYmax

```ts
quScatterEqualYmax: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:43

***

### quScatterEqualYmin

```ts
quScatterEqualYmin: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:42

***

### quScatterMaxX

```ts
quScatterMaxX: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:37

***

### quScatterMaxY

```ts
quScatterMaxY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:39

***

### quScatterMinX

```ts
quScatterMinX: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:36

***

### quScatterMinY

```ts
quScatterMinY: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:38

***

### referenceAxesThickness

```ts
referenceAxesThickness: number = 2;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:68

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### scatterChartArea

```ts
scatterChartArea: ChartArea;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:50

***

### scatterOutRangePointsZIndex

```ts
scatterOutRangePointsZIndex: number[];
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:53

***

### scatterPlotCursorX

```ts
scatterPlotCursorX: number = 0;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:46

***

### scatterPlotCursorY

```ts
scatterPlotCursorY: number = 0;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:47

***

### scatterPlotPointSize

```ts
scatterPlotPointSize: number = DEFAULTS.scatterPlotPointSize;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:61

***

### secondaryLineColor

```ts
secondaryLineColor: string = DEFAULTS.secondaryLineColor;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:58

***

### settingsTabId

```ts
settingsTabId: StokesAnalysisSettingsTabs = StokesAnalysisSettingsTabs.CONVERSION;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:70

***

### sharedMaxX

```ts
sharedMaxX: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:29

***

### sharedMinX

```ts
sharedMinX: number | undefined = undefined;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:28

***

### shouldShowReferenceAxes

```ts
shouldShowReferenceAxes: boolean = true;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:67

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:69

***

### statsType

```ts
statsType: StatsType = CARTA.StatsType.Mean;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:51

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:15

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#type)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md) | `null` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:93

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:53

##### Returns

`number` | `null`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:97

##### Returns

`string` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:121

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:46

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isLinePlotsAutoScaledX

#### Get Signature

```ts
get isLinePlotsAutoScaledX(): boolean;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:359

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### isPolAngleAutoScaledY

#### Get Signature

```ts
get isPolAngleAutoScaledY(): boolean;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:371

##### Returns

`boolean`

***

### isPolIntensityAutoScaledY

#### Get Signature

```ts
get isPolIntensityAutoScaledY(): boolean;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:367

##### Returns

`boolean`

***

### isQULinePlotAutoScaledY

#### Get Signature

```ts
get isQULinePlotAutoScaledY(): boolean;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:363

##### Returns

`boolean`

***

### referenceAxesColor

#### Get Signature

```ts
get referenceAxesColor(): any;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:375

##### Returns

`any`

## Methods

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearLinePlotsXYBounds()

```ts
clearLinePlotsXYBounds(): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:238

#### Returns

`void`

***

### clearPolIntensityYBounds()

```ts
clearPolIntensityYBounds(): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:183

#### Returns

`void`

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearScatterPlotXYBounds()

```ts
clearScatterPlotXYBounds(): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:249

#### Returns

`void`

***

### clearSharedXBounds()

```ts
clearSharedXBounds(): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:173

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:261

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:379

#### Parameters

##### widgetSettings

`any`

#### Returns

`void`

***

### setChannel()

```ts
setChannel(channel): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:188

#### Parameters

##### channel

`number`

#### Returns

`void`

***

### setColormap()

```ts
setColormap(colormap): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:340

#### Parameters

##### colormap

`string`

#### Returns

`void`

***

### setEqualAxesValue()

```ts
setEqualAxesValue(hasEqualAxes): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:336

#### Parameters

##### hasEqualAxes

`boolean`

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setFractionalPolVisible()

```ts
setFractionalPolVisible(isFractionalPolVisible): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:201

#### Parameters

##### isFractionalPolVisible

`boolean`

#### Returns

`void`

***

### setInvertedColorMap()

```ts
setInvertedColorMap(isInvertedColorMap): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:302

#### Parameters

##### isInvertedColorMap

`boolean`

#### Returns

`void`

***

### setlinePlotCursorX()

```ts
setlinePlotCursorX(cursorVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:192

#### Parameters

##### cursorVal

`number`

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:324

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(val): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:318

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:146

#### Parameters

##### isMouseMoveIntoLinePlots

`boolean`

#### Returns

`void`

***

### setMouseMoveIntoScatterPlots()

```ts
setMouseMoveIntoScatterPlots(isMouseMoveIntoScatterPlots): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:142

#### Parameters

##### isMouseMoveIntoScatterPlots

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:306

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPointTransparency()

```ts
setPointTransparency(val): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:345

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setPolAngleXYBounds()

```ts
setPolAngleXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:280

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setPolAngleYBounds()

```ts
setPolAngleYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:223

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setPolIntensityXYBounds()

```ts
setPolIntensityXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:273

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setPolIntensityYBounds()

```ts
setPolIntensityYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:178

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:310

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setQULinePlotsXYBounds()

```ts
setQULinePlotsXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:266

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setQULinePlotYBounds()

```ts
setQULinePlotYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:228

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setQUScatterPlotEqualXYBounds()

```ts
setQUScatterPlotEqualXYBounds(
   xMin, 
   xMax, 
   yMin, 
   yMax
): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:294

#### Parameters

##### xMin

`number`

##### xMax

`number`

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### setQUScatterPlotXBounds()

```ts
setQUScatterPlotXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:218

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setQUScatterPlotXYBounds()

```ts
setQUScatterPlotXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:287

#### Parameters

##### minX

`number`

##### maxX

`number`

##### minY

`number`

##### maxY

`number`

#### Returns

`void`

***

### setQUScatterPlotYBounds()

```ts
setQUScatterPlotYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:233

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:206

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setScatterChartAres()

```ts
setScatterChartAres(chartArea): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:138

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### setScatterPlotCursor()

```ts
setScatterPlotCursor(cursorVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:196

#### Parameters

##### cursorVal

###### x

`number`

###### y

`number`

#### Returns

`void`

***

### setScatterPlotPointSize()

```ts
setScatterPlotPointSize(val): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:330

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSecondaryLineColor()

```ts
setSecondaryLineColor(color): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:314

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:351

#### Parameters

##### tabId

[`StokesAnalysisSettingsTabs`](https://cartavis.org/carta-frontend/api/enums/enumerations/StokesAnalysisSettingsTabs.md)

#### Returns

`void`

***

### setSharedXBounds()

```ts
setSharedXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:168

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setShowReferenceAxes()

```ts
setShowReferenceAxes(shouldShowReferenceAxes): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:355

#### Parameters

##### shouldShowReferenceAxes

`boolean`

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:156

#### Parameters

##### coordStr

`string`

#### Returns

`void`

***

### setSpectralSystem()

```ts
setSpectralSystem(specsys): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:162

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### setStatsType()

```ts
setStatsType(statsType): void;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:150

#### Parameters

##### statsType

`StatsType`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): object;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:414

#### Returns

`object`

##### colorMap

```ts
colorMap: string;
```

##### equalAxes

```ts
equalAxes: boolean;
```

##### linePlotPointSize

```ts
linePlotPointSize: number;
```

##### lineWidth

```ts
lineWidth: number;
```

##### plotType

```ts
plotType: PlotType;
```

##### pointTransparency

```ts
pointTransparency: number;
```

##### primaryLineColor

```ts
primaryLineColor: string;
```

##### scatterPlotPointSize

```ts
scatterPlotPointSize: number;
```

##### secondaryLineColor

```ts
secondaryLineColor: string;
```

***

### addToRequirementsMap()

```ts
static addToRequirementsMap(updatedRequirements, widgetsMap): Map<number, Map<number, SetSpectralRequirements>>;
```

Defined in: stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:87

#### Parameters

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### widgetsMap

`Map`\<`string`, `StokesAnalysisWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

***

### calculateRequirementsArray()

```ts
static calculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`calculateRequirementsArray`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)
