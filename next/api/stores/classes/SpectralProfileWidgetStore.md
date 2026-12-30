> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileWidgetStore

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:131](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L131)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`SpectralProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWorkspaceLayoutConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)>

## Constructors

### Constructor

```ts
new SpectralProfileWidgetStore(coordinate?): SpectralProfileWidgetStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:647](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L647)

#### Parameters

##### coordinate?

`string` = `"z"`

#### Returns

`SpectralProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L141)

***

### channelValueRange

```ts
channelValueRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L183)

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L140)

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### fittingStore

```ts
readonly fittingStore: ProfileFittingStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L190)

***

### infoHeight

```ts
infoHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:168](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L168)

The height of the area below the plot that shows the values at the cursor, in pixels. The widget records it when the area is shown or resized.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:147](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L147)

***

### isHighlighted

```ts
isHighlighted: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L145)

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L142)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:157](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L157)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L143)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L152)

***

### isSecondaryAxisCursorInfoVisible

```ts
isSecondaryAxisCursorInfoVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:165](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L165)

***

### isStreamingData

```ts
isStreamingData: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L144)

***

### isXAxisRestFrameEnabled

```ts
isXAxisRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L148)

***

### isYAxisRestFrameEnabled

```ts
isYAxisRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L153)

***

### lineColorMap

```ts
lineColorMap: Map<LineKey, string>;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:159](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L159)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:162](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L162)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L161)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L160)

***

### maskRange

```ts
maskRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L185)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L137)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L139)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L136)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L138)

***

### momentMask

```ts
momentMask: MomentMask = CARTA.MomentMask.None;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L184)

***

### momentRegionId

```ts
momentRegionId: number = RegionId.ACTIVE;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:181](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L181)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:156](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L156)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:158](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L158)

***

### profileSelectionStore

```ts
readonly profileSelectionStore: SpectralProfileSelectionStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:189](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L189)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L149)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.spectralProfilerRestFrameShiftMode;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:150](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L150)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.spectralProfilerRestFrameVelocityConvention;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:151](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L151)

***

### restoredInfoHeight

```ts
restoredInfoHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:170](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L170)

The height that a workspace restore gives the area below the plot. The widget shows the area at this height.

***

### selectedMoments

```ts
selectedMoments: Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L186)

***

### selectingMode

```ts
selectingMode: MomentSelectingMode = MomentSelectingMode.NONE;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L182)

***

### settingsTabId

```ts
settingsTabId: SpectralProfilerSettingsTabs = SpectralProfilerSettingsTabs.CONVERSION;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:163](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L163)

***

### shouldKeep

```ts
shouldKeep: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L172)

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L188)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:135](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L135)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### INFO_HEIGHT_MIN

```ts
readonly static INFO_HEIGHT_MIN: 28 = 28;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:175](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L175)

The smallest height of the area below the plot, in pixels.

***

### PRIMARY_LINE_KEY

```ts
readonly static PRIMARY_LINE_KEY: "Primary" = "Primary";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L178)

## Accessors

### displayChannelValueRange

#### Get Signature

```ts
get displayChannelValueRange(): NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:955](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L955)

##### Returns

`NumberRange`

***

### displayIntensityUnit

#### Get Signature

```ts
get displayIntensityUnit(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:799](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L799)

##### Returns

`string` | `undefined`

***

### displayMaskRange

#### Get Signature

```ts
get displayMaskRange(): NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:959](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L959)

##### Returns

`NumberRange`

***

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

##### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `null` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveframe)

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:173](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L173)

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md) | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregion)

***

### effectiveRegionId

#### Get Signature

```ts
get effectiveRegionId(): number | null;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

##### Returns

`number` | `null`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregionid)

***

### effectiveRegionInfo

#### Get Signature

```ts
get effectiveRegionInfo(): string | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L177)

##### Returns

`string` | `undefined`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`effectiveRegionInfo`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#effectiveregioninfo)

***

### effectiveRestFrameRedshift

#### Get Signature

```ts
get effectiveRestFrameRedshift(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L834)

##### Returns

`number`

***

### effectiveSecondarySpectralType

#### Get Signature

```ts
get effectiveSecondarySpectralType(): SpectralType;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:865](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L865)

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

