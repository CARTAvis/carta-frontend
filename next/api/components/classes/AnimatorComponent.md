> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AnimatorComponent

Defined in: [src/components/Animator/AnimatorComponent.tsx:18](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L18)

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new AnimatorComponent(props): AnimatorComponent;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L38)

#### Parameters

##### props

[`WidgetProps`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetProps.md)

#### Returns

`AnimatorComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 200;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L36)

***

### width

```ts
width: number = 650;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L35)

## Accessors

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:21](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L21)

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### componentWillUnmount()

```ts
componentWillUnmount(): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:81](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L81)

#### Returns

`void`

***

### onAnimationModeChanged()

```ts
onAnimationModeChanged(event): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:114](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L114)

#### Parameters

##### event

`ChangeEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(val): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:64](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L64)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### onFirstClicked()

```ts
onFirstClicked(): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:119](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L119)

#### Returns

`void`

***

### onImageChanged()

```ts
onImageChanged(val): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:100](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L100)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### onLastClicked()

```ts
onLastClicked(): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:146](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L146)

#### Returns

`void`

***

### onNextClicked()

```ts
onNextClicked(): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:175](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L175)

#### Returns

`void`

***

### onPrevClicked()

```ts
onPrevClicked(): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:202](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L202)

#### Returns

`void`

***

### onRangeChanged()

```ts
onRangeChanged(range): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:85](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L85)

#### Parameters

##### range

`NumberRange`

#### Returns

`void`

***

### onResize()

```ts
onResize(width, height): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:53](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L53)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### onStokesChanged()

```ts
onStokesChanged(val): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:95](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L95)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### onTimeSeriesChanged()

```ts
onTimeSeriesChanged(val): void;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:106](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L106)

#### Parameters

##### val

`number`

#### Returns

`void`

***

### render()

```ts
render(): any;
```

Defined in: [src/components/Animator/AnimatorComponent.tsx:243](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/components/Animator/AnimatorComponent.tsx#L243)

#### Returns

`any`
