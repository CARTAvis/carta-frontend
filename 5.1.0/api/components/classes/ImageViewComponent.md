> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: ImageViewComponent

Defined in: components/ImageView/ImageViewComponent.tsx:162

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewComponent(props): ImageViewComponent;
```

Defined in: components/ImageView/ImageViewComponent.tsx:199

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)

#### Returns

`ImageViewComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### showRatioIndicator

```ts
showRatioIndicator: boolean = false;
```

Defined in: components/ImageView/ImageViewComponent.tsx:182

## Accessors

### panels

#### Get Signature

```ts
get panels(): any[];
```

Defined in: components/ImageView/ImageViewComponent.tsx:236

##### Returns

`any`\[]

***

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/ImageView/ImageViewComponent.tsx:163

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### onResize()

```ts
onResize(width, height): void;
```

Defined in: components/ImageView/ImageViewComponent.tsx:184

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

Defined in: components/ImageView/ImageViewComponent.tsx:255

#### Returns

`any`

***

### setRatioIndicatorVisible()

```ts
setRatioIndicatorVisible(val): void;
```

Defined in: components/ImageView/ImageViewComponent.tsx:195

#### Parameters

##### val

`boolean`

#### Returns

`void`
