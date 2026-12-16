> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: OverlayBorderSettings

Defined in: [src/stores/OverlayStore/OverlayStore.ts:530](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L530)

## Constructors

### Constructor

```ts
new OverlayBorderSettings(): OverlayBorderSettings;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:544](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L544)

#### Returns

`OverlayBorderSettings`

## Properties

### color

```ts
color: string = AST_DEFAULT_COLOR;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:533](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L533)

***

### hasCustomColor

```ts
hasCustomColor: boolean = false;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:532](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L532)

***

### isVisible

```ts
isVisible: boolean = true;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:531](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L531)

***

### width

```ts
width: number = 1;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:534](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L534)

## Accessors

### styleString

#### Get Signature

```ts
get styleString(): string;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L536)

##### Returns

`string`

## Methods

### applyConfig()

```ts
applyConfig(config): void;
```

Defined in: [src/stores/OverlayStore/OverlayStore.ts:569](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L569)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:556](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L556)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:552](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L552)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:548](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L548)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:561](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L561)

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

Defined in: [src/stores/OverlayStore/OverlayStore.ts:565](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/OverlayStore/OverlayStore.ts#L565)

#### Returns

[`OverlayBorderConfig`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/OverlayBorderConfig.md)
