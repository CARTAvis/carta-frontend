> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogPlotComponent

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:21

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogPlotComponent(props): CatalogPlotComponent;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:48

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogPlotComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### catalogFileId

```ts
catalogFileId: number;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:25

***

### componentId

```ts
componentId: string;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:26

***

### height

```ts
height: number;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:23

***

### profileId

```ts
profileId: string;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:24

***

### width

```ts
width: number;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:22

## Accessors

### catalogWidgetStore

#### Get Signature

```ts
get catalogWidgetStore(): CatalogWidgetStore;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:128

##### Returns

[`CatalogWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogWidgetStore.md)

***

### enablePlotButton

#### Get Signature

```ts
get enablePlotButton(): boolean;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:284

##### Returns

`boolean`

***

### genProfilerInfo

#### Get Signature

```ts
get genProfilerInfo(): string;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:297

##### Returns

`string`

***

### histogramData

#### Get Signature

```ts
get histogramData(): object;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:252

##### Returns

`object`

###### border

```ts
border: XBorder = xRange;
```

###### data

```ts
data: Data[] = histogramDatasets;
```

***

### initHistogramXBorder

#### Get Signature

```ts
get initHistogramXBorder(): XBorder;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:219

##### Returns

[`XBorder`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#xborder)

***

### initScatterBorder

#### Get Signature

```ts
get initScatterBorder(): Border;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:212

##### Returns

[`Border`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#border)

***

### numBinsX

#### Get Signature

```ts
get numBinsX(): number;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:311

##### Returns

`number`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:124

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogOnlineQueryProfileStore.md)

***

### scatterData

#### Get Signature

```ts
get scatterData(): object;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:226

##### Returns

`object`

###### border

```ts
border: Border;
```

###### data

```ts
data: Data[] = scatterDatasets;
```

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): CatalogPlotWidgetStore;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:111

##### Returns

[`CatalogPlotWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogPlotWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:34

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:133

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

Defined in: components/CatalogOverlay/CatalogPlotComponent/CatalogPlotComponent.tsx:617

#### Returns

`any`
