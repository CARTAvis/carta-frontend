> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StokesAnalysisWidgetStore

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L74)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Extends

- [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`StokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWidgetConfig.md), [`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`StokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWidgetConfig.md)>>
- [`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md)\<[`StokesAnalysisWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWorkspaceLayoutConfig.md)>
- [`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md)\<[`WorkspaceStokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStokesAnalysisWidgetConfig.md)>

## Constructors

### Constructor

```ts
new StokesAnalysisWidgetStore(): StokesAnalysisWidgetStore;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:265](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L265)

#### Returns

`StokesAnalysisWidgetStore`

#### Overrides

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#constructor)

## Properties

### areAxesEqual

```ts
areAxesEqual: boolean = DEFAULTS.equalAxes;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:113](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L113)

***

### channel

```ts
channel: number = 0;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L96)

***

### colorMap

```ts
colorMap: string = DEFAULTS.colorMap;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L114)

***

### colorPixel

```ts
colorPixel: object;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L115)

#### color

```ts
color: Uint8ClampedArray;
```

#### size

```ts
size: number;
```

***

### fileId

```ts
fileId: number = ACTIVE_FILE_ID;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:23](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L23)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#fileid)

***

### isFractionalPolVisible

```ts
isFractionalPolVisible: boolean = DEFAULTS.fractionalPolVisible;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L103)

***

### isInvertedColorMap

```ts
isInvertedColorMap: boolean = DEFAULTS.invertedColorMap;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:117](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L117)

***

### isMouseMoveIntoLinePlots

```ts
isMouseMoveIntoLinePlots: boolean = false;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:100](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L100)

***

### isMouseMoveIntoScatterPlots

```ts
isMouseMoveIntoScatterPlots: boolean = false;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:99](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L99)

***

### linePlotcursorX

```ts
linePlotcursorX: number = 0;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:95](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L95)

***

### linePlotPointSize

```ts
linePlotPointSize: number = DEFAULTS.linePlotPointSize;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L111)

***

### lineWidth

```ts
lineWidth: number = DEFAULTS.lineWidth;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L110)

***

### plotType

```ts
plotType: PlotType = PlotType.STEPS;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L107)

***

### pointTransparency

```ts
pointTransparency: number = DEFAULTS.pointTransparency;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L116)

***

### polAngleMaxY

```ts
polAngleMaxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L86)

***

### polAngleMinY

```ts
polAngleMinY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L85)

***

### polIntensityMaxY

```ts
polIntensityMaxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L84)

***

### polIntensityMinY

```ts
polIntensityMinY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L83)

***

### primaryLineColor

```ts
primaryLineColor: string = DEFAULTS.primaryLineColor;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L108)

***

### progressString

```ts
progressString: string = "";
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L123)

How much of the profiles has arrived, such as "\[50% complete]". It is empty when they are complete.

***

### quMaxY

```ts
quMaxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L82)

***

### quMinY

```ts
quMinY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L81)

***

### quScatterEqualXmax

```ts
quScatterEqualXmax: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L92)

***

### quScatterEqualXmin

```ts
quScatterEqualXmin: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L91)

***

### quScatterEqualYmax

```ts
quScatterEqualYmax: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L94)

***

### quScatterEqualYmin

```ts
quScatterEqualYmin: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L93)

***

### quScatterMaxX

```ts
quScatterMaxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:88](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L88)

***

### quScatterMaxY

```ts
quScatterMaxY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L90)

***

### quScatterMinX

```ts
quScatterMinX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L87)

***

### quScatterMinY

```ts
quScatterMinY: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:89](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L89)

***

### referenceAxesThickness

```ts
referenceAxesThickness: number = 2;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L119)

***

### regionIdMap

```ts
regionIdMap: Map<number, number>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:24](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L24)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`regionIdMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#regionidmap)

***

### scatterChartArea

```ts
scatterChartArea: any = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:101](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L101)

***

### scatterOutRangePointsZIndex

```ts
scatterOutRangePointsZIndex: object[];
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L104)

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### scatterPlotCursorX

```ts
scatterPlotCursorX: number = 0;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L97)

***

### scatterPlotCursorY

