> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: WidgetsStore

Defined in: stores/Widgets/WidgetsStore.ts:124

## Properties

### animatorWidgets

```ts
animatorWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:145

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

Defined in: stores/Widgets/WidgetsStore.ts:165

***

### catalogPlotWidgets

```ts
catalogPlotWidgets: Map<string, CatalogPlotWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:150

***

### catalogWidgets

```ts
catalogWidgets: Map<string, CatalogWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:149

***

### channelMapControlWidgets

```ts
channelMapControlWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:146

***

### cursorInfoWidgets

```ts
cursorInfoWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:152

***

### floatingSettingsWidgets

```ts
floatingSettingsWidgets: Map<string, string>;
```

Defined in: stores/Widgets/WidgetsStore.ts:148

***

### floatingWidgets

```ts
floatingWidgets: WidgetConfig[] = [];
```

Defined in: stores/Widgets/WidgetsStore.ts:135

***

### histogramWidgets

```ts
histogramWidgets: Map<string, HistogramWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:141

***

### layerListWidgets

```ts
layerListWidgets: Map<string, LayerListWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:142

***

### logWidgets

```ts
logWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:143

***

### pvGeneratorWidgets

```ts
pvGeneratorWidgets: Map<string, PvGeneratorWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:153

***

### regionListWidgets

```ts
regionListWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:144

***

### renderConfigWidgets

```ts
renderConfigWidgets: Map<string, RenderConfigWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:137

***

### spatialProfileWidgets

```ts
spatialProfileWidgets: Map<string, SpatialProfileWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:138

***

### spectralLineQueryWidgets

```ts
spectralLineQueryWidgets: Map<string, SpectralLineQueryWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:151

***

### spectralProfileWidgets

```ts
spectralProfileWidgets: Map<string, SpectralProfileWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:139

***

### statsWidgets

```ts
statsWidgets: Map<string, StatsWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:140

***

### stokesAnalysisWidgets

```ts
stokesAnalysisWidgets: Map<string, StokesAnalysisWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:147

## Accessors

### hasSpectralProfiler

#### Get Signature

```ts
get hasSpectralProfiler(): boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:1437

##### Returns

`boolean`

***

### imageViewWidgetTitle

#### Get Signature

```ts
get imageViewWidgetTitle(): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1322

The title of the image view widget, which is the file name of the active image. If the active image is a PV preview, the title is the file name of the first image on the page.

##### Returns

`string`

***

### isSpectralWidgetStreamingData

#### Get Signature

```ts
get isSpectralWidgetStreamingData(): boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:1442

##### Returns

`boolean`

***

### spectralProfilerList

#### Get Signature

```ts
get spectralProfilerList(): string[];
```

Defined in: stores/Widgets/WidgetsStore.ts:1433

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): WidgetsStore;
```

Defined in: stores/Widgets/WidgetsStore.ts:127

##### Returns

`WidgetsStore`

## Methods

### addAnimatorWidget()

