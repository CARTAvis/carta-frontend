> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogPlotComponent

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L50)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogPlotComponent(props): CatalogPlotComponent;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:91](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L91)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogPlotComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### componentId

```ts
componentId: string = "";
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L52)

***

### profileId

```ts
profileId: string = "";
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L51)

## Accessors

### catalogDisplayStore

#### Get Signature

```ts
get catalogDisplayStore(): 
  | CatalogDisplayStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:211](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L211)

##### Returns

\| [`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md)
\| `undefined`

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:198](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L198)

The catalog this component is showing, which a workspace restore can move out from under it.

##### Returns

`number` | `undefined`

***

### genProfilerInfo

#### Get Signature

```ts
get genProfilerInfo(): string;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:340](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L340)

##### Returns

`string`

***

### histogramData

#### Get Signature

```ts
get histogramData(): object;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:304](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L304)

##### Returns

`object`

###### binIndices

```ts
binIndices: number[][];
```

###### bins

```ts
bins: Point2D[];
```

###### binSize

```ts
binSize: number = 0;
```

###### start

```ts
start: number = 0;
```

***

### initHistogramXBorder

#### Get Signature

```ts
get initHistogramXBorder(): XBorder | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:270](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L270)

##### Returns

[`XBorder`](https://cartavis.org/carta-frontend/next/api/stores/index.md#xborder) | `undefined`

***

### initScatterBorder

#### Get Signature

```ts
get initScatterBorder(): Border | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:260](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L260)

##### Returns

[`Border`](https://cartavis.org/carta-frontend/next/api/stores/index.md#border) | `undefined`

***

### isPlotButtonEnabled

#### Get Signature

```ts
get isPlotButtonEnabled(): boolean;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:323](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L323)

##### Returns

`boolean`

***

### numBinsX

#### Get Signature

```ts
get numBinsX(): number;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:354](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L354)

##### Returns

`number`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:207](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L207)

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`

***

### scatterData

#### Get Signature

```ts
get scatterData(): 
  | {
  border: undefined;
  xData: number[];
  yData: number[];
}
  | {
  border: CatalogScatterBorder;
  xData: number[];
  yData: number[];
};
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:285](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L285)

##### Returns

\| \{
`border`: `undefined`;
`xData`: `number`\[];
`yData`: `number`\[];
}
\| \{
`border`: [`CatalogScatterBorder`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md);
`xData`: `number`\[];
`yData`: `number`\[];
}

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | CatalogPlotWidgetStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:202](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L202)

##### Returns

\| [`CatalogPlotWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogPlotWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:77](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L77)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:186](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L186)

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:215](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L215)

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:931](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L931)

#### Returns

`any`
