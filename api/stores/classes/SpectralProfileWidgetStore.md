> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralProfileWidgetStore

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:35

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md)

## Constructors

### Constructor

```ts
new SpectralProfileWidgetStore(coordinate?): SpectralProfileWidgetStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:360

#### Parameters

##### coordinate?

`string` = `"z"`

#### Returns

`SpectralProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### channel

```ts
channel: number = 0;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:41

***

### channelValueRange

```ts
channelValueRange: NumberRange;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:69

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:40

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:13

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#fileid)

***

### fittingStore

```ts
readonly fittingStore: ProfileFittingStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:76

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:47

***

### isHighlighted

```ts
isHighlighted: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:45

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:42

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:51

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:43

***

### isSecondaryAxisCursorInfoVisible

```ts
isSecondaryAxisCursorInfoVisible: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:59

***

### isStreamingData

```ts
isStreamingData: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:44

***

### lineColorMap

```ts
lineColorMap: Map<LineKey, string>;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:53

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:56

#### maxXVal

```ts
maxXVal: number | undefined;
```

#### maxYVal

```ts
maxYVal: number | undefined;
```

#### minXVal

```ts
minXVal: number | undefined;
```

#### minYVal

```ts
minYVal: number | undefined;
```

***

### linePlotPointSize

```ts
linePlotPointSize: number = 1.5;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:55

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:54

***

### maskRange

```ts
maskRange: NumberRange;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:71

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:37

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:39

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:36

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:38

***

### momentMask

```ts
momentMask: MomentMask = CARTA.MomentMask.None;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:70

***

### momentRegionId

```ts
momentRegionId: number = RegionId.ACTIVE;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:67

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:50

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:52

***

### profileSelectionStore

```ts
readonly profileSelectionStore: SpectralProfileSelectionStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:75

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:14

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### selectedMoments

```ts
selectedMoments: Moment[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:72

***

### selectingMode

```ts
selectingMode: MomentSelectingMode = MomentSelectingMode.NONE;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:68

***

### settingsTabId

```ts
settingsTabId: SpectralProfilerSettingsTabs = SpectralProfilerSettingsTabs.CONVERSION;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:57

***

### shouldKeep

```ts
shouldKeep: boolean = false;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:61

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:74

***

### type

```ts
type: RegionsType;
```

Defined in: stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:15

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#type)

***

### PRIMARY_LINE_KEY