***

### effectiveSecondarySpectralUnit

#### Get Signature

```ts
get effectiveSecondarySpectralUnit(): SpectralUnit | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:869](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L869)

##### Returns

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L201)

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### intensityOptions

#### Get Signature

```ts
get intensityOptions(): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:780](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L780)

##### Returns

`string`\[]

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1116](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1116)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1120](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1120)

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isFittingProfileComplete

#### Get Signature

```ts
get isFittingProfileComplete(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:951](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L951)

Whether all the data of the profile that fitting uses has arrived. Auto detect and Fit wait for it. Then they never use only a part of the profile.

##### Returns

`boolean`

***

### isIntensityConvertible

#### Get Signature

```ts
get isIntensityConvertible(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:776](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L776)

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L188)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### isMomentRegionValid

#### Get Signature

```ts
get isMomentRegionValid(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1173](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1173)

##### Returns

`boolean`

***

### isRestFrameCorrectionActive

#### Get Signature

```ts
get isRestFrameCorrectionActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:830](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L830)

##### Returns

`boolean`

***

### isRestFrameCorrectionRequested

#### Get Signature

```ts
get isRestFrameCorrectionRequested(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:826](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L826)

##### Returns

`boolean`

***

### isSelectingMomentChannelRange

#### Get Signature

```ts
get isSelectingMomentChannelRange(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1124](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1124)

##### Returns

`boolean`

***

### isSelectingMomentMaskRange

#### Get Signature

```ts
get isSelectingMomentMaskRange(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1128](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1128)

##### Returns

`boolean`

***

### isXAxisRestFrameActive

#### Get Signature

```ts
get isXAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:818](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L818)

##### Returns

`boolean`

***

### isXAxisRestFrameSupported

#### Get Signature

```ts
get isXAxisRestFrameSupported(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L809)

##### Returns

`boolean`

***

### isYAxisRestFrameActive

#### Get Signature

```ts
get isYAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:822](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L822)

##### Returns

`boolean`

***

### isYAxisRestFrameSupported

#### Get Signature

```ts
get isYAxisRestFrameSupported(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:846](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L846)

##### Returns

`boolean`

***

### maskConversionWarning

#### Get Signature

```ts
get maskConversionWarning(): any;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:480](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L480)

The smallest and the largest ratio, over the selected channels, of the mask limits that the
backend applies to the limits that the user gave. See getImageMaskRange.
Returns "unavailable" when the middle factor is invalid, and undefined when no mask is used
or the ratios stay within MASK_RATIO_TOLERANCE of 1.

##### Returns

`any`

***

### momentRegionInfo

#### Get Signature

```ts
get momentRegionInfo(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1188](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1188)

##### Returns

`string` | `undefined`

***

### momentRegionOptions

#### Get Signature

```ts
get momentRegionOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1151](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1151)

##### Returns

`OptionProps`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:983](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L983)

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/next/api/stores/index.md#multiplotdata) | `null`

***

### profileNum

#### Get Signature

```ts
get profileNum(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:795](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L795)

##### Returns

`number`

***

### redshiftFactor

#### Get Signature

```ts
get redshiftFactor(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:838](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L838)

##### Returns

`number`

***

### restFrameCorrectionExportComments

#### Get Signature

```ts
get restFrameCorrectionExportComments(): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:904](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L904)

##### Returns

`string`\[]

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:842](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L842)

##### Returns

`number`

***

### secondarySpectralUnitLabel

#### Get Signature

```ts
get secondarySpectralUnitLabel(): string;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:873](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L873)

##### Returns

`string`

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1132](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1132)

##### Returns

\| \{
`center`: `number`;
`isHorizontal`: `boolean`;
`width`: `number`;
}
\| `null`

***

### spectralUnitLabel

#### Get Signature

```ts
get spectralUnitLabel(): string;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:860](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L860)

##### Returns

`string`

***

### supportedSelectedMoments

#### Get Signature

```ts
get supportedSelectedMoments(): Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:425](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L425)

##### Returns

`Moment`\[]

***

### transformedSpectralLines

#### Get Signature

