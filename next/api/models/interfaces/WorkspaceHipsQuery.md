> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceHipsQuery

Defined in: [src/models/Workspace.ts:999](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L999)

The fields of the HiPS query form of the Online Data Query dialog. A value that is not set is left out.

## Properties

### byObject

```ts
byObject: boolean;
```

Defined in: [src/models/Workspace.ts:1005](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1005)

Whether the form queries by an object name or by a center.

***

### center?

```ts
center?: object;
```

Defined in: [src/models/Workspace.ts:1008](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1008)

The center, in ICRS degrees.

#### x

```ts
x: number;
```

#### y

```ts
y: number;
```

***

### coordinateSystem

```ts
coordinateSystem: HipsCoord;
```

Defined in: [src/models/Workspace.ts:1011](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1011)

***

### fov?

```ts
fov?: number;
```

Defined in: [src/models/Workspace.ts:1010](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1010)

The field of view, in degrees.

***

### height?

```ts
height?: number;
```

Defined in: [src/models/Workspace.ts:1003](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1003)

***

### object

```ts
object: string;
```

Defined in: [src/models/Workspace.ts:1006](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1006)

***

### projection

```ts
projection: HipsProjection;
```

Defined in: [src/models/Workspace.ts:1012](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1012)

***

### rotation

```ts
rotation: number;
```

Defined in: [src/models/Workspace.ts:1014](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1014)

The rotation angle, in degrees.

***

### survey

```ts
survey: string;
```

Defined in: [src/models/Workspace.ts:1000](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1000)

***

### width?

```ts
width?: number;
```

Defined in: [src/models/Workspace.ts:1002](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/models/Workspace.ts#L1002)

The width and the height of the image, in pixels.
