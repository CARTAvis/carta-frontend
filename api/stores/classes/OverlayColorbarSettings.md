> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayColorbarSettings

Defined in: stores/OverlayStore/OverlayStore.ts:609

## Constructors

### Constructor

```ts
new OverlayColorbarSettings(): OverlayColorbarSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:645

#### Returns

`OverlayColorbarSettings`

## Properties

### borderColor

```ts
borderColor: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:620

***

### borderWidth

```ts
borderWidth: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:618

***

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:616

***

### hasBorderCustomColor

```ts
hasBorderCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:619

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:615

***

### hasLabelCustomColor

```ts
hasLabelCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:640

***

### hasLabelCustomText

```ts
hasLabelCustomText: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:639

***

### hasNumberCustomColor

```ts
hasNumberCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:633

***

### hasNumberCustomPrecision

```ts
hasNumberCustomPrecision: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:631

***

### hasTickCustomColor

```ts
hasTickCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:625

***

### isBorderVisible

```ts
isBorderVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:617

***

### isGradientVisible

```ts
isGradientVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:642

***

### isInteractive

```ts
isInteractive: boolean = PreferenceStore.Instance.isColorbarInteractive;
```

Defined in: stores/OverlayStore/OverlayStore.ts:611

***

### isLabelVisible

```ts
isLabelVisible: boolean = PreferenceStore.Instance.isColorbarLabelVisible;
```

Defined in: stores/OverlayStore/OverlayStore.ts:635

***

### isNumberVisible

```ts
isNumberVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:627

***

### isTickVisible

```ts
isTickVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:621

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isColorbarVisible;
```

Defined in: stores/OverlayStore/OverlayStore.ts:610

***

### labelColor

```ts
labelColor: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:641

***

### labelFont

```ts
labelFont: number = 0;
```

Defined in: stores/OverlayStore/OverlayStore.ts:637

***

### labelFontSize

```ts
labelFontSize: number = 15;
```

Defined in: stores/OverlayStore/OverlayStore.ts:638

***

### labelRotation

```ts
labelRotation: number = -90;
```

Defined in: stores/OverlayStore/OverlayStore.ts:636

***

### numberColor

```ts
numberColor: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:634

***

### numberFont

```ts
numberFont: number = 0;
```

Defined in: stores/OverlayStore/OverlayStore.ts:629

***

### numberFontSize

```ts
numberFontSize: number = 12;
```

Defined in: stores/OverlayStore/OverlayStore.ts:630

***

### numberPrecision

```ts
numberPrecision: number = 3;
```

Defined in: stores/OverlayStore/OverlayStore.ts:632

***

### numberRotation

```ts
numberRotation: number = -90;
```

Defined in: stores/OverlayStore/OverlayStore.ts:628

***

### offset

```ts
offset: number = 5;
```

Defined in: stores/OverlayStore/OverlayStore.ts:613

***

### position

```ts
position: "right" | "top" | "bottom" = PreferenceStore.Instance.colorbarPosition;
```

Defined in: stores/OverlayStore/OverlayStore.ts:614

***

### tickColor

```ts
tickColor: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:626

***

### tickDensity

```ts
tickDensity: number = PreferenceStore.Instance.colorbarTicksDensity;
```

Defined in: stores/OverlayStore/OverlayStore.ts:622

***

### tickLen

```ts
tickLen: number = 6;
```

Defined in: stores/OverlayStore/OverlayStore.ts:623

***

### tickWidth

```ts
tickWidth: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:624

***

### width

```ts
width: number = PreferenceStore.Instance.colorbarWidth;
```

Defined in: stores/OverlayStore/OverlayStore.ts:612

## Accessors

### labelWidth

#### Get Signature

```ts
get labelWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:804

##### Returns

`number`

***

### numberWidth

#### Get Signature

```ts
get numberWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:789

##### Returns

`number`

***

### rightBorderPos

#### Get Signature

```ts
get rightBorderPos(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:781

##### Returns

`number`

***

### stageWidth

#### Get Signature

```ts
get stageWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:812

##### Returns

`number`

***

### textGap

#### Get Signature

```ts
get textGap(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:785

##### Returns

`number`

***

### totalWidth

#### Get Signature

```ts
get totalWidth(): number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:808

##### Returns

`number`

## Methods

### setBorderColor()

```ts
setBorderColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:689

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

Defined in: stores/OverlayStore/OverlayStore.ts:685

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

Defined in: stores/OverlayStore/OverlayStore.ts:677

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

Defined in: stores/OverlayStore/OverlayStore.ts:681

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

Defined in: stores/OverlayStore/OverlayStore.ts:673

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

Defined in: stores/OverlayStore/OverlayStore.ts:669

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

Defined in: stores/OverlayStore/OverlayStore.ts:777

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

Defined in: stores/OverlayStore/OverlayStore.ts:653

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

Defined in: stores/OverlayStore/OverlayStore.ts:773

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

Defined in: stores/OverlayStore/OverlayStore.ts:769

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

Defined in: stores/OverlayStore/OverlayStore.ts:765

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

Defined in: stores/OverlayStore/OverlayStore.ts:757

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

Defined in: stores/OverlayStore/OverlayStore.ts:761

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

Defined in: stores/OverlayStore/OverlayStore.ts:753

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

Defined in: stores/OverlayStore/OverlayStore.ts:749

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

Defined in: stores/OverlayStore/OverlayStore.ts:745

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

Defined in: stores/OverlayStore/OverlayStore.ts:741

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

Defined in: stores/OverlayStore/OverlayStore.ts:733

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

Defined in: stores/OverlayStore/OverlayStore.ts:725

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

Defined in: stores/OverlayStore/OverlayStore.ts:729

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

Defined in: stores/OverlayStore/OverlayStore.ts:737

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

Defined in: stores/OverlayStore/OverlayStore.ts:721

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

Defined in: stores/OverlayStore/OverlayStore.ts:717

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

Defined in: stores/OverlayStore/OverlayStore.ts:661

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

Defined in: stores/OverlayStore/OverlayStore.ts:665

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

Defined in: stores/OverlayStore/OverlayStore.ts:713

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

Defined in: stores/OverlayStore/OverlayStore.ts:709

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

Defined in: stores/OverlayStore/OverlayStore.ts:697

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

Defined in: stores/OverlayStore/OverlayStore.ts:701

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

Defined in: stores/OverlayStore/OverlayStore.ts:693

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

Defined in: stores/OverlayStore/OverlayStore.ts:705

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

Defined in: stores/OverlayStore/OverlayStore.ts:649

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

Defined in: stores/OverlayStore/OverlayStore.ts:657

#### Parameters

##### width

`number`

#### Returns

`void`
