> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: OverlayGridSettings

Defined in: stores/OverlayStore/OverlayStore.ts:187

## Constructors

### Constructor

```ts
new OverlayGridSettings(): OverlayGridSettings;
```

Defined in: stores/OverlayStore/OverlayStore.ts:206

#### Returns

`OverlayGridSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: stores/OverlayStore/OverlayStore.ts:190

***

### gapX

```ts
gapX: number = 0.2;
```

Defined in: stores/OverlayStore/OverlayStore.ts:193

***

### gapY

```ts
gapY: number = 0.2;
```

Defined in: stores/OverlayStore/OverlayStore.ts:194

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:189

***

### hasCustomGap

```ts
hasCustomGap: boolean = false;
```

Defined in: stores/OverlayStore/OverlayStore.ts:192

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstGridVisible;
```

Defined in: stores/OverlayStore/OverlayStore.ts:188

***

### width

```ts
width: number = 1;
```

Defined in: stores/OverlayStore/OverlayStore.ts:191

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: stores/OverlayStore/OverlayStore.ts:196

##### Returns

`string`

## Methods

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:218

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

Defined in: stores/OverlayStore/OverlayStore.ts:214

#### Parameters

##### hasCustomColor

`boolean`

#### Returns

`void`

***

### setCustomGap()

```ts
setCustomGap(hasCustomGap?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:227

#### Parameters

##### hasCustomGap?

`boolean` = `true`

#### Returns

`void`

***

### setGapX()

```ts
setGapX(gap): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:231

#### Parameters

##### gap

`number`

#### Returns

`void`

***

### setGapY()

```ts
setGapY(gap): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:235

#### Parameters

##### gap

`number`

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible?): void;
```

Defined in: stores/OverlayStore/OverlayStore.ts:210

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

Defined in: stores/OverlayStore/OverlayStore.ts:223

#### Parameters

##### width

`number`

#### Returns

`void`
