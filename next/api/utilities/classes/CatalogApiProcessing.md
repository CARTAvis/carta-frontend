> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogApiProcessing

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:27](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L27)

## Constructors

### Constructor

```ts
new CatalogApiProcessing(): CatalogApiProcessing;
```

#### Returns

`CatalogApiProcessing`

## Methods

### matchDataType()

```ts
static matchDataType(dataType): ColumnType;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:110](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L110)

#### Parameters

##### dataType

`string` | `null`

#### Returns

`ColumnType`

***

### processSimbadData()

```ts
static processSimbadData(data, headers): Map<number, ProcessedColumnData>;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:63](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L63)

#### Parameters

##### data

\[]

##### headers

`$Properties`\[]

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

***

### processSimbadMetaData()

```ts
static processSimbadMetaData(metaData): CatalogHeader[];
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:28](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L28)

#### Parameters

##### metaData

\[]

#### Returns

`CatalogHeader`\[]

***

### processVizierData()

```ts
static processVizierData(data): Map<string, VizierResource>;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:131](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L131)

#### Parameters

##### data

`string`

#### Returns

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#vizierresource)>

***

### processVizierTableData()

```ts
static processVizierTableData(table): object;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:166](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L166)

#### Parameters

##### table

`Element`

#### Returns

`object`

##### dataMap

```ts
dataMap: Map<number, ProcessedColumnData>;
```

##### headers

```ts
headers: CatalogHeader[];
```

##### size

```ts
size: number;
```
