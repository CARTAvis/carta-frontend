> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SpectralLineQueryWidgetStore

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:110

## Constructors

### Constructor

```ts
new SpectralLineQueryWidgetStore(): SpectralLineQueryWidgetStore;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:589

#### Returns

`SpectralLineQueryWidgetStore`

## Properties

### columnHeaders

```ts
columnHeaders: ICatalogHeader[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:118

***

### controlHeader

```ts
controlHeader: Map<string, ControlHeader>;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:129

***

### filteredRowIndexes

```ts
filteredRowIndexes: number[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:124

***

### filterResult

```ts
filterResult: Map<number, ProcessedColumnData>;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:123

***

### intensityLimitEnabled

```ts
intensityLimitEnabled: boolean;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:115

***

### intensityLimitValue

```ts
intensityLimitValue: number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:116

***

### isQuerying

```ts
isQuerying: boolean;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:117

***

### numDataRows

```ts
numDataRows: number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:127

***

### query

```ts
query: any;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:263

***

### queryRange

```ts
queryRange: NumberRange;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:112

***

### queryRangeByCenter

```ts
queryRangeByCenter: NumberRange;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:113

***

### queryRangeType

```ts
queryRangeType: SpectralLineQueryRangeType;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:111

***

### queryResultTableRef

```ts
queryResultTableRef: any;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:121

***

### queryUnit

```ts
queryUnit: SpectralLineQueryUnit;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:114

***

### redshiftInput

```ts
redshiftInput: number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:120

***

### redshiftType

```ts
redshiftType: RedshiftType;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:119

***

### selectedSpectralProfilerID

```ts
selectedSpectralProfilerID: string;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:128

***

### sortedIndexMap

```ts
sortedIndexMap: number[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:131

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:130

#### columnName

```ts
columnName: string;
```

#### sortingType

```ts
sortingType: any;
```

## Accessors

### displayedColumnHeaders

#### Get Signature

```ts
get displayedColumnHeaders(): ICatalogHeader[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:410

##### Returns

`ICatalogHeader`\[]

***

### filters

#### Get Signature

```ts
get filters(): string[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:430

##### Returns

`string`\[]

***

### fullRowIndexes

#### Get Signature

```ts
get fullRowIndexes(): number[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:398

##### Returns

`number`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:394

##### Returns

`boolean`

***

### numSelectedLines

#### Get Signature

```ts
get numSelectedLines(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:420

##### Returns

`number`

***

### numVisibleRows

#### Get Signature

```ts
get numVisibleRows(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:402

##### Returns

`number`

***

### redshiftFactor

#### Get Signature

```ts
get redshiftFactor(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:406

##### Returns

`number`

***

### resultTableColumnWidths

#### Get Signature

```ts
get resultTableColumnWidths(): number[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:447

##### Returns

`number`\[]

***

### resultTableInfo

#### Get Signature

```ts
get resultTableInfo(): string;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:440

##### Returns

`string`

## Methods

### filter()

```ts
filter(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:329

#### Returns

`void`

***

### getSelectedLines()

```ts
getSelectedLines(): SpectralLine[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:457

#### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/SpectralLine.md)\[]

***

### initSortedIndexMap()

```ts
initSortedIndexMap(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:390

#### Returns

`void`

***

### resetFilter()

```ts
resetFilter(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:363

#### Returns

`void`

***

### selectSingleLine()

```ts
selectSingleLine(rowIndex): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:196

#### Parameters

##### rowIndex

`number`

#### Returns

`void`

***

### setColumnFilter()

```ts
setColumnFilter(filterInput, columnName): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:314

#### Parameters

##### filterInput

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:160

#### Parameters

##### val

`boolean`

##### columnName

`string`

#### Returns

`void`

***

### setIntensityLimitValue()

```ts
setIntensityLimitValue(intensityLimitValue): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:156

#### Parameters

##### intensityLimitValue

`number`

#### Returns

`void`

***

### setQueryRange()

```ts
setQueryRange(queryRange): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:140

#### Parameters

##### queryRange

`NumberRange`

#### Returns

`void`

***

### setQueryRangeByCenter()

```ts
setQueryRangeByCenter(queryRange): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:144

#### Parameters

##### queryRange

`NumberRange`

#### Returns

`void`

***

### setQueryRangeType()

```ts
setQueryRangeType(queryRangeType): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:136

#### Parameters

##### queryRangeType

[`SpectralLineQueryRangeType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SpectralLineQueryRangeType.md)

#### Returns

`void`

***

### setQueryResultTableRef()

```ts
setQueryResultTableRef(ref): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:192

#### Parameters

##### ref

`Table2`

#### Returns

`void`

***

### setQueryUnit()

```ts
setQueryUnit(queryUnit): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:148

#### Parameters

##### queryUnit

[`SpectralLineQueryUnit`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/SpectralLineQueryUnit.md)

#### Returns

`void`

***

### setRedshiftInput()

```ts
setRedshiftInput(input): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:175

#### Parameters

##### input

`number`

#### Returns

`void`

***

### setRedshiftType()

```ts
setRedshiftType(redshiftType): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:167

#### Parameters

##### redshiftType

[`RedshiftType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RedshiftType.md)

#### Returns

`void`

***

### setResultTableColumnWidth()

```ts
setResultTableColumnWidth(width, columnName): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:374

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

***

### setSelectedSpectralProfiler()

```ts
setSelectedSpectralProfiler(widgetID): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:214

#### Parameters

##### widgetID

`string`

#### Returns

`void`

***

### setSortingInfo()

```ts
setSortingInfo(columnName, sortingType): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:381

#### Parameters

##### columnName

`string`

##### sortingType

`SortingType`

#### Returns

`void`

***

### toggleIntensityLimit()

```ts
toggleIntensityLimit(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:152

#### Returns

`void`

***

### updateSortedIndexMap()

```ts
updateSortedIndexMap(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:386

#### Returns

`void`
