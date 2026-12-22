> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceImageFitResult

Defined in: [src/models/Workspace.ts:1128](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1128)

The result of the last image fitting of an image, as the Image Fitting dialog shows it.

## Properties

### ellipses

```ts
ellipses: object[];
```

Defined in: [src/models/Workspace.ts:1133](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1133)

The ellipse of each component, in the pixels of the image: the center, the half axes and the rotation in degrees.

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

### log

```ts
log: string;
```

Defined in: [src/models/Workspace.ts:1131](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1131)

***

### result

```ts
result: string;
```

Defined in: [src/models/Workspace.ts:1130](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/models/Workspace.ts#L1130)

The text of the result.
