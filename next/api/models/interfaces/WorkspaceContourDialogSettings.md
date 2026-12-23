> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceContourDialogSettings

Defined in: [src/models/Workspace.ts:1217](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1217)

The levels and the smoothing that the Contour dialog shows for its image but that are not applied
to the image.

## Properties

### generator?

```ts
generator?: WorkspaceContourGeneratorSettings;
```

Defined in: [src/models/Workspace.ts:1228](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1228)

The values of the level generator that differ from the values that it starts with. Kept only
when the dialog was open, because the generator starts again from its first values when the
dialog opens.

***

### imageId

```ts
imageId: number;
```

Defined in: [src/models/Workspace.ts:1219](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1219)

The image that the dialog shows the settings of.

***

### levels

```ts
levels: number[];
```

Defined in: [src/models/Workspace.ts:1220](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1220)

***

### smoothingFactor

```ts
smoothingFactor: number;
```

Defined in: [src/models/Workspace.ts:1222](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1222)

***

### smoothingMode

```ts
smoothingMode: number;
```

Defined in: [src/models/Workspace.ts:1221](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/models/Workspace.ts#L1221)
