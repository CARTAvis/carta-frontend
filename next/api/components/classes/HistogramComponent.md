> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HistogramComponent

Defined in: [src/components/Histogram/HistogramComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L19)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramComponent(props): HistogramComponent;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:98](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L98)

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

Defined in: [src/components/Histogram/HistogramComponent.tsx:153](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L153)

## Accessors

### exportHeaders

#### Get Signature

```ts
get exportHeaders(): string[];
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:92](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L92)

##### Returns

`string`\[]

***

### histogramData

#### Get Signature

```ts
get histogramData(): any;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:64](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L64)

##### Returns

`any`

***

### isTargetData

#### Get Signature

```ts
get isTargetData(): boolean;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L45)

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

Defined in: [src/components/Histogram/HistogramComponent.tsx:69](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L69)

##### Returns

\| [`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
\| `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): HistogramWidgetStore;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L41)

##### Returns

[`HistogramWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/HistogramWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L24)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:141](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L141)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:136](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L136)

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Histogram/HistogramComponent.tsx:214](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/Histogram/HistogramComponent.tsx#L214)

#### Returns

`any`
