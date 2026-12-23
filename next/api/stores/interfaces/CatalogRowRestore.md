> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogRowRestore

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:34](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/CatalogRowSource.ts#L34)

How far a file catalog's restore has to reach, beyond the rows a table would show on its own.

## Properties

### columnIndices

```ts
columnIndices: number[];
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:36](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/CatalogRowSource.ts#L36)

The columns to ask for, including any the table does not show.

***

### isForOverlay

```ts
isForOverlay: boolean;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:40](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/CatalogRowSource.ts#L40)

Whether the rows are to be drawn over an image as well as shown in the table.

***

### minRows

```ts
minRows: number;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:38](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/CatalogRowSource.ts#L38)

The fewest rows to ask for.
