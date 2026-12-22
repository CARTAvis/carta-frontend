> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: RegionDataWait\<T>

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:217](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ImageGeneration/ImageGenerationRequests.ts#L217)

A wait for the backend to keep the data of a region.

## Type Parameters

### T

`T` _extends_ `string`

## Properties

### ready

```ts
ready: Promise<T | "ready" | "closed">;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:222](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ImageGeneration/ImageGenerationRequests.ts#L222)

Resolves with "ready" when the backend keeps the data, with "closed" when the image is closed
first, or with the outcome that `stop` was called with.

***

### stop

```ts
stop: (outcome) => void;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:224](https://github.com/CARTAvis/carta-frontend/blob/4b022bc5ea3aeff9c5c758f591f69407731e0c09/src/stores/ImageGeneration/ImageGenerationRequests.ts#L224)

Ends the wait with `outcome`. Does nothing when the wait has already ended.

#### Parameters

##### outcome

`T`

#### Returns

`void`
