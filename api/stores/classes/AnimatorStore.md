> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: AnimatorStore

Defined in: stores/AnimatorStore/AnimatorStore.ts:10

## Constructors

### Constructor

```ts
new AnimatorStore(): AnimatorStore;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:188

#### Returns

`AnimatorStore`

## Properties

### animationMode

```ts
animationMode: AnimationMode = AnimationMode.CHANNEL;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:26

***

### frameRate

```ts
frameRate: number = 5;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:20

***

### isAnimationActive

```ts
isAnimationActive: boolean = false;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:27

***

### maxFrameRate

```ts
maxFrameRate: number = 15;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:21

***

### maxStep

```ts
maxStep: number = 50;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:24

***

### minFrameRate

```ts
minFrameRate: number = 1;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:22

***

### minStep

```ts
minStep: number = 1;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:25

***

### playMode

```ts
playMode: PlayMode = PlayMode.FORWARD;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:28

***

### step

```ts
step: number = 1;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:23

## Accessors

### frameInterval

#### Get Signature

```ts
get frameInterval(): number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:194

##### Returns

`number`

***

### isServerAnimationActive

#### Get Signature

```ts
get isServerAnimationActive(): boolean;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:198

##### Returns

`boolean`

***

### shouldStartAnimationDisable

#### Get Signature

```ts
get shouldStartAnimationDisable(): boolean;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:203

Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image.

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): AnimatorStore;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:13

##### Returns

`AnimatorStore`

## Methods

### animate()

```ts
animate(): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:179

#### Returns

`void`

***

### setAnimationMode()

```ts
setAnimationMode(val): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:30

#### Parameters

##### val

[`AnimationMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/AnimationMode.md)

#### Returns

`void`

***

### setFrameRate()

```ts
setFrameRate(val): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:38

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setStep()

```ts
setStep(val): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:42

#### Parameters

##### val

`number`

#### Returns

`void`

***

### startAnimation()

```ts
startAnimation(): Generator<Promise<IStartAnimationAck>, void, unknown>;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:46

#### Returns

`Generator`\<`Promise`\<`IStartAnimationAck`>, `void`, `unknown`>

***

### stopAnimation()

```ts
stopAnimation(): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:134

#### Returns

`void`
