> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Interface: ImageGenerationJobState

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:106](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L106)

What a script reads about a job.

## Properties

### error?

```ts
error?: string;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:120](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L120)

Why the job failed.

***

### fileId

```ts
fileId: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:110](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L110)

The file ID of the image that the images are made from.

***

### id

```ts
id: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L107)

***

### images

```ts
images: object[];
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:118](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L118)

The images that the job made. For a moment image, `moment` is the moment that it shows.

#### fileId

```ts
fileId: number;
```

#### moment?

```ts
moment?: any;
```

***

### isImageBusy

```ts
isImageBusy: boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:125](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L125)

Whether the image is still busy with the job. After a cancel it stays true until the backend
has stopped. Another job of the same kind can start on the image only when it is false.

***

### kind

```ts
kind: ImageGenerationJobKind;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:108](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L108)

***

### progress

```ts
progress: number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:116](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L116)

The progress of the job, from 0 to 1. It is 0 while the job waits for the region data, and
after the job fails or is cancelled.

***

### request

```ts
request: 
  | MomentJobRequest
  | PvJobRequest;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:130](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L130)

The settings that the job used, after the defaults are filled in. They are the same while
the job runs and after it ends.

***

### status

```ts
status: ImageGenerationJobStatus;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:111](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L111)
