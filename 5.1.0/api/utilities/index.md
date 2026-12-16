> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# utilities

## Enumerations

- [ComparisonOperator](https://cartavis.org/carta-frontend/5.1.0/api/utilities/enumerations/ComparisonOperator.md)

## Classes

- [CatalogApiProcessing](https://cartavis.org/carta-frontend/5.1.0/api/utilities/classes/CatalogApiProcessing.md)
- [ProtobufProcessing](https://cartavis.org/carta-frontend/5.1.0/api/utilities/classes/ProtobufProcessing.md)

## Interfaces

- [ProcessedColumnData](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)
- [ProcessedContourData](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedContourData.md)
- [ProcessedContourSet](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedContourSet.md)
- [ProcessedSpatialProfile](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpatialProfile.md)
- [ProcessedSpectralProfile](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedSpectralProfile.md)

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

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:18

#### Properties

##### coosys

```ts
coosys: VizierCoosys;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:22

##### description

```ts
description: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:21

##### id

```ts
id: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:19

##### name

```ts
name: string | null;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:20

##### table

```ts
table: VizierTable;
```

Defined in: utilities/CatalogApiProcessed/CatalogApiProcessed.ts:23

## Variables

### AUTO_COLOR_OPTIONS

```ts
const AUTO_COLOR_OPTIONS: string[];
```

Defined in: utilities/color/color.ts:33

***

### DEFAULT_COLOR

```ts
const DEFAULT_COLOR: any;
```

Defined in: utilities/color/color.ts:30

***

### GL2

```ts
const GL2: new () => WebGL2RenderingContext = WebGL2RenderingContext;
```

Defined in: utilities/webgl/webgl.ts:4

#### Returns

`WebGL2RenderingContext`

***

### SPEED_OF_LIGHT

```ts
const SPEED_OF_LIGHT: 299792458 = 299792458;
```

Defined in: utilities/units/units.ts:3

***

### SWATCH_COLORS

```ts
const SWATCH_COLORS: any[];
```

Defined in: utilities/color/color.ts:9

***

### TemplateNodes

```ts
const TemplateNodes: object;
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

Defined in: utilities/math2d/math2d.ts:13

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### angle2D()

```ts
function angle2D(a, b): number;
```

Defined in: utilities/math2d/math2d.ts:255

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:157

#### Parameters

##### xInput

`number`\[]

##### yInput

`number`\[]

##### orderInputs?

###### order

`number`

###### slope

`number`

###### yIntercept

`number`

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

Defined in: utilities/math2d/math2d.ts:60

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### binarySearchByX()

```ts
function binarySearchByX(sortedArray, x): object;
```

Defined in: utilities/array/array.ts:4

#### Parameters

##### sortedArray

readonly [`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### x

`number`

#### Returns

`object`

##### index

```ts
index: number;
```

##### point

```ts
point: Point2D;
```

***

### binning()

```ts
function binning(data, binWidth): number[];
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:18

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

Defined in: utilities/math2d/math2d.ts:265

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:229

#### Parameters

##### cursor

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### points

readonly [`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:145

#### Parameters

##### p0

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

`WebGL2RenderingContext`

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
): WebGLTexture;
```

Defined in: utilities/webgl/webgl.ts:70

#### Parameters

##### gl

`WebGL2RenderingContext`

##### width

`number`

##### height

`number`

##### texIndex

`number`

##### filtering?

`number` = `GL2.NEAREST`

#### Returns

`WebGLTexture`

***

### createTextureFromArray()

```ts
function createTextureFromArray(
   gl, 
   data, 
   texIndex?, 
   components?
): WebGLTexture;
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

`WebGLTexture`

***

### cross2D()

```ts
function cross2D(a, b): number;
```

Defined in: utilities/math2d/math2d.ts:9

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`number`

***

### distinct()

```ts
function distinct(
   value, 
   index, 
   self
): boolean;
```

Defined in: utilities/array/array.ts:54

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

Defined in: utilities/math2d/math2d.ts:33

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### dot2D()

```ts
function dot2D(a, b): number;
```

Defined in: utilities/math2d/math2d.ts:5

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

`number`

##### b

`number`

#### Returns

`boolean`

***

### exportScreenshot()

```ts
function exportScreenshot(
   imageOnly?, 
   maxWidth?, 
   format?, 
   quality?
): Promise<string | false>;
```

Defined in: utilities/export/export.ts:38

#### Parameters

##### imageOnly?

`boolean` = `true`

##### maxWidth?

`number` = `512`

##### format?

`string` = `"image/jpeg"`

##### quality?

`number` = `0.85`

#### Returns

`Promise`\<`string` | `false`>

***

### exportTsvFile()

```ts
function exportTsvFile(
   imageName, 
   plotName, 
   content
): any;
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

`any`

***

### exportTxtFile()

```ts
function exportTxtFile(fileName, content): any;
```

Defined in: utilities/export/export.ts:25

#### Parameters

##### fileName

`string`

##### content

`string`

#### Returns

`any`

***

### filterProcessedColumnData()

```ts
function filterProcessedColumnData(columnData, selectedIndices): ProcessedColumnData;
```

Defined in: utilities/table/table.ts:37

#### Parameters

##### columnData

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)

##### selectedIndices

`number`\[]

#### Returns

[`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)

***

### findDeep()

```ts
function findDeep(obj, pred): any;
```

Defined in: utilities/parsing/parsing.ts:53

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
function formattedArcsec(arcsec, decimals?): string;
```

Defined in: utilities/units/units.ts:125

#### Parameters

##### arcsec

`number`

##### decimals?

`number` = `-1`

#### Returns

`string`

***

### formattedExponential()

```ts
function formattedExponential(
   val, 
   digits, 
   unit?, 
   trim?, 
   pad?
): string;
```

Defined in: utilities/units/units.ts:85

#### Parameters

##### val

`number`

##### digits

`number`

##### unit?

`string` = `""`

##### trim?

`boolean` = `true`

##### pad?

`boolean` = `false`

#### Returns

`string`

***

### formattedFrequency()

```ts
function formattedFrequency(freqGHz): string;
```

Defined in: utilities/units/units.ts:104

#### Parameters

##### freqGHz

`number`

#### Returns

`string`

***

### formattedNotation()

```ts
function formattedNotation(value): string;
```

Defined in: utilities/units/units.ts:78

#### Parameters

##### value

`number`

#### Returns

`string`

***

### frequencyFromVelocity()

```ts
function frequencyFromVelocity(velocity, refFreq): number;
```

Defined in: utilities/units/units.ts:17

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
function frequencyStringFromVelocity(velocity, refFreq): string;
```

Defined in: utilities/units/units.ts:21

#### Parameters

##### velocity

`number`

##### refFreq

`number`

#### Returns

`string`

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

### genColorFromIndex()

```ts
function genColorFromIndex(index): any;
```

Defined in: utilities/color/color.ts:79

#### Parameters

##### index

`number`

#### Returns

`any`

***

### getAngleInRad()

```ts
function getAngleInRad(arcsec): number;
```

Defined in: utilities/units/units.ts:120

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

Defined in: utilities/wcs/wcs.ts:198

#### Parameters

##### astTransform

`FrameSet`

##### centerReferenceImage

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### radA

`number`

##### radB

`number`

##### rotation

`number`

##### targetVertexCount

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### getApproximatePolygonPoints()

```ts
function getApproximatePolygonPoints(
   astTransform, 
   controlPoints, 
   targetVertexCount, 
   closed?
): Point2D[];
```

Defined in: utilities/wcs/wcs.ts:218

#### Parameters

##### astTransform

`FrameSet`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### targetVertexCount

`number`

##### closed?

`boolean` = `true`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

***

### getColorForTheme()

```ts
function getColorForTheme(color): string;
```

Defined in: utilities/color/color.ts:84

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

Defined in: utilities/color/color.ts:59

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

Defined in: utilities/color/color.ts:70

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

Defined in: utilities/parsing/parsing.ts:73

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:111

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

Defined in: utilities/wcs/wcs.ts:66

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#controlheader)>

##### queryResult

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`boolean`

***

### getHeaderNumericValue()

```ts
function getHeaderNumericValue(headerEntry): number;
```

Defined in: utilities/wcs/wcs.ts:24

#### Parameters

##### headerEntry

`any`

#### Returns

`number`

***

### getIndexByValue()

```ts
function getIndexByValue(values, targetValue): number;
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:26

#### Parameters

##### values

`number`\[]

##### targetValue

`number`

#### Returns

`number`

***

### getInitIndexMap()

```ts
function getInitIndexMap(numVisibleRows): number[];
```

Defined in: utilities/sorting/sorting.ts:60

#### Parameters

##### numVisibleRows

`number`

#### Returns

`number`\[]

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

### getPixelSize()

```ts
function getPixelSize(frame, axis): number;
```

Defined in: utilities/wcs/wcs.ts:46

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### axis

`number`

#### Returns

`number`

***

### getPixelValueFromWCS()

```ts
function getPixelValueFromWCS(astTransform, formattedWCSPoint): Point2D;
```

Defined in: utilities/wcs/wcs.ts:101

#### Parameters

##### astTransform

`FrameSet`

##### formattedWCSPoint

[`WCSPoint2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/WCSPoint2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### getReferencePixel()

```ts
function getReferencePixel(frame): Point2D;
```

Defined in: utilities/wcs/wcs.ts:40

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

[`FrameView`](https://cartavis.org/carta-frontend/5.1.0/api/models/interfaces/FrameView.md)

##### imageSize

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)\[]

***

### getShaderFromString()

```ts
function getShaderFromString(
   gl, 
   shaderScript, 
   type
): WebGLShader;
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

`WebGLShader`

***

### getShaderProgram()

```ts
function getShaderProgram(
   gl, 
   vertexShaderString, 
   pixelShaderString
): WebGLProgram;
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

`WebGLProgram`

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

Defined in: utilities/sorting/sorting.ts:6

#### Parameters

##### controlHeader

`Map`\<`string`, [`ControlHeader`](https://cartavis.org/carta-frontend/5.1.0/api/stores/index.md#controlheader)>

##### sortingInfo

###### columnName

`string`

###### sortingType

`any`

##### sortedIndexMap

`number`\[]

##### hasFilter

`boolean`

##### numVisibleRows

`number`

##### sortData

`Map`\<`number`, [`ProcessedColumnData`](https://cartavis.org/carta-frontend/5.1.0/api/utilities/interfaces/ProcessedColumnData.md)>

#### Returns

`number`\[]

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

Defined in: utilities/wcs/wcs.ts:109

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralType.md)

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

Defined in: utilities/wcs/wcs.ts:146

#### Parameters

##### srcTransform

`FrameSet`

##### destTransform

`FrameSet`

##### matchingType

[`SpectralType`](https://cartavis.org/carta-frontend/5.1.0/api/models/enumerations/SpectralType.md)

##### firstChannel

`number`

##### lastChannel

`number`

#### Returns

`number`\[]

***

### getUnformattedWCSPoint()

```ts
function getUnformattedWCSPoint(astTransform, pixelCoords): any;
```

Defined in: utilities/wcs/wcs.ts:78

#### Parameters

##### astTransform

`FrameSet`

##### pixelCoords

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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
function getValueFromArcsecString(formattedString): number;
```

Defined in: utilities/units/units.ts:156

#### Parameters

##### formattedString

`string`

#### Returns

`number`

***

### getVariablePrecision()

```ts
function getVariablePrecision(value): number;
```

Defined in: utilities/units/units.ts:50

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:6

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:54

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

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:85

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
function initWebGL(): WebGLRenderingContext;
```

Defined in: utilities/webgl/webgl.ts:98

#### Returns

`WebGLRenderingContext`

***

### initWebGL2()

```ts
function initWebGL2(): WebGL2RenderingContext;
```

Defined in: utilities/webgl/webgl.ts:108

#### Returns

`WebGL2RenderingContext`

***

### isAstBad()

```ts
function isAstBad(value): boolean;
```

Defined in: utilities/wcs/wcs.ts:190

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

Defined in: utilities/wcs/wcs.ts:194

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`boolean`

***

### isAutoColor()

```ts
function isAutoColor(color): boolean;
```

Defined in: utilities/color/color.ts:75

#### Parameters

##### color

`string`

#### Returns

`boolean`

***

### isWCSStringFormatValid()

```ts
function isWCSStringFormatValid(wcsString, format): boolean;
```

Defined in: utilities/wcs/wcs.ts:9

#### Parameters

##### wcsString

`string`

##### format

[`NumberFormatType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/NumberFormatType.md)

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

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`number`

***

### length2D()

```ts
function length2D(a): number;
```

Defined in: utilities/math2d/math2d.ts:46

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`number`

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

Defined in: utilities/math2d/math2d.ts:55

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/parsing/parsing.ts:43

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

Defined in: utilities/math2d/math2d.ts:21

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### minMax2D()

```ts
function minMax2D(points): object;
```

Defined in: utilities/math2d/math2d.ts:86

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:102

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:116

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:130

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

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### tileSize

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`number`

***

### multiply2D()

```ts
function multiply2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:29

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### normal2D()

```ts
function normal2D(a, b): Point2D;
```

Defined in: utilities/math2d/math2d.ts:37

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:50

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

### parseBoolean()

```ts
function parseBoolean(value, defaultValue): boolean;
```

Defined in: utilities/parsing/parsing.ts:16

#### Parameters

##### value

`string`

##### defaultValue

`boolean`

#### Returns

`boolean`

***

### parseNumber()

```ts
function parseNumber(val, initVal): number;
```

Defined in: utilities/parsing/parsing.ts:26

#### Parameters

##### val

`number`

##### initVal

`number`

#### Returns

`number`

***

### perpVector2D()

```ts
function perpVector2D(dir): Point2D;
```

Defined in: utilities/math2d/math2d.ts:42

#### Parameters

##### dir

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### pixelToFluxDensityUnit()

```ts
function pixelToFluxDensityUnit(pixelUnit): string;
```

Defined in: utilities/units/units.ts:175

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

Defined in: utilities/math2d/math2d.ts:218

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`number`

***

### pointDistanceSquared()

```ts
function pointDistanceSquared(p1, p2): number;
```

Defined in: utilities/math2d/math2d.ts:223

#### Parameters

##### p1

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### p2

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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
function polygonPerimeter(points, closed?): number;
```

Defined in: utilities/math2d/math2d.ts:243

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### closed?

`boolean` = `true`

#### Returns

`number`

***

### profilePreprocessing()

```ts
function profilePreprocessing(data): number[];
```

Defined in: utilities/fitting_heuristics/fitting_heuristics.ts:40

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

Defined in: utilities/math2d/math2d.ts:68

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:74

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### round2D()

```ts
function round2D(a): object;
```

Defined in: utilities/math2d/math2d.ts:261

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:25

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### s

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### scaleAboutPoint2D()

```ts
function scaleAboutPoint2D(
   point, 
   origin, 
   scale
): Point2D;
```

Defined in: utilities/math2d/math2d.ts:78

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### scale

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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

Defined in: utilities/math2d/math2d.ts:82

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### origin

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### scale

`number`

##### theta

`number`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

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
   useSmoothedBiasContrast?
): any;
```

Defined in: utilities/math/math.ts:111

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

##### alpha?

`number` = `1000`

##### gamma?

`number` = `1.5`

##### bias?

`number` = `0`

##### contrast?

`number` = `1`

##### useSmoothedBiasContrast?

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
   useSmoothedBiasContrast?
): any;
```

Defined in: utilities/math/math.ts:148

#### Parameters

##### x

`number`

##### scaling

[`FrameScaling`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FrameScaling.md)

##### alpha?

`number` = `1000`

##### gamma?

`number` = `1.5`

##### bias?

`number` = `0`

##### contrast?

`number` = `1`

##### useSmoothedBiasContrast?

`boolean` = `true`

#### Returns

`any`

***

### simplePolygonPointTest()

```ts
function simplePolygonPointTest(points, pointIndex): boolean;
```

Defined in: utilities/math2d/math2d.ts:198

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### pointIndex

`number`

#### Returns

`boolean`

***

### simplePolygonTest()

```ts
function simplePolygonTest(points): boolean;
```

Defined in: utilities/math2d/math2d.ts:175

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

Defined in: utilities/math2d/math2d.ts:17

#### Parameters

##### a

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### b

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### TileSort()

```ts
function TileSort(a, b): number;
```

Defined in: utilities/tiling/tiling.ts:5

#### Parameters

##### a

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)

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

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)

##### b

[`TileCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/TileCoordinate.md)

#### Returns

`number`

***

### toExponential()

```ts
function toExponential(val, decimals?): string;
```

Defined in: utilities/units/units.ts:29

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

Defined in: utilities/units/units.ts:38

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
function toFormattedNotationByDiff(value, delta): string;
```

Defined in: utilities/units/units.ts:70

#### Parameters

##### value

`number`

##### delta

`number`

#### Returns

`string`

***

### transformPoint()

```ts
function transformPoint(
   astTransform, 
   point, 
   forward?
): any;
```

Defined in: utilities/wcs/wcs.ts:36

#### Parameters

##### astTransform

`any`

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### forward?

`boolean` = `true`

#### Returns

`any`

***

### trimFitsComment()

```ts
function trimFitsComment(val): string;
```

Defined in: utilities/parsing/parsing.ts:34

#### Parameters

##### val

`string`

#### Returns

`string`

***

### trimTrailingDecimals()

```ts
function trimTrailingDecimals(value): string;
```

Defined in: utilities/units/units.ts:46

#### Parameters

##### value

`string`

#### Returns

`string`

***

### velocityFromFrequency()

```ts
function velocityFromFrequency(freq, refFreq): number;
```

Defined in: utilities/units/units.ts:5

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
function velocityStringFromFrequency(freq, refFreq): string;
```

Defined in: utilities/units/units.ts:9

#### Parameters

##### freq

`number`

##### refFreq

`number`

#### Returns

`string`

***

### wavelengthToFrequency()

```ts
function wavelengthToFrequency(meter): number;
```

Defined in: utilities/units/units.ts:148

#### Parameters

##### meter

`number`

#### Returns

`number`
