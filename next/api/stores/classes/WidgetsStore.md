> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: WidgetsStore

Defined in: [src/stores/Widgets/WidgetsStore.ts:153](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L153)

## Properties

### animatorWidgets

```ts
animatorWidgets: Map<string, AnimatorWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:174](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L174)

***

### CARTAWidgets

```ts
readonly CARTAWidgets: Map<WidgetType, {
  icon: string;
  isCustomIcon: boolean;
  onClick: () => void;
  widgetConfig: DefaultWidgetConfig;
}>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:203](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L203)

***

### catalogPlotWidgets

```ts
catalogPlotWidgets: Map<string, CatalogPlotWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:180](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L180)

***

### catalogWidgets

```ts
catalogWidgets: Map<string, CatalogWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:179](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L179)

***

### channelMapControlWidgets

```ts
channelMapControlWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:175](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L175)

***

### cursorInfoWidgets

```ts
cursorInfoWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:182](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L182)

***

### floatingSettingsWidgets

```ts
floatingSettingsWidgets: Map<string, string>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:177](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L177)

***

### floatingWidgets

```ts
floatingWidgets: WidgetConfig[] = [];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:164](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L164)

***

### histogramWidgets

```ts
histogramWidgets: Map<string, HistogramWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:170](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L170)

***

### layerListWidgets

```ts
layerListWidgets: Map<string, LayerListWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:171](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L171)

***

### logWidgets

```ts
logWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:172](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L172)

***

### pvGeneratorWidgets

```ts
pvGeneratorWidgets: Map<string, PvGeneratorWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:183](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L183)

***

### regionListWidgets

```ts
regionListWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:173](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L173)

***

### renderConfigWidgets

```ts
renderConfigWidgets: Map<string, RenderConfigWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:166](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L166)

***

### spatialProfileWidgets

```ts
spatialProfileWidgets: Map<string, SpatialProfileWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:167](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L167)

***

### spectralLineQueryWidgets

```ts
spectralLineQueryWidgets: Map<string, SpectralLineQueryWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:181](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L181)

***

### spectralProfileWidgets

```ts
spectralProfileWidgets: Map<string, SpectralProfileWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:168](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L168)

***

### statsWidgets

```ts
statsWidgets: Map<string, StatsWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:169](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L169)

***

### stokesAnalysisWidgets

```ts
stokesAnalysisWidgets: Map<string, StokesAnalysisWidgetStore>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:176](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L176)

## Accessors

### hasSpectralProfiler

#### Get Signature

```ts
get hasSpectralProfiler(): boolean;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1814](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1814)

##### Returns

`boolean`

***

### imageViewWidgetTitle

#### Get Signature

```ts
get imageViewWidgetTitle(): string;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1677](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1677)

The title of the image view widget, which is the file name of the active image. If the active image is a PV preview, the title is the file name of the first image on the page.

##### Returns

`string`

***

### isSpectralWidgetStreamingData

#### Get Signature

```ts
get isSpectralWidgetStreamingData(): boolean;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1819](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1819)

##### Returns

`boolean`

***

### spectralProfilerList

#### Get Signature

```ts
get spectralProfilerList(): string[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1810](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1810)

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): WidgetsStore;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:156](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L156)

##### Returns

`WidgetsStore`

## Methods

### addCatalogPlotWidget()

```ts
addCatalogPlotWidget(
   props, 
   id?, 
   widgetSettings?
): string | null;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1972](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1972)

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addFloatingSettingsWidget()

```ts
addFloatingSettingsWidget(
   id?, 
   parentId, 
   type
): string | null;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2035](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2035)

#### Parameters

##### id?

`string` | `null` = `null`

##### parentId

`string`

##### type

`string`

#### Returns

`string` | `null`

***

### addFloatingWidget()

```ts
addFloatingWidget(widget): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2064](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2064)

#### Parameters

##### widget

[`WidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetConfig.md)

#### Returns

`void`

***

### addWidget()

```ts
addWidget(
   widgetType, 
   id?, 
   widgetSettings?, 
   persistence?
): string | null;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1753](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1753)

Adds a store for a widget whose registration has `createStore`, and applies the settings that a
layout saved for it. Returns the ID that the layout uses for the widget, or null when no store
is created. This ID is not the `widgetId` of the widget.

#### Parameters

##### widgetType

`string`

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

##### persistence?

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence) = `"regular"`

