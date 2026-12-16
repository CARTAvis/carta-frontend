> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: WidgetsStore

Defined in: stores/Widgets/WidgetsStore.ts:145

## Properties

### animatorWidgets

```ts
animatorWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:166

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

Defined in: stores/Widgets/WidgetsStore.ts:179

***

### catalogPlotWidgets

```ts
catalogPlotWidgets: Map<string, CatalogPlotWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:171

***

### catalogWidgets

```ts
catalogWidgets: Map<string, CatalogWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:170

***

### channelMapControlWidgets

```ts
channelMapControlWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:167

***

### cursorInfoWidgets

```ts
cursorInfoWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:173

***

### floatingSettingsWidgets

```ts
floatingSettingsWidgets: Map<string, string>;
```

Defined in: stores/Widgets/WidgetsStore.ts:169

***

### floatingWidgets

```ts
floatingWidgets: WidgetConfig[];
```

Defined in: stores/Widgets/WidgetsStore.ts:156

***

### histogramWidgets

```ts
histogramWidgets: Map<string, HistogramWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:162

***

### layerListWidgets

```ts
layerListWidgets: Map<string, LayerListWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:163

***

### logWidgets

```ts
logWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:164

***

### pvGeneratorWidgets

```ts
pvGeneratorWidgets: Map<string, PvGeneratorWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:174

***

### regionListWidgets

```ts
regionListWidgets: Map<string, EmptyWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:165

***

### renderConfigWidgets

```ts
renderConfigWidgets: Map<string, RenderConfigWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:158

***

### spatialProfileWidgets

```ts
spatialProfileWidgets: Map<string, SpatialProfileWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:159

***

### spectralLineQueryWidgets

```ts
spectralLineQueryWidgets: Map<string, SpectralLineQueryWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:172

***

### spectralProfileWidgets

```ts
spectralProfileWidgets: Map<string, SpectralProfileWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:160

***

### statsWidgets

```ts
statsWidgets: Map<string, StatsWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:161

***

### stokesAnalysisWidgets

```ts
stokesAnalysisWidgets: Map<string, StokesAnalysisWidgetStore>;
```

Defined in: stores/Widgets/WidgetsStore.ts:168

## Accessors

### hasSpectralProfiler

#### Get Signature

```ts
get hasSpectralProfiler(): boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:1205

##### Returns

`boolean`

***

### imageViewWidgetTitle

#### Get Signature

```ts
get imageViewWidgetTitle(): any;
```

Defined in: stores/Widgets/WidgetsStore.ts:1080

The title of the image view widget, which is the file name of the active image. If the active image is a PV preview, the title is the file name of the first image on the page.

##### Returns

`any`

***

### isSpectralWidgetStreamingData

#### Get Signature

```ts
get isSpectralWidgetStreamingData(): boolean;
```

Defined in: stores/Widgets/WidgetsStore.ts:1210

##### Returns

`boolean`

***

### spectralProfilerList

#### Get Signature

```ts
get spectralProfilerList(): string[];
```

Defined in: stores/Widgets/WidgetsStore.ts:1201

##### Returns

`string`\[]

***

### Instance

#### Get Signature

```ts
get static Instance(): WidgetsStore;
```

Defined in: stores/Widgets/WidgetsStore.ts:148

##### Returns

`WidgetsStore`

## Methods

### addAnimatorWidget()

