> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Abstract Class: AbstractCatalogProfileStore

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:48

## Extended by

- [`CatalogProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogProfileStore.md)
- [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogOnlineQueryProfileStore.md)

## Constructors

### Constructor

```ts
new AbstractCatalogProfileStore(catalogType, catalogData): AbstractCatalogProfileStore;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:103

#### Parameters

##### catalogType

[`CatalogType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogType.md)

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`AbstractCatalogProfileStore`

## Properties

### catalogControlHeader

```ts
abstract catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:56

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

***

### catalogFilterRequest

```ts
catalogFilterRequest: ICatalogFilterRequest;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:70

***

### catalogHeader

```ts
abstract catalogHeader: CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:55

***

### catalogInfo

```ts
abstract catalogInfo: CatalogInfo;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:54

***

### catalogType

```ts
catalogType: CatalogType;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:69

***

### filterDataSize

```ts
filterDataSize: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:72

***

### filterIndexMap

```ts
filterIndexMap: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:80

***

### isUpdateColumnMode

```ts
isUpdateColumnMode: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:81

***

### loadingData

```ts
loadingData: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:68

***

### numVisibleRows

```ts
abstract numVisibleRows: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:57

***

### progress

```ts
progress: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:73

***

### selectedPointIndices

```ts
selectedPointIndices: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:77

***

### sortedIndexMap

```ts
sortedIndexMap: number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:79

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

***

### updateMode

```ts
updateMode: CatalogUpdateMode;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:76

***

### updateTableView

```ts
updateTableView: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:75

***

### updatingDataStream

```ts
updatingDataStream: boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:74

***

### CoordinateSystemName

```ts
readonly static CoordinateSystemName: Map<CatalogSystemType, string>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:84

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

***

### autoScrollRowNumber

#### Get Signature

```ts
get autoScrollRowNumber(): Region;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:266

##### Returns

`Region`

***

### catalogData

#### Get Signature

```ts
get catalogData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:117

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:224

##### Returns

`number`

***

### catalogOriginalData

#### Get Signature

```ts
get catalogOriginalData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:128

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

***

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:236

##### Returns

`CatalogHeader`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:288

##### Returns

`boolean`

***

### initCatalogControlHeader

#### Get Signature

```ts
get abstract initCatalogControlHeader(): Map<string, ControlHeader>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:59

##### Returns

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#controlheader)>

***

### isFileBasedCatalog

#### Get Signature

```ts
get isFileBasedCatalog(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:274

##### Returns

`boolean`

***

### loadOntoImage

#### Get Signature

```ts
get abstract loadOntoImage(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:64

##### Returns

`boolean`

***

### regionSelected

#### Get Signature

```ts
get regionSelected(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:232

##### Returns

`number`

***

### selectedData

#### Get Signature

```ts
get selectedData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:246

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

***

### shouldUpdateData

#### Get Signature

```ts
get abstract shouldUpdateData(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:62

##### Returns

`boolean`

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

***

### tableColumnWidths

#### Get Signature

```ts
get tableColumnWidths(): number[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:278

##### Returns

`number`\[]

***

### updateRequestDataSize

#### Get Signature

```ts
get abstract updateRequestDataSize(): any;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:61

##### Returns

`any`

## Methods

### clearData()

```ts
clearData(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:136

#### Returns

`void`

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

***

### getUserFilters()

```ts
getUserFilters(): FilterConfig[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:183

#### Returns

`FilterConfig`\[]

***

### resetCatalogFilterRequest()

```ts
abstract resetCatalogFilterRequest(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:63

#### Returns

`void`

***

### resetFilterRequest()

```ts
abstract resetFilterRequest(filterConfigs?): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:60

#### Parameters

##### filterConfigs?

`FilterConfig`\[]

#### Returns

`void`

***

### resetUserFilters()

```ts
resetUserFilters(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:431

#### Returns

`void`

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

***

### setMaxRows()

```ts
abstract setMaxRows(maxRows): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:65

#### Parameters

##### maxRows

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

***

### setSortingInfo()

```ts
abstract setSortingInfo(
   columnName, 
   sortingType, 
   columnIndex?
): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:66

#### Parameters

##### columnName

`string`

##### sortingType

`SortingType`

##### columnIndex?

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
