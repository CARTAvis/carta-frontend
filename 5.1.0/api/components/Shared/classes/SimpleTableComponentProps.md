> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: SimpleTableComponentProps

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:7

## Constructors

### Constructor

```ts
new SimpleTableComponentProps(): SimpleTableComponentProps;
```

#### Returns

`SimpleTableComponentProps`

## Properties

### boldIndex?

```ts
boldIndex?: number[];
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:16

***

### cellRendererDependencies?

```ts
cellRendererDependencies?: DependencyList;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:19

***

### columnHeaders

```ts
columnHeaders: CatalogHeader[];
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:9

***

### columnWidths?

```ts
columnWidths?: number[];
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:11

***

### dataset

```ts
dataset: Map<number, any>;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:8

***

### defaultRowHeight?

```ts
defaultRowHeight?: number;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:13

***

### enableGhostCells?

```ts
enableGhostCells?: boolean;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:14

***

### isIndexZero?

```ts
isIndexZero?: boolean;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:15

***

### numVisibleRows

```ts
numVisibleRows: number;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:10

***

### onColumnWidthChanged?

```ts
onColumnWidthChanged?: (index, size) => void;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:12

#### Parameters

##### index

`number`

##### size

`number`

#### Returns

`void`

***

### tooltipIndex?

```ts
tooltipIndex?: number;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:18

***

### updateTableRef?

```ts
updateTableRef?: (ref) => void;
```

Defined in: components/Shared/Tables/SimpleTableComponent.tsx:17

#### Parameters

##### ref

`Table2`

#### Returns

`void`
