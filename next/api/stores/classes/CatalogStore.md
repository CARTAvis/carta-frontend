> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CatalogStore

Defined in: [src/stores/Catalog/CatalogStore.ts:43](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L43)

## Properties

### catalogCounts

```ts
catalogCounts: Map<number, number>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:54](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L54)

***

### catalogDisplayStores

```ts
catalogDisplayStores: Map<number, CatalogDisplayStore>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L68)

***

### catalogImageIds

```ts
readonly catalogImageIds: any;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:58](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L58)

Catalog file ID : the file ID of the image it is overlaid on, in the order catalogs were opened.

***

### catalogProfileStores

```ts
catalogProfileStores: Map<number, 
  | CatalogProfileStore
| CatalogOnlineQueryProfileStore>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L66)

***

### catalogRequests

```ts
readonly catalogRequests: PendingRequestTracker<number>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L78)

The catalog requests whose rows are still arriving, keyed by catalog file ID.

A catalog answers with a run of responses rather than a reply, so whoever asked has to be
told when the last one has come, when none is coming, and when another request has taken
over. That is the same bookkeeping for any streamed request, so a tracker keeps it rather
than this store.

***

### widgetBindings

```ts
readonly widgetBindings: CatalogWidgetBindingStore;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L60)

Which catalog each table and plot widget shows.

## Accessors

### activeCatalogFiles

#### Get Signature

```ts
get activeCatalogFiles(): number[];
```

Defined in: [src/stores/Catalog/CatalogStore.ts:545](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L545)

##### Returns

`number`\[]

***

### catalogGLData

#### Get Signature

```ts
get catalogGLData(): Map<number, CatalogOverlayCoords>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L91)

##### Returns

`Map`\<`number`, `CatalogOverlayCoords`>

***

### isOpeningCatalog

#### Get Signature

```ts
get isOpeningCatalog(): boolean;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L398)

Whether a catalog is being opened: its file ID is held, but it is not in the session yet.

##### Returns

`boolean`

***

### streamingCatalogNames

#### Get Signature

```ts
get streamingCatalogNames(): string[];
```

Defined in: [src/stores/Catalog/CatalogStore.ts:583](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L583)

The catalogs whose rows are still arriving, named as the user sees them.

A catalog holds only part of its rows while a request is in flight, and each column is
allocated to the full requested size with the rows that have not arrived left empty, so what
is read off it in that state describes neither what was asked for nor what is there.

##### Returns

`string`\[]

***

### visibleCatalogFiles

#### Get Signature

```ts
get visibleCatalogFiles(): Map<FrameStore, number[]>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L554)

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md), `number`\[]>

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogStore;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:46](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L46)

##### Returns

`CatalogStore`

## Methods

### addCatalog()

```ts
addCatalog(fileId, size): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:402](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L402)

#### Parameters

##### fileId

`number`

##### size

`number`

#### Returns

`void`

***

### catalogsOn()

```ts
catalogsOn(imageFileId): number[];
```

Defined in: [src/stores/Catalog/CatalogStore.ts:528](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L528)

The catalogs overlaid on one image, in the order they were opened.

#### Parameters

##### imageFileId

`number`

#### Returns

`number`\[]

***

### clearImageCoordsData()

```ts
clearImageCoordsData(fileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:476](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L476)

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### close()

```ts
close(fileId): boolean;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:494](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L494)

Close a catalog. Each widget that shows it moves to another catalog of the same image. If there
is none, the widget moves to a catalog of the image in front, or shows none. Nothing is closed
when the backend cannot be told.

#### Parameters

##### fileId

`number`

#### Returns

`boolean`

whether the catalog was closed.

***

### closeCatalogsOn()

```ts
closeCatalogsOn(imageFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:539](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L539)

Close every catalog overlaid on an image that is being closed.

#### Parameters

##### imageFileId

`number`

#### Returns

`void`

***

### convertToImageCoordinate()

```ts
convertToImageCoordinate(
   fileId, 
   xData, 
   yData, 
   wcsInfo, 
   xUnit, 
   yUnit, 
   catalogCoordinateSystem, 
   subsetEndIndex, 
   subsetDataSize, 
   maxRows?
): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:413](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L413)

