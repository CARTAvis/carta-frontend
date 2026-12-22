> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRestoreReport

Defined in: [src/stores/AppStore/AppStore.ts:169](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L169)

What the last workspace restore could not bring back as saved.

## Properties

### issues

```ts
issues: WorkspaceIssue[];
```

Defined in: [src/stores/AppStore/AppStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L172)

***

### name

```ts
name: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L171)

The name of the workspace, as the user knows it.

***

### newerVersion?

```ts
newerVersion?: number;
```

Defined in: [src/stores/AppStore/AppStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L182)

The version of the workspace, when a newer version of CARTA saved it.

***

### repointed?

```ts
repointed?: WorkspaceRepointedSources;
```

Defined in: [src/stores/AppStore/AppStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L174)

The files that the user chose during the restore, for the images and catalogs that opened from them.

***

### storedName?

```ts
storedName?: string;
```

Defined in: [src/stores/AppStore/AppStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/AppStore/AppStore.ts#L180)

The name that the workspace is stored under, when the new locations can be written to it. It
is set when the user opened the workspace by this name and may change it. It is not set for a
workspace opened through a shared link.
