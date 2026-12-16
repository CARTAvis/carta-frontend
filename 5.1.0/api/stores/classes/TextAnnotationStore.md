> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: TextAnnotationStore

Defined in: stores/Frame/AnnotationStore.ts:84

## Extends

- [`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

## Constructors

### Constructor

```ts
new TextAnnotationStore(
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
): TextAnnotationStore;
```

Defined in: stores/Frame/AnnotationStore.ts:91

#### Parameters

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/BackendService.md)

##### fileId

`number`

##### activeFrame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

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

`TextAnnotationStore`

#### Overrides

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`constructor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#constructor)

## Properties

### activeFrame

```ts
activeFrame: FrameStore;
```

Defined in: stores/Frame/Region/RegionStore.ts:36

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`activeFrame`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#activeframe)

***

### color

```ts
color: string;
```

Defined in: stores/Frame/Region/RegionStore.ts:24

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`color`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#color)

***

### controlPoints

```ts
controlPoints: Point2D[];
```

Defined in: stores/Frame/Region/RegionStore.ts:30

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`controlPoints`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#controlpoints)

***

### coordinate

```ts
coordinate: CoordinateMode;
```

Defined in: stores/Frame/Region/RegionStore.ts:28

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`coordinate`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#coordinate)

***

### creating

```ts
creating: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:33

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`creating`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#creating)

***

### dashLength

```ts
dashLength: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:26

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`dashLength`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#dashlength)

***

### editing

```ts
editing: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:32

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`editing`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#editing)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:21

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`fileId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#fileid)

***

### font

```ts
font: Font = Font.HELVETICA;
```

Defined in: stores/Frame/AnnotationStore.ts:88

***

### fontSize

```ts
fontSize: number = 20;
```

Defined in: stores/Frame/AnnotationStore.ts:86

***

### fontStyle

```ts
fontStyle: FontStyle = FontStyle.NORMAL;
```

Defined in: stores/Frame/AnnotationStore.ts:87

***

### isSimplePolygon

```ts
isSimplePolygon: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:35

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isSimplePolygon`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#issimplepolygon)

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: stores/Frame/Region/RegionStore.ts:37

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`lineRegionSampleWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#lineregionsamplewidth)

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:25

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`lineWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#linewidth)

***

### locked

```ts
locked: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:34

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`locked`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#locked)

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:48

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`modifiedTimestamp`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#modifiedtimestamp)

***

### name

```ts
name: string;
```

Defined in: stores/Frame/Region/RegionStore.ts:23

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`name`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#name)

***

### position

```ts
position: TextAnnotationPosition = CARTA.TextAnnotationPosition.CENTER;
```

Defined in: stores/Frame/AnnotationStore.ts:89

***

### regionId

```ts
regionId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:22

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`regionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#regionid)

***

### regionType

```ts
regionType: RegionType;
```

Defined in: stores/Frame/Region/RegionStore.ts:27

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`regionType`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#regiontype)

***

### rotation

```ts
rotation: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:31

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`rotation`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#rotation)

***

### text

```ts
text: string = "Double click to edit text";
```

Defined in: stores/Frame/AnnotationStore.ts:85

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:144

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`AVAILABLE_ANNOTATION_TYPES`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#available_annotation_types)

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:135

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`AVAILABLE_REGION_TYPES`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#available_region_types)

***

### MAX_DASH_LENGTH

```ts
readonly static MAX_DASH_LENGTH: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:41

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`MAX_DASH_LENGTH`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#max_dash_length)

***

### MAX_LABEL_OFFSET

```ts
readonly static MAX_LABEL_OFFSET: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:44

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`MAX_LABEL_OFFSET`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#max_label_offset)

***

### MAX_LINE_WIDTH

```ts
readonly static MAX_LINE_WIDTH: 10 = 10;
```

Defined in: stores/Frame/Region/RegionStore.ts:40

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`MAX_LINE_WIDTH`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#max_line_width)

***

### MIN_LABEL_OFFSET

```ts
readonly static MIN_LABEL_OFFSET: -50 = -50;
```

Defined in: stores/Frame/Region/RegionStore.ts:43

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`MIN_LABEL_OFFSET`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#min_label_offset)

***

### MIN_LINE_WIDTH

```ts
readonly static MIN_LINE_WIDTH: 0.5 = 0.5;
```

Defined in: stores/Frame/Region/RegionStore.ts:39

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`MIN_LINE_WIDTH`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#min_line_width)

***

### TARGET_VERTEX_COUNT

```ts
readonly static TARGET_VERTEX_COUNT: 200 = 200;
```

Defined in: stores/Frame/Region/RegionStore.ts:42

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`TARGET_VERTEX_COUNT`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#target_vertex_count)

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:240

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`boundingBox`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#boundingbox)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:265

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`boundingBoxArea`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#boundingboxarea)

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:173

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`center`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#center)

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:317

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isAnnotation`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isannotation)

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:270

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isClosedRegion`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isclosedregion)

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:338

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isPreviewCut`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#ispreviewcut)

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:169

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isTemporary`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#istemporary)

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:283

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`isValid`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isvalid)

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:321

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`nameString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#namestring)

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:334

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`regionProperties`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#regionproperties)

***

### size

#### Get Signature

```ts
get size(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:207

Returns the sizes of regions and annotations. For line regions and annotations, vector annotations, and ruler annotations, returns x and y absolute displacements.

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

The x and y size components.

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`size`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#size)

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:232

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`wcsSize`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#wcssize)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:626

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`beginCreating`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#begincreating)

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:651

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`beginEditing`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#beginediting)

***

### endCreating()

```ts
endCreating(): Generator<Promise<ISetRegionAck>, void, unknown>;
```

Defined in: stores/Frame/Region/RegionStore.ts:631

#### Returns

`Generator`\<`Promise`\<`ISetRegionAck`>, `void`, `unknown`>

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`endCreating`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#endcreating)

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:655

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`endEditing`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#endediting)

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:672

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`focusCenter`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#focuscenter)

***

### getAnnotationStyles()

```ts
getAnnotationStyles(): object;
```

Defined in: stores/Frame/AnnotationStore.ts:146

#### Returns

`object`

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

##### textLabel0

```ts
textLabel0: string;
```

##### textPosition

```ts
textPosition: TextAnnotationPosition;
```

***

### getAnnotationStylesForExport()

```ts
getAnnotationStylesForExport(): object;
```

Defined in: stores/Frame/AnnotationStore.ts:156

#### Returns

`object`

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

##### textLabel0

```ts
textLabel0: string;
```

##### textPosition

```ts
textPosition: TextAnnotationPosition;
```

***

### getRegionApproximation()

```ts
getRegionApproximation(astTransform): Point2D[];
```

Defined in: stores/Frame/Region/RegionStore.ts:384

#### Parameters

##### astTransform

`Mapping`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`getRegionApproximation`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#getregionapproximation)

***

### initializeStyles()

```ts
initializeStyles(annotationStyles): void;
```

Defined in: stores/Frame/AnnotationStore.ts:166

#### Parameters

##### annotationStyles

###### font

[`Font`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/Font.md)

###### fontSize

`number`

###### fontStyle

[`FontStyle`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/FontStyle.md)

###### textLabel0

`string`

###### textPosition

`TextAnnotationPosition`

#### Returns

`void`

***

### setCenter()

```ts
setCenter(p, skipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:473

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### skipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setCenter`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setcenter)

