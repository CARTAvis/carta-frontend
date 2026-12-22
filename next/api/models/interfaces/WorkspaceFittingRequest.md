> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceFittingRequest

Defined in: [src/models/Workspace.ts:504](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L504)

An image fitting that made a model image, a residual image or both. The request names its image
and region by their workspace IDs.

## Properties

### components

```ts
components: object[];
```

Defined in: [src/models/Workspace.ts:512](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L512)

The initial values of each component.

#### amp

```ts
amp: WorkspaceFittingGuess;
```

#### center

```ts
center: object;
```

##### center.x

```ts
x: WorkspaceFittingGuess;
```

##### center.y

```ts
y: WorkspaceFittingGuess;
```

#### fwhm

```ts
fwhm: object;
```

##### fwhm.x

```ts
x: WorkspaceFittingGuess;
```

##### fwhm.y

```ts
y: WorkspaceFittingGuess;
```

#### pa

```ts
pa: WorkspaceFittingGuess;
```

***

### fixedParams

```ts
fixedParams: boolean[];
```

Defined in: [src/models/Workspace.ts:514](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L514)

Whether each value is fixed: six values for each component, in the order center x, center y, amplitude, FWHM x, FWHM y and P.A., and then the background offset.

***

### fov?

```ts
fov?: object;
```

Defined in: [src/models/Workspace.ts:510](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L510)

The field of view that was fitted, as a rectangle in the pixels of the source image.

#### center

```ts
center: Point2D;
```

#### rotation

```ts
rotation: number;
```

#### size

```ts
size: Point2D;
```

***

### offset

```ts
offset: number;
```

Defined in: [src/models/Workspace.ts:516](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L516)

The initial background offset.

***

### plane?

```ts
plane?: WorkspaceImagePlane;
```

Defined in: [src/models/Workspace.ts:521](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L521)

The plane of the source image when the fit was requested. Left out by earlier versions.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:508](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L508)

The region of the fit, by the ID that the region was saved with. 0 is the field of view in `fov`, and -1 is the whole image.

***

### regionShape?

```ts
regionShape?: WorkspaceRegionShape;
```

Defined in: [src/models/Workspace.ts:519](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L519)

The shape of the region when it was fitted. Left out for the field of view and the whole image.

***

### solver

```ts
solver: FittingSolverType;
```

Defined in: [src/models/Workspace.ts:517](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L517)

***

### sourceImageId

```ts
sourceImageId: number;
```

Defined in: [src/models/Workspace.ts:506](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L506)

***

### type

```ts
type: "fitting";
```

Defined in: [src/models/Workspace.ts:505](https://github.com/CARTAvis/carta-frontend/blob/803d448c5388307ec15b1db0c0f61f7b3ba08661/src/models/Workspace.ts#L505)
