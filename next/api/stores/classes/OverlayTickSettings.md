> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTickSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:577](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L577)

## Constructors

### Constructor

```ts
new OverlayTickSettings(): OverlayTickSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:601](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L601)

#### Returns

`OverlayTickSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L584)

***

### densityX

```ts
densityX: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:580](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L580)

***

### densityY

```ts
densityY: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L581)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L583)

***

### hasCustomDensity

```ts
hasCustomDensity: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:582](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L582)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:578](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L578)

***

### length

```ts
length: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:586](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L586)

***

### majorLength

```ts
majorLength: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:587](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L587)

***

### shouldDrawAll

```ts
shouldDrawAll: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:579](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L579)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:585](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L585)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L589)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:660](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L660)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:629](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L629)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:625](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L625)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:613](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L613)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:617](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L617)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:621](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L621)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:609](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L609)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:638](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L638)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:642](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L642)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:605](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L605)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:634](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L634)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:646](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L646)

#### Returns

[`OverlayTickConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTickConfig.md)
