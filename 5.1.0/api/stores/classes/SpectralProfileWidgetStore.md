> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpectralProfileWidgetStore

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:43

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new SpectralProfileWidgetStore(coordinate?): SpectralProfileWidgetStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:366

#### Parameters

##### coordinate?

`string` = `"z"`

#### Returns

`SpectralProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### channel

```ts
channel: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:49

***

### channelValueRange

```ts
channelValueRange: NumberRange;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:77

***

### cursorX

```ts
cursorX: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:48

***

### fileId

```ts
fileId: number;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:26

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#fileid)

***

### fittingStore

```ts
readonly fittingStore: ProfileFittingStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:84

***

### intensityUnit

```ts
intensityUnit: string;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:55

***

### isHighlighted

```ts
isHighlighted: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:53

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:51

***

### isStreamingData

```ts
isStreamingData: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:52

***

### keep

```ts
keep: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:69

***

### lineColorMap

```ts
lineColorMap: Map<LineKey, string>;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:61

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:64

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:63

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:62

***

### markerTextVisible

```ts
markerTextVisible: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:50

***

### maskRange

```ts
maskRange: NumberRange;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:79

***

### maxX

```ts
maxX: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:45

***

### maxY

```ts
maxY: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:47

***

### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:59

***

### minX

```ts
minX: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:44

***

### minY

```ts
minY: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:46

***

### momentMask

```ts
momentMask: MomentMask;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:78

***

### momentRegionId

```ts
momentRegionId: number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:75

***

### plotType

```ts
plotType: PlotType;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:58

***

### primaryLineColor

```ts
primaryLineColor: string;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:60

***

### profileSelectionStore

```ts
readonly profileSelectionStore: SpectralProfileSelectionStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:83

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:27

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### secondaryAxisCursorInfoVisible

