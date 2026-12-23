> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpatialProfileWidgetStore

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L53)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`SpatialProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWorkspaceLayoutConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)>

## Constructors

### Constructor

```ts
new SpatialProfileWidgetStore(coordinate?): SpatialProfileWidgetStore;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:161](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L161)

#### Parameters

##### coordinate?

`string` = `"x"`

#### Returns

`SpatialProfileWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### coordinate

```ts
coordinate: string = "x";
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L59)

***

### cursorX

```ts
cursorX: number = 0;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L65)

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isMarkerTextVisible

```ts
isMarkerTextVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L66)

***

### isMeanRmsVisible

```ts
isMeanRmsVisible: boolean = false;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L72)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L67)

***

### isWcsAxisVisible

```ts
isWcsAxisVisible: boolean = true;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L70)

***

### linePlotInitXYBoundaries

```ts
linePlotInitXYBoundaries: object;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L76)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L75)

***

### lineWidth

```ts
lineWidth: number = 1;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L74)

***

### maxX

```ts
maxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L62)

***

### maxY

```ts
maxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L64)

***

### minX

```ts
minX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L61)

***

### minY

```ts
minY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L63)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L71)

***

### primaryLineColor

```ts
primaryLineColor: string = "auto-blue";
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L73)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### selectedStokes

```ts
selectedStokes: string = DEFAULT_STOKES;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L60)

***

### settingsTabId

```ts
settingsTabId: SpatialProfilerSettingsTabs = SpatialProfilerSettingsTabs.STYLING;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L78)

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L77)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L58)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:223](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L223)

##### Returns

\| [`Polarizations`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Polarizations.md)
\| `undefined`

***

### effectiveRegion

#### Get Signature

```ts
get effectiveRegion(): RegionStore | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L172)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L176)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L200)

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### fullCoordinate

#### Get Signature

```ts
get fullCoordinate(): string;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L203)

##### Returns

`string`

***

### isAutoScaledX

#### Get Signature

```ts
get isAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L187)

##### Returns

`boolean`

***

### isAutoScaledY

#### Get Signature

```ts
get isAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L191)

##### Returns

`boolean`

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isLineOrPolyline

#### Get Signature

```ts
get isLineOrPolyline(): boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:219](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L219)

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L187)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### isXProfile

#### Get Signature

```ts
get isXProfile(): boolean;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L183)

##### Returns

`boolean`

***

### stokesOptions

#### Get Signature

```ts
get stokesOptions(): LineOption[];
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L195)

##### Returns

[`LineOption`](https://cartavis.org/carta-frontend/next/api/models/interfaces/LineOption.md)\[]

***

### tabTitle

#### Get Signature

```ts
get tabTitle(): string;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L213)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L417)

Applies the settings of a regular layout.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L396)

#### Parameters

##### config

[`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L398)

#### Parameters

##### config

[`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:429](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L429)

Applies the settings in the layout copy of a workspace. The range of the data is not applied.
The workspace restores the range that the widget was zoomed to.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`SpatialProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:410](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L410)

#### Parameters

##### config

[`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearXBounds()

```ts
clearXBounds(): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:100](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L100)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:122](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L122)

#### Returns

`void`

***

### clearYBounds()

```ts
clearYBounds(): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L110)

#### Returns

`void`

***

### dispose()

```ts
dispose(): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L178)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:382](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L382)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L87)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:145](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L145)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L376)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:157](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L157)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:370](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L370)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:129](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L129)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L133)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:149](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L149)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:141](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L141)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:366](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L366)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L82)

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setregionid)

***

### setSelectedStokes()

```ts
setSelectedStokes(stokes): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L386)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L153)

#### Parameters

##### val

[`SpatialProfilerSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpatialProfilerSettingsTabs.md)

#### Returns

`void`

***

### setWcsAxisVisible()

```ts
setWcsAxisVisible(isWcsAxisVisible): void;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:137](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L137)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L95)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L115)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L105)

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
toConfig(): SpatialProfileWidgetConfig;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L473)

Returns the settings of a regular layout.

#### Returns

[`SpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspaceSpatialProfileWidgetConfig;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:390](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L390)

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): SpatialProfileWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:490](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L490)

Returns the settings in the layout copy of a workspace. It keeps no range of the data.

#### Returns

[`SpatialProfileWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/SpatialProfileWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### calculateRequirementsArray()

```ts
static calculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L204)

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
static calculateRequirementsMap(widgetsMap): Map<number, Map<number, SetSpatialRequirements>>;
```

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:256](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L256)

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

Defined in: [src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Widgets/SpatialProfileWidgetStore/SpatialProfileWidgetStore.ts#L302)

#### Parameters

##### originalRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpatialRequirements`>>

#### Returns

`SetSpatialRequirements`\[]
