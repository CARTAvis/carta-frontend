> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTitleSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:399](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L399)

## Constructors

### Constructor

```ts
new OverlayTitleSettings(): OverlayTitleSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L416)

#### Returns

`OverlayTitleSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L404)

***

### font

```ts
font: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L401)

***

### fontSize

```ts
fontSize: number = 18;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L402)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L403)

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L405)

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L400)

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L420)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L407)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:453](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L453)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:440](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L440)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:436](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L436)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:445](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L445)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:428](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L428)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:432](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L432)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L424)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:449](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L449)

#### Returns

[`OverlayTitleConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTitleConfig.md)
