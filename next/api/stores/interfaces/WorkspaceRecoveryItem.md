> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRecoveryItem

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:25](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L25)

One item that a restore could not open or make, and what the user can do with it.

## Properties

### canRetry

```ts
canRetry: boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:40](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L40)

Whether the item can be opened again as it is saved, such as an online query.

***

### causeCatalogId?

```ts
causeCatalogId?: number;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:36](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L36)

The Workspace ID of the saved catalog whose failure caused this one, such as the first query to a mirror that did not answer.

***

### database?

```ts
database?: CatalogDatabase;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L42)

The online database of the item. The user can choose another mirror of it before a retry.

***

### dependents

```ts
dependents: string[];
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:44](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L44)

What the restore leaves out with the item when the user skips it, such as "2 regions".

***

### kind

```ts
kind: WorkspaceItemKind;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L26)

***

### label?

```ts
label?: string;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:32](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L32)

How the restore report names the item, if the user skips it. See WorkspaceIssue.label.

***

### message

```ts
message: string;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:30](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L30)

Why the item failed, as a whole sentence naming the item.

***

### reason?

```ts
reason?: string;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:34](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L34)

Why the item failed, without the name of the item.

***

### repointKind?

```ts
repointKind?: "catalog" | "image";
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L38)

The kind of file that the user can choose for the item. Undefined when the item is not a file.

***

### subject

```ts
subject: string;
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRecoveryStore.ts#L28)

How the item is named to the user.
