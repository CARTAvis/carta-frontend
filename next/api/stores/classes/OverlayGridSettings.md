> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGridSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:464](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L464)

## Constructors

### Constructor

```ts
new OverlayGridSettings(): OverlayGridSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:483](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L483)

#### Returns

`OverlayGridSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L467)

***

### gapX

```ts
gapX: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:470](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L470)

***

### gapY

```ts
gapY: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:471](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L471)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:466](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L466)

***

### hasCustomGap

```ts
hasCustomGap: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L469)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstGridVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L465)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L468)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:473](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L473)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:505](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L505)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:495](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L495)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:491](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L491)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:519](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L519)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:523](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L523)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:527](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L527)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:487](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L487)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:515](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L515)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:500](https://github.com/CARTAvis/carta-frontend/blob/00bf2baf52255fa301a4eb5c23602b365e3712b7/src/stores/OverlayStore/OverlayStore.ts#L500)

#### Returns

[`OverlayGridConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGridConfig.md)
