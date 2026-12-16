> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Abstract Class: AbstractCatalogProfileStore

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:17

## Extended by

- [`CatalogProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogProfileStore.md)
- [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/api/stores/classes/CatalogOnlineQueryProfileStore.md)

## Constructors

### Constructor

```ts
new AbstractCatalogProfileStore(catalogType, catalogData): AbstractCatalogProfileStore;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:77

#### Parameters

##### catalogType

[`CatalogType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogType.md)

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`AbstractCatalogProfileStore`

## Properties

### catalogControlHeader

```ts
abstract catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:25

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

***

### catalogFilterRequest

```ts
catalogFilterRequest: ICatalogFilterRequest = {};
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:39

***

### catalogHeader

```ts
abstract catalogHeader: CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:24

***

### catalogInfo

```ts
abstract catalogInfo: CatalogInfo;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:23

***

### catalogType

```ts
catalogType: CatalogType = CatalogType.SIMBAD;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:38

***

### filterDataSize

```ts
filterDataSize: number | undefined = undefined;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:46

***

### filterIndexMap

```ts
filterIndexMap: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:54

***

### isLoadingData

```ts
isLoadingData: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:37

***

### isUpdateColumnMode

```ts
isUpdateColumnMode: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:55

***

### isUpdatingDataStream

```ts
isUpdatingDataStream: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:48

***

### numVisibleRows

```ts
abstract numVisibleRows: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:26

***

### progress

```ts
progress: number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:47

***

### selectedPointIndices

```ts
selectedPointIndices: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:51

***

### shouldUpdateTableView

```ts
shouldUpdateTableView: boolean = false;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:49

***

### sortedIndexMap

```ts
sortedIndexMap: number[] = [];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:53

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

***

### updateMode

```ts
updateMode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:50

***

### COORDINATE_SYSTEM_NAME

```ts
readonly static COORDINATE_SYSTEM_NAME: Map<CatalogSystemType, string>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:58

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

***

### autoScrollRowNumber

#### Get Signature

```ts
get autoScrollRowNumber(): Region;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:232

##### Returns

`Region`

***

### catalogData

#### Get Signature

```ts
get catalogData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:83

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

***

### catalogFileId

#### Get Signature

```ts
get catalogFileId(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:190

##### Returns

`number`

***

### catalogOriginalData

#### Get Signature

```ts
get catalogOriginalData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:94

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

***

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): CatalogHeader[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:202

##### Returns

`CatalogHeader`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:254

##### Returns

`boolean`

***

### initCatalogControlHeader

#### Get Signature

```ts
get abstract initCatalogControlHeader(): Map<string, ControlHeader>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:28

##### Returns

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/api/stores/index.md#controlheader)>

***

### isFileBasedCatalog

#### Get Signature

```ts
get isFileBasedCatalog(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:240

##### Returns

`boolean`

***

### isLoadingOntoImage

#### Get Signature

```ts
get abstract isLoadingOntoImage(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:33

##### Returns

`boolean`

***

### regionSelected

#### Get Signature

```ts
get regionSelected(): number;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:198

##### Returns

`number`

***

### selectedData

#### Get Signature

```ts
get selectedData(): Map<number, ProcessedColumnData>;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:212

##### Returns

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

***

### shouldUpdateData

#### Get Signature

```ts
get abstract shouldUpdateData(): boolean;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:31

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:98

##### Returns

`Map`\<[`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md), \{
`x`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
`y`: [`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md);
}>

***

### tableColumnWidths

#### Get Signature

```ts
get tableColumnWidths(): (number | null | undefined)[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:244

##### Returns

(`number` | `null` | `undefined`)\[]

***

### updateRequestDataSize

#### Get Signature

```ts
get abstract updateRequestDataSize(): any;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:30

##### Returns

`any`

## Methods

### clearData()

```ts
clearData(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:102

#### Returns

`void`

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

***

### getUserFilters()

```ts
getUserFilters(): FilterConfig[];
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:149

#### Returns

`FilterConfig`\[]

***

### resetCatalogFilterRequest()

```ts
abstract resetCatalogFilterRequest(): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:32

#### Returns

`void`

***

### resetFilterRequest()

```ts
abstract resetFilterRequest(filterConfigs?): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:29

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:400

#### Returns

`void`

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

***

### setMaxRows()

```ts
abstract setMaxRows(maxRows): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:34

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:311

#### Parameters

##### val

`number`

#### Returns

`void`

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

***

### setSortingInfo()

```ts
abstract setSortingInfo(
   columnName, 
   sortingType, 
   columnIndex?
): void;
```

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:35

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:275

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

Defined in: models/AbstractCatalogProfile/AbstractCatalogProfile.ts:289

#### Parameters

##### mode

[`CatalogUpdateMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogUpdateMode.md)

#### Returns

`void`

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
