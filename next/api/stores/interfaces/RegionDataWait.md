> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: RegionDataWait\<T>

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:213](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L213)

A wait for the backend to keep the data of a region.

## Type Parameters

### T

`T` _extends_ `string`

## Properties

### ready

```ts
ready: Promise<T | "ready" | "closed">;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:218](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L218)

Resolves with "ready" when the backend keeps the data, with "closed" when the image is closed
first, or with the outcome that `stop` was called with.

***

### stop

```ts
stop: (outcome) => void;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationRequests.ts:220](https://github.com/CARTAvis/carta-frontend/blob/fcb326dc63b0126c85640790a55e700bfa3e82b3/src/stores/ImageGeneration/ImageGenerationRequests.ts#L220)

Ends the wait with `outcome`. Does nothing when the wait has already ended.

#### Parameters

##### outcome

`T`

#### Returns

`void`
