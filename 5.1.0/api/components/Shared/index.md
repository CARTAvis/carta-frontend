> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# components/Shared

## Enumerations

- [InputType](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/InputType.md)
- [InteractionMode](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/InteractionMode.md)
- [LinePlotSelectingMode](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/LinePlotSelectingMode.md)
- [LineSettings](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/LineSettings.md)
- [PlotType](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/PlotType.md)
- [ScatterSettings](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/ScatterSettings.md)
- [SmoothingType](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/SmoothingType.md)
- [ZoomMode](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/enumerations/ZoomMode.md)

## Classes

- [AutoColorPickerComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/AutoColorPickerComponent.md)
- [BiasContrastSelectComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/BiasContrastSelectComponent.md)
- [ClearableNumericInputComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ClearableNumericInputComponent.md)
- [ColorPickerComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ColorPickerComponent.md)
- [CoordinateComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/CoordinateComponent.md)
- [ExportImageMenuComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ExportImageMenuComponent.md)
- [FilterableTableComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/FilterableTableComponent.md)
- [FilterableTableComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/FilterableTableComponentProps.md)
- [Font](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/Font.md)
- [LinePlotComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotComponent.md)
- [LinePlotComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotComponentProps.md)
- [LinePlotSettingsPanelComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotSettingsPanelComponent.md)
- [LinePlotSettingsPanelComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/LinePlotSettingsPanelComponentProps.md)
- [PlotTypeSelectorComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/PlotTypeSelectorComponent.md)
- [PopoverSettingsComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/PopoverSettingsComponent.md)
- [RegionSelectorComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/RegionSelectorComponent.md)
- [SafeNumericInput](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SafeNumericInput.md)
- [ScatterPlotComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotComponent.md)
- [ScatterPlotComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotComponentProps.md)
- [ScatterPlotSettingsPanelComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotSettingsPanelComponent.md)
- [ScatterPlotSettingsPanelComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/ScatterPlotSettingsPanelComponentProps.md)
- [SimpleTableComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SimpleTableComponent.md)
- [SimpleTableComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SimpleTableComponentProps.md)
- [SmoothingSettingsComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SmoothingSettingsComponent.md)
- [SpectralSettingsComponent](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/classes/SpectralSettingsComponent.md)

## Interfaces

- [ClearableNumericInputProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/ClearableNumericInputProps.md)
- [LineMarker](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LineMarker.md)
- [LinePlotInsideBoxMarker](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LinePlotInsideBoxMarker.md)
- [LinePlotInsideTextMarker](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/LinePlotInsideTextMarker.md)
- [PopoverSettingsComponentProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/PopoverSettingsComponentProps.md)
- [SafeNumericInputProps](https://cartavis.org/carta-frontend/5.1.0/api/components/Shared/interfaces/SafeNumericInputProps.md)

## Type Aliases

### ColumnFilter

```ts
type ColumnFilter = object;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:18

#### Properties

##### columnFilter

```ts
columnFilter: string;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:18

##### index

```ts
index: number;
```

Defined in: components/Shared/Tables/FilterableTableComponent.tsx:18

## Variables

### AppToaster

```ts
const AppToaster: object;
```

Defined in: components/Shared/toaster.ts:16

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

### ColormapComponent

```ts
const ColormapComponent: React.FC<ColormapComponentProps>;
```

Defined in: components/Shared/ColormapComponent/ColormapComponent.tsx:30

***

### PointShapeSelectComponent

```ts
const PointShapeSelectComponent: any;
```

Defined in: components/Shared/PointShapeSelectComponent/PointShapeSelectComponent.tsx:9

***

### ProfilerInfoComponent

```ts
const ProfilerInfoComponent: React.FC<ProfilerInfoComponentProps>;
```

Defined in: components/Shared/ProfilerInfo/ProfilerInfoComponent.tsx:11

***

### SCALING_POPOVER_PROPS

```ts
const SCALING_POPOVER_PROPS: Partial<PopoverProps>;
```

Defined in: components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx:33

***

### ScalingSelectComponent

```ts
const ScalingSelectComponent: React.FC<ScalingComponentProps>;
```

Defined in: components/Shared/ScalingSelectComponent/ScalingSelectComponent.tsx:35

***

### VERTICAL_RANGE_PADDING

```ts
const VERTICAL_RANGE_PADDING: 0.05 = 0.05;
```

Defined in: components/Shared/LinePlot/LinePlotComponent.tsx:142

## Functions

### AnnotationMenuComponent()

```ts
function AnnotationMenuComponent(__namedParameters): any;
```

Defined in: components/Shared/AnnotationMenu/AnnotationMenuComponent.tsx:12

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

Defined in: components/Shared/ColormapComponent/ColormapComponent.tsx:70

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

Defined in: components/Shared/CoordNumericInput/CoordNumericInput.tsx:130

#### Parameters

##### \_\_namedParameters

`CoordNumericInputProps`

#### Returns

`any`

***

### ErrorToast()

```ts
function ErrorToast(message): ToastProps;
```

Defined in: components/Shared/toaster.ts:34

#### Parameters

##### message

`string`

#### Returns

`ToastProps`

***

### fontSelect()

```ts
function fontSelect(
   visible, 
   currentFontId, 
   fontSetter
): any;
```

Defined in: components/Shared/FontSelect/FontSelect.tsx:44

#### Parameters

##### visible

`boolean`

##### currentFontId

`number`

##### fontSetter

`Function`

#### Returns

`any`

***

### ImageCoordNumericInput()

```ts
function ImageCoordNumericInput(__namedParameters): any;
```

Defined in: components/Shared/CoordNumericInput/CoordNumericInput.tsx:87

#### Parameters

##### \_\_namedParameters

`ImageCoordNumericInputProps`

#### Returns

`any`

***

### ResizeDetector()

```ts
function ResizeDetector(__namedParameters): any;
```

Defined in: components/Shared/ResizeDetector/ResizeDetector.tsx:12

#### Parameters

##### \_\_namedParameters

`ResizeDetectorProps`

#### Returns

`any`

***

### ScrollShadow()

```ts
function ScrollShadow(__namedParameters): any;
```

Defined in: components/Shared/ScrollShadow/ScrollShadow.tsx:5

#### Parameters

##### \_\_namedParameters

###### children

`ReactNode`

#### Returns

`any`

***

### SuccessToast()

```ts
function SuccessToast(
   icon, 
   message, 
   timeout?
): ToastProps;
```

Defined in: components/Shared/toaster.ts:25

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

Defined in: components/Shared/toaster.ts:47

#### Parameters

##### message

`string`

#### Returns

`ToastProps`