```ts
secondaryAxisCursorInfoVisible: boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:67

***

### selectedMoments

```ts
selectedMoments: Moment[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:80

***

### selectingMode

```ts
selectingMode: MomentSelectingMode;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:76

***

### settingsTabId

```ts
settingsTabId: SpectralProfilerSettingsTabs;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:65

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:82

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:28

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#type)

***

### PRIMARY_LINE_KEY

```ts
readonly static PRIMARY_LINE_KEY: "Primary" = "Primary";
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:72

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

### intensityOptions

#### Get Signature

```ts
get intensityOptions(): string[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:463

##### Returns

`string`\[]

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:609

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:613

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

### isIntensityConvertible

#### Get Signature

```ts
get isIntensityConvertible(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:459

##### Returns

`boolean`

***

### isMomentRegionValid

#### Get Signature

```ts
get isMomentRegionValid(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:664

##### Returns

`boolean`

***

### isSelectingMomentChannelRange

#### Get Signature

```ts
get isSelectingMomentChannelRange(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:617

##### Returns

`boolean`

***

### isSelectingMomentMaskRange

#### Get Signature

```ts
get isSelectingMomentMaskRange(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:621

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

### momentRegionInfo

#### Get Signature

```ts
get momentRegionInfo(): string;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:679

##### Returns

`string`

***

### momentRegionOptions

#### Get Signature

```ts
get momentRegionOptions(): OptionProps[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:642

##### Returns

`OptionProps`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:482

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#multiplotdata)

***

### profileNum

#### Get Signature

```ts
get profileNum(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:478

##### Returns

`number`

***

### selectedRange

#### Get Signature

```ts
get selectedRange(): object;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:625

##### Returns

`object`

###### center

```ts
center: number;
```

###### isHorizontal

```ts
isHorizontal: boolean;
```

###### width

```ts
width: number;
```

***

### transformedSpectralLines

#### Get Signature

```ts
get transformedSpectralLines(): SpectralLine[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:694

##### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/SpectralLine.md)\[]

***

### yUnit

#### Get Signature

```ts
get yUnit(): string;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:714

##### Returns

`string`

## Methods

### addSpectralLines()

```ts
addSpectralLines(spectralLines): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:277

#### Parameters

##### spectralLines

[`SpectralLine`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/SpectralLine.md)\[]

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

### clearMomentRangeSelectingMode()

```ts
clearMomentRangeSelectingMode(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:144

#### Returns

`void`

***

### clearProfileColors()

```ts
clearProfileColors(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:900

#### Returns

`void`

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

### clearSelectedMoments()

```ts
clearSelectedMoments(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:217

#### Returns

`void`

***

### clearSpectralLines()

```ts
clearSpectralLines(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:283

#### Returns

`void`

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:292

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:314

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:302

#### Returns

`void`

***

### deselectMoment()

```ts
deselectMoment(deselected): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:205

Delete moments to generate maps.

#### Parameters

##### deselected

`Moment`

Moment in CARTA.Moment.

#### Returns

`void`

***

### getProfileColor()

```ts
getProfileColor(lineKey): string;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:884

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#linekey)

#### Returns

`string`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:920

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:916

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

### isMomentSelected()

```ts
isMomentSelected(momentType): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:221

#### Parameters

##### momentType

`Moment`

#### Returns

`boolean`

***

### removeMomentByIndex()

```ts
removeMomentByIndex(removeIndex): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:211

#### Parameters

##### removeIndex

`number`

#### Returns

`void`

***

### removeProfileColor()

```ts
removeProfileColor(lineKey): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:896

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#linekey)

#### Returns

`void`

***

### requestingMomentCancelled()

```ts
requestingMomentCancelled(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:266

Cancel the moment maps request.

#### Returns

`void`

***

### requestMoment()

```ts
requestMoment(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:228

Request the moment maps.

#### Returns

`void`

***

### selectFrame()

```ts
selectFrame(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:955

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### selectMoment()

```ts
selectMoment(selected): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:194

Add moments to generate maps.

#### Parameters

##### selected

`Moment`

Moment in CARTA.Moment.

#### Returns

`void`

***

### selectMomentRegion()

```ts
selectMomentRegion(regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:134

Select region for generating moment maps.

#### Parameters

##### regionId

`number`

Region ID number.

#### Returns

`void`

***

### setChannel()

```ts
setChannel(channel): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:333

#### Parameters

##### channel

`number`

#### Returns

`void`

***

### setCursor()

```ts
setCursor(cursorVal): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:337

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

### setHighlighted()

```ts
setHighlighted(isHighlighted): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:273

#### Parameters

##### isHighlighted

`boolean`

#### Returns

`void`

***

### setKeep()

```ts
setKeep(bool): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:362

Keep previous moment maps.

#### Parameters

##### bool

`boolean`

A boolean. Set true to keep previous moment maps.

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:910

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:904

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:321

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:325

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMomentMask()

```ts
setMomentMask(momentMask): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:185

Mask for generating moment maps.

#### Parameters

##### momentMask

`MomentMask`

enum CARTA.MomentMask.

#### Returns

`void`

***

### setMomentRangeSelectingMode()

```ts
setMomentRangeSelectingMode(mode): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:138

#### Parameters

##### mode

[`MomentSelectingMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/MomentSelectingMode.md)

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:341

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMultiProfileIntensityUnit()

```ts
setMultiProfileIntensityUnit(intensityUnitStr): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:125

#### Parameters

##### intensityUnitStr

`string`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:329

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)

#### Returns

`void`

***

### setProfileColor()

```ts
setProfileColor(lineKey, color): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:888

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/5.1.0/api/models/index.md#linekey)

##### color

`string`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:92

Set region for the spectral profiler.

#### Parameters

##### fileId

`number`

File ID number.

##### regionId

`number`

Region ID number.

#### Returns

`void`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSecondaryAxisCursorInfoVisible()

```ts
setSecondaryAxisCursorInfoVisible(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:353

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setSelectedChannelRange()

```ts
setSelectedChannelRange(min, max): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:154

Set the channel range for generating moment maps.

#### Parameters

##### min

`number`

Number of first channel.

##### max

`number`

Number of last channel.

#### Returns

`void`

***

### setSelectedMaskRange()

```ts
setSelectedMaskRange(min, max): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:162

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:349

#### Parameters

##### tabId

[`SpectralProfilerSettingsTabs`](https://cartavis.org/carta-frontend/5.1.0/api/components/enumerations/SpectralProfilerSettingsTabs.md)

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:102

Set spectral coordinates.

#### Parameters

##### coordStr

`string`

A string of \<i>Spectral type (unit)\</i> like Frequency (GHz).

#### Returns

`void`

***

### setSpectralCoordinateSecondary()

```ts
setSpectralCoordinateSecondary(coordStr): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:108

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:119

Set the spectral system.

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralSystem.md)

Spectral system [SpectralSystem](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralSystem.md).

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:287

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:307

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:297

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:959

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

***

### updateStreamingDataStatus()

```ts
updateStreamingDataStatus(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:345

#### Parameters

##### val

`boolean`

#### Returns

`void`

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
static CalculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpectralRequirements>>;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:745

#### Parameters

##### widgetsMap

`Map`\<`string`, `SpectralProfileWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

***

### DiffSpectralRequirements()

```ts
static DiffSpectralRequirements(originalRequirements, updatedRequirements): SetSpectralRequirements[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:799

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

#### Returns

`SetSpectralRequirements`\[]
