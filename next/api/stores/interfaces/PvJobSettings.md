> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: PvJobSettings

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:55](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L55)

The settings of a job that makes a PV image.

## Extends

- `ChannelSettings`

## Properties

### channels?

```ts
channels?: object;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:37](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L37)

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

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L66)

Whether to keep the PV images made before. The default is false, as in the GUI.

***

### regionId

```ts
regionId: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:57](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L57)

The line or polyline region that the cut follows.

***

### reverse?

```ts
reverse?: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L64)

Whether the position axis is drawn vertically. The default follows the user preference that
the PV generator of the GUI also starts with.

***

### spectralRange?

```ts
spectralRange?: SpectralRangeSettings;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:38](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L38)

#### Inherited from

`ChannelSettings.spectralRange`

***

### width?

```ts
width?: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:59](https://github.com/CARTAvis/carta-frontend/blob/5cb799414be41374225e583d9990b63a946227e6/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L59)

How many pixels wide the cut is averaged over. The default is 3, as in the GUI.
