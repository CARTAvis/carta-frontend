> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: ImageViewComponent

Defined in: components/ImageView/ImageViewComponent.tsx:197

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewComponent(props): ImageViewComponent;
```

Defined in: components/ImageView/ImageViewComponent.tsx:235

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)

#### Returns

`ImageViewComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### shouldShowRatioIndicator

```ts
shouldShowRatioIndicator: boolean = false;
```

Defined in: components/ImageView/ImageViewComponent.tsx:218

## Accessors

### panels

#### Get Signature

```ts
get panels(): any[];
```

Defined in: components/ImageView/ImageViewComponent.tsx:283

##### Returns

`any`\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/ImageView/ImageViewComponent.tsx:198

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: components/ImageView/ImageViewComponent.tsx:272

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: components/ImageView/ImageViewComponent.tsx:220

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

Defined in: components/ImageView/ImageViewComponent.tsx:302

#### Returns

`any`

***

### setRatioIndicatorVisible()

```ts
setRatioIndicatorVisible(isVisible): void;
```

Defined in: components/ImageView/ImageViewComponent.tsx:231

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`