```ts
get transformedSpectralLines(): SpectralLine[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1203](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1203)

##### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLine.md)\[]

***

### unsupportedMoments

#### Get Signature

```ts
get unsupportedMoments(): Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L417)

##### Returns

`Moment`\[]

***

### xAxisLabel

#### Get Signature

```ts
get xAxisLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:883](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L883)

##### Returns

`string` | `undefined`

***

### yAxisLabel

#### Get Signature

```ts
get yAxisLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:896](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L896)

##### Returns

`string` | `undefined`

***

### yAxisRestFrameScale

#### Get Signature

```ts
get yAxisRestFrameScale(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:856](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L856)

##### Returns

`number`

***

### yUnit

#### Get Signature

```ts
get yUnit(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1224](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1224)

##### Returns

`string` | `undefined`

***

### yUnitLabel

#### Get Signature

```ts
get yUnitLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:888](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L888)

##### Returns

`string` | `undefined`

## Methods

### addSpectralLines()

```ts
addSpectralLines(spectralLines): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:553](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L553)

#### Parameters

##### spectralLines

[`SpectralLine`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLine.md)\[]

#### Returns

`void`

***

### applyConfig()

```ts
applyConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1427](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1427)

Applies the settings of a regular layout.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1576](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1576)

Sets the category that the profiles shown together differ in, then the image and region.
Choosing a category points the widget at the active image and region. The second step points
it back.

#### Parameters

##### config

[`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config, ids): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1593](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1593)

#### Parameters

##### config

[`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1448](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1448)

Applies the settings in the layout copy of a workspace. The range of the data is not applied.
The workspace restores the range that the widget was zoomed to.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpectralProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config, ids): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1648](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1648)

Zooms the widget to its saved range, and applies the fitting and moment generator settings.
Apply these settings in this last step. The earlier steps change the image, the profile and
the rest frame. Those changes reset the fitting and the moment settings.

#### Parameters

##### config

[`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearMomentRangeSelectingMode()

```ts
clearMomentRangeSelectingMode(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:324](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L324)

#### Returns

`void`

***

### clearProfileColors()

```ts
clearProfileColors(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1406](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1406)

#### Returns

`void`

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearSelectedMoments()

```ts
clearSelectedMoments(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L409)

#### Returns

`void`

***

### clearSpectralLines()

```ts
clearSpectralLines(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:559](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L559)

#### Returns

`void`

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:568](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L568)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:595](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L595)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L583)

#### Returns

`void`

***

### convertDisplayXToObserved()

```ts
convertDisplayXToObserved(
   value, 
   spectralType?, 
   spectralUnit?
): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1834](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1834)

#### Parameters

##### value

`number`

##### spectralType?

`string` | `null` | `undefined` = `...`

##### spectralUnit?

\| [`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md)
\| `null`
\| `undefined` = `...`

#### Returns

`number`

***

### convertDisplayYToObserved()

```ts
convertDisplayYToObserved(value): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1782](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1782)

#### Parameters

##### value

`number`

#### Returns

`number`

***

### convertObservedXToDisplay()

```ts
convertObservedXToDisplay(
   value, 
   spectralType?, 
   spectralUnit?
): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1820](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1820)

#### Parameters

##### value

`number`

##### spectralType?

`string` | `null` | `undefined` = `...`

##### spectralUnit?

\| [`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md)
\| `null`
\| `undefined` = `...`

#### Returns

`number`

***

### convertObservedYToDisplay()

```ts
convertObservedYToDisplay(value): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1778](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1778)

#### Parameters

##### value

`number`

#### Returns

`number`

***

### deselectMoment()

```ts
deselectMoment(deselected): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:397](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L397)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:762](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L762)

#### Returns

`void`

***

### getProfileColor()

```ts
getProfileColor(lineKey): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1390](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1390)

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)

#### Returns

`string` | `undefined`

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1422](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1422)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L413)

#### Parameters

##### momentType

`Moment`

#### Returns

`boolean`

***

### isMomentSupported()

```ts
isMomentSupported(momentType): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:421](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L421)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L403)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1402](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1402)

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)

#### Returns

`void`

***

### removeUnsupportedMoments()

```ts
removeUnsupportedMoments(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L429)

#### Returns

`void`

***

### requestingMomentCancelled()

