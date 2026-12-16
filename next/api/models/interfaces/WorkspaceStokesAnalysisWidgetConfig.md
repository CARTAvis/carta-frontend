> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceStokesAnalysisWidgetConfig

Defined in: [src/models/Workspace.ts:831](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L831)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)

## Properties

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### ranges?

```ts
ranges?: Partial<Record<WorkspaceStokesAnalysisRange, number>>;
```

Defined in: [src/models/Workspace.ts:832](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L832)

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L779)

The region that the widget shows, by the ID that the region was saved with.

#### imageId?

```ts
imageId?: number;
```

#### regionId

```ts
regionId: number;
```

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`regions`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#regions)