```ts
readonly static PRIMARY_LINE_KEY: "Primary" = "Primary";
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:64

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

### intensityOptions

#### Get Signature

```ts
get intensityOptions(): string[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:452

##### Returns

`string`\[]

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:595

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:599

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

### isIntensityConvertible

#### Get Signature

```ts
get isIntensityConvertible(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:448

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

### isMomentRegionValid

#### Get Signature

```ts
get isMomentRegionValid(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:650

##### Returns

`boolean`

***

### isSelectingMomentChannelRange

#### Get Signature

```ts
get isSelectingMomentChannelRange(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:603

##### Returns

`boolean`

***

### isSelectingMomentMaskRange

#### Get Signature

```ts
get isSelectingMomentMaskRange(): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:607

##### Returns

`boolean`

***

### momentRegionInfo

#### Get Signature

```ts
get momentRegionInfo(): string | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:665

##### Returns

`string` | `undefined`

***

### momentRegionOptions

#### Get Signature

```ts
get momentRegionOptions(): OptionProps[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:628

##### Returns

`OptionProps`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData | null;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:471

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/api/stores/index.md#multiplotdata) | `null`

***

### profileNum

#### Get Signature

```ts
get profileNum(): number;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:467

##### Returns

`number`

***

### selectedRange

#### Get Signature

```ts
get selectedRange(): 
  | {
  center: number;
  isHorizontal: boolean;
  width: number;
}
  | null;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:611

##### Returns

\| \{
`center`: `number`;
`isHorizontal`: `boolean`;
`width`: `number`;
}
\| `null`

***

### transformedSpectralLines

#### Get Signature

```ts
get transformedSpectralLines(): SpectralLine[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:680

##### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/api/stores/interfaces/SpectralLine.md)\[]

***

### yUnit

#### Get Signature

```ts
get yUnit(): string | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:700

##### Returns

`string` | `undefined`

## Methods

### addSpectralLines()

```ts
addSpectralLines(spectralLines): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:271

#### Parameters

##### spectralLines

[`SpectralLine`](https://cartavis.org/carta-frontend/api/stores/interfaces/SpectralLine.md)\[]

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

### clearMomentRangeSelectingMode()

```ts
clearMomentRangeSelectingMode(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:138

#### Returns

`void`

***

### clearProfileColors()

```ts
clearProfileColors(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:886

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

### clearSelectedMoments()

```ts
clearSelectedMoments(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:211

#### Returns

`void`

***

### clearSpectralLines()

```ts
clearSpectralLines(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:277

#### Returns

`void`

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:286

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:308

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:296

#### Returns

`void`

***

### deselectMoment()

```ts
deselectMoment(deselected): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:199

Delete moments to generate maps.

#### Parameters

##### deselected

`Moment`

Moment in CARTA.Moment.

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:434

#### Returns

`void`

***

### getProfileColor()

```ts
getProfileColor(lineKey): string | undefined;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:870

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/api/models/index.md#linekey)

#### Returns

`string` | `undefined`

***

### init()

```ts
init(widgetSettings): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:906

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:902

#### Parameters

##### minXVal

`number` | `undefined`

##### maxXVal

`number` | `undefined`

##### minYVal

`number` | `undefined`

##### maxYVal

`number` | `undefined`

#### Returns

`void`

***

### isMomentSelected()

```ts
isMomentSelected(momentType): boolean;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:215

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:205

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:882

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/api/models/index.md#linekey)

#### Returns

`void`

***

### requestingMomentCancelled()

```ts
requestingMomentCancelled(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:260

Cancel the moment maps request.

#### Returns

`void`

***

### requestMoment()

```ts
requestMoment(): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:222

Request the moment maps.

#### Returns

`void`

***

### selectFrame()

```ts
selectFrame(fileId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:941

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:188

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:128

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:327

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:331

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

### setHighlighted()

```ts
setHighlighted(isHighlighted): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:267

#### Parameters

##### isHighlighted

`boolean`

#### Returns

`void`

***

### setKeep()

```ts
setKeep(shouldKeep): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:356

Keep previous moment maps.

#### Parameters

##### shouldKeep

`boolean`

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:896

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:890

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:315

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:319

#### Parameters

##### isMeanRmsVisible

`boolean`

#### Returns

`void`

***

### setMomentMask()

```ts
setMomentMask(momentMask): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:179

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:132

#### Parameters

##### mode

[`MomentSelectingMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/MomentSelectingMode.md)

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:335

#### Parameters

##### isMouseMoveIntoLinePlots

`boolean`

#### Returns

`void`

***

### setMultiProfileIntensityUnit()

```ts
setMultiProfileIntensityUnit(intensityUnitStr): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:119

#### Parameters

##### intensityUnitStr

`string` | `undefined`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:323

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setProfileColor()

```ts
setProfileColor(lineKey, color): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:874

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/api/models/index.md#linekey)

##### color

`string`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:86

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

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSecondaryAxisCursorInfoVisible()

```ts
setSecondaryAxisCursorInfoVisible(isSecondaryAxisCursorInfoVisible): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:347

#### Parameters

##### isSecondaryAxisCursorInfoVisible

`boolean`

#### Returns

`void`

***

### setSelectedChannelRange()

```ts
setSelectedChannelRange(min, max): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:148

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:156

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:343

#### Parameters

##### tabId

[`SpectralProfilerSettingsTabs`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralProfilerSettingsTabs.md)

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:96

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:102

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:113

Set the spectral system.

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md)

Spectral system [SpectralSystem](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralSystem.md).

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:281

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:301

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:291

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

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:945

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
maxXVal: number | undefined;
```

##### maxYVal

```ts
maxYVal: number | undefined;
```

##### meanRmsVisible

```ts
meanRmsVisible: boolean;
```

##### minXVal

```ts
minXVal: number | undefined;
```

##### minYVal

```ts
minYVal: number | undefined;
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
updateStreamingDataStatus(isStreamingData): void;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:339

#### Parameters

##### isStreamingData

`boolean`

#### Returns

`void`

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
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpectralRequirements>>;
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:731

#### Parameters

##### widgetsMap

`Map`\<`string`, `SpectralProfileWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

***

### diffSpectralRequirements()

```ts
static diffSpectralRequirements(originalRequirements, updatedRequirements): SetSpectralRequirements[];
```

Defined in: stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:785

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

#### Returns

`SetSpectralRequirements`\[]
