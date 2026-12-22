> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: AnimatorStore

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L17)

## Constructors

### Constructor

```ts
new AnimatorStore(): AnimatorStore;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L274)

#### Returns

`AnimatorStore`

## Properties

### animationMode

```ts
animationMode: AnimationMode = AnimationMode.CHANNEL;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:33](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L33)

***

### frameRate

```ts
frameRate: number = 5;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:27](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L27)

***

### isAnimationActive

```ts
isAnimationActive: boolean = false;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L34)

***

### maxFrameRate

```ts
maxFrameRate: number = 15;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L28)

***

### maxStep

```ts
maxStep: number = 50;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:31](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L31)

***

### minFrameRate

```ts
minFrameRate: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:29](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L29)

***

### minStep

```ts
minStep: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L32)

***

### numericInputType

```ts
numericInputType: NumericInputType = NumericInputType.FrameRate;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L37)

The setting that the animator shows beside the playback buttons: the frame rate or the step.

***

### playMode

```ts
playMode: PlayMode = PlayMode.FORWARD;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:35](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L35)

***

### step

```ts
step: number = 1;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L30)

## Accessors

### frameInterval

#### Get Signature

```ts
get frameInterval(): number;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L280)

##### Returns

`number`

***

### isFrontendAnimationMode

#### Get Signature

```ts
get isFrontendAnimationMode(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L40)

Whether the current mode is driven by the frontend, stepping through images rather than asking the backend for frames.

##### Returns

`boolean`

***

### isServerAnimationActive

#### Get Signature

```ts
get isServerAnimationActive(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:284](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L284)

##### Returns

`boolean`

***

### shouldStartAnimationDisable

#### Get Signature

```ts
get shouldStartAnimationDisable(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:289](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L289)

Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image.

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): AnimatorStore;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L20)

##### Returns

`AnimatorStore`

## Methods

### animate()

```ts
animate(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:253](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L253)

#### Returns

`void`

***

### resetSettings()

```ts
resetSettings(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:48](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L48)

Sets the frame rate, the step, the play mode and the setting beside the buttons back to their defaults.
The animation mode stays as the opened images set it.

#### Returns

`void`

***

### selectFirstAvailableAnimationMode()

```ts
selectFirstAvailableAnimationMode(): boolean;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L72)

Selects the first available Animator control, following the order shown in the widget.

#### Returns

`boolean`

***

### setAnimationMode()

```ts
setAnimationMode(val): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L55)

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

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:97](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L97)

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

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:114](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L114)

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

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L110)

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

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:104](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L104)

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

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L118)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### stopAnimation()

```ts
stopAnimation(): void;
```

Defined in: [src/stores/AnimatorStore/AnimatorStore.ts:207](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/AnimatorStore/AnimatorStore.ts#L207)

#### Returns

`void`
