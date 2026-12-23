> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: StreamingRowSource

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:14](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L14)

The rows of a catalog read from a file, which stay with the backend and stream in a chunk at a
time. Filtering and sorting are the backend's, so changing either drops the rows held and asks
for them again.

## Implements

- [`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md)

## Constructors

### Constructor

```ts
new StreamingRowSource(
   fileId, 
   dataSize, 
   preview, 
   columnIndices
): StreamingRowSource;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:43](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L43)

#### Parameters

##### fileId

`number`

##### dataSize

`number`

##### preview

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### columnIndices

`number`\[]

#### Returns

`StreamingRowSource`

## Properties

### activeQuery

```ts
activeQuery: CatalogActiveQuery = NO_ACTIVE_QUERY;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:39](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L39)

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`activeQuery`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#activequery)

***

### dataGeneration

```ts
dataGeneration: number = 0;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:27](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L27)

Changes when the rows held are cleared for a new query, so ranges cached from them are not extended into it.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`dataGeneration`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#datageneration)

***

### filteredRowCount

```ts
filteredRowCount: number | undefined = undefined;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:32](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L32)

How many rows pass the Active Query, once the backend has said.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`filteredRowCount`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#filteredrowcount)

***

### isFetchingColumns

```ts
isFetchingColumns: boolean = false;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:38](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L38)

Whether the rows on their way only add columns to the rows the table already shows.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isFetchingColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isfetchingcolumns)

***

### isLoading

```ts
isLoading: boolean = false;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:36](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L36)

Whether rows for the table are on their way.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isLoading`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isloading)

***

### isStreaming

```ts
isStreaming: boolean = false;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:37](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L37)

Whether rows for an overlay, a plot or a restore are on their way.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`isStreaming`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#isstreaming)

***

### loadedRowCount

```ts
loadedRowCount: number;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:30](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L30)

How many rows of the Active Query's result have been loaded, which the next chunk starts from.

***

### mode

```ts
mode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:35](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L35)

What rows were last asked for, which a new chunk and a selection's pan and zoom follow.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`mode`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#mode)

***

### progress

```ts
progress: number | undefined = undefined;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:33](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L33)

How far the rows on their way have got, from 0 to 1, once any have arrived.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`progress`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#progress)

***

### rowLimit

```ts
rowLimit: number;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:34](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L34)

The most rows the table is to show.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`rowLimit`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#rowlimit)

***

### visibleRowCount

```ts
visibleRowCount: number;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:28](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L28)

How many rows the table shows.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`visibleRowCount`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#visiblerowcount)

***

### INIT_TABLE_ROWS

```ts
readonly static INIT_TABLE_ROWS: 50 = 50;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:16](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L16)

How many rows a catalog shows before any are asked for. A reset asks for this many again.

## Accessors

### canLoadMore

#### Get Signature

```ts
get canLoadMore(): boolean;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:69](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L69)

Whether more rows that pass the Active Query can be loaded, up to the row limit.

##### Returns

`boolean`

Whether more rows that pass the Active Query can be loaded, up to the row limit.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`canLoadMore`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#canloadmore)

***

### data

#### Get Signature

```ts
get data(): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:56](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L56)

The rows held that pass the Active Query, by column index. The table shows the first `visibleRowCount` of them.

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

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:86](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L86)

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

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:65](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L65)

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

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:61](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L61)

Every row held, before any filter is applied here.

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

Every row held, before any filter is applied here.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`originalData`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#originaldata)

***

### tableOrder

#### Get Signature

```ts
get tableOrder(): number[] | undefined;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:74](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L74)

The order the table shows rows in, as indices into [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data), when the rows are sorted
here. Undefined when they arrive in the order they are shown.

##### Returns

`number`\[] | `undefined`

