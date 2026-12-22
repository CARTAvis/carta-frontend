> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceRegionShape

Defined in: [src/models/Workspace.ts:424](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L424)

The shape that a region had when an image was made over it, in the pixels of the image that the
region belonged to then. That is the image that the source image was matched to, when it was
matched. A restore makes the image over this shape when the region was changed or deleted after
the image was made.

## Properties

### controlPoints

```ts
controlPoints: Point2D[];
```

Defined in: [src/models/Workspace.ts:426](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L426)

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:429](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L429)

The image that the region belonged to, by its workspace ID. Left out in the session, which keeps the image itself.

***

### regionType

```ts
regionType: RegionType;
```

Defined in: [src/models/Workspace.ts:425](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L425)

***

### rotation

```ts
rotation: number;
```

Defined in: [src/models/Workspace.ts:427](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L427)
