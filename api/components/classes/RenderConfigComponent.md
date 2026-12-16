> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: RenderConfigComponent

Defined in: components/RenderConfig/RenderConfigComponent.tsx:29

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RenderConfigComponent(props): RenderConfigComponent;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:112

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`RenderConfigComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 225;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:51

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:248

***

### width

```ts
width: number = 650;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:50

## Accessors

### plotData

#### Get Signature

```ts
get plotData(): 
  | {
  values: Point2D[];
  xMax: number;
  xMin: number;
  yMax: number;
  yMin: number;
}
  | null;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:65

##### Returns

\| \{
`values`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[];
`xMax`: `number`;
`xMin`: `number`;
`yMax`: `number`;
`yMin`: `number`;
}
\| `null`

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): RenderConfigWidgetStore;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:53

##### Returns

[`RenderConfigWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/RenderConfigWidgetStore.md)

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:32

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:158

#### Returns

`void`

***

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:153

#### Returns

`void`

***

### handleCubeHistogramCancelled()

```ts
handleCubeHistogramCancelled(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:223

#### Returns

`void`

***

### handleCubeHistogramSelected()

```ts
handleCubeHistogramSelected(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:212

#### Returns

`void`

***

### handlePercentileRankClick()

```ts
handlePercentileRankClick(value): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:196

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:204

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:179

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:167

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:240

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:232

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:191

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:273

#### Returns

`any`

***

### setCustomPercentileRank()

```ts
setCustomPercentileRank(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:208

#### Returns

`void`
