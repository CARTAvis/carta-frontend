> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfileWidgetStore

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L132)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:648](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L648)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:142](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L142)

***

### channelValueRange

```ts
channelValueRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:184](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L184)

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L141)

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### fittingStore

```ts
readonly fittingStore: ProfileFittingStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L191)

***

### infoHeight

```ts
infoHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:169](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L169)

The height of the area below the plot that shows the values at the cursor, in pixels. The widget records it when the area is shown or resized.

***

### intensityUnit

```ts
intensityUnit: string | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L148)

***

### isHighlighted

```ts
isHighlighted: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:146](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L146)

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L143)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:158](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L158)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L144)

***

### isRestFrameShiftInputValid

```ts
isRestFrameShiftInputValid: boolean = true;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L153)

***

### isSecondaryAxisCursorInfoVisible

```ts
isSecondaryAxisCursorInfoVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:166](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L166)

***

### isStreamingData

```ts
isStreamingData: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L145)

***

### isXAxisRestFrameEnabled

```ts
isXAxisRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L149)

***

### isYAxisRestFrameEnabled

```ts
isYAxisRestFrameEnabled: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:154](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L154)

***

### lineColorMap

```ts
lineColorMap: Map<LineKey, string>;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L160)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:163](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L163)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:162](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L162)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L161)

***

### maskRange

```ts
maskRange: NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L186)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L138)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L140)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L137)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L139)

***

### momentMask

```ts
momentMask: MomentMask = CARTA.MomentMask.None;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L185)

***

### momentRegionId

```ts
momentRegionId: number = RegionId.ACTIVE;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L182)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:157](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L157)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:159](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L159)

***

### profileSelectionStore

```ts
readonly profileSelectionStore: SpectralProfileSelectionStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L190)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### restFrameRedshift

```ts
restFrameRedshift: number = 0;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:150](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L150)

***

### restFrameShiftMode

```ts
restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.spectralProfilerRestFrameShiftMode;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:151](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L151)

***

### restFrameVelocityConvention

```ts
restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.spectralProfilerRestFrameVelocityConvention;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L152)

***

### restoredInfoHeight

```ts
restoredInfoHeight: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L171)

The height that a workspace restore gives the area below the plot. The widget shows the area at this height.

***

### selectedMoments

```ts
selectedMoments: Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L187)

***

### selectingMode

```ts
selectingMode: MomentSelectingMode = MomentSelectingMode.NONE;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L183)

***

### settingsTabId

```ts
settingsTabId: SpectralProfilerSettingsTabs = SpectralProfilerSettingsTabs.CONVERSION;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L164)

***

### shouldKeep

```ts
shouldKeep: boolean = false;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:173](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L173)

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:189](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L189)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L136)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### INFO_HEIGHT_MIN

```ts
readonly static INFO_HEIGHT_MIN: 28 = 28;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L176)

The smallest height of the area below the plot, in pixels.

***

### PRIMARY_LINE_KEY

```ts
readonly static PRIMARY_LINE_KEY: "Primary" = "Primary";
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L179)

## Accessors

### displayChannelValueRange

#### Get Signature

```ts
get displayChannelValueRange(): NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:971](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L971)

##### Returns

`NumberRange`

***

### displayIntensityUnit

#### Get Signature

```ts
get displayIntensityUnit(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:815](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L815)

##### Returns

`string` | `undefined`

***

### displayMaskRange

#### Get Signature

```ts
get displayMaskRange(): NumberRange;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:975](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L975)

##### Returns

`NumberRange`

***

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:173](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L173)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L177)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:850](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L850)

##### Returns

`number`

***

### effectiveSecondarySpectralType

#### Get Signature

```ts
get effectiveSecondarySpectralType(): SpectralType;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:881](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L881)

##### Returns

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

***

### effectiveSecondarySpectralUnit

#### Get Signature

```ts
get effectiveSecondarySpectralUnit(): SpectralUnit | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:885](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L885)

##### Returns

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

***

### frameOptions

#### Get Signature

```ts
get frameOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L201)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:796](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L796)

##### Returns

`string`\[]

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1132](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1132)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1136](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1136)

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:967](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L967)

Whether all the data of the profile that fitting uses has arrived. Auto detect and Fit wait for it. Then they never use only a part of the profile.

##### Returns

`boolean`

***

### isIntensityConvertible

#### Get Signature

```ts
get isIntensityConvertible(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:792](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L792)

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L188)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1189](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1189)

##### Returns

`boolean`

***

### isRestFrameCorrectionActive

#### Get Signature

```ts
get isRestFrameCorrectionActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:846](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L846)

##### Returns

`boolean`

***

### isRestFrameCorrectionRequested

#### Get Signature

```ts
get isRestFrameCorrectionRequested(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:842](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L842)

##### Returns

`boolean`

***

### isSelectingMomentChannelRange

#### Get Signature

```ts
get isSelectingMomentChannelRange(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1140](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1140)

##### Returns

`boolean`

***

### isSelectingMomentMaskRange

#### Get Signature

```ts
get isSelectingMomentMaskRange(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1144](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1144)

##### Returns

`boolean`

***

### isXAxisRestFrameActive

#### Get Signature

