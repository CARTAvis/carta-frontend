> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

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

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

#### Returns

`CatalogPlotWidgetStore`

## Properties

### dragmode

```ts
dragmode: DragMode;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:24

***

### fitting

```ts
fitting: Fitting;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:31

***

### histogramBorder

```ts
histogramBorder: XBorder;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:26

***

### indicatorInfo

```ts
indicatorInfo: Point2D;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:22

***

### logScaleY

```ts
logScaleY: boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:27

***

### minMaxX

```ts
minMaxX: object;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:32

#### maxVal

```ts
maxVal: number;
```

#### minVal

```ts
minVal: number;
```

***

### nBinx

```ts
nBinx: number;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:28

***

### plotType

```ts
plotType: CatalogPlotType;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:25

***

### scatterborder

```ts
scatterborder: Border;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:23

***

### statistic

```ts
statistic: Statistic;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:34

***

### statisticColumnName

```ts
statisticColumnName: string;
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
yColumnName: string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:30

## Accessors

### enableStatistic

#### Get Signature

```ts
get enableStatistic(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:139

##### Returns

`boolean`

***

### fittingResultString

#### Get Signature

```ts
get fittingResultString(): string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:117

##### Returns

`string`

***

### isHistogramAutoScaledX

#### Get Signature

```ts
get isHistogramAutoScaledX(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:113

##### Returns

`boolean`

***

### isScatterAutoScaled

#### Get Signature

```ts
get isScatterAutoScaled(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:109

##### Returns

`boolean`

***

### showFittingResult

#### Get Signature

```ts
get showFittingResult(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:132

##### Returns

`boolean`

***

### showStatisticResult

#### Get Signature

```ts
get showStatisticResult(): boolean;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:143

##### Returns

`boolean`

***

### statisticString

#### Get Signature

```ts
get statisticString(): string;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:150

##### Returns

`string`

## Methods

### initLinearFitting()

```ts
initLinearFitting(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:100

#### Returns

`void`

***

### initStatistic()

```ts
initStatistic(): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:105

#### Returns

`void`

***

### setColumnX()

```ts
setColumnX(columnName): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:60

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:64

#### Parameters

##### columnName

`string`

#### Returns

`void`

***

### setDragmode()

```ts
setDragmode(mode): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:80

#### Parameters

##### mode

[`DragMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#dragmode)

#### Returns

`void`

***

### setFitting()

```ts
setFitting(value): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:92

#### Parameters

##### value

`Fitting`

#### Returns

`void`

***

### setHistogramXBorder()

```ts
setHistogramXBorder(xborder): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:76

#### Parameters

##### xborder

[`XBorder`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#xborder)

#### Returns

`void`

***

### setIndicator()

```ts
setIndicator(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:68

#### Parameters

##### val

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`void`

***

### setLogScaleY()

```ts
setLogScaleY(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:84

#### Parameters

##### val

`boolean`

#### Returns

`void`

***

### setMinMaxX()

```ts
setMinMaxX(value): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:96

#### Parameters

##### value

###### maxVal

`number`

###### minVal

`number`

#### Returns

`void`

***

### setNumBinsX()

```ts
setNumBinsX(val): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:88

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:72

#### Parameters

##### border

[`Border`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#border)

#### Returns

`void`

***

### setStatistic()

```ts
setStatistic(value): void;
```

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:56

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

Defined in: stores/Widgets/CatalogWidget/CatalogPlotWidgetStore.ts:52

#### Parameters

##### columnName

`string`

#### Returns

`void`
