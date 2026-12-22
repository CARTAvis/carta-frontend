> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: CatalogConfigApplyResult

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:133](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L133)

Outcome of applying a display config. A rejected config leaves the store untouched.

## Properties

### errors

```ts
errors: string[];
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:136](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L136)

Why the config was rejected. Empty when it applied.

***

### success

```ts
success: boolean;
```

Defined in: [src/stores/Catalog/CatalogDisplayStore.ts:134](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/Catalog/CatalogDisplayStore.ts#L134)
