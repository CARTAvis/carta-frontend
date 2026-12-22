> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpatialProfileWidgetConfig

Defined in: [src/models/Workspace.ts:795](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L795)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)
- [`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md)

## Properties

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### maxX?

```ts
maxX?: number;
```

Defined in: [src/models/Workspace.ts:785](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L785)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxx)

***

### maxY?

```ts
maxY?: number;
```

Defined in: [src/models/Workspace.ts:787](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L787)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxy)

***

### minX?

```ts
minX?: number;
```

Defined in: [src/models/Workspace.ts:784](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L784)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#minx)

***

### minY?

```ts
minY?: number;
```

Defined in: [src/models/Workspace.ts:786](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L786)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#miny)

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L779)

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

***

### stokes?

```ts
stokes?: string;
```

Defined in: [src/models/Workspace.ts:797](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L797)

The Stokes of the profile, such as `"Q"`. Left out when the profile uses the current Stokes of the image.
