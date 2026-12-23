> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogOverlayPlotSettingsPanelComponent

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L53)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogOverlayPlotSettingsPanelComponent(props): CatalogOverlayPlotSettingsPanelComponent;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:115](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L115)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`CatalogOverlayPlotSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### axisOption

#### Get Signature

```ts
get axisOption(): string[];
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:111](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L111)

##### Returns

`string`\[]

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:97](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L97)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:92](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L92)

##### Returns

\| [`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md)
\| `undefined`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore
  | undefined;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:106](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L106)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:102](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L102)

A plain lookup: the settings panel edits the widget's store, it does not bring one into being.

##### Returns

\| [`CatalogWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:76](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L76)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:154](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L154)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:166](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L166)

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:274](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L274)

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

Defined in: [src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:298](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx#L298)

#### Returns

`any`