```ts
scatterPlotCursorY: number = 0;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L98)

***

### scatterPlotPointSize

```ts
scatterPlotPointSize: number = DEFAULTS.scatterPlotPointSize;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:112](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L112)

***

### secondaryLineColor

```ts
secondaryLineColor: string = DEFAULTS.secondaryLineColor;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:109](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L109)

***

### settingsTabId

```ts
settingsTabId: StokesAnalysisSettingsTabs = StokesAnalysisSettingsTabs.CONVERSION;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:121](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L121)

***

### sharedMaxX

```ts
sharedMaxX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L80)

***

### sharedMinX

```ts
sharedMinX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L79)

***

### shouldShowReferenceAxes

```ts
shouldShowReferenceAxes: boolean = true;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L118)

***

### smoothingStore

```ts
readonly smoothingStore: ProfileSmoothingStore;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L120)

***

### statsType

```ts
statsType: StatsType = CARTA.StatsType.Mean;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L102)

***

### type

```ts
type: RegionsType;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L25)

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`type`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#type)

***

### widgetId

```ts
widgetId: string = "";
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L78)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`widgetId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#widgetid)

## Accessors

### effectiveFrame

#### Get Signature

```ts
get effectiveFrame(): FrameStore | null | undefined;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L118)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L172)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:132](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L132)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L176)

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

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L200)

##### Returns

`OptionProps`\[]

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`frameOptions`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#frameoptions)

***

### isEffectiveFrameEqualToActiveFrame

#### Get Signature

```ts
get isEffectiveFrameEqualToActiveFrame(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L125)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isEffectiveFrameEqualToActiveFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#iseffectiveframeequaltoactiveframe)

***

### isLinePlotsAutoScaledX

#### Get Signature

```ts
get isLinePlotsAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:427](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L427)

##### Returns

`boolean`

***

### isMatchingSelectedRegion

#### Get Signature

```ts
get isMatchingSelectedRegion(): boolean;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L187)

##### Returns

`boolean`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`isMatchingSelectedRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#ismatchingselectedregion)

***

### isPolAngleAutoScaledY

#### Get Signature

```ts
get isPolAngleAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:439](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L439)

##### Returns

`boolean`

***

### isPolIntensityAutoScaledY

#### Get Signature

```ts
get isPolIntensityAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:435](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L435)

##### Returns

`boolean`

***

### isQULinePlotAutoScaledY

#### Get Signature

```ts
get isQULinePlotAutoScaledY(): boolean;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:431](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L431)

##### Returns

`boolean`

***

### referenceAxesColor

#### Get Signature

```ts
get referenceAxesColor(): any;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:443](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L443)

##### Returns

`any`

***

### tabTitle

#### Get Signature

```ts
get tabTitle(): string | undefined;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:417](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L417)

Returns the title of the widget's tab. Returns undefined when no image is open.

##### Returns

`string` | `undefined`

The title of the widget's tab, when it depends on the image or region that the widget shows.
A tab that is not shown is not mounted, so the restore names it from this title.

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`tabTitle`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#tabtitle)

## Methods

### applyConfig()

```ts
applyConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:474](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L474)

Applies the settings of a regular layout.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`StokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyWorkspaceBinding()

```ts
applyWorkspaceBinding(config, ids): string[];
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:458](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L458)

#### Parameters

##### config

[`WorkspaceStokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStokesAnalysisWidgetConfig.md)

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspacebinding)

***

### applyWorkspaceConfig()

```ts
applyWorkspaceConfig(): string[];
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:460](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L460)

#### Returns

`string`\[]

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceconfig)

***

### applyWorkspaceLayoutConfig()

```ts
applyWorkspaceLayoutConfig(widgetSettings): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:509](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L509)

Applies the settings in the layout copy of a workspace.

#### Parameters

##### widgetSettings

[`Persisted`](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted)\<[`StokesAnalysisWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWorkspaceLayoutConfig.md)>

#### Returns

`void`

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`applyWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#applyworkspacelayoutconfig)

***

### applyWorkspaceView()

```ts
applyWorkspaceView(config): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:462](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L462)

#### Parameters

##### config

[`WorkspaceStokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStokesAnalysisWidgetConfig.md)

