> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: SpectralRangeSettings

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:16](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L16)

A channel range, given as spectral values.

## Properties

### max

```ts
max: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:18](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L18)

***

### min

```ts
min: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:17](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L17)

***

### system?

```ts
system?: SpectralSystem;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:28](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L28)

The spectral system of the values. The default is the system that the image shows.

***

### type?

```ts
type?: SpectralType;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:20](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L20)

The spectral type of the values. The default is the type that the image shows.

***

### unit?

```ts
unit?: SpectralUnit;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:26](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L26)

The unit of the values. The default is the unit that the image shows, when `type` is the type
that the image shows. Otherwise the default is the first unit that the image supports for
`type`.