***

### setColor()

```ts
setColor(color): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:602

#### Parameters

##### color

`string`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setColor`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setcolor)

***

### setControlPoint()

```ts
setControlPoint(
   index, 
   p, 
   skipUpdate?
): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:511

#### Parameters

##### index

`number`

##### p

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### skipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setControlPoint`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setcontrolpoint)

***

### setControlPoints()

```ts
setControlPoints(
   points, 
   skipUpdate?, 
   shapeChanged?
): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:532

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### skipUpdate?

`boolean` = `false`

##### shapeChanged?

`boolean` = `true`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setControlPoints`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setcontrolpoints)

***

### setCoordinate()

```ts
setCoordinate(coordinate): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:683

#### Parameters

##### coordinate

[`CoordinateMode`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/CoordinateMode.md)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setCoordinate`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setcoordinate)

***

### setDashLength()

```ts
setDashLength(dashLength): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:618

#### Parameters

##### dashLength

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setDashLength`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setdashlength)

***

### setFont()

```ts
setFont(font): void;
```

Defined in: stores/Frame/AnnotationStore.ts:136

#### Parameters

##### font

[`Font`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/Font.md)

#### Returns

`void`

***

### setFontSize()

```ts
setFontSize(fontSize): void;
```

Defined in: stores/Frame/AnnotationStore.ts:114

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

