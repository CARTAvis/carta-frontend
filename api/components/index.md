> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# components

## Classes

- [AnimatorComponent](https://cartavis.org/carta-frontend/api/components/classes/AnimatorComponent.md)
- [CatalogOverlayComponent](https://cartavis.org/carta-frontend/api/components/classes/CatalogOverlayComponent.md)
- [CatalogOverlayPlotSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/CatalogOverlayPlotSettingsPanelComponent.md)
- [CatalogPlotComponent](https://cartavis.org/carta-frontend/api/components/classes/CatalogPlotComponent.md)
- [ChannelMapControlComponent](https://cartavis.org/carta-frontend/api/components/classes/ChannelMapControlComponent.md)
- [CursorInfoComponent](https://cartavis.org/carta-frontend/api/components/classes/CursorInfoComponent.md)
- [FileInfoComponent](https://cartavis.org/carta-frontend/api/components/classes/FileInfoComponent.md)
- [FloatingWidgetComponent](https://cartavis.org/carta-frontend/api/components/classes/FloatingWidgetComponent.md)
- [FloatingWidgetManagerComponent](https://cartavis.org/carta-frontend/api/components/classes/FloatingWidgetManagerComponent.md)
- [HelpDrawerComponent](https://cartavis.org/carta-frontend/api/components/classes/HelpDrawerComponent.md)
- [HistogramComponent](https://cartavis.org/carta-frontend/api/components/classes/HistogramComponent.md)
- [HistogramSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/HistogramSettingsPanelComponent.md)
- [ImageViewComponent](https://cartavis.org/carta-frontend/api/components/classes/ImageViewComponent.md)
- [ImageViewSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/ImageViewSettingsPanelComponent.md)
- [LayerListComponent](https://cartavis.org/carta-frontend/api/components/classes/LayerListComponent.md)
- [LayerListSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/LayerListSettingsPanelComponent.md)
- [LogComponent](https://cartavis.org/carta-frontend/api/components/classes/LogComponent.md)
- [PlaceholderComponent](https://cartavis.org/carta-frontend/api/components/classes/PlaceholderComponent.md)
- [PvGeneratorComponent](https://cartavis.org/carta-frontend/api/components/classes/PvGeneratorComponent.md)
- [PvPreviewComponent](https://cartavis.org/carta-frontend/api/components/classes/PvPreviewComponent.md)
- [RegionListComponent](https://cartavis.org/carta-frontend/api/components/classes/RegionListComponent.md)
- [RegionWcsCenter](https://cartavis.org/carta-frontend/api/components/classes/RegionWcsCenter.md)
- [RenderConfigComponent](https://cartavis.org/carta-frontend/api/components/classes/RenderConfigComponent.md)
- [RenderConfigSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/RenderConfigSettingsPanelComponent.md)
- [RootMenuComponent](https://cartavis.org/carta-frontend/api/components/classes/RootMenuComponent.md)
- [SpatialProfilerComponent](https://cartavis.org/carta-frontend/api/components/classes/SpatialProfilerComponent.md)
- [SpatialProfilerSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/SpatialProfilerSettingsPanelComponent.md)
- [SpectralLineQueryComponent](https://cartavis.org/carta-frontend/api/components/classes/SpectralLineQueryComponent.md)
- [SpectralProfilerComponent](https://cartavis.org/carta-frontend/api/components/classes/SpectralProfilerComponent.md)
- [SpectralProfilerSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/SpectralProfilerSettingsPanelComponent.md)
- [SpectralProfilerToolbarComponent](https://cartavis.org/carta-frontend/api/components/classes/SpectralProfilerToolbarComponent.md)
- [SplashScreenComponent](https://cartavis.org/carta-frontend/api/components/classes/SplashScreenComponent.md)
- [StatsComponent](https://cartavis.org/carta-frontend/api/components/classes/StatsComponent.md)
- [StokesAnalysisComponent](https://cartavis.org/carta-frontend/api/components/classes/StokesAnalysisComponent.md)
- [StokesAnalysisSettingsPanelComponent](https://cartavis.org/carta-frontend/api/components/classes/StokesAnalysisSettingsPanelComponent.md)
- [ToolbarMenuComponent](https://cartavis.org/carta-frontend/api/components/classes/ToolbarMenuComponent.md)
- [UIControllerComponent](https://cartavis.org/carta-frontend/api/components/classes/UIControllerComponent.md)

## Interfaces

- [OffsetCoordinateControlsProps](https://cartavis.org/carta-frontend/api/components/interfaces/OffsetCoordinateControlsProps.md)

## Functions

### getImageViewCanvas()

```ts
function getImageViewCanvas(
   padding, 
   colorbarPosition, 
   backgroundColor?
): HTMLCanvasElement;
```

Defined in: components/ImageView/ImageViewComponent.tsx:43

#### Parameters

##### padding

[`Padding`](https://cartavis.org/carta-frontend/api/stores/classes/Padding.md)

##### colorbarPosition

`string`

##### backgroundColor?

`string` = `"rgba(255, 255, 255, 0)"`

#### Returns

`HTMLCanvasElement`

***

### getPanelCanvas()

```ts
function getPanelCanvas(
   column, 
   row, 
   viewWidth, 
   viewHeight, 
   padding, 
   colorbarPosition, 
   backgroundColor?
): HTMLCanvasElement | null;
```

Defined in: components/ImageView/ImageViewComponent.tsx:74

#### Parameters

##### column

`number`

##### row

`number`

##### viewWidth

`number`

##### viewHeight

`number`

##### padding

[`Padding`](https://cartavis.org/carta-frontend/api/stores/classes/Padding.md)

##### colorbarPosition

`string`

##### backgroundColor?

`string` = `"rgba(255, 255, 255, 0)"`

#### Returns

`HTMLCanvasElement` | `null`

***

### OffsetCoordinateControlsComponent()

```ts
function OffsetCoordinateControlsComponent(__namedParameters): ReactElement;
```

Defined in: components/ImageView/OffsetCoordinateControls/OffsetCoordinateControlsComponent.tsx:17

#### Parameters

##### \_\_namedParameters

[`OffsetCoordinateControlsProps`](https://cartavis.org/carta-frontend/api/components/interfaces/OffsetCoordinateControlsProps.md)

#### Returns

`ReactElement`
