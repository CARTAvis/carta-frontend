> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Enumeration: WorkspaceIssueEffect

Defined in: [src/enums/workspace.ts:14](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/enums/workspace.ts#L14)

How a widget differs from the workspace, when the restore could not show what the widget showed.

## Enumeration Members

### ActiveImage

```ts
ActiveImage: "active-image";
```

Defined in: [src/enums/workspace.ts:16](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/enums/workspace.ts#L16)

The widget shows the active image, because the image that it showed was not restored.

***

### ActiveImageFollowed

```ts
ActiveImageFollowed: "active-image-followed";
```

Defined in: [src/enums/workspace.ts:21](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/enums/workspace.ts#L21)

The widget follows the active image, and the image that was active when the workspace was
saved was not restored. So the widget shows another image.

***

### ActiveRegion

```ts
ActiveRegion: "active-region";
```

Defined in: [src/enums/workspace.ts:23](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/enums/workspace.ts#L23)

The widget shows the active region, because the region that it showed was not restored.

***

### CatalogNotRestored

```ts
CatalogNotRestored: "catalog-not-restored";
```

Defined in: [src/enums/workspace.ts:25](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/enums/workspace.ts#L25)

The catalog widget or plot shows another catalog or none, because the catalog that it showed was not restored.
