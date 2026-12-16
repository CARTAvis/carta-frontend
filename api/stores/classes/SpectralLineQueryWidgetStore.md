> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: SpectralLineQueryWidgetStore

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:71

## Constructors

### Constructor

```ts
new SpectralLineQueryWidgetStore(): SpectralLineQueryWidgetStore;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:551

#### Returns

`SpectralLineQueryWidgetStore`

## Properties

### columnHeaders

```ts
columnHeaders: ICatalogHeader[] = [];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:79

***

### controlHeader

```ts
controlHeader: Map<string, ControlHeader>;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:90

***

### filteredRowIndexes

```ts
filteredRowIndexes: number[] = [];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:85

***

### filterResult

```ts
filterResult: Map<number, ProcessedColumnData>;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:84

***

### intensityLimitValue

```ts
intensityLimitValue: number = -5;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:77

***

### isIntensityLimitEnabled

```ts
isIntensityLimitEnabled: boolean = true;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:76

***

### isQuerying

```ts
isQuerying: boolean = false;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:78

***

### numDataRows

```ts
numDataRows: number = 0;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:88

***

### query

```ts
query: any;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:225

***

### queryRange

```ts
queryRange: NumberRange;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:73

***

### queryRangeByCenter

```ts
queryRangeByCenter: NumberRange;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:74

***

### queryRangeType

```ts
queryRangeType: SpectralLineQueryRangeType = SpectralLineQueryRangeType.Range;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:72

***

### queryResultTableRef

```ts
queryResultTableRef: any = undefined;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:82

***

### queryUnit

```ts
queryUnit: SpectralLineQueryUnit = SpectralLineQueryUnit.MHz;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:75

***

### redshiftInput

```ts
redshiftInput: number = 0;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:81

***

### redshiftType

```ts
redshiftType: RedshiftType = RedshiftType.V;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:80

***

### selectedSpectralProfilerID

```ts
selectedSpectralProfilerID: string | undefined;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:89

***

### sortedIndexMap

```ts
sortedIndexMap: number[] = [];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:92

***

### sortingInfo

```ts
sortingInfo: object;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:91

#### columnName

```ts
columnName: string | null;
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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:372

##### Returns

`ICatalogHeader`\[]

***

### filters

#### Get Signature

```ts
get filters(): string[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:392

##### Returns

`string`\[]

***

### fullRowIndexes

#### Get Signature

```ts
get fullRowIndexes(): number[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:360

##### Returns

`number`\[]

***

### hasFilter

#### Get Signature

```ts
get hasFilter(): boolean;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:356

##### Returns

`boolean`

***

### numSelectedLines

#### Get Signature

```ts
get numSelectedLines(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:382

##### Returns

`number`

***

### numVisibleRows

#### Get Signature

```ts
get numVisibleRows(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:364

##### Returns

`number`

***

### redshiftFactor

#### Get Signature

```ts
get redshiftFactor(): number;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:368

##### Returns

`number`

***

### resultTableColumnWidths

#### Get Signature

```ts
get resultTableColumnWidths(): (number | null | undefined)[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:409

##### Returns

(`number` | `null` | `undefined`)\[]

***

### resultTableInfo

#### Get Signature

```ts
get resultTableInfo(): string;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:402

##### Returns

`string`

## Methods

### dispose()

```ts
dispose(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:566

#### Returns

`void`

***

### filter()

```ts
filter(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:291

#### Returns

`void`

***

### getSelectedLines()

```ts
getSelectedLines(): SpectralLine[];
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:419

#### Returns

[`SpectralLine`](https://cartavis.org/carta-frontend/api/stores/interfaces/SpectralLine.md)\[]

***

### initSortedIndexMap()

```ts
initSortedIndexMap(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:352

#### Returns

`void`

***

### resetFilter()

```ts
resetFilter(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:325

#### Returns

`void`

***

### selectSingleLine()

```ts
selectSingleLine(rowIndex): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:158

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:276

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
setHeaderDisplay(isDisplayed, columnName): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:122

#### Parameters

##### isDisplayed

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:118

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:102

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:106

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:98

#### Parameters

##### queryRangeType

[`SpectralLineQueryRangeType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralLineQueryRangeType.md)

#### Returns

`void`

***

### setQueryResultTableRef()

```ts
setQueryResultTableRef(ref): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:154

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:110

#### Parameters

##### queryUnit

[`SpectralLineQueryUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralLineQueryUnit.md)

#### Returns

`void`

***

### setRedshiftInput()

```ts
setRedshiftInput(input): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:137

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:129

#### Parameters

##### redshiftType

[`RedshiftType`](https://cartavis.org/carta-frontend/api/enums/enumerations/RedshiftType.md)

#### Returns

`void`

***

### setResultTableColumnWidth()

```ts
setResultTableColumnWidth(width, columnName): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:336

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:176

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

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:343

#### Parameters

##### columnName

`string`

##### sortingType

`any`

#### Returns

`void`

***

### toggleIntensityLimit()

```ts
toggleIntensityLimit(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:114

#### Returns

`void`

***

### updateSortedIndexMap()

```ts
updateSortedIndexMap(): void;
```

Defined in: stores/Widgets/SpectralLineQueryWidgetStore/SpectralLineQueryWidgetStore.ts:348

#### Returns

`void`
