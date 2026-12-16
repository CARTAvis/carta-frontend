> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: CompassAnnotationStore

Defined in: stores/Frame/AnnotationStore.ts:204

## Extends

- [`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

## Constructors

### Constructor

```ts
new CompassAnnotationStore(
   backendService, 
   fileId, 
   activeFrame, 
   controlPoints, 
   regionType, 
   regionId?, 
   rotation?, 
   name?, 
   color?, 
   lineWidth?, 
   dashLength?
): CompassAnnotationStore;
```

Defined in: stores/Frame/AnnotationStore.ts:218

#### Parameters

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/api/services/classes/BackendService.md)

##### fileId

`number`

##### activeFrame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### regionType

`RegionType`

##### regionId?

`number` = `-1`

##### rotation?

`number` = `0`

##### name?

`string` = `""`

##### color?

`string` = `Colors.TURQUOISE5`

##### lineWidth?

`number` = `2`

##### dashLength?

`number` = `0`

#### Returns

`CompassAnnotationStore`

#### Overrides

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`constructor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#constructor)

## Properties

### activeFrame

```ts
activeFrame: FrameStore;
```

Defined in: stores/Frame/Region/RegionStore.ts:66

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`activeFrame`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#activeframe)

***

### color

```ts
color: string = "";
```

Defined in: stores/Frame/Region/RegionStore.ts:53

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`color`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#color)

***

### controlPoints

```ts
controlPoints: Point2D[] = [];
```

Defined in: stores/Frame/Region/RegionStore.ts:59

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`controlPoints`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#controlpoints)

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: stores/Frame/Region/RegionStore.ts:57

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`coordinate`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#coordinate)

***

### dashLength

```ts
dashLength: number = 0;
```

Defined in: stores/Frame/Region/RegionStore.ts:55

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`dashLength`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#dashlength)

***

### eastLabel

```ts
eastLabel: string = "E";
```

Defined in: stores/Frame/AnnotationStore.ts:207

***

### eastTextOffset

```ts
eastTextOffset: Point2D;
```

Defined in: stores/Frame/AnnotationStore.ts:214

***

### fileId

```ts
readonly fileId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:50

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`fileId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#fileid)

***

### font

```ts
font: Font = Font.HELVETICA;
```

Defined in: stores/Frame/AnnotationStore.ts:210

***

### fontSize

```ts
fontSize: number = 20;
```

Defined in: stores/Frame/AnnotationStore.ts:208

***

### fontStyle

```ts
fontStyle: FontStyle = FontStyle.NORMAL;
```

Defined in: stores/Frame/AnnotationStore.ts:209

***

### hasEastArrowhead

```ts
hasEastArrowhead: boolean = true;
```

Defined in: stores/Frame/AnnotationStore.ts:216

***

### hasNorthArrowhead

```ts
hasNorthArrowhead: boolean = true;
```

Defined in: stores/Frame/AnnotationStore.ts:215

***

### isCreating

```ts
isCreating: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:62

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isCreating`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#iscreating)

***

### isEditing

```ts
isEditing: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:61

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isEditing`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isediting)

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:63

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isLocked`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#islocked)

***

### isSimplePolygon

```ts
isSimplePolygon: boolean = true;
```

Defined in: stores/Frame/Region/RegionStore.ts:65

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isSimplePolygon`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#issimplepolygon)

***

### length

```ts
length: number = 100;
```

Defined in: stores/Frame/AnnotationStore.ts:205

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: stores/Frame/Region/RegionStore.ts:67

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`lineRegionSampleWidth`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#lineregionsamplewidth)

***

### lineWidth

```ts
lineWidth: number = 2;
```

Defined in: stores/Frame/Region/RegionStore.ts:54

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`lineWidth`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#linewidth)

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:79

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`modifiedTimestamp`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#modifiedtimestamp)

***

### name

```ts
name: string = "";
```

Defined in: stores/Frame/Region/RegionStore.ts:52

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`name`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#name)

***

### northLabel

```ts
northLabel: string = "N";
```

Defined in: stores/Frame/AnnotationStore.ts:206

***

### northTextOffset

```ts
northTextOffset: Point2D;
```

Defined in: stores/Frame/AnnotationStore.ts:213

