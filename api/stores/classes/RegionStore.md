> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

# Class: RegionStore

Defined in: stores/Frame/Region/RegionStore.ts:49

## Extended by

- [`PointAnnotationStore`](https://cartavis.org/carta-frontend/api/stores/classes/PointAnnotationStore.md)
- [`TextAnnotationStore`](https://cartavis.org/carta-frontend/api/stores/classes/TextAnnotationStore.md)
- [`VectorAnnotationStore`](https://cartavis.org/carta-frontend/api/stores/classes/VectorAnnotationStore.md)
- [`CompassAnnotationStore`](https://cartavis.org/carta-frontend/api/stores/classes/CompassAnnotationStore.md)
- [`RulerAnnotationStore`](https://cartavis.org/carta-frontend/api/stores/classes/RulerAnnotationStore.md)

## Constructors

### Constructor

```ts
new RegionStore(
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
): RegionStore;
```

Defined in: stores/Frame/Region/RegionStore.ts:468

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

`RegionStore`

## Properties

### activeFrame

```ts
activeFrame: FrameStore;
```

Defined in: stores/Frame/Region/RegionStore.ts:66

***

### color

```ts
color: string = "";
```

Defined in: stores/Frame/Region/RegionStore.ts:53

***

### controlPoints

```ts
controlPoints: Point2D[] = [];
```

Defined in: stores/Frame/Region/RegionStore.ts:59

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: stores/Frame/Region/RegionStore.ts:57

***

### dashLength

```ts
dashLength: number = 0;
```

Defined in: stores/Frame/Region/RegionStore.ts:55

***

### fileId

```ts
readonly fileId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:50

***

### isCreating

```ts
isCreating: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:62

***

### isEditing

```ts
isEditing: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:61

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:63

***

### isSimplePolygon

```ts
isSimplePolygon: boolean = true;
```

Defined in: stores/Frame/Region/RegionStore.ts:65

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: stores/Frame/Region/RegionStore.ts:67

***

### lineWidth

```ts
lineWidth: number = 2;
```

Defined in: stores/Frame/Region/RegionStore.ts:54

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:79

***

### name

```ts
name: string = "";
```

Defined in: stores/Frame/Region/RegionStore.ts:52

***

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: stores/Frame/Region/RegionStore.ts:64

***

### regionId

```ts
regionId: number = -1;
```

Defined in: stores/Frame/Region/RegionStore.ts:51

***

### regionType

```ts
regionType: RegionType = CARTA.RegionType.POINT;
```

Defined in: stores/Frame/Region/RegionStore.ts:56

***

### rotation

```ts
rotation: number = 0;
```

Defined in: stores/Frame/Region/RegionStore.ts:60

***

### selectedPointIndex

```ts
selectedPointIndex: number = -1;
```

Defined in: stores/Frame/Region/RegionStore.ts:68

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:185

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:176

***

### MAX_DASH_LENGTH

```ts
readonly static MAX_DASH_LENGTH: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:72

***

### MAX_LABEL_OFFSET

```ts
readonly static MAX_LABEL_OFFSET: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:75

***

### MAX_LINE_WIDTH

```ts
readonly static MAX_LINE_WIDTH: 10 = 10;
```

Defined in: stores/Frame/Region/RegionStore.ts:71

***

### MIN_LABEL_OFFSET

```ts
readonly static MIN_LABEL_OFFSET: -50 = -50;
```

Defined in: stores/Frame/Region/RegionStore.ts:74

***

### MIN_LINE_WIDTH

```ts
readonly static MIN_LINE_WIDTH: 0.5 = 0.5;
```

Defined in: stores/Frame/Region/RegionStore.ts:70

***

### TARGET_VERTEX_COUNT

```ts
readonly static TARGET_VERTEX_COUNT: 200 = 200;
```

Defined in: stores/Frame/Region/RegionStore.ts:73

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:259

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:284

##### Returns

`number`

***

### canSelectPoint

#### Get Signature

```ts
get canSelectPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:370

##### Returns

`boolean`

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:214

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

***

### hasSelectedPoint

#### Get Signature

```ts
get hasSelectedPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:426

##### Returns

`boolean`

***

### hasSelectedRotationPoint

#### Get Signature

```ts
get hasSelectedRotationPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:422

##### Returns

`boolean`

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:336

##### Returns

`boolean`

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:289

##### Returns

`boolean`

***

### isCompassRegion

#### Get Signature

```ts
get isCompassRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:404

##### Returns

`boolean`

***

### isLineLikeRegion

#### Get Signature

```ts
get isLineLikeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:392

##### Returns

`boolean`

***

### isPointSelectionSupported

#### Get Signature

```ts
get isPointSelectionSupported(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:366

##### Returns

`boolean`

***

### isPolygonalRegion

#### Get Signature

```ts
get isPolygonalRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:400

##### Returns

`boolean`

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:357

##### Returns

`boolean`

***

### isRotationSelectableLineLikeRegion

#### Get Signature

```ts
get isRotationSelectableLineLikeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:396

##### Returns

`boolean`

***

### isSimpleShapeRegion

#### Get Signature

```ts
get isSimpleShapeRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:388

##### Returns

`boolean`

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:210

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:302

##### Returns

`boolean`

***

### isVisible

#### Get Signature

```ts
get isVisible(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:408

##### Returns

`boolean`

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:340

##### Returns

`string`

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:353

##### Returns

`string`

***

### rotationPointIndex

#### Get Signature

```ts
get rotationPointIndex(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:412

##### Returns

`number`

***

### selectablePointCount

#### Get Signature

```ts
get selectablePointCount(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:374

##### Returns

`number`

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

***

### visualOpacity

#### Get Signature

```ts
get visualOpacity(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:120

##### Returns

`number`

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:250

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:716

#### Returns

`void`

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:741

#### Returns

`void`

***

### deselectPoint()

```ts
deselectPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:782

#### Returns

`void`

***

### endCreating()

```ts
endCreating(): Generator<Promise<ISetRegionAck>, void, unknown>;
```

Defined in: stores/Frame/Region/RegionStore.ts:721

#### Returns

`Generator`\<`Promise`\<`ISetRegionAck`>, `void`, `unknown`>

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:745

#### Returns

`void`

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:877

#### Returns

`void`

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

***

### removeSelectedPoint()

```ts
removeSelectedPoint(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:643

#### Returns

`boolean`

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

***

### selectNextPoint()

```ts
selectNextPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:786

#### Returns

`void`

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

***

### selectPreviousPoint()

```ts
selectPreviousPoint(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:790

#### Returns

`void`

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

***

### toggleLock()

```ts
toggleLock(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:750

#### Returns

`void`

***

### toggleVisible()

```ts
toggleVisible(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:766

#### Returns

`void`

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