the kind of layout that saved the settings.

#### Returns

`string` | `null`

***

### attachDockedPvPreviews()

```ts
attachDockedPvPreviews(modelJson): string[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2114](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2114)

Shows each docked PV Preview Viewer of the layout copy of a workspace in its PV generator again.
Call this after the widgets are made, and before the layout is made from `modelJson`. The
viewer gets the ID that docking a floating viewer gives it. Then the preview is shown in it when
the restore makes the preview again, and closing the viewer closes the preview.

#### Parameters

##### modelJson

###### layout?

`unknown`

#### Returns

`string`\[]

the IDs of the viewers whose PV generator was not restored. Delete them from the layout.

***

### catalogWidgetStore()

```ts
catalogWidgetStore(componentId): CatalogWidgetStore | undefined;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1940](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1940)

The widget-scoped state one catalog overlay component holds, if it has been given any.

#### Parameters

##### componentId

`string`

#### Returns

[`CatalogWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogWidgetStore.md) | `undefined`

***

### changeWidgetId()

```ts
changeWidgetId(id, newId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1738](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1738)

#### Parameters

##### id

`string`

##### newId

`string`

#### Returns

`void`

***

### clearDockedWidgets()

```ts
clearDockedWidgets(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:829](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L829)

#### Returns

`void`

***

### clearPopoutPositions()

```ts
clearPopoutPositions(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:836](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L836)

#### Returns

`void`

***

### closePvPreviewViewer()

```ts
closePvPreviewViewer(generatorId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2155](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2155)

Closes the PV Preview Viewer of the PV generator with this layout ID, docked or floating.

#### Parameters

##### generatorId

`string`

#### Returns

`void`

***

### createFloatingAnimatorWidget()

```ts
createFloatingAnimatorWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1799](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1799)

#### Returns

`void`

***

### createFloatingCatalogPlotWidget()

```ts
createFloatingCatalogPlotWidget(props): object;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1958](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1958)

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/next/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

#### Returns

`object`

##### widgetComponentId

```ts
widgetComponentId: string;
```

##### widgetStoreId

```ts
widgetStoreId: string | null;
```

***

### createFloatingCatalogWidget()

```ts
createFloatingCatalogWidget(catalogFileId): string;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1895](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1895)

#### Parameters

##### catalogFileId

`number`

#### Returns

`string`

***

### createFloatingChannelMapControlWidget()

```ts
createFloatingChannelMapControlWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1800](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1800)

#### Returns

`void`

***

### createFloatingCursorInfoWidget()

```ts
createFloatingCursorInfoWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1803](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1803)

#### Returns

`void`

***

### createFloatingHistogramWidget()

```ts
createFloatingHistogramWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1796](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1796)

#### Returns

`void`

***

### createFloatingLayerListWidget()

```ts
createFloatingLayerListWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1802](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1802)

#### Returns

`void`

***

### createFloatingLogWidget()

```ts
createFloatingLogWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1798](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1798)

#### Returns

`void`

***

### createFloatingPvGeneratorWidget()

```ts
createFloatingPvGeneratorWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1804](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1804)

#### Returns

`void`

***

### createFloatingRegionListWidget()

```ts
createFloatingRegionListWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1801](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1801)

#### Returns

`void`

***

### createFloatingRenderWidget()

```ts
createFloatingRenderWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1797](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1797)

#### Returns

`void`

***

### createFloatingSettingsWidget()

```ts
createFloatingSettingsWidget(
   title, 
   parentId, 
   parentType
): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1994](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1994)

#### Parameters

##### title

`string`

##### parentId

`string`

##### parentType

`string`

#### Returns

`void`

***

### createFloatingSpatialProfilerWidget()

```ts
createFloatingSpatialProfilerWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1791](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1791)

#### Returns

`void`

***

### createFloatingSpectralLineQueryWidget()

```ts
createFloatingSpectralLineQueryWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1794](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1794)

#### Returns

`void`

***

### createFloatingSpectralProfilerWidget()

```ts
createFloatingSpectralProfilerWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1792](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1792)

#### Returns

`void`

***

### createFloatingStatsWidget()

```ts
createFloatingStatsWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1795](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1795)

#### Returns

`void`

***

### createFloatingStokesWidget()

```ts
createFloatingStokesWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1793](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1793)

#### Returns

`void`

***

### createFloatingWidget()

