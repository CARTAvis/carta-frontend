> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WorkspaceRestorer

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:210](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L210)

Brings a workspace back into the running session, one named stage at a time.

Restoring is not a single step: images have to exist before catalogs can be attached to them, a
catalog's rows have to match its saved query before its overlay is drawn, and the widgets and
plots showing a catalog can only be bound once it is loaded. Running the stages in a fixed order
makes what a restored session looks like a property of the workspace, rather than of which store
happened to be ready first.

The restorer owns the order and the loading. What each piece of state means stays with whoever
owns it: a frame's own config stores, a catalog's profile store for its table and query, and its
display store for how it is drawn.

## Implements

- [`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

## Constructors

### Constructor

```ts
new WorkspaceRestorer(
   workspace, 
   generation, 
   leftOut?, 
   options?
): WorkspaceRestorer;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:369](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L369)

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

##### generation

`number`

##### leftOut?

[`WorkspaceLeftOutItems`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceLeftOutItems.md)

##### options?

###### checkWindowSize?

`boolean`

#### Returns

`WorkspaceRestorer`

## Properties

### repointed

```ts
readonly repointed: WorkspaceRepointedSources;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:346](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L346)

The files that the user chose, for the images and catalogs that opened from them.

***

### SLOW_WIDGET_RESULTS_MS

```ts
readonly static SLOW_WIDGET_RESULTS_MS: 30000 = 30000;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:3265](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L3265)

The time after which the step of the widget results says that the wait is long, in milliseconds.

## Methods

### fileIdOf()

```ts
fileIdOf(workspaceImageId): number | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:3398](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L3398)

Returns the file ID that a workspace image has in this session, or nothing when the image was not restored.

#### Parameters

##### workspaceImageId

`number`

#### Returns

`number` | `undefined`

#### Implementation of

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md).[`fileIdOf`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md#fileidof)

***

### isActivePvPreviewPending()

```ts
isActivePvPreviewPending(): boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:894](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L894)

Returns whether the image in front was a PV preview that the restore makes again later. A
widget that follows the image in front then applies its saved view once the preview is in front.

#### Returns

`boolean`

#### Implementation of

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md).[`isActivePvPreviewPending`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md#isactivepvpreviewpending)

***

### regionIdOf()

```ts
regionIdOf(workspaceImageId, savedRegionId): number | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:2528](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L2528)

Returns the ID in this session of a region from the workspace, or nothing when the region was
not restored.

The cursor, the whole image and the other fixed region IDs are the same in every session. A
region of an image that is matched to another image belongs to that other image.

#### Parameters

##### workspaceImageId

`number` | `undefined`

the workspace ID of the image that the region was saved on. Leave
it out for the image that was in front.

##### savedRegionId

`number`

the ID that the region was saved with.

#### Returns

`number` | `undefined`

#### Implementation of

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md).[`regionIdOf`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md#regionidof)

***

### restore()

```ts
restore(): Generator<Promise<unknown>, WorkspaceIssue[], any>;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:435](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L435)

Restore the workspace, replacing whatever the session currently holds.

#### Returns

`Generator`\<`Promise`\<`unknown`>, [`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[], `any`>

one entry per item that could not be brought back as saved.

***

### wasActiveImageRestored()

```ts
wasActiveImageRestored(): boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:3393](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L3393)

Returns whether the image that was in front when the workspace was saved was restored. A widget that follows the active image showed this image.

#### Returns

`boolean`

#### Implementation of

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md).[`wasActiveImageRestored`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md#wasactiveimagerestored)

***

### wasCursorRestoredOn()

```ts
wasCursorRestoredOn(fileId): boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:3389](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L3389)

Returns whether the restore put the cursor back where it was saved on the image with this file ID.

#### Parameters

##### fileId

`number`

#### Returns

`boolean`

#### Implementation of

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md).[`wasCursorRestoredOn`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md#wascursorrestoredon)

***

### applyRepointedSources()

```ts
static applyRepointedSources(workspace, repointed): object;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:255](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L255)

Does what [withRepointedSources](#withrepointedsources) does, and also returns the changes that it skipped,
because the stored workspace no longer has the value that they start from.

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

##### repointed

[`WorkspaceSourceChanges`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceSourceChanges.md)

#### Returns

`object`

##### skipped

```ts
skipped: WorkspaceSourceChanges;
```

##### workspace

```ts
workspace: Workspace | undefined;
```

***

### claimGeneration()

```ts
static claimGeneration(): number;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:228](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L228)

Take the session over from whatever load is already running.

A restore is a long run of asynchronous stages, and nothing stops a second load being started
while the first is still in the middle of one. The two would otherwise go on interleaving
their images, catalogs and layout into one session. The newest load owns the session, and an
older one stops as soon as it next gets the chance.

#### Returns

`number`

which load this is, to be passed to the restorer and checked against afterwards.

***

### clearSession()

```ts
static clearSession(): void;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:1089](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L1089)

Stage 1: put the session back to an empty state for the workspace to be restored into.
Cancelling a load does the same, to close what the load has opened so far.

#### Returns

`void`

***

### isCurrentGeneration()

```ts
static isCurrentGeneration(generation): boolean;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:234](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L234)

Whether a load is still the one the session is following.

#### Parameters

##### generation

`number`

#### Returns

`boolean`

***

### savedPlaneOf()

```ts
static savedPlaneOf(request): 
  | WorkspaceImagePlane
  | null;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:2084](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L2084)

Returns the plane that a saved request records, for the images that a restore makes again to
record in turn. Returns null when the request has none or its plane is not valid, so that the
images do not record the plane that the source shows during the restore.

#### Parameters

##### request

###### plane?

`unknown`

#### Returns

\| [`WorkspaceImagePlane`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceImagePlane.md)
\| `null`

***

### withRepointedSources()

```ts
static withRepointedSources(workspace, repointed): Workspace | undefined;
```

Defined in: [src/stores/Workspace/WorkspaceRestorer.ts:247](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Workspace/WorkspaceRestorer.ts#L247)

Returns a copy of a stored workspace, with the sources of the images and catalogs that the
user chose new files for, and the mirrors that the user chose. Everything else is kept as
stored.

Change a source or a mirror only while the stored workspace still has the value that the user
started from. The workspace may have been saved again since then, and an ID may then name
another file. Returns undefined when nothing can be changed.

#### Parameters

##### workspace

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md)

##### repointed

[`WorkspaceSourceChanges`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceSourceChanges.md)

#### Returns

[`Workspace`](https://cartavis.org/carta-frontend/next/api/models/interfaces/Workspace.md) | `undefined`
