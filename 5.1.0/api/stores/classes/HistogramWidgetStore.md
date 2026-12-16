> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: HistogramWidgetStore

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:12

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new HistogramWidgetStore(): HistogramWidgetStore;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:333

#### Returns

`HistogramWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:15

***

### currentAutoBins

```ts
currentAutoBins: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:36

***

### currentAutoBounds

```ts
currentAutoBounds: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:33

***

### currentMaxPix

```ts
currentMaxPix: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:35

***

### currentMinPix

```ts
currentMinPix: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:34

***

### currentNumBins

```ts
currentNumBins: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:37

***

### cursorX

```ts
cursorX: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:20

***

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#fileid)

***

### fixedBounds

```ts
fixedBounds: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:45

***

### fixedNumBins

```ts
fixedNumBins: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:43

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:21

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:30

#### maxXVal

```ts
maxXVal: number;
```

#### maxYVal

```ts
maxYVal: number;
```

#### minXVal

```ts
minXVal: number;
```

#### minYVal

```ts
minYVal: number;
```

***

### linePlotPointSize

```ts
linePlotPointSize: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:28

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:27

***

### logScaleY

```ts
logScaleY: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:24

***

### maxNumBins

```ts
maxNumBins: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:40

***

### maxPix

```ts
maxPix: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:47

***

### maxX

```ts
maxX: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:17

***

### maxY

```ts
maxY: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:19

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:29

***

### minPix

```ts
minPix: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:46

***

### minX

```ts
minX: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:16

***

### minY

```ts
minY: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:18

***

### numBins

```ts
numBins: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:44

***

### plotType

```ts
plotType: PlotType;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:25

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:26

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### settingsTabId

```ts
settingsTabId: HistogramSettingsTabs;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:13

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#type)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:54

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectivePolarization

#### Get Signature

```ts
get effectivePolarization(): POLARIZATIONS;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:150

##### Returns

[`POLARIZATIONS`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/POLARIZATIONS.md)

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:108

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:68

##### Returns

`number`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:112

##### Returns

`string`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:136

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isAbleToGenerate

#### Get Signature

```ts
get isAbleToGenerate(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:187

##### Returns

`boolean`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:142

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:146

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:61

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### matchesSelectedRegion

#### Get Signature

```ts
get matchesSelectedRegion(): boolean;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:123

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`matchesSelectedRegion`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#matchesselectedregion)

## Methods

### cacheBounds()

```ts
cacheBounds(minPix, maxPix): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:409

#### Parameters

##### minPix

`number`

##### maxPix

`number`

#### Returns

`void`

***

### cacheNumBins()

```ts
cacheNumBins(numBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:414

#### Parameters

##### numBins

`number`

#### Returns

`void`

***

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:38

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:42

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:68

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:90

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:78

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:418

#### Parameters

##### widgetSettings

`any`

#### Returns

`void`

***

### initXYBoundaries()

```ts
initXYBoundaries(
   minXVal, 
   maxXVal, 
   minYVal, 
   maxYVal
): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:405

#### Parameters

##### minXVal

`number`

##### maxXVal

`number`

##### minYVal

`number`

##### maxYVal

`number`

#### Returns

`void`

***

### onResetConfig()

```ts
onResetConfig(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:158

#### Returns

`void`

***

### resetBounds()

```ts
resetBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:165

#### Returns

`void`

***

### resetNumBins()

```ts
resetNumBins(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:179

#### Returns

`void`

***

### setAutoBins()

```ts
setAutoBins(autoBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:129

#### Parameters

##### autoBins

`boolean`

#### Returns

`void`

***

### setAutoBounds()

```ts
setAutoBounds(autoBounds): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:117

#### Parameters

##### autoBounds

`boolean`

#### Returns

`void`

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:54

#### Parameters

##### coordinate

`string`

#### Returns

`void`

***

### setCursor()

```ts
setCursor(cursorVal): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:105

#### Parameters

##### cursorVal

`number`

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:50

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:395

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:389

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLogScale()

```ts
setLogScale(logScale): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:97

#### Parameters

##### logScale

`boolean`

#### Returns

`void`

***

### setMaxNumBins()

```ts
setMaxNumBins(maxNumBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:138

#### Parameters

##### maxNumBins

`number`

#### Returns

`void`

***

### setMaxPix()

```ts
setMaxPix(maxPix): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:125

#### Parameters

##### maxPix

`number`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(val): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:401

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMinPix()

```ts
setMinPix(minPix): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:121

#### Parameters

##### minPix

`number`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(val): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:109

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setNumBins()

```ts
setNumBins(numBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:134

#### Parameters

##### numBins

`number`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:101

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:385

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:46

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:113

#### Parameters

##### tabId

[`HistogramSettingsTabs`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/HistogramSettingsTabs.md)

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:63

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setXYBounds()

```ts
setXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:83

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

### setYBounds()

```ts
setYBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:73

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): object;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:452

#### Returns

`object`

##### linePlotPointSize

```ts
linePlotPointSize: number;
```

##### lineWidth

```ts
lineWidth: number;
```

##### logScaleY

```ts
logScaleY: boolean;
```

##### maxXVal

```ts
maxXVal: number;
```

##### maxYVal

```ts
maxYVal: number;
```

##### minXVal

```ts
minXVal: number;
```

##### minYVal

```ts
minYVal: number;
```

##### plotType

```ts
plotType: PlotType;
```

##### primaryLineColor

```ts
primaryLineColor: string;
```

***

### CalculateRequirementsArray()

```ts
static CalculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:140

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`CalculateRequirementsArray`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)

***

### CalculateRequirementsMap()

```ts
static CalculateRequirementsMap(widgetsMap): Map<number, Map<number, SetHistogramRequirements>>;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:194

#### Parameters

##### widgetsMap

`Map`\<`string`, `HistogramWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

***

### DiffHistoRequirements()

```ts
static DiffHistoRequirements(originalRequirements, updatedRequirements): SetHistogramRequirements[];
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:262

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

#### Returns

`SetHistogramRequirements`\[]
