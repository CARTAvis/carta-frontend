> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogOverlayComponent

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:31

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogOverlayComponent(props): CatalogOverlayComponent;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:143

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogOverlayComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### axisDataType

```ts
readonly static axisDataType: any[];
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:41

## Accessors

### axisOption

#### Get Signature

```ts
get axisOption(): any[];
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:271

##### Returns

`any`\[]

***

### catalogDataInfo

#### Get Signature

```ts
get catalogDataInfo(): object;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:114

##### Returns

`object`

###### dataset

```ts
dataset: Map<number, ProcessedColumnData>;
```

###### numVisibleRows

```ts
numVisibleRows: number;
```

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:69

##### Returns

`number`

***

### enablePlotButton

#### Get Signature

```ts
get enablePlotButton(): boolean;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:132

##### Returns

`boolean`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:78

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogOnlineQueryProfileStore.md)

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): CatalogWidgetStore;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:73

##### Returns

[`CatalogWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogWidgetStore.md)

***

### xAxisLable

#### Get Signature

```ts
get xAxisLable(): CatalogOverlay;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:293

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogOverlay.md)

***

### yAxisLable

#### Get Signature

```ts
get yAxisLable(): CatalogOverlay;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:305

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogOverlay.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:54

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:82

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### handleFileCloseClick()

```ts
handleFileCloseClick(): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:86

#### Returns

`void`

***

### onControlHeaderTableRef()

```ts
onControlHeaderTableRef(ref): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:181

#### Parameters

##### ref

`any`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:655

#### Returns

`any`

***

### scrollToRegion()

```ts
scrollToRegion(ref, region): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:96

#### Parameters

##### ref

`any`

##### region

`any`

#### Returns

`void`
