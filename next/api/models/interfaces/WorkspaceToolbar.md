> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceToolbar

Defined in: [src/models/Workspace.ts:1018](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1018)

The image toolbar: whether it is expanded, the layer that the mouse works on, and the region that a new region gets.

## Properties

### activeLayer

```ts
activeLayer: ImageViewLayer;
```

Defined in: [src/models/Workspace.ts:1020](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1020)

***

### expanded

```ts
expanded: boolean;
```

Defined in: [src/models/Workspace.ts:1019](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1019)

***

### newRegionType?

```ts
newRegionType?: any;
```

Defined in: [src/models/Workspace.ts:1022](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1022)

The image in front: the type of a new region, and whether the mouse creates regions. Each image also saves its own in `regionsSet`.

***

### regionMode?

```ts
regionMode?: RegionMode;
```

Defined in: [src/models/Workspace.ts:1023](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/models/Workspace.ts#L1023)
