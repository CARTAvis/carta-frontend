> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspacePvGeneratorWidgetConfig

Defined in: [src/models/Workspace.ts:907](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L907)

The settings of a PV generator widget. The PV image itself is saved with the request that made it.

## Extends

- [`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md)

## Properties

### channelRange?

```ts
channelRange?: [number, number];
```

Defined in: [src/models/Workspace.ts:916](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L916)

The spectral range, in the units of `channelUnit`. Left out when it is the whole spectral axis.

***

### channelRangeImageId?

```ts
channelRangeImageId?: number;
```

Defined in: [src/models/Workspace.ts:923](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L923)

The Workspace ID of the image that the spectral range was chosen on. Left out when it is the
image of the widget. A PV image has no spectral axis, so the range of the image of the cut is
saved with that image while the PV image is active.

***

### channelUnit?

```ts
channelUnit?: string;
```

Defined in: [src/models/Workspace.ts:917](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L917)

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:777](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L777)

The Workspace ID of the image that the widget shows. Left out when the widget shows the active image, or an image that the workspace does not save.

#### Inherited from

[`WorkspaceWidgetBinding`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md).[`imageId`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceWidgetBinding.md#imageid)

***

### keep

```ts
keep: boolean;
```

Defined in: [src/models/Workspace.ts:912](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L912)

Whether a new PV image keeps the PV images made before it.

***

### preview?

```ts
preview?: WorkspacePvPreview;
```

Defined in: [src/models/Workspace.ts:927](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L927)

The PV preview. Left out when no preview was shown. A restore asks the backend for the preview again.

***

### previewRegionId

```ts
previewRegionId: number;
```

Defined in: [src/models/Workspace.ts:925](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L925)

The region that the preview shows, by the ID that the region was saved with. -1 is the whole image.

***

### regions?

```ts
regions?: object[];
```

Defined in: [src/models/Workspace.ts:779](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L779)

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

### reverse

```ts
reverse: boolean;
```

Defined in: [src/models/Workspace.ts:910](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L910)

***

### width

```ts
width: number;
```

Defined in: [src/models/Workspace.ts:909](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L909)

How many pixels wide the cut is averaged over.

***

### xyRebin

```ts
xyRebin: number;
```

Defined in: [src/models/Workspace.ts:913](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L913)

***

### zRebin

```ts
zRebin: number;
```

Defined in: [src/models/Workspace.ts:914](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L914)
