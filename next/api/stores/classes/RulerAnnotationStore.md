> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/next/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/next/llms-full.txt.

# Class: RulerAnnotationStore

Defined in: [src/stores/Frame/AnnotationStore.ts:455](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L455)

## Extends

- [`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md)

## Constructors

### Constructor

```ts
new RulerAnnotationStore(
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
): RulerAnnotationStore;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:467](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L467)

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

`RulerAnnotationStore`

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

### auxiliaryLineDashLength

```ts
auxiliaryLineDashLength: number = 0;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:461](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L461)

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

### decimals

```ts
decimals: number = 6;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:459](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L459)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:458](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L458)

***

### fontSize

```ts
fontSize: number = 13;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:456](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L456)

***

### fontStyle

```ts
fontStyle: FontStyle = FontStyle.NORMAL;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:457](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L457)

***

### isAuxiliaryLineVisible

```ts
isAuxiliaryLineVisible: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:460](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L460)

***

### isAuxiliaryTextVisible

```ts
isAuxiliaryTextVisible: boolean = true;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:462](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L462)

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

### opacity

```ts
opacity: RegionOpacity = RegionOpacity.Visible;
```

Defined in: [src/stores/Frame/Region/RegionStore.ts:77](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/Region/RegionStore.ts#L77)

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`opacity`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#opacity)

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

### textOffset

```ts
textOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:463](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L463)

***

### xTextOffset

```ts
xTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:464](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L464)

***

### yTextOffset

```ts
yTextOffset: Point2D;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:465](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L465)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:610](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L610)

#### Returns

`object`

##### auxiliaryLineDashLength

```ts
auxiliaryLineDashLength: number;
```

##### auxiliaryLineVisible

```ts
auxiliaryLineVisible: boolean;
```

##### auxiliaryTextVisible

```ts
auxiliaryTextVisible: boolean;
```

##### decimals

```ts
decimals: number;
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

##### textOffset

```ts
textOffset: Point2D;
```

##### xTextOffset

```ts
xTextOffset: Point2D;
```

##### yTextOffset

```ts
yTextOffset: Point2D;
```

***

### getAnnotationStylesForExport()

```ts
getAnnotationStylesForExport(): object;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:625](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L625)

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

***

### getCurveApproximation()

```ts
getCurveApproximation(wcsInfo, mapping?): object;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:567](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L567)

Returns the paths of the ruler and its auxiliary lines. They are empty when an end has no world coordinate, such as
outside the sky. The auxiliary lines are also empty when only their corner is outside the sky.

#### Parameters

##### wcsInfo

`FrameSet`

##### mapping?

`any`

#### Returns

`object`

##### corner

```ts
corner: Point2D;
```

##### hypotenuseApproximatePoints

```ts
hypotenuseApproximatePoints: number[];
```

##### xApproximatePoints

```ts
xApproximatePoints: number[];
```

##### yApproximatePoints

```ts
yApproximatePoints: number[];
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

Defined in: [src/stores/Frame/AnnotationStore.ts:634](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L634)

#### Parameters

##### annotationStyles

###### auxiliaryLineDashLength

`number`

###### auxiliaryLineVisible

`boolean`

###### auxiliaryTextVisible

`boolean`

###### decimals?

`number`

###### font

[`Font`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/Font.md)

###### fontSize

`number`

###### fontStyle

[`FontStyle`](https://cartavis.org/carta-frontend/next/api/enums/enumerations/FontStyle.md)

###### textOffset

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

###### xTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

###### yTextOffset

[`Point2D`](https://cartavis.org/carta-frontend/next/api/models/classes/Point2D.md)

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

### setAuxiliaryLineDashLength()

```ts
setAuxiliaryLineDashLength(length): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:526](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L526)

#### Parameters

##### length

`number`

#### Returns

`void`

***

### setAuxiliaryLineVisible()

```ts
setAuxiliaryLineVisible(isVisible): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:518](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L518)

#### Parameters

##### isVisible

`boolean`

#### Returns

`void`

***

### setAuxiliaryTextVisible()

```ts
setAuxiliaryTextVisible(isVisible): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:531](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L531)

#### Parameters

##### isVisible

`boolean`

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

### setDecimals()

```ts
setDecimals(decimals): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:513](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L513)

#### Parameters

##### decimals

`number`

#### Returns

`void`

***

### setFont()

```ts
setFont(font): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:508](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L508)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:486](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L486)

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

Defined in: [src/stores/Frame/AnnotationStore.ts:491](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L491)

#### Parameters

##### fontStyle

`string`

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

### setTextOffset()

```ts
setTextOffset(offset, isX): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:536](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L536)

#### Parameters

##### offset

`number`

##### isX

`boolean`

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

#### Inherited from

[`RegionStore`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md).[`setVisible`](https://cartavis.org/carta-frontend/next/api/stores/classes/RegionStore.md#setvisible)

***

### setXTextOffset()

```ts
setXTextOffset(offset, isX): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:545](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L545)

#### Parameters

##### offset

`number`

##### isX

`boolean`

#### Returns

`void`

***

### setYTextOffset()

```ts
setYTextOffset(offset, isX): void;
```

Defined in: [src/stores/Frame/AnnotationStore.ts:554](https://github.com/CARTAvis/carta-frontend/blob/a3e7bf9326e59a625c7435036a706ab56624c0d0/src/stores/Frame/AnnotationStore.ts#L554)

#### Parameters

##### offset

`number`

##### isX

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
