> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: AnimatorComponent

Defined in: components/Animator/AnimatorComponent.tsx:18

## Extends

- `unknown`\<[`WidgetProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetProps.md)>

## Constructors

### Constructor

```ts
new AnimatorComponent(props): AnimatorComponent;
```

Defined in: components/Animator/AnimatorComponent.tsx:37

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
height: number;
```

Defined in: components/Animator/AnimatorComponent.tsx:34

***

### numericInputType

```ts
numericInputType: NumericInputType;
```

Defined in: components/Animator/AnimatorComponent.tsx:35

***

### width

```ts
width: number;
```

Defined in: components/Animator/AnimatorComponent.tsx:33

## Accessors

### WIDGET_CONFIG

#### Get Signature

```ts
get static WIDGET_CONFIG(): DefaultWidgetConfig;
```

Defined in: components/Animator/AnimatorComponent.tsx:19

##### Returns

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/DefaultWidgetConfig.md)

## Methods

### onAnimationModeChanged()

```ts
onAnimationModeChanged(event): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:91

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

Defined in: components/Animator/AnimatorComponent.tsx:52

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

Defined in: components/Animator/AnimatorComponent.tsx:96

#### Returns

`void`

***

### onImageChanged()

```ts
onImageChanged(val): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:79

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

Defined in: components/Animator/AnimatorComponent.tsx:119

#### Returns

`void`

***

### onNextClicked()

```ts
onNextClicked(): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:142

#### Returns

`void`

***

### onNumericInputTypeChange()

```ts
onNumericInputTypeChange(type): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:48

#### Parameters

##### type

`NumericInputType`

#### Returns

`void`

***

### onPrevClicked()

```ts
onPrevClicked(): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:165

#### Returns

`void`

***

### onRangeChanged()

```ts
onRangeChanged(range): void;
```

Defined in: components/Animator/AnimatorComponent.tsx:65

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

Defined in: components/Animator/AnimatorComponent.tsx:43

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

Defined in: components/Animator/AnimatorComponent.tsx:74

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

Defined in: components/Animator/AnimatorComponent.tsx:202

#### Returns

`any`
