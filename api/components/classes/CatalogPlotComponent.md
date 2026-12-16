> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogPlotComponent

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:24

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogPlotComponent(props): CatalogPlotComponent;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:53

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogPlotComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### catalogFileId

```ts
catalogFileId: number = 0;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:28

***

### componentId

```ts
componentId: string = "";
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:29

***

### height

```ts
height: number = 400;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:26

***

### profileId

```ts
profileId: string = "";
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:27

***

### width

```ts
width: number = 680;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:25

## Accessors

### catalogWidgetStore

#### Get Signature

```ts
get catalogWidgetStore(): 
  | CatalogWidgetStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:147

##### Returns

\| [`CatalogWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogWidgetStore.md)
\| `undefined`

***

### genProfilerInfo

#### Get Signature

```ts
get genProfilerInfo(): string;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:359

##### Returns

`string`

***

### histogramData

#### Get Signature

```ts
get histogramData(): 
  | {
  border: undefined;
  data: Data[];
}
  | {
  border: XBorder;
  data: Data[];
};
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:304

##### Returns

\| \{
`border`: `undefined`;
`data`: `Data`\[];
}
\| \{
`border`: [`XBorder`](https://cartavis.org/carta-frontend/api/stores/index.md#xborder);
`data`: `Data`\[];
}

***

### initHistogramXBorder

#### Get Signature

```ts
get initHistogramXBorder(): XBorder | undefined;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:262

##### Returns

[`XBorder`](https://cartavis.org/carta-frontend/api/stores/index.md#xborder) | `undefined`

***

### initScatterBorder

#### Get Signature

```ts
get initScatterBorder(): Border | undefined;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:252

##### Returns

[`Border`](https://cartavis.org/carta-frontend/api/stores/index.md#border) | `undefined`

***

### isPlotButtonEnabled

#### Get Signature

```ts
get isPlotButtonEnabled(): boolean;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:342

##### Returns

`boolean`

***

### numBinsX

#### Get Signature

```ts
get numBinsX(): number;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:373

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

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:143

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`

***

### scatterData

#### Get Signature

```ts
get scatterData(): 
  | {
  border: undefined;
  data: Data[];
}
  | {
  border: Border;
  data: Data[];
};
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:272

##### Returns

\| \{
`border`: `undefined`;
`data`: `Data`\[];
}
\| \{
`border`: [`Border`](https://cartavis.org/carta-frontend/api/stores/index.md#border);
`data`: `Data`\[];
}

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | CatalogPlotWidgetStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:130

##### Returns

\| [`CatalogPlotWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogPlotWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:39

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:120

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:152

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

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:731

#### Returns

`any`
