> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRepointedSources

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:136](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRestorer.ts#L136)

The files that the user chose during a restore, for the images and catalogs that opened from them.

## Properties

### catalogs

```ts
catalogs: Map<number, {
  from: WorkspaceCatalogSource;
  to: WorkspaceCatalogFileSource;
}>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:140](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRestorer.ts#L140)

The saved source and the new source of each catalog, by its workspace ID.

***

### images

```ts
images: Map<number, {
  from:   | WorkspaceImageSource
     | undefined;
  to: WorkspaceFileImageSource;
}>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:138](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/Workspace/WorkspaceRestorer.ts#L138)

The saved source and the new source of each image, by its workspace ID.
