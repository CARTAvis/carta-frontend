> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayColorbarSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:998](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L998)

## Constructors

### Constructor

```ts
new OverlayColorbarSettings(): OverlayColorbarSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1034](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1034)

#### Returns

`OverlayColorbarSettings`

## Properties

### borderColor

```ts
borderColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1009](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1009)

***

### borderWidth

```ts
borderWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1007](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1007)

***

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1005](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1005)

***

### hasBorderCustomColor

```ts
hasBorderCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1008](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1008)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1004](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1004)

***

### hasLabelCustomColor

```ts
hasLabelCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1029](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1029)

***

### hasLabelCustomText

```ts
hasLabelCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1028](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1028)

***

### hasNumberCustomColor

```ts
hasNumberCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1022](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1022)

***

### hasNumberCustomPrecision

```ts
hasNumberCustomPrecision: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1020](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1020)

***

### hasTickCustomColor

```ts
hasTickCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1014](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1014)

***

### isBorderVisible

```ts
isBorderVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1006](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1006)

***

### isGradientVisible

```ts
isGradientVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1031](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1031)

***

### isInteractive

```ts
isInteractive: boolean = PreferenceStore.Instance.isColorbarInteractive;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1000)

***

### isLabelVisible

```ts
isLabelVisible: boolean = PreferenceStore.Instance.isColorbarLabelVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1024](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1024)

***

### isNumberVisible

```ts
isNumberVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1016](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1016)

***

### isTickVisible

```ts
isTickVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1010](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1010)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isColorbarVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:999](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L999)

***

### labelColor

```ts
labelColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1030](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1030)

***

### labelFont

```ts
labelFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1026](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1026)

***

### labelFontSize

```ts
labelFontSize: number = 15;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1027](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1027)

***

### labelRotation

```ts
labelRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1025](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1025)

***

### numberColor

```ts
numberColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1023](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1023)

***

### numberFont

```ts
numberFont: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1018](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1018)

***

### numberFontSize

```ts
numberFontSize: number = 12;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1019](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1019)

***

### numberPrecision

```ts
numberPrecision: number = 3;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1021](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1021)

***

### numberRotation

```ts
numberRotation: number = -90;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1017](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1017)

***

### offset

```ts
offset: number = 5;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1002](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1002)

***

### position

```ts
position: "right" | "top" | "bottom" = PreferenceStore.Instance.colorbarPosition;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1003](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1003)

***

### tickColor

```ts
tickColor: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1015](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1015)

***

### tickDensity

```ts
tickDensity: number = PreferenceStore.Instance.colorbarTicksDensity;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1011](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1011)

***

### tickLen

```ts
tickLen: number = 6;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1012](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1012)

***

### tickWidth

```ts
tickWidth: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1013](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1013)

***

### width

```ts
width: number = PreferenceStore.Instance.colorbarWidth;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1001](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1001)

## Accessors

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1275](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1275)

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1260](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1260)

##### Returns

`number`

***

### rightBorderPos

#### Get Signature

```ts
get rightBorderPos(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1252](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1252)

##### Returns

`number`

***

### stageWidth

#### Get Signature

```ts
get stageWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1283](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1283)

##### Returns

`number`

***

### textGap

#### Get Signature

```ts
get textGap(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1256](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1256)

##### Returns

`number`

***

### totalWidth

#### Get Signature

```ts
get totalWidth(): number;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1279](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1279)

##### Returns

`number`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1212](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1212)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1078](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1078)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1074](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1074)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1066](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1066)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1070](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1070)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1062](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1062)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1058](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1058)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1166](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1166)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1042](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1042)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1162](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1162)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1158](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1158)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1154](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1154)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1146](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1146)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1150](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1150)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1142](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1142)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1138](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1138)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1134](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1134)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1130](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1130)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1122](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1122)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1114](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1114)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1118](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1118)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1126](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1126)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1110](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1110)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1106](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1106)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1050](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1050)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1054](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1054)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1102](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1102)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1098](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1098)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1086](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1086)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1090](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1090)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1082](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1082)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1094](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1094)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1038](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1038)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1046](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1046)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:1170](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/OverlayStore/OverlayStore.ts#L1170)

#### Returns

[`OverlayColorbarConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayColorbarConfig.md)
