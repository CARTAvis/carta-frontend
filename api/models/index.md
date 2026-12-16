> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# models

## Classes

- [AbstractCatalogProfileStore](https://cartavis.org/carta-frontend/api/models/classes/AbstractCatalogProfileStore.md)
- [AngularSize](https://cartavis.org/carta-frontend/api/models/classes/AngularSize.md)
- [CatalogControlMap](https://cartavis.org/carta-frontend/api/models/classes/CatalogControlMap.md)
- [CompressionQuality](https://cartavis.org/carta-frontend/api/models/classes/CompressionQuality.md)
- [ControlMap](https://cartavis.org/carta-frontend/api/models/classes/ControlMap.md)
- [CursorPosition](https://cartavis.org/carta-frontend/api/models/classes/CursorPosition.md)
- [Event](https://cartavis.org/carta-frontend/api/models/classes/Event.md)
- [FloatingObjzIndexManager](https://cartavis.org/carta-frontend/api/models/classes/FloatingObjzIndexManager.md)
- [Freq](https://cartavis.org/carta-frontend/api/models/classes/Freq.md)
- [LayoutConfig](https://cartavis.org/carta-frontend/api/models/classes/LayoutConfig.md)
- [Point2D](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)
- [PresetLayout](https://cartavis.org/carta-frontend/api/models/classes/PresetLayout.md)
- [RegionCreationMode](https://cartavis.org/carta-frontend/api/models/classes/RegionCreationMode.md)
- [Snippet](https://cartavis.org/carta-frontend/api/models/classes/Snippet.md)
- [Theme](https://cartavis.org/carta-frontend/api/models/classes/Theme.md)
- [TileCache](https://cartavis.org/carta-frontend/api/models/classes/TileCache.md)
- [TileCoordinate](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)
- [Transform2D](https://cartavis.org/carta-frontend/api/models/classes/Transform2D.md)
- [WCSMatching](https://cartavis.org/carta-frontend/api/models/classes/WCSMatching.md)
- [WCSPoint2D](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)
- [WCSType](https://cartavis.org/carta-frontend/api/models/classes/WCSType.md)
- [WorkspaceConfig](https://cartavis.org/carta-frontend/api/models/classes/WorkspaceConfig.md)
- [Zoom](https://cartavis.org/carta-frontend/api/models/classes/Zoom.md)
- [ZoomPoint](https://cartavis.org/carta-frontend/api/models/classes/ZoomPoint.md)

## Interfaces

- [CatalogInfo](https://cartavis.org/carta-frontend/api/models/interfaces/CatalogInfo.md)
- [ChannelInfo](https://cartavis.org/carta-frontend/api/models/interfaces/ChannelInfo.md)
- [CursorInfo](https://cartavis.org/carta-frontend/api/models/interfaces/CursorInfo.md)
- [DefaultWidgetConfig](https://cartavis.org/carta-frontend/api/models/interfaces/DefaultWidgetConfig.md)
- [DockedWidgetComponentProps](https://cartavis.org/carta-frontend/api/models/interfaces/DockedWidgetComponentProps.md)
- [FlexLayoutDomMarkerProps](https://cartavis.org/carta-frontend/api/models/interfaces/FlexLayoutDomMarkerProps.md)
- [FrameView](https://cartavis.org/carta-frontend/api/models/interfaces/FrameView.md)
- [LineOption](https://cartavis.org/carta-frontend/api/models/interfaces/LineOption.md)
- [SpectralInfo](https://cartavis.org/carta-frontend/api/models/interfaces/SpectralInfo.md)
- [SpectralTypeSet](https://cartavis.org/carta-frontend/api/models/interfaces/SpectralTypeSet.md)
- [WidgetButtonProps](https://cartavis.org/carta-frontend/api/models/interfaces/WidgetButtonProps.md)
- [WidgetRegistration](https://cartavis.org/carta-frontend/api/models/interfaces/WidgetRegistration.md)
- [Workspace](https://cartavis.org/carta-frontend/api/models/interfaces/Workspace.md)
- [WorkspaceColorBlending](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceColorBlending.md)
- [WorkspaceContourConfig](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceContourConfig.md)
- [WorkspaceFile](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceFile.md)
- [WorkspaceListItem](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceListItem.md)
- [WorkspaceRegion](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceRegion.md)
- [WorkspaceRenderConfig](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceRenderConfig.md)
- [WorkspaceVectorOverlayConfig](https://cartavis.org/carta-frontend/api/models/interfaces/WorkspaceVectorOverlayConfig.md)

## Type Aliases

### FileId

```ts
type FileId = number;
```

Defined in: models/TypeDefinition/TypeDefinition.ts:5

***

### FlexLayoutDomMarkerTarget

```ts
type FlexLayoutDomMarkerTarget = "tab" | "tab-content" | "tabset-toolbar" | "tabset-tabstrip";
```

Defined in: models/Widget/WidgetButton.ts:5

***

### ImageItem

```ts
type ImageItem = 
  | ImageViewItem
  | {
  store: FrameStore;
  type: PV_PREVIEW;
};
```

Defined in: models/ImageType/ImageType.ts:15

***

### ImageViewItem

```ts
type ImageViewItem = 
  | {
  store: FrameStore;
  type: FRAME;
}
  | {
  store: ColorBlendingStore;
  type: COLOR_BLENDING;
};
```

Defined in: models/ImageType/ImageType.ts:5

***

### IntensityConfig

```ts
type IntensityConfig = object;
```

Defined in: models/Spectral/SpectralDefinition.ts:171

#### Properties

##### bmaj?

```ts
bmaj?: number[];
```

Defined in: models/Spectral/SpectralDefinition.ts:171

##### bmin?

```ts
bmin?: number[];
```

Defined in: models/Spectral/SpectralDefinition.ts:171

##### cdelta1?

```ts
cdelta1?: number;
```

Defined in: models/Spectral/SpectralDefinition.ts:171

##### cdelta2?

```ts
cdelta2?: number;
```

Defined in: models/Spectral/SpectralDefinition.ts:171

##### freqGHz?

```ts
freqGHz?: number[];
```

Defined in: models/Spectral/SpectralDefinition.ts:171

##### nativeIntensityUnit

```ts
nativeIntensityUnit: string;
```

Defined in: models/Spectral/SpectralDefinition.ts:171

***

### IntensityConversion

```ts
type IntensityConversion = (values) => Float32Array | Float64Array;
```

Defined in: models/Spectral/SpectralDefinition.ts:255

#### Parameters

##### values

`Float32Array` | `Float64Array`

#### Returns

`Float32Array` | `Float64Array`

***

### LineKey

```ts
type LineKey = string | number;
```

Defined in: models/TypeDefinition/TypeDefinition.ts:9

***

### RegionId

```ts
type RegionId = number;
```

Defined in: models/TypeDefinition/TypeDefinition.ts:6

## Variables

### CARTA_INFO

```ts
const CARTA_INFO: object;
```

Defined in: models/CARTAInfo/CARTAInfo.ts:14

#### Type Declaration

##### acronym

```ts
acronym: string = "CARTA";
```

##### date

```ts
date: any;
```

##### docsVersion

```ts
docsVersion: string;
```

##### fullName

```ts
fullName: string = "Cube Analysis and Rendering Tool for Astronomy";
```

##### version

```ts
version: any;
```

##### year

```ts
year: any;
```

***

### COMPUTED_POLARIZATIONS

```ts
const COMPUTED_POLARIZATIONS: Map<number, string>;
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:17

***

### CTYPE_NAME

```ts
const CTYPE_NAME: Map<string, string>;
```

Defined in: models/Ctype/CtypeDefinition.ts:37

***

### FACTOR_TO_ARCSEC

```ts
const FACTOR_TO_ARCSEC: Map<AngularSizeUnit, number>;
```

Defined in: models/AngularSize/AngularSize.ts:3

***

### FULL_POLARIZATIONS

```ts
const FULL_POLARIZATIONS: Map<number, string>;
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:25

***

### MOMENT_TEXT

```ts
const MOMENT_TEXT: Map<Moment, {
  tag: string;
  text: string;
}>;
```

Defined in: models/MomentDefinition/MomentDefinition.ts:3

***

### POLARIZATION_LABELS

```ts
const POLARIZATION_LABELS: Map<string, string>;
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:27

***

### SPECTRAL_COORDS_SUPPORTED

```ts
const SPECTRAL_COORDS_SUPPORTED: Map<string, {
  type: SpectralType;
  unit: SpectralUnit | null;
}>;
```

Defined in: models/Spectral/SpectralDefinition.ts:81

***

### SPECTRAL_DEFAULT_UNIT

```ts
const SPECTRAL_DEFAULT_UNIT: Map<SpectralType, SpectralUnit>;
```

Defined in: models/Spectral/SpectralDefinition.ts:69

***

### SPECTRAL_MATCHING_TYPES

```ts
const SPECTRAL_MATCHING_TYPES: SpectralType[];
```

Defined in: models/Spectral/SpectralDefinition.ts:29

***

### SPECTRAL_TYPE_STRING

```ts
const SPECTRAL_TYPE_STRING: Map<SpectralType, string>;
```

Defined in: models/Spectral/SpectralDefinition.ts:59

***

### STANDARD_POLARIZATIONS

```ts
const STANDARD_POLARIZATIONS: Map<number, string>;
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:2

***

### STANDARD_SPECTRAL_TYPE_SETS

```ts
const STANDARD_SPECTRAL_TYPE_SETS: SpectralTypeSet[];
```

Defined in: models/Spectral/SpectralDefinition.ts:10

***

### STATISTICS_TEXT

```ts
const STATISTICS_TEXT: Map<StatsType, string>;
```

Defined in: models/StatisticsDefinition/StatisticsDefinition.ts:15

***

### SUPPORTED_STATISTICS_TYPES

```ts
const SUPPORTED_STATISTICS_TYPES: any[];
```

Defined in: models/StatisticsDefinition/StatisticsDefinition.ts:3

***

### VALID_COORDINATES

```ts
const VALID_COORDINATES: string[];
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:48

***

### VALID_XY_COORDINATES

```ts
const VALID_XY_COORDINATES: string[];
```

Defined in: models/PolarizationDefinition/PolarizationDefinition.ts:49

## Functions

### canPopoutWidget()

```ts
function canPopoutWidget(widgetType): boolean;
```

Defined in: models/Layout/FlexLayoutModelFactory.ts:43

#### Parameters

##### widgetType

`string`

#### Returns

`boolean`

***

### createFlexLayoutModel()

```ts
function createFlexLayoutModel(dockedConfig): IJsonModel;
```

Defined in: models/Layout/FlexLayoutModelFactory.ts:76

Converts the app's abstract layout config (rows/columns/stacks/components)
into a FlexLayout IJsonModel that can be passed to Model.fromJson().

The abstract config uses GL-style terminology:

- type: "row" | "column" | "stack" | "component"
- content: children array
- width/height: percentage weights

FlexLayout terminology:

- "row" node with children (IJsonRowNode)
- "tabset" node with tab children (IJsonTabSetNode)
- "tab" leaf node (IJsonTabNode)
- weight: relative sizing (defaults to 100)

#### Parameters

##### dockedConfig

`any`

#### Returns

`IJsonModel`

***

### CreateWidgetButton()

```ts
function CreateWidgetButton(__namedParameters): ReactElement;
```

Defined in: models/Widget/WidgetButton.ts:76

#### Parameters

##### \_\_namedParameters

[`WidgetButtonProps`](https://cartavis.org/carta-frontend/api/models/interfaces/WidgetButtonProps.md)

#### Returns

`ReactElement`

***

### CtypeAbbrToName()

```ts
function CtypeAbbrToName(ctypes): string;
```

Defined in: models/Ctype/CtypeDefinition.ts:45

#### Parameters

##### ctypes

`string`

#### Returns

`string`

***

### DetermineCtypeAbbr()

```ts
function DetermineCtypeAbbr(ctype): object;
```

Defined in: models/Ctype/CtypeDefinition.ts:9

#### Parameters

##### ctype

`string`

#### Returns

`object`

##### abbr

```ts
abbr: string;
```

##### rank

```ts
rank: number;
```

***

### extractAbstractConfig()

```ts
function extractAbstractConfig(modelJson): object;
```

Defined in: models/Layout/FlexLayoutModelFactory.ts:256

Walks a FlexLayout model JSON and extracts the abstract config for saving.
This is the reverse of createFlexLayoutModel().

#### Parameters

##### modelJson

`IJsonModel`

#### Returns

`object`

##### content

```ts
content: any[];
```

##### type

```ts
type: string;
```

***

### FileCtypeInfo()

```ts
function FileCtypeInfo(headerEntries): object;
```

Defined in: models/Ctype/CtypeDefinition.ts:55

#### Parameters

##### headerEntries

`any`

#### Returns

`object`

##### ctype

```ts
ctype: string;
```

##### rank

```ts
rank: number;
```

***

### FindIntensityUnitType()

```ts
function FindIntensityUnitType(unitStr): IntensityUnitType;
```

Defined in: models/Spectral/SpectralDefinition.ts:134

#### Parameters

##### unitStr

`string`

#### Returns

[`IntensityUnitType`](https://cartavis.org/carta-frontend/api/enums/enumerations/IntensityUnitType.md)

***

### FlexLayoutDomMarker()

```ts
function FlexLayoutDomMarker(__namedParameters): any;
```

Defined in: models/Widget/WidgetButton.ts:12

#### Parameters

##### \_\_namedParameters

`PropsWithChildren`\<[`FlexLayoutDomMarkerProps`](https://cartavis.org/carta-frontend/api/models/interfaces/FlexLayoutDomMarkerProps.md)>

#### Returns

`any`

***

### GenCoordinateLabel()

```ts
function GenCoordinateLabel(type, unit): string;
```

Defined in: models/Spectral/SpectralDefinition.ts:77

#### Parameters

##### type

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md) | `null`

##### unit

[`SpectralUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralUnit.md) | `null`

#### Returns

`string`

***

### GetCommonIntensityOptions()

```ts
function GetCommonIntensityOptions(intensityConfigs): string[];
```

Defined in: models/Spectral/SpectralDefinition.ts:224

#### Parameters

##### intensityConfigs

[`IntensityConfig`](#intensityconfig)\[]

#### Returns

`string`\[]

***

### getComponentTabJson()

```ts
function getComponentTabJson(widgetType): any;
```

Defined in: models/Layout/FlexLayoutModelFactory.ts:51

Gets the default FlexLayout tab JSON for a widget type.
Returns a shallow copy so callers can modify it safely.

#### Parameters

##### widgetType

`string`

#### Returns

`any`

***

### getEventList()

```ts
function getEventList(list, value): number[];
```

Defined in: models/Event/Event.ts:17

#### Parameters

##### list

`number`\[]

##### value

`number` | `number`\[]

#### Returns

`number`\[]

***

### GetFreqInGHz()

```ts
function GetFreqInGHz(unit, value): number;
```

Defined in: models/Spectral/SpectralDefinition.ts:44

#### Parameters

##### unit

`string` | `undefined`

##### value

`number`

#### Returns

`number`

***

### getImageViewWeight()

```ts
function getImageViewWeight(): number;
```

Defined in: models/Layout/FlexLayoutModelFactory.ts:97

Get the default image-view height weight based on window dimensions.
Matches the original GL behavior.

#### Returns

`number`

***

### GetIntensityConversion()

```ts
function GetIntensityConversion(config, unitTo): IntensityConversion | undefined;
```

Defined in: models/Spectral/SpectralDefinition.ts:321

#### Parameters

##### config

[`IntensityConfig`](#intensityconfig) | `undefined`

##### unitTo

`string` | `undefined`

#### Returns

[`IntensityConversion`](#intensityconversion) | `undefined`

***

### GetIntensityOptions()

```ts
function GetIntensityOptions(config): string[];
```

Defined in: models/Spectral/SpectralDefinition.ts:215

#### Parameters

##### config

[`IntensityConfig`](#intensityconfig)

#### Returns

`string`\[]

***

### getWidgetMap()

```ts
function getWidgetMap(): Map<string, WidgetRegistration>;
```

Defined in: models/Widget/Widget.ts:86

#### Returns

`Map`\<`string`, [`WidgetRegistration`](https://cartavis.org/carta-frontend/api/models/interfaces/WidgetRegistration.md)>

***

### HyperCubeCtypeTransform()

```ts
function HyperCubeCtypeTransform(ctypes): object;
```

Defined in: models/Ctype/CtypeDefinition.ts:120

#### Parameters

##### ctypes

###### ctype

`string`\[]

###### rank

`number`\[]

#### Returns

`object`

##### ctype

```ts
ctype: string[];
```

##### rank

```ts
rank: number[];
```

***

### IsIntensitySupported()

```ts
function IsIntensitySupported(unitStr): boolean;
```

Defined in: models/Spectral/SpectralDefinition.ts:167

#### Parameters

##### unitStr

`string`

#### Returns

`boolean`

***

### IsSpectralMatchingTypeValid()

```ts
function IsSpectralMatchingTypeValid(type): boolean;
```

Defined in: models/Spectral/SpectralDefinition.ts:31

#### Parameters

##### type

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md)

#### Returns

`boolean`

***

### IsSpectralSystemSupported()

```ts
function IsSpectralSystemSupported(systemStr): boolean;
```

Defined in: models/Spectral/SpectralDefinition.ts:39

#### Parameters

##### systemStr

`string`

#### Returns

`boolean`

***

### IsSpectralTypeSupported()

```ts
function IsSpectralTypeSupported(typeStr): boolean;
```

Defined in: models/Spectral/SpectralDefinition.ts:24

#### Parameters

##### typeStr

`string`

#### Returns

`boolean`

***

### IsSpectralUnitSupported()

```ts
function IsSpectralUnitSupported(unit): boolean;
```

Defined in: models/Spectral/SpectralDefinition.ts:35

#### Parameters

##### unit

`string`

#### Returns

`boolean`

***

### IsValidWcsPoint()

```ts
function IsValidWcsPoint(point): point is Point2D;
```

Defined in: models/Wcs/WCSValidation.ts:3

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md) | `null` | `undefined`

#### Returns

`point is Point2D`

***

### StatsTypeString()

```ts
function StatsTypeString(statsType): string;
```

Defined in: models/StatisticsDefinition/StatisticsDefinition.ts:27

#### Parameters

##### statsType

`StatsType`

#### Returns

`string`

***

### ToFileListFilterMode()

```ts
function ToFileListFilterMode(mode): FileListFilterMode;
```

Defined in: models/FileFilterMode/FileFilterMode.ts:5

#### Parameters

##### mode

[`FileFilterMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/FileFilterMode.md)

#### Returns

`FileListFilterMode`
