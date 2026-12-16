> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpatialProfilerSettingsPanelComponent

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:19

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpatialProfilerSettingsPanelComponent(props): SpatialProfilerSettingsPanelComponent;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:52

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`SpatialProfilerSettingsPanelComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Accessors

### widgetStore

#### Get Signature

```ts
get widgetStore(): 
  | SpatialProfileWidgetStore
  | null;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:40

##### Returns

\| [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpatialProfileWidgetStore.md)
\| `null`

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:24

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:77

#### Returns

`void`

***

### handleCoordinateChanged()

```ts
handleCoordinateChanged(changeEvent): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:90

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLSelectElement`>

#### Returns

`void`

***

### handleMeanRmsChanged()

```ts
handleMeanRmsChanged(changeEvent): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:86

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

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:186

#### Parameters

##### newTabId

`ReactText`

#### Returns

`void`

***

### handleWcsAxisChanged()

```ts
handleWcsAxisChanged(changeEvent): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:82

#### Parameters

##### changeEvent

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### handleXMaxChange()

```ts
handleXMaxChange(ev): void;
```

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:117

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

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:94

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

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:163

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

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:140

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

Defined in: components/SpatialProfiler/SpatialProfilerSettingsPanelComponent/SpatialProfilerSettingsPanelComponent.tsx:190

#### Returns

`any`
