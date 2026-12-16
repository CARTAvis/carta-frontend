> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayTitleSettings

Defined in: stores/OverlayStore/OverlayStore.ts:131

## Constructors

### Constructor

```ts
new OverlayTitleSettings(): OverlayTitleSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:149

#### Returns

`OverlayTitleSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:136

***

### font

```ts
font: number = 2;
```

Defined in: stores/OverlayStore/OverlayStore.ts:133

***

### fontSize

```ts
fontSize: number = 18;
```

Defined in: stores/OverlayStore/OverlayStore.ts:134

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:135

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:138

***

### isHidden

```ts
isHidden: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:137

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:132

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: stores/OverlayStore/OverlayStore.ts:153

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:140

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:177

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

Defined in: stores/OverlayStore/OverlayStore.ts:173

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomText()

```ts
setCustomText(hasCustomTitle): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:182

#### Parameters

##### hasCustomTitle

`boolean`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:165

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

Defined in: stores/OverlayStore/OverlayStore.ts:169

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

Defined in: stores/OverlayStore/OverlayStore.ts:161

#### Parameters

##### isHidden

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:157

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`
