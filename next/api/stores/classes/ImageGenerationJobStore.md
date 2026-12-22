> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: ImageGenerationJobStore

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:266](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L266)

The jobs that make moment images and PV images for scripts.

A job starts at once and runs in the background. A script then reads its status and progress,
waits for it, or cancels it. This way a script does not need to guess how long a large cube
takes. The jobs are kept until the session ends. An ended job keeps only the file IDs of its images.

## Constructors

### Constructor

```ts
new ImageGenerationJobStore(appStore): ImageGenerationJobStore;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:270](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L270)

#### Parameters

##### appStore

[`AppStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/AppStore.md)

#### Returns

`ImageGenerationJobStore`

## Methods

### cancelJob()

```ts
cancelJob(jobId): void;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:386](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L386)

Cancels a running job. Images that the backend still makes for it are closed without being
shown. Does nothing when the job has already ended.

#### Parameters

##### jobId

`number`

#### Returns

`void`

#### Throws

When there is no job with the ID `jobId`.

***

### cancelWaitingMomentJob()

```ts
cancelWaitingMomentJob(frame): void;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:395](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L395)

Cancels the moment job of the image `frame` when the job still waits for the region data. The
GUI calls it when the user cancels in the progress dialog. A job that has sent its request
ends with the answer of the backend to the cancel.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

`void`

***

### getJob()

```ts
getJob(jobId): ImageGenerationJobState;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:376](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L376)

Returns what a script reads about a job.

#### Parameters

##### jobId

`number`

#### Returns

[`ImageGenerationJobState`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/ImageGenerationJobState.md)

#### Throws

When there is no job with the ID `jobId`.

***

### hasRunningJobs()

```ts
hasRunningJobs(): boolean;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:407](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L407)

Returns whether a job is running. A running job adds its images to the session later, also
while it waits for the region data.

#### Returns

`boolean`

***

### startMoments()

```ts
startMoments(fileId, settings): number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:280](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L280)

Starts a job that makes moment images of the image with the file ID `fileId`.

#### Parameters

##### fileId

`number`

##### settings

[`MomentJobSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/MomentJobSettings.md)

#### Returns

`number`

the ID of the job.

#### Throws

When a workspace is loading, when the image is not open, when an animation plays,
when the image already makes moment images, when `momentProblemOf` finds a problem,
or when the settings are not valid.

***

### startPv()

```ts
startPv(fileId, settings): number;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:330](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L330)

Starts a job that makes a PV image of the image with the file ID `fileId`.

#### Parameters

##### fileId

`number`

##### settings

[`PvJobSettings`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/PvJobSettings.md)

#### Returns

`number`

the ID of the job.

#### Throws

When a workspace is loading, when the image is not open, when an animation plays,
when the image already makes a PV image, when `pvProblemOf` finds a problem, or when
the settings are not valid.

***

### channelRangeOf()

```ts
static channelRangeOf(frame, settings): 
  | {
  max: number;
  min: number;
}
  | undefined;
```

Defined in: [src/stores/ImageGeneration/ImageGenerationJobStore.ts:568](https://github.com/CARTAvis/carta-frontend/blob/72c59f553d9eaa90090e8ba83c3431d78129225c/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L568)

Returns the channel range of a job as channel indices, with the smaller index first. Returns
nothing when the settings give no range.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### settings

`ChannelSettings`

#### Returns

\| \{
`max`: `number`;
`min`: `number`;
}
\| `undefined`

#### Throws

When the settings give both channels and spectral values, or a range that the image
cannot use.
