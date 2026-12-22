> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogTableConfig

Defined in: [src/models/Workspace.ts:221](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L221)

Which rows and columns a catalog holds, and how its table shows them. Owned by the catalog's
profile store, which is what the table and the query behind it belong to.

## Properties

### columnSettings?

```ts
columnSettings?: object;
```

Defined in: [src/models/Workspace.ts:234](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L234)

User-entered filters and widths, keyed by catalog column name.

#### Index Signature

```ts
[columnName: string]: WorkspaceCatalogColumnConfig
```

***

### displayedColumns?

```ts
displayedColumns?: string[];
```

Defined in: [src/models/Workspace.ts:223](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L223)

Names of catalog columns currently shown in the table.

***

### loadedRows?

```ts
loadedRows?: number;
```

Defined in: [src/models/Workspace.ts:230](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L230)

How many rows of the table's query a file catalog had loaded, by scrolling its table or
plotting it, which its plots are drawn from. An online catalog holds all of its rows.

***

### maxRows?

```ts
maxRows?: number;
```

Defined in: [src/models/Workspace.ts:225](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L225)

Maximum number of rows requested for the catalog table and image overlay.

***

### scrollPosition?

```ts
scrollPosition?: WorkspaceCatalogScrollPosition;
```

Defined in: [src/models/Workspace.ts:232](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L232)

Where the table was scrolled to.

***

### sorting?

```ts
sorting?: WorkspaceCatalogSortingConfig;
```

Defined in: [src/models/Workspace.ts:235](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L235)
