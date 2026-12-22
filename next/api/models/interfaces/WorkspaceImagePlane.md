> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceImagePlane

Defined in: [src/models/Workspace.ts:437](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L437)

The channel and the Stokes that the source image showed when a request was sent, as the indices
that the frontend sends to the backend. The backend does not take the plane from the request yet
(CARTAvis/carta-frontend#3150), so this is the plane that the request was meant for.

## Properties

### channel

```ts
channel: number;
```

Defined in: [src/models/Workspace.ts:438](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L438)

***

### stokes

```ts
stokes: number;
```

Defined in: [src/models/Workspace.ts:439](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/models/Workspace.ts#L439)
