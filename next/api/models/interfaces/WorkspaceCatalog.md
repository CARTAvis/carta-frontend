> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalog

Defined in: [src/models/Workspace.ts:734](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L734)

## Properties

### associatedImageId?

```ts
associatedImageId?: number;
```

Defined in: [src/models/Workspace.ts:739](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L739)

***

### contentHash?

```ts
contentHash?: string;
```

Defined in: [src/models/Workspace.ts:743](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L743)

Fingerprint of the rows an online catalog held, so that a re-run query can be told apart
from the one that was saved even when it returns the same number of rows.

***

### coordinateSystem?

```ts
coordinateSystem?: CatalogSystemType;
```

Defined in: [src/models/Workspace.ts:738](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L738)

***

### displayConfig?

```ts
displayConfig?: WorkspaceCatalogConfig;
```

Defined in: [src/models/Workspace.ts:745](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L745)

***

### id

```ts
id: number;
```

Defined in: [src/models/Workspace.ts:736](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L736)

Stable identifier within this workspace, not the session's catalog file ID.

***

### rowCount?

```ts
rowCount?: number;
```

Defined in: [src/models/Workspace.ts:740](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L740)

***

### selection?

```ts
selection?: WorkspaceCatalogSelection;
```

Defined in: [src/models/Workspace.ts:746](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L746)

***

### source

```ts
source: WorkspaceCatalogSource;
```

Defined in: [src/models/Workspace.ts:737](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L737)

***

### tableConfig?

```ts
tableConfig?: WorkspaceCatalogTableConfig;
```

Defined in: [src/models/Workspace.ts:744](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L744)