```ts
createFloatingWidget(savedConfig, persistence): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:901](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L901)

Adds a floating widget that a layout saved.

#### Parameters

##### savedConfig

`any`

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout. A regular layout places a widget at a position of 0 by
the default offset, and adds it without a stacking order.

#### Returns

`void`

***

### createFloatingWidgetOfType()

```ts
createFloatingWidgetOfType(widgetType): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1781](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1781)

#### Parameters

##### widgetType

`string`

#### Returns

`void`

***

### deleteCatalogWidget()

```ts
deleteCatalogWidget(componentId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1934](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1934)

Drop a catalog widget's state.

#### Parameters

##### componentId

`string`

#### Returns

`void`

***

### getCatalogWidgetStore()

```ts
getCatalogWidgetStore(componentId, selectedCatalogId?): CatalogWidgetStore;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1945](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1945)

Get or create the widget-scoped state for one catalog overlay component.

#### Parameters

##### componentId

`string`

##### selectedCatalogId?

`number`

#### Returns

[`CatalogWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CatalogWidgetStore.md)

***

### getSpectralWidgetStoreByID()

```ts
getSpectralWidgetStoreByID(id): 
  | SpectralProfileWidgetStore
  | undefined;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1827](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1827)

#### Parameters

##### id

`string`

#### Returns

\| [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)
\| `undefined`

***

### handleToolbarWidgetDragStart()

```ts
handleToolbarWidgetDragStart(e, widgetConfig): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2181](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2181)

#### Parameters

##### e

`DragEvent`

##### widgetConfig

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/interfaces/DefaultWidgetConfig.md)

#### Returns

`void`

***

### initWidgets()

```ts
initWidgets(
   componentConfigs, 
   floating, 
   persistence
): string[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:947](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L947)

Adds the stores of the widgets that a layout creates.

#### Parameters

##### componentConfigs

`any`\[]

##### floating

`any`\[]

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout. Only the layout copy of a workspace applies the image
view settings and the WCS overlay.

#### Returns

`string`\[]

what could not be applied as the layout saved it.

***

### layoutIdOf()

```ts
layoutIdOf(widgetType, workspaceId): string | undefined;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2025](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2025)

Returns the ID that the layout uses for the widget that a workspace saved as `workspaceId`.
Returns undefined when no such widget is open.

#### Parameters

##### widgetType

`string`

##### workspaceId

`string`

#### Returns

`string` | `undefined`

***

### nameRestoredWidgetTabs()

```ts
nameRestoredWidgetTabs(plotWidgets): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:541](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L541)

Keeps the tab of each restored profile, analysis and statistics widget named after the image
and region that it shows, until the widget is removed. A tab that is not shown is not mounted,
so its widget cannot name it. The widget, once mounted, sets the same title.

#### Parameters

##### plotWidgets

\| `Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>
\| `undefined`

#### Returns

`void`

***

### onAction()

```ts
onAction(action): any;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1179](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1179)

#### Parameters

##### action

`any`

#### Returns

`any`

***

### onChannelMapButtonClick()

```ts
onChannelMapButtonClick(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1645](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1645)

#### Returns

`void`

***

### onCogPinedClick()

```ts
onCogPinedClick(node): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1486](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1486)

#### Parameters

##### node

`TabNode`

#### Returns

`void`

***

### onHelpPinedClick()

```ts
onHelpPinedClick(ev, node): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1602](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1602)

#### Parameters

##### ev

`MouseEvent`

##### node

`TabNode`

#### Returns

`void`

***

### onImagePanelButtonClick()

```ts
onImagePanelButtonClick(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1635](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1635)

#### Returns

`void`

***

### onNextPageClick()

```ts
onNextPageClick(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1657](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1657)

#### Returns

`void`

***

### onPreviousPageClick()

```ts
onPreviousPageClick(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1666](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1666)

#### Returns

`void`

***

### onRenderTab()

```ts
onRenderTab(node, renderValues): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1052](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1052)

#### Parameters

##### node

`TabNode`

##### renderValues

`ITabRenderValues`

#### Returns

`void`

***

### onRenderTabSet()

```ts
onRenderTabSet(tabSetNode, renderValues): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1058](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1058)

#### Parameters

##### tabSetNode

`any`

##### renderValues

`ITabSetRenderValues`

#### Returns

`void`

***

### openPvPreviewViewer()

