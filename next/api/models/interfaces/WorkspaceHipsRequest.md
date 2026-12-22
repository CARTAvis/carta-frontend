> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceHipsRequest

Defined in: [src/models/Workspace.ts:481](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L481)

A HiPS query. It does not depend on any other data in the session.

## Properties

### center?

```ts
center?: Point2D;
```

Defined in: [src/models/Workspace.ts:488](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L488)

***

### coordsys

```ts
coordsys: HipsCoord;
```

Defined in: [src/models/Workspace.ts:491](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L491)

***

### fov

```ts
fov: number;
```

Defined in: [src/models/Workspace.ts:490](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L490)

The field of view, in degrees.

***

### height

```ts
height: number;
```

Defined in: [src/models/Workspace.ts:485](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L485)

***

### object?

```ts
object?: string;
```

Defined in: [src/models/Workspace.ts:487](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L487)

The object that the image is centered on. When it is left out, `center` gives the center of the image.

***

### projection

```ts
projection: HipsProjection;
```

Defined in: [src/models/Workspace.ts:492](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L492)

***

### rotationAngle

```ts
rotationAngle: number;
```

Defined in: [src/models/Workspace.ts:494](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L494)

The rotation angle, in degrees.

***

### survey

```ts
survey: string;
```

Defined in: [src/models/Workspace.ts:483](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L483)

***

### type

```ts
type: "hips";
```

Defined in: [src/models/Workspace.ts:482](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L482)

***

### width

```ts
width: number;
```

Defined in: [src/models/Workspace.ts:484](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L484)
