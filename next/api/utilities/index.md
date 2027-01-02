> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# utilities

## Enumerations

- [CatalogAxisEligibility](https://cartavis.org/carta-frontend/next/api/utilities/enumerations/CatalogAxisEligibility.md)

## Classes

- [ASTSettingsString](https://cartavis.org/carta-frontend/next/api/utilities/classes/ASTSettingsString.md)
- [CatalogApiProcessing](https://cartavis.org/carta-frontend/next/api/utilities/classes/CatalogApiProcessing.md)
- [CatalogHistogramInteraction](https://cartavis.org/carta-frontend/next/api/utilities/classes/CatalogHistogramInteraction.md)
- [CatalogScatterSpatialIndex](https://cartavis.org/carta-frontend/next/api/utilities/classes/CatalogScatterSpatialIndex.md)
- [PendingRequestTracker](https://cartavis.org/carta-frontend/next/api/utilities/classes/PendingRequestTracker.md)
- [ProtobufProcessing](https://cartavis.org/carta-frontend/next/api/utilities/classes/ProtobufProcessing.md)
- [ScriptingMapKeyCollisionError](https://cartavis.org/carta-frontend/next/api/utilities/classes/ScriptingMapKeyCollisionError.md)

## Interfaces

- [CatalogAxisEligibilityResult](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogAxisEligibilityResult.md)
- [CatalogScatterBorder](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md)
- [CatalogTableColumn](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogTableColumn.md)
- [CoordinateDescriptor](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md)
- [HistogramPlotData](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md)
- [PendingRequestTrackerOptions](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/PendingRequestTrackerOptions.md)
- [ProcessedColumnData](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)
- [ProcessedContourData](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedContourData.md)
- [ProcessedContourSet](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedContourSet.md)
- [ProcessedSpatialProfile](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpatialProfile.md)
- [ProcessedSpectralProfile](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedSpectralProfile.md)
- [RegionClipboardData](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionClipboardData.md)
- [RegionClipboardItem](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionClipboardItem.md)
- [RegionTransformSource](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionTransformSource.md)
- [RegionWcsContext](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionWcsContext.md)
- [RequestOutcome](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RequestOutcome.md)
- [ResolvedCoordinateDescriptor](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ResolvedCoordinateDescriptor.md)
- [ScalingParameterConfig](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ScalingParameterConfig.md)
- [ScalingParameters](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ScalingParameters.md)
- [SwappedDirAxisInfo](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/SwappedDirAxisInfo.md)
- [SwappedZWcsSettings](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/SwappedZWcsSettings.md)
- [TimeLabelResult](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelResult.md)
- [TimeLabelSettings](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelSettings.md)
- [TimeLabelValue](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelValue.md)

## Type Aliases

### CatalogCoordinateSystem

```ts
type CatalogCoordinateSystem = object;
```

Defined in: [src/utilities/catalog/types.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/types.ts#L5)

#### Properties

##### epoch

```ts
epoch: string | null | undefined;
```

Defined in: [src/utilities/catalog/types.ts:8](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/types.ts#L8)

##### equinox

```ts
equinox: string | null | undefined;
```

Defined in: [src/utilities/catalog/types.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/types.ts#L7)

##### system

```ts
system: CatalogSystemType;
```

Defined in: [src/utilities/catalog/types.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/types.ts#L6)

***

### CatalogMirror

```ts
type CatalogMirror = 
  | SimbadMirror
  | VizierMirror;
```

Defined in: [src/utilities/catalog/types.ts:3](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/types.ts#L3)

***

### ColumnArray

```ts
type ColumnArray = 
  | (string | null | undefined)[]
  | (boolean | undefined)[]
  | (number | undefined)[];
```

Defined in: [src/utilities/Processed/Processed.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/Processed/Processed.ts#L5)

***

### CoordinateFieldUnit

```ts
type CoordinateFieldUnit = "hour" | "degree" | "radian" | "ambiguous";
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L13)

How the first sexagesimal field is scaled. `Ambiguous` means the evidence available at
recognition time cannot decide it: a bare "12:30:00" is 12 hours or 12 degrees depending on
which axis the column ends up feeding, and nothing in the value itself says which.
It is narrowed by [resolveDescriptorForAxis](#resolvedescriptorforaxis) once an axis is known.

***

### CoordinateFormatKind

```ts
type CoordinateFormatKind = "decimal" | "sexagesimal" | "dot-sexagesimal" | "compact-sexagesimal";
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:15](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L15)

***

### LineSegment2D

```ts
type LineSegment2D = [Point2D, Point2D];
```

Defined in: [src/utilities/math2d/math2d.ts:4](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L4)

***

### Rect2D

```ts
type Rect2D = object;
```

Defined in: [src/utilities/math2d/math2d.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L5)

#### Properties

##### height

```ts
height: number;
```

Defined in: [src/utilities/math2d/math2d.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L5)

##### width

```ts
width: number;
```

Defined in: [src/utilities/math2d/math2d.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L5)

##### x

```ts
x: number;
```

Defined in: [src/utilities/math2d/math2d.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L5)

##### y

```ts
y: number;
```

Defined in: [src/utilities/math2d/math2d.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L5)

***

### ReturnPath

```ts
type ReturnPath = string | StructuredReturnPath;
```

Defined in: [src/utilities/scripting/returnPath.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L18)

***

### SimpleShapeAnchor

```ts
type SimpleShapeAnchor = 
  | "top"
  | "right"
  | "bottom"
  | "left"
  | "rotator"
  | "top-left"
  | "bottom-left"
  | "top-right"
  | "bottom-right";
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L18)

***

### StructuredReturnPath

```ts
type StructuredReturnPath = string[] | Record<string, string>;
```

Defined in: [src/utilities/scripting/returnPath.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L17)

***

### TypedArray

```ts
type TypedArray = 
  | Int8Array
  | Uint8Array
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array;
```

Defined in: [src/utilities/Processed/Processed.ts:4](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/Processed/Processed.ts#L4)

***

### VizierResource

```ts
type VizierResource = object;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:8](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L8)

#### Properties

##### coosys

```ts
coosys: VizierCoosys;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:12](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L12)

##### description

```ts
description: string | null;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:11](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L11)

##### id

```ts
id: string | null;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:9](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L9)

##### name

```ts
name: string | null;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L10)

##### table

```ts
table: VizierTable;
```

Defined in: [src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/CatalogApiProcessed/CatalogApiProcessed.ts#L13)

## Variables

### AUTO_COLOR_OPTIONS

```ts
const AUTO_COLOR_OPTIONS: string[];
```

Defined in: [src/utilities/color/constants.ts:52](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L52)

***

### CATALOG_ARCMIN_UNITS

```ts
const CATALOG_ARCMIN_UNITS: string[];
```

Defined in: [src/utilities/catalog/constants.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L35)

***

### CATALOG_ARCSEC_UNITS

```ts
const CATALOG_ARCSEC_UNITS: string[];
```

Defined in: [src/utilities/catalog/constants.ts:36](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L36)

***

### CATALOG_DEGREE_UNITS

```ts
const CATALOG_DEGREE_UNITS: string[];
```

Defined in: [src/utilities/catalog/constants.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L34)

***

### CATALOG_HOUR_UNITS

```ts
const CATALOG_HOUR_UNITS: string[];
```

Defined in: [src/utilities/catalog/constants.ts:38](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L38)

***

### CATALOG_MIRROR_URLS

```ts
const CATALOG_MIRROR_URLS: Readonly<Record<CatalogMirror, string>>;
```

Defined in: [src/utilities/catalog/constants.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L21)

***

### CATALOG_MIRRORS_BY_DATABASE

```ts
const CATALOG_MIRRORS_BY_DATABASE: object;
```

Defined in: [src/utilities/catalog/constants.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L26)

#### Type Declaration

##### SIMBAD

```ts
SIMBAD: readonly SimbadMirror[];
```

##### VizieR

```ts
VizieR: readonly VizierMirror[];
```

***

### CATALOG_RADIAN_UNITS

```ts
const CATALOG_RADIAN_UNITS: string[];
```

Defined in: [src/utilities/catalog/constants.ts:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/constants.ts#L37)

***

### COLOR_MAPS_ALL

```ts
const COLOR_MAPS_ALL: string[];
```

Defined in: [src/utilities/color/constants.ts:61](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L61)

All provided colormaps.

***

### COLOR_MAPS_MONO

```ts
const COLOR_MAPS_MONO: Map<string, string>;
```

Defined in: [src/utilities/color/constants.ts:97](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L97)

Some commonly used single-color gradients.

***

### COLOR_MAPS_SELECTED

```ts
const COLOR_MAPS_SELECTED: string[];
```

Defined in: [src/utilities/color/constants.ts:66](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L66)

The selected colormaps shown in the option.

***

### COORDINATE_SNIFF_SAMPLE_SIZE

```ts
const COORDINATE_SNIFF_SAMPLE_SIZE: 100 = 100;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:210](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L210)

***

### COORDINATE_SNIFF_SCAN_LIMIT

```ts
const COORDINATE_SNIFF_SCAN_LIMIT: number;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:213](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L213)

***

### DEFAULT_COLOR

```ts
const DEFAULT_COLOR: string;
```

Defined in: [src/utilities/color/constants.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L27)

***

### FLOAT32_MAX

```ts
const FLOAT32_MAX: 3.4028234663852886e+38 = 3.4028234663852886e38;
```

Defined in: [src/utilities/math/math.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L6)

The largest 32-bit float.

***

### GL2

```ts
const GL2: new () => WebGL2RenderingContext = WebGL2RenderingContext;
```

Defined in: [src/utilities/webgl/webgl.ts:4](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L4)

#### Returns

`WebGL2RenderingContext`

***

### MIN_EDITED_REGION_DIMENSION

```ts
const MIN_EDITED_REGION_DIMENSION: 0.001 = 1e-3;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L16)

***

### NUMBER_FORMAT_LABEL

```ts
const NUMBER_FORMAT_LABEL: Map<NumberFormatType, string>;
```

Defined in: [src/utilities/wcs/wcs.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L10)

***

### PARAMETERIZED_SCALINGS

```ts
const PARAMETERIZED_SCALINGS: ReadonlyArray<FrameScaling>;
```

Defined in: [src/utilities/scaling/scaling.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L87)

***

### PASTE_OFFSET

```ts
const PASTE_OFFSET: 20 = 20;
```

Defined in: [src/utilities/region/region.ts:29](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L29)

***

### POWER_ALPHA_EPSILON

```ts
const POWER_ALPHA_EPSILON: 0.000001 = 1e-6;
```

Defined in: [src/utilities/scaling/scaling.ts:14](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L14)

***

### RADIUS_UNITS_PER_DEGREE

```ts
const RADIUS_UNITS_PER_DEGREE: Record<RadiusUnits, number>;
```

Defined in: [src/utilities/catalog/radius.ts:4](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/radius.ts#L4)

How many of each radius unit make up one degree.

***

### SCALING_PARAMETER_KEYS

```ts
const SCALING_PARAMETER_KEYS: ReadonlyArray<[keyof ScalingParameters, FrameScaling]>;
```

Defined in: [src/utilities/scaling/scaling.ts:79](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L79)

The serialised name of each scaling that takes a parameter. These names are part of the stored
format, so they are written out rather than derived from the enum.

***

### SELECTABLE_COLORS

```ts
const SELECTABLE_COLORS: string[];
```

Defined in: [src/utilities/color/constants.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L30)

***

### SIMPLE_SHAPE_BOTTOM_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_LEFT_POINT_INDEX: 5 = 5;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:12](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L12)

***

### SIMPLE_SHAPE_BOTTOM_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_POINT_INDEX: 2 = 2;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:9](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L9)

***

### SIMPLE_SHAPE_BOTTOM_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_RIGHT_POINT_INDEX: 7 = 7;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:14](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L14)

***

### SIMPLE_SHAPE_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_LEFT_POINT_INDEX: 3 = 3;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L10)

***

### SIMPLE_SHAPE_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_RIGHT_POINT_INDEX: 1 = 1;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:8](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L8)

***

### SIMPLE_SHAPE_ROTATION_POINT_INDEX

```ts
const SIMPLE_SHAPE_ROTATION_POINT_INDEX: 8 = 8;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:15](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L15)

***

### SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX: 4 = 4;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:11](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L11)

***

### SIMPLE_SHAPE_TOP_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_POINT_INDEX: 0 = 0;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L7)

***

### SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX: 6 = 6;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L13)

***

### SPEED_OF_LIGHT

```ts
const SPEED_OF_LIGHT: 299792458 = 299792458;
```

Defined in: [src/utilities/cosmology/cosmology.ts:4](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L4)

Speed of light in metres per second.

***

### SPEED_OF_LIGHT_KMS

```ts
const SPEED_OF_LIGHT_KMS: number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L7)

Speed of light in kilometres per second.

***

### SUPPORTED_AUTO_COLORS_REGEX

```ts
const SUPPORTED_AUTO_COLORS_REGEX: RegExp;
```

Defined in: [src/utilities/color/constants.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L56)

***

### SUPPORTED_COLORS

```ts
const SUPPORTED_COLORS: string[];
```

Defined in: [src/utilities/color/constants.ts:50](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L50)

***

### SUPPORTED_SCALING_TYPES

```ts
const SUPPORTED_SCALING_TYPES: ReadonlyMap<FrameScaling, string>;
```

Defined in: [src/utilities/scaling/scaling.ts:16](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L16)

***

### SWATCH_COLORS

```ts
const SWATCH_COLORS: string[];
```

Defined in: [src/utilities/color/constants.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L5)

***

### TEMPLATE_NODES

```ts
const TEMPLATE_NODES: object;
```

Defined in: [src/utilities/templates/templates.tsx:3](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/templates/templates.tsx#L3)

#### Type Declaration

##### WebGL2ErrorMessage

```ts
WebGL2ErrorMessage: any;
```

##### WebGLErrorMessage

```ts
WebGLErrorMessage: any;
```

***

### TRANSPARENT_COLOR

```ts
const TRANSPARENT_COLOR: "#00000000" = "#00000000";
```

Defined in: [src/utilities/color/constants.ts:28](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/constants.ts#L28)

## Functions

### add2D()

```ts
function add2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:15](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L15)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### angle2D()

```ts
function angle2D(a, b): number;
```

Defined in: [src/utilities/math2d/math2d.ts:422](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L422)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### autoDetecting()

```ts
function autoDetecting(
   xInput, 
   yInput, 
   orderInputs?
): object;
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:158](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L158)

#### Parameters

##### xInput

`number`\[]

##### yInput

`number`\[]

##### orderInputs?

\| \{
`order`: `number`;
`slope`: `number`;
`yIntercept`: `number`;
}
\| `null`

#### Returns

`object`

##### components

```ts
components: ProfileFittingIndividualStore[];
```

##### order

```ts
order: number;
```

##### slope

```ts
slope: number;
```

##### yIntercept

```ts
yIntercept: number;
```

***

### average2D()

```ts
function average2D(points): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:62](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L62)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### awaited()

```ts
function awaited<T>(promise): Generator<Promise<T>, T, any>;
```

Defined in: [src/utilities/flow/flow.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/flow/flow.ts#L7)

Wait for a promise inside a generator driven by mobx's flow.

A generator cannot say what a bare `yield` gives back — every one of them would be `any`.
Delegating through this puts the type back at the point where the value is used.

#### Type Parameters

##### T

`T`

#### Parameters

##### promise

`Promise`\<`T`>

#### Returns

`Generator`\<`Promise`\<`T`>, `T`, `any`>

***

### awaitedFlow()

```ts
function awaitedFlow<T>(flowResult): Generator<Promise<T>, T, any>;
```

Defined in: [src/utilities/flow/flow.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/flow/flow.ts#L18)

Wait for a mobx flow inside a generator driven by mobx's flow.

A `@flow.bound` generator method keeps the type of the generator it was written as, though what
it hands back at runtime is a promise, so what it resolves to has to be named rather than
inferred. Use [awaited](#awaited) for anything that is honestly typed as a promise.

#### Type Parameters

##### T

`T`

#### Parameters

##### flowResult

`unknown`

#### Returns

`Generator`\<`Promise`\<`T`>, `T`, `any`>

***

### binarySearchByX()

```ts
function binarySearchByX(sortedArray, x): 
  | {
  index: number;
  point: Point2D;
}
  | null;
```

Defined in: [src/utilities/array/array.ts:58](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L58)

#### Parameters

##### sortedArray

readonly [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### x

`number`

#### Returns

\| \{
`index`: `number`;
`point`: [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md);
}
\| `null`

***

### binning()

```ts
function binning(data, binWidth): number[];
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L19)

#### Parameters

##### data

`number`\[]

##### binWidth

`number`

#### Returns

`number`\[]

***

### booleanFiltering()

```ts
function booleanFiltering(
   columnData, 
   dataIndexes, 
   filterString
): number[];
```

Defined in: [src/utilities/table/table.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L130)

#### Parameters

##### columnData

`boolean`\[]

##### dataIndexes

`number`\[]

##### filterString

`string`

#### Returns

`number`\[]

***

### buildSwappedZWcsSettings()

```ts
function buildSwappedZWcsSettings(__namedParameters): string;
```

Defined in: [src/utilities/wcs/wcs.ts:158](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L158)

#### Parameters

##### \_\_namedParameters

[`SwappedZWcsSettings`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/SwappedZWcsSettings.md)

#### Returns

`string`

***

### catalogColumnsHolding()

```ts
function catalogColumnsHolding(
   catalogHeader, 
   catalogData, 
   rowCount
): string[];
```

Defined in: [src/utilities/catalog/contentHash.ts:125](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/contentHash.ts#L125)

Returns the names of the columns that hold at least `rowCount` rows, in name order.

#### Parameters

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### rowCount

`number`

#### Returns

`string`\[]

***

### ceilToPower()

```ts
function ceilToPower(val, power): number;
```

Defined in: [src/utilities/math/math.ts:100](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L100)

#### Parameters

##### val

`number`

##### power

`number`

#### Returns

`number`

***

### clamp()

```ts
function clamp(
   val, 
   minVal, 
   maxVal
): number;
```

Defined in: [src/utilities/math/math.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L21)

#### Parameters

##### val

`number`

##### minVal

`number`

##### maxVal

`number`

#### Returns

`number`

***

### closestCatalogIndexToCursor()

```ts
function closestCatalogIndexToCursor(
   cursor, 
   xArray, 
   yArray, 
   isSelectable?
): object;
```

Defined in: [src/utilities/math2d/math2d.ts:432](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L432)

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### xArray

`Float32Array`

##### yArray

`Float32Array`

##### isSelectable?

(`index`) => `boolean`

#### Returns

`object`

##### minDistanceSquared

```ts
minDistanceSquared: number;
```

##### minIndex

```ts
minIndex: number;
```

***

### closestPointIndexToCursor()

```ts
function closestPointIndexToCursor(cursor, points): number;
```

Defined in: [src/utilities/math2d/math2d.ts:396](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L396)

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### points

readonly [`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`number`

***

### closestPointOnLine()

```ts
function closestPointOnLine(
   p0, 
   p1, 
   p2
): object;
```

Defined in: [src/utilities/math2d/math2d.ts:147](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L147)

#### Parameters

##### p0

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`object`

##### bounded

```ts
bounded: boolean;
```

##### distance

```ts
distance: number;
```

##### point

```ts
point: Point2D;
```

***

### closeTo()

```ts
function closeTo(
   a, 
   b, 
   limit?
): boolean;
```

Defined in: [src/utilities/math/math.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L25)

#### Parameters

##### a

`number`

##### b

`number`

##### limit?

`number` = `1.0e-6`

#### Returns

`boolean`

***

### computeHistogramBins()

```ts
function computeHistogramBins(data, numBins): object;
```

Defined in: [src/utilities/array/array.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L6)

#### Parameters

##### data

`ArrayLike`\<`number`> | [`TypedArray`](#typedarray)

##### numBins

`number`

#### Returns

`object`

##### binIndices

```ts
binIndices: number[][];
```

##### bins

```ts
bins: Point2D[];
```

##### binSize

```ts
binSize: number;
```

##### start

```ts
start: number;
```

***

### convertFreqMHzToSettingWCS()

```ts
function convertFreqMHzToSettingWCS(
   spectralFrame, 
   spectralType, 
   spectralUnit, 
   spectralSystem, 
   value
): number | undefined;
```

Defined in: [src/utilities/wcs/wcs.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L120)

#### Parameters

##### spectralFrame

`any`

##### spectralType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### spectralUnit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

##### value

`number`

#### Returns

`number` | `undefined`

***

### convertFreqMHzToSettingWCSArray()

```ts
function convertFreqMHzToSettingWCSArray(
   spectralFrame, 
   spectralType, 
   spectralUnit, 
   spectralSystem, 
   values
): number[] | undefined;
```

Defined in: [src/utilities/wcs/wcs.ts:124](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L124)

#### Parameters

##### spectralFrame

`any`

##### spectralType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### spectralUnit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

##### values

`number`\[]

#### Returns

`number`\[] | `undefined`

***

### convertMjdToUtc()

```ts
function convertMjdToUtc(mjd, timesys?): number;
```

Defined in: [src/utilities/time/time.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L132)

Converts an MJD expressed in the given TIMESYS scale to MJD in UTC.

#### Parameters

##### mjd

`number`

##### timesys?

`string`

#### Returns

`number`

***

### convertMjdUtcToScale()

```ts
function convertMjdUtcToScale(mjdUtc, scale): number;
```

Defined in: [src/utilities/time/time.ts:462](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L462)

#### Parameters

##### mjdUtc

`number`

##### scale

[`TimeScale`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeScale.md)

#### Returns

`number`

***

### convertRadius()

```ts
function convertRadius(
   radius, 
   from, 
   to
): number;
```

Defined in: [src/utilities/catalog/radius.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/radius.ts#L17)

A search radius in other units, to six significant figures, as the online query dialog shows it
and a SIMBAD query sends it.

Going to a larger unit divides by a whole factor and going to a smaller one multiplies by one, so
the result carries no rounding from a reciprocal such as 1/60.

#### Parameters

##### radius

`number`

##### from

[`RadiusUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RadiusUnits.md)

##### to

[`RadiusUnits`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RadiusUnits.md)

#### Returns

`number`

***

### convertRestFrameSpectralValue()

```ts
function convertRestFrameSpectralValue(
   value, 
   spectralType, 
   spectralUnit, 
   redshift, 
   direction
): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:127](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L127)

#### Parameters

##### value

`number`

##### spectralType

`string` | `null` | `undefined`

##### spectralUnit

`string` | `null` | `undefined`

##### redshift

`number`

##### direction

`"observed-to-rest"` | `"rest-to-observed"`

#### Returns

`number`

***

### convertSettingWCSToFreqMHz()

```ts
function convertSettingWCSToFreqMHz(
   spectralFrame, 
   spectralType, 
   spectralUnit, 
   spectralSystem, 
   value
): number | undefined;
```

Defined in: [src/utilities/wcs/wcs.ts:128](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L128)

#### Parameters

##### spectralFrame

`any`

##### spectralType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### spectralUnit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

##### value

`number`

#### Returns

`number` | `undefined`

***

### convertSettingWCSToFreqMHzArray()

```ts
function convertSettingWCSToFreqMHzArray(
   spectralFrame, 
   spectralType, 
   spectralUnit, 
   spectralSystem, 
   values
): number[] | undefined;
```

Defined in: [src/utilities/wcs/wcs.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L132)

#### Parameters

##### spectralFrame

`any`

##### spectralType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### spectralUnit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

##### values

`number`\[]

#### Returns

`number`\[] | `undefined`

***

### convertToNativeWCS()

```ts
function convertToNativeWCS(
   spectralFrame, 
   spectralType, 
   spectralUnit, 
   spectralSystem, 
   value
): number | undefined;
```

Defined in: [src/utilities/wcs/wcs.ts:116](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L116)

#### Parameters

##### spectralFrame

`any`

##### spectralType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md) | `null`

##### spectralUnit

[`SpectralUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralUnit.md) | `null`

##### spectralSystem

[`SpectralSystem`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralSystem.md) | `null`

##### value

`number`

#### Returns

`number` | `undefined`

***

### copyToClipboard()

```ts
function copyToClipboard(value): Promise<boolean>;
```

Defined in: [src/utilities/export/export.ts:131](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L131)

#### Parameters

##### value

`string`

#### Returns

`Promise`\<`boolean`>

***

### copyToFP32Texture()

```ts
function copyToFP32Texture(
   gl, 
   texture, 
   data, 
   texIndex, 
   dataWidth, 
   dataHeight, 
   xOffset, 
   yOffset
): void;
```

Defined in: [src/utilities/webgl/webgl.ts:103](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L103)

#### Parameters

##### gl

`WebGL2RenderingContext` | `null`

##### texture

`WebGLTexture`

##### data

`Float32Array`

##### texIndex

`number`

##### dataWidth

`number`

##### dataHeight

`number`

##### xOffset

`number`

##### yOffset

`number`

#### Returns

`void`

***

### countRowRanges()

```ts
function countRowRanges(ranges): number;
```

Defined in: [src/utilities/array/array.ts:181](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L181)

Returns the number of rows in runs that `toRowRanges` made. A row in two runs is counted once, and a run that is not valid is not counted.

#### Parameters

##### ranges

`unknown`

#### Returns

`number`

***

### createFP32Texture()

```ts
function createFP32Texture(
   gl, 
   width, 
   height, 
   texIndex, 
   filtering?
): WebGLTexture | null;
```

Defined in: [src/utilities/webgl/webgl.ts:88](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L88)

#### Parameters

##### gl

`WebGL2RenderingContext` | `null`

##### width

`number`

##### height

`number`

##### texIndex

`number`

##### filtering?

`number` = `GL2.NEAREST`

#### Returns

`WebGLTexture` | `null`

***

### createScalingParameters()

```ts
function createScalingParameters(): Map<FrameScaling, number>;
```

Defined in: [src/utilities/scaling/scaling.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L90)

A parameter map holding the default for every scaling that takes one.

#### Returns

`Map`\<[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md), `number`>

***

### createTextureFromArray()

```ts
function createTextureFromArray(
   gl, 
   data, 
   texIndex?, 
   components?
): WebGLTexture | null;
```

Defined in: [src/utilities/webgl/webgl.ts:135](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L135)

#### Parameters

##### gl

`WebGL2RenderingContext`

##### data

`Float32Array`\<`ArrayBufferLike`> | `Uint8Array`\<`ArrayBufferLike`>

##### texIndex?

`number` = `WebGL2RenderingContext.TEXTURE0`

##### components?

`number` = `1`

#### Returns

`WebGLTexture` | `null`

***

### cross2D()

```ts
function cross2D(a, b): number;
```

Defined in: [src/utilities/math2d/math2d.ts:11](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L11)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### displayVelocityFromRedshift()

```ts
function displayVelocityFromRedshift(redshift, convention): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:189](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L189)

Returns the radial velocity of a redshift, rounded to 12 significant digits for display. A velocity
that was typed in comes back with errors in the last digits, such as -500.0000000000037 for -500.

#### Parameters

##### redshift

`number`

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`number`

***

### Distinct()

```ts
function Distinct(
   value, 
   index, 
   self
): boolean;
```

Defined in: [src/utilities/array/array.ts:122](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L122)

#### Parameters

##### value

`any`

##### index

`number`

##### self

`any`\[]

#### Returns

`boolean`

***

### divide2D()

```ts
function divide2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L35)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### doesLineSegmentIntersectRect()

```ts
function doesLineSegmentIntersectRect(
   start, 
   end, 
   rect
): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:270](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L270)

Tests whether a line segment intersects an axis-aligned rectangle.

Segments fully contained in the rectangle are treated as intersections.

#### Parameters

##### start

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Segment start point.

##### end

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Segment end point.

##### rect

[`Rect2D`](#rect2d)

Rectangle to test against.

#### Returns

`boolean`

True when the segment crosses, touches, or lies inside the rectangle.

***

### doRectsIntersect()

```ts
function doRectsIntersect(a, b): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:228](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L228)

Tests whether two axis-aligned rectangles overlap or touch.

#### Parameters

##### a

[`Rect2D`](#rect2d)

First rectangle.

##### b

[`Rect2D`](#rect2d)

Second rectangle.

#### Returns

`boolean`

True when the rectangles have any shared area or boundary.

***

### doSelectionRectAndRegionPointsIntersect()

```ts
function doSelectionRectAndRegionPointsIntersect(
   selectionRect, 
   points, 
   segments
): boolean;
```

Defined in: [src/utilities/region/region.ts:446](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L446)

Tests whether a selection rectangle intersects sampled region geometry.

The test checks contained points first, then segment intersections. When no
segments are supplied, it falls back to bounding-rectangle overlap.

#### Parameters

##### selectionRect

[`Rect2D`](#rect2d)

Axis-aligned selection rectangle.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Sampled region points.

##### segments

[`LineSegment2D`](#linesegment2d)\[]

Region segments connecting sampled points.

#### Returns

`boolean`

True when the selection rectangle intersects the sampled geometry.

***

### doSelectionRectAndRulerPathsIntersect()

```ts
function doSelectionRectAndRulerPathsIntersect(
   selectionRect, 
   paths, 
   isAuxiliaryLineVisible
): boolean;
```

Defined in: [src/utilities/region/region.ts:470](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L470)

Tests whether a selection rectangle intersects ruler annotation paths.

Ruler paths are checked by point containment and segment intersection. When
the auxiliary line is visible, the implied triangle between ruler arms is also
considered selectable.

#### Parameters

##### selectionRect

[`Rect2D`](#rect2d)

Axis-aligned selection rectangle.

##### paths

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]\[]

Ruler paths represented as ordered point arrays.

##### isAuxiliaryLineVisible

`boolean`

Whether the auxiliary triangle should be tested.

#### Returns

`boolean`

True when the selection rectangle intersects the ruler geometry.

***

### dot2D()

```ts
function dot2D(a, b): number;
```

Defined in: [src/utilities/math2d/math2d.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L7)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### downloadBlob()

```ts
function downloadBlob(
   blob, 
   fileName, 
   ownerWindow?
): void;
```

Defined in: [src/utilities/export/export.ts:33](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L33)

Downloads data as a file, and frees the data after the download starts.

#### Parameters

##### blob

`Blob`

The data.

##### fileName

`string`

The name of the file, with its extension.

##### ownerWindow?

`Window` & _typeof_ `globalThis` = `window`

The window that downloads the file, such as the window of a popped out widget.

#### Returns

`void`

***

### equalIfBothFinite()

```ts
function equalIfBothFinite(a, b): boolean;
```

Defined in: [src/utilities/math/math.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L34)

#### Parameters

##### a

`number` | `undefined`

##### b

`number` | `undefined`

#### Returns

`boolean`

***

### exportScreenshot()

```ts
function exportScreenshot(
   isImageOnly?, 
   maxWidth?, 
   format?, 
   quality?
): Promise<string | false | undefined>;
```

Defined in: [src/utilities/export/export.ts:97](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L97)

Takes a screenshot of the image viewer, or of the whole app.

A screenshot of the whole app shows the docked layout, the floating widgets and the open analysis
dialogs, as the user sees them. It leaves out the other overlays, because the Save dialog is still
open when a workspace saves its thumbnail.

#### Parameters

##### isImageOnly?

`boolean` = `true`

##### maxWidth?

`number` = `512`

##### format?

`string` = `"image/jpeg"`

##### quality?

`number` = `0.85`

#### Returns

`Promise`\<`string` | `false` | `undefined`>

***

### exportTsvFile()

```ts
function exportTsvFile(
   imageName, 
   plotName, 
   content
): null;
```

Defined in: [src/utilities/export/export.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L43)

#### Parameters

##### imageName

`string`

##### plotName

`string`

##### content

`string`

#### Returns

`null`

***

### exportTxtFile()

```ts
function exportTxtFile(fileName, content): null;
```

Defined in: [src/utilities/export/export.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L56)

#### Parameters

##### fileName

`string`

##### content

`string`

#### Returns

`null`

***

### filterProcessedColumnData()

```ts
function filterProcessedColumnData(columnData, selectedIndices): ProcessedColumnData;
```

Defined in: [src/utilities/table/table.ts:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L37)

#### Parameters

##### columnData

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)

##### selectedIndices

`number`\[]

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)

***

### findDeep()

```ts
function findDeep(obj, pred): any;
```

Defined in: [src/utilities/parsing/parsing.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L132)

#### Parameters

##### obj

`any`

##### pred

(`obj`) => `boolean`

#### Returns

`any`

***

### floorToPower()

```ts
function floorToPower(val, power): number;
```

Defined in: [src/utilities/math/math.ts:104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L104)

#### Parameters

##### val

`number`

##### power

`number`

#### Returns

`number`

***

### formatCatalogPlotTick()

```ts
function formatCatalogPlotTick(
   value, 
   rangeMin, 
   rangeMax, 
   ticks?
): string;
```

Defined in: [src/utilities/catalog/catalogScatter.ts:34](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/catalogScatter.ts#L34)

#### Parameters

##### value

`number`

##### rangeMin

`number`

##### rangeMax

`number`

##### ticks?

readonly `object`\[] = `[]`

#### Returns

`string`

***

### formatIsoUtcTickLabels()

```ts
function formatIsoUtcTickLabels(isoUtcValues): string[];
```

Defined in: [src/utilities/time/time.ts:192](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L192)

Formats ISO UTC timestamps as compact, unambiguous time-series slider labels.
The labels add date, year, seconds, or fractional seconds only when needed to
distinguish the supplied timestamps.

#### Parameters

##### isoUtcValues

`string`\[]

#### Returns

`string`\[]

***

### formatMjdUtcAsIso()

```ts
function formatMjdUtcAsIso(mjd, digits?): string;
```

Defined in: [src/utilities/time/time.ts:144](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L144)

Formats an MJD in UTC as an ISO-8601 date-time string.

#### Parameters

##### mjd

`number`

##### digits?

`number` = `3`

#### Returns

`string`

***

### formatMjdUtcAsIsoInScale()

```ts
function formatMjdUtcAsIsoInScale(
   mjdUtc, 
   scale, 
   digits?
): string;
```

Defined in: [src/utilities/time/time.ts:149](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L149)

Formats a canonical MJD UTC value as an ISO-8601 date-time in the selected scale.

#### Parameters

##### mjdUtc

`number`

##### scale

[`TimeScale`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeScale.md)

##### digits?

`number` = `3`

#### Returns

`string`

***

### formattedArcsec()

```ts
function formattedArcsec(arcsec, decimals?): string | null;
```

Defined in: [src/utilities/units/units.ts:134](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L134)

#### Parameters

##### arcsec

`number`

##### decimals?

`number` = `-1`

#### Returns

`string` | `null`

***

### formattedExponential()

```ts
function formattedExponential(
   val, 
   digits, 
   unit?, 
   shouldTrim?, 
   shouldPad?
): string;
```

Defined in: [src/utilities/units/units.ts:88](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L88)

#### Parameters

##### val

`number`

##### digits

`number`

##### unit?

`string` = `""`

##### shouldTrim?

`boolean` = `true`

##### shouldPad?

`boolean` = `false`

#### Returns

`string`

***

### formattedFrequency()

```ts
function formattedFrequency(freqGHz): string | null;
```

Defined in: [src/utilities/units/units.ts:107](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L107)

#### Parameters

##### freqGHz

`number`

#### Returns

`string` | `null`

***

### formattedNotation()

```ts
function formattedNotation(value): string | null;
```

Defined in: [src/utilities/units/units.ts:81](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L81)

#### Parameters

##### value

`number`

#### Returns

`string` | `null`

***

### formattedSpectralValue()

```ts
function formattedSpectralValue(value, axisScale?): string;
```

Defined in: [src/utilities/units/units.ts:124](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L124)

Format a spectral value with 4 decimals, or in exponential notation if the axis scale is too small for 4 decimals, such as a wavelength in m.

#### Parameters

##### value

`number`

##### axisScale?

`number`

#### Returns

`string`

***

### formatTimeSeriesTickLabels()

```ts
function formatTimeSeriesTickLabels(values, settings): string[];
```

Defined in: [src/utilities/time/time.ts:582](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L582)

Formats time-series slider labels without changing their canonical MJD UTC values.

#### Parameters

##### values

readonly [`TimeLabelValue`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelValue.md)\[]

##### settings

[`TimeLabelSettings`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelSettings.md)

#### Returns

`string`\[]

***

### frequencyFromVelocity()

```ts
function frequencyFromVelocity(velocity, refFreq): number;
```

Defined in: [src/utilities/units/units.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L18)

#### Parameters

##### velocity

`number`

##### refFreq

`number`

#### Returns

`number`

***

### frequencyStringFromVelocity()

```ts
function frequencyStringFromVelocity(velocity, refFreq): string | null;
```

Defined in: [src/utilities/units/units.ts:22](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L22)

#### Parameters

##### velocity

`number`

##### refFreq

`number`

#### Returns

`string` | `null`

***

### fromRowRanges()

```ts
function fromRowRanges(ranges, rowCount): number[];
```

Defined in: [src/utilities/array/array.ts:170](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L170)

Returns the rows of runs that `toRowRanges` made, in increasing order. Rows from `rowCount` on are
left out, and so is a run that is not valid.

#### Parameters

##### ranges

`unknown`

##### rowCount

`number`

#### Returns

`number`\[]

***

### gaussian()

```ts
function gaussian(
   x, 
   amp, 
   center, 
   fwhm
): number;
```

Defined in: [src/utilities/math/math.ts:133](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L133)

#### Parameters

##### x

`number`

##### amp

`number`

##### center

`number`

##### fwhm

`number`

#### Returns

`number`

***

### getAngleInRad()

```ts
function getAngleInRad(arcsec): number;
```

Defined in: [src/utilities/units/units.ts:129](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L129)

#### Parameters

##### arcsec

`number`

#### Returns

`number`

***

### getApproximateEllipsePoints()

```ts
function getApproximateEllipsePoints(
   astTransform, 
   centerReferenceImage, 
   radA, 
   radB, 
   rotation, 
   targetVertexCount
): Point2D[];
```

Defined in: [src/utilities/wcs/wcs.ts:452](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L452)

#### Parameters

##### astTransform

`FrameSet`

##### centerReferenceImage

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### radA

`number`

##### radB

`number`

##### rotation

`number`

##### targetVertexCount

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### getApproximatePolygonPoints()

```ts
function getApproximatePolygonPoints(
   astTransform, 
   controlPoints, 
   targetVertexCount, 
   isClosed?
): Point2D[];
```

Defined in: [src/utilities/wcs/wcs.ts:472](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L472)

#### Parameters

##### astTransform

`FrameSet`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### targetVertexCount

`number`

##### isClosed?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### getAutoSelectedCatalogAxisColumn()

```ts
function getAutoSelectedCatalogAxisColumn(
   axis, 
   columnNames, 
   system
): string | undefined;
```

Defined in: [src/utilities/catalog/axisColumns.ts:180](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/axisColumns.ts#L180)

The column the axis should default to, or undefined when no name matched well enough to guess.
Demoted and unmatched columns stay selectable in the menu but are never chosen automatically.

#### Parameters

##### axis

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

##### columnNames

readonly `string`\[]

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)
\| `undefined`

#### Returns

`string` | `undefined`

***

### getCatalogAxisEligibility()

```ts
function getCatalogAxisEligibility(
   dataType, 
   units, 
   sampleData?
): CatalogAxisEligibilityResult;
```

Defined in: [src/utilities/catalog/axisColumns.ts:136](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/axisColumns.ts#L136)

#### Parameters

##### dataType

`any`

##### units

`string` | `null` | `undefined`

##### sampleData?

readonly (`string` | `number` | `null` | `undefined`)\[]

values from the column, when its data has already been fetched. Passing
nothing — or only blanks — is what makes a unitless string column `Unknown` rather than
`Ineligible`.

#### Returns

[`CatalogAxisEligibilityResult`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogAxisEligibilityResult.md)

***

### getCatalogDataTypeDisplayName()

```ts
function getCatalogDataTypeDisplayName(type): string;
```

Defined in: [src/utilities/catalog/columnTypeLabel.ts:3](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/columnTypeLabel.ts#L3)

#### Parameters

##### type

`any`

#### Returns

`string`

***

### getCatalogScatterBorder()

```ts
function getCatalogScatterBorder(xArray, yArray): CatalogScatterBorder;
```

Defined in: [src/utilities/catalog/catalogScatter.ts:21](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/catalogScatter.ts#L21)

#### Parameters

##### xArray

`ArrayLike`\<`number`>

##### yArray

`ArrayLike`\<`number`>

#### Returns

[`CatalogScatterBorder`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogScatterBorder.md)

***

### getColorForTheme()

```ts
function getColorForTheme(color): string;
```

Defined in: [src/utilities/color/color.ts:46](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/color.ts#L46)

#### Parameters

##### color

`string`

#### Returns

`string`

***

### getColorsForValues()

```ts
function getColorsForValues(colorMap): object;
```

Defined in: [src/utilities/color/color.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/color.ts#L27)

#### Parameters

##### colorMap

`string`

#### Returns

`object`

##### color

```ts
color: Uint8ClampedArray;
```

##### size

```ts
size: number;
```

***

### getColorsFromHex()

```ts
function getColorsFromHex(
   colorHex, 
   startColorHex?, 
   steps?
): object;
```

Defined in: [src/utilities/color/color.ts:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/color.ts#L37)

#### Parameters

##### colorHex

`string`

##### startColorHex?

`string` = `"#000000"`

##### steps?

`number` = `1024`

#### Returns

`object`

##### color

```ts
color: Uint8ClampedArray;
```

##### size

```ts
size: number;
```

***

### getComparisonOperatorAndValue()

```ts
function getComparisonOperatorAndValue(filterString): object;
```

Defined in: [src/utilities/parsing/parsing.ts:150](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L150)

Parses the filter string of a numeric table column. Gives no values when the filter is not valid.

#### Parameters

##### filterString

`string`

#### Returns

`object`

##### operator

```ts
operator: ComparisonOperator;
```

##### values

```ts
values: number[];
```

***

### getCoordinateDescriptorFromUnits()

```ts
function getCoordinateDescriptorFromUnits(units): 
  | CoordinateDescriptor
  | undefined;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:179](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L179)

Derives a descriptor from the column's declared units. Units are authoritative: when a column
says "hms" there is nothing left to guess.

#### Parameters

##### units

`string` | `null` | `undefined`

#### Returns

\| [`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md)
\| `undefined`

***

### getDataTypeString()

```ts
function getDataTypeString(dataType): string;
```

Defined in: [src/utilities/table/table.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L6)

#### Parameters

##### dataType

`any`

#### Returns

`string`

***

### getDefaultScalingParameter()

```ts
function getDefaultScalingParameter(scaling): number;
```

Defined in: [src/utilities/scaling/scaling.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L53)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

`number`

***

### getDefaultWcsFormats()

```ts
function getDefaultWcsFormats(wcsType, system): object;
```

Defined in: [src/utilities/wcs/wcs.ts:274](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L274)

#### Parameters

##### wcsType

`string`

##### system

[`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md) | `undefined`

#### Returns

`object`

##### x

```ts
x: NumberFormatType;
```

##### y

```ts
y: NumberFormatType;
```

***

### getDegreesPerCatalogUnit()

```ts
function getDegreesPerCatalogUnit(units): number;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:462](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L462)

How many degrees one unit of a column's declared units is worth. This is the scale the sky
transform applies on its way into AST, shared with it so the two cannot drift: a range check
that disagreed with the transform would drop valid sources.

Every unit that is a plain multiple of a degree is scaled here, whichever way the column
arrived. Doing it here rather than in [parseCoordinateValue](#parsecoordinatevalue) is what gets a numeric
column right: a Double column in `h` or `rad` never passes through the parser at all, and was
otherwise plotted as though its values were degrees.

Sexagesimal units (`hms`, `dms`) name a notation rather than a scale, so they are worth one
degree per unit here and the parser converts those values instead. Unknown units fall back to
degrees, as the transform does.

#### Parameters

##### units

`string` | `null` | `undefined`

#### Returns

`number`

***

### getDiscreteSliderTicks()

```ts
function getDiscreteSliderTicks(count, includedIndex?): object;
```

Defined in: [src/utilities/slider/slider.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/slider/slider.ts#L5)

Calculates label positions for a discrete zero-based slider.

#### Parameters

##### count

`number`

##### includedIndex?

`number`

#### Returns

`object`

##### step

```ts
step: number;
```

##### values

```ts
values: number[];
```

***

### getEstimatedPoints()

```ts
function getEstimatedPoints(xInput, yInput): object[];
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:112](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L112)

#### Parameters

##### xInput

`number`\[]

##### yInput

`number`\[]

#### Returns

`object`\[]

***

### getExportFileName()

```ts
function getExportFileName(imageName, content): string;
```

Defined in: [src/utilities/export/export.ts:18](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L18)

#### Parameters

##### imageName

`string`

##### content

`string`

#### Returns

`string`

***

### getFormattedWCSPoint()

```ts
function getFormattedWCSPoint(astTransform, pixelCoords): WCSPoint2D | null;
```

Defined in: [src/utilities/wcs/wcs.ts:293](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L293)

Converts an image coordinate to a formatted world coordinate.

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null`

null when there is no transform, when the pixel or its world coordinate is not finite, or when AST cannot
convert or format the point. For example, a pixel outside the sky of an all-sky image has no world coordinate, and a
pixel at x = 1e308 can overflow, which AST would format as "INF".

***

### getHasFilter()

```ts
function getHasFilter(controlHeader, columns): boolean;
```

Defined in: [src/utilities/table/table.ts:172](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L172)

Whether any shown column has a filter that applies to its values.

#### Parameters

##### controlHeader

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/next/api/stores/index.md#controlheader)>

The table state of each column.

##### columns

`ReadonlyMap`\<`number`, \{
`dataType?`: `any`;
}>

The data type of each column, by its data index.

#### Returns

`boolean`

***

### getHeaderNumericValue()

```ts
function getHeaderNumericValue(headerEntry): number;
```

Defined in: [src/utilities/wcs/wcs.ts:206](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L206)

#### Parameters

##### headerEntry

`any`

#### Returns

`number`

***

### getHistogramPlotData()

```ts
function getHistogramPlotData(histogram, xBounds?): HistogramPlotData | null;
```

Defined in: [src/utilities/math/histogramPlotData.ts:15](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/histogramPlotData.ts#L15)

#### Parameters

##### histogram

`any`

##### xBounds?

###### max

`number`

###### min

`number`

#### Returns

[`HistogramPlotData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/HistogramPlotData.md) | `null`

***

### getIndexByValue()

```ts
function getIndexByValue(values, targetValue): number | null;
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L27)

#### Parameters

##### values

`number`\[]

##### targetValue

`number`

#### Returns

`number` | `null`

***

### getInitIndexMap()

```ts
function getInitIndexMap(numVisibleRows): number[];
```

Defined in: [src/utilities/sorting/sorting.ts:70](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/sorting/sorting.ts#L70)

#### Parameters

##### numVisibleRows

`number`

#### Returns

`number`\[]

***

### getInterpolatedPathAtDistance()

```ts
function getInterpolatedPathAtDistance(
   origin, 
   points, 
   targetDistance
): Point2D[];
```

Defined in: [src/utilities/region/region.ts:375](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L375)

Builds a path from an origin to the first point reaching a target radial distance.

The final point is interpolated between the previous path point and the first
point whose distance from the origin is at least `targetDistance`.

#### Parameters

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Starting point of the path.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Candidate path points in traversal order.

##### targetDistance

`number`

Distance from the origin at which to stop the path.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Path points ending at the interpolated target distance when reached.

***

### getMovedSimpleShapeSide()

```ts
function getMovedSimpleShapeSide(input): SimpleShapePointEditResult | null;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:94](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L94)

Computes updated simple-shape geometry after dragging an edge or corner handle.

The drag delta is transformed into the shape's local coordinate system, then
applied to the selected side or corner before the updated center is rotated
back into image coordinates.

#### Parameters

##### input

`SimpleShapePointEditInput`

Current shape geometry, selected handle, drag delta, and text scale.

#### Returns

`SimpleShapePointEditResult` | `null`

Updated center and size, or null when the selected point is not resizable.

***

### getNextRegionOpacity()

```ts
function getNextRegionOpacity(current): RegionOpacity;
```

Defined in: [src/utilities/region/region.ts:37](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L37)

Returns the next opacity state in the region visibility cycle.

#### Parameters

##### current

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

Current region opacity state.

#### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

The next opacity state: visible, semi-transparent, or invisible.

***

### getOwnerWindow()

```ts
function getOwnerWindow(element): Window;
```

Defined in: [src/utilities/window/window.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/window/window.ts#L5)

The window that shows an element. A popped-out widget runs in the code of the main window, but its
elements belong to the popout window.

#### Parameters

##### element

`Element` | `null` | `undefined`

#### Returns

`Window`

***

### getPasteRegionOffset()

```ts
function getPasteRegionOffset(pasteOffsetUnit, zoomLevel): number;
```

Defined in: [src/utilities/region/region.ts:286](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L286)

Converts the abstract [PASTE_OFFSET](#paste_offset) constant into an image-pixel offset
appropriate for the current zoom level and user preference.

- **ScreenPixel**: returns `PASTE_OFFSET / zoomLevel` so the on-screen distance
  is always the same regardless of zoom.
- **ImagePixel**: returns `PASTE_OFFSET` so the image-space offset stays fixed.
- **Auto** with `zoomLevel < 1`: same as ScreenPixel (zoomed out, keep visible gap).
- **Auto** with `zoomLevel >= 1`: divides by `ceil(zoomLevel / 5)` so the
  offset shrinks in steps as the user zooms in; minimum returned value is 1.

#### Parameters

##### pasteOffsetUnit

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PasteOffsetUnit.md)

The unit mode chosen in user preferences.

##### zoomLevel

`number`

The current image zoom level.

#### Returns

`number`

The paste offset in image pixels.

***

### getPasteShiftDelta()

```ts
function getPasteShiftDelta(
   points, 
   regionType, 
   pasteOffset?
): Point2D;
```

Defined in: [src/utilities/region/region.ts:247](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L247)

Computes the translation delta used to offset a pasted region away from its
source position.

For line-like regions (LINE, ANNLINE, ANNVECTOR, ANNRULER) the shift is
perpendicular to the line direction: the direction vector is rotated 90
degrees clockwise and scaled so its dominant component equals `pasteOffset`.
For all other region types the shift is the fixed diagonal
`{x: pasteOffset, y: -pasteOffset}`.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Control points of the region in image pixel coordinates.

##### regionType

`RegionType`

The type of the region.

##### pasteOffset?

`number` = `PASTE_OFFSET`

Desired offset magnitude in image pixels. Defaults to [PASTE_OFFSET](#paste_offset).

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Translation delta `{x, y}` to apply to the region's control points.

***

### getPathSegments()

```ts
function getPathSegments(points, isClosed?): LineSegment2D[];
```

Defined in: [src/utilities/math2d/math2d.ts:286](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L286)

Converts a point path into adjacent line segments.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Ordered path points.

##### isClosed?

`boolean` = `false`

Whether to connect the last point back to the first.

#### Returns

[`LineSegment2D`](#linesegment2d)\[]

Adjacent segment pairs, or an empty array for fewer than two points.

***

### getPercentiles()

```ts
function getPercentiles(histogram, ranks): number[];
```

Defined in: [src/utilities/math/math.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L57)

#### Parameters

##### histogram

`$Properties`

##### ranks

`number`\[]

#### Returns

`number`\[]

***

### getPixelScale()

```ts
function getPixelScale(headerEntries, axisNumber): number | null;
```

Defined in: [src/utilities/wcs/wcs.ts:218](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L218)

#### Parameters

##### headerEntries

`$Properties`\[]

##### axisNumber

`number`

#### Returns

`number` | `null`

***

### getPixelSizes()

```ts
function getPixelSizes(frame, rounding?): object;
```

Defined in: [src/utilities/wcs/wcs.ts:248](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L248)

Calculates the pixel sizes (in arcseconds per pixel) along the rendered X and Y axes by
measuring WCS geodesic distances around the reference pixel (CRPIX).

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

The `FrameStore` providing WCS transform (`frame.wcsInfo`) and FITS headers

##### rounding?

`number`

Optional number of decimal places to round the pixel size in arcseconds.
If omitted, raw (unrounded) arcsecond values are returned.

#### Returns

`object`

An object with `{ x, y }` pixel sizes in arcseconds; `NaN` values if they cannot be determined

##### x

```ts
x: number;
```

##### y

```ts
y: number;
```

***

### getPixelValueFromWCS()

```ts
function getPixelValueFromWCS(astTransform, formattedWCSPoint): Point2D | null;
```

Defined in: [src/utilities/wcs/wcs.ts:335](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L335)

Converts a formatted world coordinate to image coordinates.

#### Parameters

##### astTransform

`FrameSet`

##### formattedWCSPoint

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md) | `null`

null when there is no transform, when AST cannot read the formatted value, or when AST cannot convert the
point. For example, a SIN projection cannot show the far side of the sky. AST then returns -Number.MAX_VALUE, which
`isFinite` does not catch.

***

### getRectCorners()

```ts
function getRectCorners(rect): Point2D[];
```

Defined in: [src/utilities/math2d/math2d.ts:251](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L251)

Returns the four corners of an axis-aligned rectangle in clockwise order.

#### Parameters

##### rect

[`Rect2D`](#rect2d)

Rectangle to convert.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Top-left, top-right, bottom-right, and bottom-left points.

***

### getRectFromPoints()

```ts
function getRectFromPoints(start, end): Rect2D;
```

Defined in: [src/utilities/math2d/math2d.ts:239](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L239)

Builds a positive-size axis-aligned rectangle from any two opposite corners.

#### Parameters

##### start

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

First corner point.

##### end

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Opposite corner point.

#### Returns

[`Rect2D`](#rect2d)

Rectangle with non-negative width and height.

***

### getReferencePixel()

```ts
function getReferencePixel(frame): Point2D;
```

Defined in: [src/utilities/wcs/wcs.ts:233](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L233)

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### getRegionCenterFromPoints()

```ts
function getRegionCenterFromPoints(points, regionType): Point2D;
```

Defined in: [src/utilities/region/region.ts:548](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L548)

Computes a region center from raw control points.

Line-like regions use the midpoint between their two endpoints. Polygonal
regions use the center of their control-point bounding box. Center-based
regions use their first control point. Invalid or incomplete inputs fall back
to the first control point when available, otherwise `{x: 0, y: 0}`.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Region control points in image pixel coordinates.

##### regionType

`RegionType`

Type of the region represented by the control points.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

The computed center point in image pixel coordinates.

***

### getRegionPixelProperties()

```ts
function getRegionPixelProperties(
   regionType, 
   controlPoints, 
   rotation
): string;
```

Defined in: [src/utilities/region/region.ts:85](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L85)

Returns a human-readable pixel-coordinate description of a region, formatted
for display in the region list or status bar.

#### Parameters

##### regionType

`RegionType`

The type of the region.

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Control points in image pixel coordinates.

##### rotation

`number`

Rotation angle in degrees.

#### Returns

`string`

A formatted string describing the region in pixel coordinates.

***

### getRegionSelectionPoints()

```ts
function getRegionSelectionPoints(region): Point2D[];
```

Defined in: [src/utilities/region/region.ts:344](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L344)

Builds representative points used for region selection hit testing.

Point regions contribute their center, line-like and polygonal regions
contribute their control points, and simple shapes contribute sampled points
around their rotated bounding box.

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

Region to sample.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Points in image pixel coordinates used by selection geometry tests.

***

### getRegionSelectionSegments()

```ts
function getRegionSelectionSegments(region, points): LineSegment2D[];
```

Defined in: [src/utilities/region/region.ts:411](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L411)

Converts region selection points into line segments for hit testing.

Compass annotations expose two segments from the shared origin, closed
polygonal/simple-shape regions close their path, and open paths remain open.

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

Region that owns the sampled points.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Selection points produced for the region.

#### Returns

[`LineSegment2D`](#linesegment2d)\[]

Line segments used to test intersection with a selection rectangle.

***

### getRegionWcsProperties()

```ts
function getRegionWcsProperties(
   regionType, 
   controlPoints, 
   rotation, 
   context
): string | undefined;
```

Defined in: [src/utilities/region/region.ts:137](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L137)

#### Parameters

##### regionType

`RegionType`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### context

[`RegionWcsContext`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionWcsContext.md)

#### Returns

`string` | `undefined`

***

### GetRequiredTiles()

```ts
function GetRequiredTiles(
   frameView, 
   imageSize, 
   tileSize
): TileCoordinate[];
```

Defined in: [src/utilities/tiling/tiling.ts:44](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L44)

#### Parameters

##### frameView

[`FrameView`](https://cartavis.org/carta-frontend/next/api/models/interfaces/FrameView.md)

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)\[]

***

### getResizedSimpleShapeFromCenter()

```ts
function getResizedSimpleShapeFromCenter(input): Point2D;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:214](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L214)

Computes simple-shape size after resizing outward from the center.

#### Parameters

##### input

`SimpleShapeCenterResizeInput`

Resize inputs including center, anchor, aspect-lock state, and text scale.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Updated shape size.

***

### getResizedSimpleShapeFromCorner()

```ts
function getResizedSimpleShapeFromCorner(input): SimpleShapePointEditResult;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:169](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L169)

Computes simple-shape geometry after resizing from a corner handle.

The opposite corner remains fixed while the dragged anchor defines the new box
extent in the shape's local coordinate system.

#### Parameters

##### input

`SimpleShapeCornerResizeInput`

Resize inputs including region type, anchors, rotation, and text scale.

#### Returns

`SimpleShapePointEditResult`

Updated center and size for the resized shape.

***

### getRestFrameSpectralTransform()

```ts
function getRestFrameSpectralTransform(
   spectralType, 
   spectralUnit, 
   redshift
): 
  | {
  scale: number;
  shift: number;
}
  | undefined;
```

Defined in: [src/utilities/cosmology/cosmology.ts:104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L104)

#### Parameters

##### spectralType

`string` | `null` | `undefined`

##### spectralUnit

`string` | `null` | `undefined`

##### redshift

`number`

#### Returns

\| \{
`scale`: `number`;
`shift`: `number`;
}
\| `undefined`

***

### getRotatedBoxPoints()

```ts
function getRotatedBoxPoints(
   center, 
   halfWidth, 
   halfHeight, 
   rotation
): Point2D[];
```

Defined in: [src/utilities/math2d/math2d.ts:327](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L327)

Returns eight sampled points around a rotated box.

The returned points include the four corners and four edge midpoints, rotated
about the supplied center.

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Box center point.

##### halfWidth

`number`

Half of the unrotated box width.

##### halfHeight

`number`

Half of the unrotated box height.

##### rotation

`number`

Rotation angle in radians.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Rotated corner and edge-midpoint coordinates.

***

### getScalingForParameterPreference()

```ts
function getScalingForParameterPreference(preferenceKey): FrameScaling | undefined;
```

Defined in: [src/utilities/scaling/scaling.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L57)

#### Parameters

##### preferenceKey

[`PreferenceKeys`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/PreferenceKeys.md)

#### Returns

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md) | `undefined`

***

### getScalingParameter()

```ts
function getScalingParameter(parameters, scaling): number;
```

Defined in: [src/utilities/scaling/scaling.ts:94](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L94)

#### Parameters

##### parameters

`Map`\<[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md), `number`>

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

`number`

***

### getScalingParameterConfig()

```ts
function getScalingParameterConfig(scaling): 
  | ScalingParameterConfig
  | undefined;
```

Defined in: [src/utilities/scaling/scaling.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L49)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

#### Returns

\| [`ScalingParameterConfig`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ScalingParameterConfig.md)
\| `undefined`

***

### getShaderFromString()

```ts
function getShaderFromString(
   gl, 
   shaderScript, 
   type
): WebGLShader | null;
```

Defined in: [src/utilities/webgl/webgl.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L6)

#### Parameters

##### gl

`WebGL2RenderingContext`

##### shaderScript

`string`

##### type

`number`

#### Returns

`WebGLShader` | `null`

***

### getShaderProgram()

```ts
function getShaderProgram(
   gl, 
   vertexShaderString, 
   pixelShaderString
): WebGLProgram | null;
```

Defined in: [src/utilities/webgl/webgl.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L25)

#### Parameters

##### gl

`WebGL2RenderingContext`

##### vertexShaderString

`string`

##### pixelShaderString

`string`

#### Returns

`WebGLProgram` | `null`

***

### getSimpleShapeAnchorName()

```ts
function getSimpleShapeAnchorName(selectedPointIndex): string;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L120)

Looks up the anchor name for a simple-shape edit point index.

#### Parameters

##### selectedPointIndex

`number`

Edit point index.

#### Returns

`string`

Anchor name, or an empty string when the point index is not recognized.

***

### getSimpleShapeAnchorPointIndex()

```ts
function getSimpleShapeAnchorPointIndex(anchor): number;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:130](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L130)

Looks up the edit point index for a simple-shape anchor.

#### Parameters

##### anchor

`string`

Anchor name such as `top`, `bottom-right`, or `rotator`.

#### Returns

`number`

Edit point index, or -1 when the anchor is not recognized.

***

### getSimpleShapeAnchorSizeScale()

```ts
function getSimpleShapeAnchorSizeScale(regionType): number;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:153](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L153)

Returns the size scale used to place handles for a simple-shape region type.

Rectangle and text annotations store box dimensions, while ellipse-like shapes
use radius-style dimensions.

#### Parameters

##### regionType

`RegionType`

Region type being edited.

#### Returns

`number`

Multiplier used when deriving handle positions from stored size.

***

### getSimpleShapePointSelectionOrder()

```ts
function getSimpleShapePointSelectionOrder(shouldIncludeRotator): number[];
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:140](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L140)

Returns the keyboard traversal order for simple-shape edit points.

#### Parameters

##### shouldIncludeRotator

`boolean`

Whether to append the rotation handle index.

#### Returns

`number`\[]

Edit point indexes in selection order.

***

### getSortedIndexMap()

```ts
function getSortedIndexMap(
   controlHeader, 
   sortingInfo, 
   sortedIndexMap, 
   hasFilter, 
   numVisibleRows, 
   sortData
): number[];
```

Defined in: [src/utilities/sorting/sorting.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/sorting/sorting.ts#L5)

#### Parameters

##### controlHeader

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/next/api/stores/index.md#controlheader)>

##### sortingInfo

###### columnName

`string` | `null`

###### sortingType

`any`

##### sortedIndexMap

`number`\[]

##### hasFilter

`boolean`

##### numVisibleRows

`number`

##### sortData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`number`\[]

***

### getSwappedDirAxisInfo()

```ts
function getSwappedDirAxisInfo(
   dirX, 
   dirY, 
   width, 
   height, 
   headerEntries, 
   wcsPrecision
): SwappedDirAxisInfo;
```

Defined in: [src/utilities/wcs/wcs.ts:136](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L136)

#### Parameters

##### dirX

`number`

##### dirY

`number`

##### width

`number`

##### height

`number`

##### headerEntries

`$Properties`\[]

##### wcsPrecision

`number`

#### Returns

[`SwappedDirAxisInfo`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/SwappedDirAxisInfo.md)

***

### GetTileCompressionQuality()

```ts
function GetTileCompressionQuality(headerUnit, preferredQuality): number;
```

Defined in: [src/utilities/tiling/tiling.ts:40](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L40)

The compression quality to request tiles with. Velocities need more precision than the preference gives.

#### Parameters

##### headerUnit

`string` | `undefined`

##### preferredQuality

`number`

#### Returns

`number`

***

### getTimeLabelFormatName()

```ts
function getTimeLabelFormatName(settings): string;
```

Defined in: [src/utilities/time/time.ts:587](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L587)

Returns a human-readable name for the configured time label format.

#### Parameters

##### settings

[`TimeLabelSettings`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelSettings.md)

#### Returns

`string`

***

### getTimeSeriesTickLabelResult()

```ts
function getTimeSeriesTickLabelResult(values, settings): TimeLabelResult;
```

Defined in: [src/utilities/time/time.ts:551](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L551)

Formats time-series slider labels and reports collisions without changing canonical MJD UTC values.

#### Parameters

##### values

readonly [`TimeLabelValue`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelValue.md)\[]

##### settings

[`TimeLabelSettings`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelSettings.md)

#### Returns

[`TimeLabelResult`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/TimeLabelResult.md)

***

### getTimestamp()

```ts
function getTimestamp(format?): any;
```

Defined in: [src/utilities/export/export.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L7)

#### Parameters

##### format?

`string` = `"YYYY-MM-DD-HH-mm-ss"`

#### Returns

`any`

***

### getTransformedChannel()

```ts
function getTransformedChannel(
   srcTransform, 
   destTransform, 
   matchingType, 
   srcChannel
): any;
```

Defined in: [src/utilities/wcs/wcs.ts:352](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L352)

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

##### srcChannel

`number`

#### Returns

`any`

***

### getTransformedChannelList()

```ts
function getTransformedChannelList(
   srcTransform, 
   destTransform, 
   matchingType, 
   firstChannel, 
   lastChannel
): number[];
```

Defined in: [src/utilities/wcs/wcs.ts:391](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L391)

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SpectralType.md)

##### firstChannel

`number`

##### lastChannel

`number`

#### Returns

`number`\[]

***

### getTransformedRegionProperties()

```ts
function getTransformedRegionProperties(region, spatialTransformAST): object;
```

Defined in: [src/utilities/region/region.ts:194](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L194)

Transforms a region's control points and rotation from one coordinate frame to
another using the supplied AST spatial mapping.

For box-like regions (rectangle, ellipse, compass, and their annotation
equivalents) the center is reprojected and the size is rescaled by the local
Jacobian; for all other region types every control point is reprojected
individually.

#### Parameters

##### region

[`RegionTransformSource`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/RegionTransformSource.md)

Source region geometry expressed in the origin frame.

##### spatialTransformAST

`Mapping`

AST mapping from the origin frame to the target frame.

#### Returns

`object`

Transformed control points and rotation angle in the target frame.

##### controlPoints

```ts
controlPoints: Point2D[];
```

##### rotation

```ts
rotation: number;
```

***

### getUnformattedWCSPoint()

```ts
function getUnformattedWCSPoint(astTransform, pixelCoords): any;
```

Defined in: [src/utilities/wcs/wcs.ts:307](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L307)

Converts an image coordinate to a world coordinate in radians. Returns null when the point has no world coordinate.

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`any`

***

### getUnixTimestamp()

```ts
function getUnixTimestamp(): number;
```

Defined in: [src/utilities/export/export.ts:11](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/export/export.ts#L11)

#### Returns

`number`

***

### getValueFromArcsecString()

```ts
function getValueFromArcsecString(formattedString): number | null;
```

Defined in: [src/utilities/units/units.ts:165](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L165)

#### Parameters

##### formattedString

`string`

#### Returns

`number` | `null`

***

### getVariablePrecision()

```ts
function getVariablePrecision(value): number;
```

Defined in: [src/utilities/units/units.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L53)

#### Parameters

##### value

`number`

#### Returns

`number`

***

### hanningSmoothing()

```ts
function hanningSmoothing(data): number[];
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:7](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L7)

#### Parameters

##### data

`number`\[]

#### Returns

`number`\[]

***

### hasCoordinateValuesToInspect()

```ts
function hasCoordinateValuesToInspect(values, sampleSize?): boolean;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:257](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L257)

Whether a sample holds anything a descriptor could be derived from.

A column whose loaded rows are all blank has not been ruled out as a coordinate -- it has not
been read yet, which is a different answer for the caller than "these values were read and are
not coordinates". Only the rows the sniffer would actually reach are considered, so this agrees
with [sniffCoordinateDescriptor](#sniffcoordinatedescriptor) about what counts as having been looked at.

#### Parameters

##### values

readonly (`string` | `number` | `null` | `undefined`)\[] | `undefined`

##### sampleSize?

`number` = `COORDINATE_SNIFF_SAMPLE_SIZE`

#### Returns

`boolean`

***

### hashCatalogContent()

```ts
function hashCatalogContent(catalogHeader, catalogData): string;
```

Defined in: [src/utilities/catalog/contentHash.ts:64](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/contentHash.ts#L64)

A short digest of everything a catalog holds: the names of its columns, and every value in each
of them.

An online catalog is not stored in a workspace, it is queried again, so what comes back can
differ from what was saved even when it has just as many rows. Comparing digests tells those
apart. It is a fingerprint for that comparison only: not a checksum against corruption, and not
meant to match anything computed outside CARTA.

#### Parameters

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`string`

***

### hashCatalogRows()

```ts
function hashCatalogRows(
   catalogHeader, 
   catalogData, 
   columnNames, 
   rowCount
): string | undefined;
```

Defined in: [src/utilities/catalog/contentHash.ts:102](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/contentHash.ts#L102)

A short digest of the first rows of some columns of a catalog. A workspace saves it with a row
selection, so that a restore can tell whether the rows up to the last selected row are still the
same rows.

#### Parameters

##### catalogHeader

`CatalogHeader`\[]

##### catalogData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ProcessedColumnData.md)>

##### columnNames

`string`\[]

the columns to take, by name.

##### rowCount

`number`

the number of rows to take, from the first row.

#### Returns

`string` | `undefined`

the digest, or undefined when a column is missing or holds fewer rows.

***

### hasPointMoved()

```ts
function hasPointMoved(
   newPoint, 
   point, 
   limit?
): boolean;
```

Defined in: [src/utilities/math/math.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L30)

Whether a finite point is away from another point along any of the axes.

#### Parameters

##### newPoint

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### limit?

`number` = `1.0e-6`

#### Returns

`boolean`

***

### histogram()

```ts
function histogram(data, binN): object;
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:55](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L55)

Compute the histogram of a set of data.

#### Parameters

##### data

`number`\[]

Input data.

##### binN

`number`

Defines the number of equal-width bins in the given range.

#### Returns

`object`

The values of the histogram and the bin edges.

##### binEdges

```ts
binEdges: number[];
```

##### hist

```ts
hist: number[];
```

***

### histogramGaussianFit()

```ts
function histogramGaussianFit(y, bins): object;
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:86](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L86)

#### Parameters

##### y

`number`\[]

##### bins

`number`

#### Returns

`object`

##### center

```ts
center: any = intensitySmoothedMean;
```

##### stddev

```ts
stddev: number = intensitySmoothedStddev;
```

***

### initWebGL()

```ts
function initWebGL(): WebGLRenderingContext | null;
```

Defined in: [src/utilities/webgl/webgl.ts:116](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L116)

#### Returns

`WebGLRenderingContext` | `null`

***

### initWebGL2()

```ts
function initWebGL2(): WebGL2RenderingContext | null;
```

Defined in: [src/utilities/webgl/webgl.ts:126](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L126)

#### Returns

`WebGL2RenderingContext` | `null`

***

### isAstBad()

```ts
function isAstBad(value): boolean;
```

Defined in: [src/utilities/wcs/wcs.ts:436](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L436)

Whether a value is not a finite number, or is AST's bad value. A null value, which a scripting client sends for NaN, is bad too.

#### Parameters

##### value

`number`

#### Returns

`boolean`

***

### isAstBadPoint()

```ts
function isAstBadPoint(point): boolean;
```

Defined in: [src/utilities/wcs/wcs.ts:440](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L440)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`boolean`

***

### isAstBadWCSPoint()

```ts
function isAstBadWCSPoint(point): boolean;
```

Defined in: [src/utilities/wcs/wcs.ts:448](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L448)

Whether a formatted world coordinate is missing, or is AST's text for a point it cannot convert, such as a pixel
outside the sky. AST gives an empty string when it cannot format a value.

#### Parameters

##### point

[`WCSPoint2D`](https://cartavis.org/carta-frontend/next/api/models/classes/WCSPoint2D.md) | `null` | `undefined`

#### Returns

`boolean`

***

### isAutoColor()

```ts
function isAutoColor(color): boolean;
```

Defined in: [src/utilities/color/color.ts:42](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/color/color.ts#L42)

#### Parameters

##### color

`string`

#### Returns

`boolean`

***

### isCatalogLatitudeAxis()

```ts
function isCatalogLatitudeAxis(axis): boolean;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:423](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L423)

Pixel axes are unbounded, and longitudes need no help: see [rejectOutOfRangeLatitude](#rejectoutofrangelatitude).

#### Parameters

##### axis

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

#### Returns

`boolean`

***

### isCatalogNumericDataType()

```ts
function isCatalogNumericDataType(dataType): boolean;
```

Defined in: [src/utilities/catalog/axisColumns.ts:127](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/axisColumns.ts#L127)

#### Parameters

##### dataType

`any`

#### Returns

`boolean`

***

### isExcludedCoordinateName()

```ts
function isExcludedCoordinateName(name): boolean;
```

Defined in: [src/utilities/catalog/axisColumns.ts:198](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/axisColumns.ts#L198)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### isPointInPolygon()

```ts
function isPointInPolygon(point, polygon): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:302](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L302)

Tests whether a point is inside a polygon using an even-odd ray cast.

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Point to test.

##### polygon

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Polygon vertices in path order.

#### Returns

`boolean`

True when the point is inside the polygon.

***

### isPointInRect()

```ts
function isPointInRect(point, rect): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:217](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L217)

Tests whether a point lies inside or on the boundary of an axis-aligned rect.

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Point to test.

##### rect

[`Rect2D`](#rect2d)

Axis-aligned rectangle.

#### Returns

`boolean`

True when the point is inside the rectangle bounds.

***

### isRectangleRegionType()

```ts
function isRectangleRegionType(regionType): boolean;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:263](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L263)

Checks whether a region type is a rectangle or rectangle annotation.

#### Parameters

##### regionType

`RegionType`

Region type to inspect.

#### Returns

`boolean`

True for rectangle region types.

***

### isRestFrameSpectralType()

```ts
function isRestFrameSpectralType(spectralType): boolean;
```

Defined in: [src/utilities/cosmology/cosmology.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L10)

#### Parameters

##### spectralType

`string` | `null` | `undefined`

#### Returns

`boolean`

***

### isScriptingMap()

```ts
function isScriptingMap(value): value is Record<string, unknown>;
```

Defined in: [src/utilities/scripting/returnPath.ts:52](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L52)

#### Parameters

##### value

`unknown`

#### Returns

`value is Record<string, unknown>`

***

### isStringColumnType()

```ts
function isStringColumnType(dataType): boolean;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:482](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L482)

#### Parameters

##### dataType

`any`

#### Returns

`boolean`

***

### isSupportedFrameScaling()

```ts
function isSupportedFrameScaling(value): value is FrameScaling;
```

Defined in: [src/utilities/scaling/scaling.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L27)

#### Parameters

##### value

`unknown`

#### Returns

`value is FrameScaling`

***

### isTextRegionType()

```ts
function isTextRegionType(regionType): boolean;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:273](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L273)

Checks whether a region type is a text annotation.

#### Parameters

##### regionType

`RegionType`

Region type to inspect.

#### Returns

`boolean`

True for text annotation regions.

***

### isUniformlySpaced()

```ts
function isUniformlySpaced(values, relativeTolerance?): boolean;
```

Defined in: [src/utilities/math/math.ts:142](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L142)

#### Parameters

##### values

`ArrayLike`\<`number`>

##### relativeTolerance?

`number` = `1e-6`

#### Returns

`boolean`

***

### isValidIanaTimeZone()

```ts
function isValidIanaTimeZone(timeZone): boolean;
```

Defined in: [src/utilities/time/time.ts:259](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L259)

#### Parameters

##### timeZone

`string` | `null` | `undefined`

#### Returns

`boolean`

***

### isValidRedshift()

```ts
function isValidRedshift(redshift): boolean;
```

Defined in: [src/utilities/cosmology/cosmology.ts:26](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L26)

Return whether a redshift is physically valid for frequency conversion.

#### Parameters

##### redshift

`number`

#### Returns

`boolean`

***

### isValidVelocity()

```ts
function isValidVelocity(velocityKms, convention): boolean;
```

Defined in: [src/utilities/cosmology/cosmology.ts:35](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L35)

Return whether a velocity is valid for the selected velocity convention.
The bounds are convention-specific because radio and optical velocities are
spectroscopic conventions, while relativistic velocity is bounded by c.

#### Parameters

##### velocityKms

`number`

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`boolean`

***

### isWCSStringFormatValid()

```ts
function isWCSStringFormatValid(wcsString, format): boolean;
```

Defined in: [src/utilities/wcs/wcs.ts:191](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L191)

#### Parameters

##### wcsString

`string` | `null`

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/NumberFormatType.md)
\| `undefined`

#### Returns

`boolean`

***

### LayerToMip()

```ts
function LayerToMip(
   layer, 
   imageSize, 
   tileSize
): number;
```

Defined in: [src/utilities/tiling/tiling.ts:31](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L31)

#### Parameters

##### layer

`number`

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### length2D()

```ts
function length2D(a): number;
```

Defined in: [src/utilities/math2d/math2d.ts:48](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L48)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### lineSegmentsIntersect()

```ts
function lineSegmentsIntersect(
   a, 
   b, 
   c, 
   d
): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:197](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L197)

Tests whether two line segments intersect, including endpoint touches and
collinear overlaps.

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

First endpoint of the first segment.

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Second endpoint of the first segment.

##### c

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

First endpoint of the second segment.

##### d

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Second endpoint of the second segment.

#### Returns

`boolean`

True when the two finite segments intersect.

***

### loadImageTexture()

```ts
function loadImageTexture(
   gl, 
   url, 
   texIndex
): Promise<WebGLTexture>;
```

Defined in: [src/utilities/webgl/webgl.ts:63](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/webgl/webgl.ts#L63)

#### Parameters

##### gl

`WebGL2RenderingContext`

##### url

`string`

##### texIndex

`number`

#### Returns

`Promise`\<`WebGLTexture`>

***

### lorentzian()

```ts
function lorentzian(
   x, 
   amp, 
   center, 
   fwhm
): number;
```

Defined in: [src/utilities/math/math.ts:138](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L138)

#### Parameters

##### x

`number`

##### amp

`number`

##### center

`number`

##### fwhm

`number`

#### Returns

`number`

***

### magDir2D()

```ts
function magDir2D(a): object;
```

Defined in: [src/utilities/math2d/math2d.ts:57](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L57)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`object`

##### dir

```ts
dir: object;
```

###### dir.x

```ts
x: number;
```

###### dir.y

```ts
y: number;
```

##### mag

```ts
mag: number = size;
```

***

### mapTimeSysToAstScale()

```ts
function mapTimeSysToAstScale(timesys): AstTimeScale | null;
```

Defined in: [src/utilities/time/time.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L43)

Maps a FITS TIMESYS header value to an AST TimeScale attribute value.
Defaults to UTC when the header is absent. Returns null for unrecognized
time scales, in which case the observation time should be considered invalid.

#### Parameters

##### timesys

`string` | `undefined`

#### Returns

`AstTimeScale` | `null`

***

### mapToObject()

```ts
function mapToObject<K, T>(map): object;
```

Defined in: [src/utilities/parsing/parsing.ts:122](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L122)

#### Type Parameters

##### K

`K`

##### T

`T`

#### Parameters

##### map

`Map`\<`K`, `T`>

#### Returns

`object`

***

### markAsScriptingMap()

```ts
function markAsScriptingMap<T>(value): T;
```

Defined in: [src/utilities/scripting/returnPath.ts:47](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L47)

#### Type Parameters

##### T

`T` _extends_ `object`

#### Parameters

##### value

`T`

#### Returns

`T`

***

### midpoint2D()

```ts
function midpoint2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:23](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L23)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### minMax2D()

```ts
function minMax2D(points): object;
```

Defined in: [src/utilities/math2d/math2d.ts:88](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L88)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`object`

##### maxPoint

```ts
maxPoint: Point2D;
```

##### minPoint

```ts
minPoint: Point2D;
```

***

### minMaxArray()

```ts
function minMaxArray(data): object;
```

Defined in: [src/utilities/math/math.ts:108](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L108)

#### Parameters

##### data

`ArrayLike`\<`number`>

#### Returns

`object`

##### maxVal

```ts
maxVal: number;
```

##### minVal

```ts
minVal: number;
```

***

### minMaxPointArrayX()

```ts
function minMaxPointArrayX(points): object;
```

Defined in: [src/utilities/math2d/math2d.ts:104](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L104)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`object`

##### maxVal

```ts
maxVal: number;
```

##### minVal

```ts
minVal: number;
```

***

### minMaxPointArrayY()

```ts
function minMaxPointArrayY(points): object;
```

Defined in: [src/utilities/math2d/math2d.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L118)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`object`

##### maxVal

```ts
maxVal: number;
```

##### minVal

```ts
minVal: number;
```

***

### minMaxPointArrayZ()

```ts
function minMaxPointArrayZ(points): object;
```

Defined in: [src/utilities/math2d/math2d.ts:132](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L132)

#### Parameters

##### points

`Point3D`\[]

#### Returns

`object`

##### maxVal

```ts
maxVal: number;
```

##### minVal

```ts
minVal: number;
```

***

### MipToLayer()

```ts
function MipToLayer(
   mip, 
   imageSize, 
   tileSize
): number;
```

Defined in: [src/utilities/tiling/tiling.ts:22](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L22)

#### Parameters

##### mip

`number`

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### multiply2D()

```ts
function multiply2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:31](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L31)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### normal2D()

```ts
function normal2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L39)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### normalising()

```ts
function normalising(a, b): number;
```

Defined in: [src/utilities/math/math.ts:53](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L53)

#### Parameters

##### a

`number`

##### b

`number`

#### Returns

`number`

***

### normalize2D()

```ts
function normalize2D(a): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:52](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L52)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### normalizeCatalogUnits()

```ts
function normalizeCatalogUnits(units): string | undefined;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:444](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L444)

#### Parameters

##### units

`string` | `null` | `undefined`

#### Returns

`string` | `undefined`

***

### normalizeDateObsString()

```ts
function normalizeDateObsString(dateObs): string;
```

Defined in: [src/utilities/time/time.ts:78](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L78)

Normalizes a FITS DATE-OBS string to the ISO-8601 form understood by AST.
Handles the legacy 'DD/MM/YY' format (which by FITS convention refers to
years 1900-1999); other strings are returned trimmed and unmodified.

#### Parameters

##### dateObs

`string`

#### Returns

`string`

***

### numericFiltering()

```ts
function numericFiltering(
   columnData, 
   dataIndexes, 
   filterString
): number[];
```

Defined in: [src/utilities/table/table.ts:67](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L67)

#### Parameters

##### columnData

`number`\[]

##### dataIndexes

`number`\[]

##### filterString

`string`

#### Returns

`number`\[]

***

### observedFrequencyFactorFromRedshift()

```ts
function observedFrequencyFactorFromRedshift(redshift): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:206](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L206)

Return the frequency factor for converting a rest frequency to an observed frequency.
The factor is 1 / (1 + z).

#### Parameters

##### redshift

`number`

#### Returns

`number`

***

### observedFrequencyFactorFromVelocity()

```ts
function observedFrequencyFactorFromVelocity(velocityKms, convention): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:212](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L212)

Convert a radial velocity to the rest-frequency-to-observed-frequency factor.

#### Parameters

##### velocityKms

`number`

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`number`

***

### offsetPointsToAvoidCollision()

```ts
function offsetPointsToAvoidCollision(
   points, 
   regionType, 
   regions, 
   shouldApplyInitialOffset, 
   pasteOffset?
): Point2D[];
```

Defined in: [src/utilities/region/region.ts:317](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L317)

Shifts a region's control points until its center no longer overlaps any
existing region, using repeated applications of [getPasteShiftDelta](#getpasteshiftdelta).

An initial shift is applied when `shouldApplyInitialOffset` is `true`, i.e.
the region is being pasted onto the same file it was copied from. After that,
the loop continues shifting until the center is collision-free or the number
of attempts exceeds the count of existing regions.

Collision is defined as a Chebyshev distance smaller than `pasteOffset / 2`
from any valid, non-cursor region center.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Original control points of the region to be pasted.

##### regionType

`RegionType`

The type of the region.

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)\[]

All regions currently present on the target frame.

##### shouldApplyInitialOffset

`boolean`

Whether to apply one shift before collision checking.

##### pasteOffset?

`number` = `PASTE_OFFSET`

Collision radius and shift magnitude in image pixels. Defaults to [PASTE_OFFSET](#paste_offset).

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

A new set of control points that does not collide with any existing region, or the best position found within the attempt limit.

***

### parseBoolean()

```ts
function parseBoolean(value, isDefault): boolean;
```

Defined in: [src/utilities/parsing/parsing.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L10)

#### Parameters

##### value

`string`

##### isDefault

`boolean`

#### Returns

`boolean`

***

### parseCoordinateValue()

```ts
function parseCoordinateValue(value, descriptor): number;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:401](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L401)

Reads one value in the units its column declares, which is what the sky transform expects: it
applies [getDegreesPerCatalogUnit](#getdegreespercatalogunit) on the way into AST, so scaling here as well would
apply that scale twice.

Decimal columns return values in their declared units. A value carrying its own h/d marker is
converted from that explicit unit back to the declared unit, so the transform still applies
exactly one scale. Sexagesimal columns are the exception, and have to be: `hms` and `dms` name a
notation, not a scale that could be multiplied, so those values are converted to degrees here --
getDegreesPerCatalogUnit reports 1 degree per unit for them.

Pure: everything needed to read the value is in the descriptor, so this never re-reads units or
inspects the column name.

#### Parameters

##### value

`string` | `number` | `null` | `undefined`

##### descriptor

[`ResolvedCoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ResolvedCoordinateDescriptor.md)

#### Returns

`number`

***

### parseIsoInScaleToMjdUtc()

```ts
function parseIsoInScaleToMjdUtc(iso, scale): number;
```

Defined in: [src/utilities/time/time.ts:120](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L120)

Parses a complete ISO-8601 date-time in the selected scale and returns the corresponding MJD in UTC.

#### Parameters

##### iso

`string`

##### scale

[`TimeScale`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/TimeScale.md)

#### Returns

`number`

***

### parseIsoUtcToMjdUtc()

```ts
function parseIsoUtcToMjdUtc(isoUtc): number;
```

Defined in: [src/utilities/time/time.ts:105](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L105)

Parses a complete ISO-8601 UTC date-time and returns the corresponding MJD in UTC.

#### Parameters

##### isoUtc

`string`

#### Returns

`number`

***

### parseNumber()

```ts
function parseNumber(val, initVal): number | undefined;
```

Defined in: [src/utilities/parsing/parsing.ts:20](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L20)

#### Parameters

##### val

`number` | `undefined`

##### initVal

`number` | `undefined`

#### Returns

`number` | `undefined`

***

### parseObsDateToMjdUtc()

```ts
function parseObsDateToMjdUtc(dateObs, timesys?): number;
```

Defined in: [src/utilities/time/time.ts:92](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/time/time.ts#L92)

Parses a FITS DATE-OBS string expressed in the given TIMESYS scale and
returns the corresponding MJD in UTC. Returns NaN when the date string or
time scale cannot be interpreted.

#### Parameters

##### dateObs

`string`

##### timesys?

`string`

#### Returns

`number`

***

### parseReturnPath()

```ts
function parseReturnPath(value): ReturnPath;
```

Defined in: [src/utilities/scripting/returnPath.ts:56](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L56)

#### Parameters

##### value

`string`

#### Returns

[`ReturnPath`](#returnpath)

***

### parseSnippetArgValue()

```ts
function parseSnippetArgValue(value): any;
```

Defined in: [src/utilities/parsing/parsing.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L39)

#### Parameters

##### value

`string`

#### Returns

`any`

***

### parseSnippetParameters()

```ts
function parseSnippetParameters(searchParams): 
  | {
  name: string;
  parameters: {
   [key: string]: any;
  };
}
  | undefined;
```

Defined in: [src/utilities/parsing/parsing.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L77)

#### Parameters

##### searchParams

`URLSearchParams`

#### Returns

\| \{
`name`: `string`;
`parameters`: \{
\[`key`: `string`]: `any`;
};
}
\| `undefined`

***

### parseStructuredPath()

```ts
function parseStructuredPath(path): object;
```

Defined in: [src/utilities/scripting/returnPath.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L27)

Splits the optional marker off a path of a list or dict return path. A missing optional path gives
null instead of an error. A plain string return path does not use the marker.

#### Parameters

##### path

`string`

#### Returns

`object`

##### isOptional

```ts
isOptional: boolean;
```

##### path

```ts
path: string;
```

***

### perpVector2D()

```ts
function perpVector2D(dir): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:44](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L44)

#### Parameters

##### dir

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### pixelToFluxDensityUnit()

```ts
function pixelToFluxDensityUnit(pixelUnit): string;
```

Defined in: [src/utilities/units/units.ts:189](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L189)

#### Parameters

##### pixelUnit

`string`

#### Returns

`string`

***

### pointDistance()

```ts
function pointDistance(p1, p2): number;
```

Defined in: [src/utilities/math2d/math2d.ts:385](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L385)

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### pointDistanceSquared()

```ts
function pointDistanceSquared(p1, p2): number;
```

Defined in: [src/utilities/math2d/math2d.ts:390](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L390)

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`number`

***

### polarizationAngle()

```ts
function polarizationAngle(q, u): number;
```

Defined in: [src/utilities/math/math.ts:48](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L48)

#### Parameters

##### q

`number`

##### u

`number`

#### Returns

`number`

***

### polarizedIntensity()

```ts
function polarizedIntensity(q, u): number;
```

Defined in: [src/utilities/math/math.ts:43](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L43)

#### Parameters

##### q

`number`

##### u

`number`

#### Returns

`number`

***

### polygonPerimeter()

```ts
function polygonPerimeter(points, isClosed?): number;
```

Defined in: [src/utilities/math2d/math2d.ts:410](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L410)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### isClosed?

`boolean` = `true`

#### Returns

`number`

***

### processCatalogTable()

```ts
function processCatalogTable(columns): object;
```

Defined in: [src/utilities/catalog/catalogTable.ts:25](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/catalogTable.ts#L25)

Converts columns to the headers and data that the catalog stores use.

#### Parameters

##### columns

[`CatalogTableColumn`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CatalogTableColumn.md)\[]

#### Returns

`object`

##### dataMap

```ts
dataMap: Map<number, ProcessedColumnData>;
```

##### headers

```ts
headers: CatalogHeader[];
```

***

### profilePreprocessing()

```ts
function profilePreprocessing(data): number[];
```

Defined in: [src/utilities/fitting_heuristics/fitting_heuristics.ts:41](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/fitting_heuristics/fitting_heuristics.ts#L41)

#### Parameters

##### data

`number`\[]

#### Returns

`number`\[]

***

### rankCatalogAxisColumns()

```ts
function rankCatalogAxisColumns(
   axis, 
   columnNames, 
   system
): string[];
```

Defined in: [src/utilities/catalog/axisColumns.ts:172](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/axisColumns.ts#L172)

Orders columns by how likely the user meant each one for this axis. Names live here and only
here: this is the layer that guesses intent, and it never decides whether a column is usable.

Columns with no name evidence keep their original order at the end of the list, so the axis menu
can render the whole array while auto-select takes the head.

#### Parameters

##### axis

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

##### columnNames

readonly `string`\[]

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)
\| `undefined`

#### Returns

`string`\[]

***

### recognizeCoordinateString()

```ts
function recognizeCoordinateString(value, expectedKind?): RecognizedCoordinate | undefined;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:82](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L82)

Recognizes the shape of a single coordinate string. This is the only place that knows the
accepted grammar; both [sniffCoordinateDescriptor](#sniffcoordinatedescriptor) and [parseCoordinateValue](#parsecoordinatevalue) go
through it so that a format we can parse is never a format we fail to recognize, and vice versa.

#### Parameters

##### value

`string` | `number` | `null` | `undefined`

##### expectedKind?

[`CoordinateFormatKind`](#coordinateformatkind)

what the column's units say the values are. Supplying `sexagesimal` is what
unlocks the separator-free compact form, which is otherwise indistinguishable from a decimal
value: "205405.689" is 20h54m05.689s or 205405.689 degrees, and only the metadata can say which.

#### Returns

`RecognizedCoordinate` | `undefined`

***

### redshiftFromRelativisticVelocity()

```ts
function redshiftFromRelativisticVelocity(velocityKms): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:166](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L166)

Convert a relativistic radial velocity in km/s to redshift.

#### Parameters

##### velocityKms

`number`

#### Returns

`number`

***

### redshiftFromRestFrameShift()

```ts
function redshiftFromRestFrameShift(
   value, 
   mode, 
   convention
): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L77)

#### Parameters

##### value

`number`

##### mode

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`number`

***

### redshiftFromVelocity()

```ts
function redshiftFromVelocity(velocityKms, convention): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:60](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L60)

Convert a radial velocity in km/s to redshift using an explicit velocity convention.
Positive values indicate recession and negative values indicate approach.

Radio velocity is a spectroscopic convention rather than a physical velocity;
its domain only requires the velocity to stay below c so that the corresponding
redshift is greater than -1. It therefore has no symmetric lower bound at -c.

#### Parameters

##### velocityKms

`number`

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`number`

***

### rejectOutOfRangeLatitude()

```ts
function rejectOutOfRangeLatitude(degrees): number;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:440](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L440)

Drops a latitude that lies beyond a pole.

Longitude needs no equivalent: AST's sky-to-pixel transform is trigonometric and so already
periodic in 360 degrees, and 375 lands on exactly the same pixel as 15. Latitude gets no such
treatment. Past the near pole the projection keeps evaluating and returns a finite but wrong
pixel, and on the far hemisphere it returns AST__BAD, which reaches the render path as
-Infinity and drags the whole catalog's bounding box with it -- `minMaxArray` skips NaN but not
infinities. NaN is the state that pipeline already handles, so a row beyond the pole is dropped
exactly as an unparseable one is.

The bound is exclusive: a source at either pole is a real position AST transforms correctly.

#### Parameters

##### degrees

`number`

#### Returns

`number`

***

### relativisticVelocityFromRedshift()

```ts
function relativisticVelocityFromRedshift(redshift): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:176](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L176)

Convert redshift to a relativistic radial velocity in km/s.

#### Parameters

##### redshift

`number`

#### Returns

`number`

***

### requestElementFrame()

```ts
function requestElementFrame(element, callback): number;
```

Defined in: [src/utilities/window/window.ts:13](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/window/window.ts#L13)

Requests an animation frame from the window that shows an element. The browser gives a hidden window
no frames, so a popped-out widget must not wait for one from the main window.

#### Parameters

##### element

`Element` | `null` | `undefined`

##### callback

`FrameRequestCallback`

#### Returns

`number`

***

### resolveDescriptorForAxis()

```ts
function resolveDescriptorForAxis(descriptor, axis): ResolvedCoordinateDescriptor;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:380](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L380)

Narrows an ambiguous descriptor using the axis the column has been bound to. This is the single
point where intent is allowed to influence interpretation, and it happens after the user (or
auto-select) has chosen where the column goes.

#### Parameters

##### descriptor

[`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md)

##### axis

[`CatalogOverlay`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogOverlay.md)

#### Returns

[`ResolvedCoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ResolvedCoordinateDescriptor.md)

***

### restFrameShiftValidationMessage()

```ts
function restFrameShiftValidationMessage(mode, convention): string;
```

Defined in: [src/utilities/cosmology/cosmology.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L87)

#### Parameters

##### mode

[`RestFrameShiftMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RestFrameShiftMode.md)

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`string`

***

### restFrequencyFactorFromRedshift()

```ts
function restFrequencyFactorFromRedshift(redshift): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:198](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L198)

Return the frequency factor for converting an observed frequency to a rest frequency.
The factor is 1 + z.

#### Parameters

##### redshift

`number`

#### Returns

`number`

***

### rotate2D()

```ts
function rotate2D(point, theta): object;
```

Defined in: [src/utilities/math2d/math2d.ts:70](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L70)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### theta

`number`

#### Returns

`object`

##### x

```ts
x: number;
```

##### y

```ts
y: number;
```

***

### rotateAboutPoint2D()

```ts
function rotateAboutPoint2D(
   point, 
   origin, 
   theta
): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:76](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L76)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### round2D()

```ts
function round2D(a): object;
```

Defined in: [src/utilities/math2d/math2d.ts:428](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L428)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

`object`

##### x

```ts
x: number;
```

##### y

```ts
y: number;
```

***

### roundToPower()

```ts
function roundToPower(val, power): number;
```

Defined in: [src/utilities/math/math.ts:96](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L96)

#### Parameters

##### val

`number`

##### power

`number`

#### Returns

`number`

***

### sanitizeScalingParameter()

```ts
function sanitizeScalingParameter(
   scaling, 
   value, 
   fallback?
): number;
```

Defined in: [src/utilities/scaling/scaling.ts:121](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L121)

#### Parameters

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### value

`number`

##### fallback?

`number` = `...`

#### Returns

`number`

***

### scale2D()

```ts
function scale2D(a, s): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:27](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L27)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### s

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### scaleAboutPoint2D()

```ts
function scaleAboutPoint2D(
   point, 
   origin, 
   scale
): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:80](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L80)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### scale

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### scaleAndRotateAboutPoint2D()

```ts
function scaleAndRotateAboutPoint2D(
   point, 
   origin, 
   scale, 
   theta
): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:84](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L84)

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### scale

`number`

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### scaleValue()

```ts
function scaleValue(
   x, 
   scaling, 
   alpha?, 
   gamma?, 
   bias?, 
   contrast?, 
   shouldUseSmoothedBiasContrast?
): number;
```

Defined in: [src/utilities/scaling/scaling.ts:182](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L182)

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### alpha?

`number` = `1000`

##### gamma?

`number` = `1.5`

##### bias?

`number` = `0`

##### contrast?

`number` = `1`

##### shouldUseSmoothedBiasContrast?

`boolean` = `true`

#### Returns

`number`

***

### scaleValueInverse()

```ts
function scaleValueInverse(
   x, 
   scaling, 
   alpha?, 
   gamma?, 
   bias?, 
   contrast?, 
   shouldUseSmoothedBiasContrast?
): number;
```

Defined in: [src/utilities/scaling/scaling.ts:225](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L225)

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md)

##### alpha?

`number` = `1000`

##### gamma?

`number` = `1.5`

##### bias?

`number` = `0`

##### contrast?

`number` = `1`

##### shouldUseSmoothedBiasContrast?

`boolean` = `true`

#### Returns

`number`

***

### scalingParametersFromConfig()

```ts
function scalingParametersFromConfig(config): Map<FrameScaling, number>;
```

Defined in: [src/utilities/scaling/scaling.ts:110](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L110)

Parameters a config leaves out fall back to their defaults, and the rest are range checked.

#### Parameters

##### config

[`ScalingParameters`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ScalingParameters.md) | `undefined`

#### Returns

`Map`\<[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md), `number`>

***

### scalingParametersToConfig()

```ts
function scalingParametersToConfig(parameters): ScalingParameters;
```

Defined in: [src/utilities/scaling/scaling.ts:98](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scaling/scaling.ts#L98)

#### Parameters

##### parameters

`Map`\<[`FrameScaling`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FrameScaling.md), `number`>

#### Returns

[`ScalingParameters`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/ScalingParameters.md)

***

### scriptingMapToObject()

```ts
function scriptingMapToObject(entries): Record<string, unknown>;
```

Defined in: [src/utilities/scripting/returnPath.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/scripting/returnPath.ts#L5)

#### Parameters

##### entries

`Iterable`\<readonly \[`unknown`, `unknown`]>

#### Returns

`Record`\<`string`, `unknown`>

***

### setAstCatalogSystem()

```ts
function setAstCatalogSystem(astTransform, catalogCoordinateSystem): void;
```

Defined in: [src/utilities/ast/ast.ts:131](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/ast/ast.ts#L131)

Set an AST transform to the coordinate frame declared by a catalog. Catalog source metadata is
authoritative here; the overlay's display defaults describe the image UI and must not change how
catalog values are interpreted.

#### Parameters

##### astTransform

`FrameSet`

##### catalogCoordinateSystem

[`CatalogCoordinateSystem`](#catalogcoordinatesystem)

#### Returns

`void`

***

### setAstStringSystem()

```ts
function setAstStringSystem(
   astString, 
   system, 
   overlayGlobalSettings
): void;
```

Defined in: [src/utilities/ast/ast.ts:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/ast/ast.ts#L74)

Set the `System` on an AST settings string and add `Equinox`/`Epoch` for that system when applicable.

Behavior:

- For image/pixel systems (`Image`, `Pixel0`, `Pixel1`): only `System` is added, and no `Equinox`/`Epoch` are appended.
- For other systems: `System` is added, and `Equinox`/`Epoch` are determined by the system and defaults.
- If `system` equals the `defaultSystem` in `overlayGlobalSettings`:
  - `FK4`: use `defaultEquinox` and `defaultEpoch` from `overlayGlobalSettings`.
  - `FK5`/`Ecliptic`: use `defaultEquinox` and the epoch from the standard values for the system.
  - Others: use the standard values returned by `getEquinoxEpochForSystem`.
- If `system` differs from `defaultSystem`: always use the standard values returned by `getEquinoxEpochForSystem`.

#### Parameters

##### astString

[`ASTSettingsString`](https://cartavis.org/carta-frontend/next/api/utilities/classes/ASTSettingsString.md)

The AST settings string to update

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)
\| [`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md)
\| `undefined`

The coordinate system to set and to use for Equinox/Epoch values

##### overlayGlobalSettings

[`OverlayGlobalSettings`](https://cartavis.org/carta-frontend/next/api/stores/classes/OverlayGlobalSettings.md)

The overlay global settings containing defaults

#### Returns

`void`

***

### setAstSystem()

```ts
function setAstSystem(
   astTransform, 
   system, 
   overlayGlobalSettings
): void;
```

Defined in: [src/utilities/ast/ast.ts:118](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/ast/ast.ts#L118)

Set the `System` on an AST `FrameSet` and apply `Equinox`/`Epoch` for that system when applicable.

Builds an internal settings string via `setAstStringSystem` and calls `AST.set` on
the provided `FrameSet` only if the settings string is non-empty.

#### Parameters

##### astTransform

`FrameSet`

The AST `FrameSet` to configure

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CatalogSystemType.md)
\| [`SystemType`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/SystemType.md)

The coordinate system to set and to use for Equinox/Epoch values

##### overlayGlobalSettings

[`OverlayGlobalSettings`](https://cartavis.org/carta-frontend/next/api/stores/classes/OverlayGlobalSettings.md)

The overlay global settings containing defaults

#### Returns

`void`

***

### simplePolygonPointTest()

```ts
function simplePolygonPointTest(points, pointIndex): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:365](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L365)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### pointIndex

`number`

#### Returns

`boolean`

***

### simplePolygonTest()

```ts
function simplePolygonTest(points): boolean;
```

Defined in: [src/utilities/math2d/math2d.ts:342](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L342)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Returns

`boolean`

***

### simplifyPolygon()

```ts
function simplifyPolygon(points, tolerance): Point2D[];
```

Defined in: [src/utilities/contour/contour.ts:63](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/contour/contour.ts#L63)

Leaves out the points of a closed polygon that are within a distance of the line without them (Douglas-Peucker).

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

##### tolerance

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### smoothStep()

```ts
function smoothStep(
   val, 
   edge0, 
   edge1
): number;
```

Defined in: [src/utilities/math/math.ts:14](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L14)

#### Parameters

##### val

`number`

##### edge0

`number`

##### edge1

`number`

#### Returns

`number`

***

### smoothStepOffset()

```ts
function smoothStepOffset(
   val, 
   edge0, 
   edge1, 
   level0, 
   level1
): number;
```

Defined in: [src/utilities/math/math.ts:8](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math/math.ts#L8)

#### Parameters

##### val

`number`

##### edge0

`number`

##### edge1

`number`

##### level0

`number`

##### level1

`number`

#### Returns

`number`

***

### sniffCoordinateDescriptor()

```ts
function sniffCoordinateDescriptor(values, sampleSize?): 
  | CoordinateDescriptor
  | undefined;
```

Defined in: [src/utilities/catalog/coordinateFormat.ts:344](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/catalog/coordinateFormat.ts#L344)

Derives a descriptor from the data itself, for columns that declare no units. Only the values
are consulted; the column name is deliberately not an input here, because a name states intent
and intent is the ranking layer's business, not the parser's.

A format is a property of the column, not of every row in it, so a minority of unreadable
values does not overturn what the rest plainly are: catalogs write a missing coordinate as a
placeholder ("--", "N/A"), and parseCoordinateValue already drops such a row as NaN once the
format is settled. Letting one of them veto the column instead removed it from the axis menu
altogether, where the user had no way to say otherwise. Recognized values must still be a
strict majority, and must still all agree -- two formats in one column is a genuine ambiguity
that guessing cannot resolve.

Returns undefined when the recognized values disagree or fail to carry the majority, and when
there was nothing to inspect. The caller separates that last case from the others with
[hasCoordinateValuesToInspect](#hascoordinatevaluestoinspect): only values that were read and rejected are evidence that
a column is not a coordinate.

#### Parameters

##### values

readonly (`string` | `number` | `null` | `undefined`)\[] | `undefined`

##### sampleSize?

`number` = `COORDINATE_SNIFF_SAMPLE_SIZE`

#### Returns

\| [`CoordinateDescriptor`](https://cartavis.org/carta-frontend/next/api/utilities/interfaces/CoordinateDescriptor.md)
\| `undefined`

***

### speedOfLightForSpectralUnit()

```ts
function speedOfLightForSpectralUnit(unit): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:14](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L14)

#### Parameters

##### unit

`string` | `null` | `undefined`

#### Returns

`number`

***

### stringFiltering()

```ts
function stringFiltering(
   columnData, 
   dataIndexes, 
   filterString
): number[];
```

Defined in: [src/utilities/table/table.ts:153](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/table/table.ts#L153)

#### Parameters

##### columnData

`string`\[]

##### dataIndexes

`number`\[]

##### filterString

`string`

#### Returns

`number`\[]

***

### stripSnippetParameters()

```ts
function stripSnippetParameters(searchParams): boolean;
```

Defined in: [src/utilities/parsing/parsing.ts:107](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L107)

#### Parameters

##### searchParams

`URLSearchParams`

#### Returns

`boolean`

***

### subtract2D()

```ts
function subtract2D(a, b): Point2D;
```

Defined in: [src/utilities/math2d/math2d.ts:19](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/math2d/math2d.ts#L19)

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### TileSort()

```ts
function TileSort(a, b): number;
```

Defined in: [src/utilities/tiling/tiling.ts:5](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L5)

#### Parameters

##### a

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)

#### Returns

`number`

***

### TileSortEncoded()

```ts
function TileSortEncoded(a, b): number;
```

Defined in: [src/utilities/tiling/tiling.ts:17](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/tiling/tiling.ts#L17)

#### Parameters

##### a

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/next/api/models/classes/TileCoordinate.md)

#### Returns

`number`

***

### toExponential()

```ts
function toExponential(val, decimals?): string;
```

Defined in: [src/utilities/units/units.ts:30](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L30)

#### Parameters

##### val

`number`

##### decimals?

`number` = `0`

#### Returns

`string`

***

### toFixed()

```ts
function toFixed(val, decimals?): string;
```

Defined in: [src/utilities/units/units.ts:39](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L39)

#### Parameters

##### val

`number`

##### decimals?

`number` = `0`

#### Returns

`string`

***

### toFormattedNotationByDiff()

```ts
function toFormattedNotationByDiff(value, delta): string | null;
```

Defined in: [src/utilities/units/units.ts:73](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L73)

#### Parameters

##### value

`number`

##### delta

`number`

#### Returns

`string` | `null`

***

### toRowRanges()

```ts
function toRowRanges(rows): [number, number][];
```

Defined in: [src/utilities/array/array.ts:131](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/array/array.ts#L131)

Returns the rows as runs of consecutive rows, in increasing order. Each run is the first and the
last row, both included. For example, \[5, 0, 2, 1] becomes \[\[0, 2], \[5, 5]]. Rows that are not
integers of 0 or more are left out, and a row given twice is kept once.

#### Parameters

##### rows

readonly `number`\[]

#### Returns

\[`number`, `number`]\[]

***

### traceContours()

```ts
function traceContours(
   data, 
   width, 
   height, 
   level
): Point2D[][];
```

Defined in: [src/utilities/contour/contour.ts:8](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/contour/contour.ts#L8)

Traces the contours of an image at a level, with marching squares. NaN pixels, and those outside the image, count as below the level.

#### Parameters

##### data

`ArrayLike`\<`number`>

##### width

`number`

##### height

`number`

##### level

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]\[]

the points of each closed contour, in pixels, with the centre of the first pixel at 0. A hole has a contour of its own.

***

### transformPoint()

```ts
function transformPoint(
   astTransform, 
   point, 
   isForward?
): any;
```

Defined in: [src/utilities/wcs/wcs.ts:229](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/wcs/wcs.ts#L229)

#### Parameters

##### astTransform

`any`

##### point

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### isForward?

`boolean` = `true`

#### Returns

`any`

***

### translateRegionPoints()

```ts
function translateRegionPoints(
   points, 
   regionType, 
   delta
): Point2D[];
```

Defined in: [src/utilities/region/region.ts:520](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/region.ts#L520)

Returns translated control points for a region without mutating the input.

Center-based regions move only their center control point and preserve size or
offset control points. Line-like and polygonal regions move every control
point by the supplied delta.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

Region control points in image pixel coordinates.

##### regionType

`RegionType`

Type of the region represented by the control points.

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Image-pixel translation to apply.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

A new control point array translated according to the region type.

***

### trimFitsComment()

```ts
function trimFitsComment(val): string;
```

Defined in: [src/utilities/parsing/parsing.ts:113](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/parsing/parsing.ts#L113)

#### Parameters

##### val

`string` | `null` | `undefined`

#### Returns

`string`

***

### trimTrailingDecimals()

```ts
function trimTrailingDecimals(value): string;
```

Defined in: [src/utilities/units/units.ts:49](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L49)

#### Parameters

##### value

`string`

#### Returns

`string`

***

### usesSimpleShapeBoxSize()

```ts
function usesSimpleShapeBoxSize(regionType): boolean;
```

Defined in: [src/utilities/region/simpleShapePointEdit.ts:253](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/region/simpleShapePointEdit.ts#L253)

Checks whether a simple-shape region stores size as full box dimensions.

#### Parameters

##### regionType

`RegionType`

Region type to inspect.

#### Returns

`boolean`

True for rectangle and text annotation region types.

***

### velocityFromFrequency()

```ts
function velocityFromFrequency(freq, refFreq): number;
```

Defined in: [src/utilities/units/units.ts:6](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L6)

#### Parameters

##### freq

`number`

##### refFreq

`number`

#### Returns

`number`

***

### velocityFromRedshift()

```ts
function velocityFromRedshift(redshift, convention): number;
```

Defined in: [src/utilities/cosmology/cosmology.ts:148](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/cosmology/cosmology.ts#L148)

Convert redshift to radial velocity in km/s using an explicit velocity convention.

#### Parameters

##### redshift

`number`

##### convention

[`VelocityConvention`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/VelocityConvention.md)

#### Returns

`number`

***

### velocityStringFromFrequency()

```ts
function velocityStringFromFrequency(freq, refFreq): string | null;
```

Defined in: [src/utilities/units/units.ts:10](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L10)

#### Parameters

##### freq

`number`

##### refFreq

`number`

#### Returns

`string` | `null`

***

### wavelengthToFrequency()

```ts
function wavelengthToFrequency(meter): number | undefined;
```

Defined in: [src/utilities/units/units.ts:157](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/utilities/units/units.ts#L157)

#### Parameters

##### meter

`number`

#### Returns

`number` | `undefined`