#### Parameters

##### fileId

`number`

##### xData

`number`\[]

##### yData

`number`\[]

##### wcsInfo

`FrameSet`

##### xUnit

`string`

##### yUnit

`string`

##### catalogCoordinateSystem

[`CatalogCoordinateSystem`](https://cartavis.org/carta-frontend/next/api/utilities/index.md#catalogcoordinatesystem)

##### subsetEndIndex

`number`

##### subsetDataSize

`number`

##### maxRows?

`number`

#### Returns

`void`

***

### failRequest()

```ts
failRequest(catalogFileId, message): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:317](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L317)

A request failure also ends non-Restore loading, which has no pending wait.

#### Parameters

##### catalogFileId

`number`

##### message

`string`

#### Returns

`void`

***

### forgetPendingOpens()

```ts
forgetPendingOpens(): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:393](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L393)

Releases the file IDs of the catalogs being opened, for requests that will get no answer.

#### Returns

`void`

***

### frameOf()

```ts
frameOf(catalogFileId): FrameStore | undefined;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:522](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L522)

The image a catalog is overlaid on, while that image is open.

#### Parameters

##### catalogFileId

`number`

#### Returns

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md) | `undefined`

***

### getCatalogDisplayStore()

```ts
getCatalogDisplayStore(fileId): CatalogDisplayStore | undefined;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:771](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L771)

The display store of a catalog, or undefined when the catalog has none.

#### Parameters

##### fileId

`number`

#### Returns

[`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md) | `undefined`

***

### getCatalogFileNames()

```ts
getCatalogFileNames(fileIds): Map<number, string>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:593](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L593)

#### Parameters

##### fileIds

`number`\[]

#### Returns

`Map`\<`number`, `string`>

***

### getFrameMinMaxPoints()

```ts
getFrameMinMaxPoints(frameId): object;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:833](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L833)

#### Parameters

##### frameId

`number`

#### Returns

`object`

##### maxX

```ts
maxX: number;
```

##### maxY

```ts
maxY: number;
```

##### minX

```ts
minX: number;
```

##### minY

```ts
minY: number;
```

***

### getOrCreateCatalogDisplayStore()

```ts
getOrCreateCatalogDisplayStore(fileId): CatalogDisplayStore;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:782](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L782)

As [getCatalogDisplayStore](#getcatalogdisplaystore), but creates the display store when the catalog has none.

#### Parameters

##### fileId

`number`

#### Returns

[`CatalogDisplayStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogDisplayStore.md)

***

### handleFilterStream()

```ts
handleFilterStream(__namedParameters): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L251)

Accept only the current stream, then update its rows and finish its request.

#### Parameters

##### \_\_namedParameters

[`StreamedMessage`](https://cartavis.org/carta-frontend/next/api/services/interfaces/StreamedMessage.md)\<`CatalogFilterResponse`>

#### Returns

`void`

***

### imageIdOf()

```ts
imageIdOf(catalogFileId): number | undefined;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:517](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L517)

The file ID of the image a catalog is overlaid on.

#### Parameters

##### catalogFileId

`number`

#### Returns

`number` | `undefined`

***

### interruptRequests()

```ts
interruptRequests(message): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:322](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L322)

Give up on every catalog request in flight, waited for or not, when a new workspace takes over.

#### Parameters

##### message

`string`

#### Returns

`void`

***

### open()

```ts
open(frame, load): Promise<number | undefined>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:341](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L341)

Open a catalog over an image.

The catalog's file ID is held while `load` runs, so a catalog asked for meanwhile is not given
the same one, and is let go however loading ends. `load` builds the catalog's rows for that ID,
or returns undefined when there is no catalog to open; an error it throws is passed on.

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### load

(`fileId`) => `Promise`\<
\| [`CatalogProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogProfileStore.md)
\| [`CatalogOnlineQueryProfileStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogOnlineQueryProfileStore.md)
\| `undefined`>

#### Returns

`Promise`\<`number` | `undefined`>

the catalog's file ID, or undefined when there was nothing to open or the image was
closed while the catalog loaded.

***

### plotImageOverlay()

```ts
plotImageOverlay(catalogFileId, overlay?): boolean;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:614](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L614)

