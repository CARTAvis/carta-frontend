> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: PvJobRequest

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:92](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L92)

The settings that a PV job used, after the defaults are filled in.

## Properties

### channelRange

```ts
channelRange: ChannelRange | null;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:98](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L98)

The first and last channel that the job uses. It is null when the job uses all channels.

***

### keep

```ts
keep: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:102](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L102)

Whether the job keeps the PV images made before.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L94)

The line or polyline region that the cut follows.

***

### reverse

```ts
reverse: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:100](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L100)

Whether the position axis is drawn vertically.

***

### width

```ts
width: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L96)

How many pixels wide the cut is averaged over.
