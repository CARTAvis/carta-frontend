> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogOnlineQueryProfileStore

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:9](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L9)

## Extends

- [`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md)

## Constructors

### Constructor

```ts
new CatalogOnlineQueryProfileStore(
   catalogInfo, 
   catalogHeader, 
   catalogData, 
   catalogType
): CatalogOnlineQueryProfileStore;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L18)

#### Parameters

##### catalogInfo

[`CatalogInfo`](https://cartavis.org/carta-frontend/next/api/models/interfaces/CatalogInfo.md)

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### catalogType

[`CatalogType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogType.md)

#### Returns

`CatalogOnlineQueryProfileStore`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#constructor)

## Properties

### catalogControlHeader

```ts
catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L15)

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogControlHeader`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#catalogcontrolheader)

***

### catalogCoordinateSystem

```ts
catalogCoordinateSystem: CatalogCoordinateSystem;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:120](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L120)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogCoordinateSystem`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#catalogcoordinatesystem)

***

### catalogHeader

```ts
catalogHeader: CatalogHeader[];
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:14](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L14)

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogHeader`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#catalogheader)

***

### catalogInfo

```ts
catalogInfo: CatalogInfo;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L13)

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogInfo`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#cataloginfo)

***

### catalogType

```ts
catalogType: CatalogType = CatalogType.SIMBAD;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:119](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L119)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogType`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#catalogtype)

***

### rows

```ts
readonly rows: InMemoryRowSource;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L16)

The catalog's rows, and the requests that bring them in.

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`rows`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#rows)

***

### selectedPointIndices

```ts
selectedPointIndices: number[] = [];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:127](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L127)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`selectedPointIndices`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#selectedpointindices)

***

### shouldUpdateTableView

```ts
shouldUpdateTableView: boolean = false;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:126](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L126)

Whether the table has filter text or a row limit not yet applied.

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`shouldUpdateTableView`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#shouldupdatetableview)

***

### COORDINATE_SYSTEM_NAME

```ts
readonly static COORDINATE_SYSTEM_NAME: Map<CatalogSystemType, string>;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:134](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L134)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`COORDINATE_SYSTEM_NAME`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#coordinate_system_name)

## Accessors

### activedSystem

#### Get Signature

```ts
get activedSystem(): 
  | {
  x: CatalogOverlay;
  y: CatalogOverlay;
}
  | undefined;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:437](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L437)

##### Returns

\| \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md);
}
\| `undefined`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`activedSystem`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#activedsystem)

***

### autoScrollRowNumber

#### Get Signature

```ts
get autoScrollRowNumber(): Region;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:546](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L546)

##### Returns

`Region`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`autoScrollRowNumber`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#autoscrollrownumber)

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:433](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L433)

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`catalogFileId`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#catalogfileid)

***

### columnIndices

#### Get Signature

```ts
get columnIndices(): number[];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:454](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L454)

##### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`columnIndices`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#columnindices)

***

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): CatalogHeader[];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:489](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L489)

##### Returns

`CatalogHeader`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`displayedColumnHeaders`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#displayedcolumnheaders)

***

### displayedNumericColumnNames

#### Get Signature

```ts
get displayedNumericColumnNames(): string[];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:516](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L516)

The displayed columns a scatter plot or histogram can read directly, in table order.

Image overlays are not limited to these: a string column can be a coordinate too, which
[getCoordinateEligibility](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getcoordinateeligibility) decides from its units or its values.

##### Returns

`string`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`displayedNumericColumnNames`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#displayednumericcolumnnames)

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:568](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L568)

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`hasFilter`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#hasfilter)

***

### initCatalogControlHeader

#### Get Signature

```ts
get initCatalogControlHeader(): Map<string, ControlHeader>;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L36)

##### Returns

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/next/api/stores/index.md#controlheader)>

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`initCatalogControlHeader`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#initcatalogcontrolheader)

***

### isFileBasedCatalog

#### Get Signature

