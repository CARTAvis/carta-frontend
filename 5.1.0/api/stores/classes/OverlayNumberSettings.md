> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: OverlayNumberSettings

Defined in: stores/OverlayStore/OverlayStore.ts:487

## Constructors

### Constructor

```ts
new OverlayNumberSettings(): OverlayNumberSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:507

#### Returns

`OverlayNumberSettings`

## Properties

### color

```ts
color: string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:493

***

### customColor

```ts
customColor: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:492

***

### customFormat

```ts
customFormat: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:494

***

### customPrecision

```ts
customPrecision: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:497

***

### defaultFormatX

```ts
defaultFormatX: NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:503

***

### defaultFormatY

```ts
defaultFormatY: NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:504

***

### font

```ts
font: number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:490

***

### fontSize

```ts
fontSize: number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:491

***

### formatX

```ts
formatX: NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:495

***

### formatY

```ts
formatY: NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:496

***

### hidden

```ts
hidden: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:489

***

### precision

```ts
precision: number;
```

Defined in: stores/OverlayStore/OverlayStore.ts:498

***

### validWcs

```ts
validWcs: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:505

***

### visible

```ts
visible: boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:488

## Accessors

### formatStringX

#### Get Signature

```ts
get formatStringX(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:539

##### Returns

`string`

***

### formatStringY

#### Get Signature

```ts
get formatStringY(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:548

##### Returns

`string`

***

### formatTypeX

#### Get Signature

```ts
get formatTypeX(): NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:525

##### Returns

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

***

### formatTypeY

#### Get Signature

```ts
get formatTypeY(): NumberFormatType;
```

Defined in: stores/OverlayStore/OverlayStore.ts:532

##### Returns

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

***

### show

#### Get Signature

```ts
get show(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:586

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:575

##### Returns

`string`

## Methods

### cursorFormatStringX()

```ts
cursorFormatStringX(precision): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:557

#### Parameters

##### precision

`number`

#### Returns

`string`

***

### cursorFormatStringY()

```ts
cursorFormatStringY(precision): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:566

#### Parameters

##### precision

`number`

#### Returns

`string`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:610

#### Parameters

##### color

`string`

#### Returns

`void`

***

### setCustomColor()

```ts
setCustomColor(customColor): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:606

#### Parameters

##### customColor

`boolean`

#### Returns

`void`

***

### setCustomFormat()

```ts
setCustomFormat(customFormat): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:615

#### Parameters

##### customFormat

`boolean`

#### Returns

`void`

***

### setCustomPrecision()

```ts
setCustomPrecision(customPrecision): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:635

#### Parameters

##### customPrecision

`boolean`

#### Returns

`void`

***

### setDefaultFormatX()

```ts
setDefaultFormatX(format): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:627

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setDefaultFormatY()

```ts
setDefaultFormatY(format): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:631

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:598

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

Defined in: stores/OverlayStore/OverlayStore.ts:602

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

Defined in: stores/OverlayStore/OverlayStore.ts:619

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setFormatY()

```ts
setFormatY(format): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:623

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setHidden()

```ts
setHidden(hidden): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:594

#### Parameters

##### hidden

`boolean`

#### Returns

`void`

***

### setPrecision()

```ts
setPrecision(precision): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:639

#### Parameters

##### precision

`number`

#### Returns

`void`

***

### setValidWcs()

```ts
setValidWcs(validWcs): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:643

#### Parameters

##### validWcs

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(visible?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:590

#### Parameters

##### visible?

`boolean` = `true`

#### Returns

`void`
