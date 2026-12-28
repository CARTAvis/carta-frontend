> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewComponent

Defined in: [src/components/ImageView/ImageViewComponent.tsx:200](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L200)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewComponent(props): ImageViewComponent;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:232](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L232)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:220](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L220)

## Accessors

### panels

#### Get Signature

```ts
get panels(): any[];
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:274](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L274)

##### Returns

`any`\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:201](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L201)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:267](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L267)

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:222](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L222)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:292](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L292)

#### Returns

`any`

***

### setRatioIndicatorVisible()

```ts
setRatioIndicatorVisible(isVisible): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:228](https://github.com/CARTAvis/carta-frontend/blob/3cae583482a582777ccbc3c74aec4c289d5ba650/src/components/ImageView/ImageViewComponent.tsx#L228)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`
