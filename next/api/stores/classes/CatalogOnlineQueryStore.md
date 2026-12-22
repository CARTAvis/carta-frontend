> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogOnlineQueryStore

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L9)

## Constructors

### Constructor

```ts
new CatalogOnlineQueryStore(): CatalogOnlineQueryStore;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L15)

#### Returns

`CatalogOnlineQueryStore`

## Properties

### isQuerying

```ts
isQuerying: boolean = false;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:12](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L12)

***

### resultSize

```ts
resultSize: number | undefined = undefined;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L13)

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CatalogOnlineQueryStore;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L19)

##### Returns

`CatalogOnlineQueryStore`

## Methods

### loadSelectedVizierCatalogs()

```ts
loadSelectedVizierCatalogs(): Promise<void>;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L74)

#### Returns

`Promise`\<`void`>

***

### queryCatalogs()

```ts
queryCatalogs(): Promise<void>;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L38)

#### Returns

`Promise`\<`void`>

***

### resetResultSize()

```ts
resetResultSize(): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L34)

#### Returns

`void`

***

### setIsQuerying()

```ts
setIsQuerying(isQuerying): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L26)

#### Parameters

##### isQuerying

`boolean`

#### Returns

`void`

***

### setResultSize()

```ts
setResultSize(resultSize): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/CatalogOnlineQuery/CatalogOnlineQueryStore.ts#L30)

#### Parameters

##### resultSize

`number` | `undefined`

#### Returns

`void`
