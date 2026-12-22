> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogActiveQuery

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:23](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L23)

The filters and sort order a catalog's rows currently reflect. Filter text still being edited in
the table is not part of it.

## Properties

### filters

```ts
readonly filters: CatalogRowFilters;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:24](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L24)

***

### overlayAxes

```ts
readonly overlayAxes: CatalogOverlayAxes | undefined;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:27](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L27)

***

### sortColumn

```ts
readonly sortColumn: string | null;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:25](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L25)

***

### sortingType

```ts
readonly sortingType: any;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:26](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/RowSource/CatalogRowSource.ts#L26)
