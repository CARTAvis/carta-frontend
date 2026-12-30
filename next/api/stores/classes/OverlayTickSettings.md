> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTickSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L579)

## Constructors

### Constructor

```ts
new OverlayTickSettings(): OverlayTickSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:603](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L603)

#### Returns

`OverlayTickSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:586](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L586)

***

### densityX

```ts
densityX: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:582](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L582)

***

### densityY

```ts
densityY: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L583)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:585](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L585)

***

### hasCustomDensity

```ts
hasCustomDensity: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L584)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:580](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L580)

***

### length

```ts
length: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:588](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L588)

***

### majorLength

```ts
majorLength: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L589)

***

### shouldDrawAll

```ts
shouldDrawAll: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L581)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:587](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L587)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:591](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L591)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:662](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L662)

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayTickConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTickConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:631](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L631)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:627](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L627)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:615](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L615)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:619](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L619)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:623](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L623)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:611](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L611)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:640](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L640)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:644](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L644)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:607](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L607)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:636](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L636)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayTickConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:648](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/stores/OverlayStore/OverlayStore.ts#L648)

#### Returns

[`OverlayTickConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTickConfig.md)
