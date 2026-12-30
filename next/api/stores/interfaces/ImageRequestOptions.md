> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImageRequestOptions

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:288](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L288)

Options of a request that makes moment images or a PV image.

## Properties

### isStillWanted?

```ts
isStillWanted?: () => boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:293](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L293)

Called when the images are made. When it returns false, the images are closed on the backend
and not added to the session.

#### Returns

`boolean`

***

### plane?

```ts
plane?: 
  | WorkspaceImagePlane
  | null;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:314](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L314)

The plane that the made images record. When it is left out, the images record the plane that
the source shows when the request is sent. A workspace restore passes the saved plane, or null
when the saved request has none.

***

### regionShape?

```ts
regionShape?: WorkspaceRegionShape;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:306](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L306)

The shape of the region of the request, when the session does not know the region. A workspace
restore makes an image over the shape that its region had when the image was made, with a
region that only the backend knows.

***

### regionShapeOwner?

```ts
regionShapeOwner?: FrameStore;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:308](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L308)

The image that the region of `regionShape` belongs to, in whose pixels the shape is.

***

### shouldThrow?

```ts
shouldThrow?: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:300](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L300)

Whether the request throws the error of the backend, and throws an `ImageRequestCancelledError`
when the request is cancelled. Otherwise the request returns no images. When this option is
left out, the request throws the error of the backend only during a workspace restore, and
never throws an `ImageRequestCancelledError`.
