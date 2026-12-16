> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: AnimatorStore

Defined in: stores/AnimatorStore/AnimatorStore.ts:22

## Constructors

### Constructor

```ts
new AnimatorStore(): AnimatorStore;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:185

#### Returns

`AnimatorStore`

## Properties

### animationActive

```ts
animationActive: boolean;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:39

***

### animationMode

```ts
animationMode: AnimationMode;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:38

***

### frameRate

```ts
frameRate: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:32

***

### maxFrameRate

```ts
maxFrameRate: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:33

***

### maxStep

```ts
maxStep: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:36

***

### minFrameRate

```ts
minFrameRate: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:34

***

### minStep

```ts
minStep: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:37

***

### playMode

```ts
playMode: PlayMode;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:40

***

### step

```ts
step: number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:35

## Accessors

### frameInterval

#### Get Signature

```ts
get frameInterval(): number;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:199

##### Returns

`number`

***

### serverAnimationActive

#### Get Signature

```ts
get serverAnimationActive(): boolean;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:203

##### Returns

`boolean`

***

### startAnimationDisabled

#### Get Signature

```ts
get startAnimationDisabled(): boolean;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:208

Whether the animation feature should be disabled. It is disabled when no image is loaded or only one animation step is available, e.g., animating channels of a 2D image.

##### Returns

`boolean`

***

### Instance

#### Get Signature

```ts
get static Instance(): AnimatorStore;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:25

##### Returns

`AnimatorStore`

## Methods

### animate()

```ts
animate(): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:176

#### Returns

`void`

***

### setAnimationMode()

```ts
setAnimationMode(val): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:42

#### Parameters

##### val

[`AnimationMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/AnimationMode.md)

#### Returns

`void`

***

### setFrameRate()

```ts
setFrameRate(val): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:50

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

Defined in: stores/AnimatorStore/AnimatorStore.ts:54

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

Defined in: stores/AnimatorStore/AnimatorStore.ts:58

#### Returns

`Generator`\<`Promise`\<`IStartAnimationAck`>, `void`, `unknown`>

***

### stopAnimation()

```ts
stopAnimation(): void;
```

Defined in: stores/AnimatorStore/AnimatorStore.ts:136

#### Returns

`void`
