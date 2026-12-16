> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogApiProcessing

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:37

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

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:115

#### Parameters

##### dataType

`string`

#### Returns

`ColumnType`

***

### ProcessSimbadData()

```ts
static ProcessSimbadData(data, headers): Map<number, ProcessedColumnData>;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:73

#### Parameters

##### data

\[]

##### headers

`ICatalogHeader`\[]

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

***

### ProcessSimbadMetaData()

```ts
static ProcessSimbadMetaData(metaData): CatalogHeader[];
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:38

#### Parameters

##### metaData

\[]

#### Returns

`CatalogHeader`\[]

***

### ProcessVizierData()

```ts
static ProcessVizierData(data): Map<string, VizierResource>;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:136

#### Parameters

##### data

`string`

#### Returns

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)>

***

### ProcessVizierTableData()

```ts
static ProcessVizierTableData(table): object;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:172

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
