> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTickSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:580](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L580)

## Constructors

### Constructor

```ts
new OverlayTickSettings(): OverlayTickSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:604](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L604)

#### Returns

`OverlayTickSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:587](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L587)

***

### densityX

```ts
densityX: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L583)

***

### densityY

```ts
densityY: number = 4;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:584](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L584)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:586](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L586)

***

### hasCustomDensity

```ts
hasCustomDensity: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:585](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L585)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:581](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L581)

***

### length

```ts
length: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:589](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L589)

***

### majorLength

```ts
majorLength: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:590](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L590)

***

### shouldDrawAll

```ts
shouldDrawAll: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:582](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L582)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:588](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L588)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:592](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L592)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:663](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L663)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:632](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L632)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:628](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L628)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:616](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L616)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:620](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L620)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:624](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L624)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:612](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L612)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:641](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L641)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:645](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L645)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:608](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L608)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:637](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L637)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:649](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L649)

#### Returns

[`OverlayTickConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTickConfig.md)
