> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogApiService

Defined in: services/CatalogApiService.ts:17

## Constructors

### Constructor

```ts
new CatalogApiService(): CatalogApiService;
```

Defined in: services/CatalogApiService.ts:37

#### Returns

`CatalogApiService`

## Properties

### SimbadHyperLink

```ts
readonly static SimbadHyperLink: object;
```

Defined in: services/CatalogApiService.ts:18

#### bibcode

```ts
bibcode: string;
```

#### mainId

```ts
mainId: string;
```

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CatalogApiService;
```

Defined in: services/CatalogApiService.ts:30

##### Returns

`CatalogApiService`

## Methods

### appendSimbadCatalog()

```ts
appendSimbadCatalog(query): Promise<number>;
```

Defined in: services/CatalogApiService.ts:173

#### Parameters

##### query

`string`

#### Returns

`Promise`\<`number`>

***

### appendVizierCatalog()

```ts
appendVizierCatalog(resources): void;
```

Defined in: services/CatalogApiService.ts:125

#### Parameters

##### resources

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)>

#### Returns

`void`

***

### cancelQuery()

```ts
cancelQuery(type): void;
```

Defined in: services/CatalogApiService.ts:54

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### getSimbadCatalog()

```ts
getSimbadCatalog(query): Promise<AxiosResponse<any>>;
```

Defined in: services/CatalogApiService.ts:50

#### Parameters

##### query

`string`

#### Returns

`Promise`\<`AxiosResponse`\<`any`>>

***

### loadCatalog()

```ts
loadCatalog(
   fileId, 
   catalogInfo, 
   headers, 
   columnData, 
   type
): void;
```

Defined in: services/CatalogApiService.ts:149

#### Parameters

##### fileId

`number`

##### catalogInfo

[`CatalogInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/CatalogInfo.md)

##### headers

`CatalogHeader`\[]

##### columnData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

##### type

[`CatalogType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogType.md)

#### Returns

`void`

***

### queryVizierSource()

```ts
queryVizierSource(
   point, 
   radius, 
   unit, 
   max, 
   sources
): Promise<Map<string, VizierResource>>;
```

Defined in: services/CatalogApiService.ts:94

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RadiusUnits.md)

##### max

`number`

##### sources

[`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)\[]

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)>>

***

### queryVizierTableName()

```ts
queryVizierTableName(
   point, 
   radius, 
   unit, 
   keyWords
): Promise<Map<string, VizierResource>>;
```

Defined in: services/CatalogApiService.ts:62

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RadiusUnits.md)

##### keyWords

`string`

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/index.md#vizierresource)>>

***

### resetCancelTokenSource()

```ts
resetCancelTokenSource(type): void;
```

Defined in: services/CatalogApiService.ts:163

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/5.1.0/api/services/enumerations/CatalogDatabase.md)

#### Returns

`void`