The order the table shows rows in, as indices into [data](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#data), when the rows are sorted
here. Undefined when they arrive in the order they are shown.

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`tableOrder`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#tableorder)

## Methods

### abandon()

```ts
abandon(): void;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:214](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L214)

Stop waiting for rows that are not coming.

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`abandon`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#abandon)

***

### accept()

```ts
accept(response): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:180](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L180)

Take in one response to the latest request.

#### Parameters

##### response

`CatalogFilterResponse`

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`accept`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#accept)

***

### applyFilters()

```ts
applyFilters(
   filters, 
   overlayAxes, 
   columnIndices
): CatalogFilterRequest;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:103](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L103)

Drop the rows held and ask for the first rows that pass these filters.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### overlayAxes

[`CatalogOverlayAxes`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogOverlayAxes.md)

##### columnIndices

`number`\[]

#### Returns

`CatalogFilterRequest`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`applyFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#applyfilters)

***

### fetchColumns()

```ts
fetchColumns(
   filters, 
   overlayAxes, 
   columnIndices
): CatalogFilterRequest;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:110](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L110)

Ask again for every row the table shows, with these columns, keeping the rows shown.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### overlayAxes

[`CatalogOverlayAxes`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogOverlayAxes.md)

##### columnIndices

`number`\[]

#### Returns

`CatalogFilterRequest`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`fetchColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#fetchcolumns)

***

### getOriginIndices()

```ts
getOriginIndices(dataRows): number[];
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:82](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L82)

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

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:78](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L78)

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
loadForOverlay(shouldStartFromFirstRow?): any;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:141](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L141)

Ask for every row up to the row limit, to draw over an image: those not held yet, or, from
the first row, every one when the rows held lack a column the overlay maps.

#### Parameters

##### shouldStartFromFirstRow?

`boolean` = `false`

#### Returns

`any`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadForOverlay`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadforoverlay)

***

### loadForPlot()

```ts
loadForPlot(): any;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:132](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L132)

Ask for every row up to the row limit, for a plot.

#### Returns

`any`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadForPlot`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadforplot)

***

### loadMore()

```ts
loadMore(columnIndices): any;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:122](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L122)

Ask for the next chunk of the table, unless a chunk is on its way or other rows were last asked for.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`any`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`loadMore`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#loadmore)

***

### reset()

```ts
reset(columnIndices): CatalogFilterRequest;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:167](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L167)

Drop the Active Query and the row limit, and ask for the first rows.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`CatalogFilterRequest`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`reset`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#reset)

***

### restore()

```ts
restore(__namedParameters): CatalogFilterRequest;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:158](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L158)

Drop the rows held and ask again, with the Active Query, for the rows a saved catalog had. An
online catalog holds every row, so only a streaming source is restored this way.

#### Parameters

##### \_\_namedParameters

[`CatalogRowRestore`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowRestore.md)

#### Returns

`CatalogFilterRequest`

***

### setActiveQuery()

```ts
setActiveQuery(
   filters, 
   sortColumn, 
   sortingType, 
   columnIndices
): void;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:98](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L98)

Take a saved table's filters, sort and columns as the Active Query, asking for nothing.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### sortColumn

`string` | `null`

##### sortingType

`any`

##### columnIndices

`number`\[]

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`setActiveQuery`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#setactivequery)

***

### setColumns()

```ts
setColumns(columnIndices): void;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:94](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L94)

Set the columns later requests ask for, until one is given its own.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`void`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`setColumns`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#setcolumns)

***

### setRowLimit()

```ts
setRowLimit(rowLimit): void;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:90](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L90)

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
sortBy(columnName, sortingType): CatalogFilterRequest;
```

Defined in: [src/stores/Catalog/RowSource/StreamingRowSource.ts:116](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/stores/Catalog/RowSource/StreamingRowSource.ts#L116)

Drop the rows held and ask for the first rows in this order.

#### Parameters

##### columnName

`string` | `null`

##### sortingType

`any`

#### Returns

`CatalogFilterRequest`

#### Implementation of

[`CatalogRowSource`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md).[`sortBy`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowSource.md#sortby)
