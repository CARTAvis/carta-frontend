> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# components

## Classes

- [AnimatorComponent](https://cartavis.org/carta-frontend/next/api/components/classes/AnimatorComponent.md)
- [AnimatorSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/AnimatorSettingsPanelComponent.md)
- [CatalogOverlayComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CatalogOverlayComponent.md)
- [CatalogOverlayPlotSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CatalogOverlayPlotSettingsPanelComponent.md)
- [CatalogPlotComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CatalogPlotComponent.md)
- [ChannelMapControlComponent](https://cartavis.org/carta-frontend/next/api/components/classes/ChannelMapControlComponent.md)
- [CursorInfoComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CursorInfoComponent.md)
- [CustomDialogComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CustomDialogComponent.md)
- [CustomWidgetComponent](https://cartavis.org/carta-frontend/next/api/components/classes/CustomWidgetComponent.md)
- [FileInfoComponent](https://cartavis.org/carta-frontend/next/api/components/classes/FileInfoComponent.md)
- [FloatingWidgetComponent](https://cartavis.org/carta-frontend/next/api/components/classes/FloatingWidgetComponent.md)
- [FloatingWidgetManagerComponent](https://cartavis.org/carta-frontend/next/api/components/classes/FloatingWidgetManagerComponent.md)
- [HelpDrawerComponent](https://cartavis.org/carta-frontend/next/api/components/classes/HelpDrawerComponent.md)
- [HistogramComponent](https://cartavis.org/carta-frontend/next/api/components/classes/HistogramComponent.md)
- [HistogramSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/HistogramSettingsPanelComponent.md)
- [ImageViewComponent](https://cartavis.org/carta-frontend/next/api/components/classes/ImageViewComponent.md)
- [ImageViewSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/ImageViewSettingsPanelComponent.md)
- [LayerListComponent](https://cartavis.org/carta-frontend/next/api/components/classes/LayerListComponent.md)
- [LayerListSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/LayerListSettingsPanelComponent.md)
- [LogComponent](https://cartavis.org/carta-frontend/next/api/components/classes/LogComponent.md)
- [PlaceholderComponent](https://cartavis.org/carta-frontend/next/api/components/classes/PlaceholderComponent.md)
- [PvGeneratorComponent](https://cartavis.org/carta-frontend/next/api/components/classes/PvGeneratorComponent.md)
- [PvPreviewComponent](https://cartavis.org/carta-frontend/next/api/components/classes/PvPreviewComponent.md)
- [RegionCenter](https://cartavis.org/carta-frontend/next/api/components/classes/RegionCenter.md)
- [RegionListComponent](https://cartavis.org/carta-frontend/next/api/components/classes/RegionListComponent.md)
- [RenderConfigComponent](https://cartavis.org/carta-frontend/next/api/components/classes/RenderConfigComponent.md)
- [RenderConfigSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/RenderConfigSettingsPanelComponent.md)
- [RootMenuComponent](https://cartavis.org/carta-frontend/next/api/components/classes/RootMenuComponent.md)
- [SpatialProfilerComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpatialProfilerComponent.md)
- [SpatialProfilerSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpatialProfilerSettingsPanelComponent.md)
- [SpectralLineQueryComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpectralLineQueryComponent.md)
- [SpectralProfilerComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpectralProfilerComponent.md)
- [SpectralProfilerSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpectralProfilerSettingsPanelComponent.md)
- [SpectralProfilerToolbarComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SpectralProfilerToolbarComponent.md)
- [SplashScreenComponent](https://cartavis.org/carta-frontend/next/api/components/classes/SplashScreenComponent.md)
- [StatsComponent](https://cartavis.org/carta-frontend/next/api/components/classes/StatsComponent.md)
- [StokesAnalysisComponent](https://cartavis.org/carta-frontend/next/api/components/classes/StokesAnalysisComponent.md)
- [StokesAnalysisSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/classes/StokesAnalysisSettingsPanelComponent.md)
- [ToolbarMenuComponent](https://cartavis.org/carta-frontend/next/api/components/classes/ToolbarMenuComponent.md)
- [UIControllerComponent](https://cartavis.org/carta-frontend/next/api/components/classes/UIControllerComponent.md)

## Interfaces

- [OffsetCoordinateControlsProps](https://cartavis.org/carta-frontend/next/api/components/interfaces/OffsetCoordinateControlsProps.md)
- [StokesExportName](https://cartavis.org/carta-frontend/next/api/components/interfaces/StokesExportName.md)

## Functions

### getImageViewCanvas()

```ts
function getImageViewCanvas(
   padding, 
   colorbarPosition, 
   backgroundColor?
): HTMLCanvasElement;
```

Defined in: [src/components/ImageView/ImageViewComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/ImageView/ImageViewComponent.tsx#L43)

#### Parameters

##### padding

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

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

Defined in: [src/components/ImageView/ImageViewComponent.tsx:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/ImageView/ImageViewComponent.tsx#L74)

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

[`Padding`](https://cartavis.org/carta-frontend/next/api/stores/classes/Padding.md)

##### colorbarPosition

`string`

##### backgroundColor?

`string` = `"rgba(255, 255, 255, 0)"`

#### Returns

`HTMLCanvasElement` | `null`

***

### getSmoothedStokesExportName()

```ts
function getSmoothedStokesExportName(name): StokesExportName;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:45](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L45)

#### Parameters

##### name

[`StokesExportName`](https://cartavis.org/carta-frontend/next/api/components/interfaces/StokesExportName.md)

#### Returns

[`StokesExportName`](https://cartavis.org/carta-frontend/next/api/components/interfaces/StokesExportName.md)

***

### getStokesExportNames()

```ts
function getStokesExportNames(isFractional): object;
```

Defined in: [src/components/StokesAnalysis/StokesAnalysisComponent.tsx:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/StokesAnalysis/StokesAnalysisComponent.tsx#L33)

#### Parameters

##### isFractional

`boolean`

#### Returns

`object`

##### pa

```ts
pa: StokesExportName;
```

##### pi

```ts
pi: StokesExportName;
```

##### q

```ts
q: StokesExportName;
```

##### qu

```ts
qu: StokesExportName;
```

##### u

```ts
u: StokesExportName;
```

***

### OffsetCoordinateControlsComponent()

```ts
function OffsetCoordinateControlsComponent(__namedParameters): ReactElement;
```

Defined in: [src/components/ImageView/OffsetCoordinateControls/OffsetCoordinateControlsComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/components/ImageView/OffsetCoordinateControls/OffsetCoordinateControlsComponent.tsx#L17)

#### Parameters

##### \_\_namedParameters

[`OffsetCoordinateControlsProps`](https://cartavis.org/carta-frontend/next/api/components/interfaces/OffsetCoordinateControlsProps.md)

#### Returns

`ReactElement`
