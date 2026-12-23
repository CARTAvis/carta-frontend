> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceStatsWidgetConfig

Defined in: [src/models/Workspace.ts:807](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L807)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)

## Properties

### coordinate?

```ts
coordinate?: string;
```

Defined in: [src/models/Workspace.ts:809](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L809)

The Stokes of the statistics, such as `"Qz"`. `"z"` means the current Stokes of the image.

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L779)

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
