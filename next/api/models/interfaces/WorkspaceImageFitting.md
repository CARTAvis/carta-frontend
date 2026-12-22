> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceImageFitting

Defined in: [src/models/Workspace.ts:1101](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1101)

The settings of the Image Fitting dialog. The initial values are in the pixels and the units of the
image that the dialog fits.

## Properties

### autoInitialValues

```ts
autoInitialValues: boolean;
```

Defined in: [src/models/Workspace.ts:1115](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1115)

Whether the backend generates the initial values.

***

### backgroundOffset

```ts
backgroundOffset: number;
```

Defined in: [src/models/Workspace.ts:1116](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1116)

***

### backgroundOffsetFixed

```ts
backgroundOffsetFixed: boolean;
```

Defined in: [src/models/Workspace.ts:1117](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1117)

***

### components

```ts
components: object[];
```

Defined in: [src/models/Workspace.ts:1106](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1106)

#### amp

```ts
amp: WorkspaceImageFittingValue;
```

#### center

```ts
center: object;
```

##### center.x

```ts
x: WorkspaceImageFittingValue;
```

##### center.y

```ts
y: WorkspaceImageFittingValue;
```

#### fixed

```ts
fixed: boolean[];
```

Whether each value is fixed, in the order center x, center y, amplitude, FWHM x, FWHM y and P.A.

#### fwhm

```ts
fwhm: object;
```

##### fwhm.x

```ts
x: WorkspaceImageFittingValue;
```

##### fwhm.y

```ts
y: WorkspaceImageFittingValue;
```

#### pa

```ts
pa: WorkspaceImageFittingValue;
```

***

### coordinate?

```ts
coordinate?: CoordinateMode;
```

Defined in: [src/models/Workspace.ts:1124](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1124)

Whether the dialog shows the values in image or world coordinates. Left out for image coordinates.

***

### createModelImage

```ts
createModelImage: boolean;
```

Defined in: [src/models/Workspace.ts:1119](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1119)

***

### createResidualImage

```ts
createResidualImage: boolean;
```

Defined in: [src/models/Workspace.ts:1120](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1120)

***

### imageId?

```ts
imageId?: number;
```

Defined in: [src/models/Workspace.ts:1103](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1103)

The image to fit, by its workspace ID. Left out when the dialog fits the active image.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/models/Workspace.ts:1105](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1105)

The region to fit, by the ID that the region was saved with. 0 is the field of view, and -1 is the whole image.

***

### selectedComponent?

```ts
selectedComponent?: number;
```

Defined in: [src/models/Workspace.ts:1122](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1122)

The component that the dialog shows, counted from 0. Left out for the first component.

***

### solver

```ts
solver: FittingSolverType;
```

Defined in: [src/models/Workspace.ts:1118](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/models/Workspace.ts#L1118)
