> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSourceChanges

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:147](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceRestorer.ts#L147)

The new sources of images and catalogs, and the new mirrors of online databases, to write to a
stored workspace. The user chooses them during a restore, or before the workspace opens.

## Properties

### catalogs

```ts
catalogs: Map<number, {
  from: WorkspaceCatalogSource;
  to: WorkspaceCatalogSource;
}>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:151](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceRestorer.ts#L151)

The saved source and the new source of each catalog, by its workspace ID.

***

### images

```ts
images: Map<number, {
  from:   | WorkspaceImageSource
     | undefined;
  to: WorkspaceImageSource;
}>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:149](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceRestorer.ts#L149)

The saved source and the new source of each image, by its workspace ID.

***

### mirrors?

```ts
mirrors?: Map<CatalogDatabase, {
  from: string | undefined;
  to: string;
}>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:153](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Workspace/WorkspaceRestorer.ts#L153)

The saved mirror and the new mirror of each online database.
