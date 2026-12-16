> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: HistogramSettingsPanelComponent

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:24

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramSettingsPanelComponent(props): HistogramSettingsPanelComponent;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:53

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`HistogramSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): HistogramWidgetStore;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:41

##### Returns

[`HistogramWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/HistogramWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:25

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### handleMeanRmsChanged()

```ts
handleMeanRmsChanged(changeEvent): void;
```

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:87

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:83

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:107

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:91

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:139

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:123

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

Defined in: components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:155

#### Returns

`any`