```ts
openPvPreviewViewer(generatorId, generator): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2144](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2144)

Opens the PV Preview Viewer of the PV generator with this layout ID, and fits a new preview to
the viewer. A viewer that is open already, such as a docked viewer that a workspace restored,
keeps its size. A new floating viewer starts at the default size.

#### Parameters

##### generatorId

`string`

##### generator

[`PvGeneratorWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PvGeneratorWidgetStore.md)

#### Returns

`void`

***

### popoutFloatingWidget()

```ts
popoutFloatingWidget(widgetConfig): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1565](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1565)

#### Parameters

##### widgetConfig

[`WidgetConfig`](https://cartavis.org/carta-frontend/next/api/stores/classes/WidgetConfig.md)

#### Returns

`void`

***

### reloadFloatingCatalogWidget()

```ts
reloadFloatingCatalogWidget(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1919](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1919)

#### Returns

`void`

***

### removeFloatingWidget()

```ts
removeFloatingWidget(id, shouldPreserveStore?): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2077](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2077)

#### Parameters

##### id

`string`

##### shouldPreserveStore?

`boolean` = `false`

#### Returns

`void`

***

### removeFloatingWidgetComponent()

```ts
removeFloatingWidgetComponent(componentId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2095](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2095)

#### Parameters

##### componentId

`string`

#### Returns

`void`

***

### removeFloatingWidgets()

```ts
removeFloatingWidgets(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:825](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L825)

#### Returns

`void`

***

### removeFrameFromRegionWidgets()

```ts
removeFrameFromRegionWidgets(fileId?): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:333](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L333)

#### Parameters

##### fileId?

`number` = `ACTIVE_FILE_ID`

#### Returns

`void`

***

### removeRegionFromRegionWidgets()

```ts
removeRegionFromRegionWidgets(fileId, regionId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:351](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L351)

#### Parameters

##### fileId

`number`

##### regionId

`number`

#### Returns

`void`

***

### removeRegionsFromRegionWidgetsByFrame()

```ts
removeRegionsFromRegionWidgetsByFrame(fileId): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:365](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L365)

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### removeUnopenedLayoutDisplayStores()

```ts
removeUnopenedLayoutDisplayStores(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L806)

Removes each display store that a regular layout made for a catalog that has not opened since.
A catalog that is still being opened gets its display store only when it is loaded, so its
store is removed too. Then the catalog is drawn by the defaults.

#### Returns

`void`

***

### removeWidget()

```ts
removeWidget(widgetId, widgetType): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:656](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L656)

#### Parameters

##### widgetId

`string`

##### widgetType

`string`

#### Returns

`void`

***

### renderWidgetFactory()

```ts
renderWidgetFactory(node): ReactNode;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:994](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L994)

#### Parameters

##### node

`TabNode`

#### Returns

`ReactNode`

***

### restoreCatalogWidgets()

```ts
restoreCatalogWidgets(widgetIds): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1900](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1900)

#### Parameters

##### widgetIds

`string`\[]

#### Returns

`void`

***

### restorePlotWidgetBindings()

```ts
restorePlotWidgetBindings(
   plotWidgets, 
   ids, 
   only?
): WorkspaceIssue[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:511](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L511)

Points each profile, analysis and statistics widget at the image and region that the
workspace saved. [restorePlotWidgets](#restoreplotwidgets) applies what the widgets show after they settle.

#### Parameters

##### plotWidgets

\| `Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>
\| `undefined`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

##### only?

(`config`) => `boolean`

#### Returns

[`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[]

***

### restorePlotWidgetResults()

```ts
restorePlotWidgetResults(plotWidgets, isWanted?): Promise<WorkspaceIssue[]>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:561](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L561)

Fetches again the data that each profile, analysis and statistics widget showed and that the workspace does not save, such as the result of an online query.

#### Parameters

##### plotWidgets

\| `Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>
\| `undefined`

##### isWanted?

() => `boolean`

#### Returns

`Promise`\<[`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[]>

***

### restorePlotWidgets()

```ts
restorePlotWidgets(plotWidgets, ids): WorkspaceIssue[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:516](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L516)

Applies what the workspace saved of what each profile, analysis and statistics widget shows. The last step applies the zoom, and the settings that this step would reset.

#### Parameters

##### plotWidgets

\| `Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>
\| `undefined`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

#### Returns

[`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[]

***

### restorePlotWidgetViews()

```ts
restorePlotWidgetViews(
   plotWidgets, 
   ids, 
   only?
): WorkspaceIssue[];
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:525](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L525)

