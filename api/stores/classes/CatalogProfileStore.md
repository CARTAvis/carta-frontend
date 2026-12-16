> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CatalogProfileStore

Defined in: stores/Catalog/CatalogProfileStore.ts:11

## Extends

- [`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md)

## Constructors

### Constructor

```ts
new CatalogProfileStore(
   catalogInfo, 
   catalogHeader, 
   catalogData, 
   catalogType?
): CatalogProfileStore;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:26

#### Parameters

##### catalogInfo

[`CatalogInfo`](https://cartavis.org/carta-frontend/api/models/interfaces/CatalogInfo.md)

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

##### catalogType?

[`CatalogType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogType.md) = `CatalogType.FILE`

#### Returns

`CatalogProfileStore`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#constructor)

## Properties

### catalogControlHeader

```ts
catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:20

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogControlHeader`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogcontrolheader)

***

### catalogCoordinateSystem

```ts
catalogCoordinateSystem: object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:40

#### coordinate

```ts
coordinate: 
  | {
  x: CatalogOverlay;
  y: CatalogOverlay;
}
  | undefined;
```

#### epoch

```ts
epoch: string | null | undefined;
```

#### equinox

```ts
equinox: string | null | undefined;
```

#### system

```ts
system: CatalogSystemType;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogCoordinateSystem`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogcoordinatesystem)

***

### catalogFilterRequest

```ts
catalogFilterRequest: ICatalogFilterRequest = {};
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:39

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogFilterRequest`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogfilterrequest)

***

### catalogHeader

```ts
catalogHeader: CatalogHeader[];
```

Defined in: stores/Catalog/CatalogProfileStore.ts:21

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogHeader`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogheader)

***

### catalogInfo

```ts
catalogInfo: CatalogInfo;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:19

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogInfo`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#cataloginfo)

***

### catalogType

```ts
catalogType: CatalogType = CatalogType.SIMBAD;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:38

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogType`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogtype)

***

### filterDataSize

```ts
filterDataSize: number | undefined = undefined;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:46

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`filterDataSize`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#filterdatasize)

***

### filterIndexMap

```ts
filterIndexMap: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:54

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`filterIndexMap`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#filterindexmap)

***

### isLoadingData

```ts
isLoadingData: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:37

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`isLoadingData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#isloadingdata)

***

### isUpdateColumnMode

```ts
isUpdateColumnMode: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:55

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`isUpdateColumnMode`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#isupdatecolumnmode)

***

### isUpdatingDataStream

```ts
isUpdatingDataStream: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:48

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`isUpdatingDataStream`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#isupdatingdatastream)

***

### maxRows

```ts
maxRows: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:24

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:22

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`numVisibleRows`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#numvisiblerows)

***

### progress

```ts
progress: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:47

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`progress`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#progress)

***

### selectedPointIndices

```ts
selectedPointIndices: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:51

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`selectedPointIndices`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#selectedpointindices)

***

### shouldUpdateTableView

```ts
shouldUpdateTableView: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:49

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`shouldUpdateTableView`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#shouldupdatetableview)

***

### sortedIndexMap

```ts
sortedIndexMap: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:53

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`sortedIndexMap`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#sortedindexmap)

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:52

#### columnName

```ts
columnName: string | null;
```

#### sortingType

```ts
sortingType: any;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`sortingInfo`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#sortinginfo)

***

### subsetEndIndex

```ts
subsetEndIndex: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:23

***

### updateMode

```ts
updateMode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:50

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`updateMode`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#updatemode)

***

### COORDINATE_SYSTEM_NAME

```ts
readonly static COORDINATE_SYSTEM_NAME: Map<CatalogSystemType, string>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:58

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`COORDINATE_SYSTEM_NAME`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#coordinate_system_name)

***

### INIT_TABLE_ROWS

```ts
readonly static INIT_TABLE_ROWS: 50 = 50;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:12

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:194

##### Returns

\| \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
}
\| `undefined`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`activedSystem`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#activedsystem)

***

### autoScrollRowNumber

#### Get Signature

```ts
get autoScrollRowNumber(): Region;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:232

##### Returns

`Region`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`autoScrollRowNumber`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#autoscrollrownumber)

***

### catalogData

#### Get Signature

```ts
get catalogData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:83

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogdata)

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:190

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogFileId`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogfileid)

