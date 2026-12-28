> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreReport

Defined in: [src/stores/AppStore/AppStore.ts:185](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L185)

What the last workspace restore could not bring back as saved.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/AppStore/AppStore.ts:188](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L188)

***

### name

```ts
name: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:187](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L187)

The name of the workspace, as the user knows it.

***

### newerVersion?

```ts
newerVersion?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:198](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L198)

The version of the workspace, when a newer version of CARTA saved it.

***

### repointed?

```ts
repointed?: WorkspaceRepointedSources;
```

Defined in: [src/stores/AppStore/AppStore.ts:190](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L190)

The files that the user chose during the restore, for the images and catalogs that opened from them.

***

### storedName?

```ts
storedName?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:196](https://github.com/CARTAvis/carta-frontend/blob/c54b48dfe688372192487884c2e6fd2e9b96435e/src/stores/AppStore/AppStore.ts#L196)

The name that the workspace is stored under, when the new locations can be written to it. It
is set when the user opened the workspace by this name and may change it. It is not set for a
workspace opened through a shared link.
