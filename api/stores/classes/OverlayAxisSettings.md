> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayAxisSettings

Defined in: stores/OverlayStore/OverlayStore.ts:346

## Constructors

### Constructor

```ts
new OverlayAxisSettings(): OverlayAxisSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:352

#### Returns

`OverlayAxisSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:349

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:348

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:347

***

### width

```ts
width: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:350

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:356

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:374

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

Defined in: stores/OverlayStore/OverlayStore.ts:370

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

Defined in: stores/OverlayStore/OverlayStore.ts:366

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

Defined in: stores/OverlayStore/OverlayStore.ts:379

#### Parameters

##### width

`number`

#### Returns

`void`