Zooms each profile, analysis and statistics widget to its saved range, after what the widget
shows has settled. Also applies the settings that the earlier steps would reset, such as the
fitting settings of a spectral profiler.

#### Parameters

##### plotWidgets

\| `Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>
\| `undefined`

##### ids

[`WorkspaceIdReader`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdReader.md)

##### only?

(`config`) => `boolean`

#### Returns

[`WorkspaceIssue`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIssue.md)\[]

***

### savedPlotWidgets()

```ts
savedPlotWidgets(ids): Record<string, WorkspacePlotWidgetConfig>;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:495](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L495)

What each profile, analysis and statistics widget shows, by the widget ID.

#### Parameters

##### ids

[`WorkspaceIdWriter`](https://cartavis.org/carta-frontend/next/api/models/interfaces/WorkspaceIdWriter.md)

#### Returns

`Record`\<`string`, [`WorkspacePlotWidgetConfig`](https://cartavis.org/carta-frontend/next/api/models/index.md#workspaceplotwidgetconfig)>

***

### selectDockedWidgetTab()

```ts
selectDockedWidgetTab(componentType): boolean;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1454](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1454)

Selects an existing docked widget tab, preferring the canonical component id when multiple instances exist.

#### Parameters

##### componentType

`string`

#### Returns

`boolean`

***

### selectFloatingWidget()

```ts
selectFloatingWidget(id): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2049](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2049)

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setWidgetComponentTitle()

```ts
setWidgetComponentTitle(componentId, title): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1723](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1723)

#### Parameters

##### componentId

`string`

##### title

`string`

#### Returns

`void`

***

### setWidgetTitle()

```ts
setWidgetTitle(id, title): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1708](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1708)

#### Parameters

##### id

`string`

##### title

`string`

#### Returns

`void`

***

### titleOfWidget()

```ts
titleOfWidget(widgetId): string;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:609](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L609)

Returns the title that a widget shows, such as "X Profile: Cursor", by the stable ID of the
widget. Returns the default title of its type when the widget is not open. The type is taken
from the start of the ID, such as "catalog-plot" for "catalog-plot-0".

#### Parameters

##### widgetId

`string`

#### Returns

`string`

***

### toWidgetSettingsConfig()

```ts
toWidgetSettingsConfig(
   widgetType, 
   widgetID, 
   persistence
): object | null | undefined;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1419](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1419)

Returns the settings that a layout saves for a widget.

#### Parameters

##### widgetType

`string`

##### widgetID

`string` | `undefined`

##### persistence

[`LayoutPersistence`](https://cartavis.org/carta-frontend/next/api/models/index.md#layoutpersistence)

the kind of layout. The layout copy of a workspace also keeps the own ID
of the widget and the settings that only a workspace needs. It names none
of the catalogs.

#### Returns

`object` | `null` | `undefined`

***

### unpinWidget()

```ts
unpinWidget(node): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1519](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1519)

#### Parameters

##### node

`TabNode`

#### Returns

`void`

***

### updateImageWidgetTitle()

```ts
updateImageWidgetTitle(): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:1687](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L1687)

Updates the title of the image view widget using [imageViewWidgetTitle](#imageviewwidgettitle).

#### Returns

`void`

***

### workspaceIdOf()

```ts
workspaceIdOf(widgetType, id): string;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:2016](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L2016)

Returns the ID that a workspace saves for a widget: the `widgetId` of its store when it has
one, and otherwise the ID that the layout uses for it. The `widgetId` stays the same when a
layout adds the widget again, and the layout ID can change.

#### Parameters

##### widgetType

`string`

##### id

`string`

#### Returns

`string`

***

### resetWidgetPlotXYBounds()

```ts
static resetWidgetPlotXYBounds(storeMap, fileId?): void;
```

Defined in: [src/stores/Widgets/WidgetsStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/e59a72863181f51dab6bc9f6c812f83e73965dd0/src/stores/Widgets/WidgetsStore.ts#L377)

#### Parameters

##### storeMap

`Map`\<`string`,
\| [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/HistogramWidgetStore.md)
\| [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpatialProfileWidgetStore.md)
\| [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/SpectralProfileWidgetStore.md)
\| [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/StokesAnalysisWidgetStore.md)>

##### fileId?

`number` = `ACTIVE_FILE_ID`

#### Returns

`void`
