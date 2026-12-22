> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayGridSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:462](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L462)

## Constructors

### Constructor

```ts
new OverlayGridSettings(): OverlayGridSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:481](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L481)

#### Returns

`OverlayGridSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L465)

***

### gapX

```ts
gapX: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:468](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L468)

***

### gapY

```ts
gapY: number = 0.2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:469](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L469)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:464](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L464)

***

### hasCustomGap

```ts
hasCustomGap: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L467)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstGridVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:463](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L463)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:466](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L466)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:471](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L471)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:503](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L503)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:493](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L493)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:489](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L489)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:517](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L517)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:521](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L521)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:525](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L525)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:485](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L485)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:513](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L513)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:498](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/OverlayStore/OverlayStore.ts#L498)

#### Returns

[`OverlayGridConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayGridConfig.md)
