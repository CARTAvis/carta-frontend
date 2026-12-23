> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: InMemoryRowTable

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:11](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L11)

What an in-memory source reads from the catalog's table to filter and sort its rows.

## Properties

### catalogControlHeader

```ts
readonly catalogControlHeader: Map<string, ControlHeader>;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:12](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L12)

***

### hasFilter

```ts
readonly hasFilter: boolean;
```

Defined in: [src/stores/Catalog/RowSource/InMemoryRowSource.ts:14](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/stores/Catalog/RowSource/InMemoryRowSource.ts#L14)

Whether any filter text in the table would filter rows.
