> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogPlotWidgetStore

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L40)

A store whose state can be saved as a config and applied again.

`TInput` is the type that [ConfigurableStore.applyConfig](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig) accepts. It is the config itself
when the config is validated before it reaches the store. It is [Persisted](https://cartavis.org/carta-frontend/next/api/models/index.md#persisted) when the store
validates the config.

## Implements

- [`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md)\<[`CatalogPlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetConfig.md), `Partial`\<[`CatalogPlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetConfig.md)>>

## Constructors

### Constructor

```ts
new CatalogPlotWidgetStore(props): CatalogPlotWidgetStore;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L62)

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

#### Returns

`CatalogPlotWidgetStore`

## Properties

### dragMode

```ts
dragMode: false | DragMode = DragMode.Select;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L44)

***

### fitting

```ts
fitting: Fitting | null = null;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L51)

***

### histogramBorder

```ts
histogramBorder: XBorder | undefined = undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L46)

***

### indicatorInfo

```ts
indicatorInfo: Point2D | undefined = undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L42)

***

### isFittingEnabled

```ts
isFittingEnabled: boolean = false;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:52](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L52)

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L47)

***

### minMaxX

```ts
minMaxX: 
  | {
  maxVal: number;
  minVal: number;
}
  | null = null;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:53](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L53)

***

### nBinX

```ts
nBinX: number | undefined = undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L48)

***

### plotType

```ts
plotType: CatalogPlotType;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L45)

***

### scatterBorder

```ts
scatterBorder: Border | undefined = undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L43)

***

### statistic

```ts
statistic: Statistic | null = null;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L55)

***

### statisticColumnName

```ts
statisticColumnName: string = CatalogOverlay.NONE;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L54)

***

### xColumnName

```ts
xColumnName: string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L49)

***

### yColumnName

```ts
yColumnName: string | undefined;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:50](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L50)

## Accessors

### fittingResultString

#### Get Signature

```ts
get fittingResultString(): string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L224)

##### Returns

`string`

***

### hasRestoredIndicator

#### Get Signature

```ts
get hasRestoredIndicator(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:148](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L148)

##### Returns

`boolean`

***

### isFittingResultVisible

#### Get Signature

```ts
get isFittingResultVisible(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L239)

##### Returns

`boolean`

***

### isHistogramAutoScaledX

#### Get Signature

```ts
get isHistogramAutoScaledX(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:220](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L220)

##### Returns

`boolean`

***

### isScatterAutoScaled

#### Get Signature

```ts
get isScatterAutoScaled(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:216](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L216)

##### Returns

`boolean`

***

### isStatisticEnabled

#### Get Signature

```ts
get isStatisticEnabled(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L246)

##### Returns

`boolean`

***

### isStatisticResultVisible

#### Get Signature

```ts
get isStatisticResultVisible(): boolean;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:250](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L250)

##### Returns

`boolean`

***

### statisticString

#### Get Signature

```ts
get statisticString(): string;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:257](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L257)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:123](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L123)

#### Parameters

##### config

`Partial`\<[`CatalogPlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetConfig.md)>

#### Returns

`void`

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`applyConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#applyconfig)

***

### applyLayoutSettings()

```ts
applyLayoutSettings(settings): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L110)

Put back what a Layout kept. Anything else an older Layout carries is not read.

#### Parameters

##### settings

`Partial`\<[`CatalogPlotLayoutSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotLayoutSettings.md)>

#### Returns

`void`

***

### initLinearFitting()

```ts
initLinearFitting(): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L206)

#### Returns

`void`

***

### initStatistic()

```ts
initStatistic(): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:212](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L212)

#### Returns

`void`

***

### resetUnknownColumns()

```ts
resetUnknownColumns(hasColumn): string[];
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L92)

Drop restored columns the catalog turns out not to have, and return their names. A plot's
columns are restored before its catalog is known, and a catalog at the same path can have
been rewritten since: plotting a column it no longer has throws when its header is read.

#### Parameters

##### hasColumn

(`column`) => `boolean`

#### Returns

`string`\[]

***

### setColumnX()

```ts
setColumnX(columnName): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:160](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L160)

#### Parameters

##### columnName

`string`

#### Returns

`void`

***

### setColumnY()

```ts
setColumnY(columnName): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:165](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L165)

#### Parameters

##### columnName

`string`

#### Returns

`void`

***

### setDragMode()

```ts
setDragMode(mode): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L183)

#### Parameters

##### mode

`false` | [`DragMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/DragMode.md)

#### Returns

`void`

***

### setFitting()

```ts
setFitting(value): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:195](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L195)

#### Parameters

##### value

`Fitting` | `null`

#### Returns

`void`

***

### setHistogramXBorder()

```ts
setHistogramXBorder(xborder): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L179)

#### Parameters

##### xborder

[`XBorder`](https://cartavis.org/carta-frontend/next/api/stores/index.md#xborder)

#### Returns

`void`

***

### setIndicator()

```ts
setIndicator(val): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:170](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L170)

#### Parameters

##### val

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md) | `undefined`

#### Returns

`void`

***

### setLogScaleY()

```ts
setLogScaleY(isLogScaleY): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L187)

#### Parameters

##### isLogScaleY

`boolean`

#### Returns

`void`

***

### setMinMaxX()

```ts
setMinMaxX(value): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L202)

#### Parameters

##### value

\| \{
`maxVal`: `number`;
`minVal`: `number`;
}
\| `null`

#### Returns

`void`

***

### setNumBinsX()

```ts
setNumBinsX(val): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L191)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setScatterborder()

```ts
setScatterborder(border): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:175](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L175)

#### Parameters

##### border

[`Border`](https://cartavis.org/carta-frontend/next/api/stores/index.md#border)

#### Returns

`void`

***

### setStatistic()

```ts
setStatistic(value): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:156](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L156)

#### Parameters

##### value

`Statistic`

#### Returns

`void`

***

### setStatisticColumn()

```ts
setStatisticColumn(columnName): void;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:152](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L152)

#### Parameters

##### columnName

`string`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): CatalogPlotWidgetConfig;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L77)

#### Returns

[`CatalogPlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetConfig.md)

#### Implementation of

[`ConfigurableStore`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md).[`toConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/ConfigurableStore.md#toconfig)

***

### toLayoutSettings()

```ts
toLayoutSettings(): CatalogPlotLayoutSettings;
```

Defined in: [src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts#L70)

Returns what the layout copy of a workspace keeps for the plot. A border with a value that is not finite, such as one made before the plot had data, is left out.

#### Returns

[`CatalogPlotLayoutSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotLayoutSettings.md)
