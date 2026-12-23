> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogOrientationAxisConfig

Defined in: [src/models/Workspace.ts:183](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L183)

What every mapped catalog axis holds: the column it maps, its clipped range, and its scaling.

## Extends

- [`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md)

## Properties

### angleMax?

```ts
angleMax?: number;
```

Defined in: [src/models/Workspace.ts:187](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L187)

Upper end of the angle range the mapped data is spread over, in degrees.

***

### angleMin?

```ts
angleMin?: number;
```

Defined in: [src/models/Workspace.ts:185](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L185)

Lower end of the angle range the mapped data is spread over, in degrees.

***

### columnMaxClip?

```ts
columnMaxClip?: number;
```

Defined in: [src/models/Workspace.ts:162](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L162)

Upper end of the mapped data range, as clipped by the user. Absent while it follows the data.

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`columnMaxClip`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#columnmaxclip)

***

### columnMinClip?

```ts
columnMinClip?: number;
```

Defined in: [src/models/Workspace.ts:160](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L160)

Lower end of the mapped data range, as clipped by the user. Absent while it follows the data.

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`columnMinClip`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#columnminclip)

***

### mapColumn?

```ts
mapColumn?: string;
```

Defined in: [src/models/Workspace.ts:158](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L158)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`mapColumn`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#mapcolumn)

***

### scalingParameters?

```ts
scalingParameters?: ScalingParameters;
```

Defined in: [src/models/Workspace.ts:164](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L164)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`scalingParameters`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#scalingparameters)

***

### scalingType?

```ts
scalingType?: FrameScaling;
```

Defined in: [src/models/Workspace.ts:163](https://github.com/CARTAvis/carta-frontend/blob/7238dc1610624e75e9b601987d5b0de7824264cb/src/models/Workspace.ts#L163)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`scalingType`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#scalingtype)
