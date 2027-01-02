> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogApiService

Defined in: [src/services/CatalogApiService.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L29)

## Constructors

### Constructor

```ts
new CatalogApiService(): CatalogApiService;
```

Defined in: [src/services/CatalogApiService.ts:55](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L55)

#### Returns

`CatalogApiService`

## Properties

### ADS_ABSTRACT_URL

```ts
readonly static ADS_ABSTRACT_URL: "https://ui.adsabs.harvard.edu/abs/" = "https://ui.adsabs.harvard.edu/abs/";
```

Defined in: [src/services/CatalogApiService.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L30)

***

### QUERY_TIMEOUT_MS

```ts
readonly static QUERY_TIMEOUT_MS: 60000 = 60000;
```

Defined in: [src/services/CatalogApiService.ts:38](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L38)

How long a SIMBAD or VizieR request waits for the mirror to answer, in milliseconds.

## Accessors

### Instance

#### Get Signature

```ts
get static Instance(): CatalogApiService;
```

Defined in: [src/services/CatalogApiService.ts:48](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L48)

##### Returns

`CatalogApiService`

## Methods

### benchmarkMirror()

```ts
benchmarkMirror(
   database, 
   mirrorUrl, 
   timeoutMs?, 
   signal?
): Promise<number | null>;
```

Defined in: [src/services/CatalogApiService.ts:201](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L201)

#### Parameters

##### database

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### mirrorUrl

`string`

##### timeoutMs?

`number` = `10000`

##### signal?

`AbortSignal`

#### Returns

`Promise`\<`number` | `null`>

***

### cancelPendingQueries()

```ts
cancelPendingQueries(reason): void;
```

Defined in: [src/services/CatalogApiService.ts:194](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L194)

Give up on every online query in flight, for a session that is not the one that asked.

An online catalog arrives over HTTP rather than from the backend, so nothing about opening a
workspace stops one that is already on its way: it would be loaded onto whichever image is
active by the time it lands, which by then belongs to the workspace being restored.

Each database is given a fresh token as it is canceled, so that the queries the restore runs
for its own catalogs are not issued against a token that has already been canceled.

#### Parameters

##### reason

`string`

#### Returns

`void`

***

### cancelQuery()

```ts
cancelQuery(type, reason?): void;
```

Defined in: [src/services/CatalogApiService.ts:176](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L176)

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

##### reason?

`string`

#### Returns

`void`

***

### getSimbadCatalog()

```ts
getSimbadCatalog(query): Promise<AxiosResponse<any>>;
```

Defined in: [src/services/CatalogApiService.ts:141](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L141)

#### Parameters

##### query

`string`

#### Returns

`Promise`\<`AxiosResponse`\<`any`>>

***

### getSimbadObjectBaseUrl()

```ts
getSimbadObjectBaseUrl(): string;
```

Defined in: [src/services/CatalogApiService.ts:151](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L151)

Returns the start of a SIMBAD object page link on the active SIMBAD mirror, or on the first
SIMBAD mirror when no mirror is available. Pass it to `getSimbadObjectUrl` with the object
identifier.

#### Returns

`string`

***

### loadSimbadCatalog()

```ts
loadSimbadCatalog(source, targetFrameId?): Promise<{
  dataSize: number;
  fileId?: number;
}>;
```

Defined in: [src/services/CatalogApiService.ts:114](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L114)

Load a SIMBAD catalog from the parameters captured when the request was made.

#### Parameters

##### source

[`WorkspaceCatalogQuerySource`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogQuerySource.md)

##### targetFrameId?

`number`

#### Returns

`Promise`\<\{
`dataSize`: `number`;
`fileId?`: `number`;
}>

***

### loadVizierCatalogs()

```ts
loadVizierCatalogs(
   source, 
   tableNames, 
   targetFrameId?
): Promise<number[]>;
```

Defined in: [src/services/CatalogApiService.ts:127](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L127)

Load selected VizieR tables without reading mutable query-dialog state after dispatch.

#### Parameters

##### source

[`WorkspaceCatalogQuerySource`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogQuerySource.md)

##### tableNames

`string`\[]

##### targetFrameId?

`number`

#### Returns

`Promise`\<`number`\[]>

***

### queryVizierSource()

```ts
queryVizierSource(
   point, 
   radius, 
   unit, 
   max, 
   tableNames
): Promise<Map<string, VizierResource>>;
```

Defined in: [src/services/CatalogApiService.ts:387](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L387)

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RadiusUnits.md)

##### max

`number`

##### tableNames

`string`\[]

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#vizierresource)>>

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

Defined in: [src/services/CatalogApiService.ts:355](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L355)

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

##### radius

`number`

##### unit

[`RadiusUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RadiusUnits.md)

##### keyWords

`string`

#### Returns

`Promise`\<`Map`\<`string`, [`VizierResource`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#vizierresource)>>

***

### rememberTimedOutMirrors()

```ts
rememberTimedOutMirrors(): () => void;
```

Defined in: [src/services/CatalogApiService.ts:228](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L228)

Remember the mirrors that time out, until the returned function is called. While a mirror is
remembered, a request to it fails at once with the timeout error, and does not wait again.

A workspace restore uses this while it opens its catalogs. Then a mirror that does not answer
makes the restore wait once, not once for each catalog on it. The mirror is not marked
unavailable: the next restore or query tries it again.

#### Returns

() => `void`

***

### resetCancelTokenSource()

```ts
resetCancelTokenSource(type): void;
```

Defined in: [src/services/CatalogApiService.ts:456](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L456)

#### Parameters

##### type

[`CatalogDatabase`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogDatabase.md)

#### Returns

`void`

***

### captureQuery()

```ts
static captureQuery(type): 
  | WorkspaceCatalogQuerySource
  | undefined;
```

Defined in: [src/services/CatalogApiService.ts:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L74)

The query the dialog currently describes. Capture this before sending a request: the dialog
can be closed and the image changed while one is in flight, and the parameters read afterwards
would then describe a different query than the one that returned the data.

#### Parameters

##### type

`"simbad"` | `"vizier"`

#### Returns

\| [`WorkspaceCatalogQuerySource`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogQuerySource.md)
\| `undefined`

undefined when the center cannot be worked out, so that a query is left undescribed
rather than described with a number that is not one.

***

### getSimbadObjectUrl()

```ts
static getSimbadObjectUrl(baseUrl, mainId): string;
```

Defined in: [src/services/CatalogApiService.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L33)

Returns the SIMBAD page of an object, from a base URL given by `getSimbadObjectBaseUrl`.

#### Parameters

##### baseUrl

`string`

##### mainId

`string`

#### Returns

`string`

***

### showQueryError()

```ts
static showQueryError(error): void;
```

Defined in: [src/services/CatalogApiService.ts:164](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/services/CatalogApiService.ts#L164)

Tell the user why an online catalog query failed. A cancelled query shows its reason as a
warning.

`loadSimbadCatalog` and `loadVizierCatalogs` do not show the error themselves. A workspace
restore lists the error in its report instead.

#### Parameters

##### error

`unknown`

#### Returns

`void`
