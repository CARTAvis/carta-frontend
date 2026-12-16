> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogOverlayComponent

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:22

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogOverlayComponent(props): CatalogOverlayComponent;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:136

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogOverlayComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### axisOption

#### Get Signature

```ts
get axisOption(): string[];
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:305

##### Returns

`string`\[]

***

### catalogDataInfo

#### Get Signature

```ts
get catalogDataInfo(): object;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:107

##### Returns

`object`

###### dataset

```ts
dataset: 
  | Map<number, ProcessedColumnData>
  | undefined;
```

###### numVisibleRows

```ts
numVisibleRows: number;
```

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:50

##### Returns

`number` | `undefined`

***

### isImageOverlaySelectionDirty

#### Get Signature

```ts
get isImageOverlaySelectionDirty(): boolean;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:798

##### Returns

`boolean`

***

### isPlotButtonEnabled

#### Get Signature

```ts
get isPlotButtonEnabled(): boolean;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:125

##### Returns

`boolean`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:60

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`

***

### shouldAutoSelectImageOverlayColumns

#### Get Signature

```ts
get shouldAutoSelectImageOverlayColumns(): boolean;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:65

##### Returns

`boolean`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | CatalogWidgetStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:54

##### Returns

\| [`CatalogWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogWidgetStore.md)
\| `undefined`

***

### xAxisLabel

#### Get Signature

```ts
get xAxisLabel(): CatalogOverlay;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:482

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md)

***

### yAxisLabel

#### Get Signature

```ts
get yAxisLabel(): CatalogOverlay;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:494

##### Returns

[`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:35

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:193

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:69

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

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:73

#### Returns

`void`

***

### onControlHeaderTableRef()

```ts
onControlHeaderTableRef(ref): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:202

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

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:886

#### Returns

`any`

***

### scrollToRegion()

```ts
scrollToRegion(ref, region): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayComponent.tsx:89

#### Parameters

##### ref

`any`

##### region

`any`

#### Returns

`void`
