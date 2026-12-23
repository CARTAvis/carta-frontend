> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayNumberSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:722](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L722)

## Constructors

### Constructor

```ts
new OverlayNumberSettings(): OverlayNumberSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L741)

#### Returns

`OverlayNumberSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:727](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L727)

***

### defaultFormatX

```ts
defaultFormatX: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:737](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L737)

***

### defaultFormatY

```ts
defaultFormatY: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:738](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L738)

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:724](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L724)

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L725)

***

### formatX

```ts
formatX: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L729)

***

### formatY

```ts
formatY: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:730](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L730)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:726](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L726)

***

### hasCustomFormat

```ts
hasCustomFormat: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L728)

***

### hasCustomPrecision

```ts
hasCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:731](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L731)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:739](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L739)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:723](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L723)

***

### precision

```ts
precision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:732](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L732)

## Accessors

### formatStringX

#### Get Signature

```ts
get formatStringX(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:759](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L759)

##### Returns

`string` | `undefined`

***

### formatStringY

#### Get Signature

```ts
get formatStringY(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:768](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L768)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:745](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L745)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:752](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L752)

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L806)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:795](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L795)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:883](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L883)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:777](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L777)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:786](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L786)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:826](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L826)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:822](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L822)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:831](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L831)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:851](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L851)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:843](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L843)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:847](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L847)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:814](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L814)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:818](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L818)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:835](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L835)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:839](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L839)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:855](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L855)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:859](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L859)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:810](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L810)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:863](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/OverlayStore/OverlayStore.ts#L863)

#### Returns

[`OverlayNumberConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayNumberConfig.md)
