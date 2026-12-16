> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/5.1.0/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/5.1.0/llms-full.txt.

# Class: RegionSetStore

Defined in: stores/Frame/Region/RegionSetStore.ts:22

## Constructors

### Constructor

```ts
new RegionSetStore(
   frame, 
   preference, 
   backendService
): RegionSetStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:36

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/FrameStore.md)

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/PreferenceStore.md)

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/5.1.0/api/services/classes/BackendService.md)

#### Returns

`RegionSetStore`

## Properties

### isHoverImage

```ts
isHoverImage: Boolean = false;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:29

***

### locked

```ts
locked: boolean = false;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:28

***

### mode

```ts
mode: RegionMode;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:25

***

### newRegionType

```ts
newRegionType: RegionType;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:26

***

### opacity

```ts
opacity: number = 1;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:27

***

### regions

```ts
regions: RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:23

***

### selectedRegion

```ts
selectedRegion: RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:24

## Accessors

### isNewRegionAnnotation

#### Get Signature

```ts
get isNewRegionAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:100

##### Returns

`boolean`

***

### regionList

#### Get Signature

```ts
get regionList(): object[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:77

Returns an array of region IDs and types in the region set.

##### Returns

`object`\[]

***

### regionMap

#### Get Signature

```ts
get regionMap(): Map<number, RegionStore>;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:86

Returns a map associating region IDs with their corresponding RegionStore instances.

##### Returns

`Map`\<`number`, [`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)>

***

### regionsAndAnnotationsForRender

#### Get Signature

```ts
get regionsAndAnnotationsForRender(): RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:96

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)\[]

## Methods

### addAnnCompassRegion()

```ts
addAnnCompassRegion(
   point, 
   length, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:160

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### length

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnEllipticalRegion()

```ts
addAnnEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:136

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnLineRegion()

```ts
addAnnLineRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:144

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnPointRegion()

```ts
addAnnPointRegion(
   center, 
   shape, 
   cursorRegion?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:127

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### shape

`PointAnnotationShape`

##### cursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnPolygonalRegion()

```ts
addAnnPolygonalRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:140

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnPolylineRegion()

```ts
addAnnPolylineRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:148

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnRectangularRegion()

```ts
addAnnRectangularRegion(
   center, 
   width, 
   height, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:132

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnRulerRegion()

```ts
addAnnRulerRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:164

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnTextRegion()

```ts
addAnnTextRegion(
   center, 
   width, 
   height, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:156

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addAnnVectorRegion()

```ts
addAnnVectorRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:152

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addEllipticalRegion()

```ts
addEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:112

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addExistingRegion()

```ts
addExistingRegion(
   points, 
   rotation, 
   regionType, 
   regionId, 
   name, 
   color, 
   lineWidth, 
   dashes, 
   temporary?, 
   annotationStyles?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:168

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### rotation

`number`

##### regionType

`RegionType`

##### regionId

`number`

##### name

`string`

##### color

`string`

##### lineWidth

`number`

##### dashes

`number`\[]

##### temporary?

`boolean` = `true`

##### annotationStyles?

`any`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addLineRegion()

```ts
addLineRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:120

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addPointRegion()

```ts
addPointRegion(center, cursorRegion?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:104

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### cursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addPolygonalRegion()

```ts
addPolygonalRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:116

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addPolylineRegion()

```ts
addPolylineRegion(points, temporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:124

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addRectangularRegion()

```ts
addRectangularRegion(
   center, 
   width, 
   height, 
   temporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:108

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### temporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

***

### addRegionAsync()

```ts
addRegionAsync(
   regionType, 
   points, 
   rotation?, 
   regionName?
): Promise<RegionStore>;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:215

Adds a new region and returns the corresponding RegionStore object.

#### Parameters

##### regionType

`RegionType`

Type of the region.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)\[]

Points defining the shape of the region. For rectangles, ellipses, text annotations, and compass annotations, provide \[center, size]; for other types, provide an array of positions.

##### rotation?

`number` = `0`

Rotation angle of the region in degrees. Only applicable for rectangles, ellipses, and text annotations.

##### regionName?

`string` = `""`

Optional name for the region. If it is not provided or is an empty string, a default name will be applied.

#### Returns

`Promise`\<[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)>

A promise that resolves to the RegionStore object representing the added region.

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:295

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### deselectRegion()

```ts
deselectRegion(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:291

#### Returns

`void`

***

### migrateRegionsFromExistingSet()

```ts
migrateRegionsFromExistingSet(
   sourceRegionSet, 
   spatialTransformAST, 
   forward?
): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:323

#### Parameters

##### sourceRegionSet

`RegionSetStore`

##### spatialTransformAST

`Mapping`

##### forward?

`boolean` = `false`

#### Returns

`void`

***

### selectRegion()

```ts
selectRegion(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:279

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/5.1.0/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### selectRegionByIndex()

```ts
selectRegionByIndex(index): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:285

#### Parameters

##### index

`number`

#### Returns

`void`

***

### setIsHover()

```ts
setIsHover(bool): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:60

#### Parameters

##### bool

`boolean`

#### Returns

`void`

***

### setLocked()

```ts
setLocked(locked?): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:433

#### Parameters

##### locked?

`boolean`

#### Returns

`void`

***

### setMode()

```ts
setMode(mode): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:315

#### Parameters

##### mode

`any`

#### Returns

`void`

***

### setNewRegionType()

```ts
setNewRegionType(type): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:311

#### Parameters

##### type

`RegionType`

#### Returns

`void`

***

### setOpacity()

```ts
setOpacity(opacity): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:429

#### Parameters

##### opacity

[`RegionsOpacity`](https://cartavis.org/carta-frontend/5.1.0/api/stores/enumerations/RegionsOpacity.md)

#### Returns

`void`

***

### toggleMode()

```ts
toggleMode(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:319

#### Returns

`void`

***

### updateCursorRegionPosition()

```ts
updateCursorRegionPosition(pos): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:48

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/5.1.0/api/models/classes/Point2D.md)

#### Returns

`void`