```ts
addAnimatorWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1504

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addCatalogPlotWidget()

```ts
addCatalogPlotWidget(props, id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1337

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

##### id?

`string` = `null`

#### Returns

`string`

***

### addCatalogWidget()

```ts
addCatalogWidget(
   catalogFileId, 
   id?, 
   widgetSettings?
): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1296

#### Parameters

##### catalogFileId

`number`

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### addChannelMapControlWidget()

```ts
addChannelMapControlWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1522

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addCursorInfoWidget()

```ts
addCursorInfoWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1576

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addFloatingSettingsWidget()

```ts
addFloatingSettingsWidget(
   id?, 
   parentId, 
   type
): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1392

#### Parameters

##### id?

`string` = `null`

##### parentId

`string`

##### type

`string`

#### Returns

`string`

***

### addFloatingWidget()

```ts
addFloatingWidget(widget): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1622

#### Parameters

##### widget

[`WidgetConfig`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/WidgetConfig.md)

#### Returns

`void`

***

### addHistogramWidget()

```ts
addHistogramWidget(id?, widgetSettings?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1435

#### Parameters

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### addLayerListWidget()

```ts
addLayerListWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1558

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addLogWidget()

```ts
addLogWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1486

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addPvGeneratorWidget()

```ts
addPvGeneratorWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1594

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addRegionListWidget()

```ts
addRegionListWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1540

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addRenderConfigWidget()

```ts
addRenderConfigWidget(id?, widgetSettings?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1460

#### Parameters

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### addSpatialProfileWidget()

```ts
addSpatialProfileWidget(id?, widgetSettings?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1161

#### Parameters

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### addSpectralLineQueryWidget()

```ts
addSpectralLineQueryWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1360

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addSpectralProfileWidget()

```ts
addSpectralProfileWidget(id?, widgetSettings?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1186

#### Parameters

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### addStatsWidget()

```ts
addStatsWidget(id?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1413

#### Parameters

##### id?

`string` = `null`

#### Returns

`string`

***

### addStokesWidget()

```ts
addStokesWidget(id?, widgetSettings?): string;
```

Defined in: stores/Widgets/WidgetsStore.ts:1232

#### Parameters

##### id?

`string` = `null`

##### widgetSettings?

`object` = `null`

#### Returns

`string`

***

### changeWidgetId()

```ts
changeWidgetId(id, newId): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1146

#### Parameters

##### id

`string`

##### newId

`string`

#### Returns

`void`

***

### createFloatingAnimatorWidget()

```ts
createFloatingAnimatorWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1497

#### Returns

`void`

***

### createFloatingCatalogPlotWidget()

```ts
createFloatingCatalogPlotWidget(props): object;
```

Defined in: stores/Widgets/WidgetsStore.ts:1323

#### Parameters

##### props

[`CatalogPlotWidgetStoreProps`](https://cartavis.org/carta-frontend/5.1.0/api/stores/interfaces/CatalogPlotWidgetStoreProps.md)

#### Returns

`object`

##### widgetComponentId

```ts
widgetComponentId: string;
```

##### widgetStoreId

```ts
widgetStoreId: string;
```

***

### createFloatingCatalogWidget()

```ts
createFloatingCatalogWidget(catalogFileId): object;
```

Defined in: stores/Widgets/WidgetsStore.ts:1274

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
widgetStoreId: string;
```

***

### createFloatingChannelMapControlWidget()

```ts
createFloatingChannelMapControlWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1515

#### Returns

`void`

***

### createFloatingCursorInfoWidget()

```ts
createFloatingCursorInfoWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1569

#### Returns

`void`

***

### createFloatingHistogramWidget()

```ts
createFloatingHistogramWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1428

#### Returns

`void`

***

### createFloatingLayerListWidget()

```ts
createFloatingLayerListWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1551

#### Returns

`void`

***

### createFloatingLogWidget()

```ts
createFloatingLogWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1479

#### Returns

`void`

***

### createFloatingPvGeneratorWidget()

```ts
createFloatingPvGeneratorWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1587

#### Returns

`void`

***

### createFloatingRegionListWidget()

```ts
createFloatingRegionListWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1533

#### Returns

`void`

***

### createFloatingRenderWidget()

```ts
createFloatingRenderWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1453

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

Defined in: stores/Widgets/WidgetsStore.ts:1375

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

Defined in: stores/Widgets/WidgetsStore.ts:1154

#### Returns

`void`

***

### createFloatingSpectralLineQueryWidget()

```ts
createFloatingSpectralLineQueryWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1352

#### Returns

`void`

***

### createFloatingSpectralProfilerWidget()

```ts
createFloatingSpectralProfilerWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1179

#### Returns

`void`

***

### createFloatingStatsWidget()

```ts
createFloatingStatsWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1406

#### Returns

`void`

***

### createFloatingStokesWidget()

```ts
createFloatingStokesWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1225

#### Returns

`void`

***

### createFloatingWidget()

```ts
createFloatingWidget(savedConfig): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:651

#### Parameters

##### savedConfig

`any`

#### Returns

`void`

***

### getSpectralWidgetStoreByID()

```ts
getSpectralWidgetStoreByID(id): SpectralProfileWidgetStore;
```

Defined in: stores/Widgets/WidgetsStore.ts:1218

#### Parameters

##### id

`string`

#### Returns

[`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)

***

### handleItemCreation()

```ts
handleItemCreation(item): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1017

#### Parameters

##### item

`ContentItem`

#### Returns

`void`

***

### handleItemRemoval()

```ts
handleItemRemoval(item): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1030

#### Parameters

##### item

`ContentItem`

#### Returns

`void`

***

### handleStateUpdates()

```ts
handleStateUpdates(event): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1062

#### Parameters

##### event

`any`

#### Returns

`void`

***

### initLayoutWithWidgets()

```ts
initLayoutWithWidgets(layout): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:693

#### Parameters

##### layout

`GoldenLayout`

#### Returns

`void`

***

### initWidgets()

```ts
initWidgets(componentConfigs, floating): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:673

#### Parameters

##### componentConfigs

`any`\[]

##### floating

`any`\[]

#### Returns

`void`

***

### onChannelMapButtonClick()

```ts
onChannelMapButtonClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:943

#### Returns

`void`

***

### onCogPinedClick()

```ts
onCogPinedClick(item): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:828

#### Parameters

##### item

`ContentItem`

#### Returns

`void`

***

### onHelpPinedClick()

```ts
onHelpPinedClick(ev, item): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:907

#### Parameters

##### ev

`ClickEvent`\<`HTMLElement`>

##### item

`ContentItem`

#### Returns

`void`

***

### onImagePanelButtonClick()

```ts
onImagePanelButtonClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:934

#### Returns

`void`

***

### onNextPageClick()

```ts
onNextPageClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:971

#### Returns

`void`

***

### onPreviousPageClick()

```ts
onPreviousPageClick(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:980

#### Returns

`void`

***

### reloadFloatingCatalogWidget()

```ts
reloadFloatingCatalogWidget(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1283

#### Returns

`void`

***

### removeFloatingWidget()

```ts
removeFloatingWidget(id, preserveStore?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1635

#### Parameters

##### id

`string`

##### preserveStore?

`boolean` = `false`

#### Returns

`void`

***

### removeFloatingWidgetComponent()

```ts
removeFloatingWidgetComponent(componentId): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1652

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

Defined in: stores/Widgets/WidgetsStore.ts:645

#### Returns

`void`

***

### removeFrameFromRegionWidgets()

```ts
removeFrameFromRegionWidgets(fileId?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:309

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

Defined in: stores/Widgets/WidgetsStore.ts:327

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

Defined in: stores/Widgets/WidgetsStore.ts:341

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

Defined in: stores/Widgets/WidgetsStore.ts:545

#### Parameters

##### widgetId

`string`

##### widgetType

`string`

#### Returns

`void`

***

### selectFloatingWidget()

```ts
selectFloatingWidget(id): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1607

#### Parameters

##### id

`string`

#### Returns

`void`

***

### setImageMultiPanelEnabled()

```ts
setImageMultiPanelEnabled(multiPanelEnabled): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:948

#### Parameters

##### multiPanelEnabled

`boolean`

#### Returns

`void`

***

### setWidgetComponentTitle()

```ts
setWidgetComponentTitle(componentId, title): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1131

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

Defined in: stores/Widgets/WidgetsStore.ts:1116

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
  maxXVal: number;
  maxYVal: number;
  meanRmsVisible: boolean;
  minXVal: number;
  minYVal: number;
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
};
```

Defined in: stores/Widgets/WidgetsStore.ts:796

#### Parameters

##### widgetType

`string`

##### widgetID

`string`

#### Returns

\| \{
`catalogColor`: `string`;
`catalogFileId`: `number`;
`catalogShape`: [`CatalogOverlayShape`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CatalogOverlayShape.md);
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
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md);
`primaryLineColor`: `string`;
}
\| \{
`linePlotPointSize`: `number`;
`lineWidth`: `number`;
`maxXVal`: `number`;
`maxYVal`: `number`;
`meanRmsVisible`: `boolean`;
`minXVal`: `number`;
`minYVal`: `number`;
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md);
`primaryLineColor`: `string`;
}
\| \{
`colorMap`: `string`;
`equalAxes`: `boolean`;
`linePlotPointSize`: `number`;
`lineWidth`: `number`;
`plotType`: [`PlotType`](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md);
`pointTransparency`: `number`;
`primaryLineColor`: `string`;
`scatterPlotPointSize`: `number`;
`secondaryLineColor`: `string`;
}

***

### unpinWidget()

```ts
unpinWidget(item): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:862

#### Parameters

##### item

`ContentItem`

#### Returns

`void`

***

### updateImagePanelPageButtons()

```ts
updateImagePanelPageButtons(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:989

#### Returns

`void`

***

### updateImageWidgetTitle()

```ts
updateImageWidgetTitle(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1095

Updates the title of the image view widget using [imageViewWidgetTitle](#imageviewwidgettitle).

#### Returns

`void`

***

### updateRenderConfigSettingsVisibility()

```ts
updateRenderConfigSettingsVisibility(): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:1006

Hides the settings buttons of docked render config widgets when color blending images are active.

#### Returns

`void`

***

### ResetWidgetPlotXYBounds()

```ts
static ResetWidgetPlotXYBounds(storeMap, fileId?): void;
```

Defined in: stores/Widgets/WidgetsStore.ts:353

#### Parameters

##### storeMap

`Map`\<`string`,
\| [`HistogramWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/HistogramWidgetStore.md)
\| [`SpatialProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpatialProfileWidgetStore.md)
\| [`SpectralProfileWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/SpectralProfileWidgetStore.md)
\| [`StokesAnalysisWidgetStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/StokesAnalysisWidgetStore.md)>

##### fileId?

`number` = `ACTIVE_FILE_ID`

#### Returns

`void`
