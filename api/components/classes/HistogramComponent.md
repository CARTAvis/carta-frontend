> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: HistogramComponent

Defined in: components/Histogram/HistogramComponent.tsx:21

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramComponent(props): HistogramComponent;
```

Defined in: components/Histogram/HistogramComponent.tsx:142

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`HistogramComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/Histogram/HistogramComponent.tsx:210

## Accessors

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: components/Histogram/HistogramComponent.tsx:126

##### Returns

`string`\[]

***

### histogramData

#### Get Signature

```ts
get histogramData(): any;
```

Defined in: components/Histogram/HistogramComponent.tsx:73

##### Returns

`any`

***

### isTargetData

#### Get Signature

```ts
get isTargetData(): boolean;
```

Defined in: components/Histogram/HistogramComponent.tsx:54

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | {
  values: Point2D[];
  xMax: number;
  xMin: number;
  yMax: number;
  yMin: number;
}
  | null;
```

Defined in: components/Histogram/HistogramComponent.tsx:78

##### Returns

\| \{
`values`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`xMax`: `number`;
`xMin`: `number`;
`yMax`: `number`;
`yMin`: `number`;
}
\| `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): HistogramWidgetStore;
```

Defined in: components/Histogram/HistogramComponent.tsx:42

##### Returns

[`HistogramWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/HistogramWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/Histogram/HistogramComponent.tsx:25

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/Histogram/HistogramComponent.tsx:201

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Histogram/HistogramComponent.tsx:196

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Histogram/HistogramComponent.tsx:271

#### Returns

`any`
