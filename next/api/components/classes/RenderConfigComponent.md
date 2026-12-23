> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RenderConfigComponent

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L27)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RenderConfigComponent(props): RenderConfigComponent;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:61](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L61)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`RenderConfigComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 225;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:49](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L49)

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:205](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L205)

***

### width

```ts
width: number = 650;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:48](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L48)

## Accessors

### plotData

#### Get Signature

```ts
get plotData(): 
  | HistogramPlotData
  | null;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:55](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L55)

##### Returns

\| [`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
\| `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): RenderConfigWidgetStore;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:51](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L51)

##### Returns

[`RenderConfigWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RenderConfigWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L30)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidMount()

```ts
componentDidMount(): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:107](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L107)

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L119)

#### Returns

`void`

***

### handleCubeHistogramCancelled()

```ts
handleCubeHistogramCancelled(): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:180](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L180)

#### Returns

`void`

***

### handleCubeHistogramSelected()

```ts
handleCubeHistogramSelected(): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:169](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L169)

#### Returns

`void`

***

### handlePercentileRankClick()

```ts
handlePercentileRankClick(value): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:153](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L153)

#### Parameters

##### value

`number`

#### Returns

`void`

***

### handlePercentileRankSelectChanged()

```ts
handlePercentileRankSelectChanged(event): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:161](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L161)

#### Parameters

##### event

`ChangeEvent`\<`HTMLSelectElement`>

#### Returns

`void`

***

### handleScaleMaxChange()

```ts
handleScaleMaxChange(ev): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:136](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L136)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### handleScaleMinChange()

```ts
handleScaleMinChange(ev): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:124](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L124)

#### Parameters

##### ev

`any`

#### Returns

`void`

***

### onMaxMoved()

```ts
onMaxMoved(x): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:197](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L197)

#### Parameters

##### x

`number`

#### Returns

`void`

***

### onMinMoved()

```ts
onMinMoved(x): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:189](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L189)

#### Parameters

##### x

`number`

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:148](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L148)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:230](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L230)

#### Returns

`any`

***

### setCustomPercentileRank()

```ts
setCustomPercentileRank(): void;
```

Defined in: [src/components/RenderConfig/RenderConfigComponent.tsx:165](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/components/RenderConfig/RenderConfigComponent.tsx#L165)

#### Returns

`void`
