> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CompassAnnotationStore

Defined in: [src/stores/Frame/AnnotationStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L233)

## Extends

- [`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:251](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L251)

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

`CompassAnnotationStore`

#### Overrides

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`constructor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#constructor)

## Properties

### activeFrame

```ts
activeFrame: FrameStore;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L79)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`activeFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#activeframe)

***

### color

```ts
color: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L64)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`color`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#color)

***

### controlPoints

```ts
controlPoints: Point2D[] = [];
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L70)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`controlPoints`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#controlpoints)

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L68)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`coordinate`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#coordinate)

***

### dashLength

```ts
dashLength: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L66)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`dashLength`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#dashlength)

***

### eastLabel

```ts
eastLabel: string = "E";
```

Defined in: [src/stores/Frame/AnnotationStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L236)

***

### eastTextOffset

```ts
eastTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:247](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L247)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L61)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#fileid)

***

### font

```ts
font: Font = Font.HELVETICA;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:239](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L239)

***

### fontSize

```ts
fontSize: number = 20;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L237)

***

### fontStyle

```ts
fontStyle: FontStyle = FontStyle.NORMAL;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L238)

***

### hasEastArrowhead

```ts
hasEastArrowhead: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:249](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L249)

***

### hasNorthArrowhead

```ts
hasNorthArrowhead: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L248)

***

### isCreating

```ts
isCreating: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L75)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#iscreating)

***

### isEditing

```ts
isEditing: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L72)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isediting)

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L76)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isLocked`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#islocked)

***

### isSimplePolygon

```ts
isSimplePolygon: boolean = true;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L78)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isSimplePolygon`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#issimplepolygon)

***

### lastUpdate

```ts
lastUpdate: Promise<unknown> | undefined;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L74)

Settles when the backend has answered the last change of the region.

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`lastUpdate`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#lastupdate)

***

### length

```ts
length: number = 100;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L234)

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:80](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L80)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`lineRegionSampleWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#lineregionsamplewidth)

***

### lineWidth

```ts
lineWidth: number = 2;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L65)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#linewidth)

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L105)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`modifiedTimestamp`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#modifiedtimestamp)

***

### name

```ts
name: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L63)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`name`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#name)

***

### northLabel

```ts
northLabel: string = "N";
```

Defined in: [src/stores/Frame/AnnotationStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L235)

***

### northTextOffset

```ts
northTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L246)

The offsets of the north and east labels from their default places, in pixels. The compass component works out the default places from the size of the labels.
A positive x moves a label left, and a positive y moves it up.

***

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L77)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`opacity`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#opacity)

***

### pointerLength

```ts
pointerLength: number = 10;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:241](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L241)

***

### pointerWidth

```ts
pointerWidth: number = 10;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L240)

***

### regionId

```ts
regionId: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L62)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regionid)

***

### regionType

```ts
regionType: RegionType = CARTA.RegionType.POINT;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L67)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionType`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regiontype)

***

### rotation

```ts
rotation: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L71)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`rotation`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#rotation)

***

### selectedPointIndex

```ts
selectedPointIndex: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:81](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L81)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectedPointIndex`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectedpointindex)

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:211](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L211)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`AVAILABLE_ANNOTATION_TYPES`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#available_annotation_types)

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:202](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L202)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`AVAILABLE_REGION_TYPES`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#available_region_types)

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:285](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L285)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`boundingBox`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#boundingbox)

***

### boundingBoxArea

#### Get Signature

```ts
get boundingBoxArea(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:310](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L310)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`boundingBoxArea`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#boundingboxarea)

***

### canSelectPoint

#### Get Signature

```ts
get canSelectPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:396](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L396)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`canSelectPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#canselectpoint)

***

### center

#### Get Signature

```ts
get center(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:240](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L240)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`center`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#center)

***

### hasSelectedPoint

#### Get Signature

```ts
get hasSelectedPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:452](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L452)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`hasSelectedPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#hasselectedpoint)

***

### hasSelectedRotationPoint

#### Get Signature

