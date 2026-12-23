> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayLabelSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:897](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L897)

## Constructors

### Constructor

```ts
new OverlayLabelSettings(): OverlayLabelSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:908](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L908)

#### Returns

`OverlayLabelSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:900](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L900)

***

### customLabelX

```ts
customLabelX: string = "";
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:905](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L905)

***

### customLabelY

```ts
customLabelY: string = "";
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:906](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L906)

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:901](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L901)

***

### fontSize

```ts
fontSize: number = 15;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:902](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L902)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:899](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L899)

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:904](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L904)

***

### hasRaDecReference

```ts
hasRaDecReference: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:903](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L903)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstLabelsVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:898](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L898)

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:928](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L928)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:912](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L912)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:985](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L985)

Applies the saved label settings. The custom text is left as it is, because a workspace saves it.
When the config leaves out the visibility, it follows the user's preference.

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayLabelConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayLabelConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:940](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L940)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:936](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L936)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:961](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L961)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:965](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L965)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:957](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L957)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:945](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L945)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:949](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L949)

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setRaDecReference()

```ts
setRaDecReference(hasRaDecReference): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:953](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L953)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:932](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L932)

#### Parameters

##### isVisible?

`boolean` = `true`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayLabelConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:969](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/OverlayStore/OverlayStore.ts#L969)

#### Returns

[`OverlayLabelConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayLabelConfig.md)