Draw a catalog over the image it is associated with, from the columns its display config
names as the position axes. When a saved overlay is given, use its columns and coordinate
system instead.

#### Parameters

##### catalogFileId

`number`

##### overlay?

[`WorkspaceCatalogImageOverlay`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceCatalogImageOverlay.md)

#### Returns

`boolean`

whether the overlay could be drawn.

***

### removeCatalogDisplayStore()

```ts
removeCatalogDisplayStore(fileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:776](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L776)

Releases the display store of a catalog that is being closed.

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### requestColumns()

```ts
requestColumns(catalogFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:163](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L163)

Ask again for the rows the table shows, with the columns it now shows. Keep the rows. Keep the overlay when the rows held can still place it.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### requestFilteredRows()

```ts
requestFilteredRows(catalogFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:139](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L139)

Apply the current table filters, including columns needed by a hidden overlay mapping.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### requestMoreRows()

```ts
requestMoreRows(catalogFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:213](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L213)

Ask for the next table chunk only when the previous one has finished.

A restore still waiting for its rows counts as unfinished too. The restore marks the catalog as
loading, so this is only a safeguard: the wait is what the restore itself is held open by, and
a request sent while it is open would take over from it and leave it reported as failed.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### requestPlotRows()

```ts
requestPlotRows(catalogFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L226)

Ask for rows that a catalog plot does not yet hold.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### requestSortedRows()

```ts
requestSortedRows(
   catalogFileId, 
   columnName, 
   sortingType
): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:193](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L193)

Sort the table again after the user changes the sort order. A file catalog asks the backend for its rows again. An online catalog sorts the rows it holds.

#### Parameters

##### catalogFileId

`number`

##### columnName

`string`

##### sortingType

`any`

#### Returns

`void`

***

### resetActiveCatalogFile()

```ts
resetActiveCatalogFile(imageFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:512](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L512)

#### Parameters

##### imageFileId

`number`

#### Returns

`void`

***

### resetCatalogRows()

```ts
resetCatalogRows(catalogFileId): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L234)

Restore the table's default request while clearing its selection and display mappings.

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### resetRequests()

```ts
resetRequests(message): void;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:327](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L327)

A new connection can reuse request IDs from the old one.

#### Parameters

##### message

`string`

#### Returns

`void`

***

### restoreCatalogFromWorkspace()

```ts
restoreCatalogFromWorkspace(catalogFileId, options?): Promise<CatalogRestoreOutcome>;
```

Defined in: [src/stores/Catalog/CatalogStore.ts:684](https://github.com/CARTAvis/carta-frontend/blob/23c4f482d264947b9232a0301e9fdc3a0abb2ce7/src/stores/Catalog/CatalogStore.ts#L684)

Bring a catalog back to the rows a workspace saved, once its display config has been applied,
and draw the overlay it was saved with.

A file-based catalog opens with a preview of its first rows, read before the saved filters,
sorting and columns existed. The preview is dropped and the catalog is asked for again from
its first row, so that neither the table nor the overlay is left holding preview rows the
saved query would not have selected. The overlay is set up before the request goes out,
because each batch of rows is drawn as it arrives.

Starts the request before returning, so Restore can start every catalog before awaiting any
result. An already-loaded online catalog completes without another backend request.

#### Parameters

##### catalogFileId

`number`

##### options?

[`WorkspaceCatalogRestoreOptions`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/WorkspaceCatalogRestoreOptions.md) = `{}`

#### Returns

`Promise`\<[`CatalogRestoreOutcome`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogRestoreOutcome.md)>
