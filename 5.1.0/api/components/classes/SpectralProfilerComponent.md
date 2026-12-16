> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpectralProfilerComponent

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:25

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpectralProfilerComponent(props): SpectralProfilerComponent;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:61

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`SpectralProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:149

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:110

##### Returns

`number`

***

### isMeanRmsVisible

#### Get Signature

```ts
get isMeanRmsVisible(): boolean;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:56

##### Returns

`boolean`

***

### linePlotSelectingMode

#### Get Signature

```ts
get linePlotSelectingMode(): LinePlotSelectingMode;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:134

##### Returns

[`LinePlotSelectingMode`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/LinePlotSelectingMode.md)

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:52

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#multiplotdata)

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:122

##### Returns

`number`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpectralProfileWidgetStore;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:40

##### Returns

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:26

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:95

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

Defined in: components/SpectralProfiler/SpectralProfilerComponent.tsx:294

#### Returns

`any`
