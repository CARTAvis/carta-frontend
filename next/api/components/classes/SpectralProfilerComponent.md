> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: SpectralProfilerComponent

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L26)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new SpectralProfilerComponent(props): SpectralProfilerComponent;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:59](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L59)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`SpectralProfilerComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:179](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L179)

## Accessors

### currentChannelValue

#### Get Signature

```ts
get currentChannelValue(): number | null;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:138](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L138)

##### Returns

`number` | `null`

***

### isMeanRmsVisible

#### Get Signature

```ts
get isMeanRmsVisible(): boolean;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:54](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L54)

##### Returns

`boolean`

***

### linePlotSelectingMode

#### Get Signature

```ts
get linePlotSelectingMode(): LinePlotSelectingMode;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:164](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L164)

##### Returns

[`LinePlotSelectingMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/LinePlotSelectingMode.md)

***

### plotData

#### Get Signature

```ts
get plotData(): MultiPlotData | null;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L50)

##### Returns

[`MultiPlotData`](https://cartavis.org/carta-frontend/next/api/stores/index.md#multiplotdata) | `null`

***

### requiredChannelValue

#### Get Signature

```ts
get requiredChannelValue(): number | null;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:151](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L151)

##### Returns

`number` | `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): SpectralProfileWidgetStore;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L46)

##### Returns

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L32)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:99](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L99)

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(x): void;
```

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:122](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L122)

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

Defined in: [src/components/SpectralProfiler/SpectralProfilerComponent.tsx:358](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/SpectralProfiler/SpectralProfilerComponent.tsx#L358)

#### Returns

`any`