#### Returns

`void`

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`applyWorkspaceView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#applyworkspaceview)

***

### clearFrameEntry()

```ts
clearFrameEntry(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L35)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearFrameEntry`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearframeentry)

***

### clearLinePlotsXYBounds()

```ts
clearLinePlotsXYBounds(): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L291)

#### Returns

`void`

***

### clearPolIntensityYBounds()

```ts
clearPolIntensityYBounds(): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L236)

#### Returns

`void`

***

### clearRegionMap()

```ts
clearRegionMap(): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:39](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L39)

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`clearRegionMap`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#clearregionmap)

***

### clearScatterPlotXYBounds()

```ts
clearScatterPlotXYBounds(): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:302](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L302)

#### Returns

`void`

***

### clearSharedXBounds()

```ts
clearSharedXBounds(): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L226)

#### Returns

`void`

***

### clearXYBounds()

```ts
clearXYBounds(): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L314)

#### Returns

`void`

***

### setChannel()

```ts
setChannel(channel): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L241)

#### Parameters

##### channel

`number`

#### Returns

`void`

***

### setColormap()

```ts
setColormap(colormap): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:393](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L393)

#### Parameters

##### colormap

`string`

#### Returns

`void`

***

### setEqualAxesValue()

```ts
setEqualAxesValue(hasEqualAxes): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L389)

#### Parameters

##### hasEqualAxes

`boolean`

#### Returns

`void`

***

### setFileId()

```ts
setFileId(fileId): void;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L47)

#### Parameters

##### fileId

`number`

#### Returns

`void`

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`setFileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#setfileid)

***

### setFractionalPolVisible()

```ts
setFractionalPolVisible(isFractionalPolVisible): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:254](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L254)

#### Parameters

##### isFractionalPolVisible

`boolean`

#### Returns

`void`

***

### setInvertedColorMap()

```ts
setInvertedColorMap(isInvertedColorMap): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:355](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L355)

#### Parameters

##### isInvertedColorMap

`boolean`

#### Returns

`void`

***

### setlinePlotCursorX()

```ts
setlinePlotCursorX(cursorVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L245)

#### Parameters

##### cursorVal

`number`

#### Returns

`void`

***

### setLinePlotPointSize()

```ts
setLinePlotPointSize(val): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L377)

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

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:371](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L371)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setMouseMoveIntoLinePlots()

```ts
setMouseMoveIntoLinePlots(isMouseMoveIntoLinePlots): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L199)

#### Parameters

##### isMouseMoveIntoLinePlots

`boolean`

#### Returns

`void`

***

### setMouseMoveIntoScatterPlots()

```ts
setMouseMoveIntoScatterPlots(isMouseMoveIntoScatterPlots): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L195)

#### Parameters

##### isMouseMoveIntoScatterPlots

`boolean`

#### Returns

`void`

***

### setPlotType()

```ts
setPlotType(val): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:359](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L359)

#### Parameters

##### val

[`PlotType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlotType.md)

#### Returns

`void`

***

### setPointTransparency()

```ts
setPointTransparency(val): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L398)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setPolAngleXYBounds()

```ts
setPolAngleXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L333)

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

### setPolAngleYBounds()

```ts
setPolAngleYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L276)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setPolIntensityXYBounds()

```ts
setPolIntensityXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L326)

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

### setPolIntensityYBounds()

```ts
setPolIntensityYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L231)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setPrimaryLineColor()

```ts
setPrimaryLineColor(color): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:363](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L363)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setProgressString()

```ts
setProgressString(progressString): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L404)

#### Parameters

##### progressString

`string`

#### Returns

`void`

***

### setQULinePlotsXYBounds()

```ts
setQULinePlotsXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L319)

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

### setQULinePlotYBounds()

```ts
setQULinePlotYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L281)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setQUScatterPlotEqualXYBounds()

```ts
setQUScatterPlotEqualXYBounds(
   xMin, 
   xMax, 
   yMin, 
   yMax
): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L347)

#### Parameters

##### xMin

`number`

##### xMax

`number`

##### yMin

`number`

##### yMax

