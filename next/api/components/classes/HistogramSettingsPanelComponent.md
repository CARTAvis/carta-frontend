> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: HistogramSettingsPanelComponent

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L18)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new HistogramSettingsPanelComponent(props): HistogramSettingsPanelComponent;
```

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:47](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L47)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L40)

##### Returns

\| [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/HistogramWidgetStore.md)
\| `undefined`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L24)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:81](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L81)

#### Returns

`void`

***

### handleMeanRmsChanged()

```ts
handleMeanRmsChanged(changeEvent): void;
```

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:94](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L94)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:90](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L90)

#### Parameters

##### newTabId

`string` | `number`

#### Returns

`void`

***

### handleXMaxChange()

```ts
handleXMaxChange(ev): void;
```

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:121](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L121)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:98](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L98)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:159](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L159)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:140](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L140)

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

Defined in: [src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx:178](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/components/Histogram/HistogramSettingsPanelComponent/HistogramSettingsPanelComponent.tsx#L178)

#### Returns

`any`