***

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: stores/Frame/Region/RegionStore.ts:64

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`opacity`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#opacity)

***

### pointerLength

```ts
pointerLength: number = 10;
```

Defined in: stores/Frame/AnnotationStore.ts:212

***

### pointerWidth

```ts
pointerWidth: number = 10;
```

Defined in: stores/Frame/AnnotationStore.ts:211

***

### regionId

```ts
regionId: number = -1;
```

Defined in: stores/Frame/Region/RegionStore.ts:51

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`regionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#regionid)

***

### regionType

```ts
regionType: RegionType = CARTA.RegionType.POINT;
```

Defined in: stores/Frame/Region/RegionStore.ts:56

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`regionType`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#regiontype)

***

### rotation

```ts
rotation: number = 0;
```

Defined in: stores/Frame/Region/RegionStore.ts:60

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`rotation`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#rotation)

***

### selectedPointIndex

```ts
selectedPointIndex: number = -1;
```

Defined in: stores/Frame/Region/RegionStore.ts:68

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`selectedPointIndex`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#selectedpointindex)

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:185

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`AVAILABLE_ANNOTATION_TYPES`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#available_annotation_types)

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:176

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`AVAILABLE_REGION_TYPES`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#available_region_types)

***

### MAX_DASH_LENGTH

```ts
readonly static MAX_DASH_LENGTH: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:72

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`MAX_DASH_LENGTH`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#max_dash_length)

***

### MAX_LABEL_OFFSET

```ts
readonly static MAX_LABEL_OFFSET: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:75

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`MAX_LABEL_OFFSET`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#max_label_offset)

***

### MAX_LINE_WIDTH

```ts
readonly static MAX_LINE_WIDTH: 10 = 10;
```

Defined in: stores/Frame/Region/RegionStore.ts:71

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`MAX_LINE_WIDTH`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#max_line_width)

***

### MIN_LABEL_OFFSET

```ts
readonly static MIN_LABEL_OFFSET: -50 = -50;
```

Defined in: stores/Frame/Region/RegionStore.ts:74

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`MIN_LABEL_OFFSET`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#min_label_offset)

***

### MIN_LINE_WIDTH

```ts
readonly static MIN_LINE_WIDTH: 0.5 = 0.5;
```

Defined in: stores/Frame/Region/RegionStore.ts:70

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`MIN_LINE_WIDTH`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#min_line_width)

***

### TARGET_VERTEX_COUNT

```ts
readonly static TARGET_VERTEX_COUNT: 200 = 200;
```

Defined in: stores/Frame/Region/RegionStore.ts:73

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`TARGET_VERTEX_COUNT`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#target_vertex_count)

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:259

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`boundingBox`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#boundingbox)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:284

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`boundingBoxArea`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#boundingboxarea)

***

### canSelectPoint

#### Get Signature

```ts
get canSelectPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:370

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`canSelectPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#canselectpoint)

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:214

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`center`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#center)

***

### hasSelectedPoint

#### Get Signature

```ts
get hasSelectedPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:426

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`hasSelectedPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#hasselectedpoint)

***

### hasSelectedRotationPoint

#### Get Signature

```ts
get hasSelectedRotationPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:422

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`hasSelectedRotationPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#hasselectedrotationpoint)

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:336

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isAnnotation`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isannotation)

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:289

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isClosedRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isclosedregion)

***

### isCompassRegion

#### Get Signature

```ts
get isCompassRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:404

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isCompassRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#iscompassregion)

***

### isLineLikeRegion

#### Get Signature

```ts
get isLineLikeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:392

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isLineLikeRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#islinelikeregion)

***

### isPointSelectionSupported

#### Get Signature

```ts
get isPointSelectionSupported(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:366

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isPointSelectionSupported`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#ispointselectionsupported)

***

### isPolygonalRegion

#### Get Signature

```ts
get isPolygonalRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:400

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isPolygonalRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#ispolygonalregion)

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:357

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isPreviewCut`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#ispreviewcut)

***

### isRotationSelectableLineLikeRegion

#### Get Signature

