> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImageGeneration

Defined in: [src/stores/Frame/FrameStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L177)

The request that a generated image came from. For a moment image, also the moment that the image
shows. For an image of an image fitting, also whether it is the model or the residual.

## Properties

### fittingImage?

```ts
fittingImage?: FittingImageKind;
```

Defined in: [src/stores/Frame/FrameStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L180)

***

### moment?

```ts
moment?: any;
```

Defined in: [src/stores/Frame/FrameStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L179)

***

### request

```ts
request: ImageGenerationRequest;
```

Defined in: [src/stores/Frame/FrameStore.ts:178](https://github.com/CARTAvis/carta-frontend/blob/7dfdbf97ba597a6154718598567c96700ef92316/src/stores/Frame/FrameStore.ts#L178)
