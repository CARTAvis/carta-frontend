> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageViewComponent

Defined in: [src/components/ImageView/ImageViewComponent.tsx:201](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L201)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new ImageViewComponent(props): ImageViewComponent;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:256](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L256)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:222](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L222)

## Accessors

### panels

#### Get Signature

```ts
get panels(): any[];
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:304](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L304)

##### Returns

`any`\[]

***

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:202](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L202)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:293](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L293)

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:224](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L224)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:323](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L323)

#### Returns

`any`

***

### setRatioIndicatorVisible()

```ts
setRatioIndicatorVisible(isVisible): void;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:252](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/components/ImageView/ImageViewComponent.tsx#L252)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`
