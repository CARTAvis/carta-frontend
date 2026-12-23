> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceWidgetBinding

Defined in: [src/models/Workspace.ts:775](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L775)

The image and region that a widget shows, by their IDs in the workspace. When the image is left out, the widget shows the active image.

## Extended by

- [`WorkspaceSpatialProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpatialProfileWidgetConfig.md)
- [`WorkspaceHistogramWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceHistogramWidgetConfig.md)
- [`WorkspaceStatsWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStatsWidgetConfig.md)
- [`WorkspaceStokesAnalysisWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceStokesAnalysisWidgetConfig.md)
- [`WorkspaceSpectralProfileWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceSpectralProfileWidgetConfig.md)
- [`WorkspacePvGeneratorWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspacePvGeneratorWidgetConfig.md)

## Properties

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L779)

The region that the widget shows, by the ID that the region was saved with.

#### imageId?

```ts
imageId?: number;
```

#### regionId

```ts
regionId: number;
```
