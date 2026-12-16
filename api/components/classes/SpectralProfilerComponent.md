> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralProfilerComponent

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:26

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpectralProfilerComponent(props): SpectralProfilerComponent;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:65

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`SpectralProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:164

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number | null;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:125

##### Returns

`number` | `null`

***

### isMeanRmsVisible

#### Get Signature

```ts
get isMeanRmsVisible(): boolean;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:60

##### Returns

`boolean`

***

### linePlotSelectingMode

#### Get Signature

```ts
get linePlotSelectingMode(): LinePlotSelectingMode;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:149

##### Returns

[`LinePlotSelectingMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/LinePlotSelectingMode.md)

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData | null;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:56

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/api/stores/index.md#multiplotdata) | `null`

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number | null;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:137

##### Returns

`number` | `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpectralProfileWidgetStore;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:44

##### Returns

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:30

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:105

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:110

#### Parameters

##### x

`number`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:342

#### Returns

`any`
