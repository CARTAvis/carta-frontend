> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceMomentRequest

Defined in: [src/models/Workspace.ts:443](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L443)

A request for moment images. The request names its image and region by their workspace IDs.

## Properties

### channelRange

```ts
channelRange: object;
```

Defined in: [src/models/Workspace.ts:452](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L452)

The channels the moments are taken over, as channel indices.

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### mask

```ts
mask: MomentMask;
```

Defined in: [src/models/Workspace.ts:454](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L454)

How the pixel range masks the cube.

***

### moments

```ts
moments: Moment[];
```

Defined in: [src/models/Workspace.ts:450](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L450)

The moments to make again. These are the moments whose images the session still showed.

***

### pixelRange

```ts
pixelRange: object;
```

Defined in: [src/models/Workspace.ts:455](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L455)

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### plane?

```ts
plane?: WorkspaceImagePlane;
```

Defined in: [src/models/Workspace.ts:459](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L459)

The plane of the source image when the moments were requested. Left out by earlier versions.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:448](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L448)

The region of the moments, by the ID that the region was saved with. When the moments are taken over the whole image, this is the fixed ID of the whole image.

***

### regionShape?

```ts
regionShape?: WorkspaceRegionShape;
```

Defined in: [src/models/Workspace.ts:457](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L457)

The shape of the region when the moments were made. Left out for the whole image.

***

### sourceImageId

```ts
sourceImageId: number;
```

Defined in: [src/models/Workspace.ts:446](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L446)

The image the moments are taken of.

***

### type

```ts
type: "moment";
```

Defined in: [src/models/Workspace.ts:444](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L444)
