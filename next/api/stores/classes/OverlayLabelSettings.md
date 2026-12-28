> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayLabelSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:899](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L899)

## Constructors

### Constructor

```ts
new OverlayLabelSettings(): OverlayLabelSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:910](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L910)

#### Returns

`OverlayLabelSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:902](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L902)

***

### customLabelX

```ts
customLabelX: string = "";
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:907](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L907)

***

### customLabelY

```ts
customLabelY: string = "";
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:908](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L908)

***

### font

```ts
font: number = 0;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:903](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L903)

***

### fontSize

```ts
fontSize: number = 15;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:904](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L904)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:901](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L901)

***

### hasCustomText

```ts
hasCustomText: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:906](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L906)

***

### hasRaDecReference

```ts
hasRaDecReference: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:905](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L905)

***

### isVisible

```ts
isVisible: boolean = PreferenceStore.Instance.isAstLabelsVisible;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:900](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L900)

## Accessors

### isShown

#### Get Signature

```ts
get isShown(): boolean;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:930](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L930)

##### Returns

`boolean`

***

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:914](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L914)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:987](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L987)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:942](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L942)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:938](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L938)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:963](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L963)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:967](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L967)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:959](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L959)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:947](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L947)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:951](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L951)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:955](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L955)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:934](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L934)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:971](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L971)

#### Returns

[`OverlayLabelConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayLabelConfig.md)
