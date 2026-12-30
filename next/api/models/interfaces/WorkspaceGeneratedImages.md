> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: WorkspaceGeneratedImages

Defined in: [src/models/Workspace.ts:542](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/models/Workspace.ts#L542)

One request that made images, and the images from it that the session still showed.

The workspace records the request instead of the images. It records the request once, not once
per image, because one request for moments makes one image for each moment.

## Properties

### images

```ts
images: WorkspaceGeneratedFile[];
```

Defined in: [src/models/Workspace.ts:544](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/models/Workspace.ts#L544)

***

### request

```ts
request: WorkspaceGenerationRequest;
```

Defined in: [src/models/Workspace.ts:543](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/models/Workspace.ts#L543)