```ts
addAnimatorWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1695

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addCatalogPlotWidget()

```ts
addCatalogPlotWidget(props, id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1558

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addCatalogWidget()

```ts
addCatalogWidget(
   catalogFileId, 
   id?, 
   widgetSettings?
): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1517

#### Parameters

##### catalogFileId

`number`

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addChannelMapControlWidget()

```ts
addChannelMapControlWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1708

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addCursorInfoWidget()

```ts
addCursorInfoWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1747

#### Parameters

##### id?

`string` | `null` = `null`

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

Defined in: stores/Widgets/WidgetsStore.ts:1608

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

Defined in: stores/Widgets/WidgetsStore.ts:1788

#### Parameters

##### widget

[`WidgetConfig`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetConfig.md)

#### Returns

`void`

***

### addHistogramWidget()

```ts
addHistogramWidget(id?, widgetSettings?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1641

#### Parameters

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addLayerListWidget()

```ts
addLayerListWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1734

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addLogWidget()

```ts
addLogWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1682

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addPvGeneratorWidget()

```ts
addPvGeneratorWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1760

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addRegionListWidget()

```ts
addRegionListWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1721

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addRenderConfigWidget()

```ts
addRenderConfigWidget(id?, widgetSettings?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1661

#### Parameters

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addSpatialProfileWidget()

```ts
addSpatialProfileWidget(id?, widgetSettings?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1398

#### Parameters

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addSpectralLineQueryWidget()

```ts
addSpectralLineQueryWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1576

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addSpectralProfileWidget()

```ts
addSpectralProfileWidget(id?, widgetSettings?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1418

#### Parameters

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### addStatsWidget()

```ts
addStatsWidget(id?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1624

#### Parameters

##### id?

`string` | `null` = `null`

#### Returns

`string` | `null`

***

### addStokesWidget()

```ts
addStokesWidget(id?, widgetSettings?): string | null;
```

Defined in: stores/Widgets/WidgetsStore.ts:1457

#### Parameters

##### id?

`string` | `null` = `null`

##### widgetSettings?

`object` | `null` = `null`

#### Returns

`string` | `null`

***

### changeWidgetId()

```ts
changeWidgetId(id, newId): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1381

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

Defined in: stores/Widgets/WidgetsStore.ts:577

#### Returns

`void`

***

### clearPopoutPositions()

```ts
clearPopoutPositions(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:584

#### Returns

`void`

***

### createFloatingAnimatorWidget()

```ts
createFloatingAnimatorWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1693

#### Returns

`void`

***

### createFloatingCatalogPlotWidget()

```ts
createFloatingCatalogPlotWidget(props): object;
```

Defined in: stores/Widgets/WidgetsStore.ts:1544

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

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
createFloatingCatalogWidget(catalogFileId): object;
```

Defined in: stores/Widgets/WidgetsStore.ts:1495

#### Parameters

##### catalogFileId

`number`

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

### createFloatingChannelMapControlWidget()

```ts
createFloatingChannelMapControlWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1706

#### Returns

`void`

***

### createFloatingCursorInfoWidget()

```ts
createFloatingCursorInfoWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1745

#### Returns

`void`

***

### createFloatingHistogramWidget()

```ts
createFloatingHistogramWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1639

#### Returns

`void`

***

### createFloatingLayerListWidget()

```ts
createFloatingLayerListWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1732

#### Returns

`void`

***

### createFloatingLogWidget()

```ts
createFloatingLogWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1680

#### Returns

`void`

***

### createFloatingPvGeneratorWidget()

```ts
createFloatingPvGeneratorWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1758

#### Returns

`void`

***

### createFloatingRegionListWidget()

```ts
createFloatingRegionListWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1719

#### Returns

`void`

***

### createFloatingRenderWidget()

```ts
createFloatingRenderWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1659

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

Defined in: stores/Widgets/WidgetsStore.ts:1591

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

Defined in: stores/Widgets/WidgetsStore.ts:1396

#### Returns

`void`

***

### createFloatingSpectralLineQueryWidget()

```ts
createFloatingSpectralLineQueryWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1573

#### Returns

`void`

***

### createFloatingSpectralProfilerWidget()

```ts
createFloatingSpectralProfilerWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1416

#### Returns

`void`

***

### createFloatingStatsWidget()

```ts
createFloatingStatsWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1622

#### Returns

`void`

***

### createFloatingStokesWidget()

```ts
createFloatingStokesWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1455

#### Returns

`void`

***

### createFloatingWidget()

```ts
createFloatingWidget(savedConfig): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:628

#### Parameters

##### savedConfig

`any`

#### Returns

`void`

***

### getSpectralWidgetStoreByID()

```ts
getSpectralWidgetStoreByID(id): 
  | SpectralProfileWidgetStore
  | undefined;
```

Defined in: stores/Widgets/WidgetsStore.ts:1450

#### Parameters

##### id

`string`

#### Returns

\| [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)
\| `undefined`

***

### handleToolbarWidgetDragStart()

```ts
handleToolbarWidgetDragStart(e, widgetConfig): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1853

#### Parameters

##### e

`DragEvent`

##### widgetConfig

[`DefaultWidgetConfig`](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)

#### Returns

`void`

***

### initWidgets()

```ts
initWidgets(componentConfigs, floating): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:650

#### Parameters

##### componentConfigs

`any`\[]

##### floating

`any`\[]

#### Returns

`void`

***

### onAction()

```ts
onAction(action): any;
```

Defined in: stores/Widgets/WidgetsStore.ts:864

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

Defined in: stores/Widgets/WidgetsStore.ts:1286

#### Returns

`void`

***

### onCogPinedClick()

```ts
onCogPinedClick(node): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1129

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

Defined in: stores/Widgets/WidgetsStore.ts:1244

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

Defined in: stores/Widgets/WidgetsStore.ts:1277

#### Returns

`void`

***

### onNextPageClick()

```ts
onNextPageClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1302

#### Returns

`void`

***

### onPreviousPageClick()

```ts
onPreviousPageClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1311

#### Returns

`void`

***

### onRenderTab()

```ts
onRenderTab(node, renderValues): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:737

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

Defined in: stores/Widgets/WidgetsStore.ts:743

#### Parameters

##### tabSetNode

`any`

##### renderValues

`ITabSetRenderValues`

#### Returns

`void`

***

### popoutFloatingWidget()

```ts
popoutFloatingWidget(widgetConfig): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1207

#### Parameters

##### widgetConfig

[`WidgetConfig`](https://cartavis.org/carta-frontend/api/stores/classes/WidgetConfig.md)

#### Returns

`void`

***

### reloadFloatingCatalogWidget()

```ts
reloadFloatingCatalogWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1504

#### Returns

`void`

***

### removeFloatingWidget()

```ts
removeFloatingWidget(id, shouldPreserveStore?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1801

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

Defined in: stores/Widgets/WidgetsStore.ts:1818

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

Defined in: stores/Widgets/WidgetsStore.ts:573

#### Returns

`void`

***

### removeFrameFromRegionWidgets()

```ts
removeFrameFromRegionWidgets(fileId?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:295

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

Defined in: stores/Widgets/WidgetsStore.ts:313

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

Defined in: stores/Widgets/WidgetsStore.ts:327

#### Parameters

##### fileId

`number`

#### Returns

`void`

***

### removeWidget()

```ts
removeWidget(widgetId, widgetType): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:444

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

Defined in: stores/Widgets/WidgetsStore.ts:679

#### Parameters

##### node

`TabNode`

#### Returns

`ReactNode`

***

### selectFloatingWidget()

```ts
selectFloatingWidget(id): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1773

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setImageMultiPanelEnabled()

```ts
setImageMultiPanelEnabled(isMultiPanelEnabled): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1290

#### Parameters

##### isMultiPanelEnabled

`boolean`

#### Returns

`void`

***

### setWidgetComponentTitle()

```ts
setWidgetComponentTitle(componentId, title): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1366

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

Defined in: stores/Widgets/WidgetsStore.ts:1351

#### Parameters

##### id

`string`

##### title

`string`

#### Returns

`void`

***

### toWidgetSettingsConfig()

```ts
toWidgetSettingsConfig(widgetType, widgetID): 
  | {
  catalogColor: string;
  catalogFileId: number;
  catalogShape: CatalogOverlayShape;
  catalogSize: number;
  highlightColor: string;
  tableSeparatorPosition: string;
  thickness: number;
}
  | {
  linePlotPointSize: number;
  lineWidth: number;
  logScaleY: boolean;
  maxXVal: number;
  maxYVal: number;
  minXVal: number;
  minYVal: number;
  plotType: PlotType;
  primaryLineColor: string;
}
  | {
  linePlotPointSize: number;
  lineWidth: number;
  maxXVal: number | undefined;
  maxYVal: number | undefined;
  meanRmsVisible: boolean;
  minXVal: number | undefined;
  minYVal: number | undefined;
  plotType: PlotType;
  primaryLineColor: string;
}
  | {
  colorMap: string;
  equalAxes: boolean;
  linePlotPointSize: number;
  lineWidth: number;
  plotType: PlotType;
  pointTransparency: number;
  primaryLineColor: string;
  scatterPlotPointSize: number;
  secondaryLineColor: string;
}
  | null
  | undefined;
```

Defined in: stores/Widgets/WidgetsStore.ts:1097

#### Parameters

##### widgetType

`string`

##### widgetID

`string` | `undefined`

#### Returns

\| \{
`catalogColor`: `string`;
`catalogFileId`: `number`;
`catalogShape`: [`CatalogOverlayShape`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlayShape.md);
`catalogSize`: `number`;
`highlightColor`: `string`;
`tableSeparatorPosition`: `string`;
`thickness`: `number`;
}
\| \{
`linePlotPointSize`: `number`;
`lineWidth`: `number`;
`logScaleY`: `boolean`;
`maxXVal`: `number`;
`maxYVal`: `number`;
`minXVal`: `number`;
`minYVal`: `number`;
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md);
`primaryLineColor`: `string`;
}
\| \{
`linePlotPointSize`: `number`;
`lineWidth`: `number`;
`maxXVal`: `number` | `undefined`;
`maxYVal`: `number` | `undefined`;
`meanRmsVisible`: `boolean`;
`minXVal`: `number` | `undefined`;
`minYVal`: `number` | `undefined`;
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md);
`primaryLineColor`: `string`;
}
\| \{
`colorMap`: `string`;
`equalAxes`: `boolean`;
`linePlotPointSize`: `number`;
`lineWidth`: `number`;
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/api/enums/enumerations/PlotType.md);
`pointTransparency`: `number`;
`primaryLineColor`: `string`;
`scatterPlotPointSize`: `number`;
`secondaryLineColor`: `string`;
}
\| `null`
\| `undefined`

***

### unpinWidget()

```ts
unpinWidget(node): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1161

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

Defined in: stores/Widgets/WidgetsStore.ts:1330

Updates the title of the image view widget using [imageViewWidgetTitle](#imageviewwidgettitle).

#### Returns

`void`

***

### resetWidgetPlotXYBounds()

```ts
static resetWidgetPlotXYBounds(storeMap, fileId?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:339

#### Parameters

##### storeMap

`Map`\<`string`,
\| [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/HistogramWidgetStore.md)
\| [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpatialProfileWidgetStore.md)
\| [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/SpectralProfileWidgetStore.md)
\| [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/api/stores/classes/StokesAnalysisWidgetStore.md)>

##### fileId?

`number` = `ACTIVE_FILE_ID`

#### Returns

`void`