```ts
get isFileBasedCatalog(): boolean;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:554](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L554)

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`isFileBasedCatalog`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#isfilebasedcatalog)

***

### isLoadingOntoImage

#### Get Signature

```ts
get isLoadingOntoImage(): boolean;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:573](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L573)

Whether rows are on their way, for the table or to be drawn.

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`isLoadingOntoImage`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#isloadingontoimage)

***

### regionSelected

#### Get Signature

```ts
get regionSelected(): number;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:441](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L441)

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`regionSelected`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#regionselected)

***

### selectedData

#### Get Signature

```ts
get selectedData(): Map<number, ProcessedColumnData>;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:526](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L526)

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`selectedData`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#selecteddata)

***

### systemCoordinateMap

#### Get Signature

```ts
get systemCoordinateMap(): Map<CatalogSystemType, {
  x: CatalogOverlay;
  y: CatalogOverlay;
}>;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:158](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L158)

##### Returns

`Map`\<[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md), \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md);
}>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`systemCoordinateMap`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#systemcoordinatemap)

***

### tableColumnWidths

#### Get Signature

```ts
get tableColumnWidths(): (number | null | undefined)[];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:558](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L558)

##### Returns

(`number` | `null` | `undefined`)\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`tableColumnWidths`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#tablecolumnwidths)

## Methods

### applyTableConfig()

```ts
applyTableConfig(config): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:675](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L675)

Put a saved table state back.

This records what the table and the query behind it should be. A file-based catalog's rows
then have to be asked for again, which is the restore flow's job; an online catalog holds all
of its rows already, so applying the query means filtering them here and now.

#### Parameters

##### config

\| [`WorkspaceCatalogTableConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogTableConfig.md)
\| `null`
\| `undefined`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`applyTableConfig`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#applytableconfig)

***

### ensureColumnsRequested()

```ts
ensureColumnsRequested(columnNames): boolean;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:474](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L474)

Make sure the given columns are among the ones the backend is asked for. Rows that stream in
later only carry the requested columns, so a column that is mapped but not displayed leaves
those rows unusable.

The table is left as it was. A column the user hid stays hidden, and a workspace that saved
it hidden comes back that way: being needed by the overlay is not a reason to show it.

#### Parameters

##### columnNames

`string`\[]

#### Returns

`boolean`

whether any column had to be added.

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`ensureColumnsRequested`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#ensurecolumnsrequested)

***

### get1DPlotData()

```ts
get1DPlotData(column): object;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:356](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L356)

#### Parameters

##### column

`string`

#### Returns

`object`

##### headerInfo

```ts
headerInfo: $Properties;
```

##### wcsData?

```ts
wcsData?: TypedArray;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`get1DPlotData`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#get1dplotdata)

***

### get2DCoordinateData()

```ts
get2DCoordinateData(
   xColumnName, 
   yColumnName, 
   columnsData, 
   system, 
   rowCount?
): object;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:279](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L279)

Values for the image overlay, read as coordinates of the system they are to be drawn in:
string formats are parsed, and a latitude beyond a pole is dropped. Only here, where the
columns are known to be feeding a sky transform, is that interpretation warranted.

The system is asked for rather than read off the store, because the overlay that is drawn
and the widget's coordinate control can be in different systems -- a restored overlay keeps
the system it was saved in, whatever the control has been left on since. The system decides
what the columns mean: an unmarked sexagesimal value is hours under a right ascension and
degrees under a galactic longitude, and only a latitude is checked against its pole. Reading
the values in one system and transforming them as another puts the sources somewhere else
entirely.

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### columnsData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### system

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

##### rowCount?

`number`

#### Returns

`object`

##### wcsX?

```ts
wcsX?: number[];
```

##### wcsY?

```ts
wcsY?: number[];
```

##### xHeaderInfo

```ts
xHeaderInfo: $Properties;
```

##### yHeaderInfo

```ts
yHeaderInfo: $Properties;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`get2DCoordinateData`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#get2dcoordinatedata)

***

### get2DPlotData()

```ts
get2DPlotData(
   xColumnName, 
   yColumnName, 
   columnsData
): object;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:254](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L254)

