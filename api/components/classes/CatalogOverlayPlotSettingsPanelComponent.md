> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogOverlayPlotSettingsPanelComponent

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:39

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new CatalogOverlayPlotSettingsPanelComponent(props): CatalogOverlayPlotSettingsPanelComponent;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:105

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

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

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:90

##### Returns

`string`\[]

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:81

##### Returns

`number` | `undefined`

***

### profileStore

#### Get Signature

```ts
get profileStore(): 
  | CatalogProfileStore
  | CatalogOnlineQueryProfileStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:85

##### Returns

\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | CatalogWidgetStore
  | undefined;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:75

##### Returns

\| [`CatalogWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:59

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:142

#### Returns

`void`

***

### handleCatalogFileChange()

```ts
handleCatalogFileChange(fileId): void;
```

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:147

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

Defined in: components/CatalogOverlay/CatalogOverlayPlotSettingsPanelComponent/CatalogOverlayPlotSettingsPanelComponent.tsx:151

#### Returns

`any`
