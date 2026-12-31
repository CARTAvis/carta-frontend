> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayNumberSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L725)

## Constructors

### Constructor

```ts
new OverlayNumberSettings(): OverlayNumberSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:744](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L744)

#### Returns

`OverlayNumberSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:730](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L730)

***

### defaultFormatX

```ts
defaultFormatX: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:740](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L740)

***

### defaultFormatY

```ts
defaultFormatY: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L741)

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:727](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L727)

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L728)

***

### formatX

```ts
formatX: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:732](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L732)

***

### formatY

```ts
formatY: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:733](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L733)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L729)

***

### hasCustomFormat

```ts
hasCustomFormat: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:731](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L731)

***

### hasCustomPrecision

```ts
hasCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:734](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L734)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:742](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L742)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:726](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L726)

***

### precision

```ts
precision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:735](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L735)

## Accessors

### formatStringX

#### Get Signature

```ts
get formatStringX(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:762](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L762)

##### Returns

`string` | `undefined`

***

### formatStringY

#### Get Signature

```ts
get formatStringY(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:771](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L771)

##### Returns

`string` | `undefined`

***

### formatTypeX

#### Get Signature

```ts
get formatTypeX(): 
  | NumberFormatType
  | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:748](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L748)

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### formatTypeY

#### Get Signature

```ts
get formatTypeY(): 
  | NumberFormatType
  | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:755](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L755)

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L809)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:798](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L798)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:886](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L886)

Applies the saved number settings. When the format is not custom, the caller then sets the
format from the coordinate system. See [OverlaySettings.applyConfig](https://cartavis.org/carta-frontend/next/api/stores/classes/OverlaySettings.md#applyconfig).

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayNumberConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayNumberConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### cursorFormatStringX()

```ts
cursorFormatStringX(precision): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:780](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L780)

#### Parameters

##### precision

`number`

#### Returns

`string` | `undefined`

***

### cursorFormatStringY()

```ts
cursorFormatStringY(precision): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:789](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L789)

#### Parameters

##### precision

`number`

#### Returns

`string` | `undefined`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:829](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L829)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:825](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L825)

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomFormat()

```ts
setCustomFormat(hasCustomFormat): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L834)

#### Parameters

##### hasCustomFormat

`boolean`

#### Returns

`void`

***

### setCustomPrecision()

```ts
setCustomPrecision(hasCustomPrecision): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:854](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L854)

#### Parameters

##### hasCustomPrecision

`boolean`

#### Returns

`void`

***

### setDefaultFormatX()

```ts
setDefaultFormatX(format): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:846](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L846)

#### Parameters

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

#### Returns

`void`

***

### setDefaultFormatY()

```ts
setDefaultFormatY(format): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:850](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L850)

#### Parameters

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:817](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L817)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:821](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L821)

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setFormatX()

```ts
setFormatX(format): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:838](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L838)

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setFormatY()

```ts
setFormatY(format): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:842](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L842)

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setPrecision()

```ts
setPrecision(precision): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:858](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L858)

#### Parameters

##### precision

`number`

#### Returns

`void`

***

### setValidWcs()

```ts
setValidWcs(isValidWcs): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:862](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L862)

#### Parameters

##### isValidWcs

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:813](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L813)

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayNumberConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:866](https://github.com/CARTAvis/carta-frontend/blob/9d6642ea701b70a60779e1b5256c6d2321ab03b2/src/stores/OverlayStore/OverlayStore.ts#L866)

#### Returns

[`OverlayNumberConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayNumberConfig.md)
