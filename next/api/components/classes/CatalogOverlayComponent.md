> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogOverlayComponent

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L22)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogOverlayComponent(props): CatalogOverlayComponent;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:131](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L131)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogOverlayComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### catalogDataInfo

#### Get Signature

```ts
get catalogDataInfo(): object;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:101](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L101)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L51)

##### Returns

`number` | `undefined`

***

### displayStore

#### Get Signature

```ts
get displayStore(): 
  | CatalogDisplayStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:60](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L60)

##### Returns

\| [`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md)
\| `undefined`

***

### isImageOverlaySelectionDirty

#### Get Signature

```ts
get isImageOverlaySelectionDirty(): boolean;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:447](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L447)

##### Returns

`boolean`

***

### isPlotButtonEnabled

#### Get Signature

```ts
get isPlotButtonEnabled(): boolean;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:120](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L120)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L65)

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | CatalogWidgetStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:56](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L56)

A plain lookup: the store is created when the component is, not when it is read.

##### Returns

\| [`CatalogWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L36)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:181](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L181)

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:70](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L70)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L74)

#### Returns

`void`

***

### onControlHeaderTableRef()

```ts
onControlHeaderTableRef(ref): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:190](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L190)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:557](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L557)

#### Returns

`any`

***

### scrollToRegion()

```ts
scrollToRegion(ref, region): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayComponent.tsx:83](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/components/CatalogOverlay/CatalogOverlayComponent.tsx#L83)

#### Parameters

##### ref

`any`

##### region

`any`

#### Returns

`void`
