> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayColorbarSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:997](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L997)

## Constructors

### Constructor

```ts
new OverlayColorbarSettings(): OverlayColorbarSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1033](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1033)

#### Returns

`OverlayColorbarSettings`

## Properties

### borderColor

```ts
borderColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1008](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1008)

***

### borderWidth

```ts
borderWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1006](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1006)

***

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1004](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1004)

***

### hasBorderCustomColor

```ts
hasBorderCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1007)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1003](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1003)

***

### hasLabelCustomColor

```ts
hasLabelCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1028)

***

### hasLabelCustomText

```ts
hasLabelCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1027](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1027)

***

### hasNumberCustomColor

```ts
hasNumberCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1021](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1021)

***

### hasNumberCustomPrecision

```ts
hasNumberCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1019](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1019)

***

### hasTickCustomColor

```ts
hasTickCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1013](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1013)

***

### isBorderVisible

```ts
isBorderVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1005](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1005)

***

### isGradientVisible

```ts
isGradientVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1030](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1030)

***

### isInteractive

```ts
isInteractive: boolean = PreferenceStore.Instance.isColorbarInteractive;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:999](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L999)

***

### isLabelVisible

```ts
isLabelVisible: boolean = PreferenceStore.Instance.isColorbarLabelVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1023](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1023)

***

### isNumberVisible

```ts
isNumberVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1015](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1015)

***

### isTickVisible

```ts
isTickVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1009](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1009)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isColorbarVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:998](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L998)

***

### labelColor

```ts
labelColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1029](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1029)

***

### labelFont

```ts
labelFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1025](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1025)

***

### labelFontSize

```ts
labelFontSize: number = 15;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1026](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1026)

***

### labelRotation

```ts
labelRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1024](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1024)

***

### numberColor

```ts
numberColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1022](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1022)

***

### numberFont

```ts
numberFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1017](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1017)

***

### numberFontSize

```ts
numberFontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1018](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1018)

***

### numberPrecision

```ts
numberPrecision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1020](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1020)

***

### numberRotation

```ts
numberRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1016](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1016)

***

### offset

```ts
offset: number = 5;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1001](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1001)

***

### position

```ts
position: "right" | "top" | "bottom" = PreferenceStore.Instance.colorbarPosition;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1002](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1002)

***

### tickColor

```ts
tickColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1014](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1014)

***

### tickDensity

```ts
tickDensity: number = PreferenceStore.Instance.colorbarTicksDensity;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1010](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1010)

***

### tickLen

```ts
tickLen: number = 6;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1011](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1011)

***

### tickWidth

```ts
tickWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1012](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1012)

***

### width

```ts
width: number = PreferenceStore.Instance.colorbarWidth;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1000)

## Accessors

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1274](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1274)

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1259](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1259)

##### Returns

`number`

***

### rightBorderPos

#### Get Signature

```ts
get rightBorderPos(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1251](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1251)

##### Returns

`number`

***

### stageWidth

#### Get Signature

```ts
get stageWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1282](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1282)

##### Returns

`number`

***

### textGap

#### Get Signature

```ts
get textGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1255](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1255)

##### Returns

`number`

***

### totalWidth

#### Get Signature

```ts
get totalWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1278](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1278)

##### Returns

`number`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1211](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1211)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1077](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1077)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1073](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1073)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1065](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1065)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1069](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1069)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1061](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1061)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1057](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1057)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1165](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1165)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1041](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1041)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1161](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1161)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1157](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1157)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1153](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1153)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1145](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1145)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1149](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1149)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1141](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1141)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1137](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1137)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1133](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1133)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1129](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1129)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1121](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1121)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1113](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1113)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1117](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1117)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1125](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1125)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1109](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1109)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1105](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1105)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1049](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1049)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1053](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1053)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1101](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1101)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1097](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1097)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1085](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1085)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1089](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1089)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1081](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1081)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1093](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1093)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1037](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1037)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1045](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1045)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1169](https://github.com/CARTAvis/carta-frontend/blob/f2f9ed4577d9bc3b460622fc004dcccc387dc143/src/stores/OverlayStore/OverlayStore.ts#L1169)

#### Returns

[`OverlayColorbarConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayColorbarConfig.md)
