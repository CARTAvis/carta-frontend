> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogProfileStore

Defined in: stores/Catalog/CatalogProfileStore.ts:24

## Extends

- [`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md)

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

Defined in: stores/Catalog/CatalogProfileStore.ts:39

#### Parameters

##### catalogInfo

[`CatalogInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/CatalogInfo.md)

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

##### catalogType?

[`CatalogType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogType.md) = `CatalogType.FILE`

#### Returns

`CatalogProfileStore`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#constructor)

## Properties

### catalogControlHeader

```ts
catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:33

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogcontrolheader)

***

### catalogCoordinateSystem

```ts
catalogCoordinateSystem: object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:71

#### coordinate

```ts
coordinate: object;
```

##### coordinate.x

```ts
x: CatalogOverlay;
```

##### coordinate.y

```ts
y: CatalogOverlay;
```

#### epoch

```ts
epoch: string;
```

#### equinox

```ts
equinox: string;
```

#### system

```ts
system: CatalogSystemType;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogCoordinateSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogcoordinatesystem)

***

### catalogFilterRequest

```ts
catalogFilterRequest: ICatalogFilterRequest;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:70

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogFilterRequest`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogfilterrequest)

***

### catalogHeader

```ts
catalogHeader: CatalogHeader[];
```

Defined in: stores/Catalog/CatalogProfileStore.ts:34

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogHeader`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogheader)

***

### catalogInfo

```ts
catalogInfo: CatalogInfo;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:32

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#cataloginfo)

***

### catalogType

```ts
catalogType: CatalogType;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:69

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogType`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogtype)

***

### filterDataSize

```ts
filterDataSize: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:72

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`filterDataSize`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#filterdatasize)

***

### filterIndexMap

```ts
filterIndexMap: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:80

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`filterIndexMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#filterindexmap)

***

### isUpdateColumnMode

```ts
isUpdateColumnMode: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:81

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`isUpdateColumnMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#isupdatecolumnmode)

***

### loadingData

```ts
loadingData: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:68

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`loadingData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#loadingdata)

***

### maxRows

```ts
maxRows: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:37

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:35

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`numVisibleRows`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#numvisiblerows)

***

### progress

```ts
progress: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:73

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`progress`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#progress)

***

### selectedPointIndices

```ts
selectedPointIndices: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:77

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`selectedPointIndices`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#selectedpointindices)

***

### sortedIndexMap

```ts
sortedIndexMap: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:79

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`sortedIndexMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#sortedindexmap)

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:78

#### columnName

```ts
columnName: string;
```

#### sortingType

```ts
sortingType: any;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`sortingInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#sortinginfo)

***

### subsetEndIndex

```ts
subsetEndIndex: number;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:36

***

### updateMode

```ts
updateMode: CatalogUpdateMode;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:76

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`updateMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#updatemode)

***

### updateTableView

```ts
updateTableView: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:75

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`updateTableView`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#updatetableview)

***

### updatingDataStream

```ts
updatingDataStream: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:74

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`updatingDataStream`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#updatingdatastream)

***

### CoordinateSystemName

```ts
readonly static CoordinateSystemName: Map<CatalogSystemType, string>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:84

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`CoordinateSystemName`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#coordinatesystemname)

***

### InitTableRows

```ts
readonly static InitTableRows: 50 = 50;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:25

## Accessors

### activedSystem

#### Get Signature

```ts
get activedSystem(): object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:228

##### Returns

`object`

###### x

```ts
x: CatalogOverlay;
```

###### y

```ts
y: CatalogOverlay;
```

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`activedSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#activedsystem)

***

### autoScrollRowNumber

#### Get Signature

```ts
get autoScrollRowNumber(): Region;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:266

##### Returns

`Region`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`autoScrollRowNumber`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#autoscrollrownumber)

***

### catalogData

#### Get Signature

```ts
get catalogData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:117

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogdata)

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:224

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogFileId`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogfileid)

***

### catalogOriginalData

#### Get Signature

```ts
get catalogOriginalData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:128

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`catalogOriginalData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#catalogoriginaldata)

***

### columnIndices

#### Get Signature

```ts
get columnIndices(): number[];
```

Defined in: stores/Catalog/CatalogProfileStore.ts:270

##### Returns

`number`\[]

***

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:236

##### Returns

`CatalogHeader`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`displayedColumnHeaders`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#displayedcolumnheaders)

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:288

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`hasFilter`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#hasfilter)

***

### initCatalogControlHeader

#### Get Signature

```ts
get initCatalogControlHeader(): Map<string, ControlHeader>;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:193

##### Returns

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#controlheader)>

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`initCatalogControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#initcatalogcontrolheader)

***

### initCatalogFilterRequest

#### Get Signature

```ts
get initCatalogFilterRequest(): ICatalogFilterRequest;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:216

##### Returns

`ICatalogFilterRequest`

***

### isFileBasedCatalog

#### Get Signature

```ts
get isFileBasedCatalog(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:274

##### Returns

`boolean`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`isFileBasedCatalog`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#isfilebasedcatalog)

***

### loadOntoImage

#### Get Signature

```ts
get loadOntoImage(): boolean;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:189

##### Returns

`boolean`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`loadOntoImage`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#loadontoimage)

***

### regionSelected

#### Get Signature

```ts
get regionSelected(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:232

##### Returns

`number`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`regionSelected`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#regionselected)

***

### selectedData

#### Get Signature

```ts
get selectedData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:246

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`selectedData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#selecteddata)

***

### shouldUpdateData

#### Get Signature

```ts
get shouldUpdateData(): boolean;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:262

##### Returns

`boolean`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`shouldUpdateData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#shouldupdatedata)

***

### systemCoordinateMap

#### Get Signature

```ts
get systemCoordinateMap(): Map<CatalogSystemType, {
  x: CatalogOverlay;
  y: CatalogOverlay;
}>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:132

##### Returns

`Map`\<[`CatalogSystemType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogSystemType.md), \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogOverlay.md);
}>

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`systemCoordinateMap`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#systemcoordinatemap)

