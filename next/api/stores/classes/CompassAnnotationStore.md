> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: CompassAnnotationStore

Defined in: [src/stores/Frame/AnnotationStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L230)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:248](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L248)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L77)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`activeFrame`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#activeframe)

***

### color

```ts
color: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:64](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L64)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`color`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#color)

***

### controlPoints

```ts
controlPoints: Point2D[] = [];
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:70](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L70)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`controlPoints`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#controlpoints)

***

### coordinate

```ts
coordinate: CoordinateMode = CoordinateMode.Image;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:68](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L68)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`coordinate`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#coordinate)

***

### dashLength

```ts
dashLength: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:66](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L66)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`dashLength`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#dashlength)

***

### eastLabel

```ts
eastLabel: string = "E";
```

Defined in: [src/stores/Frame/AnnotationStore.ts:233](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L233)

***

### eastTextOffset

```ts
eastTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:244](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L244)

***

### fileId

```ts
readonly fileId: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:61](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L61)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`fileId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#fileid)

***

### font

```ts
font: Font = Font.HELVETICA;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:236](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L236)

***

### fontSize

```ts
fontSize: number = 20;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L234)

***

### fontStyle

```ts
fontStyle: FontStyle = FontStyle.NORMAL;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:235](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L235)

***

### hasEastArrowhead

```ts
hasEastArrowhead: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:246](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L246)

***

### hasNorthArrowhead

```ts
hasNorthArrowhead: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:245](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L245)

***

### isCreating

```ts
isCreating: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:73](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L73)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#iscreating)

***

### isEditing

```ts
isEditing: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:72](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L72)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#isediting)

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:74](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L74)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isLocked`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#islocked)

***

### isSimplePolygon

```ts
isSimplePolygon: boolean = true;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:76](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L76)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`isSimplePolygon`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#issimplepolygon)

***

### length

```ts
length: number = 100;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:231](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L231)

***

### lineRegionSampleWidth

```ts
lineRegionSampleWidth: number = 3;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:78](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L78)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`lineRegionSampleWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#lineregionsamplewidth)

***

### lineWidth

```ts
lineWidth: number = 2;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:65](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L65)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`lineWidth`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#linewidth)

***

### modifiedTimestamp

```ts
modifiedTimestamp: number;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:103](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L103)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`modifiedTimestamp`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#modifiedtimestamp)

***

### name

```ts
name: string = "";
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:63](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L63)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`name`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#name)

***

### northLabel

```ts
northLabel: string = "N";
```

Defined in: [src/stores/Frame/AnnotationStore.ts:232](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L232)

***

### northTextOffset

```ts
northTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:243](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L243)

The offsets of the north and east labels from their default places, in pixels. The compass component works out the default places from the size of the labels.
A positive x moves a label left, and a positive y moves it up.

***

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:75](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L75)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`opacity`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#opacity)

***

### pointerLength

```ts
pointerLength: number = 10;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L238)

***

### pointerWidth

```ts
pointerWidth: number = 10;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:237](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L237)

***

### regionId

```ts
regionId: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:62](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L62)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionId`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regionid)

***

### regionType

```ts
regionType: RegionType = CARTA.RegionType.POINT;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:67](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L67)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionType`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regiontype)

***

### rotation

```ts
rotation: number = 0;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:71](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L71)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`rotation`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#rotation)

***

### selectedPointIndex

```ts
selectedPointIndex: number = -1;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:79](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L79)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectedPointIndex`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectedpointindex)

***

### AVAILABLE_ANNOTATION_TYPES

```ts
readonly static AVAILABLE_ANNOTATION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:209](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L209)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`AVAILABLE_ANNOTATION_TYPES`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#available_annotation_types)

***

### AVAILABLE_REGION_TYPES

```ts
readonly static AVAILABLE_REGION_TYPES: Map<RegionType, string>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:200](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L200)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`AVAILABLE_REGION_TYPES`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#available_region_types)

## Accessors

### boundingBox

#### Get Signature

```ts
get boundingBox(): Point2D;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:283](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L283)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L308)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:394](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L394)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:238](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L238)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:450](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L450)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:446](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L446)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:360](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L360)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:313](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L313)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:428](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L428)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:416](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L416)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:390](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L390)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:424](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L424)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:381](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L381)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:420](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L420)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:412](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L412)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:234](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L234)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:326](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L326)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:432](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L432)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:364](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L364)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:377](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L377)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:436](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L436)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:398](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L398)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:249](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L249)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:144](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L144)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:274](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L274)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:88](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L88)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:94](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L94)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:85](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L85)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:91](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L91)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:82](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L82)

##### Returns

`number`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`MIN_LINE_WIDTH`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#min_line_width)

## Methods

### beginCreating()

```ts
beginCreating(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:753](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L753)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`beginCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#begincreating)

***

### beginEditing()

```ts
beginEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:778](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L778)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`beginEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#beginediting)

***

### deselectPoint()

```ts
deselectPoint(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:826](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L826)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`deselectPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#deselectpoint)

***

### endCreating()

```ts
endCreating(): Generator<Promise<$Properties>, void, unknown>;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:758](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L758)

#### Returns

`Generator`\<`Promise`\<`$Properties`>, `void`, `unknown`>

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`endCreating`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#endcreating)

***

### endEditing()

```ts
endEditing(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:782](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L782)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`endEditing`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#endediting)

***

### focusCenter()

```ts
focusCenter(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:921](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L921)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`focusCenter`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#focuscenter)

***

### getAnnotationStyles()

```ts
getAnnotationStyles(): object;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:389](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L389)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:406](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L406)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:358](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L358)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L455)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:419](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L419)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:872](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L872)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:669](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L669)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:680](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L680)

#### Returns

`boolean`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`removeSelectedPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#removeselectedpoint)

***

### rotateSelectedPoint()

```ts
rotateSelectedPoint(deltaDegrees): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:895](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L895)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:830](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L830)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectNextPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectnextpoint)

***

### selectPoint()

```ts
selectPoint(index): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:820](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L820)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:834](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L834)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`selectPreviousPoint`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#selectpreviouspoint)

***

### setCenter()

```ts
setCenter(p, shouldSkipUpdate?): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:551](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L551)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:729](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L729)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L610)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:635](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L635)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:938](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L938)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:745](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L745)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:352](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L352)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:338](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L338)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:298](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L298)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:276](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L276)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:281](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L281)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:267](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L267)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:314](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L314)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:793](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L793)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:737](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L737)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:800](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L800)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:724](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L724)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:347](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L347)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:329](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L329)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:814](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L814)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:308](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L308)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:303](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/AnnotationStore.ts#L303)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:545](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L545)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:699](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L699)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:592](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L592)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:806](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L806)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:787](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L787)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`toggleLock`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#togglelock)

***

### toggleVisible()

```ts
toggleVisible(): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:810](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L810)

#### Returns

`void`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`toggleVisible`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#togglevisible)

***

### translate()

```ts
translate(delta, shouldSkipUpdate?): void;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:571](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L571)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:154](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L154)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:230](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L230)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:226](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L226)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:222](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L222)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:167](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L167)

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

Defined in: [src/stores/Frame/Region/RegionStore.ts:105](https://github.com/CARTAvis/carta-frontend/blob/d08d99d6ad69252757d17407f8da2be13fa9a235/src/stores/Frame/Region/RegionStore.ts#L105)

#### Parameters

##### regionType

`RegionType`

#### Returns

`string`

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`regionTypeString`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#regiontypestring)
