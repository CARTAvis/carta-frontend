> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayLabelSettings

Defined in: stores/OverlayStore/OverlayStore.ts:531

## Constructors

### Constructor

```ts
new OverlayLabelSettings(): OverlayLabelSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:543

#### Returns

`OverlayLabelSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:535

***

### customLabelX

```ts
customLabelX: string = "";
```

Defined in: stores/OverlayStore/OverlayStore.ts:540

***

### customLabelY

```ts
customLabelY: string = "";
```

Defined in: stores/OverlayStore/OverlayStore.ts:541

***

### font

```ts
font: number = 0;
```

Defined in: stores/OverlayStore/OverlayStore.ts:536

***

### fontSize

```ts
fontSize: number = 15;
```

Defined in: stores/OverlayStore/OverlayStore.ts:537

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:534

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:539

***

### hasRaDecReference

```ts
hasRaDecReference: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:538

***

### isHidden

```ts
isHidden: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:533

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstLabelsVisible;
```

Defined in: stores/OverlayStore/OverlayStore.ts:532

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:563

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:547

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:579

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

Defined in: stores/OverlayStore/OverlayStore.ts:575

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomLabelX()

```ts
setCustomLabelX(label): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:600

#### Parameters

##### label

`string`

#### Returns

`void`

***

### setCustomLabelY()

```ts
setCustomLabelY(label): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:604

#### Parameters

##### label

`string`

#### Returns

`void`

***

### setCustomText()

```ts
setCustomText(hasCustomText): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:596

#### Parameters

##### hasCustomText

`boolean`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:584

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

Defined in: stores/OverlayStore/OverlayStore.ts:588

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setHidden()

```ts
setHidden(isHidden): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:571

#### Parameters

##### isHidden

`boolean`

#### Returns

`void`

***

### setRaDecReference()

```ts
setRaDecReference(hasRaDecReference): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:592

#### Parameters

##### hasRaDecReference

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:567

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`