Values for a scatter plot of any two columns. The axes carry no coordinate meaning here --
a flux against a velocity is as valid a pair as a longitude against a latitude -- so the
values are read as plain numbers, with none of the parsing or range checks that
[get2DCoordinateData](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#get2dcoordinatedata) applies.

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### columnsData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`object`

##### wcsX?

```ts
wcsX?: number[];
```

##### wcsY?

```ts
wcsY?: number[];
```

##### xHeaderInfo

```ts
xHeaderInfo: $Properties;
```

##### yHeaderInfo

```ts
yHeaderInfo: $Properties;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`get2DPlotData`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#get2dplotdata)

***

### getAppliedFilters()

```ts
getAppliedFilters(): CatalogRowFilters;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:381](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L381)

Returns the filters that the rows were asked for with, on the columns shown now. Text still being edited is left out.

#### Returns

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getAppliedFilters`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getappliedfilters)

***

### getColumnHeader()

```ts
getColumnHeader(columnName): any;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:243](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L243)

The header of one column, or undefined when this catalog does not have that column.

#### Parameters

##### columnName

`string`

#### Returns

`any`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getColumnHeader`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getcolumnheader)

***

### getCoordinateEligibility()

```ts
getCoordinateEligibility(columnName): CatalogAxisEligibilityResult;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:310](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L310)

Whether a column can be read as a coordinate, and how. Settled once and then reused for the
life of the store.

A filter response carries only its own chunk of rows, so deciding this afresh on every call
lets a chunk of blanks -- or one stray unparseable value -- declare the whole column
unreadable. That is not just a chunk of missing sources: the overlay is written at absolute
row offsets, so a skipped chunk leaves its slots at the image origin and counts every later
chunk short. A column's format is a property of the column, not of the rows that happen to
have arrived, so once it is known the rows that do not fit it are read as NaN and dropped
individually.

The evidence is the store's current data view rather than the rows passed in. For a file
stream that is the accumulated prefix; for an online catalog it is the filtered view used
by the overlay, so eligibility cannot disagree with the UI's sample.

#### Parameters

##### columnName

`string`

#### Returns

[`CatalogAxisEligibilityResult`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogAxisEligibilityResult.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getCoordinateEligibility`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getcoordinateeligibility)

***

### getTableFilters()

```ts
getTableFilters(): CatalogRowFilters;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:370](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L370)

The filters in the table as it stands: their text, and what is sent for them.

#### Returns

[`CatalogRowFilters`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRowFilters.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getTableFilters`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#gettablefilters)

***

### getUserFilters()

```ts
getUserFilters(texts?): FilterConfig[];
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:391](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L391)

Returns the rows the shown columns filter, as filter configs.

#### Parameters

##### texts?

`ReadonlyMap`\<`string`, `string`>

the filter of each column. The filters typed in the table by default.

#### Returns

`FilterConfig`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getUserFilters`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getuserfilters)

***

### isNumericColumn()

```ts
isNumericColumn(columnName): boolean;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:505](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L505)

Whether a column's declared type is already numeric, so plotting it needs no parsing.

#### Parameters

##### columnName

`string`

the column's name, as it appears in the catalog header

#### Returns

`boolean`

true when the column's values can be read as numbers directly

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`isNumericColumn`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#isnumericcolumn)

***

### resetUserFilters()

```ts
resetUserFilters(): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:771](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L771)

Clear the filter text in the table.

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`resetUserFilters`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#resetuserfilters)

***

### setCatalogCoordinateSystem()

```ts
setCatalogCoordinateSystem(catalogSystem): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:705](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L705)

#### Parameters

##### catalogSystem

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setCatalogCoordinateSystem`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setcatalogcoordinatesystem)

***

### setColumnFilter()

```ts
setColumnFilter(filter, columnName): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:581](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L581)

#### Parameters

##### filter

`string`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setColumnFilter`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setcolumnfilter)

***

### setDisplayedColumns()

```ts
setDisplayedColumns(columnNames): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:609](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L609)