Defined in: stores/Frame/AnnotationStore.ts:119

#### Parameters

##### fontStyle

`string`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(lineWidth): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:610

#### Parameters

##### lineWidth

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setLineWidth`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setlinewidth)

***

### setLocked()

```ts
setLocked(locked): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:666

#### Parameters

##### locked

`boolean`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setLocked`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setlocked)

***

### setName()

```ts
setName(name): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:597

#### Parameters

##### name

`string`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setName`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setname)

***

### setPosition()

```ts
setPosition(position): void;
```

Defined in: stores/Frame/AnnotationStore.ts:141

#### Parameters

##### position

`TextAnnotationPosition`

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(id): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:469

#### Parameters

##### id

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setregionid)

***

### setRotation()

```ts
setRotation(angle, skipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:572

#### Parameters

##### angle

`number`

##### skipUpdate?

`boolean` = `false`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setRotation`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setrotation)

***

### setSize()

```ts
setSize(p, skipUpdate?): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:496

Sets the size for regions and annotations

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

Specifies the x and y size components.
For line regions and annotations, vector annotations, and ruler annotations, the function sets the new start and end positions while keeping the rotation within the same quadrant.

##### skipUpdate?

`boolean` = `false`

Whether to update the changes with the backend.

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`setSize`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#setsize)

***

### setText()

```ts
setText(text): void;
```

Defined in: stores/Frame/AnnotationStore.ts:109

#### Parameters

##### text

`string`

#### Returns

`void`

***

### toggleLock()

```ts
toggleLock(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:660

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`toggleLock`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#togglelock)

***

### GetRegionProperties()

```ts
static GetRegionProperties(
   regionType, 
   controlPoints, 
   rotation
): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:347

#### Parameters

##### regionType

`RegionType`

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### rotation

`number`

#### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`GetRegionProperties`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#getregionproperties)

***

### IsRegionCustomIcon()

```ts
static IsRegionCustomIcon(regionType): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:89

#### Parameters

##### regionType

`RegionType`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`IsRegionCustomIcon`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isregioncustomicon)

***

### IsRegionDashLengthValid()

```ts
static IsRegionDashLengthValid(regionDashLength): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:165

#### Parameters

##### regionDashLength

`number`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`IsRegionDashLengthValid`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isregiondashlengthvalid)

***

### IsRegionLineWidthValid()

```ts
static IsRegionLineWidthValid(regionLineWidth): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:161

#### Parameters

##### regionLineWidth

`number`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`IsRegionLineWidthValid`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isregionlinewidthvalid)

***

### IsRegionTypeValid()

```ts
static IsRegionTypeValid(regionType): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:157

#### Parameters

##### regionType

`RegionType`

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`IsRegionTypeValid`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#isregiontypevalid)

***

### RegionIconString()

```ts
static RegionIconString(regionType): any;
```

Defined in: stores/Frame/Region/RegionStore.ts:102

#### Parameters

##### regionType

`RegionType`

#### Returns

`any`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`RegionIconString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#regioniconstring)

***

### RegionTypeString()

```ts
static RegionTypeString(regionType): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:50

#### Parameters

##### regionType

`RegionType`

#### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md).[`RegionTypeString`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md#regiontypestring)
