> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayColorbarSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:995](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L995)

## Constructors

### Constructor

```ts
new OverlayColorbarSettings(): OverlayColorbarSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1031](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1031)

#### Returns

`OverlayColorbarSettings`

## Properties

### borderColor

```ts
borderColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1006](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1006)

***

### borderWidth

```ts
borderWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1004](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1004)

***

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1002](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1002)

***

### hasBorderCustomColor

```ts
hasBorderCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1005](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1005)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1001](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1001)

***

### hasLabelCustomColor

```ts
hasLabelCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1026](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1026)

***

### hasLabelCustomText

```ts
hasLabelCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1025](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1025)

***

### hasNumberCustomColor

```ts
hasNumberCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1019](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1019)

***

### hasNumberCustomPrecision

```ts
hasNumberCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1017](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1017)

***

### hasTickCustomColor

```ts
hasTickCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1011](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1011)

***

### isBorderVisible

```ts
isBorderVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1003](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1003)

***

### isGradientVisible

```ts
isGradientVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1028)

***

### isInteractive

```ts
isInteractive: boolean = PreferenceStore.Instance.isColorbarInteractive;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:997](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L997)

***

### isLabelVisible

```ts
isLabelVisible: boolean = PreferenceStore.Instance.isColorbarLabelVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1021](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1021)

***

### isNumberVisible

```ts
isNumberVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1013](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1013)

***

### isTickVisible

```ts
isTickVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1007)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isColorbarVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:996](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L996)

***

### labelColor

```ts
labelColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1027](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1027)

***

### labelFont

```ts
labelFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1023](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1023)

***

### labelFontSize

```ts
labelFontSize: number = 15;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1024](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1024)

***

### labelRotation

```ts
labelRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1022](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1022)

***

### numberColor

```ts
numberColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1020](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1020)

***

### numberFont

```ts
numberFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1015](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1015)

***

### numberFontSize

```ts
numberFontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1016](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1016)

***

### numberPrecision

```ts
numberPrecision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1018](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1018)

***

### numberRotation

```ts
numberRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1014](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1014)

***

### offset

```ts
offset: number = 5;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:999](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L999)

***

### position

```ts
position: "right" | "top" | "bottom" = PreferenceStore.Instance.colorbarPosition;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1000)

***

### tickColor

```ts
tickColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1012](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1012)

***

### tickDensity

```ts
tickDensity: number = PreferenceStore.Instance.colorbarTicksDensity;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1008](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1008)

***

### tickLen

```ts
tickLen: number = 6;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1009](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1009)

***

### tickWidth

```ts
tickWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1010](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1010)

***

### width

```ts
width: number = PreferenceStore.Instance.colorbarWidth;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:998](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L998)

## Accessors

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1272](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1272)

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1257](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1257)

##### Returns

`number`

***

### rightBorderPos

#### Get Signature

```ts
get rightBorderPos(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1249](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1249)

##### Returns

`number`

***

### stageWidth

#### Get Signature

```ts
get stageWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1280](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1280)

##### Returns

`number`

***

### textGap

#### Get Signature

```ts
get textGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1253](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1253)

##### Returns

`number`

***

### totalWidth

#### Get Signature

```ts
get totalWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1276](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1276)

##### Returns

`number`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1209](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1209)

Applies the saved colorbar settings. When the config leaves out a setting that has a
preference, the setting follows the user's preference. The switch of the custom label text
does not change, because a workspace saves it.

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayColorbarConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayColorbarConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setBorderColor()

```ts
setBorderColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1075](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1075)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setBorderCustomColor()

```ts
setBorderCustomColor(hasBorderCustomColor): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1071](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1071)

#### Parameters

##### hasBorderCustomColor

`boolean`

#### Returns

`void`

***

### setBorderVisible()

```ts
setBorderVisible(isBorderVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1063](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1063)

#### Parameters

##### isBorderVisible

`boolean`

#### Returns

`void`

***

### setBorderWidth()

