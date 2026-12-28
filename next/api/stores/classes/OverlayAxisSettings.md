> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayAxisSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:675](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L675)

## Constructors

### Constructor

```ts
new OverlayAxisSettings(): OverlayAxisSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:681](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L681)

#### Returns

`OverlayAxisSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L678)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:677](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L677)

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L676)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:679](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L679)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:685](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L685)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:716](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L716)

#### Parameters

##### config

\| `Partial`\<`Record`\<keyof [`OverlayAxisConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayAxisConfig.md), `unknown`>>
\| `undefined`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:703](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L703)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:699](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L699)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:695](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L695)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:708](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L708)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### toConfig()

```ts
toConfig(): OverlayAxisConfig;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:712](https://github.com/CARTAvis/carta-frontend/blob/6abb45810bc3579aa057b2e9251b441e95939c48/src/stores/OverlayStore/OverlayStore.ts#L712)

#### Returns

[`OverlayAxisConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayAxisConfig.md)