***

### tableColumnWidths

#### Get Signature

```ts
get tableColumnWidths(): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:278

##### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`tableColumnWidths`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#tablecolumnwidths)

***

### updateRequestDataSize

#### Get Signature

```ts
get updateRequestDataSize(): ICatalogFilterRequest;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:242

##### Returns

`ICatalogFilterRequest`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`updateRequestDataSize`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#updaterequestdatasize)

## Methods

### clearData()

```ts
clearData(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:136

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`clearData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#cleardata)

***

### get1DPlotData()

```ts
get1DPlotData(column): object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:170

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

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`get1DPlotData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#get1dplotdata)

***

### get2DPlotData()

```ts
get2DPlotData(
   xColumnName, 
   yColumnName, 
   columnsData
): object;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:151

#### Parameters

##### xColumnName

`string`

##### yColumnName

`string`

##### columnsData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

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

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`get2DPlotData`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#get2dplotdata)

***

### getOriginIndices()

```ts
getOriginIndices(selectedPointIndices): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:366

#### Parameters

##### selectedPointIndices

`number`\[]

#### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`getOriginIndices`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#getoriginindices)

***

### getSortedIndices()

```ts
getSortedIndices(selectedPointIndices): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:353

#### Parameters

##### selectedPointIndices

`number`\[]

#### Returns

`number`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`getSortedIndices`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#getsortedindices)

***

### getUserFilters()

```ts
getUserFilters(): FilterConfig[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:183

#### Returns

`FilterConfig`\[]

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`getUserFilters`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#getuserfilters)

***

### resetCatalogFilterRequest()

```ts
resetCatalogFilterRequest(): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:164

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`resetCatalogFilterRequest`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#resetcatalogfilterrequest)

***

### resetFilterRequest()

```ts
resetFilterRequest(): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:175

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`resetFilterRequest`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#resetfilterrequest)

***

### resetUserFilters()

```ts
resetUserFilters(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:431

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`resetUserFilters`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#resetuserfilters)

***

### setCatalogCoordinateSystem()

```ts
setCatalogCoordinateSystem(catalogSystem): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:335

#### Parameters

##### catalogSystem

[`CatalogSystemType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogSystemType.md)

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setCatalogCoordinateSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setcatalogcoordinatesystem)

***

### setCatalogHeader()

```ts
setCatalogHeader(catalogHeader): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:87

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:296

#### Parameters

##### filter

`string`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setColumnFilter`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setcolumnfilter)

***

### setHeaderDisplay()

```ts
setHeaderDisplay(val, columnName): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:316

#### Parameters

##### val

`boolean`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setHeaderDisplay`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setheaderdisplay)

***

### setIsUpdateColumn()

```ts
setIsUpdateColumn(val): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:349

#### Parameters

##### val

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setIsUpdateColumn`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setisupdatecolumn)

***

### setLoadingDataStatus()

```ts
setLoadingDataStatus(val): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:327

#### Parameters

##### val

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setLoadingDataStatus`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setloadingdatastatus)

***

### setMaxRows()

```ts
setMaxRows(maxRows): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:211

#### Parameters

##### maxRows

`number`

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setMaxRows`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setmaxrows)

***

### setNumVisibleRows()

```ts
setNumVisibleRows(val): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:156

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:345

#### Parameters

##### val

`number`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setProgress`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setprogress)

***

### setSelectedPointIndices()

```ts
setSelectedPointIndices(pointIndices, autoPanZoom): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:382

#### Parameters

##### pointIndices

`number`\[]

##### autoPanZoom

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setSelectedPointIndices`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setselectedpointindices)

***

### setSortingInfo()

```ts
setSortingInfo(columnName, sortingType): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:185

#### Parameters

##### columnName

`string`

##### sortingType

`SortingType`

#### Returns

`void`

#### Overrides

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setSortingInfo`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setsortinginfo)

***

### setSubsetEndIndex()

```ts
setSubsetEndIndex(val): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:160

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:309

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setTableColumnWidth`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#settablecolumnwidth)

***

### setUpdateMode()

```ts
setUpdateMode(mode): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:323

#### Parameters

##### mode

[`CatalogUpdateMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogUpdateMode.md)

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setUpdateMode`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setupdatemode)

***

### setUpdatingDataStream()

```ts
setUpdatingDataStream(val): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:331

#### Parameters

##### val

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`setUpdatingDataStream`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#setupdatingdatastream)

***

### setUserFilter()

```ts
setUserFilter(catalogFilterRequest): void;
```

Defined in: stores/Catalog/CatalogProfileStore.ts:83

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

Defined in: stores/Catalog/CatalogProfileStore.ts:114

#### Parameters

##### catalogFilter

`CatalogFilterResponse`

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`void`

***

### updateTableStatus()

```ts
updateTableStatus(val): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:292

#### Parameters

##### val

`boolean`

#### Returns

`void`

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`updateTableStatus`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#updatetablestatus)

***

### getCatalogSystem()

```ts
static getCatalogSystem(system): CatalogSystemType;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:140

#### Parameters

##### system

`string`

#### Returns

[`CatalogSystemType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogSystemType.md)

#### Inherited from

[`AbstractCatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md).[`getCatalogSystem`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/AbstractCatalogProfileStore.md#getcatalogsystem)
