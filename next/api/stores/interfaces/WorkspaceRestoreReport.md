> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreReport

Defined in: [src/stores/AppStore/AppStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L188)

What the last workspace restore could not bring back as saved.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/AppStore/AppStore.ts:191](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L191)

***

### name

```ts
name: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L190)

The name of the workspace, as the user knows it.

***

### newerVersion?

```ts
newerVersion?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L201)

The version of the workspace, when a newer version of CARTA saved it.

***

### repointed?

```ts
repointed?: WorkspaceRepointedSources;
```

Defined in: [src/stores/AppStore/AppStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L193)

The files that the user chose during the restore, for the images and catalogs that opened from them.

***

### storedName?

```ts
storedName?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:199](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/AppStore/AppStore.ts#L199)

The name that the workspace is stored under, when the new locations can be written to it. It
is set when the user opened the workspace by this name and may change it. It is not set for a
workspace opened through a shared link.
