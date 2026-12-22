> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspacePvPreviewRequest

Defined in: [src/models/Workspace.ts:953](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L953)

The request that made a PV preview. A restore asks for the preview with it.

## Properties

### channels?

```ts
channels?: [number, number];
```

Defined in: [src/models/Workspace.ts:961](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L961)

The first and the last channel. Left out for the whole spectral axis.

***

### imageId

```ts
imageId: number;
```

Defined in: [src/models/Workspace.ts:955](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L955)

The cube, by its workspace ID.

***

### plane?

```ts
plane?: WorkspaceImagePlane;
```

Defined in: [src/models/Workspace.ts:968](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L968)

The plane of the cube when the preview was requested. Left out by earlier versions.

***

### previewRegionId

```ts
previewRegionId: number;
```

Defined in: [src/models/Workspace.ts:964](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L964)

The region that bounds the preview, by the ID that the workspace saved it with. -1 is the whole image.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:957](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L957)

The line region of the cut, by the ID that the workspace saved it with.

***

### reverse

```ts
reverse: boolean;
```

Defined in: [src/models/Workspace.ts:962](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L962)

***

### width

```ts
width: number;
```

Defined in: [src/models/Workspace.ts:959](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L959)

The width of the cut, in pixels.

***

### xyRebin

```ts
xyRebin: number;
```

Defined in: [src/models/Workspace.ts:965](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L965)

***

### zRebin

```ts
zRebin: number;
```

Defined in: [src/models/Workspace.ts:966](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L966)
