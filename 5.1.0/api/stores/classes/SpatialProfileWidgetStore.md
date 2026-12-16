> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpatialProfileWidgetStore

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:17

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new SpatialProfileWidgetStore(coordinate?): SpatialProfileWidgetStore;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:120

#### Parameters

##### coordinate?

`string` = `"x"`

#### Returns

`SpatialProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:18

***

### cursorX

```ts
cursorX: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:24

***

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:26

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:35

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:34

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:33

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:25

***

### maxX

```ts
maxX: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:21

***

### maxY

```ts
maxY: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:23

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:31

***

### minX

```ts
minX: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:20

***

### minY

```ts
minY: number;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:22

***

### plotType

```ts
plotType: PlotType;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:30

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:32

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### selectedStokes

```ts
selectedStokes: string;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:19

***

### settingsTabId

```ts
settingsTabId: SpatialProfilerSettingsTabs;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:37

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:36

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#type)

***

### wcsAxisVisible

```ts
wcsAxisVisible: boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:29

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:180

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

### fullCoordinate

#### Get Signature

```ts
get fullCoordinate(): string;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:166

##### Returns

`string`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:150

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:154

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

### isLineOrPolyline

#### Get Signature

```ts
get isLineOrPolyline(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:176

##### Returns

`boolean`

***

### isXProfile

#### Get Signature

```ts
get isXProfile(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:146

##### Returns

`boolean`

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

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): LineOption[];
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:158

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/LineOption.md)\[]

## Methods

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:57

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:79

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:67

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:348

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:340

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

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:44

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:102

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:334

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setLineRegionSampleWidth()

```ts
setLineRegionSampleWidth(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:114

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:328

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setMarkerTextVisible()

```ts
setMarkerTextVisible(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:86

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:90

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:106

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:98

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:324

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:39

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSelectedStokes()

```ts
setSelectedStokes(stokes): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:344

#### Parameters

##### stokes

`string`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:110

#### Parameters

##### val

[`SpatialProfilerSettingsTabs`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/SpatialProfilerSettingsTabs.md)

#### Returns

`void`

***

### setWcsAxisVisible()

```ts
setWcsAxisVisible(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:94

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:52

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:72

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:62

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:388

#### Returns

`object`

##### coordinate

```ts
coordinate: string;
```

##### linePlotPointSize

```ts
linePlotPointSize: number;
```

##### lineWidth

```ts
lineWidth: number;
```

##### maxXVal

```ts
maxXVal: number;
```

##### maxYVal

```ts
maxYVal: number;
```

##### meanRmsVisible

```ts
meanRmsVisible: boolean;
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

##### wcsAxisVisible

```ts
wcsAxisVisible: boolean;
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
static CalculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpatialRequirements>>;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:214

#### Parameters

##### widgetsMap

`Map`\<`string`, `SpatialProfileWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

***

### DiffSpatialRequirements()

```ts
static DiffSpatialRequirements(originalRequirements, updatedRequirements): SetSpatialRequirements[];
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:260

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

#### Returns

`SetSpatialRequirements`\[]
