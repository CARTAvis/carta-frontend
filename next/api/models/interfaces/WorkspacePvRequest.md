> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspacePvRequest

Defined in: [src/models/Workspace.ts:463](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L463)

A request for a PV image. The request names its image and cut by their workspace IDs.

## Properties

### channelRange?

```ts
channelRange?: object;
```

Defined in: [src/models/Workspace.ts:471](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L471)

The channels that the PV image covers, as channel indices. Left out when the PV image covers all channels.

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

Defined in: [src/models/Workspace.ts:477](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L477)

The plane of the source image when the PV image was requested. Left out by earlier versions.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:467](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L467)

The line or polyline region the cut follows, by the ID it was saved with.

***

### regionShape?

```ts
regionShape?: WorkspaceRegionShape;
```

Defined in: [src/models/Workspace.ts:475](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L475)

The shape of the line or polyline when the PV image was made.

***

### reverse

```ts
reverse: boolean;
```

Defined in: [src/models/Workspace.ts:473](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L473)

Whether the position axis is drawn vertically.

***

### sourceImageId

```ts
sourceImageId: number;
```

Defined in: [src/models/Workspace.ts:465](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L465)

***

### type

```ts
type: "pv";
```

Defined in: [src/models/Workspace.ts:464](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L464)

***

### width

```ts
width: number;
```

Defined in: [src/models/Workspace.ts:469](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L469)

How many pixels wide the cut is averaged over.