```ts
get hasSelectedRotationPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:448](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L448)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`hasSelectedRotationPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#hasselectedrotationpoint)

***

### isAnnotation

#### Get Signature

```ts
get isAnnotation(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:362](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L362)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isAnnotation`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isannotation)

***

### isClosedRegion

#### Get Signature

```ts
get isClosedRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:315](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L315)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isClosedRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isclosedregion)

***

### isCompassRegion

#### Get Signature

```ts
get isCompassRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:430](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L430)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isCompassRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#iscompassregion)

***

### isLineLikeRegion

#### Get Signature

```ts
get isLineLikeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:418](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L418)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isLineLikeRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#islinelikeregion)

***

### isPointSelectionSupported

#### Get Signature

```ts
get isPointSelectionSupported(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:392](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L392)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isPointSelectionSupported`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#ispointselectionsupported)

***

### isPolygonalRegion

#### Get Signature

```ts
get isPolygonalRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:426](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L426)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isPolygonalRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#ispolygonalregion)

***

### isPreviewCut

#### Get Signature

```ts
get isPreviewCut(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:383](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L383)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isPreviewCut`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#ispreviewcut)

***

### isRotationSelectableLineLikeRegion

#### Get Signature

```ts
get isRotationSelectableLineLikeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:422](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L422)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isRotationSelectableLineLikeRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isrotationselectablelinelikeregion)

***

### isSimpleShapeRegion

#### Get Signature

```ts
get isSimpleShapeRegion(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:414](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L414)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isSimpleShapeRegion`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#issimpleshaperegion)

***

### isTemporary

#### Get Signature

```ts
get isTemporary(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L236)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isTemporary`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#istemporary)

***

### isValid

#### Get Signature

```ts
get isValid(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:328](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L328)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isValid`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isvalid)

***

### isVisible

#### Get Signature

```ts
get isVisible(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:434](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L434)

##### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isVisible`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isvisible)

***

### nameString

#### Get Signature

```ts
get nameString(): string;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:366](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L366)

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`nameString`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#namestring)

***

### regionProperties

#### Get Signature

```ts
get regionProperties(): string;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:379](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L379)

##### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionProperties`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regionproperties)

***

### rotationPointIndex

#### Get Signature

```ts
get rotationPointIndex(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:438](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L438)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`rotationPointIndex`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#rotationpointindex)

***

### selectablePointCount

#### Get Signature

```ts
get selectablePointCount(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:400](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L400)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectablePointCount`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectablepointcount)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`size`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#size)

***

### visualOpacity

#### Get Signature

```ts
get visualOpacity(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:146](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L146)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`visualOpacity`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#visualopacity)

***

### wcsSize

#### Get Signature

```ts
get wcsSize(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L276)

##### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`wcsSize`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#wcssize)

***

### MAX_DASH_LENGTH

#### Get Signature

```ts
get static MAX_DASH_LENGTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:90](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L90)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MAX_DASH_LENGTH`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#max_dash_length)

***

### MAX_LABEL_OFFSET

#### Get Signature

```ts
get static MAX_LABEL_OFFSET(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:96](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L96)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MAX_LABEL_OFFSET`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#max_label_offset)

***

### MAX_LINE_WIDTH

#### Get Signature

```ts
get static MAX_LINE_WIDTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:87](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L87)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MAX_LINE_WIDTH`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#max_line_width)

***

### MIN_LABEL_OFFSET

#### Get Signature

```ts
get static MIN_LABEL_OFFSET(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:93](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L93)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MIN_LABEL_OFFSET`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#min_label_offset)

***

### MIN_LINE_WIDTH

#### Get Signature

```ts
get static MIN_LINE_WIDTH(): number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:84](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L84)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MIN_LINE_WIDTH`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#min_line_width)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:775](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L775)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`beginCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#begincreating)

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:800](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L800)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`beginEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#beginediting)

***

### deselectPoint()

```ts
deselectPoint(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:848](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L848)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`deselectPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#deselectpoint)

***

### endCreating()

```ts
endCreating(): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:780](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L780)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`endCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#endcreating)

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:804](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L804)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`endEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#endediting)

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:943](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L943)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`focusCenter`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#focuscenter)

