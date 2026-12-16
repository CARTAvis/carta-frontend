> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RenderConfigComponent

Defined in: components/RenderConfig/RenderConfigComponent.tsx:28

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new RenderConfigComponent(props): RenderConfigComponent;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:97

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`RenderConfigComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:47

***

### onGraphCursorMoved

```ts
onGraphCursorMoved: any;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:222

***

### width

```ts
width: number;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:46

## Accessors

### plotData

#### Get Signature

```ts
get plotData(): object;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:61

##### Returns

`object`

###### values

```ts
values: Point2D[];
```

###### xMax

```ts
xMax: number;
```

###### xMin

```ts
xMin: number;
```

###### yMax

```ts
yMax: number;
```

###### yMin

```ts
yMin: number;
```

***

### widgetStore

#### Get Signature

```ts
get widgetStore(): RenderConfigWidgetStore;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:49

##### Returns

[`RenderConfigWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RenderConfigWidgetStore.md)

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:29

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### componentDidUpdate()

```ts
componentDidUpdate(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:132

#### Returns

`void`

***

### handleCubeHistogramCancelled()

```ts
handleCubeHistogramCancelled(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:197

#### Returns

`void`

***

### handleCubeHistogramSelected()

```ts
handleCubeHistogramSelected(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:186

#### Returns

`void`

***

### handlePercentileRankClick()

```ts
handlePercentileRankClick(value): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:170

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:178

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:153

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:141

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:214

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:206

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:165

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

Defined in: components/RenderConfig/RenderConfigComponent.tsx:247

#### Returns

`any`

***

### setCustomPercentileRank()

```ts
setCustomPercentileRank(): void;
```

Defined in: components/RenderConfig/RenderConfigComponent.tsx:182

#### Returns

`void`
