> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: MomentJobSettings

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:42](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L42)

The settings of a job that makes moment images.

## Extends

- `ChannelSettings`

## Properties

### channels?

```ts
channels?: object;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L37)

The first and last channel, as channel indices.

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

#### Inherited from

`ChannelSettings.channels`

***

### keep?

```ts
keep?: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:51](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L51)

Whether to keep the moment images made before. The default is false, as in the GUI.

***

### mask?

```ts
mask?: any;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:47](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L47)

How the pixel range masks the cube. The default is no mask.

***

### moments

```ts
moments: Moment[];
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L43)

***

### pixelRange?

```ts
pixelRange?: object;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:49](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L49)

The pixel range of the mask. It is needed when `mask` is not `None`.

#### max

```ts
max: number;
```

#### min

```ts
min: number;
```

***

### regionId?

```ts
regionId?: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:45](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L45)

The closed region that the moments are made over. The default is the whole image.

***

### spectralRange?

```ts
spectralRange?: SpectralRangeSettings;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L38)

#### Inherited from

`ChannelSettings.spectralRange`
