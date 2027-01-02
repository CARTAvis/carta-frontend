> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AnimatorStore

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L18)

## Constructors

### Constructor

```ts
new AnimatorStore(): AnimatorStore;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:291](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L291)

#### Returns

`AnimatorStore`

## Properties

### animationMode

```ts
animationMode: AnimationMode = AnimationMode.CHANNEL;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L34)

***

### frameRate

```ts
frameRate: number = 5;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L28)

***

### isAnimationActive

```ts
isAnimationActive: boolean = false;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L35)

***

### maxFrameRate

```ts
maxFrameRate: number = 15;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L29)

***

### maxStep

```ts
maxStep: number = 50;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L32)

***

### minFrameRate

```ts
minFrameRate: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L30)

***

### minStep

```ts
minStep: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L33)

***

### numericInputType

```ts
numericInputType: NumericInputType = NumericInputType.FrameRate;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L38)

The setting that the animator shows beside the playback buttons: the frame rate or the step.

***

### playMode

```ts
playMode: PlayMode = PlayMode.FORWARD;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L36)

***

### step

```ts
step: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L31)

## Accessors

### frameInterval

#### Get Signature

```ts
get frameInterval(): number;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:297](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L297)

##### Returns

`number`

***

### isFrontendAnimationMode

#### Get Signature

```ts
get isFrontendAnimationMode(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L41)

Whether the current mode is driven by the frontend, stepping through images rather than asking the backend for frames.

##### Returns

`boolean`

***

### isServerAnimationActive

#### Get Signature

```ts
get isServerAnimationActive(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:301](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L301)

##### Returns

`boolean`

***

### shouldStartAnimationDisable

#### Get Signature

```ts
get shouldStartAnimationDisable(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:306](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L306)

Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image.

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): AnimatorStore;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L21)

##### Returns

`AnimatorStore`

## Methods

### animate()

```ts
animate(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:269](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L269)

#### Returns

`void`

***

### resetSettings()

```ts
resetSettings(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L49)

Sets the frame rate, the step, the play mode and the setting beside the buttons back to their defaults.
The animation mode stays as the opened images set it.

#### Returns

`void`

***

### selectFirstAvailableAnimationMode()

```ts
selectFirstAvailableAnimationMode(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L73)

Selects the first available Animator control, following the order shown in the widget.

#### Returns

`boolean`

***

### setAnimationMode()

```ts
setAnimationMode(val): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L56)

#### Parameters

##### val

[`AnimationMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/AnimationMode.md)

#### Returns

`void`

***

### setFrameRate()

```ts
setFrameRate(val): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L98)

Sets the frame rate, as a whole number of frames per second.

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setNumericInputType()

```ts
setNumericInputType(type): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:115](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L115)

#### Parameters

##### type

[`NumericInputType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumericInputType.md)

#### Returns

`void`

***

### setPlayMode()

```ts
setPlayMode(playMode): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L111)

#### Parameters

##### playMode

[`PlayMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PlayMode.md)

#### Returns

`void`

***

### setStep()

```ts
setStep(val): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L105)

Sets the step, as a whole number of channels.

#### Parameters

##### val

`number`

#### Returns

`void`

***

### startAnimation()

```ts
startAnimation(): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:119](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L119)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### stopAnimation()

```ts
stopAnimation(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:221](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AnimatorStore/AnimatorStore.ts#L221)

#### Returns

`void`
