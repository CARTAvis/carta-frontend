> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RegionStore

Defined in: [src/stores/Frame/Region/RegionStore.ts:60](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L60)

## Extended by

- [`PointAnnotationStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/PointAnnotationStore.md)
- [`TextAnnotationStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/TextAnnotationStore.md)
- [`VectorAnnotationStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/VectorAnnotationStore.md)
- [`CompassAnnotationStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/CompassAnnotationStore.md)
- [`RulerAnnotationStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RulerAnnotationStore.md)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:500](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L500)

#### Parameters

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/next/api/services/classes/BackendService.md)

##### fileId

`number`

##### activeFrame

[`FrameStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/FrameStore.md)

##### controlPoints

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L79)

***

### color

```ts
color: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L64)

***

### controlPoints

```ts
controlPoints: Point2D[] = [];
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L70)

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L68)

***

### dashLength

```ts
dashLength: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L66)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L61)

***

### isCreating

```ts
isCreating: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L75)

***

### isEditing

```ts
isEditing: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L72)

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L76)

***

### isSimplePolygon

```ts
isSimplePolygon: boolean = true;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L78)

***

### lastUpdate

```ts
lastUpdate: Promise<unknown> | undefined;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L74)

Settles when the backend has answered the last change of the region.

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L80)

***

### lineWidth

```ts
lineWidth: number = 2;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L65)

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L105)

***

### name

```ts
name: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L63)

***

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L77)

***

### regionId

```ts
regionId: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L62)

***

### regionType

```ts
regionType: RegionType = CARTA.RegionType.POINT;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L67)

***

### rotation

```ts
rotation: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L71)

***

### selectedPointIndex

```ts
selectedPointIndex: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L81)

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L211)

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L202)

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L285)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L310)

##### Returns

`number`

***

### canSelectPoint

#### Get Signature

```ts
get canSelectPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L396)

##### Returns

`boolean`

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L240)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### hasSelectedPoint

#### Get Signature

```ts
get hasSelectedPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L452)

##### Returns

`boolean`

***

### hasSelectedRotationPoint

#### Get Signature

```ts
get hasSelectedRotationPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L448)

##### Returns

`boolean`

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:362](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L362)

##### Returns

`boolean`

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L315)

##### Returns

`boolean`

***

### isCompassRegion

#### Get Signature

```ts
get isCompassRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L430)

##### Returns

`boolean`

***

### isLineLikeRegion

#### Get Signature

```ts
get isLineLikeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L418)

##### Returns

`boolean`

***

### isPointSelectionSupported

#### Get Signature

```ts
get isPointSelectionSupported(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L392)

##### Returns

`boolean`

***

### isPolygonalRegion

#### Get Signature

```ts
get isPolygonalRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L426)

##### Returns

`boolean`

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:383](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L383)

##### Returns

`boolean`

***

### isRotationSelectableLineLikeRegion

#### Get Signature

```ts
get isRotationSelectableLineLikeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L422)

##### Returns

`boolean`

***

### isSimpleShapeRegion

#### Get Signature

```ts
get isSimpleShapeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L414)

##### Returns

`boolean`

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L236)

##### Returns

`boolean`

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L328)

##### Returns

`boolean`

***

### isVisible

#### Get Signature

```ts
get isVisible(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:434](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L434)

##### Returns

`boolean`

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:366](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L366)

##### Returns

`string`

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:379](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L379)

##### Returns

`string`

***

### rotationPointIndex

#### Get Signature

```ts
get rotationPointIndex(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:438](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L438)

##### Returns

`number`

***

### selectablePointCount

#### Get Signature

```ts
get selectablePointCount(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L400)

##### Returns

`number`

***

### size

#### Get Signature

```ts
get size(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L251)

Returns the sizes of regions and annotations. For line regions and annotations, vector annotations, and ruler annotations, returns x and y absolute displacements.

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

The x and y size components.

***

### visualOpacity

#### Get Signature

