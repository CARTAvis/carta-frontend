> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpatialProfileWidgetStore

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:16

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new SpatialProfileWidgetStore(coordinate?): SpatialProfileWidgetStore;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:121

#### Parameters

##### coordinate?

`string` = `"x"`

#### Returns

`SpatialProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string = "x";
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:17

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:23

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = false;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:24

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:30

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:25

***

### isWcsAxisVisible

```ts
isWcsAxisVisible: boolean = true;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:28

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:34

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:33

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:32

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:20

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:22

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:19

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:21

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:29

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:31

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### selectedStokes

```ts
selectedStokes: string = DEFAULT_STOKES;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:18

***

### settingsTabId

```ts
settingsTabId: SpatialProfilerSettingsTabs = SpatialProfilerSettingsTabs.STYLING;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:36

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:35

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:177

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

### fullCoordinate

#### Get Signature

```ts
get fullCoordinate(): string;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:163

##### Returns

`string`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:147

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:151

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

### isLineOrPolyline

#### Get Signature

```ts
get isLineOrPolyline(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:173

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

### isXProfile

#### Get Signature

```ts
get isXProfile(): boolean;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:143

##### Returns

`boolean`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): LineOption[];
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:155

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)\[]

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:58

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:80

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:68

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:138

#### Returns

`void`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:345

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:337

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:45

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:103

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:331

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:115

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:325

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setMarkerTextVisible()

```ts
setMarkerTextVisible(isMarkerTextVisible): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:87

#### Parameters

##### isMarkerTextVisible

`boolean`

#### Returns

`void`

***

### setMeanRmsVisible()

```ts
setMeanRmsVisible(isMeanRmsVisible): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:91

#### Parameters

##### isMeanRmsVisible

`boolean`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:107

#### Parameters

##### isMouseMoveIntoLinePlots

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:99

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:321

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:40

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

### setSelectedStokes()

```ts
setSelectedStokes(stokes): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:341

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:111

#### Parameters

##### val

[`SpatialProfilerSettingsTabs`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpatialProfilerSettingsTabs.md)

#### Returns

`void`

***

### setWcsAxisVisible()

```ts
setWcsAxisVisible(isWcsAxisVisible): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:95

#### Parameters

##### isWcsAxisVisible

`boolean`

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:53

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:73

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:63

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

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:385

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
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpatialRequirements>>;
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:211

#### Parameters

##### widgetsMap

`Map`\<`string`, `SpatialProfileWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

***

### diffSpatialRequirements()

```ts
static diffSpatialRequirements(originalRequirements, updatedRequirements): SetSpatialRequirements[];
```

Defined in: stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:257

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

#### Returns

`SetSpatialRequirements`\[]