`number`

#### Returns

`void`

***

### setQUScatterPlotXBounds()

```ts
setQUScatterPlotXBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:271](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L271)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setQUScatterPlotXYBounds()

```ts
setQUScatterPlotXYBounds(
   minX, 
   maxX, 
   minY, 
   maxY
): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:340](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L340)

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

### setQUScatterPlotYBounds()

```ts
setQUScatterPlotYBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L286)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(fileId, regionId): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:259](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L259)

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

### setScatterChartAres()

```ts
setScatterChartAres(chartArea): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L191)

#### Parameters

##### chartArea

`ChartArea`

#### Returns

`void`

***

### setScatterPlotCursor()

```ts
setScatterPlotCursor(cursorVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:249](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L249)

#### Parameters

##### cursorVal

###### x

`number`

###### y

`number`

#### Returns

`void`

***

### setScatterPlotPointSize()

```ts
setScatterPlotPointSize(val): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:383](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L383)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setSecondaryLineColor()

```ts
setSecondaryLineColor(color): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:367](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L367)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setSettingsTabId()

```ts
setSettingsTabId(tabId): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L408)

#### Parameters

##### tabId

[`StokesAnalysisSettingsTabs`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/StokesAnalysisSettingsTabs.md)

#### Returns

`void`

***

### setSharedXBounds()

```ts
setSharedXBounds(minVal, maxVal): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L221)

#### Parameters

##### minVal

`number`

##### maxVal

`number`

#### Returns

`void`

***

### setShowReferenceAxes()

```ts
setShowReferenceAxes(shouldShowReferenceAxes): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:412](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L412)

#### Parameters

##### shouldShowReferenceAxes

`boolean`

#### Returns

`void`

***

### setSpectralCoordinate()

```ts
setSpectralCoordinate(coordStr): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L209)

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

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:215](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L215)

#### Parameters

##### specsys

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md)

#### Returns

`void`

***

### setStatsType()

```ts
setStatsType(statsType): void;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L203)

#### Parameters

##### statsType

`StatsType`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): StokesAnalysisWidgetConfig;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:539](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L539)

Returns the settings of a regular layout.

#### Returns

[`StokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toWorkspaceConfig()

```ts
toWorkspaceConfig(ids): WorkspaceStokesAnalysisWidgetConfig;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:447](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L447)

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

[`WorkspaceStokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStokesAnalysisWidgetConfig.md)

#### Implementation of

[`WorkspaceConfigurableWidget`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md).[`toWorkspaceConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceConfigurableWidget.md#toworkspaceconfig)

***

### toWorkspaceLayoutConfig()

```ts
toWorkspaceLayoutConfig(): StokesAnalysisWorkspaceLayoutConfig;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L554)

Returns the settings in the layout copy of a workspace.

#### Returns

[`StokesAnalysisWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/StokesAnalysisWorkspaceLayoutConfig.md)

#### Implementation of

[`WorkspaceLayoutConfigurable`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md).[`toWorkspaceLayoutConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceLayoutConfigurable.md#toworkspacelayoutconfig)

***

### addToRequirementsMap()

```ts
static addToRequirementsMap(updatedRequirements, widgetsMap): Map<number, Map<number, SetSpectralRequirements>>;
```

Defined in: [src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts:140](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/StokesAnalysisWidgetStore/StokesAnalysisWidgetStore.ts#L140)

#### Parameters

##### updatedRequirements

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

##### widgetsMap

`Map`\<`string`, `StokesAnalysisWidgetStore`>

#### Returns

`Map`\<`number`, `Map`\<`number`, `SetSpectralRequirements`>>

***

### calculateRequirementsArray()

```ts
static calculateRequirementsArray(widgetsMap): Map<number, number[]>;
```

Defined in: [src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Widgets/RegionWidgetStore/RegionWidgetStore.ts#L204)

#### Parameters

##### widgetsMap

`Map`\<`string`, [`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md)>

#### Returns

`Map`\<`number`, `number`\[]>

#### Inherited from

[`RegionWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md).[`calculateRequirementsArray`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionWidgetStore.md#calculaterequirementsarray)
