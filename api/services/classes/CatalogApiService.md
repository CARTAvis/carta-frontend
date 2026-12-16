> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogApiService

Defined in: services/CatalogApiService.ts:13

## Constructors

### Constructor

```ts
new CatalogApiService(): CatalogApiService;
```

Defined in: services/CatalogApiService.ts:33

#### Returns

`CatalogApiService`

## Properties

### SIMBAD_HYPER_LINK

```ts
readonly static SIMBAD_HYPER_LINK: object;
```

Defined in: services/CatalogApiService.ts:14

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

Defined in: services/CatalogApiService.ts:26

##### Returns

`CatalogApiService`

## Methods

### appendSimbadCatalog()

```ts
appendSimbadCatalog(query): Promise<number>;
```

Defined in: services/CatalogApiService.ts:174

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

Defined in: services/CatalogApiService.ts:122

#### Parameters

##### resources

`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)>

#### Returns

`void`

***

### cancelQuery()

```ts
cancelQuery(type): void;
```

Defined in: services/CatalogApiService.ts:51

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### getSimbadCatalog()

```ts
getSimbadCatalog(query): Promise<AxiosResponse<any>>;
```

Defined in: services/CatalogApiService.ts:47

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

Defined in: services/CatalogApiService.ts:146

#### Parameters

##### fileId

`number`

##### catalogInfo

[`CatalogInfo`](https://cartavis.org/carta-frontend/api/models/interfaces/CatalogInfo.md)

##### headers

`CatalogHeader`\[]

##### columnData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

##### type

[`CatalogType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogType.md)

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

Defined in: services/CatalogApiService.ts:91

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/api/enums/enumerations/RadiusUnits.md)

##### max

`number`

##### sources

[`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)\[]

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)>>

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

Defined in: services/CatalogApiService.ts:59

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/api/enums/enumerations/RadiusUnits.md)

##### keyWords

`string`

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/api/utilities/index.md#vizierresource)>>

***

### resetCancelTokenSource()

```ts
resetCancelTokenSource(type): void;
```

Defined in: services/CatalogApiService.ts:164

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`
