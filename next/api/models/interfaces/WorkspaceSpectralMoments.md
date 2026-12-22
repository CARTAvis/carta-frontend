> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceSpectralMoments

Defined in: [src/models/Workspace.ts:1137](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1137)

The moment generator settings of a spectral profiler.

## Properties

### channelRange?

```ts
channelRange?: [number, number];
```

Defined in: [src/models/Workspace.ts:1142](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1142)

The spectral range, in the units of `channelUnit`. Left out when it is the whole spectral axis.

***

### channelUnit?

```ts
channelUnit?: string;
```

Defined in: [src/models/Workspace.ts:1143](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1143)

***

### keep?

```ts
keep?: boolean;
```

Defined in: [src/models/Workspace.ts:1149](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1149)

Whether new moment images keep the moment images made before them. Left out when they replace them.

***

### mask

```ts
mask: MomentMask;
```

Defined in: [src/models/Workspace.ts:1144](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1144)

***

### maskRange?

```ts
maskRange?: [number, number];
```

Defined in: [src/models/Workspace.ts:1146](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1146)

The range of pixel values that the mask uses, in the units of `maskUnit`. Left out when it is the default, 0 to 1.

***

### maskUnit?

```ts
maskUnit?: string;
```

Defined in: [src/models/Workspace.ts:1147](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1147)

***

### moments

```ts
moments: Moment[];
```

Defined in: [src/models/Workspace.ts:1138](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1138)

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:1140](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L1140)

The region that the moments are made from, by the ID that the region was saved with. -1 is the whole image, and -3 is the active region.