```ts
requestingMomentCancelled(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:542](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L542)

Cancel the moment maps request.

#### Returns

`void`

***

### requestMoment()

```ts
requestMoment(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:507](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L507)

Request the moment maps.

#### Returns

`void`

***

### selectFrame()

```ts
selectFrame(fileId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1496](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1496)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L386)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L314)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:614](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L614)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:618](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L618)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setHighlighted()

```ts
setHighlighted(isHighlighted): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:549](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L549)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:643](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L643)

Keep previous moment maps.

#### Parameters

##### shouldKeep

`boolean`

A boolean. Set true to keep previous moment maps.

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1416](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1416)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1410](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1410)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:602](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L602)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:606](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L606)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L377)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:318](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L318)

#### Parameters

##### mode

[`MomentSelectingMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/MomentSelectingMode.md)

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:622](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L622)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:305](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L305)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L610)

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setProfileColor()

```ts
setProfileColor(lineKey, color): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1394](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1394)

#### Parameters

##### lineKey

[`LineKey`](https://cartavis.org/carta-frontend/next/api/models/index.md#linekey)

##### color

`string`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L200)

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

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setRestFrameRadialVelocity()

```ts
setRestFrameRadialVelocity(velocityKms): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L281)

#### Parameters

##### velocityKms

`number`

#### Returns

`void`

***

### setRestFrameRedshift()

```ts
setRestFrameRedshift(redshift): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L247)

#### Parameters

##### redshift

`number`

#### Returns

`void`

***

### setRestFrameShift()

```ts
setRestFrameShift(value): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:288](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L288)

#### Parameters

##### value

`number`

#### Returns

`boolean`

***

### setRestFrameShiftInputValid()

```ts
setRestFrameShiftInputValid(isValid): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L272)

#### Parameters

##### isValid

`boolean`

#### Returns

`void`

***

### setRestFrameShiftMode()

```ts
setRestFrameShiftMode(mode): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L258)

#### Parameters

##### mode

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

#### Returns

`void`

***

### setRestFrameVelocityConvention()

```ts
setRestFrameVelocityConvention(convention): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L265)

#### Parameters

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`void`

***

### setSecondaryAxisCursorInfoVisible()

```ts
setSecondaryAxisCursorInfoVisible(isSecondaryAxisCursorInfoVisible): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:634](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L634)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L334)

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

### setSelectedDisplayChannelRange()

```ts
setSelectedDisplayChannelRange(min, max): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:342](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L342)

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### setSelectedDisplayMaskRange()

```ts
setSelectedDisplayMaskRange(min, max): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L356)

#### Parameters

##### min

`number`

##### max

`number`

#### Returns

`void`

***

### setSelectedMaskRange()

```ts
setSelectedMaskRange(min, max): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:348](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L348)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:630](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L630)

#### Parameters

##### tabId

[`SpectralProfilerSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralProfilerSettingsTabs.md)

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:210](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L210)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L219)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L230)

Set the spectral system.

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md)

Spectral system [SpectralSystem](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md).

#### Returns

`void`

***

### setXAxisRestFrameEnabled()

```ts
setXAxisRestFrameEnabled(isEnabled): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L236)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L563)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:588](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L588)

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

### setYAxisRestFrameEnabled()

```ts
setYAxisRestFrameEnabled(isEnabled): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L298)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

***

### setYBounds()

```ts
setYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:578](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L578)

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
toConfig(): SpectralProfileWidgetConfig;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1738](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1738)

Returns the settings of a regular layout.

#### Returns

[`SpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspaceSpectralProfileWidgetConfig;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1500](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1500)

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): SpectralProfileWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1761](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1761)

Returns the settings in the layout copy of a workspace. It keeps no range of the data. It keeps
no rest frame switches or redshift either: the workspace keeps them with what the widget shows.

#### Returns

[`SpectralProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralProfileWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### updateStreamingDataStatus()

```ts
updateStreamingDataStatus(isStreamingData): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:626](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L626)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L205)

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`calculateRequirementsArray`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)

***

### calculateRequirementsMap()

```ts
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpectralRequirements>>;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1250](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1250)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1305](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1305)

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

#### Returns

`SetSpectralRequirements`\[]
