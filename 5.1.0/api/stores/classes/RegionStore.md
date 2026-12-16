> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RegionStore

Defined in: stores/Frame/Region/RegionStore.ts:20

## Extended by

- [`PointAnnotationStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PointAnnotationStore.md)
- [`TextAnnotationStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/TextAnnotationStore.md)
- [`VectorAnnotationStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/VectorAnnotationStore.md)
- [`CompassAnnotationStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/CompassAnnotationStore.md)
- [`RulerAnnotationStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RulerAnnotationStore.md)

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

Defined in: stores/Frame/Region/RegionStore.ts:422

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

`RegionStore`

## Properties

### activeFrame

```ts
activeFrame: FrameStore;
```

Defined in: stores/Frame/Region/RegionStore.ts:36

***

### color

```ts
color: string;
```

Defined in: stores/Frame/Region/RegionStore.ts:24

***

### controlPoints

```ts
controlPoints: Point2D[];
```

Defined in: stores/Frame/Region/RegionStore.ts:30

***

### coordinate

```ts
coordinate: CoordinateMode;
```

Defined in: stores/Frame/Region/RegionStore.ts:28

***

### creating

```ts
creating: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:33

***

### dashLength

```ts
dashLength: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:26

***

### editing

```ts
editing: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:32

***

### fileId

```ts
readonly fileId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:21

***

### isSimplePolygon

```ts
isSimplePolygon: boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:35

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: stores/Frame/Region/RegionStore.ts:37

***

### lineWidth

```ts
lineWidth: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:25

***

### locked

```ts
locked: boolean = false;
```

Defined in: stores/Frame/Region/RegionStore.ts:34

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:48

***

### name

```ts
name: string;
```

Defined in: stores/Frame/Region/RegionStore.ts:23

***

### regionId

```ts
regionId: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:22

***

### regionType

```ts
regionType: RegionType;
```

Defined in: stores/Frame/Region/RegionStore.ts:27

***

### rotation

```ts
rotation: number;
```

Defined in: stores/Frame/Region/RegionStore.ts:31

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:144

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: stores/Frame/Region/RegionStore.ts:135

***

### MAX_DASH_LENGTH

```ts
readonly static MAX_DASH_LENGTH: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:41

***

### MAX_LABEL_OFFSET

```ts
readonly static MAX_LABEL_OFFSET: 50 = 50;
```

Defined in: stores/Frame/Region/RegionStore.ts:44

***

### MAX_LINE_WIDTH

```ts
readonly static MAX_LINE_WIDTH: 10 = 10;
```

Defined in: stores/Frame/Region/RegionStore.ts:40

***

### MIN_LABEL_OFFSET

```ts
readonly static MIN_LABEL_OFFSET: -50 = -50;
```

Defined in: stores/Frame/Region/RegionStore.ts:43

***

### MIN_LINE_WIDTH

```ts
readonly static MIN_LINE_WIDTH: 0.5 = 0.5;
```

Defined in: stores/Frame/Region/RegionStore.ts:39

***

### TARGET_VERTEX_COUNT

```ts
readonly static TARGET_VERTEX_COUNT: 200 = 200;
```

Defined in: stores/Frame/Region/RegionStore.ts:42

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:240

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: stores/Frame/Region/RegionStore.ts:265

##### Returns

`number`

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:173

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:317

##### Returns

`boolean`

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:270

##### Returns

`boolean`

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:338

##### Returns

`boolean`

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:169

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: stores/Frame/Region/RegionStore.ts:283

##### Returns

`boolean`

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:321

##### Returns

`string`

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: stores/Frame/Region/RegionStore.ts:334

##### Returns

`string`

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

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: stores/Frame/Region/RegionStore.ts:232

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:626

#### Returns

`void`

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:651

#### Returns

`void`

***

### endCreating()

```ts
endCreating(): Generator<Promise<ISetRegionAck>, void, unknown>;
```

Defined in: stores/Frame/Region/RegionStore.ts:631

#### Returns

`Generator`\<`Promise`\<`ISetRegionAck`>, `void`, `unknown`>

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:655

#### Returns

`void`

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:672

#### Returns

`void`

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

***

### toggleLock()

```ts
toggleLock(): void;
```

Defined in: stores/Frame/Region/RegionStore.ts:660

#### Returns

`void`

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
