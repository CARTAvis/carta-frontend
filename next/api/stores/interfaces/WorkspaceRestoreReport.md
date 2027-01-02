> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreReport

Defined in: [src/stores/AppStore/AppStore.ts:201](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L201)

What the last workspace restore could not bring back as saved.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/AppStore/AppStore.ts:204](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L204)

***

### name

```ts
name: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L203)

The name of the workspace, as the user knows it.

***

### newerVersion?

```ts
newerVersion?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:214](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L214)

The version of the workspace, when a newer version of CARTA saved it.

***

### repointed?

```ts
repointed?: WorkspaceRepointedSources;
```

Defined in: [src/stores/AppStore/AppStore.ts:206](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L206)

The files that the user chose during the restore, for the images and catalogs that opened from them.

***

### storedName?

```ts
storedName?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:212](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/AppStore/AppStore.ts#L212)

The name that the workspace is stored under, when the new locations can be written to it. It
is set when the user opened the workspace by this name and may change it. It is not set for a
workspace opened through a shared link.
