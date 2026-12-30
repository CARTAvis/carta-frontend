> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HistogramWidgetStore

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L52)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`HistogramWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWorkspaceLayoutConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)>

## Constructors

### Constructor

```ts
new HistogramWidgetStore(): HistogramWidgetStore;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:427](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L427)

#### Returns

`HistogramWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string = "z";
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L63)

***

### currentMaxPix

```ts
currentMaxPix: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L83)

***

### currentMinPix

```ts
currentMinPix: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L82)

***

### currentNumBins

```ts
currentNumBins: number | null | undefined = null;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L85)

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L68)

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isCurrentAutoBins

```ts
isCurrentAutoBins: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L84)

***

### isCurrentAutoBounds

```ts
isCurrentAutoBounds: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L81)

***

### isFixedBounds

```ts
isFixedBounds: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L95)

***

### isFixedNumBins

```ts
isFixedNumBins: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L93)

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L72)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L77)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:69](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L69)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L78)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L76)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L75)

***

### maxNumBins

```ts
maxNumBins: number;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L90)

***

### maxPix

```ts
maxPix: number | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L97)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L65)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L67)

***

### minPix

```ts
minPix: number | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L96)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L64)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L66)

***

### numBins

```ts
numBins: number | null | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L94)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L73)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L74)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### settingsTabId

```ts
settingsTabId: HistogramSettingsTabs = HistogramSettingsTabs.CONFIG;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L61)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L59)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

***

### MIN_NUM_BINS

```ts
readonly static MIN_NUM_BINS: 2 = 2;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L57)

The lowest number of bins on the slider.

## Accessors

### configKey

#### Get Signature

```ts
get configKey(): string;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L230)

The key of the histogram that the widget asks the backend for.

##### Returns

`string`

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

### effectivePolarization

#### Get Signature

```ts
get effectivePolarization(): 
  | Polarizations
  | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L250)

##### Returns

\| [`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)
\| `undefined`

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

### isAbleToGenerate

#### Get Signature

```ts
get isAbleToGenerate(): boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:287](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L287)

##### Returns

`boolean`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:242](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L242)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L246)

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

### tabTitle

#### Get Signature

```ts
get tabTitle(): string;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L234)

The title of the widget's tab, when it depends on the image or region that the widget shows.
A tab that is not shown is not mounted, so the restore names it from this title.

##### Returns

`string`

The title of the widget's tab, when it depends on the image or region that the widget shows.
A tab that is not shown is not mounted, so the restore names it from this title.

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`tabTitle`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#tabtitle)

## Methods

### applyConfig()

```ts
applyConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:498](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L498)

Applies the settings of a regular layout.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L111)

#### Parameters

##### config

[`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(config): string[];
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:113](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L113)

#### Parameters

##### config

[`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:510](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L510)

Applies the settings in the layout copy of a workspace. The range of the data is not applied.
The workspace restores the range that the widget was zoomed to.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`HistogramWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L125)

#### Parameters

##### config

[`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### cacheBounds()

```ts
cacheBounds(minPix, maxPix): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:488](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L488)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L493)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearframeentry)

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

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:150](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L150)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L172)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L160)

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:458](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L458)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:484](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L484)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:258](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L258)

#### Returns

`void`

***

### resetBounds()

```ts
resetBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L265)

#### Returns

`void`

***

### resetMaxNumBins()

```ts
resetMaxNumBins(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:225](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L225)

Sets the end of the slider to twice the number of bins. The number of bins is not known before the first histogram arrives.

#### Returns

`void`

***

### resetNumBins()

```ts
resetNumBins(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:279](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L279)

#### Returns

`void`

***

### setAutoBins()

```ts
setAutoBins(isAutoBins): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L211)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L199)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L136)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L187)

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

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:474](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L474)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L468)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L179)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L220)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:207](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L207)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:480](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L480)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L203)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L191)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L216)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L183)

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:464](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L464)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L43)

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L195)

#### Parameters

##### tabId

[`HistogramSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/HistogramSettingsTabs.md)

#### Returns

`void`

***

### setXBounds()

```ts
setXBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L145)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:165](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L165)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L155)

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
toConfig(): HistogramWidgetConfig;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:550](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L550)

Returns the settings of a regular layout.

#### Returns

[`HistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspaceHistogramWidgetConfig;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L104)

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): HistogramWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:566](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L566)

Returns the settings in the layout copy of a workspace. It keeps no range of the data.

#### Returns

[`HistogramWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/HistogramWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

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
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetHistogramRequirements>>;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:294](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L294)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:356](https://github.com/CARTAvis/carta-frontend/blob/215474053888e59cf3803fa1d1eeb752e525ec86/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L356)

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

#### Returns

`SetHistogramRequirements`\[]