```ts
get isXAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L834)

##### Returns

`boolean`

***

### isXAxisRestFrameSupported

#### Get Signature

```ts
get isXAxisRestFrameSupported(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:825](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L825)

##### Returns

`boolean`

***

### isYAxisRestFrameActive

#### Get Signature

```ts
get isYAxisRestFrameActive(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:838](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L838)

##### Returns

`boolean`

***

### isYAxisRestFrameSupported

#### Get Signature

```ts
get isYAxisRestFrameSupported(): boolean;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:862](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L862)

##### Returns

`boolean`

***

### maskConversionWarning

#### Get Signature

```ts
get maskConversionWarning(): any;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L481)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1204](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1204)

##### Returns

`string` | `undefined`

***

### momentRegionOptions

#### Get Signature

```ts
get momentRegionOptions(): OptionProps[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1167](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1167)

##### Returns

`OptionProps`\[]

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData | null;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:999](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L999)

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/next/api/stores/index.md#multiplotdata) | `null`

***

### profileNum

#### Get Signature

```ts
get profileNum(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:811](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L811)

##### Returns

`number`

***

### redshiftFactor

#### Get Signature

```ts
get redshiftFactor(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:854](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L854)

##### Returns

`number`

***

### restFrameCorrectionExportComments

#### Get Signature

```ts
get restFrameCorrectionExportComments(): string[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:920](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L920)

##### Returns

`string`\[]

***

### restFrameRadialVelocity

#### Get Signature

```ts
get restFrameRadialVelocity(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:858](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L858)

##### Returns

`number`

***

### secondarySpectralUnitLabel

#### Get Signature

```ts
get secondarySpectralUnitLabel(): string;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:889](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L889)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1148](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1148)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:876](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L876)

##### Returns

`string`

***

### supportedSelectedMoments

#### Get Signature

```ts
get supportedSelectedMoments(): Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L426)

##### Returns

`Moment`\[]

***

### transformedSpectralLines

#### Get Signature

```ts
get transformedSpectralLines(): SpectralLine[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1219](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1219)

##### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpectralLine.md)\[]

***

### unsupportedMoments

#### Get Signature

```ts
get unsupportedMoments(): Moment[];
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L418)

##### Returns

`Moment`\[]

***

### xAxisLabel

#### Get Signature

```ts
get xAxisLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:899](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L899)

##### Returns

`string` | `undefined`

***

### yAxisLabel

#### Get Signature

```ts
get yAxisLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:912](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L912)

##### Returns

`string` | `undefined`

***

### yAxisRestFrameScale

#### Get Signature

```ts
get yAxisRestFrameScale(): number;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:872](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L872)

##### Returns

`number`

***

### yUnit

#### Get Signature

```ts
get yUnit(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1240](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1240)

##### Returns

`string` | `undefined`

***

### yUnitLabel

#### Get Signature

```ts
get yUnitLabel(): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:904](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L904)

##### Returns

`string` | `undefined`

## Methods

### addSpectralLines()

```ts
addSpectralLines(spectralLines): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L554)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1443](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1443)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1592](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1592)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1609](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1609)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1464](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1464)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1664](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1664)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:325](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L325)

#### Returns

`void`

***

### clearProfileColors()

```ts
clearProfileColors(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1422](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1422)

#### Returns

`void`

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearSelectedMoments()

```ts
clearSelectedMoments(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:410](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L410)

#### Returns

`void`

***

### clearSpectralLines()

```ts
clearSpectralLines(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:560](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L560)

#### Returns

`void`

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:569](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L569)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:596](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L596)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L584)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1850](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1850)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1798](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1798)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1836](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1836)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1794](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1794)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L398)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:778](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L778)

#### Returns

`void`

***

### getProfileColor()

```ts
getProfileColor(lineKey): string | undefined;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1406](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1406)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1438](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1438)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L414)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L422)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L404)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1418](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1418)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L430)

#### Returns

`void`

***

### requestingMomentCancelled()

```ts
requestingMomentCancelled(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:543](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L543)

Cancel the moment maps request.

#### Returns

`void`

***

### requestMoment()

```ts
requestMoment(): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:508](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L508)

Request the moment maps.

#### Returns

`void`

***

### selectFrame()

```ts
selectFrame(fileId): void;
```

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1512](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1512)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:387](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L387)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L315)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:615](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L615)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:619](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L619)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:550](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L550)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:644](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L644)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1432](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1432)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1426](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1426)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L603)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:607](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L607)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:378](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L378)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L319)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:623](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L623)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L306)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:611](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L611)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1410](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1410)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L201)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:282](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L282)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L248)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L289)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:273](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L273)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L259)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L266)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:635](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L635)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:335](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L335)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L343)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L357)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:349](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L349)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:631](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L631)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L211)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L220)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L231)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L237)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:564](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L564)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L589)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:299](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L299)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L579)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1754](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1754)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1516](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1516)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1777](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1777)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:627](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L627)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:205](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L205)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1266](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1266)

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

Defined in: [src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts:1321](https://github.com/CARTAvis/carta-frontend/blob/d9bf86f63e25a0bac6485b201305bcf97b61a2d2/src/stores/Widgets/SpectralProfileWidget/SpectralProfileWidgetStore.ts#L1321)

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

#### Returns

`SetSpectralRequirements`\[]
