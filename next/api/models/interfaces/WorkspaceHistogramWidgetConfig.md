> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceHistogramWidgetConfig

Defined in: [src/models/Workspace.ts:800](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L800)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)
- [`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md)

## Properties

### coordinate?

```ts
coordinate?: string;
```

Defined in: [src/models/Workspace.ts:802](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L802)

The Stokes of the histogram, such as `"Qz"`. `"z"` means the current Stokes of the image.

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### maxX?

```ts
maxX?: number;
```

Defined in: [src/models/Workspace.ts:785](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L785)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxx)

***

### maxY?

```ts
maxY?: number;
```

Defined in: [src/models/Workspace.ts:787](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L787)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`maxY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#maxy)

***

### minX?

```ts
minX?: number;
```

Defined in: [src/models/Workspace.ts:784](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L784)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minX`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#minx)

***

### minY?

```ts
minY?: number;
```

Defined in: [src/models/Workspace.ts:786](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L786)

#### Inherited from

[`WorkspacePlotRange`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md).[`minY`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePlotRange.md#miny)

***

### pixelBounds?

```ts
pixelBounds?: object;
```

Defined in: [src/models/Workspace.ts:804](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L804)

The pixel value bounds of the histogram. Left out when the histogram uses the bounds of the image.

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L779)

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
