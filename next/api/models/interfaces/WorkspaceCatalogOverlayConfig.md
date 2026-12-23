> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogOverlayConfig

Defined in: [src/models/Workspace.ts:750](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L750)

What one catalog table widget shows.

## Properties

### catalogId?

```ts
catalogId?: number;
```

Defined in: [src/models/Workspace.ts:752](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L752)

Workspace ID of the catalog the widget shows.

***

### settingsTabs?

```ts
settingsTabs?: object;
```

Defined in: [src/models/Workspace.ts:754](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L754)

The settings tab that was open for each catalog, by Workspace catalog ID.

#### Index Signature

```ts
[workspaceCatalogId: string]: number
```
