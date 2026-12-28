> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogRowFilters

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:7](https://github.com/CARTAvis/carta-frontend/blob/3e10df3949639ecf04174fa583728c4a1116c58f/src/stores/Catalog/RowSource/CatalogRowSource.ts#L7)

The filters a catalog's rows are asked for with, as the table showed them and as they are sent.

## Properties

### configs

```ts
configs: FilterConfig[];
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:10](https://github.com/CARTAvis/carta-frontend/blob/3e10df3949639ecf04174fa583728c4a1116c58f/src/stores/Catalog/RowSource/CatalogRowSource.ts#L10)

***

### texts

```ts
texts: ReadonlyMap<string, string>;
```

Defined in: [src/stores/Catalog/RowSource/CatalogRowSource.ts:9](https://github.com/CARTAvis/carta-frontend/blob/3e10df3949639ecf04174fa583728c4a1116c58f/src/stores/Catalog/RowSource/CatalogRowSource.ts#L9)

Each column's filter text, by column name.
