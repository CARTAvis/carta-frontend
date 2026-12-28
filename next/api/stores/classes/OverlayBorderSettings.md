> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBorderSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:532](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L532)

## Constructors

### Constructor

```ts
new OverlayBorderSettings(): OverlayBorderSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:546](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L546)

#### Returns

`OverlayBorderSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:535](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L535)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L534)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:533](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L533)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L536)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:538](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L538)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:571](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L571)

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayBorderConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayBorderConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:558](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L558)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L554)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:550](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L550)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L563)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayBorderConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:567](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/OverlayStore/OverlayStore.ts#L567)

#### Returns

[`OverlayBorderConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayBorderConfig.md)
