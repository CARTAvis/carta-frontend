> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGridSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L465)

## Constructors

### Constructor

```ts
new OverlayGridSettings(): OverlayGridSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:484](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L484)

#### Returns

`OverlayGridSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L468)

***

### gapX

```ts
gapX: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:471](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L471)

***

### gapY

```ts
gapY: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:472](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L472)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L467)

***

### hasCustomGap

```ts
hasCustomGap: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:470](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L470)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstGridVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:466](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L466)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L469)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:474](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L474)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:506](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L506)

Applies the saved grid settings. When the config leaves out the visibility, it follows the user's preference.

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayGridConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGridConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:496](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L496)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:492](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L492)

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomGap()

```ts
setCustomGap(hasCustomGap?): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:520](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L520)

#### Parameters

##### hasCustomGap?

`boolean` = `true`

#### Returns

`void`

***

### setGapX()

```ts
setGapX(gap): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:524](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L524)

#### Parameters

##### gap

`number`

#### Returns

`void`

***

### setGapY()

```ts
setGapY(gap): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L528)

#### Parameters

##### gap

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:488](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L488)

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:516](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L516)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayGridConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:501](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/OverlayStore/OverlayStore.ts#L501)

#### Returns

[`OverlayGridConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGridConfig.md)
