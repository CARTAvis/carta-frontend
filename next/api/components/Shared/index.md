> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# components/Shared

## Classes

- [AutoColorPickerComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/AutoColorPickerComponent.md)
- [BiasContrastSelectComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/BiasContrastSelectComponent.md)
- [ClearableNumericInputComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ClearableNumericInputComponent.md)
- [ColorPickerComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ColorPickerComponent.md)
- [CoordinateComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/CoordinateComponent.md)
- [ExportImageMenuComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ExportImageMenuComponent.md)
- [FilterableTableComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/FilterableTableComponent.md)
- [FilterableTableComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/FilterableTableComponentProps.md)
- [Font](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/Font.md)
- [LinePlotComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotComponent.md)
- [LinePlotComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotComponentProps.md)
- [LinePlotSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotSettingsPanelComponent.md)
- [LinePlotSettingsPanelComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/LinePlotSettingsPanelComponentProps.md)
- [PlotTypeSelectorComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/PlotTypeSelectorComponent.md)
- [PopoverSettingsComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/PopoverSettingsComponent.md)
- [RegionSelectorComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/RegionSelectorComponent.md)
- [SafeNumericInput](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SafeNumericInput.md)
- [ScatterPlotComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotComponent.md)
- [ScatterPlotComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotComponentProps.md)
- [ScatterPlotSettingsPanelComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotSettingsPanelComponent.md)
- [ScatterPlotSettingsPanelComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/ScatterPlotSettingsPanelComponentProps.md)
- [SimpleTableComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SimpleTableComponent.md)
- [SimpleTableComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SimpleTableComponentProps.md)
- [SmoothingSettingsComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SmoothingSettingsComponent.md)
- [SpectralSettingsComponent](https://cartavis.org/carta-frontend/next/api/components/Shared/classes/SpectralSettingsComponent.md)

## Interfaces

- [ClearableNumericInputProps](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/ClearableNumericInputProps.md)
- [DataSourceSelectComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/DataSourceSelectComponentProps.md)
- [LineMarker](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)
- [LinePlotInsideBoxMarker](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)
- [LinePlotInsideTextMarker](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LinePlotInsideTextMarker.md)
- [PopoverSettingsComponentProps](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/PopoverSettingsComponentProps.md)
- [SafeNumericInputProps](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/SafeNumericInputProps.md)

## Type Aliases

### ColumnFilter

```ts
type ColumnFilter = object;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/Tables/FilterableTableComponent.tsx#L17)

#### Properties

##### columnFilter

```ts
columnFilter: string;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/Tables/FilterableTableComponent.tsx#L17)

##### index

```ts
index: number;
```

Defined in: [src/components/Shared/Tables/FilterableTableComponent.tsx:17](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/Tables/FilterableTableComponent.tsx#L17)

## Variables

### AppToaster

```ts
const AppToaster: object;
```

Defined in: [src/components/Shared/toaster.ts:18](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/toaster.ts#L18)

#### Type Declaration

##### clear

```ts
clear: () => Promise<void>;
```

###### Returns

`Promise`\<`void`>

##### show

```ts
show: (toast) => Promise<void>;
```

###### Parameters

###### toast

`ToastProps`

###### Returns

`Promise`\<`void`>

***

### AstFonts

```ts
const AstFonts: Font[];
```

Defined in: [src/components/Shared/FontSelect/FontSelect.tsx:38](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/FontSelect/FontSelect.tsx#L38)

***

### ColormapComponent

```ts
const ColormapComponent: React.FC<ColormapComponentProps>;
```

Defined in: [src/components/Shared/ColormapComponent/ColormapComponent.tsx:35](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ColormapComponent/ColormapComponent.tsx#L35)

***

### DataSourceSelectComponent

```ts
const DataSourceSelectComponent: any;
```

Defined in: [src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx:16](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/DataSourceSelect/DataSourceSelectComponent.tsx#L16)

***

### PointShapeSelectComponent

```ts
const PointShapeSelectComponent: any;
```

Defined in: [src/components/Shared/PointShapeSelectComponent/PointShapeSelectComponent.tsx:9](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/PointShapeSelectComponent/PointShapeSelectComponent.tsx#L9)

***

### ProfilerInfoComponent

```ts
const ProfilerInfoComponent: React.FC<ProfilerInfoComponentProps>;
```

Defined in: [src/components/Shared/ProfilerInfo/ProfilerInfoComponent.tsx:12](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ProfilerInfo/ProfilerInfoComponent.tsx#L12)

***

### SCALING_POPOVER_PROPS

```ts
const SCALING_POPOVER_PROPS: Partial<PopoverProps>;
```

Defined in: [src/components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx:41](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx#L41)

***

### ScalingParameterControlComponent

```ts
const ScalingParameterControlComponent: React.FC<ScalingParameterControlProps>;
```

Defined in: [src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx:65](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx#L65)

***

### ScalingSelectComponent

```ts
const ScalingSelectComponent: React.FC<ScalingComponentProps>;
```

Defined in: [src/components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx:43](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx#L43)

***

### VERTICAL_RANGE_PADDING

```ts
const VERTICAL_RANGE_PADDING: 0.05 = 0.05;
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:140](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/LinePlot/LinePlotComponent.tsx#L140)

## Functions

### AnnotationMenuComponent()

```ts
function AnnotationMenuComponent(__namedParameters): any;
```

Defined in: [src/components/Shared/AnnotationMenu/AnnotationMenuComponent.tsx:11](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/AnnotationMenu/AnnotationMenuComponent.tsx#L11)

#### Parameters

##### \_\_namedParameters

`AnnotationMenuComponentProps`

#### Returns

`any`

***

### ColormapBlock()

```ts
function ColormapBlock(__namedParameters): any;
```

Defined in: [src/components/Shared/ColormapComponent/ColormapComponent.tsx:138](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ColormapComponent/ColormapComponent.tsx#L138)

#### Parameters

##### \_\_namedParameters

###### colormap

`string`

###### customColorStart?

`string`

###### inverted

`boolean`

###### roundIcon?

`boolean` = `false`

###### selectedCustomColor?

`string`

#### Returns

`any`

***

### CoordNumericInput()

```ts
function CoordNumericInput(__namedParameters): any;
```

Defined in: [src/components/Shared/CoordNumericInput/CoordNumericInput.tsx:125](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/CoordNumericInput/CoordNumericInput.tsx#L125)

#### Parameters

##### \_\_namedParameters

`CoordNumericInputProps`

#### Returns

`any`

***

### copyToClipboardWithToast()

```ts
function copyToClipboardWithToast(value, successMessage?): Promise<boolean>;
```

Defined in: [src/components/Shared/toaster.ts:38](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/toaster.ts#L38)

#### Parameters

##### value

`string`

##### successMessage?

`string`

#### Returns

`Promise`\<`boolean`>

***

### ErrorToast()

```ts
function ErrorToast(message): ToastProps;
```

Defined in: [src/components/Shared/toaster.ts:53](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/toaster.ts#L53)

#### Parameters

##### message

`string`

#### Returns

`ToastProps`

***

### fontSelect()

```ts
function fontSelect(
   isVisible, 
   currentFontId, 
   fontSetter
): any;
```

Defined in: [src/components/Shared/FontSelect/FontSelect.tsx:46](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/FontSelect/FontSelect.tsx#L46)

#### Parameters

##### isVisible

`boolean`

##### currentFontId

`number`

##### fontSetter

`Function`

#### Returns

`any`

***

### genMeanRmsMarkers()

```ts
function genMeanRmsMarkers(histogram, isDarkTheme): LineMarker[];
```

Defined in: [src/components/Shared/LinePlot/LinePlotComponent.tsx:37](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/LinePlot/LinePlotComponent.tsx#L37)

#### Parameters

##### histogram

\| \{
`mean?`: `number` | `null`;
`stdDev?`: `number` | `null`;
}
\| `null`
\| `undefined`

##### isDarkTheme

`boolean`

#### Returns

[`LineMarker`](https://cartavis.org/carta-frontend/next/api/components/Shared/interfaces/LineMarker.md)\[]

***

### getRegionIconOpacity()

```ts
function getRegionIconOpacity(opacity): number;
```

Defined in: [src/components/Shared/regionIcon.ts:6](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/regionIcon.ts#L6)

#### Parameters

##### opacity

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

#### Returns

`number`

***

### ImageCoordNumericInput()

```ts
function ImageCoordNumericInput(__namedParameters): any;
```

Defined in: [src/components/Shared/CoordNumericInput/CoordNumericInput.tsx:82](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/CoordNumericInput/CoordNumericInput.tsx#L82)

#### Parameters

##### \_\_namedParameters

`ImageCoordNumericInputProps`

#### Returns

`any`

***

### RangeSlider()

```ts
function RangeSlider(props): any;
```

Defined in: [src/components/Shared/Slider/Slider.tsx:72](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/Slider/Slider.tsx#L72)

#### Parameters

##### props

`RangeSliderProps`

#### Returns

`any`

***

### ResizeDetector()

```ts
function ResizeDetector(__namedParameters): any;
```

Defined in: [src/components/Shared/ResizeDetector/ResizeDetector.tsx:12](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ResizeDetector/ResizeDetector.tsx#L12)

#### Parameters

##### \_\_namedParameters

`ResizeDetectorProps`

#### Returns

`any`

***

### scalingParameterToSliderValue()

```ts
function scalingParameterToSliderValue(
   scaling, 
   value, 
   min, 
   max
): number;
```

Defined in: [src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx:34](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx#L34)

Convert a scaling parameter to its slider position.

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### value

`number`

##### min

`number`

##### max

`number`

#### Returns

`number`

***

### ScrollShadow()

```ts
function ScrollShadow(__namedParameters): any;
```

Defined in: [src/components/Shared/ScrollShadow/ScrollShadow.tsx:5](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScrollShadow/ScrollShadow.tsx#L5)

#### Parameters

##### \_\_namedParameters

###### children

`ReactNode`

#### Returns

`any`

***

### Slider()

```ts
function Slider(props): any;
```

Defined in: [src/components/Shared/Slider/Slider.tsx:62](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/Slider/Slider.tsx#L62)

#### Parameters

##### props

`SliderProps`

#### Returns

`any`

***

### sliderValueToScalingParameter()

```ts
function sliderValueToScalingParameter(
   scaling, 
   sliderValue, 
   min, 
   max
): number;
```

Defined in: [src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx:50](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/ScalingParameterControlComponent/ScalingParameterControlComponent.tsx#L50)

Convert a slider position back to its scaling parameter.

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### sliderValue

`number`

##### min

`number`

##### max

`number`

#### Returns

`number`

***

### SuccessToast()

```ts
function SuccessToast(
   icon, 
   message, 
   timeout?
): ToastProps;
```

Defined in: [src/components/Shared/toaster.ts:29](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/toaster.ts#L29)

#### Parameters

##### icon

`IconName`

##### message

`string`

##### timeout?

`number`

#### Returns

`ToastProps`

***

### WarningToast()

```ts
function WarningToast(message): ToastProps;
```

Defined in: [src/components/Shared/toaster.ts:66](https://github.com/CARTAvis/carta-frontend/blob/7a4710224b3858186a61b4e26f70273fd1ff8e89/src/components/Shared/toaster.ts#L66)

#### Parameters

##### message

`string`

#### Returns

`ToastProps`
