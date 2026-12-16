> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayNumberSettings

Defined in: stores/OverlayStore/OverlayStore.ts:384

## Constructors

### Constructor

```ts
new OverlayNumberSettings(): OverlayNumberSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:404

#### Returns

`OverlayNumberSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:390

***

### defaultFormatX

```ts
defaultFormatX: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: stores/OverlayStore/OverlayStore.ts:400

***

### defaultFormatY

```ts
defaultFormatY: 
  | NumberFormatType
  | undefined = NumberFormatType.Degrees;
```

Defined in: stores/OverlayStore/OverlayStore.ts:401

***

### font

```ts
font: number = 0;
```

Defined in: stores/OverlayStore/OverlayStore.ts:387

***

### fontSize

```ts
fontSize: number = 12;
```

Defined in: stores/OverlayStore/OverlayStore.ts:388

***

### formatX

```ts
formatX: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: stores/OverlayStore/OverlayStore.ts:392

***

### formatY

```ts
formatY: NumberFormatType = NumberFormatType.Degrees;
```

Defined in: stores/OverlayStore/OverlayStore.ts:393

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:389

***

### hasCustomFormat

```ts
hasCustomFormat: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:391

***

### hasCustomPrecision

```ts
hasCustomPrecision: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:394

***

### isHidden

```ts
isHidden: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:386

***

### isValidWcs

```ts
isValidWcs: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:402

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:385

***

### precision

```ts
precision: number = 3;
```

Defined in: stores/OverlayStore/OverlayStore.ts:395

## Accessors

### formatStringX

#### Get Signature

```ts
get formatStringX(): string | undefined;
```

Defined in: stores/OverlayStore/OverlayStore.ts:422

##### Returns

`string` | `undefined`

***

### formatStringY

#### Get Signature

```ts
get formatStringY(): string | undefined;
```

Defined in: stores/OverlayStore/OverlayStore.ts:431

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

Defined in: stores/OverlayStore/OverlayStore.ts:408

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### formatTypeY

#### Get Signature

```ts
get formatTypeY(): 
  | NumberFormatType
  | undefined;
```

Defined in: stores/OverlayStore/OverlayStore.ts:415

##### Returns

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

***

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:469

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:458

##### Returns

`string`

## Methods

### cursorFormatStringX()

```ts
cursorFormatStringX(precision): string | undefined;
```

Defined in: stores/OverlayStore/OverlayStore.ts:440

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

Defined in: stores/OverlayStore/OverlayStore.ts:449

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

Defined in: stores/OverlayStore/OverlayStore.ts:493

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

Defined in: stores/OverlayStore/OverlayStore.ts:489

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

Defined in: stores/OverlayStore/OverlayStore.ts:498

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

Defined in: stores/OverlayStore/OverlayStore.ts:518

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

Defined in: stores/OverlayStore/OverlayStore.ts:510

#### Parameters

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

#### Returns

`void`

***

### setDefaultFormatY()

```ts
setDefaultFormatY(format): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:514

#### Parameters

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:481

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

Defined in: stores/OverlayStore/OverlayStore.ts:485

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

Defined in: stores/OverlayStore/OverlayStore.ts:502

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setFormatY()

```ts
setFormatY(format): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:506

#### Parameters

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)

#### Returns

`void`

***

### setHidden()

```ts
setHidden(isHidden): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:477

#### Parameters

##### isHidden

`boolean`

#### Returns

`void`

***

### setPrecision()

```ts
setPrecision(precision): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:522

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

Defined in: stores/OverlayStore/OverlayStore.ts:526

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

Defined in: stores/OverlayStore/OverlayStore.ts:473

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`
