> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: StokesAnalysisSettingsPanelComponent

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:23

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new StokesAnalysisSettingsPanelComponent(props): StokesAnalysisSettingsPanelComponent;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:56

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`StokesAnalysisSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | StokesAnalysisWidgetStore
  | null;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:44

##### Returns

\| [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StokesAnalysisWidgetStore.md)
\| `null`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:28

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:78

#### Returns

`void`

***

### handleEqualAxesValuesChanged()

```ts
handleEqualAxesValuesChanged(changeEvent): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:83

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleInvertedColorMapChanged()

```ts
handleInvertedColorMapChanged(changeEvent): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:87

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleSelectedTabChanged()

```ts
handleSelectedTabChanged(newTabId): void;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:91

#### Parameters

##### newTabId

`ReactText`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/StokesAnalysis/StokesAnalysisSettingsPanelComponent/StokesAnalysisSettingsPanelComponent.tsx:95

#### Returns

`any`
