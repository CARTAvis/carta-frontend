> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceConfig

Defined in: [src/models/Workspace.ts:1465](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1465)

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

Defined in: [src/models/Workspace.ts:1512](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1512)

Upgrade legacy fields on a runtime copy without modifying or persisting the stored workspace.

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

#### Returns

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)
