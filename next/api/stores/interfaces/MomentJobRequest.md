> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: MomentJobRequest

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L76)

The settings that a moment job used, after the defaults are filled in.

## Properties

### channelRange

```ts
channelRange: ChannelRange;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L82)

The first and last channel that the job uses.

***

### keep

```ts
keep: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:88](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L88)

Whether the job keeps the moment images made before.

***

### mask

```ts
mask: MomentMask;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L84)

How the pixel range masks the cube.

***

### moments

```ts
moments: Moment[];
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L80)

The moments that the job makes.

***

### pixelRange

```ts
pixelRange: object;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:86](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L86)

The pixel range of the mask.

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### regionId

```ts
regionId: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L78)

The region that the moments are made over. It is -1 for the whole image.
