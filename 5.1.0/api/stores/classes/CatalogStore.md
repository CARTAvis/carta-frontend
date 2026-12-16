> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: CatalogStore

Defined in: stores/Catalog/CatalogStore.ts:16

## Properties

### catalogCounts

```ts
catalogCounts: Map<number, number>;
```

Defined in: stores/Catalog/CatalogStore.ts:31

***

### catalogPlots

```ts
catalogPlots: Map<string, ObservableMap<number, string>>;
```

Defined in: stores/Catalog/CatalogStore.ts:37

***

### catalogProfiles

```ts
catalogProfiles: Map<string, number>;
```

Defined in: stores/Catalog/CatalogStore.ts:35

***

### catalogProfileStores

```ts
catalogProfileStores: Map<number, 
  | CatalogProfileStore
| CatalogOnlineQueryProfileStore>;
```

Defined in: stores/Catalog/CatalogStore.ts:39

***

### catalogWidgets

```ts
catalogWidgets: Map<number, string>;
```

Defined in: stores/Catalog/CatalogStore.ts:41

***

### imageAssociatedCatalogId

```ts
imageAssociatedCatalogId: Map<number, number[]>;
```

Defined in: stores/Catalog/CatalogStore.ts:33

## Accessors

### activeCatalogFiles

#### Get Signature

```ts
get activeCatalogFiles(): number[];
```

Defined in: stores/Catalog/CatalogStore.ts:227

##### Returns

`number`\[]

***

### catalogGLData

#### Get Signature

```ts
get catalogGLData(): Map<number, CatalogOverlayCoords>;
```

Defined in: stores/Catalog/CatalogStore.ts:54

##### Returns

`Map`\<`number`, `CatalogOverlayCoords`>

***

### visibleCatalogFiles

#### Get Signature

```ts
get visibleCatalogFiles(): Map<FrameStore, number[]>;
```

Defined in: stores/Catalog/CatalogStore.ts:236

##### Returns

`Map`\<[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md), `number`\[]>

***

### Instance

#### Get Signature

```ts
get static Instance(): CatalogStore;
```

Defined in: stores/Catalog/CatalogStore.ts:19

##### Returns

`CatalogStore`

## Methods

### addCatalog()

```ts
addCatalog(fileId, size): void;
```

Defined in: stores/Catalog/CatalogStore.ts:58

#### Parameters

##### fileId

`number`

##### size

`number`

#### Returns

`void`

***

### clearCatalogPlotsByComponentId()

```ts
clearCatalogPlotsByComponentId(componentId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:195

#### Parameters

##### componentId

`string`

#### Returns

`void`

***

### clearCatalogPlotsByFileId()

```ts
clearCatalogPlotsByFileId(fileId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:185

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### clearCatalogPlotsByWidgetId()

```ts
clearCatalogPlotsByWidgetId(widgetId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:205

#### Parameters

##### widgetId

`string`

#### Returns

`void`

***

### clearImageCoordsData()

```ts
clearImageCoordsData(fileId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:103

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### closeAssociatedCatalog()

```ts
closeAssociatedCatalog(imageFileId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:212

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
   catalogFrame, 
   subsetEndIndex, 
   subsetDataSize
): void;
```

Defined in: stores/Catalog/CatalogStore.ts:66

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

##### catalogFrame

[`CatalogSystemType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/CatalogSystemType.md)

##### subsetEndIndex

`number`

##### subsetDataSize

`number`

#### Returns

`void`

***

### getAssociatedIdByWidgetId()

```ts
getAssociatedIdByWidgetId(catalogPlotWidgetId): object;
```

Defined in: stores/Catalog/CatalogStore.ts:268

#### Parameters

##### catalogPlotWidgetId

`string`

#### Returns

`object`

##### catalogFileId

```ts
catalogFileId: number;
```

##### catalogPlotComponentId

```ts
catalogPlotComponentId: string;
```

***

### getCatalogFileNames()

```ts
getCatalogFileNames(fileIds): Map<number, string>;
```

Defined in: stores/Catalog/CatalogStore.ts:282

#### Parameters

##### fileIds

`number`\[]

#### Returns

`Map`\<`number`, `string`>

***

### getCatalogWidgetStore()

```ts
getCatalogWidgetStore(fileId): CatalogWidgetStore;
```

Defined in: stores/Catalog/CatalogStore.ts:297

#### Parameters

##### fileId

`number`

#### Returns

[`CatalogWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CatalogWidgetStore.md)

***

### getFrameIdByCatalogId()

```ts
getFrameIdByCatalogId(catalogId): number;
```

Defined in: stores/Catalog/CatalogStore.ts:258

#### Parameters

##### catalogId

`number`

#### Returns

`number`

***

### getFrameMinMaxPoints()

```ts
getFrameMinMaxPoints(frameId): object;
```

Defined in: stores/Catalog/CatalogStore.ts:357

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

### getImageIdByCatalog()

```ts
getImageIdByCatalog(catalogFileId): number;
```

Defined in: stores/Catalog/CatalogStore.ts:163

#### Parameters

##### catalogFileId

`number`

#### Returns

`number`

***

### removeCatalog()

```ts
removeCatalog(fileId, catalogComponentId?): void;
```

Defined in: stores/Catalog/CatalogStore.ts:114

#### Parameters

##### fileId

`number`

##### catalogComponentId?

`string`

#### Returns

`void`

***

### resetActiveCatalogFile()

```ts
resetActiveCatalogFile(imageFileId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:142

#### Parameters

##### imageFileId

`number`

#### Returns

`void`

***

### setCatalogPlots()

```ts
setCatalogPlots(
   componentId, 
   fileId, 
   widgetId
): void;
```

Defined in: stores/Catalog/CatalogStore.ts:173

#### Parameters

##### componentId

`string`

##### fileId

`number`

##### widgetId

`string`

#### Returns

`void`

***

### updateCatalogProfiles()

```ts
updateCatalogProfiles(catalogFileId): void;
```

Defined in: stores/Catalog/CatalogStore.ts:153

#### Parameters

##### catalogFileId

`number`

#### Returns

`void`

***

### updateImageAssociatedCatalogId()

```ts
updateImageAssociatedCatalogId(activeFrameIndex, associatedCatalogFiles): void;
```

Defined in: stores/Catalog/CatalogStore.ts:138

#### Parameters

##### activeFrameIndex

`number`

##### associatedCatalogFiles

`number`\[]

#### Returns

`void`