Restore the columns shown in the catalog table from a workspace config.

#### Parameters

##### columnNames

`string`\[]

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setDisplayedColumns`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setdisplayedcolumns)

***

### setHeaderDisplay()

```ts
setHeaderDisplay(isVisible, columnName): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:601](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L601)

#### Parameters

##### isVisible

`boolean`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setHeaderDisplay`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setheaderdisplay)

***

### setMaxRows()

```ts
setMaxRows(maxRows): void;
```

Defined in: [src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/CatalogOnlineQuery/CatalogOnlineQueryProfileStore.ts#L57)

Every row is held, so the table only changes how many it shows.

#### Parameters

##### maxRows

`number`

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setMaxRows`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setmaxrows)

***

### setSelectedPointIndices()

```ts
setSelectedPointIndices(pointIndices, shouldAutoPanZoom): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:718](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L718)

#### Parameters

##### pointIndices

`number`\[]

##### shouldAutoPanZoom

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setSelectedPointIndices`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#setselectedpointindices)

***

### setTableColumnWidth()

```ts
setTableColumnWidth(width, columnName): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:594](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L594)

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setTableColumnWidth`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#settablecolumnwidth)

***

### setTableScrollPosition()

```ts
setTableScrollPosition(left, top): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:644](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L644)

Record where the table is scrolled to, in pixels.

#### Parameters

##### left

`number`

##### top

`number`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`setTableScrollPosition`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#settablescrollposition)

***

### takePendingTableScrollPosition()

```ts
takePendingTableScrollPosition(): 
  | WorkspaceCatalogScrollPosition
  | undefined;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:658](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L658)

The saved scroll position to put the table back to, given once its rows have loaded, since
a table holding fewer rows cannot be scrolled as far.

#### Returns

\| [`WorkspaceCatalogScrollPosition`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogScrollPosition.md)
\| `undefined`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`takePendingTableScrollPosition`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#takependingtablescrollposition)

***

### toTableConfig()

```ts
toTableConfig(): WorkspaceCatalogTableConfig;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:619](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L619)

The table state a workspace saves: which rows and columns the catalog holds, and how its
table shows them.

#### Returns

[`WorkspaceCatalogTableConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogTableConfig.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`toTableConfig`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#totableconfig)

***

### updateTableStatus()

```ts
updateTableStatus(isEnabled): void;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:577](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L577)

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`updateTableStatus`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#updatetablestatus)

***

### getCatalogCoordinateDefaults()

```ts
static getCatalogCoordinateDefaults(system): object;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:227](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L227)

The equinox and epoch a coordinate system implies, used when the file declares neither.

Takes the declared string rather than a [CatalogSystemType](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md), because `ecl_FK4` implies
B1950 and is indistinguishable from `ecl_FK5` once both have been mapped to `Ecliptic`.

#### Parameters

##### system

`string` | `null` | `undefined`

the `COOSYS/@system` value as declared by the file

#### Returns

`object`

the equinox and epoch in the Besselian/Julian year form AST accepts, or nulls for a
system that has neither

##### epoch

```ts
epoch: string | null;
```

##### equinox

```ts
equinox: string | null;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getCatalogCoordinateDefaults`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getcatalogcoordinatedefaults)

***

### getCatalogSystem()

```ts
static getCatalogSystem(system): CatalogSystemType;
```

Defined in: [src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts:203](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/AbstractCatalogProfile/AbstractCatalogProfile.ts#L203)

Maps a catalog's declared coordinate system onto the system CARTA transforms with.

The VOTable enumeration is matched exactly before any looser spelling is tried, so the
ecliptic values cannot fall through to the equatorial keywords they contain.

#### Parameters

##### system

`string` | `null` | `undefined`

the `COOSYS/@system` value as declared by the file

#### Returns

[`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)

the matching system, or `CatalogSystemType.ICRS` when nothing matches

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md).[`getCatalogSystem`](https://cartavis.org/carta-frontend/next/api/models/classes/AbstractCatalogProfileStore.md#getcatalogsystem)
