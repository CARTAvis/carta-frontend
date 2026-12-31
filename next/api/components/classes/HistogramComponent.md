> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HistogramComponent

Defined in: [src/components/Histogram/HistogramComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L19)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramComponent(props): HistogramComponent;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:86](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L86)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`HistogramComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:141](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L141)

## Accessors

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:80](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L80)

##### Returns

`string`\[]

***

### histogramData

#### Get Signature

```ts
get histogramData(): any;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L50)

##### Returns

`any`

***

### isTargetData

#### Get Signature

```ts
get isTargetData(): boolean;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L46)

Whether the histogram that the widget asks for has arrived.

##### Returns

`boolean`

***

### plotData

#### Get Signature

```ts
get plotData(): 
  | HistogramPlotData
  | null;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:55](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L55)

##### Returns

\| [`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
\| `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): HistogramWidgetStore;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L41)

##### Returns

[`HistogramWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/HistogramWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L24)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:129](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L129)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:124](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L124)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:202](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/components/Histogram/HistogramComponent.tsx#L202)

#### Returns

`any`
