> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogPlotWidgetStore

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:20

## Constructors

### Constructor

```ts
new CatalogPlotWidgetStore(props): CatalogPlotWidgetStore;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:36

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

#### Returns

`CatalogPlotWidgetStore`

## Properties

### dragMode

```ts
dragMode: DragMode = "select";
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:24

***

### fitting

```ts
fitting: Fitting | null = null;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:31

***

### histogramBorder

```ts
histogramBorder: XBorder | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:26

***

### indicatorInfo

```ts
indicatorInfo: Point2D | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:22

***

### isLogScaleY

```ts
isLogScaleY: boolean = true;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:27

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:32

***

### nBinX

```ts
nBinX: number | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:28

***

### plotType

```ts
plotType: CatalogPlotType;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:25

***

### scatterBorder

```ts
scatterBorder: Border | undefined = undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:23

***

### statistic

```ts
statistic: Statistic | null = null;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:34

***

### statisticColumnName

```ts
statisticColumnName: string = CatalogOverlay.NONE;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:33

***

### xColumnName

```ts
xColumnName: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:29

***

### yColumnName

```ts
yColumnName: string | undefined;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:30

## Accessors

### fittingResultString

#### Get Signature

```ts
get fittingResultString(): string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:108

##### Returns

`string`

***

### isFittingResultVisible

#### Get Signature

```ts
get isFittingResultVisible(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:123

##### Returns

`boolean`

***

### isHistogramAutoScaledX

#### Get Signature

```ts
get isHistogramAutoScaledX(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:104

##### Returns

`boolean`

***

### isScatterAutoScaled

#### Get Signature

```ts
get isScatterAutoScaled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:100

##### Returns

`boolean`

***

### isStatisticEnabled

#### Get Signature

```ts
get isStatisticEnabled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:130

##### Returns

`boolean`

***

### isStatisticResultVisible

#### Get Signature

```ts
get isStatisticResultVisible(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:134

##### Returns

`boolean`

***

### statisticString

#### Get Signature

```ts
get statisticString(): string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:141

##### Returns

`string`

## Methods

### initLinearFitting()

```ts
initLinearFitting(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:91

#### Returns

`void`

***

### initStatistic()

```ts
initStatistic(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:96

#### Returns

`void`

***

### setColumnX()

```ts
setColumnX(columnName): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:51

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:55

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:71

#### Parameters

##### mode

[`DragMode`](https://cartavis.org/carta-frontend/api/stores/index.md#dragmode)

#### Returns

`void`

***

### setFitting()

```ts
setFitting(value): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:83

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:67

#### Parameters

##### xborder

[`XBorder`](https://cartavis.org/carta-frontend/api/stores/index.md#xborder)

#### Returns

`void`

***

### setIndicator()

```ts
setIndicator(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:59

#### Parameters

##### val

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`

***

### setLogScaleY()

```ts
setLogScaleY(isLogScaleY): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:75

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:87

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:79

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:63

#### Parameters

##### border

[`Border`](https://cartavis.org/carta-frontend/api/stores/index.md#border)

#### Returns

`void`

***

### setStatistic()

```ts
setStatistic(value): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:47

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:43

#### Parameters

##### columnName

`string`

#### Returns

`void`
