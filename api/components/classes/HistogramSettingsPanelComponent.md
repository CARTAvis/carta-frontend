> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: HistogramSettingsPanelComponent

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:20

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramSettingsPanelComponent(props): HistogramSettingsPanelComponent;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:53

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`HistogramSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | HistogramWidgetStore
  | undefined;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:41

##### Returns

\| [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/HistogramWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:25

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:87

#### Returns

`void`

***

### handleMeanRmsChanged()

```ts
handleMeanRmsChanged(changeEvent): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:100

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:96

#### Parameters

##### newTabId

`ReactText`

#### Returns

`void`

***

### handleXMaxChange()

```ts
handleXMaxChange(ev): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:127

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleXMinChange()

```ts
handleXMinChange(ev): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:104

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleYMaxChange()

```ts
handleYMaxChange(ev): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:165

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleYMinChange()

```ts
handleYMinChange(ev): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:146

#### Parameters

##### ev

`KeyboardEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:184

#### Returns

`any`
