> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTitleSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L402)

## Constructors

### Constructor

```ts
new OverlayTitleSettings(): OverlayTitleSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:419](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L419)

#### Returns

`OverlayTitleSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L407)

***

### font

```ts
font: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L404)

***

### fontSize

```ts
fontSize: number = 18;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L405)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:406](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L406)

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:408](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L408)

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L403)

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:423](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L423)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:410](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L410)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:456](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L456)

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayTitleConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTitleConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:443](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L443)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:439](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L439)

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomText()

```ts
setCustomText(hasCustomTitle): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L448)

#### Parameters

##### hasCustomTitle

`boolean`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:431](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L431)

#### Parameters

##### font

`number`

#### Returns

`void`

***

### setFontSize()

```ts
setFontSize(fontSize): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:435](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L435)

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:427](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L427)

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayTitleConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/OverlayStore/OverlayStore.ts#L452)

#### Returns

[`OverlayTitleConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTitleConfig.md)
