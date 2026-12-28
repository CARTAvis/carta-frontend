> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayTitleSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:401](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L401)

## Constructors

### Constructor

```ts
new OverlayTitleSettings(): OverlayTitleSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L418)

#### Returns

`OverlayTitleSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:406](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L406)

***

### font

```ts
font: number = 2;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:403](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L403)

***

### fontSize

```ts
fontSize: number = 18;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:404](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L404)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:405](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L405)

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L407)

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L402)

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L422)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:409](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L409)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L455)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:442](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L442)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:438](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L438)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:447](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L447)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L430)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:434](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L434)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L426)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:451](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L451)

#### Returns

[`OverlayTitleConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayTitleConfig.md)
