> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogRowSource

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:51](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L51)

A catalog's rows: what it holds, what it was asked for with, and the request to send to get more.

Each method that changes which rows are wanted returns the request to send, or undefined when
there is nothing to ask the backend for. The source does not send it. What the rows are being
loaded for is kept here, set by the method called, and decides how the next request is sized and
how its response is taken.

## Properties

### activeQuery

```ts
readonly activeQuery: CatalogActiveQuery;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:80](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L80)

***

### canLoadMore

```ts
readonly canLoadMore: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:69](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L69)

Whether more rows that pass the Active Query can be loaded, up to the row limit.

***

### data

```ts
readonly data: Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:53](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L53)

The rows held that pass the Active Query, by column index. The table shows the first `visibleRowCount` of them.

***

### dataGeneration

```ts
readonly dataGeneration: number;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:57](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L57)

Changes when the rows held are cleared for a new query, so ranges cached from them are not extended into it.

***

### filteredRowCount

```ts
readonly filteredRowCount: number | undefined;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:61](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L61)

How many rows pass the Active Query, once the backend has said.

***

### isFetchingColumns

```ts
readonly isFetchingColumns: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:77](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L77)

Whether the rows on their way only add columns to the rows the table already shows.

***

### isLoading

```ts
readonly isLoading: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:71](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L71)

Whether rows for the table are on their way.

***

### isLoadingForOverlay

```ts
readonly isLoadingForOverlay: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:79](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L79)

Whether the rows on their way are to be drawn over an image.

***

### isStreaming

```ts
readonly isStreaming: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:73](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L73)

Whether rows for an overlay, a plot or a restore are on their way.

***

### matchingRowCount

```ts
readonly matchingRowCount: number;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:63](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L63)

How many rows there are to look among: those known to pass the Active Query, or every row until that is known.

***

### mode

```ts
readonly mode: CatalogUpdateMode;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:75](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L75)

What rows were last asked for, which a new chunk and a selection's pan and zoom follow.

***

### originalData

```ts
readonly originalData: Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:55](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L55)

Every row held, before any filter is applied here.

***

### progress

```ts
readonly progress: number | undefined;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:65](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L65)

How far the rows on their way have got, from 0 to 1, once any have arrived.

***

### rowLimit

```ts
readonly rowLimit: number;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:67](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L67)

The most rows the table is to show.

***

### tableOrder

```ts
readonly tableOrder: number[] | undefined;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:85](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L85)

The order the table shows rows in, as indices into [data](#data), when the rows are sorted
here. Undefined when they arrive in the order they are shown.

***

### visibleRowCount

```ts
readonly visibleRowCount: number;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:59](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L59)

How many rows the table shows.

## Methods

### abandon()

```ts
abandon(): void;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:119](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L119)

Stop waiting for rows that are not coming.

#### Returns

`void`

***

### accept()

```ts
accept(response): Map<number, ProcessedColumnData>;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:117](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L117)

Take in one response to the latest request.

#### Parameters

##### response

`CatalogFilterResponse`

#### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

***

### applyFilters()

```ts
applyFilters(
   filters, 
   overlayAxes, 
   columnIndices
): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:99](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L99)

Drop the rows held and ask for the first rows that pass these filters.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### overlayAxes

[`CatalogOverlayAxes`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogOverlayAxes.md)

##### columnIndices

`number`\[]

#### Returns

`any`

***

### fetchColumns()

```ts
fetchColumns(
   filters, 
   overlayAxes, 
   columnIndices
): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:101](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L101)

Ask again for every row the table shows, with these columns, keeping the rows shown.

#### Parameters

##### filters

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

##### overlayAxes

[`CatalogOverlayAxes`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogOverlayAxes.md)

##### columnIndices

`number`\[]

#### Returns

`any`

***

### getOriginIndices()

```ts
getOriginIndices(dataRows): number[];
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:90](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L90)

The table rows that show these rows of [data](#data).

#### Parameters

##### dataRows

`number`\[]

#### Returns

`number`\[]

***

### getSortedIndices()

```ts
getSortedIndices(tableRows): number[];
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:88](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L88)

The rows of [data](#data) that these table rows show.

#### Parameters

##### tableRows

`number`\[]

#### Returns

`number`\[]

***

### loadForOverlay()

```ts
loadForOverlay(shouldStartFromFirstRow?): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:112](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L112)

Ask for every row up to the row limit, to draw over an image: those not held yet, or, from
the first row, every one when the rows held lack a column the overlay maps.

#### Parameters

##### shouldStartFromFirstRow?

`boolean`

#### Returns

`any`

***

### loadForPlot()

```ts
loadForPlot(): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:107](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L107)

Ask for every row up to the row limit, for a plot.

#### Returns

`any`

***

### loadMore()

```ts
loadMore(columnIndices): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:105](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L105)

Ask for the next chunk of the table, unless a chunk is on its way or other rows were last asked for.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`any`

***

### reset()

```ts
reset(columnIndices): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:114](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L114)

Drop the Active Query and the row limit, and ask for the first rows.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`any`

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

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:96](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L96)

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

***

### setColumns()

```ts
setColumns(columnIndices): void;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:94](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L94)

Set the columns later requests ask for, until one is given its own.

#### Parameters

##### columnIndices

`number`\[]

#### Returns

`void`

***

### setRowLimit()

```ts
setRowLimit(rowLimit): void;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:92](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L92)

#### Parameters

##### rowLimit

`number`

#### Returns

`void`

***

### sortBy()

```ts
sortBy(columnName, sortingType): any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:103](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L103)

Drop the rows held and ask for the first rows in this order.

#### Parameters

##### columnName

`string` | `null`

##### sortingType

`any`

#### Returns

`any`