***

### getAnnotationStyles()

```ts
getAnnotationStyles(): object;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:394](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L394)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:411](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L411)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:363](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L363)

Returns the paths of the arrows. They are empty when the origin has no world coordinate, such as outside the sky.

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L457)

Returns the outline of the region in a matched image, without the points that the image cannot show.

#### Parameters

##### astTransform

`Mapping`

#### Returns

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)\[]

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`getRegionApproximation`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#getregionapproximation)

***

### initializeStyles()

```ts
initializeStyles(annotationStyles): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L424)

#### Parameters

##### annotationStyles

###### eastTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

###### font

[`Font`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Font.md)

###### fontSize

`number`

###### fontStyle

[`FontStyle`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FontStyle.md)

###### isEastArrow

`boolean`

###### isNorthArrow

`boolean`

###### length

`number`

###### northTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:894](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L894)

#### Parameters

##### deltaX

`number`

##### deltaY

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`moveSelectedPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#moveselectedpoint)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`removeControlPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#removecontrolpoint)

***

### removeSelectedPoint()

```ts
removeSelectedPoint(): boolean;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:702](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L702)

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`removeSelectedPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#removeselectedpoint)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`rotateSelectedPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#rotateselectedpoint)

***

### selectNextPoint()

```ts
selectNextPoint(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:852](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L852)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectNextPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectnextpoint)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectpoint)

***

### selectPreviousPoint()

```ts
selectPreviousPoint(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:856](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L856)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectPreviousPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectpreviouspoint)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setCenter`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setcenter)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setColor`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setcolor)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setControlPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setcontrolpoint)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setControlPoints`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setcontrolpoints)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setCoordinate`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setcoordinate)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setDashLength`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setdashlength)

***

### setEastArrowhead()

```ts
setEastArrowhead(hasEastArrowhead): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:357](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L357)

#### Parameters

##### hasEastArrowhead

`boolean`

#### Returns

`void`

***

### setEastTextOffset()

```ts
setEastTextOffset(offset, isX): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:343](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L343)

#### Parameters

##### offset

`number`

##### isX

`boolean`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L303)

#### Parameters

##### font

[`Font`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Font.md)

#### Returns

`void`

***

### setFontSize()

```ts
setFontSize(fontSize): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L281)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:286](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L286)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:272](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L272)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:319](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L319)

Sets the length of both arrows. The backend only accepts a positive length.

#### Parameters

##### length

`number`

##### shouldSkipUpdate?

`boolean` = `false`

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setLineRegionSampleWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setlineregionsamplewidth)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setLineWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setlinewidth)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setLocked`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setlocked)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setName`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setname)

***

### setNorthArrowhead()

```ts
setNorthArrowhead(hasNorthArrowhead): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L352)

#### Parameters

##### hasNorthArrowhead

`boolean`

#### Returns

`void`

***

### setNorthTextOffset()

```ts
setNorthTextOffset(offset, isX): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:334](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L334)

#### Parameters

##### offset

`number`

##### isX

`boolean`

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setOpacity`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setopacity)

***

### setPointerLength()

```ts
setPointerLength(length): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L313)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L308)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:563](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L563)

#### Parameters

##### id

`number`

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setRegionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setregionid)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setRotation`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setrotation)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setSize`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setsize)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setVisible`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setvisible)

***

### toggleLock()

```ts
toggleLock(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:809](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L809)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`toggleLock`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#togglelock)

***

### toggleVisible()

```ts
toggleVisible(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:832](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L832)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`toggleVisible`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#togglevisible)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`translate`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#translate)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isRegionCustomIcon`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isregioncustomicon)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isRegionDashLengthValid`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isregiondashlengthvalid)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isRegionLineWidthValid`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isregionlinewidthvalid)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isRegionTypeValid`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isregiontypevalid)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionIconString`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regioniconstring)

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionTypeString`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regiontypestring)