```ts
get isRotationSelectableLineLikeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:396

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isRotationSelectableLineLikeRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isrotationselectablelinelikeregion)

***

### isSimpleShapeRegion

#### Get Signature

```ts
get isSimpleShapeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:388

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isSimpleShapeRegion`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#issimpleshaperegion)

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:210

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isTemporary`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#istemporary)

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:302

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isValid`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isvalid)

***

### isVisible

#### Get Signature

```ts
get isVisible(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:408

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isVisible`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isvisible)

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:340

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`nameString`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#namestring)

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:353

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`regionProperties`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#regionproperties)

***

### rotationPointIndex

#### Get Signature

```ts
get rotationPointIndex(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:412

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`rotationPointIndex`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#rotationpointindex)

***

### selectablePointCount

#### Get Signature

```ts
get selectablePointCount(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:374

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`selectablePointCount`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#selectablepointcount)

***

### size

#### Get Signature

```ts
get size(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:225

Returns the sizes of regions and annotations. For line regions and annotations, vector annotations, and ruler annotations, returns x and y absolute displacements.

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

The x and y size components.

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`size`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#size)

***

### visualOpacity

#### Get Signature

```ts
get visualOpacity(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:120

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`visualOpacity`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#visualopacity)

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:250

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`wcsSize`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#wcssize)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:716

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`beginCreating`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#begincreating)

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:741

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`beginEditing`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#beginediting)

***

### deselectPoint()

```ts
deselectPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:782

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`deselectPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#deselectpoint)

***

### endCreating()

```ts
endCreating(): Generator<Promise<ISetRegionAck>, void, unknown>;
```

Defined in: stores/Frame/Region/RegionStore.ts:721

#### Returns

`Generator`\<`Promise`\<`ISetRegionAck`>, `void`, `unknown`>

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`endCreating`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#endcreating)

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:745

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`endEditing`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#endediting)

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:877

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`focusCenter`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#focuscenter)

***

### getAnnotationStyles()

```ts
getAnnotationStyles(): object;
```

Defined in: stores/Frame/AnnotationStore.ts:354

#### Returns

`object`

##### eastTextOffset

```ts
eastTextOffset: Point2D;
```

##### font

```ts
font: Font;
```

##### fontSize

```ts
fontSize: number;
```

##### fontStyle

```ts
fontStyle: FontStyle;
```

##### isEastArrow

```ts
isEastArrow: boolean;
```

##### isNorthArrow

```ts
isNorthArrow: boolean;
```

##### length

```ts
length: number;
```

##### northTextOffset

```ts
northTextOffset: Point2D;
```

##### pointerLength

```ts
pointerLength: number;
```

##### pointerWidth

```ts
pointerWidth: number;
```

##### textLabel0

```ts
textLabel0: string;
```

##### textLabel1

```ts
textLabel1: string;
```

***

### getAnnotationStylesForExport()

```ts
getAnnotationStylesForExport(): object;
```

Defined in: stores/Frame/AnnotationStore.ts:371

#### Returns

`object`

##### coordinateSystem

```ts
coordinateSystem: string = "PIXEL";
```

##### font

```ts
font: Font;
```

##### fontSize

```ts
fontSize: number;
```

##### fontStyle

```ts
fontStyle: FontStyle;
```

##### isEastArrow

```ts
isEastArrow: boolean;
```

##### isNorthArrow

```ts
isNorthArrow: boolean;
```

##### textLabel0

```ts
textLabel0: string;
```

##### textLabel1

```ts
textLabel1: string;
```

***

### getCompassApproximation()

```ts
getCompassApproximation(
   wcsInfo, 
   isSpatiallyMatched?, 
   spatialTransform?
): object;
```

Defined in: stores/Frame/AnnotationStore.ts:327

#### Parameters

##### wcsInfo

`FrameSet`

##### isSpatiallyMatched?

`boolean`

##### spatialTransform?

`any`

#### Returns

`object`

##### eastApproximatePoints

```ts
eastApproximatePoints: number[];
```

##### northApproximatePoints

```ts
northApproximatePoints: number[];
```

***

### getRegionApproximation()

```ts
getRegionApproximation(astTransform): Point2D[];
```

Defined in: stores/Frame/Region/RegionStore.ts:430

#### Parameters

##### astTransform

`Mapping`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`getRegionApproximation`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#getregionapproximation)

***

### initializeStyles()

```ts
initializeStyles(annotationStyles): void;
```

Defined in: stores/Frame/AnnotationStore.ts:384

#### Parameters

##### annotationStyles

###### eastTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

###### font

[`Font`](https://cartavis.org/carta-frontend/api/enums/enumerations/Font.md)

###### fontSize

`number`

###### fontStyle

[`FontStyle`](https://cartavis.org/carta-frontend/api/enums/enumerations/FontStyle.md)

###### isEastArrow

`boolean`

###### isNorthArrow

`boolean`

###### length

`number`

###### northTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

###### pointerLength

`number`

###### pointerWidth

`number`

###### textLabel0

`string`

###### textLabel1

`string`

#### Returns

`void`

***

### moveSelectedPoint()

```ts
moveSelectedPoint(deltaX, deltaY): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:828

#### Parameters

##### deltaX

`number`

##### deltaY

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`moveSelectedPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#moveselectedpoint)

***

### removeControlPoint()

```ts
removeControlPoint(
   index, 
   shouldSkipUpdate?, 
   hasShapeChanged?
): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:632

#### Parameters

##### index

`number`

##### shouldSkipUpdate?

`boolean` = `false`

##### hasShapeChanged?

`boolean` = `true`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`removeControlPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#removecontrolpoint)

***

### removeSelectedPoint()

```ts
removeSelectedPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:643

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`removeSelectedPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#removeselectedpoint)

***

### rotateSelectedPoint()

```ts
rotateSelectedPoint(deltaDegrees): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:851

#### Parameters

##### deltaDegrees

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`rotateSelectedPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#rotateselectedpoint)

***

### selectNextPoint()

```ts
selectNextPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:786

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`selectNextPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#selectnextpoint)

***

### selectPoint()

```ts
selectPoint(index): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:776

#### Parameters

##### index

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`selectPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#selectpoint)

***

### selectPreviousPoint()

```ts
selectPreviousPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:790

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`selectPreviousPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#selectpreviouspoint)

***

### setCenter()

```ts
setCenter(p, shouldSkipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:521

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setCenter`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setcenter)

***

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:692

#### Parameters

##### color

`string`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setColor`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setcolor)

***

### setControlPoint()

```ts
setControlPoint(
   index, 
   p, 
   shouldSkipUpdate?
): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:573

#### Parameters

##### index

`number`

##### p

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setControlPoint`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setcontrolpoint)

***

### setControlPoints()

```ts
setControlPoints(
   points, 
   shouldSkipUpdate?, 
   hasShapeChanged?
): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:598

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### shouldSkipUpdate?

`boolean` = `false`

##### hasShapeChanged?

`boolean` = `true`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setControlPoints`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setcontrolpoints)

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:888

#### Parameters

##### coordinate

[`CoordinateMode`](https://cartavis.org/carta-frontend/api/enums/enumerations/CoordinateMode.md)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setCoordinate`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setcoordinate)

***

### setDashLength()

```ts
setDashLength(dashLength): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:708

#### Parameters

##### dashLength

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setDashLength`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setdashlength)

***

### setEastArrowhead()

```ts
setEastArrowhead(hasEastArrowhead): void;
```

Defined in: stores/Frame/AnnotationStore.ts:322

#### Parameters

##### hasEastArrowhead

`boolean`

#### Returns

`void`

***

### setEastTextOffset()

```ts
setEastTextOffset(
   offset, 
   isX, 
   shouldSkipTimestampUpdate?
): void;
```

Defined in: stores/Frame/AnnotationStore.ts:306

#### Parameters

##### offset

`number`

##### isX

`boolean`

##### shouldSkipTimestampUpdate?

`boolean` = `false`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/Frame/AnnotationStore.ts:268

#### Parameters

##### font

[`Font`](https://cartavis.org/carta-frontend/api/enums/enumerations/Font.md)

#### Returns

`void`

***

### setFontSize()

```ts
setFontSize(fontSize): void;
```

Defined in: stores/Frame/AnnotationStore.ts:246

#### Parameters

##### fontSize

`number`

#### Returns

`void`

***

### setFontStyle()

```ts
setFontStyle(fontStyle): void;
```

Defined in: stores/Frame/AnnotationStore.ts:251

#### Parameters

##### fontStyle

`string`

#### Returns

`void`

***

### setLabel()

```ts
setLabel(label, isNorth): void;
```

Defined in: stores/Frame/AnnotationStore.ts:237

#### Parameters

##### label

`string`

##### isNorth

`boolean`

#### Returns

`void`

***

### setLength()

```ts
setLength(length, shouldSkipUpdate?): void;
```

Defined in: stores/Frame/AnnotationStore.ts:283

#### Parameters

##### length

`number`

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(lineWidth): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:700

#### Parameters

##### lineWidth

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setLineWidth`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setlinewidth)

***

### setLocked()

```ts
setLocked(isLocked): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:756

#### Parameters

##### isLocked

`boolean`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setLocked`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setlocked)

***

### setName()

```ts
setName(name): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:687

#### Parameters

##### name

`string`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setName`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setname)

***

### setNorthArrowhead()

```ts
setNorthArrowhead(hasNorthArrowhead): void;
```

Defined in: stores/Frame/AnnotationStore.ts:317

#### Parameters

##### hasNorthArrowhead

`boolean`

#### Returns

`void`

***

### setNorthTextOffset()

```ts
setNorthTextOffset(
   offset, 
   isX, 
   shouldSkipTimestampUpdate?
): void;
```

Defined in: stores/Frame/AnnotationStore.ts:295

#### Parameters

##### offset

`number`

##### isX

`boolean`

##### shouldSkipTimestampUpdate?

`boolean` = `false`

#### Returns

`void`

***

### setOpacity()

```ts
setOpacity(opacity): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:770

#### Parameters

##### opacity

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setOpacity`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setopacity)

***

### setPointerLength()

```ts
setPointerLength(length): void;
```

Defined in: stores/Frame/AnnotationStore.ts:278

#### Parameters

##### length

`number`

#### Returns

`void`

***

### setPointerWidth()

```ts
setPointerWidth(width): void;
```

Defined in: stores/Frame/AnnotationStore.ts:273

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(id): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:515

#### Parameters

##### id

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setregionid)

***

### setRotation()

```ts
setRotation(angle, shouldSkipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:662

#### Parameters

##### angle

`number`

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setRotation`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setrotation)

***

### setSize()

```ts
setSize(p, shouldSkipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:558

Sets the size for regions and annotations

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

Specifies the x and y size components.
For line regions and annotations, vector annotations, and ruler annotations, the function sets the new start and end positions while keeping the rotation within the same quadrant.

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setSize`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setsize)

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:762

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`setVisible`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#setvisible)

***

### toggleLock()

```ts
toggleLock(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:750

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`toggleLock`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#togglelock)

***

### toggleVisible()

```ts
toggleVisible(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:766

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`toggleVisible`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#togglevisible)

***

### translate()

```ts
translate(delta, shouldSkipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:537

#### Parameters

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`translate`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#translate)

***

### isRegionCustomIcon()

```ts
static isRegionCustomIcon(regionType): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:130

#### Parameters

##### regionType

`RegionType`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isRegionCustomIcon`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isregioncustomicon)

***

### isRegionDashLengthValid()

```ts
static isRegionDashLengthValid(regionDashLength): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:206

#### Parameters

##### regionDashLength

`number`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isRegionDashLengthValid`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isregiondashlengthvalid)

***

### isRegionLineWidthValid()

```ts
static isRegionLineWidthValid(regionLineWidth): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:202

#### Parameters

##### regionLineWidth

`number`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isRegionLineWidthValid`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isregionlinewidthvalid)

***

### isRegionTypeValid()

```ts
static isRegionTypeValid(regionType): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:198

#### Parameters

##### regionType

`RegionType`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`isRegionTypeValid`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#isregiontypevalid)

***

### regionIconString()

```ts
static regionIconString(regionType): any;
```

Defined in: stores/Frame/Region/RegionStore.ts:143

#### Parameters

##### regionType

`RegionType`

#### Returns

`any`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`regionIconString`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#regioniconstring)

***

### regionTypeString()

```ts
static regionTypeString(regionType): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:81

#### Parameters

##### regionType

`RegionType`

#### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md).[`regionTypeString`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md#regiontypestring)
