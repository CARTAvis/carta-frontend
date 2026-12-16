> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayBorderSettings

Defined in: stores/OverlayStore/OverlayStore.ts:240

## Constructors

### Constructor

```ts
new OverlayBorderSettings(): OverlayBorderSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:254

#### Returns

`OverlayBorderSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:243

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:242

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: stores/OverlayStore/OverlayStore.ts:241

***

### width

```ts
width: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:244

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:246

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:266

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

Defined in: stores/OverlayStore/OverlayStore.ts:262

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:258

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`

***

### setWidth()

```ts
setWidth(width): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:271

#### Parameters

##### width

`number`

#### Returns

`void`