```ts
get visualOpacity(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:146](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L146)

##### Returns

`number`

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L276)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

***

### MAX_DASH_LENGTH

#### Get Signature

```ts
get static MAX_DASH_LENGTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L90)

##### Returns

`number`

***

### MAX_LABEL_OFFSET

#### Get Signature

```ts
get static MAX_LABEL_OFFSET(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L96)

##### Returns

`number`

***

### MAX_LINE_WIDTH

#### Get Signature

```ts
get static MAX_LINE_WIDTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L87)

##### Returns

`number`

***

### MIN_LABEL_OFFSET

#### Get Signature

```ts
get static MIN_LABEL_OFFSET(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L93)

##### Returns

`number`

***

### MIN_LINE_WIDTH

#### Get Signature

```ts
get static MIN_LINE_WIDTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L84)

##### Returns

`number`

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:775](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L775)

#### Returns

`void`

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:800](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L800)

#### Returns

`void`

***

### deselectPoint()

```ts
deselectPoint(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:848](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L848)

#### Returns

`void`

***

### endCreating()

```ts
endCreating(): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:780](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L780)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:804](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L804)

#### Returns

`void`

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:943](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L943)

#### Returns

`void`

***

### getRegionApproximation()

```ts
getRegionApproximation(astTransform): Point2D[];
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L457)

Returns the outline of the region in a matched image, without the points that the image cannot show.

#### Parameters

##### astTransform

`Mapping`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

***

### moveSelectedPoint()

```ts
moveSelectedPoint(deltaX, deltaY): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:894](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L894)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:691](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L691)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:702](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L702)

#### Returns

`boolean`

***

### rotateSelectedPoint()

```ts
rotateSelectedPoint(deltaDegrees): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:917](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L917)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:852](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L852)

#### Returns

`void`

***

### selectPoint()

```ts
selectPoint(index): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:842](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L842)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:856](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L856)

#### Returns

`void`

***

### setCenter()

```ts
setCenter(p, shouldSkipUpdate?): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:573](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L573)

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

***

### setColor()

```ts
setColor(color): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:751](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L751)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:632](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L632)

#### Parameters

##### index

`number`

##### p

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:657](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L657)

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:960](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L960)

#### Parameters

##### coordinate

[`CoordinateMode`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/CoordinateMode.md)

#### Returns

`void`

***

### setDashLength()

```ts
setDashLength(dashLength): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:767](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L767)

#### Parameters

##### dashLength

`number`

#### Returns

`void`

***

### setLineRegionSampleWidth()

```ts
setLineRegionSampleWidth(width): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:815](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L815)

#### Parameters

##### width

`number`

#### Returns

`void`

***

### setLineWidth()

```ts
setLineWidth(lineWidth): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:759](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L759)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:822](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L822)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:746](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L746)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:836](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L836)

#### Parameters

##### opacity

[`RegionOpacity`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/RegionOpacity.md)

#### Returns

`void`

***

### setRegionId()

```ts
setRegionId(id): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L563)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:721](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L721)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:614](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L614)

Sets the size for regions and annotations

#### Parameters

##### p

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

Specifies the x and y size components.
For line regions and annotations, vector annotations, and ruler annotations, the function sets the new start and end positions while keeping the rotation within the same quadrant.

##### shouldSkipUpdate?

`boolean` = `false`

Whether to update the changes with the backend.

#### Returns

`void`

***

### setVisible()

```ts
setVisible(isVisible): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:828](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L828)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L809)

#### Returns

`void`

***

### toggleVisible()

```ts
toggleVisible(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:832](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L832)

#### Returns

`void`

***

### translate()

```ts
translate(delta, shouldSkipUpdate?): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:593](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L593)

#### Parameters

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

##### shouldSkipUpdate?

`boolean` = `false`

#### Returns

`void`

***

### isRegionCustomIcon()

```ts
static isRegionCustomIcon(regionType): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:156](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L156)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L232)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:228](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L228)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:224](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L224)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:169](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L169)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:107](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L107)

#### Parameters

##### regionType

`RegionType`

#### Returns

`string`
