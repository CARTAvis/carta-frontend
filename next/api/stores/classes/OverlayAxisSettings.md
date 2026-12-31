> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayAxisSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:676](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L676)

## Constructors

### Constructor

```ts
new OverlayAxisSettings(): OverlayAxisSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:682](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L682)

#### Returns

`OverlayAxisSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:679](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L679)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:678](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L678)

***

### isVisible

```ts
isVisible: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:677](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L677)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L680)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:686](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L686)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:717](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L717)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:704](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L704)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:700](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L700)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:696](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L696)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:709](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L709)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:713](https://github.com/CARTAvis/carta-frontend/blob/602d79dddede5b4a86dbb3293318d8e52e70e634/src/stores/OverlayStore/OverlayStore.ts#L713)

#### Returns

[`OverlayAxisConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayAxisConfig.md)
