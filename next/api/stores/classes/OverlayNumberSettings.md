> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayNumberSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:724](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L724)

## Constructors

### Constructor

```ts
new OverlayNumberSettings(): OverlayNumberSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:743](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L743)

#### Returns

`OverlayNumberSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L729)

***

### defaultFormatX

```ts
defaultFormatX: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:739](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L739)

***

### defaultFormatY

```ts
defaultFormatY: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:740](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L740)

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:726](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L726)

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:727](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L727)

***

### formatX

```ts
formatX: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:731](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L731)

***

### formatY

```ts
formatY: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:732](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L732)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:728](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L728)

***

### hasCustomFormat

```ts
hasCustomFormat: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:730](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L730)

***

### hasCustomPrecision

```ts
hasCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:733](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L733)

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:741](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L741)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:725](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L725)

***

### precision

```ts
precision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:734](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L734)

## Accessors

### formatStringX

#### Get Signature

```ts
get formatStringX(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:761](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L761)

##### Returns

`string` | `undefined`

***

### formatStringY

#### Get Signature

```ts
get formatStringY(): string | undefined;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:770](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L770)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:747](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L747)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:754](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L754)

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:808](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L808)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:797](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L797)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:885](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L885)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:779](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L779)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:788](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L788)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:828](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L828)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:824](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L824)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:833](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L833)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:853](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L853)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:845](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L845)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:849](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L849)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:816](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L816)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:820](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L820)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:837](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L837)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:841](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L841)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:857](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L857)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:861](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L861)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:812](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L812)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:865](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/stores/OverlayStore/OverlayStore.ts#L865)

#### Returns

[`OverlayNumberConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayNumberConfig.md)
