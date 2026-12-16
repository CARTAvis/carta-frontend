> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: HistogramWidgetStore

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:11

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new HistogramWidgetStore(): HistogramWidgetStore;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:334

#### Returns

`HistogramWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string = "z";
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:14

***

### currentMaxPix

```ts
currentMaxPix: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:34

***

### currentMinPix

```ts
currentMinPix: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:33

***

### currentNumBins

```ts
currentNumBins: number | null | undefined = null;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:36

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:19

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isCurrentAutoBins

```ts
isCurrentAutoBins: boolean = true;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:35

***

### isCurrentAutoBounds

```ts
isCurrentAutoBounds: boolean = true;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:32

***

### isFixedBounds

```ts
isFixedBounds: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:46

***

### isFixedNumBins

```ts
isFixedNumBins: boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:44

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:23

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:28

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:20

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:29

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
linePlotPointSize: number = 1.5;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:27

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:26

***

### maxNumBins

```ts
maxNumBins: number;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:41

***

### maxPix

```ts
maxPix: number | undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:48

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:16

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:18

***

### minPix

```ts
minPix: number | undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:47

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:15

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:17

***

### numBins

```ts
numBins: number | null | undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:45

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:24

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:25

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### settingsTabId

```ts
settingsTabId: HistogramSettingsTabs = HistogramSettingsTabs.CONFIG;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:12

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

### effectivePolarization

#### Get Signature

```ts
get effectivePolarization(): 
  | Polarizations
  | undefined;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:151

##### Returns

\| [`Polarizations`](https://cartavis.org/carta-frontend/api/enums/enumerations/Polarizations.md)
\| `undefined`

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

### isAbleToGenerate

#### Get Signature

```ts
get isAbleToGenerate(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:188

##### Returns

`boolean`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:143

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:147

##### Returns

`boolean`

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

## Methods

### cacheBounds()

```ts
cacheBounds(minPix, maxPix): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:404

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:409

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#clearframeentry)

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

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:69

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:91

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:79

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:374

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:413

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:400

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:159

#### Returns

`void`

***

### resetBounds()

```ts
resetBounds(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:166

#### Returns

`void`

***

### resetNumBins()

```ts
resetNumBins(): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:180

#### Returns

`void`

***

### setAutoBins()

```ts
setAutoBins(isAutoBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:130

#### Parameters

##### isAutoBins

`boolean`

#### Returns

`void`

***

### setAutoBounds()

```ts
setAutoBounds(isAutoBounds): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:118

#### Parameters

##### isAutoBounds

`boolean`

#### Returns

`void`

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:55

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:106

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:390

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:384

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLogScale()

```ts
setLogScale(isLogScale): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:98

#### Parameters

##### isLogScale

`boolean`

#### Returns

`void`

***

### setMaxNumBins()

```ts
setMaxNumBins(maxNumBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:139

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:126

#### Parameters

##### maxPix

`number`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(isMeanRmsVisible): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:396

#### Parameters

##### isMeanRmsVisible

`boolean`

#### Returns

`void`

***

### setMinPix()

```ts
setMinPix(minPix): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:122

#### Parameters

##### minPix

`number`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:110

#### Parameters

##### isMouseMoveIntoLinePlots

`boolean`

#### Returns

`void`

***

### setNumBins()

```ts
setNumBins(numBins): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:135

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:102

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:380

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

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:31

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:114

#### Parameters

##### tabId

[`HistogramSettingsTabs`](https://cartavis.org/carta-frontend/api/enums/enumerations/HistogramSettingsTabs.md)

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:64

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:84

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:74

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

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:447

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

***

### calculateRequirementsMap()

```ts
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetHistogramRequirements>>;
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:195

#### Parameters

##### widgetsMap

`Map`\<`string`, `HistogramWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

***

### diffHistoRequirements()

```ts
static diffHistoRequirements(originalRequirements, updatedRequirements): SetHistogramRequirements[];
```

Defined in: stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:263

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

#### Returns

`SetHistogramRequirements`\[]
