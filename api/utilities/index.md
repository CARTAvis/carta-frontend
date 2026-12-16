> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# utilities

## Classes

- [ASTSettingsString](https://cartavis.org/carta-frontend/api/utilities/classes/ASTSettingsString.md)
- [CatalogApiProcessing](https://cartavis.org/carta-frontend/api/utilities/classes/CatalogApiProcessing.md)
- [ProtobufProcessing](https://cartavis.org/carta-frontend/api/utilities/classes/ProtobufProcessing.md)

## Interfaces

- [ProcessedColumnData](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)
- [ProcessedContourData](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedContourData.md)
- [ProcessedContourSet](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedContourSet.md)
- [ProcessedSpatialProfile](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpatialProfile.md)
- [ProcessedSpectralProfile](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedSpectralProfile.md)
- [RegionClipboardData](https://cartavis.org/carta-frontend/api/utilities/interfaces/RegionClipboardData.md)
- [RegionClipboardItem](https://cartavis.org/carta-frontend/api/utilities/interfaces/RegionClipboardItem.md)
- [RegionTransformSource](https://cartavis.org/carta-frontend/api/utilities/interfaces/RegionTransformSource.md)
- [SwappedDirAxisInfo](https://cartavis.org/carta-frontend/api/utilities/interfaces/SwappedDirAxisInfo.md)
- [SwappedZWcsSettings](https://cartavis.org/carta-frontend/api/utilities/interfaces/SwappedZWcsSettings.md)

## Type Aliases

### ColumnArray

```ts
type ColumnArray = 
  | (string | null | undefined)[]
  | (boolean | undefined)[]
  | (number | undefined)[];
```

Defined in: utilities/Processed/Processed.ts:5

***

### LineSegment2D

```ts
type LineSegment2D = [Point2D, Point2D];
```

Defined in: utilities/math2d/math2d.ts:4

***

### Rect2D

```ts
type Rect2D = object;
```

Defined in: utilities/math2d/math2d.ts:5

#### Properties

##### height

```ts
height: number;
```

Defined in: utilities/math2d/math2d.ts:5

##### width

```ts
width: number;
```

Defined in: utilities/math2d/math2d.ts:5

##### x

```ts
x: number;
```

Defined in: utilities/math2d/math2d.ts:5

##### y

```ts
y: number;
```

Defined in: utilities/math2d/math2d.ts:5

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

Defined in: utilities/region/simpleShapePointEdit.ts:18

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

Defined in: utilities/Processed/Processed.ts:4

***

### VizierResource

```ts
type VizierResource = object;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:8

#### Properties

##### coosys

```ts
coosys: VizierCoosys;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:12

##### description

```ts
description: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:11

##### id

```ts
id: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:9

##### name

```ts
name: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:10

##### table

```ts
table: VizierTable;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:13

## Variables

### AUTO_COLOR_OPTIONS

```ts
const AUTO_COLOR_OPTIONS: string[];
```

Defined in: utilities/color/constants.ts:51

***

### COLOR_MAPS_ALL

```ts
const COLOR_MAPS_ALL: string[];
```

Defined in: utilities/color/constants.ts:60

All provided colormaps.

***

### COLOR_MAPS_MONO

```ts
const COLOR_MAPS_MONO: Map<string, string>;
```

Defined in: utilities/color/constants.ts:96

Some commonly used single-color gradients.

***

### COLOR_MAPS_SELECTED

```ts
const COLOR_MAPS_SELECTED: string[];
```

Defined in: utilities/color/constants.ts:65

The selected colormaps shown in the option.

***

### DEFAULT_COLOR

```ts
const DEFAULT_COLOR: string;
```

Defined in: utilities/color/constants.ts:27

***

### GL2

```ts
const GL2: new () => WebGL2RenderingContext = WebGL2RenderingContext;
```

Defined in: utilities/webgl/webgl.ts:4

#### Returns

`WebGL2RenderingContext`

***

### MIN_EDITED_REGION_DIMENSION

```ts
const MIN_EDITED_REGION_DIMENSION: 0.001 = 1e-3;
```

Defined in: utilities/region/simpleShapePointEdit.ts:16

***

### NUMBER_FORMAT_LABEL

```ts
const NUMBER_FORMAT_LABEL: Map<NumberFormatType, string>;
```

Defined in: utilities/wcs/wcs.ts:10

***

### PASTE_OFFSET

```ts
const PASTE_OFFSET: 20 = 20;
```

Defined in: utilities/region/region.ts:28

***

### SELECTABLE_COLORS

```ts
const SELECTABLE_COLORS: string[];
```

Defined in: utilities/color/constants.ts:29

***

### SIMPLE_SHAPE_BOTTOM_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_LEFT_POINT_INDEX: 5 = 5;
```

Defined in: utilities/region/simpleShapePointEdit.ts:12

***

### SIMPLE_SHAPE_BOTTOM_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_POINT_INDEX: 2 = 2;
```

Defined in: utilities/region/simpleShapePointEdit.ts:9

***

### SIMPLE_SHAPE_BOTTOM_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_BOTTOM_RIGHT_POINT_INDEX: 7 = 7;
```

Defined in: utilities/region/simpleShapePointEdit.ts:14

***

### SIMPLE_SHAPE_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_LEFT_POINT_INDEX: 3 = 3;
```

Defined in: utilities/region/simpleShapePointEdit.ts:10

***

### SIMPLE_SHAPE_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_RIGHT_POINT_INDEX: 1 = 1;
```

Defined in: utilities/region/simpleShapePointEdit.ts:8

***

### SIMPLE_SHAPE_ROTATION_POINT_INDEX

```ts
const SIMPLE_SHAPE_ROTATION_POINT_INDEX: 8 = 8;
```

Defined in: utilities/region/simpleShapePointEdit.ts:15

***

### SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX: 4 = 4;
```

Defined in: utilities/region/simpleShapePointEdit.ts:11

***

### SIMPLE_SHAPE_TOP_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_POINT_INDEX: 0 = 0;
```

Defined in: utilities/region/simpleShapePointEdit.ts:7

***

### SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX

```ts
const SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX: 6 = 6;
```

Defined in: utilities/region/simpleShapePointEdit.ts:13

***

### SPEED_OF_LIGHT

```ts
const SPEED_OF_LIGHT: 299792458 = 299792458;
```

Defined in: utilities/units/units.ts:4

***

### SUPPORTED_AUTO_COLORS_REGEX

```ts
const SUPPORTED_AUTO_COLORS_REGEX: RegExp;
```

Defined in: utilities/color/constants.ts:55

***

### SUPPORTED_COLORS

```ts
const SUPPORTED_COLORS: string[];
```

Defined in: utilities/color/constants.ts:49

***

### SWATCH_COLORS

```ts
const SWATCH_COLORS: string[];
```

Defined in: utilities/color/constants.ts:5

***

### TEMPLATE_NODES

```ts
const TEMPLATE_NODES: object;
```

Defined in: utilities/templates/templates.tsx:3

#### Type Declaration

##### WebGL2ErrorMessage

```ts
WebGL2ErrorMessage: any;
```

##### WebGLErrorMessage

```ts
WebGLErrorMessage: any;
```

## Functions

### add2D()

```ts
function add2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:15

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### angle2D()

```ts
function angle2D(a, b): number;
```

Defined in: utilities/math2d/math2d.ts:422

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:158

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

Defined in: utilities/math2d/math2d.ts:62

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/array/array.ts:4

#### Parameters

##### sortedArray

readonly [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### x

`number`

#### Returns

\| \{
`index`: `number`;
`point`: [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md);
}
\| `null`

***

### binning()

```ts
function binning(data, binWidth): number[];
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:19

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

Defined in: utilities/table/table.ts:127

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

Defined in: utilities/wcs/wcs.ts:59

#### Parameters

##### \_\_namedParameters

[`SwappedZWcsSettings`](https://cartavis.org/carta-frontend/api/utilities/interfaces/SwappedZWcsSettings.md)

#### Returns

`string`

***

### ceilToPower()

```ts
function ceilToPower(val, power): number;
```

Defined in: utilities/math/math.ts:187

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

Defined in: utilities/math/math.ts:19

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
   yArray
): object;
```

Defined in: utilities/math2d/math2d.ts:432

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### xArray

`Float32Array`

##### yArray

`Float32Array`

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

Defined in: utilities/math2d/math2d.ts:396

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### points

readonly [`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:147

#### Parameters

##### p0

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math/math.ts:23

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

### copyToClipboard()

```ts
function copyToClipboard(value): Promise<void>;
```

Defined in: utilities/export/export.ts:68

#### Parameters

##### value

`string`

#### Returns

`Promise`\<`void`>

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

Defined in: utilities/webgl/webgl.ts:85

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

Defined in: utilities/webgl/webgl.ts:70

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

### createTextureFromArray()

```ts
function createTextureFromArray(
   gl, 
   data, 
   texIndex?, 
   components?
): WebGLTexture | null;
```

Defined in: utilities/webgl/webgl.ts:117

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

Defined in: utilities/math2d/math2d.ts:11

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/array/array.ts:68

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

Defined in: utilities/math2d/math2d.ts:35

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### doesLineSegmentIntersectRect()

```ts
function doesLineSegmentIntersectRect(
   start, 
   end, 
   rect
): boolean;
```

Defined in: utilities/math2d/math2d.ts:270

Tests whether a line segment intersects an axis-aligned rectangle.

Segments fully contained in the rectangle are treated as intersections.

#### Parameters

##### start

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Segment start point.

##### end

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:228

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

Defined in: utilities/region/region.ts:387

Tests whether a selection rectangle intersects sampled region geometry.

The test checks contained points first, then segment intersections. When no
segments are supplied, it falls back to bounding-rectangle overlap.

#### Parameters

##### selectionRect

[`Rect2D`](#rect2d)

Axis-aligned selection rectangle.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/region/region.ts:411

Tests whether a selection rectangle intersects ruler annotation paths.

Ruler paths are checked by point containment and segment intersection. When
the auxiliary line is visible, the implied triangle between ruler arms is also
considered selectable.

#### Parameters

##### selectionRect

[`Rect2D`](#rect2d)

Axis-aligned selection rectangle.

##### paths

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]\[]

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

Defined in: utilities/math2d/math2d.ts:7

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`number`

***

### equalIfBothFinite()

```ts
function equalIfBothFinite(a, b): boolean;
```

Defined in: utilities/math/math.ts:27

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

Defined in: utilities/export/export.ts:38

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

Defined in: utilities/export/export.ts:12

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

Defined in: utilities/export/export.ts:25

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

Defined in: utilities/table/table.ts:37

#### Parameters

##### columnData

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)

##### selectedIndices

`number`\[]

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)

***

### findAutoSelectedCatalogAxisColumn()

```ts
function findAutoSelectedCatalogAxisColumn(
   axisLabel, 
   currentAxis, 
   axisOptions, 
   system
): string | undefined;
```

Defined in: utilities/catalog/catalog.ts:104

#### Parameters

##### axisLabel

[`CatalogOverlay`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogOverlay.md)

##### currentAxis

`string`

##### axisOptions

`string`\[]

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)
\| `undefined`

#### Returns

`string` | `undefined`

***

### findDeep()

```ts
function findDeep(obj, pred): any;
```

Defined in: utilities/parsing/parsing.ts:43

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

Defined in: utilities/math/math.ts:191

#### Parameters

##### val

`number`

##### power

`number`

#### Returns

`number`

***

### formattedArcsec()

```ts
function formattedArcsec(arcsec, decimals?): string | null;
```

Defined in: utilities/units/units.ts:126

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

Defined in: utilities/units/units.ts:86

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

Defined in: utilities/units/units.ts:105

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

Defined in: utilities/units/units.ts:79

#### Parameters

##### value

`number`

#### Returns

`string` | `null`

***

### frequencyFromVelocity()

```ts
function frequencyFromVelocity(velocity, refFreq): number;
```

Defined in: utilities/units/units.ts:18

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

Defined in: utilities/units/units.ts:22

#### Parameters

##### velocity

`number`

##### refFreq

`number`

#### Returns

`string` | `null`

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

Defined in: utilities/math/math.ts:220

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

Defined in: utilities/units/units.ts:121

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

Defined in: utilities/wcs/wcs.ts:294

#### Parameters

##### astTransform

`FrameSet`

##### centerReferenceImage

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### radA

`number`

##### radB

`number`

##### rotation

`number`

##### targetVertexCount

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/wcs/wcs.ts:314

#### Parameters

##### astTransform

`FrameSet`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### targetVertexCount

`number`

##### isClosed?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

***

### getCatalogDataTypeDisplayName()

```ts
function getCatalogDataTypeDisplayName(type): string;
```

Defined in: utilities/catalog/catalog.ts:117

#### Parameters

##### type

`any`

#### Returns

`string`

***

### getColorForTheme()

```ts
function getColorForTheme(color): string;
```

Defined in: utilities/color/color.ts:46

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

Defined in: utilities/color/color.ts:27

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

Defined in: utilities/color/color.ts:37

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

Defined in: utilities/parsing/parsing.ts:63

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

### getDataTypeString()

```ts
function getDataTypeString(dataType): string;
```

Defined in: utilities/table/table.ts:6

#### Parameters

##### dataType

`any`

#### Returns

`string`

***

### getEstimatedPoints()

```ts
function getEstimatedPoints(xInput, yInput): object[];
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:112

#### Parameters

##### xInput

`number`\[]

##### yInput

`number`\[]

#### Returns

`object`\[]

***

### getFormattedWCSPoint()

```ts
function getFormattedWCSPoint(astTransform, pixelCoords): any;
```

Defined in: utilities/wcs/wcs.ts:164

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`any`

***

### getHasFilter()

```ts
function getHasFilter(controlHeader, queryResult): boolean;
```

Defined in: utilities/table/table.ts:164

#### Parameters

##### controlHeader

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/api/stores/index.md#controlheader)>

##### queryResult

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`boolean`

***

### getHeaderNumericValue()

```ts
function getHeaderNumericValue(headerEntry): number;
```

Defined in: utilities/wcs/wcs.ts:107

#### Parameters

##### headerEntry

`any`

#### Returns

`number`

***

### getIndexByValue()

```ts
function getIndexByValue(values, targetValue): number | null;
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:27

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

Defined in: utilities/sorting/sorting.ts:59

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

Defined in: utilities/region/region.ts:316

Builds a path from an origin to the first point reaching a target radial distance.

The final point is interpolated between the previous path point and the first
point whose distance from the origin is at least `targetDistance`.

#### Parameters

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Starting point of the path.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Candidate path points in traversal order.

##### targetDistance

`number`

Distance from the origin at which to stop the path.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Path points ending at the interpolated target distance when reached.

***

### getMovedSimpleShapeSide()

```ts
function getMovedSimpleShapeSide(input): SimpleShapePointEditResult | null;
```

Defined in: utilities/region/simpleShapePointEdit.ts:94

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

Defined in: utilities/region/region.ts:36

Returns the next opacity state in the region visibility cycle.

#### Parameters

##### current

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

Current region opacity state.

#### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

The next opacity state: visible, semi-transparent, or invisible.

***

### getPasteRegionOffset()

```ts
function getPasteRegionOffset(pasteOffsetUnit, zoomLevel): number;
```

Defined in: utilities/region/region.ts:227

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

[`PasteOffsetUnit`](https://cartavis.org/carta-frontend/api/enums/enumerations/PasteOffsetUnit.md)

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

Defined in: utilities/region/region.ts:188

Computes the translation delta used to offset a pasted region away from its
source position.

For line-like regions (LINE, ANNLINE, ANNVECTOR, ANNRULER) the shift is
perpendicular to the line direction: the direction vector is rotated 90
degrees clockwise and scaled so its dominant component equals `pasteOffset`.
For all other region types the shift is the fixed diagonal
`{x: pasteOffset, y: -pasteOffset}`.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Control points of the region in image pixel coordinates.

##### regionType

`RegionType`

The type of the region.

##### pasteOffset?

`number` = `PASTE_OFFSET`

Desired offset magnitude in image pixels. Defaults to [PASTE_OFFSET](#paste_offset).

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Translation delta `{x, y}` to apply to the region's control points.

***

### getPathSegments()

```ts
function getPathSegments(points, isClosed?): LineSegment2D[];
```

Defined in: utilities/math2d/math2d.ts:286

Converts a point path into adjacent line segments.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math/math.ts:50

#### Parameters

##### histogram

`IHistogram`

##### ranks

`number`\[]

#### Returns

`number`\[]

***

### getPixelSizes()

```ts
function getPixelSizes(frame, rounding?): object;
```

Defined in: utilities/wcs/wcs.ts:138

Calculates the pixel sizes (in arcseconds per pixel) along the rendered X and Y axes by
measuring WCS geodesic distances around the reference pixel (CRPIX).

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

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

Defined in: utilities/wcs/wcs.ts:197

#### Parameters

##### astTransform

`FrameSet`

##### formattedWCSPoint

[`WCSPoint2D`](https://cartavis.org/carta-frontend/api/models/classes/WCSPoint2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md) | `null`

***

### getRectCorners()

```ts
function getRectCorners(rect): Point2D[];
```

Defined in: utilities/math2d/math2d.ts:251

Returns the four corners of an axis-aligned rectangle in clockwise order.

#### Parameters

##### rect

[`Rect2D`](#rect2d)

Rectangle to convert.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Top-left, top-right, bottom-right, and bottom-left points.

***

### getRectFromPoints()

```ts
function getRectFromPoints(start, end): Rect2D;
```

Defined in: utilities/math2d/math2d.ts:239

Builds a positive-size axis-aligned rectangle from any two opposite corners.

#### Parameters

##### start

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

First corner point.

##### end

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Opposite corner point.

#### Returns

[`Rect2D`](#rect2d)

Rectangle with non-negative width and height.

***

### getReferencePixel()

```ts
function getReferencePixel(frame): Point2D;
```

Defined in: utilities/wcs/wcs.ts:123

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### getRegionCenterFromPoints()

```ts
function getRegionCenterFromPoints(points, regionType): Point2D;
```

Defined in: utilities/region/region.ts:489

Computes a region center from raw control points.

Line-like regions use the midpoint between their two endpoints. Polygonal
regions use the center of their control-point bounding box. Center-based
regions use their first control point. Invalid or incomplete inputs fall back
to the first control point when available, otherwise `{x: 0, y: 0}`.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Region control points in image pixel coordinates.

##### regionType

`RegionType`

Type of the region represented by the control points.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/region/region.ts:84

Returns a human-readable pixel-coordinate description of a region, formatted
for display in the region list or status bar.

#### Parameters

##### regionType

`RegionType`

The type of the region.

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/region/region.ts:285

Builds representative points used for region selection hit testing.

Point regions contribute their center, line-like and polygonal regions
contribute their control points, and simple shapes contribute sampled points
around their rotated bounding box.

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

Region to sample.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Points in image pixel coordinates used by selection geometry tests.

***

### getRegionSelectionSegments()

```ts
function getRegionSelectionSegments(region, points): LineSegment2D[];
```

Defined in: utilities/region/region.ts:352

Converts region selection points into line segments for hit testing.

Compass annotations expose two segments from the shared origin, closed
polygonal/simple-shape regions close their path, and open paths remain open.

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

Region that owns the sampled points.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Selection points produced for the region.

#### Returns

[`LineSegment2D`](#linesegment2d)\[]

Line segments used to test intersection with a selection rectangle.

***

### GetRequiredTiles()

```ts
function GetRequiredTiles(
   frameView, 
   imageSize, 
   tileSize
): TileCoordinate[];
```

Defined in: utilities/tiling/tiling.ts:39

#### Parameters

##### frameView

[`FrameView`](https://cartavis.org/carta-frontend/api/models/interfaces/FrameView.md)

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)\[]

***

### getResizedSimpleShapeFromCenter()

```ts
function getResizedSimpleShapeFromCenter(input): Point2D;
```

Defined in: utilities/region/simpleShapePointEdit.ts:212

Computes simple-shape size after resizing outward from the center.

#### Parameters

##### input

`SimpleShapeCenterResizeInput`

Resize inputs including center, anchor, aspect-lock state, and text scale.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Updated shape size.

***

### getResizedSimpleShapeFromCorner()

```ts
function getResizedSimpleShapeFromCorner(input): SimpleShapePointEditResult;
```

Defined in: utilities/region/simpleShapePointEdit.ts:171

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

### getRotatedBoxPoints()

```ts
function getRotatedBoxPoints(
   center, 
   halfWidth, 
   halfHeight, 
   rotation
): Point2D[];
```

Defined in: utilities/math2d/math2d.ts:327

Returns eight sampled points around a rotated box.

The returned points include the four corners and four edge midpoints, rotated
about the supplied center.

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Rotated corner and edge-midpoint coordinates.

***

### getShaderFromString()

```ts
function getShaderFromString(
   gl, 
   shaderScript, 
   type
): WebGLShader | null;
```

Defined in: utilities/webgl/webgl.ts:6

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

Defined in: utilities/webgl/webgl.ts:24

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

Defined in: utilities/region/simpleShapePointEdit.ts:116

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

Defined in: utilities/region/simpleShapePointEdit.ts:126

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
function getSimpleShapeAnchorSizeScale(regionType, textScale): number;
```

Defined in: utilities/region/simpleShapePointEdit.ts:150

Returns the size scale used to place handles for a simple-shape region type.

Rectangle and text annotations store box dimensions, while ellipse-like shapes
use radius-style dimensions.

#### Parameters

##### regionType

`RegionType`

Region type being edited.

##### textScale

`number`

Text annotation scale factor.

#### Returns

`number`

Multiplier used when deriving handle positions from stored size.

***

### getSimpleShapePointSelectionOrder()

```ts
function getSimpleShapePointSelectionOrder(shouldIncludeRotator): number[];
```

Defined in: utilities/region/simpleShapePointEdit.ts:136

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

Defined in: utilities/sorting/sorting.ts:5

#### Parameters

##### controlHeader

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/api/stores/index.md#controlheader)>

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

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/api/utilities/interfaces/ProcessedColumnData.md)>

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

Defined in: utilities/wcs/wcs.ts:37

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

`IHeaderEntry`\[]

##### wcsPrecision

`number`

#### Returns

[`SwappedDirAxisInfo`](https://cartavis.org/carta-frontend/api/utilities/interfaces/SwappedDirAxisInfo.md)

***

### getTimestamp()

```ts
function getTimestamp(format?): any;
```

Defined in: utilities/export/export.ts:4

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

Defined in: utilities/wcs/wcs.ts:205

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md)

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

Defined in: utilities/wcs/wcs.ts:242

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SpectralType.md)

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

Defined in: utilities/region/region.ts:138

Transforms a region's control points and rotation from one coordinate frame to
another using the supplied AST spatial mapping.

For box-like regions (rectangle, ellipse, compass, and their annotation
equivalents) the center is reprojected and the size is rescaled by the local
Jacobian; for all other region types every control point is reprojected
individually.

#### Parameters

##### region

[`RegionTransformSource`](https://cartavis.org/carta-frontend/api/utilities/interfaces/RegionTransformSource.md)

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

Defined in: utilities/wcs/wcs.ts:176

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`any`

***

### getUnixTimestamp()

```ts
function getUnixTimestamp(): number;
```

Defined in: utilities/export/export.ts:8

#### Returns

`number`

***

### getValueFromArcsecString()

```ts
function getValueFromArcsecString(formattedString): number | null;
```

Defined in: utilities/units/units.ts:157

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

Defined in: utilities/units/units.ts:51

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:7

#### Parameters

##### data

`number`\[]

#### Returns

`number`\[]

***

### histogram()

```ts
function histogram(data, binN): object;
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:55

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:86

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

Defined in: utilities/webgl/webgl.ts:98

#### Returns

`WebGLRenderingContext` | `null`

***

### initWebGL2()

```ts
function initWebGL2(): WebGL2RenderingContext | null;
```

Defined in: utilities/webgl/webgl.ts:108

#### Returns

`WebGL2RenderingContext` | `null`

***

### isAstBad()

```ts
function isAstBad(value): boolean;
```

Defined in: utilities/wcs/wcs.ts:286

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

Defined in: utilities/wcs/wcs.ts:290

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`boolean`

***

### isAutoColor()

```ts
function isAutoColor(color): boolean;
```

Defined in: utilities/color/color.ts:42

#### Parameters

##### color

`string`

#### Returns

`boolean`

***

### isCatalogAxisDataType()

```ts
function isCatalogAxisDataType(dataType): boolean;
```

Defined in: utilities/catalog/catalog.ts:92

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

Defined in: utilities/catalog/catalog.ts:96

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

Defined in: utilities/math2d/math2d.ts:302

Tests whether a point is inside a polygon using an even-odd ray cast.

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Point to test.

##### polygon

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Polygon vertices in path order.

#### Returns

`boolean`

True when the point is inside the polygon.

***

### isPointInRect()

```ts
function isPointInRect(point, rect): boolean;
```

Defined in: utilities/math2d/math2d.ts:217

Tests whether a point lies inside or on the boundary of an axis-aligned rect.

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/region/simpleShapePointEdit.ts:261

Checks whether a region type is a rectangle or rectangle annotation.

#### Parameters

##### regionType

`RegionType`

Region type to inspect.

#### Returns

`boolean`

True for rectangle region types.

***

### isTextRegionType()

```ts
function isTextRegionType(regionType): boolean;
```

Defined in: utilities/region/simpleShapePointEdit.ts:271

Checks whether a region type is a text annotation.

#### Parameters

##### regionType

`RegionType`

Region type to inspect.

#### Returns

`boolean`

True for text annotation regions.

***

### isWCSStringFormatValid()

```ts
function isWCSStringFormatValid(wcsString, format): boolean;
```

Defined in: utilities/wcs/wcs.ts:92

#### Parameters

##### wcsString

`string` | `null`

##### format

\| [`NumberFormatType`](https://cartavis.org/carta-frontend/api/enums/enumerations/NumberFormatType.md)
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

Defined in: utilities/tiling/tiling.ts:31

#### Parameters

##### layer

`number`

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`number`

***

### length2D()

```ts
function length2D(a): number;
```

Defined in: utilities/math2d/math2d.ts:48

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:197

Tests whether two line segments intersect, including endpoint touches and
collinear overlaps.

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

First endpoint of the first segment.

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Second endpoint of the first segment.

##### c

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

First endpoint of the second segment.

##### d

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/webgl/webgl.ts:45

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

Defined in: utilities/math/math.ts:225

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

Defined in: utilities/math2d/math2d.ts:57

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

### mapToObject()

```ts
function mapToObject<K, T>(map): object;
```

Defined in: utilities/parsing/parsing.ts:33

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

### midpoint2D()

```ts
function midpoint2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:23

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### minMax2D()

```ts
function minMax2D(points): object;
```

Defined in: utilities/math2d/math2d.ts:88

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math/math.ts:195

#### Parameters

##### data

`number`\[] | [`TypedArray`](#typedarray)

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

Defined in: utilities/math2d/math2d.ts:104

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:118

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:132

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

Defined in: utilities/tiling/tiling.ts:22

#### Parameters

##### mip

`number`

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`number`

***

### multiply2D()

```ts
function multiply2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:31

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### normal2D()

```ts
function normal2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:39

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### normalising()

```ts
function normalising(a, b): number;
```

Defined in: utilities/math/math.ts:46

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

Defined in: utilities/math2d/math2d.ts:52

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### numericFiltering()

```ts
function numericFiltering(
   columnData, 
   dataIndexes, 
   filterString
): number[];
```

Defined in: utilities/table/table.ts:67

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

Defined in: utilities/region/region.ts:258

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

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Original control points of the region to be pasted.

##### regionType

`RegionType`

The type of the region.

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

All regions currently present on the target frame.

##### shouldApplyInitialOffset

`boolean`

Whether to apply one shift before collision checking.

##### pasteOffset?

`number` = `PASTE_OFFSET`

Collision radius and shift magnitude in image pixels. Defaults to [PASTE_OFFSET](#paste_offset).

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

A new set of control points that does not collide with any existing region, or the best position found within the attempt limit.

***

### parseBoolean()

```ts
function parseBoolean(value, isDefault): boolean;
```

Defined in: utilities/parsing/parsing.ts:6

#### Parameters

##### value

`string`

##### isDefault

`boolean`

#### Returns

`boolean`

***

### parseNumber()

```ts
function parseNumber(val, initVal): number | undefined;
```

Defined in: utilities/parsing/parsing.ts:16

#### Parameters

##### val

`number` | `undefined`

##### initVal

`number` | `undefined`

#### Returns

`number` | `undefined`

***

### perpVector2D()

```ts
function perpVector2D(dir): Point2D;
```

Defined in: utilities/math2d/math2d.ts:44

#### Parameters

##### dir

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### pixelToFluxDensityUnit()

```ts
function pixelToFluxDensityUnit(pixelUnit): string;
```

Defined in: utilities/units/units.ts:176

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

Defined in: utilities/math2d/math2d.ts:385

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`number`

***

### pointDistanceSquared()

```ts
function pointDistanceSquared(p1, p2): number;
```

Defined in: utilities/math2d/math2d.ts:390

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`number`

***

### polarizationAngle()

```ts
function polarizationAngle(q, u): number;
```

Defined in: utilities/math/math.ts:41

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

Defined in: utilities/math/math.ts:36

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

Defined in: utilities/math2d/math2d.ts:410

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isClosed?

`boolean` = `true`

#### Returns

`number`

***

### profilePreprocessing()

```ts
function profilePreprocessing(data): number[];
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:41

#### Parameters

##### data

`number`\[]

#### Returns

`number`\[]

***

### rotate2D()

```ts
function rotate2D(point, theta): object;
```

Defined in: utilities/math2d/math2d.ts:70

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:76

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### round2D()

```ts
function round2D(a): object;
```

Defined in: utilities/math2d/math2d.ts:428

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math/math.ts:183

#### Parameters

##### val

`number`

##### power

`number`

#### Returns

`number`

***

### scale2D()

```ts
function scale2D(a, s): Point2D;
```

Defined in: utilities/math2d/math2d.ts:27

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### s

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### scaleAboutPoint2D()

```ts
function scaleAboutPoint2D(
   point, 
   origin, 
   scale
): Point2D;
```

Defined in: utilities/math2d/math2d.ts:80

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### scale

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:84

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### scale

`number`

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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
): any;
```

Defined in: utilities/math/math.ts:111

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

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

`any`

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
): any;
```

Defined in: utilities/math/math.ts:148

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/api/enums/enumerations/FrameScaling.md)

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

`any`

***

### setAstStringSystem()

```ts
function setAstStringSystem(
   astString, 
   system, 
   overlayGlobalSettings
): void;
```

Defined in: utilities/ast/ast.ts:66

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

[`ASTSettingsString`](https://cartavis.org/carta-frontend/api/utilities/classes/ASTSettingsString.md)

The AST settings string to update

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)
\| [`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md)
\| `undefined`

The coordinate system to set and to use for Equinox/Epoch values

##### overlayGlobalSettings

[`OverlayGlobalSettings`](https://cartavis.org/carta-frontend/api/stores/classes/OverlayGlobalSettings.md)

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

Defined in: utilities/ast/ast.ts:110

Set the `System` on an AST `FrameSet` and apply `Equinox`/`Epoch` for that system when applicable.

Builds an internal settings string via `setAstStringSystem` and calls `AST.set` on
the provided `FrameSet` only if the settings string is non-empty.

#### Parameters

##### astTransform

`FrameSet`

The AST `FrameSet` to configure

##### system

\| [`CatalogSystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/CatalogSystemType.md)
\| [`SystemType`](https://cartavis.org/carta-frontend/api/enums/enumerations/SystemType.md)

The coordinate system to set and to use for Equinox/Epoch values

##### overlayGlobalSettings

[`OverlayGlobalSettings`](https://cartavis.org/carta-frontend/api/stores/classes/OverlayGlobalSettings.md)

The overlay global settings containing defaults

#### Returns

`void`

***

### simplePolygonPointTest()

```ts
function simplePolygonPointTest(points, pointIndex): boolean;
```

Defined in: utilities/math2d/math2d.ts:365

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### pointIndex

`number`

#### Returns

`boolean`

***

### simplePolygonTest()

```ts
function simplePolygonTest(points): boolean;
```

Defined in: utilities/math2d/math2d.ts:342

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

#### Returns

`boolean`

***

### smoothStep()

```ts
function smoothStep(
   val, 
   edge0, 
   edge1
): number;
```

Defined in: utilities/math/math.ts:12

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

Defined in: utilities/math/math.ts:6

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

### stringFiltering()

```ts
function stringFiltering(
   columnData, 
   dataIndexes, 
   filterString
): number[];
```

Defined in: utilities/table/table.ts:150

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

### subtract2D()

```ts
function subtract2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:19

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### TileSort()

```ts
function TileSort(a, b): number;
```

Defined in: utilities/tiling/tiling.ts:5

#### Parameters

##### a

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)

#### Returns

`number`

***

### TileSortEncoded()

```ts
function TileSortEncoded(a, b): number;
```

Defined in: utilities/tiling/tiling.ts:17

#### Parameters

##### a

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/api/models/classes/TileCoordinate.md)

#### Returns

`number`

***

### toExponential()

```ts
function toExponential(val, decimals?): string;
```

Defined in: utilities/units/units.ts:30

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

Defined in: utilities/units/units.ts:39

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

Defined in: utilities/units/units.ts:71

#### Parameters

##### value

`number`

##### delta

`number`

#### Returns

`string` | `null`

***

### transformPoint()

```ts
function transformPoint(
   astTransform, 
   point, 
   isForward?
): any;
```

Defined in: utilities/wcs/wcs.ts:119

#### Parameters

##### astTransform

`any`

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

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

Defined in: utilities/region/region.ts:461

Returns translated control points for a region without mutating the input.

Center-based regions move only their center control point and preserve size or
offset control points. Line-like and polygonal regions move every control
point by the supplied delta.

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Region control points in image pixel coordinates.

##### regionType

`RegionType`

Type of the region represented by the control points.

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Image-pixel translation to apply.

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

A new control point array translated according to the region type.

***

### trimFitsComment()

```ts
function trimFitsComment(val): string;
```

Defined in: utilities/parsing/parsing.ts:24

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

Defined in: utilities/units/units.ts:47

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

Defined in: utilities/region/simpleShapePointEdit.ts:251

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

Defined in: utilities/units/units.ts:6

#### Parameters

##### freq

`number`

##### refFreq

`number`

#### Returns

`number`

***

### velocityStringFromFrequency()

```ts
function velocityStringFromFrequency(freq, refFreq): string | null;
```

Defined in: utilities/units/units.ts:10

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

Defined in: utilities/units/units.ts:149

#### Parameters

##### meter

`number`

#### Returns

`number` | `undefined`
