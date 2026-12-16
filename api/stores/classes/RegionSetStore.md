> For AI agents: the complete documentation index is available at https://cartavis.org/carta-frontend/llms.txt, the full documentation bundle is available at https://cartavis.org/carta-frontend/llms-full.txt.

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

Defined in: stores/Frame/Region/RegionSetStore.ts:40

#### Parameters

##### frame

[`FrameStore`](https://cartavis.org/carta-frontend/api/stores/classes/FrameStore.md)

##### preference

[`PreferenceStore`](https://cartavis.org/carta-frontend/api/stores/classes/PreferenceStore.md)

##### backendService

[`BackendService`](https://cartavis.org/carta-frontend/api/services/classes/BackendService.md)

#### Returns

`RegionSetStore`

## Properties

### focusedRegion

```ts
focusedRegion: RegionStore | null;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:24

***

### isHoverImage

```ts
isHoverImage: Boolean = false;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:29

***

### isLocked

```ts
isLocked: boolean = false;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:28

***

### mode

```ts
mode: RegionMode = RegionMode.MOVING;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:26

***

### newRegionType

```ts
newRegionType: RegionType;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:27

***

### regions

```ts
regions: RegionStore[] = [];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:23

***

### selectedRegionIds

```ts
selectedRegionIds: Set<number>;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:25

## Accessors

### areAllEditableRegionsLocked

#### Get Signature

```ts
get areAllEditableRegionsLocked(): boolean;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:79

##### Returns

`boolean`

***

### areAllSelectedRegionsLocked

#### Get Signature

```ts
get areAllSelectedRegionsLocked(): boolean;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:66

##### Returns

`boolean`

***

### editableRegionsList

#### Get Signature

```ts
get editableRegionsList(): RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:58

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

***

### editableRegionsOpacity

#### Get Signature

```ts
get editableRegionsOpacity(): RegionOpacity;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:75

##### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

***

### isNewRegionAnnotation

#### Get Signature

```ts
get isNewRegionAnnotation(): boolean;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:465

##### Returns

`boolean`

***

### regionList

#### Get Signature

```ts
get regionList(): object[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:438

Returns an array of region IDs and types in the region set.

##### Returns

`object`\[]

***

### regionMap

#### Get Signature

```ts
get regionMap(): Map<number, RegionStore>;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:447

Returns a map associating region IDs with their corresponding RegionStore instances.

##### Returns

`Map`\<`number`, [`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)>

***

### regionsAndAnnotationsForRender

#### Get Signature

```ts
get regionsAndAnnotationsForRender(): RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:461

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

***

### selectedRegionCount

#### Get Signature

```ts
get selectedRegionCount(): number;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:50

##### Returns

`number`

***

### selectedRegionsList

#### Get Signature

```ts
get selectedRegionsList(): RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:54

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

***

### selectedRegionsOpacity

#### Get Signature

```ts
get selectedRegionsOpacity(): RegionOpacity;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:71

##### Returns

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

***

### visibleEditableRegionsList

#### Get Signature

```ts
get visibleEditableRegionsList(): RegionStore[];
```

Defined in: stores/Frame/Region/RegionSetStore.ts:62

##### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

## Methods

### addAnnCompassRegion()

```ts
addAnnCompassRegion(
   point, 
   length, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:524

#### Parameters

##### point

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### length

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnEllipticalRegion()

```ts
addAnnEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:500

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnLineRegion()

```ts
addAnnLineRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:508

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnPointRegion()

```ts
addAnnPointRegion(
   center, 
   shape?, 
   isCursorRegion?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:492

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### shape?

`any`

##### isCursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnPolygonalRegion()

```ts
addAnnPolygonalRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:504

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnPolylineRegion()

```ts
addAnnPolylineRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:512

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnRectangularRegion()

```ts
addAnnRectangularRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:496

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnRulerRegion()

```ts
addAnnRulerRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:528

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnTextRegion()

```ts
addAnnTextRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:520

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addAnnVectorRegion()

```ts
addAnnVectorRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:516

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addEllipticalRegion()

```ts
addEllipticalRegion(
   center, 
   semiMajor, 
   semiMinor, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:477

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### semiMajor

`number`

##### semiMinor

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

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
   isTemporary?, 
   annotationStyles?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:532

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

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

##### isTemporary?

`boolean` = `true`

##### annotationStyles?

`any`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addLineRegion()

```ts
addLineRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:485

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addPointRegion()

```ts
addPointRegion(center, isCursorRegion?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:469

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### isCursorRegion?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addPolygonalRegion()

```ts
addPolygonalRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:481

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addPolylineRegion()

```ts
addPolylineRegion(points, isTemporary?): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:489

#### Parameters

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

***

### addRectangularRegion()

```ts
addRectangularRegion(
   center, 
   width, 
   height, 
   isTemporary?
): RegionStore;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:473

#### Parameters

##### center

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

##### width

`number`

##### height

`number`

##### isTemporary?

`boolean` = `false`

#### Returns

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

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

Defined in: stores/Frame/Region/RegionSetStore.ts:579

Adds a new region and returns the corresponding RegionStore object.

#### Parameters

##### regionType

`RegionType`

Type of the region.

##### points

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)\[]

Points defining the shape of the region. For rectangles, ellipses, text annotations, and compass annotations, provide \[center, size]; for other types, provide an array of positions.

##### rotation?

`number` = `0`

Rotation angle of the region in degrees. Only applicable for rectangles, ellipses, and text annotations.

##### regionName?

`string` = `""`

Optional name for the region. If it is not provided or is an empty string, a default name will be applied.

#### Returns

`Promise`\<[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)>

A promise that resolves to the RegionStore object representing the added region.

***

### applyRegionBoxSelection()

```ts
applyRegionBoxSelection(regionIds): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:190

#### Parameters

##### regionIds

`number`\[]

#### Returns

`void`

***

### beginRegionDrag()

```ts
beginRegionDrag(origin): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:381

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### clearSelection()

```ts
clearSelection(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:98

#### Returns

`void`

***

### deleteRegion()

```ts
deleteRegion(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:715

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### endRegionDrag()

```ts
endRegionDrag(origin): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:394

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### getTempRegionId()

```ts
getTempRegionId(): number;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:426

#### Returns

`number`

***

### isRegionInMultiSelection()

```ts
isRegionInMultiSelection(region): boolean;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:94

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md) | `null` | `undefined`

#### Returns

`boolean`

***

### migrateRegionsFromExistingSet()

```ts
migrateRegionsFromExistingSet(
   sourceRegionSet, 
   spatialTransformAST, 
   isForward?
): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:756

#### Parameters

##### sourceRegionSet

`RegionSetStore`

##### spatialTransformAST

`Mapping`

##### isForward?

`boolean` = `false`

#### Returns

`void`

***

### replaceRegionId()

```ts
replaceRegionId(previousRegionId, regionId): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:144

#### Parameters

##### previousRegionId

`number`

##### regionId

`number`

#### Returns

`void`

***

### selectAdjacentRegionFromList()

```ts
selectAdjacentRegionFromList(
   regions, 
   direction, 
   options?
): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:265

#### Parameters

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

##### direction

`-1` | `1`

##### options?

`Pick`\<`AdjacentRegionOptions`, `"wrap"` | `"range"` | `"includeCursor"`> = `{}`

#### Returns

`void`

***

### selectAllRegions()

```ts
selectAllRegions(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:218

#### Returns

`void`

***

### selectNextRegion()

```ts
selectNextRegion(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:683

#### Returns

`void`

***

### selectPreviousRegion()

```ts
selectPreviousRegion(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:687

#### Returns

`void`

***

### selectRegionFromList()

```ts
selectRegionFromList(
   region, 
   regions, 
   options?
): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:234

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

##### regions

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)\[]

##### options?

###### range?

`boolean`

###### toggle?

`boolean`

#### Returns

`void`

***

### selectSingleRegion()

```ts
selectSingleRegion(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:130

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### setEditableRegionsOpacity()

```ts
setEditableRegionsOpacity(opacity): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:707

#### Parameters

##### opacity

[`RegionOpacity`](https://cartavis.org/carta-frontend/api/enums/enumerations/RegionOpacity.md)

#### Returns

`void`

***

### setFocusedRegion()

```ts
setFocusedRegion(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:651

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### setIsHover()

```ts
setIsHover(isHover): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:421

#### Parameters

##### isHover

`boolean`

#### Returns

`void`

***

### setLocked()

```ts
setLocked(shouldLock?): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:863

#### Parameters

##### shouldLock?

`boolean`

#### Returns

`void`

***

### setMode()

```ts
setMode(mode): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:748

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

Defined in: stores/Frame/Region/RegionSetStore.ts:744

#### Parameters

##### type

`RegionType`

#### Returns

`void`

***

### setSelectionByIds()

```ts
setSelectionByIds(ids, focusRegionId?): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:104

#### Parameters

##### ids

`number`\[]

##### focusRegionId?

`number`

#### Returns

`void`

***

### toggleEditableRegionsLocked()

```ts
toggleEditableRegionsLocked(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:702

#### Returns

`void`

***

### toggleEditableRegionsVisibility()

```ts
toggleEditableRegionsVisibility(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:711

#### Returns

`void`

***

### toggleMode()

```ts
toggleMode(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:752

#### Returns

`void`

***

### toggleRegionSelection()

```ts
toggleRegionSelection(region): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:172

#### Parameters

##### region

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

#### Returns

`void`

***

### toggleSelectedRegionsLocked()

```ts
toggleSelectedRegionsLocked(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:696

#### Returns

`void`

***

### toggleSelectedRegionsVisibility()

```ts
toggleSelectedRegionsVisibility(): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:691

#### Returns

`void`

***

### translateRegionDrag()

```ts
translateRegionDrag(origin, delta): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:402

#### Parameters

##### origin

[`RegionStore`](https://cartavis.org/carta-frontend/api/stores/classes/RegionStore.md)

##### delta

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`

***

### updateCursorRegionPosition()

```ts
updateCursorRegionPosition(pos): void;
```

Defined in: stores/Frame/Region/RegionSetStore.ts:409

#### Parameters

##### pos

[`Point2D`](https://cartavis.org/carta-frontend/api/models/classes/Point2D.md)

#### Returns

`void`
