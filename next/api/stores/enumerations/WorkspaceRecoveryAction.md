> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Enumeration: WorkspaceRecoveryAction

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:13](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/Workspace/WorkspaceRecoveryStore.ts#L13)

What the user can do with an item that a restore could not open or make.

## Enumeration Members

### Repoint

```ts
Repoint: "repoint";
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/Workspace/WorkspaceRecoveryStore.ts#L17)

Open the item from a file that the user chooses.

***

### Retry

```ts
Retry: "retry";
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:15](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/Workspace/WorkspaceRecoveryStore.ts#L15)

Open the item again, as it is saved.

***

### Skip

```ts
Skip: "skip";
```

Defined in: [src/stores/Workspace/WorkspaceRecoveryStore.ts:19](https://github.com/CARTAvis/carta-frontend/blob/821a7463af967b68365b596124ceccf7c50f8ee2/src/stores/Workspace/WorkspaceRecoveryStore.ts#L19)

Leave the item out, with everything that depends on it.