***

### catalogOriginalData

#### Get Signature

```ts
get catalogOriginalData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:94

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`catalogOriginalData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#catalogoriginaldata)

***

### columnIndices

#### Get Signature

```ts
get columnIndices(): number[];
```

Defined in: stores/Catalog/CatalogProfileStore.ts:252

##### Returns

`number`\[]

***

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:202

##### Returns

`CatalogHeader`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`displayedColumnHeaders`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#displayedcolumnheaders)

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:254

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`hasFilter`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#hasfilter)

***

### initCatalogControlHeader

#### Get Signature

```ts
get initCatalogControlHeader(): Map<string, ControlHeader>;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:175

##### Returns

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/api/stores/index.md#controlheader)>

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`initCatalogControlHeader`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#initcatalogcontrolheader)

***

### initCatalogFilterRequest

#### Get Signature

```ts
get initCatalogFilterRequest(): ICatalogFilterRequest;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:198

##### Returns

`ICatalogFilterRequest`

***

### isFileBasedCatalog

#### Get Signature

```ts
get isFileBasedCatalog(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:240

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`isFileBasedCatalog`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#isfilebasedcatalog)

***

### isLoadingOntoImage

#### Get Signature

```ts
get isLoadingOntoImage(): boolean;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:171

##### Returns

`boolean`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`isLoadingOntoImage`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#isloadingontoimage)

***

### regionSelected

#### Get Signature

```ts
get regionSelected(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:198

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`regionSelected`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#regionselected)

***

### selectedData

#### Get Signature

```ts
get selectedData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:212

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`selectedData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#selecteddata)

***

### shouldUpdateData

#### Get Signature

```ts
get shouldUpdateData(): boolean;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:244

##### Returns

`boolean`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`shouldUpdateData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#shouldupdatedata)

***

### systemCoordinateMap

#### Get Signature

```ts
get systemCoordinateMap(): Map<CatalogSystemType, {
  x: CatalogOverlay;
  y: CatalogOverlay;
}>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:98

##### Returns

`Map`\<[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md), \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
}>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`systemCoordinateMap`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#systemcoordinatemap)

***

### tableColumnWidths

#### Get Signature

```ts
get tableColumnWidths(): (number | null | undefined)[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:244

##### Returns

(`number` | `null` | `undefined`)\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`tableColumnWidths`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#tablecolumnwidths)

***

### updateRequestDataSize

#### Get Signature

```ts
get updateRequestDataSize(): ICatalogFilterRequest;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:224

##### Returns

`ICatalogFilterRequest`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`updateRequestDataSize`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#updaterequestdatasize)

## Methods

### clearData()

```ts
clearData(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:102

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`clearData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#cleardata)

***

### get1DPlotData()

```ts
get1DPlotData(column): object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:136

#### Parameters

##### column

`string`

#### Returns

`object`

##### headerInfo

```ts
headerInfo: ICatalogHeader;
```

##### wcsData?

```ts
wcsData?: TypedArray;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`get1DPlotData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#get1dplotdata)

***

### get2DPlotData()

```ts
get2DPlotData(
   xColumnName, 
   yColumnName, 
   columnsData
): object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:117

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### columnsData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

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
xHeaderInfo: ICatalogHeader;
```

##### yHeaderInfo

```ts
yHeaderInfo: ICatalogHeader;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`get2DPlotData`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#get2dplotdata)

***

### getOriginIndices()

```ts
getOriginIndices(selectedPointIndices): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:332

#### Parameters

##### selectedPointIndices

`number`\[]

#### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`getOriginIndices`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#getoriginindices)

***

### getSortedIndices()

```ts
getSortedIndices(selectedPointIndices): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:319

#### Parameters

##### selectedPointIndices

`number`\[]

#### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`getSortedIndices`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#getsortedindices)

***

### getUserFilters()

