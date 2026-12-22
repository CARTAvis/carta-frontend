> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceCatalogSizeAxisConfig

Defined in: [src/models/Workspace.ts:168](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L168)

One catalog size axis: the major axis, or the minor axis of an ellipse.

## Extends

- [`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md)

## Properties

### areaMode?

```ts
areaMode?: boolean;
```

Defined in: [src/models/Workspace.ts:171](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L171)

***

### columnMaxClip?

```ts
columnMaxClip?: number;
```

Defined in: [src/models/Workspace.ts:162](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L162)

Upper end of the mapped data range, as clipped by the user. Absent while it follows the data.

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`columnMaxClip`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#columnmaxclip)

***

### columnMaxLocked?

```ts
columnMaxLocked?: boolean;
```

Defined in: [src/models/Workspace.ts:175](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L175)

Whether the other size axis follows this axis at the upper end.

***

### columnMinClip?

```ts
columnMinClip?: number;
```

Defined in: [src/models/Workspace.ts:160](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L160)

Lower end of the mapped data range, as clipped by the user. Absent while it follows the data.

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`columnMinClip`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#columnminclip)

***

### columnMinLocked?

```ts
columnMinLocked?: boolean;
```

Defined in: [src/models/Workspace.ts:173](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L173)

Whether the other size axis follows this axis at the lower end.

***

### mapColumn?

```ts
mapColumn?: string;
```

Defined in: [src/models/Workspace.ts:158](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L158)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`mapColumn`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#mapcolumn)

***

### max?

```ts
max?: object;
```

Defined in: [src/models/Workspace.ts:170](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L170)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### min?

```ts
min?: object;
```

Defined in: [src/models/Workspace.ts:169](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L169)

#### area

```ts
area: number;
```

#### diameter

```ts
diameter: number;
```

***

### scalingParameters?

```ts
scalingParameters?: ScalingParameters;
```

Defined in: [src/models/Workspace.ts:164](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L164)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`scalingParameters`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#scalingparameters)

***

### scalingType?

```ts
scalingType?: FrameScaling;
```

Defined in: [src/models/Workspace.ts:163](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L163)

#### Inherited from

[`WorkspaceCatalogAxisConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md).[`scalingType`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogAxisConfig.md#scalingtype)
