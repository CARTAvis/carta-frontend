> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImageGeneration

Defined in: [src/stores/Frame/FrameStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L171)

The request that a generated image came from. For a moment image, also the moment that the image
shows. For an image of an image fitting, also whether it is the model or the residual.

## Properties

### fittingImage?

```ts
fittingImage?: FittingImageKind;
```

Defined in: [src/stores/Frame/FrameStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L174)

***

### moment?

```ts
moment?: any;
```

Defined in: [src/stores/Frame/FrameStore.ts:173](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L173)

***

### request

```ts
request: ImageGenerationRequest;
```

Defined in: [src/stores/Frame/FrameStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/Frame/FrameStore.ts#L172)
