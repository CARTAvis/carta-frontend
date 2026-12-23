> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogSelection

Defined in: [src/models/Workspace.ts:724](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L724)

## Properties

### columns?

```ts
columns?: string[];
```

Defined in: [src/models/Workspace.ts:728](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L728)

The columns that `contentHash` is taken over.

***

### contentHash?

```ts
contentHash?: string;
```

Defined in: [src/models/Workspace.ts:730](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L730)

A fingerprint of the rows up to the last selected row. A restore that finds other rows there does not select any.

***

### isShowingSelectedData?

```ts
isShowingSelectedData?: boolean;
```

Defined in: [src/models/Workspace.ts:731](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L731)

***

### rowRanges

```ts
rowRanges: [number, number][];
```

Defined in: [src/models/Workspace.ts:726](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L726)

The selected rows, by their index in the catalog data. A restore applies the saved table settings first, so that the same rows get the same indices.
