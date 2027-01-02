> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogPlotComponent

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L51)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogPlotComponent(props): CatalogPlotComponent;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:92](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L92)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L53)

***

### profileId

```ts
profileId: string = "";
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:52](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L52)

## Accessors

### catalogDisplayStore

#### Get Signature

```ts
get catalogDisplayStore(): 
  | CatalogDisplayStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:212](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L212)

##### Returns

\| [`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md)
\| `undefined`

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:199](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L199)

The catalog this component is showing, which a workspace restore can move out from under it.

##### Returns

`number` | `undefined`

***

### genProfilerInfo

#### Get Signature

```ts
get genProfilerInfo(): string;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:341](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L341)

##### Returns

`string`

***

### histogramData

#### Get Signature

```ts
get histogramData(): object;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:305](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L305)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:271](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L271)

##### Returns

[`XBorder`](https://cartavis.org/carta-frontend/next/api/stores/index.md#xborder) | `undefined`

***

### initScatterBorder

#### Get Signature

```ts
get initScatterBorder(): Border | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:261](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L261)

##### Returns

[`Border`](https://cartavis.org/carta-frontend/next/api/stores/index.md#border) | `undefined`

***

### isPlotButtonEnabled

#### Get Signature

```ts
get isPlotButtonEnabled(): boolean;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:324](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L324)

##### Returns

`boolean`

***

### numBinsX

#### Get Signature

```ts
get numBinsX(): number;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:355](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L355)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:208](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L208)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:286](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L286)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:203](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L203)

##### Returns

\| [`CatalogPlotWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogPlotWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:78](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L78)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:187](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L187)

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:216](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L216)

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

Defined in: [src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:928](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx#L928)

#### Returns

`any`