```ts
setBorderWidth(width): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1067](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1067)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1059](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1059)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1055](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1055)

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setGradientVisible()

```ts
setGradientVisible(isGradientVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1163](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1163)

#### Parameters

##### isGradientVisible

`boolean`

#### Returns

`void`

***

### setInteractive()

```ts
setInteractive(isInteractive): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1039](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1039)

#### Parameters

##### isInteractive

`boolean`

#### Returns

`void`

***

### setLabelColor()

```ts
setLabelColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1159](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1159)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setLabelCustomColor()

```ts
setLabelCustomColor(hasLabelCustomColor): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1155](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1155)

#### Parameters

##### hasLabelCustomColor

`boolean`

#### Returns

`void`

***

### setLabelCustomText()

```ts
setLabelCustomText(hasLabelCustomText): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1151](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1151)

#### Parameters

##### hasLabelCustomText

`boolean`

#### Returns

`void`

***

### setLabelFont()

```ts
setLabelFont(font): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1143](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1143)

#### Parameters

##### font

`number`

#### Returns

`void`

***

### setLabelFontSize()

```ts
setLabelFontSize(fontSize): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1147](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1147)

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setLabelRotation()

```ts
setLabelRotation(rotation): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1139](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1139)

#### Parameters

##### rotation

`number`

#### Returns

`void`

***

### setLabelVisible()

```ts
setLabelVisible(isLabelVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1135](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1135)

#### Parameters

##### isLabelVisible

`boolean`

#### Returns

`void`

***

### setNumberColor()

```ts
setNumberColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1131](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1131)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setNumberCustomColor()

```ts
setNumberCustomColor(hasNumberCustomColor): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1127](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1127)

#### Parameters

##### hasNumberCustomColor

`boolean`

#### Returns

`void`

***

### setNumberCustomPrecision()

```ts
setNumberCustomPrecision(hasNumberCustomPrecision): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1119](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1119)

#### Parameters

##### hasNumberCustomPrecision

`boolean`

#### Returns

`void`

***

### setNumberFont()

```ts
setNumberFont(font): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1111](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1111)

#### Parameters

##### font

`number`

#### Returns

`void`

***

### setNumberFontSize()

```ts
setNumberFontSize(fontSize): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1115](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1115)

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setNumberPrecision()

```ts
setNumberPrecision(precision): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1123](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1123)

#### Parameters

##### precision

`number`

#### Returns

`void`

***

### setNumberRotation()

```ts
setNumberRotation(rotation): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1107](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1107)

#### Parameters

##### rotation

`number`

#### Returns

`void`

***

### setNumberVisible()

```ts
setNumberVisible(isNumberVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1103](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1103)

#### Parameters

##### isNumberVisible

`boolean`

#### Returns

`void`

***

### setOffset()

```ts
setOffset(offset): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1047](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1047)

#### Parameters

##### offset

`number`

#### Returns

`void`

***

### setPosition()

```ts
setPosition(position): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1051](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1051)

#### Parameters

##### position

`"right"` | `"top"` | `"bottom"`

#### Returns

`void`

***

### setTickColor()

```ts
setTickColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1099](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1099)

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setTickCustomColor()

```ts
setTickCustomColor(hasTickCustomColor): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1095](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1095)

#### Parameters

##### hasTickCustomColor

`boolean`

#### Returns

`void`

***

### setTickDensity()

```ts
setTickDensity(density): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1083](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1083)

#### Parameters

##### density

`number`

#### Returns

`void`

***

### setTickLen()

```ts
setTickLen(len): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1087](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1087)

#### Parameters

##### len

`number`

#### Returns

`void`

***

### setTickVisible()

```ts
setTickVisible(isTickVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1079](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1079)

#### Parameters

##### isTickVisible

`boolean`

#### Returns

`void`

***

### setTickWidth()

```ts
setTickWidth(width): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1091](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1091)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1035](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1035)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1043](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1043)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayColorbarConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1167](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/OverlayStore/OverlayStore.ts#L1167)

#### Returns

[`OverlayColorbarConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayColorbarConfig.md)
