> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayTickSettings

Defined in: stores/OverlayStore/OverlayStore.ts:276

## Constructors

### Constructor

```ts
new OverlayTickSettings(): OverlayTickSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:300

#### Returns

`OverlayTickSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:283

***

### densityX

```ts
densityX: number = 4;
```

Defined in: stores/OverlayStore/OverlayStore.ts:279

***

### densityY

```ts
densityY: number = 4;
```

Defined in: stores/OverlayStore/OverlayStore.ts:280

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:282

***

### hasCustomDensity

```ts
hasCustomDensity: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:281

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:277

***

### length

```ts
length: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:285

***

### majorLength

```ts
majorLength: number = 2;
```

Defined in: stores/OverlayStore/OverlayStore.ts:286

***

### shouldDrawAll

```ts
shouldDrawAll: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:278

***

### width

```ts
width: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:284

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:288

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:328

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setCustomColor()

```ts
setCustomColor(hasCustomColor): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:324

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomDensity()

```ts
setCustomDensity(hasCustomDensity?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:312

#### Parameters

##### hasCustomDensity?

`boolean` = `true`

#### Returns

`void`

***

### setDensityX()

```ts
setDensityX(density): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:316

#### Parameters

##### density

`number`

#### Returns

`void`

***

### setDensityY()

```ts
setDensityY(density): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:320

#### Parameters

##### density

`number`

#### Returns

`void`

***

### setDrawAll()

```ts
setDrawAll(shouldDrawAll?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:308

#### Parameters

##### shouldDrawAll?

`boolean` = `true`

#### Returns

`void`

***

### setLength()

```ts
setLength(length): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:337

#### Parameters

##### length

`number`

#### Returns

`void`

***

### setMajorLength()

```ts
setMajorLength(length): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:341

#### Parameters

##### length

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:304

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:333

#### Parameters

##### width

`number`

#### Returns

`void`
