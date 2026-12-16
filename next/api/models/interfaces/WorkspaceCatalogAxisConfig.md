> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogAxisConfig

Defined in: [src/models/Workspace.ts:157](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L157)

What every mapped catalog axis holds: the column it maps, its clipped range, and its scaling.

## Extended by

- [`WorkspaceCatalogSizeAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogSizeAxisConfig.md)
- [`WorkspaceCatalogColorAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogColorAxisConfig.md)
- [`WorkspaceCatalogOrientationAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogOrientationAxisConfig.md)

## Properties

### columnMaxClip?

```ts
columnMaxClip?: number;
```

Defined in: [src/models/Workspace.ts:162](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L162)

Upper end of the mapped data range, as clipped by the user. Absent while it follows the data.

***

### columnMinClip?

```ts
columnMinClip?: number;
```

Defined in: [src/models/Workspace.ts:160](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L160)

Lower end of the mapped data range, as clipped by the user. Absent while it follows the data.

***

### mapColumn?

```ts
mapColumn?: string;
```

Defined in: [src/models/Workspace.ts:158](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L158)

***

### scalingParameters?

```ts
scalingParameters?: ScalingParameters;
```

Defined in: [src/models/Workspace.ts:164](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L164)

***

### scalingType?

```ts
scalingType?: FrameScaling;
```

Defined in: [src/models/Workspace.ts:163](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L163)
