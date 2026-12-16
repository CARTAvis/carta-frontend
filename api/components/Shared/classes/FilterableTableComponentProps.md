> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: FilterableTableComponentProps

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:21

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

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:44

#### Returns

`void`

***

### catalogType?

```ts
catalogType?: CatalogType;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:43

***

### columnHeaders

```ts
columnHeaders: ICatalogHeader[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:24

***

### columnWidths?

```ts
columnWidths?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:26

***

### dataset

```ts
dataset: Map<number, ProcessedColumnData>;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:22

***

### filter?

```ts
filter?: Map<string, ControlHeader>;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:23

***

### flipRowSelection?

```ts
flipRowSelection?: (rowIndex) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:36

#### Parameters

##### rowIndex

`number`

#### Returns

`void`

***

### isLoadingCell?

```ts
isLoadingCell?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:27

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:25

***

### onCompleteRender?

```ts
onCompleteRender?: () => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:42

#### Returns

`void`

***

### selectedDataIndex?

```ts
selectedDataIndex?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:28

***

### shouldDisableSort?

```ts
shouldDisableSort?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:38

***

### shouldShowSelectedData?

```ts
shouldShowSelectedData?: boolean;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:29

***

### sortedIndexMap?

```ts
sortedIndexMap?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:40

***

### sortedIndices?

```ts
sortedIndices?: number[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:41

***

### sortingInfo?

```ts
sortingInfo?: object;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:37

#### columnName

```ts
columnName: string;
```

#### sortingType

```ts
sortingType: any;
```

***

### tableHeaders?

```ts
tableHeaders?: ICatalogHeader[];
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:39

***

### updateByInfiniteScroll?

```ts
updateByInfiniteScroll?: (rowIndexEnd) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:32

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

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:31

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

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:34

#### Parameters

##### dataIndex

`number`\[]

#### Returns

`void`

***

### updateSortRequest?

```ts
updateSortRequest?: (columnName, sortingType) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:35

#### Parameters

##### columnName

`string`

##### sortingType

`any`

#### Returns

`void`

***

### updateTableColumnWidth?

```ts
updateTableColumnWidth?: (width, columnName) => void;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:33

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

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:30

#### Parameters

##### ref

`Table2`

#### Returns

`void`
