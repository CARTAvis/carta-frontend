> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: HistogramComponent

Defined in: components/Histogram/HistogramComponent.tsx:22

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramComponent(props): HistogramComponent;
```

Defined in: components/Histogram/HistogramComponent.tsx:136

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`HistogramComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/Histogram/HistogramComponent.tsx:190

## Accessors

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: components/Histogram/HistogramComponent.tsx:120

##### Returns

`string`\[]

***

### histogramData

#### Get Signature

```ts
get histogramData(): IHistogram;
```

Defined in: components/Histogram/HistogramComponent.tsx:68

##### Returns

`IHistogram`

***

### isTargetData

#### Get Signature

```ts
get isTargetData(): boolean;
```

Defined in: components/Histogram/HistogramComponent.tsx:52

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): object;
```

Defined in: components/Histogram/HistogramComponent.tsx:73

##### Returns

`object`

###### values

```ts
values: Point2D[];
```

###### xMax

```ts
xMax: number;
```

###### xMin

```ts
xMin: number;
```

###### yMax

```ts
yMax: number;
```

###### yMin

```ts
yMin: number;
```

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): HistogramWidgetStore;
```

Defined in: components/Histogram/HistogramComponent.tsx:40

##### Returns

[`HistogramWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/HistogramWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/Histogram/HistogramComponent.tsx:23

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Histogram/HistogramComponent.tsx:181

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Histogram/HistogramComponent.tsx:248

#### Returns

`any`
