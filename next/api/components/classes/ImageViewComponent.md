> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewComponent

Defined in: [src/components/ImageView/ImageViewComponent.tsx:200](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L200)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewComponent(props): ImageViewComponent;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:238](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L238)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`ImageViewComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### shouldShowRatioIndicator

```ts
shouldShowRatioIndicator: boolean = false;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:221](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L221)

## Accessors

### panels

#### Get Signature

```ts
get panels(): any[];
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:286](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L286)

##### Returns

`any`\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:201](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L201)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:275](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L275)

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:223](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L223)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:305](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L305)

#### Returns

`any`

***

### setRatioIndicatorVisible()

```ts
setRatioIndicatorVisible(isVisible): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:234](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/ImageView/ImageViewComponent.tsx#L234)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`
