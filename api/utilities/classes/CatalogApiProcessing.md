> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogApiProcessing

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:27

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

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:110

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

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:63

#### Parameters

##### data

\[]

##### headers

`ICatalogHeader`\[]

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

***

### processSimbadMetaData()

```ts
static processSimbadMetaData(metaData): CatalogHeader[];
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:28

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

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:131

#### Parameters

##### data

`string`

#### Returns

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)>

***

### processVizierTableData()

```ts
static processVizierTableData(table): object;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:166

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
