> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: FilterableTableComponentProps

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:19](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L19)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L43)

#### Returns

`void`

***

### catalogType?

```ts
catalogType?: CatalogType;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:42](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L42)

***

### columnHeaders

```ts
columnHeaders: $Properties[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:22](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L22)

***

### columnWidths?

```ts
columnWidths?: number[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:24](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L24)

***

### dataset

```ts
dataset: Map<number, ProcessedColumnData>;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:20](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L20)

***

### filter?

```ts
filter?: Map<string, ControlHeader>;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:21](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L21)

***

### flipRowSelection?

```ts
flipRowSelection?: (rowIndex) => void;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L35)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:25](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L25)

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:23](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L23)

***

### onCompleteRender?

```ts
onCompleteRender?: () => void;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L41)

#### Returns

`void`

***

### onViewportChange?

```ts
onViewportChange?: () => void;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:31](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L31)

#### Returns

`void`

***

### selectedDataIndex?

```ts
selectedDataIndex?: number[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:26](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L26)

***

### shouldDisableSort?

```ts
shouldDisableSort?: boolean;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L37)

***

### shouldShowSelectedData?

```ts
shouldShowSelectedData?: boolean;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:27](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L27)

***

### sortedIndexMap?

```ts
sortedIndexMap?: number[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:39](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L39)

***

### sortedIndices?

```ts
sortedIndices?: number[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:40](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L40)

***

### sortingInfo?

```ts
sortingInfo?: object;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:36](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L36)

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
tableHeaders?: $Properties[];
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L38)

***

### updateByInfiniteScroll?

```ts
updateByInfiniteScroll?: (rowIndexEnd) => void;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:30](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L30)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:29](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L29)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L33)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L34)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:32](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L32)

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

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:28](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/components/Shared/Tables/FilterableTableComponent.tsx#L28)

#### Parameters

##### ref

`Table`

#### Returns

`void`