```ts
getUserFilters(): FilterConfig[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:149

#### Returns

`FilterConfig`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`getUserFilters`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#getuserfilters)

***

### resetCatalogFilterRequest()

```ts
resetCatalogFilterRequest(): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:146

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`resetCatalogFilterRequest`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#resetcatalogfilterrequest)

***

### resetFilterRequest()

```ts
resetFilterRequest(): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:157

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`resetFilterRequest`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#resetfilterrequest)

***

### resetUserFilters()

```ts
resetUserFilters(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:400

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`resetUserFilters`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#resetuserfilters)

***

### setCatalogCoordinateSystem()

```ts
setCatalogCoordinateSystem(catalogSystem): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:301

#### Parameters

##### catalogSystem

[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setCatalogCoordinateSystem`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setcatalogcoordinatesystem)

***

### setCatalogHeader()

```ts
setCatalogHeader(catalogHeader): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:69

#### Parameters

##### catalogHeader

`CatalogHeader`\[]

#### Returns

`void`

***

### setColumnFilter()

```ts
setColumnFilter(filter, columnName): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:262

#### Parameters

##### filter

`string`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setColumnFilter`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setcolumnfilter)

***

### setHeaderDisplay()

```ts
setHeaderDisplay(isVisible, columnName): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:282

#### Parameters

##### isVisible

`boolean`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setHeaderDisplay`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setheaderdisplay)

***

### setIsUpdateColumn()

```ts
setIsUpdateColumn(isUpdateColumn): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:315

#### Parameters

##### isUpdateColumn

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setIsUpdateColumn`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setisupdatecolumn)

***

### setLoadingDataStatus()

```ts
setLoadingDataStatus(isLoading): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:293

#### Parameters

##### isLoading

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setLoadingDataStatus`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setloadingdatastatus)

***

### setMaxRows()

```ts
setMaxRows(maxRows): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:193

#### Parameters

##### maxRows

`number`

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setMaxRows`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setmaxrows)

***

### setNumVisibleRows()

```ts
setNumVisibleRows(val): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:138

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setProgress()

```ts
setProgress(val): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:311

#### Parameters

##### val

`number`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setProgress`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setprogress)

***

### setSelectedPointIndices()

```ts
setSelectedPointIndices(pointIndices, shouldAutoPanZoom): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:348

#### Parameters

##### pointIndices

`number`\[]

##### shouldAutoPanZoom

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setSelectedPointIndices`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setselectedpointindices)

***

### setSortingInfo()

```ts
setSortingInfo(columnName, sortingType): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:167

#### Parameters

##### columnName

`string`

##### sortingType

`any`

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setSortingInfo`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setsortinginfo)

***

### setSubsetEndIndex()

```ts
setSubsetEndIndex(val): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:142

#### Parameters

##### val

`number`

#### Returns

`void`

***

### setTableColumnWidth()

```ts
setTableColumnWidth(width, columnName): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:275

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setTableColumnWidth`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#settablecolumnwidth)

***

### setUpdateMode()

```ts
setUpdateMode(mode): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:289

#### Parameters

##### mode

[`CatalogUpdateMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogUpdateMode.md)

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setUpdateMode`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setupdatemode)

***

### setUpdatingDataStream()

```ts
setUpdatingDataStream(isUpdating): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:297

#### Parameters

##### isUpdating

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`setUpdatingDataStream`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#setupdatingdatastream)

***

### setUserFilter()

```ts
setUserFilter(catalogFilterRequest): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:65

#### Parameters

##### catalogFilterRequest

`CatalogFilterRequest`

#### Returns

`void`

***

### updateCatalogData()

```ts
updateCatalogData(catalogFilter, catalogData): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:96

#### Parameters

##### catalogFilter

`CatalogFilterResponse`

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`void`

***

### updateTableStatus()

```ts
updateTableStatus(isEnabled): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:258

#### Parameters

##### isEnabled

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`updateTableStatus`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#updatetablestatus)

***

### getCatalogSystem()

```ts
static getCatalogSystem(system): CatalogSystemType;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:106

#### Parameters

##### system

`string` | `null` | `undefined`

#### Returns

[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md).[`getCatalogSystem`](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md#getcatalogsystem)
