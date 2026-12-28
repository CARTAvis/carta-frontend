> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceConfig

Defined in: [src/models/Workspace.ts:1465](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Workspace.ts#L1465)

## Constructors

### Constructor

```ts
new WorkspaceConfig(): WorkspaceConfig;
```

#### Returns

`WorkspaceConfig`

## Methods

### upgradeForRuntime()

```ts
static upgradeForRuntime(workspace): Workspace;
```

Defined in: [src/models/Workspace.ts:1512](https://github.com/CARTAvis/carta-frontend/blob/5f8f8adbab9086ced3977bc4f2021c7e5ad2f3f3/src/models/Workspace.ts#L1512)

Upgrade legacy fields on a runtime copy without modifying or persisting the stored workspace.

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

#### Returns

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)
