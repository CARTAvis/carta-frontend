> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBorderSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:533](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L533)

## Constructors

### Constructor

```ts
new OverlayBorderSettings(): OverlayBorderSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:547](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L547)

#### Returns

`OverlayBorderSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L536)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:535](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L535)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L534)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:537](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L537)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:539](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L539)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:572](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L572)

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayBorderConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayBorderConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:559](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L559)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:555](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L555)

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:551](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L551)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:564](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L564)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayBorderConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:568](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L568)

#### Returns

[`OverlayBorderConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayBorderConfig.md)
