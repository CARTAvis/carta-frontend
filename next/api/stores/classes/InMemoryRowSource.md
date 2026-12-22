> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: InMemoryRowSource

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:21](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L21)

The rows of a catalog from an online query, all held here since the query returned them.
Filtering and sorting happen here too, so nothing is asked of the backend.

## Implements

- [`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md)

## Constructors

### Constructor

```ts
new InMemoryRowSource(
   dataSize, 
   data, 
   table
): InMemoryRowSource;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:40](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L40)

#### Parameters

##### dataSize

`number`

##### data

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### table

[`InMemoryRowTable`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/InMemoryRowTable.md)

#### Returns

`InMemoryRowSource`

## Properties

### activeQuery

```ts
activeQuery: CatalogActiveQuery = NO_ACTIVE_QUERY;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:29](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L29)

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`activeQuery`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#activequery)

***

### canLoadMore

```ts
readonly canLoadMore: false = false;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:38](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L38)

Whether more rows that pass the Active Query can be loaded, up to the row limit.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`canLoadMore`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#canloadmore)

***

### dataGeneration

```ts
readonly dataGeneration: 0 = 0;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:32](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L32)

Every row is held from the start and never cleared.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`dataGeneration`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#datageneration)

***

### filteredRowCount

```ts
readonly filteredRowCount: number | undefined = undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:33](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L33)

How many rows pass the Active Query, once the backend has said.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`filteredRowCount`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#filteredrowcount)

***

### filterIndexMap

```ts
filterIndexMap: number[];
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:25](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L25)

The rows that pass the Active Query's filters, as indices into every row held.

***

### isFetchingColumns

```ts
readonly isFetchingColumns: false = false;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:37](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L37)

Whether the rows on their way only add columns to the rows the table already shows.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isFetchingColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isfetchingcolumns)

***

### isLoading

```ts
readonly isLoading: false = false;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:35](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L35)

Whether rows for the table are on their way.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isLoading`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isloading)

***

### isStreaming

```ts
readonly isStreaming: false = false;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:36](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L36)

Whether rows for an overlay, a plot or a restore are on their way.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isStreaming`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isstreaming)

***

### mode

```ts
mode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:28](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L28)

What rows were last asked for, which a new chunk and a selection's pan and zoom follow.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`mode`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#mode)

***

### progress

```ts
readonly progress: number | undefined = undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:34](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L34)

How far the rows on their way have got, from 0 to 1, once any have arrived.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`progress`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#progress)

***

### sortedIndexMap

```ts
sortedIndexMap: number[];
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:27](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L27)

The order the table shows the rows that pass in, as indices into them.

***

### visibleRowCount

```ts
visibleRowCount: number;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:23](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L23)

How many rows the table shows.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`visibleRowCount`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#visiblerowcount)

## Accessors

### data

#### Get Signature

```ts
get data(): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:53](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L53)

The rows that pass the Active Query's filters.

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

The rows held that pass the Active Query, by column index. The table shows the first `visibleRowCount` of them.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`data`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data)

***

### isLoadingForOverlay

#### Get Signature

```ts
get isLoadingForOverlay(): boolean;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:77](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L77)

Whether the rows on their way are to be drawn over an image.

##### Returns

`boolean`

Whether the rows on their way are to be drawn over an image.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isLoadingForOverlay`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isloadingforoverlay)

***

### matchingRowCount

#### Get Signature

```ts
get matchingRowCount(): number;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:73](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L73)

How many rows there are to look among: those known to pass the Active Query, or every row until that is known.

##### Returns

`number`

How many rows there are to look among: those known to pass the Active Query, or every row until that is known.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`matchingRowCount`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#matchingrowcount)

***

### originalData

#### Get Signature

```ts
get originalData(): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:64](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L64)

Every row held, before any filter is applied here.

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

Every row held, before any filter is applied here.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`originalData`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#originaldata)

***

### rowLimit

#### Get Signature

```ts
get rowLimit(): number;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:69](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L69)

Every row is held, so the table can show as many as it is told to.

##### Returns

`number`

The most rows the table is to show.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`rowLimit`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#rowlimit)

***

### tableOrder

#### Get Signature

```ts
get tableOrder(): number[];
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:81](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L81)

The order the table shows rows in, as indices into [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data), when the rows are sorted
here. Undefined when they arrive in the order they are shown.

##### Returns

`number`\[]

The order the table shows rows in, as indices into [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data), when the rows are sorted
here. Undefined when they arrive in the order they are shown.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`tableOrder`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#tableorder)

## Methods

### abandon()

```ts
abandon(): void;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:168](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L168)

Stop waiting for rows that are not coming.

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`abandon`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#abandon)

***

### accept()

```ts
accept(): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:164](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L164)

Take in one response to the latest request.

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`accept`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#accept)

***

### applyFilters()

```ts
applyFilters(filters): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:126](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L126)

Drop the rows held and ask for the first rows that pass these filters.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`applyFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#applyfilters)

***

### fetchColumns()

```ts
fetchColumns(): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:132](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L132)

Ask again for every row the table shows, with these columns, keeping the rows shown.

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`fetchColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#fetchcolumns)

***

### getOriginIndices()

```ts
getOriginIndices(dataRows): number[];
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:92](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L92)

The table rows that show these rows of [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data).

#### Parameters

##### dataRows

`number`\[]

#### Returns

`number`\[]

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`getOriginIndices`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#getoriginindices)

***

### getSortedIndices()

```ts
getSortedIndices(tableRows): number[];
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:85](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L85)

The rows of [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data) that these table rows show.

#### Parameters

##### tableRows

`number`\[]

#### Returns

`number`\[]

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`getSortedIndices`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#getsortedindices)

***

### loadForOverlay()

```ts
loadForOverlay(): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:151](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L151)

Ask for every row up to the row limit, to draw over an image: those not held yet, or, from
the first row, every one when the rows held lack a column the overlay maps.

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadForOverlay`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadforoverlay)

***

### loadForPlot()

```ts
loadForPlot(): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:147](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L147)

Ask for every row up to the row limit, for a plot.

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadForPlot`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadforplot)

***

### loadMore()

```ts
loadMore(): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:143](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L143)

Ask for the next chunk of the table, unless a chunk is on its way or other rows were last asked for.

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadMore`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadmore)

***

### reset()

```ts
reset(): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:156](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L156)

Drop the Active Query and the row limit, and ask for the first rows.

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`reset`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#reset)

***

### setActiveQuery()

```ts
setActiveQuery(
   filters, 
   sortColumn, 
   sortingType
): void;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:121](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L121)

Take a saved table's filters, sort and columns as the Active Query, asking for nothing.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### sortColumn

`string` | `null`

##### sortingType

`any`

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`setActiveQuery`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#setactivequery)

***

### setColumns()

```ts
setColumns(): void;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:117](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L117)

Set the columns later requests ask for, until one is given its own.

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`setColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#setcolumns)

***

### setRowLimit()

```ts
setRowLimit(rowLimit): void;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:113](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L113)

#### Parameters

##### rowLimit

`number`

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`setRowLimit`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#setrowlimit)

***

### sortBy()

```ts
sortBy(columnName, sortingType): undefined;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:137](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L137)

Drop the rows held and ask for the first rows in this order.

#### Parameters

##### columnName

`string` | `null`

##### sortingType

`any`

#### Returns

`undefined`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`sortBy`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#sortby)
