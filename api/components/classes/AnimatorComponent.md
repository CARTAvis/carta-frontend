> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: AnimatorComponent

Defined in: components/Animator/AnimatorComponent.tsx:14

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new AnimatorComponent(props): AnimatorComponent;
```

Defined in: components/Animator/AnimatorComponent.tsx:33

#### Parameters

##### props

`any`

#### Returns

`AnimatorComponent`

#### Overrides

`React.Component<WidgetProps>.constructor`

## Properties

### height

```ts
height: number = 200;
```

Defined in: components/Animator/AnimatorComponent.tsx:30

***

### numericInputType

```ts
numericInputType: NumericInputType = NumericInputType.FrameRate;
```

Defined in: components/Animator/AnimatorComponent.tsx:31

***

### width

```ts
width: number = 650;
```

Defined in: components/Animator/AnimatorComponent.tsx:29

## Accessors

### WidgetConfig

#### Get Signature

```ts
get static WidgetConfig(): DefaultWidgetConfig;
```

Defined in: components/Animator/AnimatorComponent.tsx:15

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

## Methods

### onAnimationModeChanged()

```ts
onAnimationModeChanged(event): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:88

#### Parameters

##### event

`FormEvent`\<`HTMLInputElement`>

#### Returns

`void`

***

### onChannelChanged()

```ts
onChannelChanged(val): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:47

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

Defined in: components/Animator/AnimatorComponent.tsx:93

#### Returns

`void`

***

### onImageChanged()

```ts
onImageChanged(val): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:76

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

Defined in: components/Animator/AnimatorComponent.tsx:116

#### Returns

`void`

***

### onNextClicked()

```ts
onNextClicked(): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:141

#### Returns

`void`

***

### onNumericInputTypeChange()

```ts
onNumericInputTypeChange(type): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:43

#### Parameters

##### type

[`NumericInputType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumericInputType.md)

#### Returns

`void`

***

### onPrevClicked()

```ts
onPrevClicked(): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:164

#### Returns

`void`

***

### onRangeChanged()

```ts
onRangeChanged(range): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:61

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

Defined in: components/Animator/AnimatorComponent.tsx:38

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

Defined in: components/Animator/AnimatorComponent.tsx:71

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

Defined in: components/Animator/AnimatorComponent.tsx:201

#### Returns

`any`
