> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HistogramWidgetStore

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L38)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:406](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L406)

#### Returns

`HistogramWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string = "z";
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L46)

***

### currentMaxPix

```ts
currentMaxPix: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L66)

***

### currentMinPix

```ts
currentMinPix: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L65)

***

### currentNumBins

```ts
currentNumBins: number | null | undefined = null;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L68)

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L51)

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isCurrentAutoBins

```ts
isCurrentAutoBins: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L67)

***

### isCurrentAutoBounds

```ts
isCurrentAutoBounds: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L64)

***

### isFixedBounds

```ts
isFixedBounds: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L78)

***

### isFixedNumBins

```ts
isFixedNumBins: boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L76)

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L55)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L60)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L52)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L61)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L59)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L58)

***

### maxNumBins

```ts
maxNumBins: number;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L73)

***

### maxPix

```ts
maxPix: number | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L80)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L48)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L50)

***

### minPix

```ts
minPix: number | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L79)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L47)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L49)

***

### numBins

```ts
numBins: number | null | undefined;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L77)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L56)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L57)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### settingsTabId

```ts
settingsTabId: HistogramSettingsTabs = HistogramSettingsTabs.CONFIG;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L44)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L42)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L223)

##### Returns

\| [`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)
\| `undefined`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L172)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L176)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L200)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:260](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L260)

##### Returns

`boolean`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:215](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L215)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L219)

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L187)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:207](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L207)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:486](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L486)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L94)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L96)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:498](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L498)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L108)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:476](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L476)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L481)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L133)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:155](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L155)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:143](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L143)

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:446](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L446)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:472](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L472)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L231)

#### Returns

`void`

***

### resetBounds()

```ts
resetBounds(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L238)

#### Returns

`void`

***

### resetNumBins()

```ts
resetNumBins(): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:252](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L252)

#### Returns

`void`

***

### setAutoBins()

```ts
setAutoBins(isAutoBins): void;
```

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:194](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L194)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L182)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L119)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:170](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L170)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:462](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L462)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:456](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L456)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:162](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L162)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L203)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L190)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L468)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:186](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L186)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L174)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L199)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:166](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L166)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L452)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L43)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L178)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:128](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L128)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L148)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:138](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L138)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:537](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L537)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L87)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:553](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L553)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L204)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L267)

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

Defined in: [src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts:335](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Widgets/HistogramWidgetStore/HistogramWidgetStore.ts#L335)

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetHistogramRequirements`>>

#### Returns

`SetHistogramRequirements`\[]
