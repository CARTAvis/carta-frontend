> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: FilterableTableComponentProps

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:28

## Constructors

### Constructor

```ts
new FilterableTableComponentProps(): FilterableTableComponentProps;
```

#### Returns

`FilterableTableComponentProps`

## Properties

### applyFilterWithEnter?

```ts
applyFilterWithEnter?: () => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:51

#### Returns

`void`

***

### catalogType?

```ts
catalogType?: CatalogType;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:50

***

### columnHeaders

```ts
columnHeaders: ICatalogHeader[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:31

***

### columnWidths?

```ts
columnWidths?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:33

***

### dataset

```ts
dataset: Map<number, ProcessedColumnData>;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:29

***

### disableSort?

```ts
disableSort?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:45

***

### filter?

```ts
filter?: Map<string, ControlHeader>;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:30

***

### flipRowSelection?

```ts
flipRowSelection?: (rowIndex) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:43

#### Parameters

##### rowIndex

`number`

#### Returns

`void`

***

### loadingCell?

```ts
loadingCell?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:34

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:32

***

### onCompleteRender?

```ts
onCompleteRender?: () => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:49

#### Returns

`void`

***

### selectedDataIndex?

```ts
selectedDataIndex?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:35

***

### showSelectedData?

```ts
showSelectedData?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:36

***

### sortedIndexMap?

```ts
sortedIndexMap?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:47

***

### sortedIndices?

```ts
sortedIndices?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:48

***

### sortingInfo?

```ts
sortingInfo?: object;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:44

#### columnName

```ts
columnName: string;
```

#### sortingType

```ts
sortingType: SortingType;
```

***

### tableHeaders?

```ts
tableHeaders?: ICatalogHeader[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:46

***

### updateByInfiniteScroll?

```ts
updateByInfiniteScroll?: (rowIndexEnd) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:39

#### Parameters

##### rowIndexEnd

`number`

#### Returns

`void`

***

### updateColumnFilter?

```ts
updateColumnFilter?: (value, columnName) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:38

#### Parameters

##### value

`string`

##### columnName

`string`

#### Returns

`void`

***

### updateSelectedRow?

```ts
updateSelectedRow?: (dataIndex) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:41

#### Parameters

##### dataIndex

`number`\[]

#### Returns

`void`

***

### updateSortRequest?

```ts
updateSortRequest?: (columnName, sortingType, columnIndex) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:42

#### Parameters

##### columnName

`string`

##### sortingType

`SortingType`

##### columnIndex

`number`

#### Returns

`void`

***

### updateTableColumnWidth?

```ts
updateTableColumnWidth?: (width, columnName) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:40

#### Parameters

##### width

`number`

##### columnName

`string`

#### Returns

`void`

***

### updateTableRef?

```ts
updateTableRef?: (ref) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:37

#### Parameters

##### ref

`Table2`

#### Returns

`void`
