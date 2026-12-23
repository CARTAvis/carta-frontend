> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspacePvPreview

Defined in: [src/models/Workspace.ts:931](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L931)

A PV preview: how its image was drawn, and where its viewer panel was.

## Properties

### cubeSize?

```ts
cubeSize?: number;
```

Defined in: [src/models/Workspace.ts:941](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L941)

The estimated size of the cube that the preview reads, in GB. The Workspace dialog compares it with the PV preview cube size limit of the user.

***

### isActive?

```ts
isActive?: boolean;
```

Defined in: [src/models/Workspace.ts:934](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L934)

Whether the preview was the active image. Left out when it was not.

***

### panel?

```ts
panel?: object;
```

Defined in: [src/models/Workspace.ts:947](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L947)

The place and the size of the PV Preview Viewer panel, in pixels. `widgetsBelow` is how many
other floating widgets were below the panel. Settings panels are not counted, because they
save their own place in the stack.

#### height

```ts
height: number;
```

#### widgetsBelow?

```ts
widgetsBelow?: number;
```

#### width

```ts
width: number;
```

#### x

```ts
x: number;
```

#### y

```ts
y: number;
```

***

### renderConfig?

```ts
renderConfig?: WorkspaceRenderConfig;
```

Defined in: [src/models/Workspace.ts:932](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L932)

***

### request?

```ts
request?: WorkspacePvPreviewRequest;
```

Defined in: [src/models/Workspace.ts:949](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L949)

The request that made the preview. The widget can show other settings than the ones the preview was made with.

***

### view?

```ts
view?: object;
```

Defined in: [src/models/Workspace.ts:939](https://github.com/CARTAvis/carta-frontend/blob/95c93bf320681bf83cd249133b6050e637c225da/src/models/Workspace.ts#L939)

The zoom and the center of the preview, and the size of the area that it was drawn in, in CSS
pixels. A restore scales the zoom by how that size changed, as for an image.

#### axisZoomLevel?

```ts
axisZoomLevel?: Point2D;
```

#### center

```ts
center: Point2D;
```

#### viewSize

```ts
viewSize: object;
```

##### viewSize.devicePixelRatio

```ts
devicePixelRatio: number;
```

##### viewSize.height

```ts
height: number;
```

##### viewSize.width

```ts
width: number;
```

#### zoomAxis?

```ts
zoomAxis?: "x" | "y" | "both";
```

#### zoomLevel

```ts
zoomLevel: number;
```
