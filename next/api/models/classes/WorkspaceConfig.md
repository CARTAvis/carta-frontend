> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceConfig

Defined in: [src/models/Workspace.ts:1465](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1465)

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

Defined in: [src/models/Workspace.ts:1512](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1512)

Upgrade legacy fields on a runtime copy without modifying or persisting the stored workspace.

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

#### Returns

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)
